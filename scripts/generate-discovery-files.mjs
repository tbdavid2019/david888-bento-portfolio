import fs from 'fs/promises';
import path from 'path';
import {
  createGithubActivityPayload,
  createStaleGithubActivityPayload,
  fetchGithubAtomFeed,
  parseGithubAtomFeed,
} from './github-activity.mjs';
import {
  fetchGithubStatusJson,
  summarizeGithubStatus,
} from './github-status-sync.mjs';
import { generateLlmsFiles } from './llms-txt.mjs';
import { buildSiteContext } from './build-site-context.mjs';

const projectRoot = process.cwd();
const publicDir = path.join(projectRoot, 'public');
const dataDir = path.join(projectRoot, 'data');
const githubActivityPath = path.join(publicDir, 'github-activity.json');
const githubStatusPublicPath = path.join(publicDir, 'github-status.json');
const githubStatusCachePath = path.join(dataDir, 'github-status-cache.json');
const packageJsonPath = path.join(projectRoot, 'package.json');
const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf8'));

const siteOrigin = new URL(packageJson.homepage).origin;
const isoDate = new Date().toISOString();

async function ensureDir(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

async function collectHtmlRoutes(dirPath, basePath = '') {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const routes = [];

  for (const entry of entries) {
    const entryPath = path.join(dirPath, entry.name);
    const routePath = path.posix.join(basePath, entry.name);

    if (entry.isDirectory()) {
      routes.push(...await collectHtmlRoutes(entryPath, routePath));
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.html')) {
      continue;
    }

    if (entry.name === 'index.html') {
      const normalized = routePath.slice(0, -'/index.html'.length) || '/';
      const withSlash = normalized.startsWith('/') ? normalized : `/${normalized}`;
      routes.push(withSlash.endsWith('/') ? withSlash : `${withSlash}/`);
      continue;
    }

    routes.push(`/${routePath}`);
  }

  return routes;
}

function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    'Allow: /.well-known/',
    'Disallow: /.git/',
    'Disallow: /node_modules/',
    'Content-Signal: ai-train=no, search=yes, ai-input=yes',
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    `# LLM standard interface: https://llmstxt.org/`,
    `# LLMs: see ${siteOrigin}/llms.txt and ${siteOrigin}/llms-full.txt`,
    '',
  ].join('\n');
}

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(urls) {
  const xmlUrls = urls.map((url) => {
    const loc = escapeXml(`${siteOrigin}${url}`);
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${isoDate}</lastmod>`,
      '  </url>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...xmlUrls,
    '</urlset>',
    '',
  ].join('\n');
}

function buildApiCatalog() {
  return `${JSON.stringify({
    linkset: [
      {
        anchor: `${siteOrigin}/`,
        'service-doc': [
          {
            href: `${siteOrigin}/docs/api/`,
            type: 'text/html',
          },
        ],
      },
    ],
  }, null, 2)}\n`;
}

async function buildGithubActivityFeed() {
  let existingPayload = { entries: [] };

  try {
    existingPayload = JSON.parse(await fs.readFile(githubActivityPath, 'utf8'));
  } catch {
    // A missing or invalid cache is safe; the next successful sync will replace it.
  }

  try {
    const xml = await fetchGithubAtomFeed({ timeoutMs: 10_000 });
    const entries = parseGithubAtomFeed(xml);

    await fs.writeFile(
      githubActivityPath,
      `${JSON.stringify(createGithubActivityPayload(entries, isoDate), null, 2)}\n`,
      'utf8',
    );
    return entries;
  } catch (error) {
    console.warn('Unable to build GitHub activity feed:', error);
    const stalePayload = createStaleGithubActivityPayload(existingPayload);
    await fs.writeFile(
      githubActivityPath,
      `${JSON.stringify(stalePayload, null, 2)}\n`,
      'utf8',
    );
    return stalePayload.entries;
  }
}

async function buildGithubStatusFeed() {
  let cachedSummary = null;

  try {
    cachedSummary = JSON.parse(await fs.readFile(githubStatusCachePath, 'utf8'));
  } catch {
    // Missing cache is fine; first successful fetch will seed it.
  }

  try {
    const raw = await fetchGithubStatusJson({ timeoutMs: 10_000 });
    const summary = summarizeGithubStatus(raw, isoDate, 'ok');
    if (summary) {
      const serialized = `${JSON.stringify(summary, null, 2)}\n`;
      await fs.writeFile(githubStatusPublicPath, serialized, 'utf8');
      await fs.writeFile(githubStatusCachePath, serialized, 'utf8');
      return summary;
    }
  } catch (error) {
    console.warn('Unable to fetch github-status stats.json, using cache:', error?.message || error);
  }

  if (cachedSummary) {
    const staleSummary = { ...cachedSummary, syncStatus: 'stale' };
    await fs.writeFile(githubStatusPublicPath, `${JSON.stringify(staleSummary, null, 2)}\n`, 'utf8');
    return staleSummary;
  }

  return null;
}

await ensureDir(path.join(publicDir, '.well-known'));

await generateLlmsFiles({ projectRoot, siteOrigin });
const githubActivityEntries = await buildGithubActivityFeed();
await buildGithubStatusFeed();
await buildSiteContext({
  dataDir,
  outputDir: publicDir,
  siteOrigin,
  githubActivityEntries,
  now: isoDate,
});

const categoryConfigPath = path.join(projectRoot, 'data', 'bento-categories.json');
const categoryConfig = JSON.parse(await fs.readFile(categoryConfigPath, 'utf8'));
const canonicalCategoryRoutes = [
  '/contact',
  '/contact/form',
  '/commitments',
  '/promises',
  '/executive',
  '/advisory',
  '/flagships',
  ...categoryConfig.categories.map((cat) => `/${cat.id}`),
];

const discoveredRoutes = await collectHtmlRoutes(publicDir);
const sitemapRoutes = Array.from(
  new Set(['/', '/llms.txt', '/llms-full.txt', '/rss.xml', ...canonicalCategoryRoutes, ...discoveredRoutes]),
).sort();

await fs.writeFile(path.join(publicDir, 'robots.txt'), buildRobotsTxt(), 'utf8');
await fs.writeFile(path.join(publicDir, 'sitemap.xml'), buildSitemapXml(sitemapRoutes), 'utf8');
await fs.writeFile(path.join(publicDir, '.well-known', 'api-catalog'), buildApiCatalog(), 'utf8');
