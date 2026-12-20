import fs from 'node:fs/promises';
import path from 'node:path';

function formatLlmsTitle(item, separator = 'parenpair') {
  const zh = String(item?.title || '').trim();
  const en = String(item?.titleEn || '').trim();
  if (zh && en) {
    const zhLower = zh.toLowerCase();
    const enLower = en.toLowerCase();
    if (zhLower === enLower || zhLower.includes(enLower)) return zh;
    if (enLower.includes(zhLower)) return en;
    return separator === 'slash' ? `${zh} / ${en}` : `${zh} (${en})`;
  }
  return zh || en;
}

export function buildLlmsTxt({ profile, links, content, siteOrigin, categories }) {
  const lines = [
    '# David Chiang (David888) - CTO & Technical Advisor Portfolio',
    '',
    `> ${content.zh.headline} / ${content.en.headline}. A CTO & Technical Advisor specializing in enterprise architecture, legacy refactoring, and business value creation.`,
    '',
    'David Chiang (David888) is a CTO and Technical Advisor with 10+ years of enterprise engineering leadership.',
    'Specializing in technical due diligence, enterprise platform architecture, cross-system data integration, AI/LLM integration, Chrome extensions, Telegram & LINE bots, and developer tools.',
    '',
    `- Contact: Verified web contact form at ${siteOrigin}/contact (anti-spam protected, double opt-in dispatch to David)`,
    `- Website: ${siteOrigin}/`,
    `- Executive Advisory & CTO Dossier: ${siteOrigin}/executive`,
    `- 5 Core Commitments (Direct Route): ${siteOrigin}/commitments`,
    `- Flagship Systems Showcase: ${siteOrigin}/flagships`,
    `- Agent Skills & MCP Directory: ${siteOrigin}/agent-skills`,
    `- GitHub: https://github.com/tbdavid2019`,
    `- LinkedIn: https://www.linkedin.com/in/david11111/`,
    `- Location / Availability: ${profile.contactLine || '台北/高雄 可合作'} (${profile.contactLineEn || 'Taipei / Kaohsiung / Remote collaboration'})`,
    `- Service Models: Full-time / Part-time / Advisory (No gambling, crypto, or exchange projects)`,
    '',
    '## Agent & Machine-Readable Endpoints',
    '',
    `- Concise Directory (/llms.txt): ${siteOrigin}/llms.txt`,
    `- Full Context & Specifications (/llms-full.txt): ${siteOrigin}/llms-full.txt`,
    `- Unified RSS 2.0 Feed (/rss.xml): ${siteOrigin}/rss.xml`,
    `- Structured Site Context JSON (/site-context.json): ${siteOrigin}/site-context.json`,
    `- Live Feed Summary JSON (/feed-summary.json): ${siteOrigin}/feed-summary.json`,
    `- Discovery Index (/docs/api/): ${siteOrigin}/docs/api/`,
    '',
    '## Core Expertise & Advisory Services',
    '',
    '- Flexible Technical Advisory: One-off reviews, monthly/quarterly retainers, project accompaniment, or long-term partnerships—domain-agnostic (enterprise systems, AI, embodied AI, and emerging technologies).',
    '- CTO / VP of Engineering (Any Team Size): Building engineering workflows from 0 to 1 for lean teams, backed by hands-on experience leading up to 100+ people across regions.',
    '- System Health Check & Tech Assessment (incl. Tech DD): Plain-language review of architecture, code quality, security settings, bottlenecks, and SPOF.',
    '',
  ];

  const grouped = {};
  for (const item of links) {
    if (item.hidden) continue;
    const tag = item.tag || 'others';
    if (!grouped[tag]) grouped[tag] = [];
    grouped[tag].push(item);
  }

  let executiveAdded = false;
  for (const category of categories) {
    const items = grouped[category.id] || [];
    if (items.length === 0) continue;

    lines.push(`## ${category.titleEn}`);
    lines.push('');

    for (const item of items) {
      const title = formatLlmsTitle(item, 'parenpair');
      const rawUrl = item.url || '';
      const url = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `${siteOrigin}${rawUrl.startsWith('/') ? '' : '/'}${rawUrl}`;
      const extras = [];
      if (item.installCommand) extras.push(`Install: \`${item.installCommand}\``);
      if (item.mcpConfig?.url) extras.push(`MCP (${item.mcpConfig.type || 'http'}): ${item.mcpConfig.url}`);
      const desc = [item.description || item.descriptionEn || '', ...extras].filter(Boolean).join(' — ');
      lines.push(desc ? `- [${title}](${url}): ${desc}` : `- [${title}](${url})`);
    }
    lines.push('');

    if (category.id === 'social' && !executiveAdded) {
      executiveAdded = true;
      lines.push('## Ways to Work & Executive Advisory');
      lines.push('');
      lines.push(`- [Executive Advisory & CTO Dossier / 合作方式與經歷](${siteOrigin}/executive): 不限團隊規模、合作週期或技術領域（軟體系統、AI 到具身智能皆可談）；小團隊可從 0 到 1 建流程，也帶過最高 100+ 人跨區團隊。`);
      lines.push(`- [Flexible Technical Advisory / 彈性技術顧問合作](${siteOrigin}/executive): 單次諮詢、按月／按季或專案配合皆可，協助架構檢視、技術選型、雲端成本控管與招募。`);
      lines.push(`- [CTO & VP of Engineering / 技術長與研發主管](${siteOrigin}/executive): 不限團隊規模與領域，協助從 0 到 1 建流程或帶領跨區研發團隊，關鍵問題直接進場解掉。`);
      lines.push(`- [System Health Check & Tech Assessment / 系統體檢與技術風險評估](${siteOrigin}/executive): 約 1–2 週交付白話報告，看清架構、程式碼品質、資安風險、技術債與單點故障（亦適用投資前 Tech DD）。`);
      lines.push(`- [5 Working Principles / 5 個做事原則](${siteOrigin}/commitments): 選對方向不盲目追新、算清成本、團隊大小都能帶、遇到問題直接進場不甩鍋、講完要能做出來。`);
      lines.push('');
    }
  }

  if (!executiveAdded) {
    lines.push('## Ways to Work & Executive Advisory');
    lines.push('');
    lines.push(`- [Executive Advisory & CTO Dossier / 合作方式與經歷](${siteOrigin}/executive): 不限團隊規模、合作週期或技術領域（軟體系統、AI 到具身智能皆可談）；小團隊可從 0 到 1 建流程，也帶過最高 100+ 人跨區團隊。`);
    lines.push(`- [Flexible Technical Advisory / 彈性技術顧問合作](${siteOrigin}/executive): 單次諮詢、按月／按季或專案配合皆可，協助架構檢視、技術選型、雲端成本控管與招募。`);
    lines.push(`- [CTO & VP of Engineering / 技術長與研發主管](${siteOrigin}/executive): 不限團隊規模與領域，協助從 0 到 1 建流程或帶領跨區研發團隊，關鍵問題直接進場解掉。`);
    lines.push(`- [System Health Check & Tech Assessment / 系統體檢與技術風險評估](${siteOrigin}/executive): 約 1–2 週交付白話報告，看清架構、程式碼品質、資安風險、技術債與單點故障（亦適用投資前 Tech DD）。`);
    lines.push(`- [5 Working Principles / 5 個做事原則](${siteOrigin}/commitments): 選對方向不盲目追新、算清成本、團隊大小都能帶、遇到問題直接進場不甩鍋、講完要能做出來。`);
    lines.push('');
  }

  return lines.join('\n').trim() + '\n';
}

export function buildLlmsFullTxt({ profile, links, content, siteOrigin, categories }) {
  const baseLlmsTxt = buildLlmsTxt({ profile, links, content, siteOrigin, categories });

  const fullLines = [
    baseLlmsTxt.trim(),
    '',
    '---',
    '',
    '# Full Profile & Background Context',
    '',
    '## About David Chiang (Traditional Chinese)',
    '',
    `### ${content.zh.headline}`,
    `> ${content.zh.subHeadline}`,
    '',
  ];

  for (const block of content.zh.body) {
    if (block.kind === 'sectionTitle') {
      fullLines.push(`#### ${block.text}`);
    } else if (block.kind === 'bullet') {
      fullLines.push(`- ${block.text}`);
    } else if (block.kind === 'note') {
      fullLines.push(`> ${block.text}`);
    } else {
      fullLines.push(block.text);
    }
    fullLines.push('');
  }

  fullLines.push('## About David Chiang (English)');
  fullLines.push('');
  fullLines.push(`### ${content.en.headline}`);
  fullLines.push(`> ${content.en.subHeadline}`);
  fullLines.push('');

  for (const block of content.en.body) {
    if (block.kind === 'sectionTitle') {
      fullLines.push(`#### ${block.text}`);
    } else if (block.kind === 'bullet') {
      fullLines.push(`- ${block.text}`);
    } else if (block.kind === 'note') {
      fullLines.push(`> ${block.text}`);
    } else {
      fullLines.push(block.text);
    }
    fullLines.push('');
  }

  fullLines.push('## Detailed Item Catalog');
  fullLines.push('');

  for (const item of links) {
    if (item.hidden) continue;
    const title = formatLlmsTitle(item, 'slash');
    const url = item.url || '';
    const descZh = item.description || '';
    const descEn = item.descriptionEn || '';

    fullLines.push(`### ${title}`);
    if (url) fullLines.push(`- URL: ${url}`);
    if (item.tag) fullLines.push(`- Category: ${item.tag}`);
    if (item.section) fullLines.push(`- Section: ${item.section}`);
    if (item.installCommand) fullLines.push(`- Install Command: \`${item.installCommand}\``);
    if (item.docUrl) fullLines.push(`- Documentation / Package: ${item.docUrl}`);
    if (item.mcpConfig?.url) fullLines.push(`- MCP Server: ${item.mcpConfig.url} (${item.mcpConfig.type || 'http'})`);
    if (Array.isArray(item.techStack) && item.techStack.length > 0) {
      fullLines.push(`- Tech / Tools: ${item.techStack.join(', ')}`);
    }
    if (descZh) fullLines.push(`- Description (ZH): ${descZh}`);
    if (descEn) fullLines.push(`- Description (EN): ${descEn}`);
    fullLines.push('');
  }

  return fullLines.join('\n').trim() + '\n';
}

export async function generateLlmsFiles({ projectRoot = process.cwd(), siteOrigin = 'https://david888.com' } = {}) {
  const dataDir = path.join(projectRoot, 'data');
  const publicDir = path.join(projectRoot, 'public');

  const profile = JSON.parse(await fs.readFile(path.join(dataDir, 'bento-profile.json'), 'utf8'));
  const links = JSON.parse(await fs.readFile(path.join(dataDir, 'bento-links.json'), 'utf8'));
  const categoryConfig = JSON.parse(await fs.readFile(path.join(dataDir, 'bento-categories.json'), 'utf8'));
  const content = JSON.parse(await fs.readFile(path.join(dataDir, 'profile-content.json'), 'utf8'));

  const categories = categoryConfig.categories;
  const llmsTxtContent = buildLlmsTxt({ profile, links, content, siteOrigin, categories });
  const llmsFullTxtContent = buildLlmsFullTxt({ profile, links, content, siteOrigin, categories });

  await fs.writeFile(path.join(publicDir, 'llms.txt'), llmsTxtContent, 'utf8');
  await fs.writeFile(path.join(publicDir, 'llms-full.txt'), llmsFullTxtContent, 'utf8');

  return {
    llmsTxt: llmsTxtContent,
    llmsFullTxt: llmsFullTxtContent,
  };
}
