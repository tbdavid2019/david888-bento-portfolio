import fs from 'fs/promises';
import path from 'path';

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, 'dist');
const indexPath = path.join(distDir, 'index.html');

const profilePath = path.join(projectRoot, 'data/bento-profile.json');
const linksPath = path.join(projectRoot, 'data/bento-links.json');
const categoriesPath = path.join(projectRoot, 'data/bento-categories.json');
const contentPath = path.join(projectRoot, 'data/profile-content.json');

const escapeAttr = (value) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const safeHttpUrl = (value) => {
  try {
    const parsed = new URL(String(value || ''));
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : '';
  } catch {
    return '';
  }
};

const safeJsonLd = (obj) =>
  JSON.stringify(obj, null, 2).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

function applyRouteHeadMetadata(baseHtml, { title, description, canonicalUrl }) {
  const safeTitle = escapeAttr(title);
  const safeDesc = escapeAttr(description);
  const safeUrl = escapeAttr(canonicalUrl);

  return baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeUrl}" />`,
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeUrl}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`,
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`,
    );
}

async function run() {
  try {
    console.log('Starting pre-rendering for SEO...');
    
    // Check if dist/index.html exists
    try {
      await fs.access(indexPath);
    } catch {
      throw new Error(`dist/index.html not found. Please run 'vite build' first.`);
    }

    const profile = JSON.parse(await fs.readFile(profilePath, 'utf8'));
    const rawLinks = JSON.parse(await fs.readFile(linksPath, 'utf8'));
    const links = rawLinks.filter((item) => !item.hidden);
    const categoryConfig = JSON.parse(await fs.readFile(categoriesPath, 'utf8'));
    const categories = categoryConfig.categories;
    const content = JSON.parse(await fs.readFile(contentPath, 'utf8'));
    let html = await fs.readFile(indexPath, 'utf8');

    // 1. Generate SEO Description & Keywords
    const description = `${content.zh.headline} 曾帶領 100+ 人跨區工程與外部供應商團隊，專注企業架構升級、CRM/ERP 系統整併、AI 產品化落地與技術盡調（Tech DD）。`;
    const descriptionEn = `${content.en.headline} A hands-on enterprise CTO & technical strategy partner scaling platforms, production AI, and 100+ person engineering organizations.`;
    const combinedDesc = `${description} ${descriptionEn}`;
    const metaDescription = `${description} ${descriptionEn}`;
    const keywords = "David Chiang, David888, CTO, Technical Advisor, 技術顧問, 系統架構, 軟體開發, 跨系統整合, AI 應用, 具身智能, 瀏覽器外掛, Telegram Bots";

    // 2. Extract Social Links for Structured Data
    const socialUrls = links
      .filter(item => item.tag === 'social' && item.url)
      .map(item => item.url);
    const sameAs = Array.from(new Set([
      "https://github.com/tbdavid2019",
      "https://www.linkedin.com/in/david11111/",
      ...socialUrls
    ]));

    const schemaJson = {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": profile.name,
      "alternateName": "David888",
      "url": "https://david888.com/",
      "image": "https://david888.com/bento/og-me.jpg",
      "jobTitle": "CTO & Technical Advisor",
      "description": combinedDesc,
      "sameAs": sameAs
    };

    const headInjections = `
  <!-- Additional SEO Meta Tags & Structured Data -->
  <meta name="keywords" content="${escapeAttr(keywords)}" />
  <meta property="og:image" content="https://david888.com/bento/og-me.jpg" />
  <meta property="og:locale" content="zh_TW" />
  <meta property="og:locale:alternate" content="en_US" />
  <meta property="og:site_name" content="David888.com" />
  <script type="application/ld+json">
${safeJsonLd(schemaJson)}
  </script>
`;

    // 3. Generate Pre-rendered HTML content
    let preRenderedContent = `
  <div class="sr-only">
    <header>
      <h1>${escapeAttr(profile.name)}</h1>
      <p><strong>Contact:</strong> ${escapeAttr(profile.contactLine)} / ${escapeAttr(profile.contactLineEn || '')}</p>
      
      <h2>${escapeAttr(content.zh.headline)}</h2>
      <h3>${escapeAttr(content.zh.subHeadline)}</h3>
      <div>
        ${content.zh.body.map(block => {
          if (block.kind === 'sectionTitle') return `<h4>${escapeAttr(block.text)}</h4>`;
          if (block.kind === 'bullet') return `<li>${escapeAttr(block.text)}</li>`;
          if (block.kind === 'note') return `<p><em>${escapeAttr(block.text)}</em></p>`;
          return `<p>${escapeAttr(block.text)}</p>`;
        }).join('\n        ')}
      </div>
      
      <h2>${escapeAttr(content.en.headline)}</h2>
      <h3>${escapeAttr(content.en.subHeadline)}</h3>
      <div>
        ${content.en.body.map(block => {
          if (block.kind === 'sectionTitle') return `<h4>${escapeAttr(block.text)}</h4>`;
          if (block.kind === 'bullet') return `<li>${escapeAttr(block.text)}</li>`;
          if (block.kind === 'note') return `<p><em>${escapeAttr(block.text)}</em></p>`;
          return `<p>${escapeAttr(block.text)}</p>`;
        }).join('\n        ')}
      </div>
    </header>
    
    <main>
      <h2>作品與連結 (Portfolio &amp; Links)</h2>
`;

    const groupedItems = {};
    for (const item of links) {
      const tag = item.tag || 'others';
      if (!groupedItems[tag]) {
        groupedItems[tag] = [];
      }
      groupedItems[tag].push(item);
    }

    for (const cat of categories) {
      const items = groupedItems[cat.id] || [];
      if (items.length === 0) continue;
      
      preRenderedContent += `
      <section>
        <h3>${escapeAttr(cat.title)} (${escapeAttr(cat.titleEn)})</h3>
        <p><em>${escapeAttr(cat.summary)}</em></p>
        <ul>
`;
      
      for (const item of items) {
        const title = item.titleEn ? `${item.title} / ${item.titleEn}` : item.title;
        const desc = item.descriptionEn ? `${item.description || ''} / ${item.descriptionEn}` : (item.description || '');
        const url = safeHttpUrl(item.url || '');
        
        preRenderedContent += `          <li>
            <strong>${escapeAttr(title)}</strong>
            ${url ? ` - <a href="${escapeAttr(url)}">${escapeAttr(url)}</a>` : ''}
            ${desc ? `<br/><span>${escapeAttr(desc)}</span>` : ''}
          </li>\n`;
      }
      
      preRenderedContent += `        </ul>
      </section>\n`;
    }

    preRenderedContent += `    </main>
  </div>`;

    // 4. Update root head metadata cleanly & inject structured data
    html = applyRouteHeadMetadata(html, {
      title: `${profile.name} (David888) | CTO & Technical Advisor`,
      description: metaDescription,
      canonicalUrl: 'https://david888.com/',
    });
    if (html.includes('</head>')) {
      html = html.replace('</head>', `${headInjections}\n</head>`);
    } else {
      console.warn('Could not find </head> tag to inject meta tags.');
    }

    // 5. Inject Body elements inside root container
    if (html.includes('<div id="root"></div>')) {
      html = html.replace('<div id="root"></div>', `<div id="root">${preRenderedContent}</div>`);
    } else if (html.includes('<div id="root">')) {
      // Handle cases where build might have modified the whitespace
      html = html.replace(/<div id="root">\s*<\/div>/, `<div id="root">${preRenderedContent}</div>`);
    } else {
      console.warn('Could not find <div id="root"></div> to inject pre-rendered content.');
    }

    // 6. Save modifications for root index.html
    await fs.writeFile(indexPath, html, 'utf8');

    // 7. Generate Canonical Route static HTML entrypoints for direct URL navigation
    const categoryMetaById = Object.fromEntries(
      categories.map((cat) => [
        cat.id,
        {
          title: `${cat.title} (${cat.titleEn}) | ${profile.name}`,
          description: `${cat.summary || ''} ${cat.summaryEn || ''}`.trim() || metaDescription,
        },
      ]),
    );

    const routeMetadata = {
      contact: {
        title: `預約經營層合作對焦 | ${profile.name}`,
        description: 'Direct executive concierge and verified inquiry form for CTO leadership, enterprise architecture transformation, AI commercialization, and Tech DD.',
      },
      'contact/form': {
        title: `直接預約合作表單 | ${profile.name}`,
        description: 'Submit an executive technical advisory, CTO leadership, or strategic partnership inquiry directly to David Chiang.',
      },
      commitments: {
        title: `5 個交付標準 (5 Standards of Execution) | ${profile.name}`,
        description: '商業對齊、高槓桿投資、百人級組織治理、核心系統韌性、實戰落地。',
      },
      promises: {
        title: `5 個交付標準 (5 Standards of Execution) | ${profile.name}`,
        description: '商業對齊、高槓桿投資、百人級組織治理、核心系統韌性、實戰落地。',
      },
      executive: {
        title: `企業合作與 CTO 實績 | ${profile.name}`,
        description: '企業技術策略顧問 / Fractional CTO、技術長 / 研發副總、企業架構體檢與投資前技術盡調（Tech DD）。',
      },
      advisory: {
        title: `企業合作與 CTO 實績 | ${profile.name}`,
        description: '企業技術策略顧問 / Fractional CTO、技術長 / 研發副總、企業架構體檢與投資前技術盡調（Tech DD）。',
      },
      systems: {
        title: `技術與金融系統總覽 (Enterprise, Quant & AI Systems) | ${profile.name}`,
        description: '台美股量化與估值平台、AI Agent Skills & MCP 工具與雲端生產力產品總覽。',
      },
      media: {
        title: `媒體、Blog & Podcast (Media Hub) | ${profile.name}`,
        description: '自動同步 DAVID888 Daily 播客、技術與架構部落格文章、YouTube 頻道與 Threads 動態。',
      },
      playground: {
        title: `娛樂、生活與玄學實驗室 (Playground) | ${profile.name}`,
        description: '獨立收錄 3D 視覺與 WebXR 互動實驗、遊戲原型、台灣生活地圖工具與奇門曆法玄學系統。',
      },
      fun: {
        title: `娛樂、生活與玄學實驗室 (Playground) | ${profile.name}`,
        description: '獨立收錄 3D 視覺與 WebXR 互動實驗、遊戲原型、台灣生活地圖工具與奇門曆法玄學系統。',
      },
      flagships: {
        title: `主力技術系統 (Flagship Production Systems) | ${profile.name}`,
        description: 'Showcase of live enterprise-grade production platforms: Quant Finance, Multi-Agent RAG, Security & MCP Engines.',
      },
      experiments: {
        title: `娛樂、生活與玄學實驗室 (Playground) | ${profile.name}`,
        description: '3D WebXR experiments, interactive games, lifestyle maps, and Qi/metaphysics systems.',
      },
      metaphysics: {
        title: `娛樂、生活與玄學實驗室 (Playground) | ${profile.name}`,
        description: 'Qi & metaphysics systems, 3D WebXR visuals, interactive games, and lifestyle tools.',
      },
      ...categoryMetaById,
    };

    const canonicalRoutes = Array.from(
      new Set([
        'contact',
        'contact/form',
        'commitments',
        'promises',
        'executive',
        'advisory',
        'systems',
        'media',
        'playground',
        'fun',
        'flagships',
        'experiments',
        'metaphysics',
        ...categories.map((cat) => cat.id),
      ]),
    );

    for (const route of canonicalRoutes) {
      const routeDir = path.join(distDir, route);
      await fs.mkdir(routeDir, { recursive: true });
      const routeCanonicalUrl = `https://david888.com/${route}`;
      const meta = routeMetadata[route] || {
        title: `${profile.name} | ${route}`,
        description: metaDescription,
      };
      const routeHtml = applyRouteHeadMetadata(html, {
        title: meta.title,
        description: meta.description,
        canonicalUrl: routeCanonicalUrl,
      });
      await fs.writeFile(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
    }

    // Fallback 404.html for GitHub Pages SPA subpaths
    await fs.writeFile(path.join(distDir, '404.html'), html, 'utf8');

    console.log('Pre-rendering and Canonical Route generation completed successfully!');
  } catch (error) {
    console.error('Pre-rendering failed:', error);
    process.exit(1);
  }
}

run();
