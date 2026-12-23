export const GITHUB_ATOM_FEED_URL = 'https://github.com/tbdavid2019.atom';
export const EXCLUDED_REPOSITORIES = ['david888-bento-portfolio'];

function decodeHtmlEntities(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function stripTags(value) {
  return decodeHtmlEntities(value).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractTagValue(source, tagName) {
  const match = source.match(new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'i'));
  return match ? stripTags(match[1]) : '';
}

function extractAlternateLink(source) {
  const match = source.match(/<link\b[^>]*rel="alternate"[^>]*href="([^"]+)"/i);
  return match ? decodeHtmlEntities(match[1]) : '';
}

export function isExcludedGithubActivity(entry) {
  const searchable = [entry.title, entry.url, entry.summary].filter(Boolean).join(' ').toLowerCase();
  return EXCLUDED_REPOSITORIES.some((repository) => searchable.includes(repository.toLowerCase()));
}

function extractRepoKey(entry) {
  const urlMatch = String(entry.url || '').match(/github\.com\/([^/]+\/[^/]+)/i);
  if (urlMatch) {
    return urlMatch[1].toLowerCase();
  }
  return String(entry.title || '').trim().toLowerCase();
}

export function cleanGithubActivitySummary(summary) {
  const text = String(summary || '').replace(/\s+/g, ' ').trim();
  if (!text) return '';
  // Strip redundant GitHub Atom push prefix like:
  // "tbdavid2019 pushed to main in tbdavid2019/repo · December 22, 2026 13:04 1 commit to main e4cedbd "
  const cleaned = text
    .replace(/^[^·]+·\s*[A-Z][a-z]+\s+\d{1,2},\s+\d{4}\s+\d{1,2}:\d{2}\s+\d+\s+commits?\s+to\s+\S+\s+[0-9a-f]{7,40}\s+/i, '')
    .replace(/^\S+\s+pushed\s+to\s+\S+\s+in\s+\S+\s*/i, '')
    .trim();
  return cleaned || text;
}

export function parseGithubAtomFeed(xml, { limit = 4 } = {}) {
  const seenRepos = new Set();
  const parsed = Array.from(xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g))
    .map((match) => {
      const entry = match[1];
      return {
        title: extractTagValue(entry, 'title'),
        url: extractAlternateLink(entry),
        updated: extractTagValue(entry, 'updated'),
        summary: cleanGithubActivitySummary(extractTagValue(entry, 'content') || extractTagValue(entry, 'summary')),
      };
    })
    .filter((entry) => entry.title && /^https?:\/\//i.test(entry.url))
    .filter((entry) => !isExcludedGithubActivity(entry));

  const deduped = [];
  for (const entry of parsed) {
    const repoKey = extractRepoKey(entry);
    if (seenRepos.has(repoKey)) continue;
    seenRepos.add(repoKey);
    deduped.push(entry);
    if (deduped.length >= limit) break;
  }
  return deduped;
}

export function createGithubActivityPayload(entries, lastSyncedAt, syncStatus = 'ok') {
  return {
    entries,
    lastSyncedAt,
    syncStatus,
    excludedRepositories: EXCLUDED_REPOSITORIES,
  };
}

export function createStaleGithubActivityPayload(existingPayload, fallbackSyncedAt = null) {
  return {
    ...createGithubActivityPayload(
      Array.isArray(existingPayload?.entries) ? existingPayload.entries : [],
      existingPayload?.lastSyncedAt || fallbackSyncedAt,
      'stale',
    ),
  };
}

export async function fetchGithubAtomFeed({
  fetchImpl = globalThis.fetch,
  timeoutMs = 10_000,
} = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchImpl(GITHUB_ATOM_FEED_URL, {
      headers: {
        Accept: 'application/atom+xml, application/xml;q=0.9, text/xml;q=0.8',
      },
      signal: controller.signal,
    });
    if (!res || !res.ok) {
      throw new Error(`GitHub Atom feed HTTP ${res?.status || 'unknown'}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}
