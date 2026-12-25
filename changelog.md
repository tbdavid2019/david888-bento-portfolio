# Changelog

## [2026-12-25] - Retire Archived SoundOn 「商業報告」 References & Align with `podcast.david888.com`

- **移除停維舊版 SoundOn 連結 (`data/bento-links.json`, `data/bento-categories.json`)**：刪除 `player.soundon.fm/p/david777/` 並隱藏對應舊播放清單，改為收錄現行 `https://podcast.david888.com/`（**DAVID888 Daily 每日放送**）；同時修正 `social` 分類摘要與 `lib/suite-apps.ts` 中的「商業報告」文案為「每日 AI 科技新聞播客」。
- **同步站內探索檔案 (`public/llms.txt`, `public/llms-full.txt`)**：重新生成以反映現行 Podcast 入口。

## [2026-12-24] - Add Bottom-Left `⊞ 888` Suite Switcher Capsule (`components/SuiteSwitcherCapsule.tsx`, `App.tsx`)

- **新增左下角 `⊞ 888` 套件快捷膠囊 (`components/SuiteSwitcherCapsule.tsx`)**：比照 `888wiki` / `8882fa` 的左下角互動習慣，對齊右下角回到頂端鈕高度（`bottom-[calc(5.75rem+env(safe-area-inset-bottom))] left-4`，閃避底部小秘書 Dock）。
- **收錄完整 `*.david888.com` 快捷啟動清單**：上方分組提供 888 生產力套件 7 件套（`888wiki`、`888keep`、`888CloudSSH`、`888tools`、`8882fa`、`888PassWD`、`888box`），下方分組補充 `2MD`、`888news`、`StockBot`、`StockQuant`、`Store Pulse`、`Font Workbench`、`WebTalk 333`、`888a2a-lite`、`Daily Podcast`、`奇門遁甲` 與 `888ip`，支援中英文、深淺色主題、點外部或按 `Esc` 收合。
- **補齊測試 (`test/suite-switcher.test.mjs`)**：驗證 7 件套與線上服務清單、左下角定位與 `ContactDialog` 開啟時自動隱藏邏輯。

## [2026-12-23] - Consolidate `paper-daily` Entry & Sharpen Engineering Positioning (`data/bento-links.json`, `public/*`)

- **整併 `paper-daily` 重複卡片 (`data/bento-links.json`)**：移除「Web 產品與服務」分類下定位偏學術追蹤的重複條目，集中保留「Skills / Multi-Agent 與知識工作流」中的 **論文雷達 Agent Skill** 作為單一入口，並補上 `每日雷達日報`（`https://tbdavid2019.github.io/paper-daily/`）連結與 `techStack` 標籤，文案改為聚焦多來源增量去重、Jev/Clef 雙軌決策篩選與無人值守研究管線。
- **同步站內探索檔案 (`public/llms.txt`, `public/llms-full.txt`, `public/site-context.json`, `public/sitemap.xml`)**：重新執行 `npm run prebuild` 與測試驗證一致性。

## [2026-12-21] - Sync Latest `tbdavid2019` GitHub Projects & Flagship Domains (`font`, `webtalk`, `a2a`, and 15+ Production Repos)

### Flagship Showcase & Portfolio Catalog (`components/FlagshipShowcase.tsx`, `data/bento-links.json`, `data/github-featured.json`)
- **擴充 10 大主力線上系統 (`components/FlagshipShowcase.tsx`)**：新增 `font.david888.com`（888 字體檔加工台）、`webtalk.david888.com`（WebTalk 333 免後端網站即時聊天室與 AI 摘要）與 `a2a.david888.com`（888a2a-lite 公用 A2A Agent 通訊中繼與多代理協作大廳），並為 `podcast.david888.com`、`qi.david888.com` 與 `storepulse.david888.com` 補齊公開 `repoUrl`。
- **更新與補齊 `data/bento-links.json` GitHub 最新專案**：
  - 修正 **WebTalk 333** 網址由舊版 `webtalk-nine.vercel.app` 升級至正式網域 `https://webtalk.david888.com/`，升級為主力系統（`flagship: true`）並補上 `chrome-webtalk` 原始碼連結；將 **888 字體檔加工台**（`font.david888.com`）標記為主力系統。
  - 新增 **888a2a-lite**（`https://a2a.david888.com/`）、**888CloudSSH**（`https://ssh.david888.com/`）、**888keep**（`https://keep.david888.com/`）、**888IP**（`https://ip.david888.com/` 與 `/mcp` 遠端診斷端點）、**333shortlink**（`https://glsoft.ai/`）、**888 圖片工具箱**（`888imgtools`）、**888 系列繁體字型**（`fonts-TW`，30★）、**newsnow**（`https://news.david888.com/`）、**AI Hedge Fund API v2.0**（`https://hedgeapi.afpicapital.com/` 與 `/skill.md`，64★）、**Stock Index API**（`stock-index-api`）、**ClawDashboard2**（18★）、**momoBOOK 開放式改機方案 & E-Ink 閱讀桌面**（`moobook-888-launcher`，20★）、**AI Avatar Bot**、**OSINT Monitor**、**企業日報／週報回報系統**（`dailyweeklyReport`）、**Nook (WebTalk Vue)**、**888漫步旅遊**（`888travel`）與 **Cyberpunk 3D 粒子手勢互動系統**（`fe-3d-cinema`）。
  - 為既有 25+ 個公開開源項目（`store-pulse`、`taiwan-company-network`、`888box`、`888tools`、`888wiki`、`888desturl`、`qimen`、`life-destiny-kline`、`answerbook-api`、Telegram/LINE bots、Chrome 公開擴充套件、3D 視覺專案等）補齊 `repoUrl`（嚴格排除私有倉庫）。
- **圖示與同步資料更新 (`types/index.ts`, `components/cards/BentoLinkCard.tsx`, `data/github-featured.json`, `public/*`)**：
  - 於 `BentoLinkCard` 與 `types/index.ts` 新增 `terminal`、`globe`、`image`、`sticky-note`、`layout-dashboard`、`tablet` 圖示註冊。
  - 更新 `data/github-featured.json` 並重新執行 `npm run prebuild`，同步更新 `data/github-context-cache.json`、`public/llms.txt`、`public/llms-full.txt`、`public/site-context.json`、`public/feed-summary.json`、`public/rss.xml`、`public/sitemap.xml` 與 `public/github-activity.json`。
  - 同步更新 `test/portfolio-taxonomy.test.mjs`、`test/bento-navigation.test.mjs` 與 `test/site-search.test.mjs` 驗證新網域、分類數量與欄位完整性。
- **2MD 網域全面遷移至 `https://2md.david888.com/`**：
  - 移除並替換 `components/FlagshipShowcase.tsx`、`data/bento-links.json`、`data/profile-content.{zh,en}.md`、`scripts/threads-context.mjs`、`components/BentoGrid.tsx`、`index.css`、`README.md`、`openspec/specs/scheduled-context-sync/spec.md`、`test/context-sync.test.mjs`、`test/bento-navigation.test.mjs` 及生成檔案中的 `2md.aiurl.tw` 為 `2md.david888.com`。

## [2026-12-20] - Clarify Engagement Team-Size Flexibility Copy (修正合作方式「100+ 人」易被誤解為接案門檻之文案)

### Copy & UX Conversion (`components/ExecutiveBriefing.tsx`, `data/profile-content.zh.md`, `data/profile-content.en.md`)
- 將「技術長 / 研發部門負責人 (CTO / VP of Engineering)」卡片與對應個人簡介、合作方式導言及經歷指標由「帶領 100+ 人跨區工程...」調整為「**團隊規模不限**」（小團隊可從 0 到 1 建立工程制度與交付節奏，並保留「最高具備帶領 100+ 人跨區組織的實戰經驗」作為能力上限背書），避免中小企業與新創誤以為門檻過高而不敢洽詢。

- **合作週期彈性化**：將「一年期企業技術顧問約／Annual Retainer／12-Month Retainer」調整為「**彈性技術顧問合作**」，明示單次諮詢、按月、按季、專案陪跑或年度皆可配合。
- **跨技術領域不設限**：將顧問與技術長卡片中偏向「零售電商」的描述改寫為不限產業與技術領域，涵蓋企業系統整合、AI 應用、**具身智能**與新興技術（電商與 CRM/ERP 改列為過往代表實績）。
- **在地化白話命名**：將台灣企業主較陌生的「技術盡職調查 (Tech DD)」改以「**系統體檢與技術風險評估**」為主標題，移除「消融試驗」等生硬術語並保留投資前評估／Tech DD 檢索關鍵字。

- **精簡去廢話與移除頁首「電商」標籤 (`components/Navbar.tsx`, `components/ExecutiveBriefing.tsx`, `data/capabilities.json`)**：移除頁首副標「大型電商架構」限制，將三張合作卡片全面精簡為短句直白說法，刪除冗長套話。

- **重寫 `data/profile-content.{zh,en}.md`（5 大原則與簡介）**：全面改為短句直白口語，移除「親手建立技術基準」「隻身掌控大局」「拒絕簡報技術長」等企管套話與限制，並同步更新 `ProfileIntroduction.tsx` 卡片樣式比對前綴。

- **全站文案統一去套話與去設限**：同步清理 `index.html`（meta / OG / Twitter）、`ProfileCard.tsx`、`ProfileIntroduction.tsx`、`NextCategoryGuide.tsx`、`ContactDialog.tsx`、`lib/contact-core.ts`、`lib/concierge-session.ts`、`lib/crm.ts`、`lib/context-retrieval.ts`、`scripts/llms-txt.mjs` 與 `scripts/prerender.mjs` 中殘留的「年度顧問約／100+ 人門檻／電商標籤／盡職調查／消融試驗／企管腔套話」，全站統一為白話、跨領域（含 AI／具身智能）、規模與週期不限的口徑。

- **修復 `omp` 複審發現之漏網之魚 (`components/ProfileIntroduction.tsx`, `components/ExecutiveBriefing.tsx`, `public/llms.txt`, `public/llms-full.txt`, `public/site-context.json`, `public/feed-summary.json`, `public/rss.xml`)**：
  - 清除 `ProfileIntroduction.tsx` SVG 標章、展開後區塊標題（「經營層與董事會核心命題」→「做事原則」）、`aria-label` 與底部收合鈕中殘留的「5 大承諾」字樣，補齊 `5 個做事原則` 區塊樣式匹配並清除過時比對前綴。
  - 將 `ExecutiveBriefing.tsx` 顧問方案內部 ID 由 `annual-retainer` 改為 `flexible-advisory`。
  - 重新執行 `generate-discovery-files.mjs`，讓提交於 repo 的 `public/llms.txt`、`public/llms-full.txt`、`public/site-context.json` 與新版白話文案同步。

## [2026-12-20] - Impeccable & EGM Full Audit Remediation (安全性強化、無障礙/對比度修復、文件與規格對齊)

### Security & Backend Integrity (`vite.config.ts`, `api/contact.ts`, `lib/contact-core.ts`, `lib/crm.ts`, `lib/mailer.ts`, `functions/index.js`, `lib/webmcp.ts`, `scripts/*.mjs`)
- **移除 `GEMINI_API_KEY` 前端 bundle 注入 (`vite.config.ts`)**: 移除未使用的 `define` 區段，避免未來環境變數意外打包進公開前端產物；同時為 Vite dev middleware 補上 32 KB streaming 大小上限與安全錯誤回應。
- **強化請求驗證、逾時與防禦性錯誤處理 (`api/contact.ts`, `lib/contact-core.ts`, `lib/mailer.ts`, `lib/crm.ts`, `functions/index.js`)**:
  - `handleContactHttpRequest` 改為 streaming byte 計數（防 chunked bypass），`api/contact.ts` 補上 `JSON.parse` 防呆、32 KB 限制與更嚴格的 `/confirm` 與 `/chat` 路由比對。
  - 停止對訪客原始留言執行 `sanitizeSecretaryText`，避免將「AI」/「LLM」誤改為「小秘書」或遭刪除。
  - 為 Turnstile 與 Resend `fetch` 補上 8–10 秒 `AbortController` 逾時；將 `evaluateConversationWithClef` 單節點逾時由 25 秒降為 8 秒；`SmtpLineReader` 新增 64 KB buffer 上限；`lib/contact-core.ts` 支援 `env.fetchImpl` 注入並修正 LLM 分支 `revealEmail` 判斷。
  - `lib/crm.ts` 對 `403 turnstileFailed` 與 `429` 不再盲目降級至 Firebase，並將 `sendConciergeMessage` 預設模式對齊後端的 `'qa'`。
  - `functions/index.js` 對齊 `message.length < 5` 驗證、多收件人 `ADMIN_EMAIL` 與 `RESEND_FROM` 預設值，並以 `defineSecret('TURNSTILE_SECRET')` 掛載密鑰且正確 rethrow `HttpsError`。
- **WebMCP 與建置腳本 XSS/XML/URL 安全加固 (`lib/webmcp.ts`, `scripts/prerender.mjs`, `scripts/generate-discovery-files.mjs`, `scripts/llms-txt.mjs`, `scripts/build-site-context.mjs`, `scripts/github-activity.mjs`)**:
  - 修正 `normalizeLocale` 忽略 `'zh'` 的 bug，並在 `openItemUrl` 驗證 `http:`/`https:` 協定。
  - 為 `prerender.mjs` JSON-LD 跳脫 `<`/`>`（`\u003c`/`\u003e`）並對 HTML 與 URL 補齊跳脫與協定驗證；為 `sitemap.xml` 補上 XML escaping；為 Podcast/GitHub RSS 解析補上 `http(s)` 協定過濾；修復 `llms-txt.mjs` 重複括號標題。

### React Correctness, State & Accessibility (`App.tsx`, `index.html`, `index.css`, `tailwind.config.js`, `components/*`, `lib/*`)
- **修復 React Rules of Hooks 與全域狀態同步 (`App.tsx`, `lib/useConciergeSession.ts`, `lib/useSwipeCategory.ts`, `components/AdminConsole.tsx`, `components/FlagshipShowcase.tsx`, `components/TurnstileWidget.tsx`, `types/index.ts`)**:
  - 拆出 `<PortfolioApp />`，消除 `if (isAdmin) return` 後方呼叫 Hooks 的違規。
  - 統一於 `useEffect` 同步 `document.documentElement.lang`（`zh-Hant-TW` / `en`）、`document.title` 與 `<link rel="canonical">`，並於 `index.html` 改預設 `lang="zh-Hant-TW"` 與防 FOUC 深色模式初始化腳本，搭配 `localStorage` 與 `prefers-color-scheme` 記憶主題。
  - `useConciergeSession` 新增 `busyRef` 防同 tick 重複送出；`useSwipeCategory` 補上 `touchcancel` 狀態重置；`TurnstileWidget` 補齊輪詢分支 cleanup `isMounted = false`；`AdminConsole` 移除預設硬編碼信箱、補齊回覆讀取 `try/catch` 與按鈕 `disabled={busy}`；`FlagshipShowcase` 修正 `setCopiedKey(null)` 型別錯誤並於 `LinkCardData` 補上 `docLabelZh?: string`。
- **無障礙（A11y）、對比度、動效與響應式修復 (`index.css`, `index.html`, `components/*`)**:
  - 移除 `index.css` 全域 `0.01ms` `prefers-reduced-motion` 強制凍結，改為保留載入回饋並關閉裝飾性 bounce/ping；同步在 `Navbar`、`BentoGrid`、`ProfileIntroduction`、`ContactDialog` 所有 JS `scrollIntoView`/`scrollTo` 尊重 `prefers-reduced-motion`。
  - 修正對比度：`PodcastFeedCard`（`#ff7a00` → `#c2410c`）、`ProfileIntroduction`（`emerald-600/500` → `emerald-700/dark:emerald-400` 配高對比文字）、`NextCategoryGuide`（`emerald-700`）、`ContactDialog`（淺色模式圖示 `#ffb010` → `#a9471d`），並將 `animate-bounce` 換為溫和 `animate-pulse`。
  - 消除 `ProfileIntroduction` 中巢狀互動元素（改為 sibling `<button>`）並補上 `<ExecutiveCommitmentSeal>` 的 `role="img"`；為 `ProfileCard` QR modal 補上 focus trap、初始聚焦與關閉還原；為 `ContactDialog` 與 `BottomConciergeDock` 對話紀錄補上 `role="log" aria-live="polite"`、tablist 方向鍵切換、表單 `noValidate`/`aria-invalid`、unmount 防護與剪貼簿 `.catch()`。
  - 放大 `Navbar` 搜尋清除鈕（`28×28px`）與建議標籤（`min-h-[32px]`），修正下拉選單 `max-w-[calc(100vw-24px)]` 防 320px 溢出，並補上 `<nav aria-label>` 與中文化主題切換 `aria-label`/`aria-pressed`。
  - 修正 `BentoGrid` 底部安全區（`env(safe-area-inset-bottom)`）與回到頂端按鈕避讓距離；修正 `BlogFeedCard` 與 `ProjectCard` 圖片 `loading="lazy" decoding="async"`；移除 `index.html` 重複的 scrollbar CSS 與 3.4 MB 阻塞式字型 preload，對齊 `tailwind.config.js` 字型堆疊與 `@font-face` `font-weight: 500`。

### Data, Spec & Documentation Alignment (`data/bento-profile.json`, `public/site.webmanifest`, `public/docs/api/index.html`, `components/BottomConciergeDock.tsx`, `README.md`, `.env.example`)
- 修正 `data/bento-profile.json` 頭像路徑為 `/bento/me.jpg` 並由 `ProfileCard.tsx` 直接讀取；同步 `public/site.webmanifest` 主題色為 `#ffb010` / `#fff0cc`。
- `BottomConciergeDock` 依 OpenSpec 規範實作 `/clear` 自動收合抽屜與 `/rss` 載入失敗時的回退提示，並清除未展開時的 dangling `aria-controls`。
- 更新 `README.md`、`.env.example` 與 `public/docs/api/index.html`，如實反映現行 AWS SES SMTP 主發 / Resend 備援、Double Opt-in、`CONFIRM_SECRET`、4 大分類與別名路由架構。

### Dependencies, Dead Code Cleanup & Semantic Card Refactor (`package.json`, `components/cards/*`, `components/BentoGrid.tsx`, `components/Navbar.tsx`, `public/fonts/`)
- **補齊 React 型別並移除未使用依賴 (`package.json`, `package-lock.json`)**: 新增 `@types/react@^19` 與 `@types/react-dom@^19`（`devDependencies`），並移除零引用的 `framer-motion`；修復 `@types/react` 啟用後揭露的 3 處真實型別錯誤（`BentoGrid.tsx` union type `'url' in item` narrowing、`Navbar.tsx` `itemKey` 轉字串）。
- **清理死碼與大型未使用資源**: 移除 `public/fonts/888Roundhand-Medium_TC.woff2`（3.1 MB）及零引用元件 `components/cards/{ProfileCard,ExperienceCard,StatusCard}.tsx`。
- **重構卡片語意與消除巢狀互動元件 (`components/cards/CardWrapper.tsx`, `components/cards/BentoLinkCard.tsx`)**: `CardWrapper` 改渲染 `<article>` 並保護 `onKeyDown` 僅於 `e.target === e.currentTarget` 觸發；`BentoLinkCard` 移除外層 `role="button"`，改以原生語意 `<a href={link.url}>` 搭配 stretched-link（`after:absolute after:inset-0`）涵蓋整張卡片點擊，並將 CLI/MCP 區塊、`#techStack` 按鈕與 `docUrl`/`repoUrl` 連結提升至 `relative z-10`，補齊 `docLabelZh?: string` 型別與剪貼簿 `.catch()`。

## [2026-12-07] - Conversational Q&A Greeting/Intro Fix & OpenAI-Compatible LLM Gateway Support (小秘書自然對話修復與 LLM Gateway 支援)

### Conversational Q&A & Gateway Integration (`lib/context-retrieval.ts`, `lib/contact-core.ts`, `lib/crm.ts`, `workers/contact-worker/wrangler.jsonc`, `.env.example`)
- **修復「你好」與身分詢問無法正常對話的問題 (`lib/context-retrieval.ts`, `lib/crm.ts`)**:
  - 新增 `classifyConversationalQuery`（區分 `greeting` / `concierge_meta` / `intro`）、`selectFeaturedOverviewResult` 與 `buildConversationalGreetingReply`：針對問候語（「你好」、「hi」、「早安」、「謝謝」）、小秘書功能詢問（「你可以做什麼」、「你是誰」）與背景介紹（「David 是誰」、「介紹一下」），不再誤觸「尚未找到公開紀錄」或被純停用詞 bigram 誤配，並於系統提示與 `sanitizeQaOutputText` 嚴格強制數位小秘書第三人稱立場（嚴禁冒充 David 本人）。
  - 保留對真實超出範圍之事實性提問的誠實拒答（zero-match abstention + `suggestedAction: 'contact'`），確保零幻覺且完全相容既有 OpenSpec 規格。
- **修復 Workers AI 超時雙重重試延遲與新增 OpenAI 相容 Gateway 支援 (`lib/context-retrieval.ts`, `lib/contact-core.ts`, `workers/contact-worker/wrangler.jsonc`)**:
  - 抽離共用模型調用函式 `invokeConciergeModel`，統一 `qa` 與 `contact` 模式推論路徑並消除重複邏輯；當 `env.AI.run` 發生超時時不再浪費額外時間重複呼叫舊版參數格式（單次超時調整為 12 秒）。
  - 維持 Cloudflare Workers AI (`@cf/openai/gpt-oss-20b`) 作為主要推論引擎，並新增選填的 `LLM_BASE_URL`、`LLM_API_KEY`（透過環境變數/Secret 注入，嚴禁硬編碼）與 `LLM_MODEL`（預設 `group/talk`）作為備援 Gateway（於 `normalizeLlmBaseUrl` 自動將 `http://llm.glsoft.ai` 升級為 `https://llm.glsoft.ai` 以避免跨協定 301 轉址遺失 `Authorization` header）。
- **OpenCode Code Review (P2) 強化 (`lib/context-retrieval.ts`, `lib/contact-core.ts`, `lib/crm.ts`)**:
  - 嚴格錨定 `CONCIERGE_META_QUERY_RE` 與 `INTRO_OR_META_QUERY_RE` 並優先比對歷史檢索結果，避免「介紹一下 888a2a」或追問「這是什麼」被導離正常 RAG 檢索。
  - 為 `invokeConciergeModel` 新增 `validateOutput` 驗證回呼，當 Workers AI 回傳損毀或不完整 JSON 時正確降級至備援 Gateway，不再直接跳過備援通道。
  - 將 `sanitizeQaOutputText` 改為無回溯風險的語句檢查函式，補齊「我是江政達」攔截並確保 `I am David Chiang's digital Concierge` 不被誤改；強化 `normalizeLlmBaseUrl` 對非本機遠端位址強制使用 HTTPS，並為 `profile.headline` 補上型別防呆。
- **測試覆蓋 (`test/context-retrieval.test.mjs`, `test/contact-api.test.mjs`)**:
  - 新增問候語/簡介對話、超範圍拒答維持、`llm.glsoft.ai` Gateway 調用與降級、以及離線問候降級測試。

## [2026-11-20] - EGM Architecture & UX Convergence, Route A Discovery & Shared Contact Core (架構整併、RAG 配額調優、問答轉接 CTA 與 Canonical 路由完善)

### Conversational Commerce Handoff & UX Convergence (`lib/context-retrieval.ts`, `lib/concierge-session.ts`, `lib/useConciergeSession.ts`, `components/BottomConciergeDock.tsx`, `components/Navbar.tsx`, `App.tsx`, `components/ExecutiveBriefing.tsx`, `components/NextCategoryGuide.tsx`, `components/BentoGrid.tsx`)
- **置底問答列商業／顧問洽詢 CTA (`suggestedAction: 'contact'`)**:
  - Added `detectCommercialContactIntent` and `runWithTimeout(..., 8000)` in `lib/context-retrieval.ts` alongside expanded skill/quant/metaphysics synonyms and `urlIdLower` matching (`minScore: 3`).
  - When `'qa'` mode detects commercial, advisory, hiring, quote, or contact intent (or zero context match), responses emit `suggestedAction: 'contact'`, rendering a high-contrast 1-click handoff pill inside `BottomConciergeDock` (`直接由小秘書轉達聯繫 David (/contact) →` / `Connect with David via Concierge (/contact) →`).
  - Made compact `RSS` and `/search` quick actions accessible on mobile viewports in `BottomConciergeDock`, added `cache: 'no-store'` on `/feed-summary.json`, and restored focus to `textareaRef` when collapsing the drawer via `Escape`.
- **Navigation, Filter & Copy Consistency**:
  - Updated `Navbar.tsx` search button tooltip/aria-label to `篩選站內作品` / `Filter portfolio items`, and wired `App.tsx` + `BentoGrid.tsx` so clicking a card's `#techStack` chip opens the filter bar visibly.
  - Resolved `/commitments` dock scroll race by targeting `#commitments` directly without competing `window.scrollTo` calls.
  - Replaced outdated `"instant tracking number"` / `"產生服務單號"` / `"開立追蹤序號"` wording in `ExecutiveBriefing.tsx` and `NextCategoryGuide.tsx` with accurate Double Opt-in email confirmation copy, and updated `Flagships` comments from `5` to `7`.

### Route A Discovery, `/agent-skills` Grouping & Canonical Prerender (`data/bento-links.json`, `scripts/build-site-context.mjs`, `scripts/llms-txt.mjs`, `scripts/prerender.mjs`, `public/docs/api/index.html`)
- **`/agent-skills` 卡片子分組與 1-Click `npx` 收錄 (`a4bcd3e`, `d9c7c65`, `53583fe`)**:
  - Added copyable `npx -y ...@latest` install snippets (`sap-spartacus-docs-skill`, `line-docs-skill`, `telegram-docs-skill`, `openclaw-docs-skill`, `hermes-agent-docs-skill`) and npm package links.
  - Organized all 11 `agent-skills` entries into 3 clear subsections (`一鍵 npx 文件 Skills`, `MCP Server 與網頁引擎`, `Multi-Agent 與知識工作流`) with $\le 5$ cards each so no skills collapse behind `BentoGrid`'s `> 8` limit.
  - Upgraded `Lofi Music 輕音樂` URL to `https://music.david888.com/`.
- **`site-context.json` RAG 空間釋放與多來源配額保障 (`scripts/build-site-context.mjs`)**:
  - Raised `SITE_CONTEXT_MAX_BYTES` to `57_344` (`56 KB`, safely within the Worker's `65_536` fetch cap), deduplicated `title === titleEn` titles via `formatContextItemTitle`, included `mcpConfig` and `githubActivityFeedItems`, and replaced tail starvation with tiered round-robin feed quotas so `blog`, `podcast`, `threads`, and `github` entries remain represented (`57,137` bytes across `131` items live).
- **`llms.txt`, `/docs/api/`, & Canonical Prerender (`324195d`, `c04a34d`, `53583fe`)**:
  - Updated `scripts/llms-txt.mjs` and `public/docs/api/index.html` to deduplicate identical bilingual titles and list `/llms.txt`, `/llms-full.txt`, `/rss.xml`, `/site-context.json`, `/feed-summary.json`, `/flagships`, and `/agent-skills`.
  - Updated GitHub Actions build + `scripts/prerender.mjs` to emit static canonical route HTML (`/` subclasses + `/experiments` + `/metaphysics` + `404.html`) with route-specific `<title>`, `<meta name="description">`, Open Graph, and `<link rel="canonical">`, while removing `style="display: none;" aria-hidden="true"` from `.sr-only`.

### Backend Deduplication & Frontend Resource Cleanup (`lib/contact-core.ts`, `lib/contact-extraction.ts`, `workers/contact-worker/src/index.ts`, `api/contact.ts`, `lib/crm.ts`, `index.html`, `index.css`, `components/cards/BlogFeedCard.tsx`, `components/cards/PodcastFeedCard.tsx`)
- **Shared Contact Core (`lib/contact-core.ts`, `lib/contact-extraction.ts`)**:
  - Consolidated duplicated logic across Cloudflare Worker, Vercel API, and CRM offline regex extraction into shared modules while keeping Vite client bundles free of Node-only mailer dependencies.
  - Enforced OpenSpec default `mode: 'qa'` when `mode` is omitted, unified `32 KB` request size cap, IP rate limiting, multi-recipient `ADMIN_EMAIL`, and Turnstile fail-closed behavior; updated internal email quote styling from `border-left` to full hairline border (`fff62ed`).
- **Frontend Bundle & Loading Cleanup**:
  - Removed unused `components/FloatingDock.tsx`, dead `<script type="importmap">`, external `webtalk.js` script in `index.html`, and duplicate `JetBrains Mono` CSS `@import` in `index.css` (prioritizing `"Gen Jyuu Gothic"` first on `body`).
  - Updated `BlogFeedCard.tsx` and `PodcastFeedCard.tsx` to hydrate immediately from `/feed-summary.json` with a bounded 6s timeout background refresh.

## [2026-11-18] - Bottom Command Concierge Dock, Context RAG, Unified RSS & AWS SES SMTP (`4ba769b` ~ `43ff041`)

### Concierge RAG, Dual-Mode Isolation & Mailer Hardening (`BottomConciergeDock.tsx`, `lib/context-retrieval.ts`, `lib/mailer.ts`, `scripts/build-site-context.mjs`, `scripts/threads-context.mjs`, `scripts/github-context.mjs`)
- Added sticky bottom command concierge (`BottomConciergeDock`) with `/` slash command autocomplete (`/search`, `/rss`, `/contact`, `/form`, `/clear`, `/help`, route shortcuts) and isolated `'qa'` vs `'contact'` modes.
- Built automated context and RSS synchronization pipeline generating `site-context.json`, `feed-summary.json`, `rss.xml`, `threads-archive.json`, and `github-context-cache.json`.
- Switched primary email transport to AWS SES SMTP (`STARTTLS` + `AUTH PLAIN`) with Resend fallback (`lib/mailer.ts`), removed legacy `Jev` dependency, added Clef intent classification tags to email subjects, and hardened trust boundaries across tri-review security gates.

## [2026-10-27] - Mobile Native Tab Swipe Navigation & Next Category Exploration Deck (手機左右滑動切換分頁手勢與章節接續探索卡片)

### Mobile UX & Interaction Hardening (`lib/useSwipeCategory.ts`, `components/NextCategoryGuide.tsx`, `components/BentoGrid.tsx`, `test/mobile-category-swipe.test.mjs`)
- **方案 B：Mobile Native Touch Swipe Gesture Hook (`lib/useSwipeCategory.ts`)**:
  - Engineered zero-dependency, high-performance touch gesture hook with strict angle gating and directional priority.
  - **Vertical Scroll Lock**: If vertical displacement $|dy| \ge |dx|$ within the first 10px, the gesture is immediately locked as native vertical scrolling, preventing accidental horizontal tab switching while reading content.
  - **Horizontal Swipe Dominance**: Requires $|dx| \ge 48\text{px}$, $|dx| > 1.6 \times |dy|$, and duration $< 500\text{ms}$ for responsive, natural flick transitions.
  - **Edge Exclusion Protection**: Skips gestures initiated within 24px of the screen edge to protect native iOS/Android swipe back/forward gestures.
  - **Interactive Target Guard**: Prevents gesture interception on buttons, links, inputs, dialogs, and horizontally scrollable containers (`.section-nav-bar`, `pre`, `code`).
  - **Haptic Feedback**: Integrates subtle haptic pulse (`navigator.vibrate(8)`) on supported devices.
  - **Canonical Tab Sequencing**: Cycles cleanly across `social` $\leftrightarrow$ `executive` $\leftrightarrow$ `finance` $\leftrightarrow$ `agent-skills` $\leftrightarrow$ `products`.
- **方案 A：Next Category Exploration Deck (`components/NextCategoryGuide.tsx`)**:
  - Rendered at the bottom of each category content block so users who reach the bottom have a clear, forward-moving CTA.
  - Features 2md Deep-Blue & Saffron luxury card styling, next chapter icon, localized title, summary, and direct action button.
  - Includes subtle mobile hint educating users that swipe gestures are active: `📱 提示：在手機上亦可向左滑動隨時切換至下一分類`.
  - When reaching the final category (`products`), renders a completion banner offering direct consultation contact (`onContact`) or loop back to latest updates.
- **BentoGrid Integration (`components/BentoGrid.tsx`)**:
  - Connected `useSwipeCategory` to `contentSectionRef`.
  - Mounted `<NextCategoryGuide>` at the bottom of active category views, scrolling smoothly to section start on transition.
- **Automated Regression Test Suite (`test/mobile-category-swipe.test.mjs`)**:
  - 8 new comprehensive unit tests validating gesture angle gating, edge exclusions, alias normalization, and component wiring.

## [2026-10-23] - Remove Redundant LinkedIn Bento Card in Favor of Primary Hero ProfileCard Action Button (移除最新動態中冗餘的 LinkedIn 卡片)

### Catalog & Navigation Hardening (`data/bento-links.json`, `test/bento-navigation.test.mjs`)
- **Eliminated Redundant LinkedIn Bento Card (`data/bento-links.json`)**:
  - Removed the standalone `"title": "LinkedIn"` card entry under `tag: "social"` entirely.
  - LinkedIn is already permanently anchored as a primary action button directly in the hero header (`ProfileCard.tsx`: `<a href="https://www.linkedin.com/in/david11111/">LinkedIn</a>`), eliminating unnecessary visual clutter and empty space in the "最新動態" (social) grid.
  - Fully preserved all other social links (`DAVID888 Daily 每日放送`, `DAVID888 YouTube`, `Threads: @david888.chiang`, `DAVID888 Daily 每日科技播客（英文版）`, etc.).
- **Automated Regression Test Suite (`test/bento-navigation.test.mjs`)**:
  - Added an assertion in the social category test verifying that `data/bento-links.json` no longer contains a redundant LinkedIn card, ensuring LinkedIn remains exclusively anchored in the hero ProfileCard header.

## [2026-10-23] - Fix Social Category Dual-Column Grid Layout & Eliminate Card Overlapping (最新動態雙欄佈局修復與重疊問題排除)

### Layout & Component Hardening (`components/BentoGrid.tsx`, `data/bento-links.json`, `test/bento-navigation.test.mjs`)
- **Dual-Column (`grid-cols-1 md:grid-cols-2`) Grid Flow for Latest Updates (`components/BentoGrid.tsx`)**:
  - Removed `md:col-span-2` wrapper around `PodcastFeedCard`.
  - Rendered `PodcastFeedCard`, `BlogFeedCard`, and `GithubActivityCard` as independent single-column cells (`min-w-0 h-full`).
  - Removed special-case helpers `isLinkedInItem`, `isStackedSocialItem`, and `stackedSocialTitles`.
  - Removed the hardcoded `linkedin-under-podcast` insertion that was causing LinkedIn badge and title to overlap with `BlogFeedCard`.
  - Removed the nested `stacked-social` (`md:col-span-2 grid grid-cols-1 sm:grid-cols-2`) wrapper, enabling all social items to flow naturally through the standard dual-column grid.
  - Social items now align in a clean, perfectly balanced dual-column grid on desktop screens without overlapping:
    - Col 1: PodcastFeedCard | Col 2: BlogFeedCard
    - Col 1: GithubActivityCard | Col 2: LinkedIn
    - Col 1: DAVID888 Daily 每日放送 | Col 2: DAVID888 YouTube
    - Col 1: Threads: @david888.chiang | Col 2: DAVID888 Daily 每日科技播客（英文版）
- **Catalog Ordering (`data/bento-links.json`)**:
  - Positioned `DAVID888 Daily 每日放送` alongside `DAVID888 YouTube` for balanced pairing across the two columns.
- **Automated Regression Test Suite (`test/bento-navigation.test.mjs`)**:
  - Added unit test asserting absence of `linkedin-under-podcast`, `stacked-social`, and redundant filter helpers.
  - Verified `PodcastFeedCard`, `BlogFeedCard`, and `GithubActivityCard` render as clean single-column (`min-w-0 h-full`) grid items.

## [2026-10-23] - Balanced Dual-Column Portfolio Layout (產品與旗艦雙欄並列優化) & Card Overflow Hardening

### Dual-Column Bento Grid Layout (`data/bento-links.json`, `components/BentoGrid.tsx`, `components/cards/BentoLinkCard.tsx`, `components/cards/CardWrapper.tsx`)
- **Dual-Column (`grid-cols-1 md:grid-cols-2`) Layout for Flagships & Products (`data/bento-links.json`)**:
  - Removed `"colSpan": 2` from 9 key flagship products, tools, and platforms:
    - `Store Pulse 店面脈搏 ｜ Google Maps 多分店評價速查與避雷分析`
    - `888news | 科技與 AI 新聞自動彙整系統`
    - `2MD 快速閱讀、OCR 表格重建與個資去識別化引擎`
    - `888-url2md (2MD) Agent Skill & API`
    - `888 Stock Quant | 時間序列預測與籌碼平台`
    - `888 StockBot 2.0 | 台美股估值與籌碼分析系統`
    - `888 人生K線 | 八字命理可視化`
    - `333 奇門遁甲`
    - `台灣公司關係網路可視化`
  - All cards in "Web 產品與服務", "量化與分析平台", "企業與投資網路", and "奇門曆法與人生決策" now naturally occupy 1 column within `grid-cols-1 md:grid-cols-2`, creating a balanced side-by-side Bento Grid on PC/desktop screens instead of stretching full width.
- **Card Styling & Responsive Overflow Protection (`components/cards/BentoLinkCard.tsx`, `components/cards/CardWrapper.tsx`, `components/BentoGrid.tsx`)**:
  - **Header Domain Badge & Flagship Label**: Left container wrapped with `flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:gap-2.5`, domain badge protected with `max-w-[240px] truncate sm:max-w-none` plus explicit `aria-label`, and right-side action icon container locked with `shrink-0` to prevent squishing or clipping on narrow viewports.
  - **Tech Stack Tags**: Tags wrapped with `max-w-full truncate` to ensure tags never overflow horizontal card boundaries, supplemented with `focus-visible:outline-2` focus rings for WCAG 2.4.7 keyboard compliance.
  - **Action Button Bottom Alignment**: Pinned with `mt-auto pt-3 mt-3.5` for clean, vertically aligned bottom action bars across cards of equal heights.
  - **Flex Container Hardening**: Added `min-w-0` to `CardWrapper.tsx` inner column to guarantee code blocks and pre-formatted text scroll horizontally without pushing outer grid boundaries.
  - **Grid Item Equal Heights**: Wrapped items in `BentoGrid.tsx` with `cn('min-w-0 h-full', colSpanClass)`.
- **Automated Regression Test (`test/bento-navigation.test.mjs`)**:
  - Added automated test verifying all 9 cards have removed `colSpan: 2`, and asserting responsive wrapper classes across `BentoGrid` and `BentoLinkCard`.

## [2026-10-23] - Floating LLM Concierge Receptionist Button (漂浮小秘書接待客服元件) & Non-Overlapping Back-to-Top Layout

### Floating Receptionist Component & Spatial Coordination (`components/FloatingConciergeButton.tsx`, `components/BentoGrid.tsx`, `App.tsx`, `test/bento-navigation.test.mjs`)
- **Dedicated Floating Concierge Receptionist Button (`components/FloatingConciergeButton.tsx`)**:
  - Implemented persistent floating receptionist button anchored at `fixed bottom-6 right-6 z-40` with Navy `#17324d` background, Saffron `#ffb010` text/accent, and `#d6bc7c`/40 subtle border.
  - Added live pulsing green indicator dot (`animate-ping`) signaling real-time receptionist availability.
  - Responsive design behavior:
    - Mobile (< sm): compact circular 48px badge (`h-12 w-12 rounded-full flex items-center justify-center`) with corner status dot.
    - Tablet/Desktop (sm+): expands into an elegant pill capsule displaying `ConciergeBell` icon, localized label (**「David 的小秘書」** / **"David's Concierge"**), and inline pulsing online status indicator.
  - Complete accessibility & polish: native `<button type="button">`, localized `aria-label` and `title`, keyboard focus visible rings (`focus-visible:ring-2 focus-visible:ring-[#ffb010]`), `motion-reduce:animate-none` for users with motion sensitivity, and `touch-manipulation` for immediate mobile response.
- **Dual-Code-Review Autonomous Workflow (`.agent/skills/dual-code-review/SKILL.md`)**:
  - Established standardized 5-phase pair programming protocol: Subagent Flash implementation, parent inspection, parallel Codex CLI (`codex review`) and OpenCode CLI (`opencode run`) reviews, review synthesis & remediation, followed by verified deployment.
- **Back-to-Top Spatial Coordination (`components/BentoGrid.tsx`)**:
  - Repositioned the scroll-to-top button from `bottom-6` to `bottom-20 right-6 z-40` so when long pages trigger the back-to-top action, it sits neatly above the floating receptionist button without collision or overlapping.
  - Preserved exact `aria-label` strings for bilingual accessibility and regression test compliance.
- **App Integration (`App.tsx`)**:
  - Mounted `FloatingConciergeButton` with `!contactOpen` conditional display and `isOpen` prop support.
  - Wired click handler to directly open `ContactDialog` in concierge chat mode (`openContactDialog('consulting', 'chat')`).
- **Automated Regression Test (`test/bento-navigation.test.mjs`)**:
  - Added test validating component presence, accessibility attributes, design tokens, App wiring, and non-overlapping coordinate positioning.

## [2026-10-22] - "David 的小秘書 (David's Concierge)" Receptionist Chat, Stateless Double Opt-in Email Confirmation & Cloudflare Workers `@cf/openai/gpt-oss-20b`

### Executive Receptionist Dialog & Dual-Mode Contact (`components/ContactDialog.tsx`, `public/bento/secretary-ol.png`, `lib/crm.ts`)
- **"David 的小秘書" (`David's Concierge`) Persona & Secretary OL Avatar**:
  - Upgraded the contact modal with a warm editorial Secretary OL cartoon avatar (`/bento/secretary-ol.png` + authored inline vector SVG fallback) and online status indicator.
  - Strictly eliminated generic "AI / Bot / LLM" terminology across all UI, prompts, and email templates in favor of an executive personal secretary persona (**「David 的小秘書」** / **"David's Concierge"**).
  - Removed legacy `CS-YYYYMMDD-XXXX` support ticket numbers for a more personal, high-trust advisory experience.
- **Segmented Dual-Mode Experience (`小秘書接待` / `直接填寫表單`)**:
  - **Concierge Reception Mode**: Interactive reception chat with quick inquiry chips (`顧問諮詢／業務合作`, `技術交流／打個招呼`, `職缺邀約／演講培訓`, `直接索取 David 的 Email`), instant direct email business card reveal (`104@david888.com` with 1-click copy & `mailto:`), and automatic message draft extraction.
  - **Direct Form Mode**: Classic floating-label contact form preserved for visitors who prefer direct form entry.

### Cloudflare Workers `@cf/openai/gpt-oss-20b` & Stateless Double Opt-in (`workers/contact-worker/src/index.ts`, `workers/contact-worker/wrangler.jsonc`, `api/contact.ts`, `test/contact-api.test.mjs`)
- **Cloudflare Workers Native Inference (`@cf/openai/gpt-oss-20b`)**:
  - Bound `env.AI` in `workers/contact-worker/wrangler.jsonc` (`CF_MODEL: "@cf/openai/gpt-oss-20b"`, `reasoning: { effort: 'low' }`) for sub-second receptionist responses and structured contact draft extraction without exposing any API keys on the frontend.
- **Stateless HMAC-SHA256 Double Opt-in Confirmation Workflow**:
  - **Step 1 (Visitor Submission)**: Validates input through `Clef-Flash` dual-node spam protection (`clef.create360.ai` $\rightarrow$ `clef.aiurl.tw` $\rightarrow$ fail-open), signs a 24-hour stateless HMAC-SHA256 token, and sends a verification email via Resend to the visitor's own inbox first.
  - **Step 2 (Inbox Click Confirmation `GET /confirm?token=...`)**: Verifies HMAC signature and expiration, delivers the verified inquiry to David's inbox (`104@david888.com, tbdavid2019@gmail.com`) with idempotency protection and retry safety, and renders a localized (`zh-TW` / `en`) warm editorial confirmation page.
- **Expanded Test Suite (`test/contact-api.test.mjs`)**:
  - Added 50 automated tests covering Double Opt-in Step 1 & Step 2, Resend failure retry safety, HMAC secret validation, `@cf/openai/gpt-oss-20b` Responses API parsing, jargon sanitization, and Worker routing.

## [2026-10-20] - Add Store Pulse (`storepulse.david888.com`) to 7 Flagship Live Systems & Web Products

### Flagship Systems & Portfolio Expansion
- **Added `https://storepulse.david888.com/` (Store Pulse 店面脈搏) to 7 Flagship Systems (`components/FlagshipShowcase.tsx`, `data/profile-content.zh.md`, `data/profile-content.en.md`, `test/bento-navigation.test.mjs`)**:
  - Expanded `FlagshipShowcase` to **7 Flagship Systems**, highlighting **Store Pulse 店面脈搏 ｜ Google Maps 多分店評價速查與避雷分析系統**:
    - **多分店即時搜尋與比對**: 整合 Google Maps JavaScript API 與 Places Service，支援全台連鎖品牌一鍵搜尋鄰近分店，並以 Haversine 公式精算距離與評分差異。
    - **雙軌評論擷取與四層過濾**: 結合 Google Places 5 則快速預覽與 SerpApi BYOK 20～25 則深度評論，透過 4-Tier 優先權演算法篩選在地嚮導 1～3 星真實痛點負評，排除行銷刷榜短評。
    - **防幻覺證據指紋與六大維度分析**: 每則評論生成 SHA-256 唯一指紋（`ev_<hash>`），AI 摘要與觀察強制錨定證據；依排隊時間、服務態度、餐點品質、性價比、環境清潔與行銷活動六大維度結構化輸出。
    - **BYOK 零知識隱私架構**: 支援 Gemini、Groq、OpenAI、xAI、Claude 與 Cloudflare Workers AI，金鑰僅存本機 localStorage，端對端傳輸且伺服器記憶體用畢即焚，符合 `llms.txt` 規範並提供標準 REST API。
  - Updated homepage & dossier showcase badge to **「7 大主力線上網域」** (*7 FLAGSHIP DOMAINS*).
  - Updated executive dossier profile track record to **長期維運 7 大主力線上系統** (*Actively operating 7 flagship platforms*).

### Web Products & Services Expansion (`data/bento-links.json`, `public/llms.txt`, `public/llms-full.txt`)
- **Added Featured Card in `/products` ("Web 產品與服務")**:
  - Created dedicated featured card (`colSpan: 2`, `icon: store`, `flagship: true`) linking directly to `https://storepulse.david888.com/` with documentation link to `https://storepulse.david888.com/llms.txt`.
  - Automatically regenerated `public/llms.txt` and `public/llms-full.txt` under `Productivity Apps, Tools & Interactive Visuals` with complete metadata.

### Instant Search Dropdown & Zero-Distance Result Navigation (`components/Navbar.tsx`, `components/ProfileCard.tsx`, `components/BentoGrid.tsx`, `lib/siteCatalog.ts`)
- **Instant Search Dropdown Popover in Navbar (`components/Navbar.tsx`)**:
  - Solved the issue where search results were pushed thousands of pixels below the fold by adding a real-time command-palette dropdown directly beneath the top search bar.
  - As users type, matching works appear immediately with category badges, titles, descriptions, and direct external links.
  - Displays match counter and keyboard guidance (`Enter ↵ to jump`), with quick recommendations when zero results match.
- **Auto-Scroll & ProfileCard Bio Minimization in Search Mode (`components/ProfileCard.tsx`, `components/BentoGrid.tsx`)**:
  - Automatically collapses the tall 2500px executive bio (`ProfileIntroduction`) during active search, replacing it with an informative Search Mode Alert banner (`搜尋「...」：找到 X 個相關作品`).
  - Added direct **「查看搜尋結果 ↓」** button and Enter key handler that smoothly scrolls the viewport to `#search-results`.
  - Automatically smooth-scrolls down when search mode begins, eliminating the need for manual mouse scrolling to locate results.

### 5 Commitments Accordion UX Refinement (`components/ProfileIntroduction.tsx`)
- **Default Collapsed & Disabled Scroll Auto-Expansion**:
  - Defaulted the "一個 CTO 的 5 大承諾" (5 Commitments) accordion to closed on default page loads (`/` and general categories) to maintain a lean, high-signal profile view without excessive text.
  - Removed the `IntersectionObserver` scroll listener that previously forced the 5 commitments to expand as visitors scrolled past.
  - Preserved direct canonical deep-linking: accessing `/commitments`, `/promises`, `#commitments`, or `#promises` continues to automatically unfold and scroll smoothly to the section.
  - Updated accordion guidance subtitle to: `"戰略判斷、商業回報、組織領導、風險承擔與執行落地。點擊展開完整承諾 ➔"` (*Strategic judgment, business ROI, organizational leadership, risk ownership, and grounded delivery. Click to expand ➔*).

## [2026-10-18] - Fix /finance Representative Work Link & Category Copy Simplification

### Representative Work (代表作品) Locked to 888 Stock Quant (`data/bento-categories.json`, `data/bento-links.json`, `components/BentoGrid.tsx`, `lib/siteCatalog.ts`, `test/bento-navigation.test.mjs`)
- **Fixed Representative Work Target**:
  - Corrected the `/finance` category's **「代表作品 ↗」** button to link directly to **`https://stockdata.david888.com/` (888 Stock Quant | 時間序列預測與籌碼平台)** instead of `taiwan-company-network.david888.com`.
  - Reordered `data/bento-links.json` so `888 Stock Quant` is the first item in the finance category and removed the duplicate `featured: true` flag on `taiwan-company-network`.
  - Added `featuredUrl: "https://stockdata.david888.com/"` directly to `data/bento-categories.json` and updated `CategoryMeta` and `BentoGrid.tsx` to prioritize `activeCategory.featuredUrl` for zero ambiguity.
  - Added unit test asserting `/finance` representative work strictly resolves to `https://stockdata.david888.com/`.

### Category Copy Simplification ("金融投資還有玄學") (`data/bento-categories.json`)
- **Direct & Honest Taxonomy**:
  - Discarded the convoluted, robotic laundry list ("股票估值與籌碼分析、上市櫃企業關係網路、量化預測，以及奇門遁甲與八字曆法決策系統。").
  - Streamlined directly to what the category actually contains:
    - **標題**: **「金融投資與玄學」** (*Finance, Quant & Metaphysics Systems*)
    - **描述**: **「金融投資與玄學系統。」** (*Financial investment and metaphysics systems.*)


### Title Refinement to Executive Directness (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileIntroduction.tsx`, `scripts/llms-txt.mjs`)
- **Refined Title to "一個 CTO 的 5 大承諾"**:
  - Simplified and sharpened the centerpiece title:
    - **ZH**: **「一個 CTO 的 5 大承諾（經營層與董事會最關心的 5 大命題）」**
    - **EN**: **"A CTO's 5 Commitments (Addressing the 5 Imperatives of Boards & CEOs)"**
  - Updated SVG medallion ribbon banner to **「5 大承諾」** (*COMMITMENTS* in EN).
  - Updated badge tags to **「經營層與董事會必看 · 零技術黑話」** and **「直球對齊經營層 5 大核心命題」**.

### Viewport Scroll Auto-Expansion (`components/ProfileIntroduction.tsx`)
- **Auto-Unfold on Viewport Scroll (No Manual Click Required)**:
  - Implemented automatic expansion via `IntersectionObserver` coupled with scroll detection: when the user scrolls down through the profile, the `#commitments` block automatically unfolds and reveals the 5 executive commitments.
  - Recognizes that C-level readers, founders, and recruiters scroll rather than click through nested accordions.
  - Maintains full manual toggle capability: if the user explicitly clicks "收起 5 大承諾", the system remembers the action via `hasAutoExpandedRef` and will not forcefully re-expand on subtle scroll movements.
  - Cleaned up accordion button layout: removed redundant text arrow glyphs (`▾`/`▴`) to prevent duplicate chevrons alongside the animated Lucide `ChevronDown` icon.
  - Added dedicated card styling for each imperative: `★ 經營層與董事會核心命題` paired with `CTO 決策與落地承諾 · 核心實戰交付`.

### Discovery & SSG Prerendering Synchronization
- Synchronized `data/profile-content.json`, `public/llms.txt`, `public/llms-full.txt`, and prerendered SSG output across `/commitments` and `/promises`.


### High-Salaried (3M+) CTO Decision Commitments (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileIntroduction.tsx`, `scripts/llms-txt.mjs`)
- **Upgraded 5 Commitments from Operational Friction to Executive Decision Mandates**:
  - Replaced the tactical engineering concerns with the 5 high-stakes questions CEOs and Boards hire a 3M+ CTO to answer:
    1. **【戰略判斷】技術投資對齊商業增長，絕不讓架構走錯路**（商業導向、拒絕盲目追新；以未來 3–5 年商業模型為依歸做技術選型）。
    2. **【商業回報】算得清投入產出比（ROI），嚴控研發成本與隱性浪費**（開源節流、精算商業回報；只用降低履約成本、提高運營槓桿的真金白銀與經營層對話）。
    3. **【組織領導】百人團隊帶得動，建立高交付力的研發組織**（建立基準、打造自主交付團隊；具百人規模組織與跨國 Vendor 管理實戰經驗）。
    4. **【風險承擔】在系統危機與複雜僵局面前，敢負全責掌控大局**（隻身掌控大局、消除 SPOF；面對銀行/金流/優惠/物流等多方渠道串接與複雜商業毛線團時，親臨第一線排查瓶頸、守住核心營運）。
    5. **【執行落地】拒絕簡報技術長，複雜戰略穿透底層徹底落地**（穿透底層、負責把決策做出來；懂戰略高度同時擁有親自動手技術底氣，把戰略拆解成扎扎實實的交付成果）。
- **ProfileIntroduction Interactive Banner Synchronization (`components/ProfileIntroduction.tsx`)**:
  - Updated title to **「頂級技術長（CTO）的『5 大決策承諾』」** (*5 Executive Decision Commitments of a Top CTO*).
  - Updated the 5 quick feature chips to: `✓ 1. 戰略判斷不走偏`、`✓ 2. 嚴控成本算清 ROI`、`✓ 3. 百人團隊帶得動`、`✓ 4. 系統危機敢扛大局`、`✓ 5. 戰略穿透底層落地`.

### Grounded & Accurate Enterprise Experience (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ExecutiveBriefing.tsx`)
- **Removed Exaggerated Narrative**:
  - Completely purged artificial claims of "microservices refactoring" and "returns reduced from days to minutes".
  - Reflected true enterprise leadership:
    - **跨國零售集團商務平台**: 帶領跨國工程與外部 Vendor 團隊，負責 SAP Commerce Cloud 核心架構維護、版本發佈與跨國多幣別結帳穩定性。
    - **跨國消費性電子品牌**: 串接客服、Salesforce、HubSpot、RingCentral 語音系統與 ERP 庫存資料流，打通跨部門資訊孤島，消除人工傳遞摩擦。

## [2026-10-18] - Promote `2md.aiurl.tw` (2MD / 888-url2md) to Homepage Flagship Showcase & Agent Skills

### Flagship Showcase & Portfolio Taxonomy Upgrade
- **Promoted `https://2md.aiurl.tw/` to Homepage Flagship Showcase (`components/FlagshipShowcase.tsx`, `data/profile-content.zh.md`, `data/profile-content.en.md`)**:
  - Previously, `2md.aiurl.tw` was buried inside the 5th tab (`/products`), making it invisible on the homepage (`FlagshipShowcase` only listed `*.david888.com` domains) and missing from `/agent-skills`.
  - Expanded `FlagshipShowcase` to **6 Flagship Systems**, showcasing **`2MD (888-url2md) ｜ 網頁與文件解析、PP-OCRv4 表格重建與個資去識別化引擎`** directly on the homepage and `/executive` dossier:
    - **AnyDoc & Multi-URL Batch Crawl**: Single URL extraction, live SERP search (`/s/<query>`), multi-URL batch reading (`/v1/batch`), and sub-5ms PDF/Word/Excel/PPT/EPUB document parsing.
    - **PP-OCRv4 2D Spatial Table Reconstruction**: Up to 50MB image upload (`/api/ocr`) with 2D bounding-box spatial clustering to reconstruct tabular screenshots directly into GFM Markdown tables.
    - **15-Rule PII De-Identification & Privacy Shield**: Built-in masking for 7 Taiwan + 8 international PII categories (`/api/deid` or `X-Deidentify: true`) with 5 masking modes, custom RegExp, and reversible CSV mapping.
- **Added `888-url2md (2MD) Agent Skill & API` to `/agent-skills` and Updated `/products` (`data/bento-links.json`, `test/portfolio-taxonomy.test.mjs`, `test/bento-navigation.test.mjs`)**:
  - Added a dedicated featured `colSpan: 2` card in `/agent-skills` (`Skills` tab) pointing directly to `https://2md.aiurl.tw/` and `https://github.com/tbdavid2019/888-url2md` (replacing the outdated `create360.ai` duplicate link).
  - Updated the `/products` featured card with the full AnyDoc, PP-OCRv4, and 15-category PII De-ID capabilities.

## [2026-10-18] - C-Level CTO Positioning Upgrade & PC CTA Button / Layout Fixes

### Executive CTO Positioning Upgrade
- **True C-Level CTO Sub-Headline & Strategic Narrative (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileCard.tsx`, `components/ExecutiveBriefing.tsx`, `scripts/llms-txt.mjs`)**:
  - Upgraded the sub-headline to speak directly to what enterprises actually pay a high-salaried CTO for (strategic judgment, organizational leadership, business ROI, risk ownership, and execution):
    **「百人團隊帶得動，複雜系統搞得定，商業問題講得清。技術長的工作，不只是把系統做出來，更要管得住成本、控制得了風險，讓團隊持續交付，讓企業放心做生意。」**
    *(EN: “Leading 100+ person teams, mastering complex systems, and speaking plain business. A CTO's job goes beyond building software—it is about controlling costs, managing risk, keeping teams shipping, and giving the business peace of mind.”)*.
  - Framed deep technical mastery properly as the foundation for high-stakes executive decision-making and execution rather than self-downgrading to a "coding manager":
    **「企業真正稀缺的，是既有百人大型研發組織的管理經驗，又有足夠的底層技術深度——能在企業面臨重大技術決策與系統危機時做出正確戰略判斷，並親手建立技術基準、負責把決策徹底落地。」**
  - Updated the `100+ 人` hard metric label to **「百人研發組織領導 · 兼具戰略決策、技術深度與落地執行力」**.

### PC Button & Interactive UX Fixes
- **Restored `cursor: pointer` Across All Buttons (`index.css`, `components/ProfileCard.tsx`)**:
  - Fixed Tailwind CSS v4 preflight's `cursor: default` on `<button>` elements by adding global `button:not(:disabled), [role="button"]:not(:disabled), a[href] { cursor: pointer; }` and explicit `cursor: pointer; white-space: nowrap;` on `.btn-saffron`.
- **Eliminated `ContactDialog` Lazy-Chunk Failure & 706 KB Firebase Blocking (`App.tsx`, `lib/crm.ts`, `lib/firebase.ts`)**:
  - Imported `ContactDialog` directly in `App.tsx` so clicking `洽談顧問合作 / 技術管理職缺 ->` opens the modal instantaneously with zero risk of post-deployment chunk 404 errors.
  - Refactored `lib/crm.ts` to dynamically import Firebase (`firebase/functions`, `firebase/firestore`, `./firebase`) only when fallback or admin operations are invoked, keeping the 706 KB Firebase bundle out of the initial page load.
- **Context-Aware Default Topic & PC Header Alignment (`App.tsx`, `components/ContactDialog.tsx`, `components/ProfileCard.tsx`)**:
  - Clicking `洽談顧問合作 / 技術管理職缺 ->` or advisory CTAs now pre-selects **「顧問諮詢／業務合作」 (`consulting`)** in `ContactDialog`.
  - Protected the identity subtitle segments with `whitespace-nowrap` and unified the 3 PC header action buttons (`h-[42px]`, `border-2`, `lg:flex-nowrap`) so neither the title nor the buttons wrap awkwardly on 1024px–1440px PC viewports.

## [2026-10-18] - Authoritative Positioning Restoration: "具百人團隊實戰經驗的技術長：為企業打造能扛大盤的好系統"

### Executive Positioning & Branding Restoration
- **Restored Authoritative Hero Headline (H1) (`data/profile-content.zh.md`, `data/profile-content.en.md`, `scripts/llms-txt.mjs`)**:
  - Replaced passive/weak phrasing with David's definitive, high-impact executive positioning:
    **「具百人團隊實戰經驗的技術長：為企業打造能扛大盤的好系統」**
    *(EN: “CTO with 100+ Team Scale: Architecting Resilient Systems That Drive Enterprise Growth”)*.
  - Aligns directly with enterprise leadership seeking a battle-tested CTO who can architect resilient, mission-critical systems under real-world market pressure.
- **Restored Proven & Balanced Sub-Headline (`data/profile-content.zh.md`, `data/profile-content.en.md`)**:
  - Restored the battle-tested, balanced sub-headline:
    **「管理超過 100+ 人團隊，處理過大型商務系統開發和調整；懂戰略也能挽起袖子在第一線寫 Code 解決核心技術痛點。」**
    *(EN: “Led teams of 100+ engineers, scaling and refactoring large-scale enterprise platforms; fluent in executive strategy, and ready to roll up sleeves on the front line to write code and tackle core technical bottlenecks.”)*.
  - Replaces preachy rhetorical questions with clear, confident statements that balance management scale with hands-on technical execution.
- **Natural, Elegant Typography (`components/ProfileIntroduction.tsx`)**:
  - Removed artificial quote callout boxes, rendering the sub-headline and executive narrative in clean, readable typography with `[text-wrap:pretty]`.
  - Removed restrictive `max-w-[80ch]` constraint to ensure natural, responsive line flow across mobile, tablet, and desktop screens without broken words or orphan lines.

### Discovery & LLM Dossiers
- **Synchronized LLM Standard Files (`scripts/llms-txt.mjs`, `public/llms.txt`, `public/llms-full.txt`, `data/profile-content.json`)**:
  - Synchronized the new authoritative H1 and restored sub-headline across all LLM discovery files.
  - Verified with `npm test` (36 passing tests) and `npm run build` with static HTML prerendering.

## [2026-10-18] - Contact Form Mobile RWD Fix & Executive-Grounded Narrative Transformation

### UI/UX & Responsive Design Fix
- **Contact Dialog Mobile RWD & Boundary Enforcement (`components/ContactDialog.tsx`)**:
  - **Solved Mobile Boundary Overflow**: Fixed padding and sizing constraints that previously caused inputs, textareas, and receipt buttons to exceed viewport boundaries on narrow mobile screens (320px–390px).
  - **Dynamic Viewport Constraint**: Applied `max-w-[calc(100vw-1.25rem)]`, `box-border`, and `overflow-x-hidden` across the modal container and backdrop (`p-2.5 sm:p-4`).
  - **Responsive Button Stacking**: Transformed side-by-side action buttons in both the Success Receipt view and the Blocked view to stack vertically on mobile (`flex-col sm:flex-row w-full sm:flex-1`) with thumb-friendly touch targets.
  - **Input Grid Sizing Protection**: Added `min-w-0` and `box-border` to all form inputs, textareas, and subject options, preventing flex/grid child expansion from breaking container widths.

### Core Value & Narrative Transformation
- **Executive-Grounded Re-Alignment (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileIntroduction.tsx`, `scripts/llms-txt.mjs`)**:
  - **Hero Headline & Triple-Question Hook**: Replaced generic buzzwords with punchy executive reality:
    - *「帶過百人團隊，也還會自己看 Code。」*
    - *「系統慢了就加機器？專案做不完就繼續招人？技術債太多，乾脆全部打掉重練？這些方法都不難，難的是找出真正的問題。」*
  - **Preserved David's Uncompromising Signature Quote**: Retained **「加錢堆機器誰都會，那毫無技術含金量。」** at the core of Commitment 1.
  - **Streamlined 5 Core Commitments**:
    1. 「系統慢了，就只會叫人加預算？」➔ 精準盤查、開源節流：加錢堆機器誰都會，那毫無技術含金量；該花的錢要花，不該浪費的就別亂燒。
    2. 「系統像毛線團，動一個地方就壞三個？」➔ 梳理毛線團、消除單點故障（SPOF）：健全 Fallback 容錯與消融試驗；重構不是比誰改得漂亮，而是改完之後，生意還能好好做。
    3. 「整天說在還技術債，產品到底什麼時候上線？」➔ 風險分級、按期交付：把風險、成本和交付時間攤開來談，優先守住業務上線節奏。
    4. 「工程師講了一堆名詞，還是不知道錢花在哪。」➔ 說人話、聽得懂生意經：為什麼要做？要花多少？做完能改善什麼？技術是拿來解決問題的，不是拿來考老闆的。
    5. 「講得這麼厲害，怎麼知道不是嘴巴說說？」➔ 陽光透明、可受檢驗：百人研發管理、電商與 CRM/ERP 整合實績、180+ GitHub 專案與主力線上系統可供檢視；堅守不做博弈、加密幣與高風險灰色產業。
  - **Bilingual Pragmatic Tone Synchronization**: Removed hyperbolic terms like "bulletproof" and aligned English experience to "Over a decade of enterprise technology leadership" with realistic, resilient architecture principles.

## [2026-10-18] - Direct Canonical Route `/commitments`, Auto-Expansion, Smooth Scroll & 1-Click Sharing

### Routing, Deep-Linking & 1-Click Sharing
- **Direct Canonical Route Support (`/commitments`, alias `/promises`, `#commitments`) (`App.tsx`, `components/BentoGrid.tsx`, `components/ProfileCard.tsx`, `components/ProfileIntroduction.tsx`)**:
  - **Full Routing Support**: Registered `'commitments'` and `'promises'` in `VALID_CANONICAL_ROUTES` and mapped `'promises'` to `'commitments'` in `normalizeRouteAlias`.
  - **Auto-Expansion on Direct Arrival**: When accessing `https://david888.com/commitments`, `/promises`, or `#commitments`, `ProfileIntroduction` automatically sets `expanded = true`.
  - **Auto Smooth Scroll**: Automatically executes `scrollIntoView({ behavior: 'smooth', block: 'start' })` with `scroll-mt-24` ensuring the 5 Commitments banner lands cleanly in the user's viewport without being occluded by the sticky navigation bar.
  - **1-Click Copy Direct Link Action**: Added a high-visibility `複製直達連結` (EN: `Copy Direct Link`) button on the 5 Commitments banner with immediate toast feedback (`直達網址 https://david888.com/commitments 已複製！可直接貼在 LINE、Telegram、信件中發送給老闆與合作夥伴。`) and visual state change (`Check` icon and green confirmation styling) for 3 seconds. Also added a companion copy button at the bottom of the expanded section.
  - **Route Preservation in BentoGrid**: Updated category route checks in `App.tsx` and `BentoGrid.tsx` to preserve `/commitments` without defaulting back to `/social`, while gracefully displaying the executive view and highlighting the executive collaboration context.

### SEO, Prerendering & Discovery Files
- **Static HTML Prerendering (`scripts/prerender.mjs`)**: Added `/commitments` and `/promises` to `canonicalRoutes`, generating `dist/commitments/index.html` and `dist/promises/index.html` with `<link rel="canonical" href="https://david888.com/commitments" />` for Cloudflare Pages server hits and social crawler rich link previews.
- **Sitemap & Discovery Coverage (`scripts/generate-discovery-files.mjs`, `scripts/llms-txt.mjs`)**: Included `/commitments` and `/promises` in `canonicalCategoryRoutes` within `public/sitemap.xml`. Added direct link entry `- 5 Core Commitments (Direct Route): https://david888.com/commitments` in `public/llms.txt` and `public/llms-full.txt`.

### Test Suite
- **Extended Test Coverage (`test/bento-navigation.test.mjs`, `test/llms-txt.test.mjs`)**:
  - Added unit test asserting `/commitments` and `/promises` canonical routes, deep link anchor `#commitments`, auto-expansion, and 1-click sharing buttons.
  - Updated `llms-txt.test.mjs` asserting direct route URL presence in LLM standard files. All 36 tests pass cleanly.

## [2026-10-18] - UI/UX Hierarchy Redesign: Elevated Hero Solution Cards with Commanding Typography

### UI/UX & Visual Hierarchy Redesign
- **Redesigned 5 Commitments into Hero Solution Cards (`components/ProfileIntroduction.tsx`)**:
  - **Identified Core UX Flaw**: Previously, the question (boss's anxiety) received a full-width background box, while David's solution (the actual selling point) was rendered as tiny 14px plain bullet text, making the answer visually recessive and easily overlooked.
  - **Created Dedicated Emerald Solution Cards**: Encapsulated each solution into an elevated, high-contrast container (`border-2 border-emerald-600/35 bg-emerald-50/70 p-5 sm:p-6 shadow-[0_4px_20px_rgba(5,150,105,0.08)]`).
  - **Added Header Bar with Verification Badges**: Equipped each card with a header bar featuring `David 的專家實戰解方` (EN: `David's Solution & Commitment`) with an emerald `CheckCircle2` icon (2.5 stroke width) and a pill badge `核心實戰承諾` (EN: `Core Deliverable`).
  - **Large Bold Solution Title**: Extracted the solution headline and rendered it in prominent, high-contrast typography (`text-base font-black sm:text-xl text-emerald-950 dark:text-emerald-100`).
  - **High-Legibility Solution Body Copy**: Upgraded solution body text from tiny 14px to a generous, readable scale (`text-base sm:text-[1.125rem] font-medium leading-[1.8] text-emerald-950/90 dark:text-emerald-50/90`), making David's real-world answers the undeniable centerpiece of the executive briefing.
  - **Refined Question Styling**: Reframed the question box into a warm amber quote card (`? 老闆心中的痛點與疑慮`), creating a natural problem-to-solution narrative arc.

## [2026-10-18] - Deep Business Architecture Realignment: Full System Audit, Open-Source Thrift & Untangling Spaghetti Flows

### Architecture & Business Alignment
- **Full Architecture Audit & Untangling Spaghetti Flows (毛線團資訊流) (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileIntroduction.tsx`, `components/ExecutiveBriefing.tsx`, `scripts/llms-txt.mjs`)**:
  - **Commitment 1 (Precision Audit & Open-Source Thrift / 精準盤查、開源節流)**:
    - *「精準盤查、開源節流：加錢堆機器誰都會，那毫無技術含金量。只用商業回報與成本效益溝通，把技術黑話翻譯成大白話；全面盤查現有架構的冗餘運算與隱性浪費，清理虛胖的雲端帳單，用最精準的資源解決實際營運卡關，絕不盲目要預算。」*
  - **Commitment 2 (Untangling Spaghetti Information Flows / 梳理毛線團、消除單點故障)**:
    - **CEO Pain Point**: *「問他何時上線，永遠說在還技術債；系統像毛線團一樣疊床架屋，串接一堆銀行、金流、優惠與渠道，動一髮動全身，一般人根本搞不定。」*
    - **David's Real-World Solution**: *「梳理毛線團、消除單點故障（SPOF）：很多團隊整天吵著要推倒重構，但真實商務場景（銀行串接、行銷優惠、多通路渠道）邏輯盤根錯節，動不了也絕不能停機。我具備操刀大型商務與金流系統的實戰底氣，能對疊床架屋的龐大系統進行全面脈絡盤查；建置健全的 Fallback 降級容錯機制，杜絕單點故障（SPOF）引發的連鎖癱瘓；並以科學的『消融試驗（Ablation Analysis）』一層層剝離變數，精準揪出真正瓶頸，在維持日常營運下完成穩健重構，不做勞民傷財的無效翻新。」*
  - **Banner Chips & Prompt Updated**:
    - Chip 2: Updated to **`✓ 梳理複雜毛線團`** (EN: `✓ Untangle Spaghetti Flows`).
    - Banner Prompt: Updated to **`「害怕被黑話唬弄？系統像毛線團疊床架屋、多方串接動不了？開口只會要錢買機器？」點擊立即解鎖 5 大安心解方與完整實績 ➔`** (EN: *"Afraid of tech jargon, tangled spaghetti architectures, or endless hardware budgets? Click to see how I eliminate business owners' biggest anxieties & view full CTO track record."*).
  - **Tech Due Diligence Scope Upgraded**: Reframed system reviews in `ExecutiveBriefing.tsx`, `profile-content.*`, and `llms-txt.mjs` around *「針對企業疊床架屋的毛線團資訊流、多方渠道串接摩擦（銀行/金流/優惠/物流）與單點故障風險進行全面盤查，以科學消融試驗揪出隱性浪費與真實瓶頸，落實開源節流」*.

## [2026-10-18] - True Enterprise CTO Core Value: Mastering Massive Complex Systems, Zero SPOF, Fallbacks & Ablation Testing

### Core Value Realignment & Architecture Grounding
- **Reframed Value Proposition from Superficial "Traffic" to True High-Stakes Enterprise Architecture (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileIntroduction.tsx`, `components/ExecutiveBriefing.tsx`, `scripts/llms-txt.mjs`)**:
  - **Eliminated Shallow Traffic Bottleneck Narrative**: Acknowledged that simple CRUD and traffic spikes are trivial issues solved by hardware/budget scaling. Realigned the narrative to the true high-stakes enterprise problem: sprawling legacy systems, dozens of third-party integrations, cascading failures, single points of failure (SPOF), and lack of graceful fallback mechanisms.
  - **Commitment 2 Overhaul (Question & Expert Solution)**:
    - **CEO Pain Point**: *「問他何時上線，永遠說在還技術債；系統越來越龐大、串接一堆外部服務，動一髮動全身，常常一個小地方壞掉整個系統就癱瘓。」* (EN: *"Always 'paying tech debt'; the system grows so massive and entangled with dozens of integrations that a single failure brings down the entire business."*).
    - **David's Expert Solution**: *「搞定龐大複雜架構、消除單點故障（SPOF）：很多 CTO 搞不定龐大系統，一出問題只會要求花幾年砍掉重練。我具備管理百人團隊操刀跨國大型商務系統的實戰經驗，擅長梳理錯綜複雜的商業邏輯與多方串接（CRM、ERP、金流、物流等），建立健全的 Fallback 降級容錯機制，徹底杜絕單點故障（SPOF）引發的連鎖癱瘓；並擅長透過科學的『消融試驗（Ablation Analysis）』一層層剝離變數、精準揪出系統真正的致命瓶頸，不做勞民傷財的無效重構。」*
  - **Banner Chips & Prompt Updated**:
    - Chip 2: Updated to **`✓ 搞定複雜防單點`** (EN: `✓ Resilient Architecture`), matching the 7-character rhythm of all 5 chips.
    - Banner Prompt: Updated to **`「害怕被黑話唬弄？龐大系統動一髮動全身？開口只會要預算？」點擊立即解鎖 5 大安心解方與完整實績 ➔`** (EN: *"Afraid of tech jargon, tangled fragile architectures, or endless budgets? Click to see how I eliminate business owners' biggest anxieties & view full CTO track record."*).
  - **Tech Due Diligence Scope Upgraded**: Reframed system reviews in `ExecutiveBriefing.tsx`, `profile-content.*`, and `llms-txt.mjs` around *「針對龐大架構多方串接摩擦、單點故障 (SPOF) 風險、資料庫效能瓶頸或跨系統資料不同步進行消融試驗與架構改善」*.

## [2026-10-18] - Complete Privacy Protection: Zero Raw Email Exposure & Enforced Verified Contact Form

### Security & Privacy Protection
- **Zero Raw Email Exposure Across Codebase & Public Discovery Files (`scripts/llms-txt.mjs`, `public/llms.txt`, `public/llms-full.txt`, `data/bento-profile.json`, `components/ContactDialog.tsx`, `test/llms-txt.test.mjs`, `data/bento-raw.md`, `data/bento_full.md`)**:
  - **Eliminated Raw Email in `llms.txt` & `llms-full.txt`**: Replaced exposed raw email with verified web contact form entry: `- Contact: Verified web contact form at https://david888.com/ (anti-spam protected, direct dispatch to David)`. Prevents automated web crawlers and LLM harvesters from scraping the email.
  - **Reset Profile Email**: Cleared `email: ""` in `data/bento-profile.json` so no `mailto:` links are exposed on public profile elements.
  - **Sanitized Contact Dialog Confirmation**: Replaced raw email address display on the submission success receipt card with `訊息已送達 David 個人信箱，將盡速與您聯繫。` (EN: `Delivered directly to David's inbox. You will receive a response shortly.`), completely safeguarding the recipient address from client-side inspection.
  - **Cleaned Data Markdown Files**: Removed raw email from `data/bento-raw.md` and `data/bento_full.md`.
  - **Updated Test Suite**: Added negative assertions in `test/llms-txt.test.mjs` verifying `Contact Email:` and raw email addresses never appear in `llms.txt`.

## [2026-10-18] - llms.txt Full Taxonomy Alignment & Eradication of "雙 11" Narrative

### Fixed & Enhanced
- **Full `llms.txt` and `llms-full.txt` Streamlining & Bug Fixes (`scripts/llms-txt.mjs`, `public/llms.txt`, `public/llms-full.txt`, `test/llms-txt.test.mjs`, `data/bento-profile.json`)**:
  - **Fixed Contact Email Bug**: Corrected the `- Contact Email:` field in `llms.txt` which mistakenly displayed the service region (`台北/高雄 可合作`) instead of the official contact email (`104@david888.com`). Added an explicit `- Location / Availability:` line displaying `台北/高雄 可合作 (Taipei / Kaohsiung / Remote collaboration)`. Set `"email": "104@david888.com"` in `data/bento-profile.json`.
  - **Added `## Ways to Work & Executive Advisory` Section**: Added the missing 2nd category (`合作方式`) directly into `llms.txt` linking to `/executive`, outlining the 3 engagement models (12-Month Advisory Retainer, CTO/VP of Engineering, Tech Due Diligence) and the 5 Commitments for Non-Technical Leaders.
  - **Full 5-Category Alignment**: `llms.txt` now precisely matches the 5 streamlined portfolio categories: `Latest Updates (最新動態)`, `Ways to Work & Executive Advisory (合作方式)`, `Finance, Quant & Metaphysics Systems (財經命理)`, `Skills & MCP Tools for LLMs & AI Agents (Skills)`, and `Productivity Apps, Tools & Interactive Visuals (其他應用)`.
  - **Updated Test Suite**: Added assertions in `test/llms-txt.test.mjs` ensuring `## Ways to Work & Executive Advisory`, `Contact Email: 104@david888.com`, and `/executive` links are strictly validated.
- **Complete Eradication of "雙 11" & Ecommerce-Centric Framing Across Codebase (`components/ProfileIntroduction.tsx`, `data/profile-content.zh.md`, `data/profile-content.en.md`, `data/profile-content.json`)**:
  - **Eradicated "雙 11" and "大檔期"**: Completely eliminated all mentions of "雙 11" and seasonal ecommerce sale campaigns from the hero banner chips, commitment text, profile content, and generated discovery files.
  - **Reframed as Mission-Critical Business Continuity & High Availability**:
    - Chip: Replaced `✓ 雙 11 大檔不當機` with **`✓ 關鍵營運不當機`** (EN: `✓ Business Continuity`).
    - Banner Prompt: Replaced `擔心大檔期當機？` with **`擔心關鍵時刻系統當機？`** (EN: `Afraid of critical system outages?`).
    - Commitment 2: Updated to **`「問他何時上線，永遠說在還技術債；一到業務高峰或關鍵活動，系統照樣當機給你看。」`** with solution **`生意優先、營運不中斷：技術重構絕不能影響日常做生意。提前做好架構瓶頸排查、分流降級與容災備援方案，以「系統高可用、守住核心營運」為最高底線。`** (EN: *"Business Continuity & High Availability: Technical refactoring must never disrupt core operations. Architect proactive failovers, graceful degradation, and load-shedding to guarantee enterprise stability and zero downtime during critical business moments."*).
    - Due Diligence: Replaced `促銷檔期流量瓶頸` with **`業務高峰流量瓶頸`** (mission-critical business peaks and operational bottlenecks).

## [2026-10-18] - Occam's Razor Metric Streamlining: 100+ Team Scale & Zero Headcount Redundancy

### Enhanced & Streamlined
- **Major Portfolio Taxonomy Streamlining to 5 Core Categories & Cross-Category Hashtag Interoperability (`data/bento-categories.json`, `data/bento-links.json`, `components/BentoGrid.tsx`, `components/cards/BentoLinkCard.tsx`, `index.css`, `App.tsx`)**:
  - **Occam's Razor Category Consolidation (8 Tabs -> 5 Tabs)**: Consolidated bloated 8-tab navigation into 5 focused, audience-first categories in requested sequence: **`最新動態` (Latest)**, **`合作方式` (Ways to Work · CTO)**, **`財經命理` (Finance & Metaphysics)**, **`Skills` (AI Agent Skills)**, and **`其他應用` (Other Apps)**.
  - **Removed Redundant "5 大主力系統" Navbar Tab**: Demoted flagships from a redundant top-level navbar tab into distinguished `🌟 主力系統` (Flagship) hero cards highlighted within their natural domains (StockBot & StockQuant in 財經命理, 888news in Skills, Podcast in 最新動態, 333 奇門遁甲 in 財經命理). Preserved canonical `/flagships` URL route for backward-compatibility.
  - **Merged Finance & Metaphysics into `財經命理`**: Unified quantitative equity analytics and Qi Men calendar decision systems under a common predictive/decision-support category (17 items total).
  - **Merged Games/XR & Utilities into `其他應用`**: Grouped experimental 3D/WebXR lab prototypes and lifestyle utilities into `其他應用` with dedicated sub-sections (35 items total).
  - **Interactive Cross-Category Hashtags (`BentoLinkCard.tsx`, `BentoGrid.tsx`)**: Upgraded all `techStack` tags to interactive `#hashtag` buttons. Clicking any hashtag (e.g. `#MCP`, `#TypeScript`, `#DCF`, `#奇門遁甲`) instantly triggers cross-category search and filtering across the entire site.
  - **Balanced 5-Column Navigation Grid (`index.css`)**: Updated CSS grid to 5 equal columns on desktop (`repeat(5, minmax(0, 1fr))`) for maximum breathing room, and an elegant 3+2 symmetrical 2-row layout on mobile (`repeat(6, minmax(0, 1fr))` with 3 items spanning 2 cols, 2 items spanning 3 cols).
- **Hero Eye-Catching Centerpiece: 5 Commitments for Non-Technical Leaders with Big Certified Seal Logo (`components/ProfileIntroduction.tsx`, `data/profile-content.zh.md`, `data/profile-content.en.md`)**:
  - **Big Eye-Catching Logo Seal (`ExecutiveCommitmentSeal`)**: Designed a prominent, high-impact SVG medallion seal (80px-96px) featuring a 5-star arc (★★★★★), a bold metallic number `5`, and a gold ribbon banner reading `安心承諾` (`PROMISES` in EN), complete with a subtle ambient pulsing aura and hover scale transition.
  - **Hero Interactive Banner Card**: Replaced the small, inconspicuous right-aligned toggle button with a full-width, high-contrast banner card. Styled with warm saffron-gold gradient & gold border in light mode and glowing deep navy in dark mode, making it an irresistible visual magnet for business owners and non-technical founders.
  - **Executive-Targeted Value Hook & Feature Chips**: Displayed the badge `🔥 老闆與主管必看 · 零技術黑話`, headline `給不諳技術老闆的「5 大安心承諾」`, and 5 high-converting feature chips (`✓ 說人話不唬弄`, `✓ 雙 11 大檔不當機`, `✓ 尊重業務不自嗨`, `✓ 聽得懂生意經`, `✓ 正派透明可驗證`), directly addressing the top 5 anxieties of business leaders.
  - **Zero-Friction Expand & Collapse UX**: Clicking anywhere on the banner card seamlessly expands the 5 commitments and full track record below it. Added a convenient bottom collapse button at the end of the section so users can easily close it without scrolling back to the top.
- **Pre-allocated Equal Column Navigation Bar (`index.css`, `components/BentoGrid.tsx`)**:
  - **Eliminated Awkward Multi-Row Wrap & Orphan Tabs**: Replaced `flex-wrap: wrap` with CSS Grid `grid-template-columns: repeat(8, minmax(0, 1fr))` on desktop viewports. This pre-allocates exact equal widths across all 8 navigation tabs, completely guaranteeing all items sit on a single horizontal row without broken wrapping or orphan tabs.
  - **Flexible In-Tab Text Wrapping**: Replaced rigid `truncate` / `nowrap` on tab labels with `break-words text-center leading-tight`, allowing text inside buttons to gracefully wrap onto 2 lines on compact widths without breaking the outer navigation bar.
  - **Symmetrical Multi-Tier Breakpoints**: Configured 8 equal columns on desktop (>=1024px), 4 equal columns on tablet (640px-1023px, 2 symmetrical rows of 4), and 2 equal columns on mobile (<640px, 4 symmetrical rows of 2), eliminating any unbalanced trailing tabs.
- **Personal Subtitle Refinement: Zero Self-Aggrandizement (`components/ProfileCard.tsx`)**:
  - Replaced the self-important phrasing *"具百人規模視野的第一線技術領袖"* with the grounded, authentic executive tagline: **`大型系統架構 ｜ 系統整合 ｜ 實戰經驗豐富技術長`** (EN: *"Enterprise Systems Architecture · Systems Integration · Experienced Hands-on CTO"*).
- **Site-Wide Headcount Scale Unification to 100+ (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ExecutiveBriefing.tsx`)**:
  - Unified all occurrences of 70 and 300+ across the entire codebase to **`100+ 人團隊`** (100+ engineering team scale), completely eliminating cognitive confusion or conflicting metrics.
- **Sub-headline & Opening Narrative Overhaul (`data/profile-content.zh.md`, `data/profile-content.en.md`)**:
  - Sub-headline updated to: *「管理超過 100+ 人團隊，處理過大型商務系統開發和調整；懂戰略也能挽起袖子在第一線寫 Code 解決核心技術痛點。」*
  - Opening paragraph rewritten to focus purely on grounded operational facts: managing 100+ engineers, shortening RMA turnaround from days to minutes, and solving system bottlenecks with zero consultant jargon.
- **New Non-Cynical H1 Headline & SEO Alignment (`profile-content.zh.md`, `profile-content.en.md`, `index.html`)**:
  - Replaced the previous cynical phrase with the confident, positive executive headline: **`具百人團隊實戰經驗的技術長：為企業打造能扛大盤的好系統`** (EN: *"An Experienced CTO with 100+ Team Scale: Building Resilient Systems for Enterprise Growth"*), completely eliminating cynicism and passive aggressiveness.
  - Synchronized `index.html` SEO metadata (`description`, `og:description`, `twitter:description`).
- **Dedicated Executive Section: 5 Concerns Addressed for Non-Technical Leaders (`data/profile-content.zh.md`, `data/profile-content.en.md`, `components/ProfileIntroduction.tsx`)**:
  - Added dedicated section **「給企業經營層：不懂技術的老闆請看這（我如何為您免除疑慮）」** answering the 5 biggest fears of non-technical CEOs: technical jargon/runaway costs, infinite refactoring/traffic crashes, arrogance/lack of business understanding, communication disconnect, and contractor integrity/reliability.
  - Enhanced `ProfileIntroduction.tsx` to render the executive section with a gold shield banner, distinct question quote boxes with `HelpCircle`, and solution cards with `CheckCircle2`.
  - Updated the expand button label to **`展開完整 CTO 實績與給經營層的 5 大安心承諾`** for immediate executive click-through.
- **Occam's Razor Metrics Refinement (`components/ProfileCard.tsx`)**:
  - **Eliminated Duplicate Headcount Metric**: Removed the redundant middle `70 人` card, strictly abiding by the principle of "若無必要，勿增實體" (entities should not be multiplied beyond necessity) and eliminating repetitive counting.
  - **Calibrated Executive Management Scale (`100+ 人`)**: Adjusted the primary leadership metric from `300+ 人` to a grounded, non-intimidating **`100+ 人` ｜ `能帶大團隊，也能寫 Code`** (EN: `100+ Team Scale · Leads Teams & Still Codes`). This eliminates intimidation for Taiwanese enterprise employers and mid-market organizations while retaining strong executive leadership proof.
  - **Balanced 2-Column Grid Layout**: Refactored the metrics container to `grid-cols-1 sm:grid-cols-2`, evenly displaying `100+ 人` (management & execution) alongside `180+ Repos` (hands-on open source builder).
  - **Zero Startup/Entrepreneurship Mention**: Ensured no "創業" references to prevent unintended gaming/gambling associations and perfectly align with corporate in-house hiring expectations in Taiwan.

## [2026-10-17] - Contact Dialog Tone Softening & Zero-Friction UX, English Podcast Edition, and Live Catalog Updates

### Fixed & Enhanced
- **Eliminated Hero Headline Squeezing & Broken Line-Wrapping (`components/ProfileCard.tsx`)**:
  - **Full-Width H1 Hero Container**: Restructured `ProfileCard.tsx` so the H1 statement (`Turning Complex Technology into Business Results` / `把複雜的技術，轉化為看得見的商業成果`) is placed on its own dedicated full-width line with `text-balance`. It no longer competes with the 3 action CTA buttons in a narrow ~300px column, completely eliminating the unnatural 5-line English break (`Turning / Complex / Technology / into Business / Results`) and 4-line Chinese mid-word break (`把複雜的技 / 術，轉化為 / 看得見的商 / 業成果`).
  - **Balanced Engagement Mandate Pills**: Shortened and harmonized the 3 target mandate titles (e.g. `全職技術長 / 研發負責人 (CTO / VP)`), eliminating awkward compound splits ("負責" / "人") and guaranteeing uniform single/double line heights.
  - **Streamlined 3 Key Metrics Labels**: Refined the `300+ 人` label to **`能帶大團隊，也熱愛動手寫 Code`** (16 characters), achieving exact visual length balance with the other two metrics (`帶領跨國 SAP 電商工程團隊`, `GitHub 開源專案與多套線上系統`) and eliminating orphan wrapping.
- **Full-Site Copywriting Elevation: Grounded Dual-Threat Technical Leadership (`data/profile-content.zh.md`, `data/profile-content.en.md`, `data/profile-content.json`)**:
  - **Elevated Sub-Headline**: Updated the profile mission statement to clearly convey rare dual-threat capability: *「經歷過 300+ 人組織擴張與大型電商架構洗禮；既懂高階戰略協同，也能挽起袖子在第一線寫 Code 解決核心技術痛點。」* (EN: *“Proven leadership across 300+ person organizations and enterprise e-commerce platforms. Combining high-level strategic alignment with hands-on architecture and code to solve complex engineering challenges.”*).
  - **Seamless Executive & Engineering Collaboration**: Highlighted the ability to navigate both worlds effortlessly: *「無論是面對投資人與經營層討論技術戰略，還是與工程師坐在一起 Debug 與做架構 Review，都能無縫切換，把複雜的技術債轉化為穩定、高效的商業產出。」*
- **Executive Copywriting Overhaul: Zero "總經理" Titles & Grounded Management Span (`ProfileCard.tsx`, `ExecutiveBriefing.tsx`, `profile-content.zh.md`, `profile-content.en.md`)**:
  - **Completely Eradicated "曾任總經理" / "Former General Manager"**: Removed all corporate GM titles that create an unapproachable "高高在上" barrier or make hiring teams assume an ivory-tower manager who doesn't build.
  - **Repositioned 300+ Metric to Grounded, Hands-on Leadership**: Reframed the metric to **`300+ 人` ｜ `能帶大團隊，也熱愛動手寫 Code`** (EN: `300+ Org Scale · Leads Teams & Still Codes`).
  - **Emphasized Rare Dual-Threat Value**: Clearly conveys the ability to steer multi-hundred person organizations through growth bottlenecks while remaining deeply grounded and active in first-line technical execution, architecture, and code.
- **Fixed Social Bento Grid Layout Hole & Empty Slots (`components/BentoGrid.tsx`, `data/bento-links.json`)**:
  - **Eliminated Orphan Cards & Empty Grid Slots**: Fixed the gap in the 2-column social grid where un-stacked cards fell into an isolated outer grid, leaving an empty hole beside Threads.
  - **Unified 2x2 Symmetrical Grid**: Integrated all 4 active social link cards (`DAVID888 YouTube`, `DAVID888 Daily 每日放送`, `Threads: @david888.chiang`, `DAVID888 Daily 每日科技播客（英文版）`) into `isStackedSocialItem` and standardized card heights, producing a clean, gap-free 2x2 grid.
- **Contact Dialog Tone Softening & Friction Reduction (`components/ContactDialog.tsx`)**:
  - **Removed Visual Asterisks (`*`)**: Removed visual asterisks from all form labels (`姓名`, `Email`, `交流主旨`, `想討論的內容`, and custom topic input), eliminating excessive visual stress and bureaucratic feel while maintaining HTML5 `required` validation and Clef-Flash zero-shot spam protection.
  - **Humanized Header & Submit Button**: Softened the modal header from IT-ticketing tone ("把你的問題交給我") to approachable executive greeting **`與 David 交流與合作`** (EN: `Get in Touch with David`), and changed the submit button from "送出並取得服務序號" to clean and natural **`送出訊息`** (EN: `Send Message`).
  - **Diversified Subject Chips Beyond Pure Commerce**: Refactored `SUBJECT_OPTIONS` to welcome open community and developer networking instead of 100% transactional business inquiries:
    1. **`技術交流／打個招呼`** (`Tech Chat & Say Hello`) — set as friendly default
    2. **`顧問諮詢／業務合作`** (`Consulting & Business`)
    3. **`職缺邀約／演講培訓`** (`Opportunities & Speaking`)
    4. **`其他想法／隨意聊聊`** (`Other Ideas & Chat`)
- **English Podcast Edition Integration (`https://podcast.david888.com/en`)**:
  - **Bento Card**: Added a dedicated production link card in `data/bento-links.json` under the `social` category for the newly launched daily English tech podcast.
  - **Flagship Deep-Dive Sub-Links (`components/FlagshipShowcase.tsx`)**: Added `English Edition (英文版)` (`https://podcast.david888.com/en`) and `RSS 訂閱源` to the DAVID888 Daily showcase subLinks alongside bilingual script generation highlights.
  - **Live Podcast Feed Card Header (`components/cards/PodcastFeedCard.tsx`)**: Added an `EN` edition button right next to the RSS feed button for 1-click access to English episodes.
  - **AI Agent Discovery (`llms.txt`, `llms-full.txt`)**: Automatically indexed `https://podcast.david888.com/en` across all discovery manifests.
- **Disabled Unmaintained SoundOn Link (`data/bento-links.json`)**:
  - Set `"hidden": true` on `https://player.soundon.fm/p/david777/`, seamlessly filtering it out from the live Bento grid, `siteCatalog`, and `llms.txt` without deleting historical record.

### Fixed
- **Fixed English UI Truncation & Forced Navbar Wrapping (`Navbar.tsx`, `ContactDialog.tsx`, `ProfileCard.tsx`)**:
  - **Eliminated Ellipsis Squeezing ("...") in Contact Dialog**: Removed rigid `truncate` CSS from inquiry subject buttons and replaced with `min-w-0 flex-1 leading-snug`, updated subject option English labels to concise executive terminology (`IT Consulting & Advisory`, `Executive Recruitment`, `Speaking & Workshops`), and widened modal to `max-w-xl sm:max-w-2xl` for ample horizontal breathing room.
  - **Fixed Top Navbar Forced Multi-Row Wrap**: Removed `flex-wrap` from `<nav>` in `Navbar.tsx`, gave brand title container `min-w-0 flex-1`, and streamlined the English subtitle to guarantee the entire top navigation banner always remains a sleek, single-row element across all desktop and mobile viewport widths.
  - **Fixed H1 Headline 5-Line Breaking in Profile Card**: Removed restrictive `max-w-[36ch]` from `ProfileCard.tsx` and adjusted CTA layout breakpoint to `xl:flex-row`, preventing the headline (`Turning Complex Technology into Business Results`) from being crammed into an unnatural 5-line vertical strip on standard laptop screens.
- **Executive Scale Rephrasing: General Manager & 300+ Organization Leadership (`ProfileCard.tsx`, `ExecutiveBriefing.tsx`, `profile-content.zh.md`, `profile-content.en.md`)**:
  - Replaced ambiguous, passive phrasing ("曾管理科技與工程組織規模") with direct, authoritative executive record: **`曾任總經理 · 管理 300+ 人組織`** (`Former GM · Led 300+ Staff Org`) and metric value **`300+ 人`**.
- **Streamlined 3-Column Hard Metrics Ribbon (`ProfileCard.tsx`)**:
  - Removed the non-numerical "SAP · CRM" item from the hero metrics bar, ensuring 100% of items are concrete, indisputable hard numbers: **`300+ 人`**（曾任總經理 · 管理 300+ 人組織）、**`70 人`**（帶領跨國 SAP 電商工程團隊）、**`180+ Repos`**（GitHub 開源專案與多套線上系統）。
  - Switched the container grid to `sm:grid-cols-3`, providing a clean, balanced 1:1 visual symmetry with the 3 engagement mandate pills directly above it.
### Added
- **Floating Labels (方案 B: 浮動標籤) in Contact Form (`components/ContactDialog.tsx`)**:
  - Implemented sleek, space-saving floating labels for `Name`, `Email`, `Company`, and `Message` fields (plus custom subject input).
  - Labels sit inside inputs when empty and smoothly animate to the top edge (`top-1.5`, `text-[11px] font-bold text-primary`) upon focus or when containing text.
  - Completely eliminates external label margins, saving over ~70px of vertical space and keeping the modal dialog compact and scroll-free on mobile and desktop screens.
- **Typography Upgrade: JetBrains Mono (English) + Gen Jyuu Gothic (Traditional Chinese)**:
  - Standardized English typography across the site to `JetBrains Mono` paired with local `Gen Jyuu Gothic` (源柔黑體) and `Noto Sans TC` fallback across `index.html`, `index.css`, and `tailwind.config.js`.
  - Added font preload for `/fonts/GenJyuuGothic-Medium.woff2` in `index.html` to eliminate layout shift and provide instantaneous rendering with 100% Traditional Chinese glyph coverage.
- **2md.aiurl.tw Family Visual Architecture (`Option A`)**: Replaced the split-screen Bento layout with the single-axis centered dossier container (`.dossier-shell`, `width: min(1080px, calc(100% - 32px))`), Saffron (`#ffb010`) full-bleed header with the `888 DAVID` badge, Deep Blue (`#17324d`) sticky section navigation bar (`.section-nav-bar`), Warm Cream (`#fff9e8`) dossier cards, and crisp `2px` borders.
- **Canonical Routes Direct Navigation (`Canonical Routes 直達`)**:
  - Supported direct path routes (`/executive`, `/advisory`, `/flagships`, `/finance`, `/products`, `/agent-skills`, `/experiments`, `/metaphysics`, `/social`) as well as hash and query routes.
  - Updated `scripts/prerender.mjs` to generate static HTML route entrypoints (`dist/<route>/index.html`) with route-specific `<link rel="canonical">` tags for 200 OK direct access on static hosting.
- **5 Flagship Production Systems Deep-Dive (`components/FlagshipShowcase.tsx`)**:
  - Dedicated architectural showcase for `bot.david888.com` (888 StockBot 2.0), `stockdata.david888.com` (888 StockQuant with TimesFM & Timestral), `news2.david888.com` (888news 100+ source AI intelligence radar), `podcast.david888.com` (DAVID888 Daily automated neural TTS podcast pipeline), and `qi.david888.com` (333 Qi Men Dun Jia high-DAU deterministic calendar & AI decision engine).
- **888news Remote MCP Server (5 Agent Tools) & Universal MCP Configuration (`https://news2.david888.com/api/mcp` & `https://news2.david888.com/agent`)**:
  - Added dedicated Streamable HTTP Remote MCP integration for `888news` in both the 5 Flagship Systems deep-dive (`components/FlagshipShowcase.tsx`) and the AI Agent Skills catalog (`data/bento-links.json`, `components/cards/BentoLinkCard.tsx`).
  - Provides direct 1-click copy for the remote endpoint (`https://news2.david888.com/api/mcp`), universal JSON configuration (`mcpServers.news888`), CLI installation command, and direct link to the Agent Integration Guide (`https://news2.david888.com/agent`) for calling the 5 tools (`news888_get_latest`, `news888_search`, `news888_get_hot_topics`, `news888_get_story`, `news888_get_daily`).
- **Clef-Flash System One Spam & Scam Guard (`Option A: Direct Hard Shield with 3-Tier Resilient Fallback`)**:
  - Integrated the Cloudflare Clef-Flash Decision API with a 3-tier high-availability fallback architecture across frontend (`components/ContactDialog.tsx`, `lib/clef-guard.ts`) and backend edge workers (`workers/contact-worker/src/index.ts`, `api/contact.ts`):
    - **Tier 1 (Primary)**: `https://clef.create360.ai/v1/systemone`
    - **Tier 2 (Fallback 2)**: `https://clef.aiurl.tw/v1/systemone` (Clef-Flash-Q4 backup node)
    - **Tier 3 (Fail-Open)**: If both nodes time out or encounter issues, the system fails open (allows normal message delivery), guaranteeing genuine business inquiries are never blocked.
  - Automatically classifies incoming inquiries using zero-shot `choice` decision (`legitimate_inquiry` vs `spam_or_scam`).
  - When spam, casino, SEO solicitation, crypto pump, or bot noise is detected, activates the **Option A Direct Hard Shield** (`🛡️ 系統安全防護：此內容未通過安全性檢驗，已被系統自動屏蔽拒絕發送。`), completely blocking email dispatch and preventing Resend quota consumption and mailbox spam.
  - Zero personal email addresses or contact details are leaked in the block message.
- **Removed All Redundant Input Placeholders (`components/ContactDialog.tsx`)**:
  - Eliminated redundant and noisy placeholder text (`您的姓名或稱呼`, `contact@yourdomain.com`, `例如：某某科技...`, `請描述您的諮詢需求...`) from the contact form inputs, delivering a clean, modern, and uncluttered executive interface.
- **Accurately Reflected 180+ Open-Source GitHub Repositories & 5 Flagship Live Systems**:
  - Updated `ProfileCard.tsx` key metrics ribbon from the understating `5 套系統` to **`180+ Repos` ｜ `GitHub 開源專案與多套線上系統`** with a direct link pointing to `https://github.com/tbdavid2019?tab=repositories`.
  - Updated `FlagshipShowcase.tsx` and `BentoGrid.tsx` navigation to **「精選 5 大主力線上系統（*.david888.com）」**, explicitly noting they are selected from over 180+ open-source repositories and production tools.
  - Updated `data/profile-content.zh.md` and `data/profile-content.en.md` to highlight both the 180+ GitHub repos and the 5 flagship live systems.

### Changed
- **Mobile RWD & Typography Overhaul**:
  - Eliminated the broken 35%/65% fixed sidebar overlap and removed the unreadable 2-column CSS newspaper layout (`column-count: 2`) on `.profile-introduction-body`.
  - Fixed mobile horizontal overflow and text truncation in `FlagshipShowcase.tsx`, `BentoLinkCard.tsx`, `ProfileCard.tsx`, and `ExecutiveBriefing.tsx`: switched the 3-column metrics banner in `ExecutiveBriefing.tsx` from `grid-cols-3 truncate` to responsive `grid-cols-1 sm:grid-cols-3` with `break-words` so long values (`數天縮短至數分鐘`) never get cut off on mobile; added full-width responsive action button groups (`w-full sm:w-auto`), 2-column mobile grid for MCP copy buttons with `min-h-[38px]` touch targets, `min-w-0 max-w-full break-all` on long MCP endpoint URLs and CLI commands, and `break-words [overflow-wrap:anywhere]` on card highlight lists.
  - Replaced global monospace prose with `'Outfit', 'Noto Sans TC', sans-serif` while reserving `'Fira Code', 'JetBrains Mono', monospace` strictly for metrics, URLs, domains, and tech stack badges.
  - Responsive sticky navigation bar automatically switches to a 2-column grid with `min-height: 44px` touch targets on mobile screens (`< 768px`).
- **Dead Hugging Face Space & Broken Link Filtering**:
  - Marked paused/sleeping Hugging Face Spaces and unreachable `http://git-gl.david888.com:5678/` with `"hidden": true` in `data/bento-links.json` and filtered them out of `siteItems`, `llms.txt`, and `llms-full.txt` so visitors only see live, working production systems.

## [2026-09-16] - Resend API Contact Dispatch, Turnstile & Submission Receipt

### Added
- **Full Submission Receipt for Senders**: The contact dialog now presents a complete post-submission receipt including service tracking number (`CS-YYYYMMDD-XXXX`), sender name, email, company, subject, and message content, with a 1-click clipboard copy feature.
- **Subject Option Chips (打勾選項)**: Replaced free-form subject input with 4 interactive category chips:
  - `資訊顧問／工商合作` (IT Consulting & Business Cooperation)
  - `獵頭招募／職缺邀約` (Recruitment & Job Opportunity)
  - `技術演講／企業培訓` (Keynote & Tech Workshop)
  - `其他合作提案` (Other Inquiries with optional custom note input)
- **Cloudflare Turnstile Bot Protection**: Added `components/TurnstileWidget.tsx` for Turnstile verification on modal form open, validated via `challenges.cloudflare.com/turnstile/v0/siteverify` in edge and backend handlers.
- **Cloudflare Edge Worker Dispatcher**: Added `workers/contact-worker/` to run standalone on Cloudflare Edge, verifying Turnstile and sending emails to `104@david888.com` via Resend API with 0% Firebase dependency.
- **Vite Dev Server Middleware & Local Runner**: Added dev server interceptor for `/api/contact` in `vite.config.ts` and `api/contact.ts` enabling local testing with `RESEND_API_KEY`.
- **Automated Fallback Architecture**: `lib/crm.ts` now calls the Cloudflare Worker first; if unreachable or failing, it automatically falls back to Firebase Cloud Functions (`createContactTicket`).
- **Resend Support in Firebase Cloud Functions**: `functions/index.js` now also supports `RESEND_API_KEY` as preferred mailer before falling back to Gmail SMTP (`nodemailer`).
- **Contact API Unit Tests**: Added unit tests in `test/contact-api.test.mjs` verifying input sanitization, ticket number generation, Turnstile token verification, and fallback behavior.

### Changed
- **Admin Recipient Email**: Changed default admin contact notification email from `ray168j@gmail.com` to `104@david888.com`.

## [2026-09-10] - QAC-MAN Playable QR Card & Collapsible Navbar Search

### Added
- Added **QAC-MAN 8-bit 吃豆人互動 QR 名片** to `ProfileCard`:
  - Scannable QR maze targeting `david888.com` using Level-H error correction.
  - Playable directly in-browser with arrow keys / WASD or touch gestures.
  - Muted audio (`&mute=1`) to prevent autoplay noise.
  - Collapsible inline view and an expandable full-screen arcade modal.

### Changed
- Refactored global search from an intrusive standalone row into a compact, collapsible action in `Navbar`:
  - Default state is an icon button alongside language and theme switches.
  - Expands smoothly on click or via `/` and `Cmd+K` / `Ctrl+K` shortcuts.
  - Pressing `Esc` or clicking close collapses the search input.
  - Main portfolio grid begins cleanly with Category Tabs.

## [2026-09-02] - Security Audit & Access Control Hardening

### Added
- Installed `cloudflare/security-audit-skill` in `.agent/skills/security-audit/` for continuous repository security auditing and vulnerability verification.

### Security
- **Firestore Admin Authorization**: Enforced `request.auth.token.email_verified == true` requirement in `firestore.rules` and `functions/index.js` to prevent authorization bypass via unverified email accounts.
- **Email Injection Sanitization**: Added CRLF (`\r\n`) stripping for single-line contact form inputs in `functions/index.js` (`createContactTicket`).
- **Announcement Link Validation**: Added protocol whitelist validation (`http:`, `https:`, `/`) for homepage announcement links in `components/AnnouncementBar.tsx`.

## [2026-09-01] - Finance & Investment Category Reorganization

### Added
- Created dedicated top-level **財經投資 (Finance & Investment)** category (`finance`) for all stock analysis, AI hedge fund models, quantitative decision platforms, and finance bots.
- Added **888 StockBot** (`https://bot.david888.com/`) with TradingView charts, real-time quotes, and 2MD search integration.
- Added **888 Stock Quant** (`https://stockdata.david888.com/`) for multi-dimensional quantitative decision-making, LSTM price prediction, and institutional flow analysis.
- Added automated taxonomy and regression tests for the finance category and project grouping.

### Changed
- Reorganized existing finance and stock market projects into the `finance` category:
  - `台灣公司關係網路可視化` -> `企業與投資網路`
  - `888 StockBot` & `888 Stock Quant` -> `Web 產品與分析平台`
  - `選出潛力股 | 投資新聞濃縮包 | 333` -> `選股與新聞分析`
  - `Telegram: 股靈精怪 Stock` & `Telegram: 投資新聞濃縮包` -> `Telegram 投資機器人`
  - `HF: 股神 AI 投資公司`, `台股預測 (HF Space)`, `HF: Stock Top Wick`, `股市K線判別` -> `AI 投資研究與模型`
- Regenerated `llms.txt`, `llms-full.txt`, and discovery files to reflect the new category taxonomy.

## [2026-08-26] - Portfolio Readability, Navigation, and Catalog Cleanup

### Added
- Added larger typography across portfolio cards, category headers, announcement copy, and the live Podcast, Blog, and GitHub cards.
- Added a sub-category table of contents for long category pages.
- Added an accessible back-to-top button that appears after scrolling.
- Added a global portfolio search for finding works by title, description, category, or topic.
- Added regression tests for category placement, typography, section navigation, and the back-to-top action.

### Changed
- Moved `333 Taiwanese TTS Hub` into `研究與實驗 > 語音與語言`, alongside `HF: 台語 TTS`.
- Moved lifestyle side projects into `命理與生活 > 生活型 Side Projects`.
- Kept the homepage's auto-updating Podcast, Blog, and GitHub Activity layout unchanged.
- Added `[暫停]` and `[休眠]` status labels with hover tooltips to Hugging Face Space cards.
- Added a `本機運行` source link and `git clone` tooltip for Taiwan Tender so users can run the paused Space locally.

### Removed
- Removed the retired `HF: Docs 轉 MD Markdown` entry for `hg-markitdown`.
- Removed the inaccessible `HF: Pdf2quiz 考卷產生器` entry after its Hugging Face endpoint returned HTTP 401.

## [2026-08-24] - WebMCP Capability Tools

### Added
- Added a structured public capability catalog for David's consulting and engineering services.
- Added WebMCP tools for capability search, goal-based recommendations, capability/project details, and opening the contact form.
- Added keyword-aware ranking for Traditional Chinese and English capability searches.
- Added automated tests for WebMCP capability matching and result ranking.

### Changed
- Updated WebMCP registration to use the current `document.modelContext.registerTool()` API.
- Removed the deprecated `navigator.modelContext` registration fallback.

### Notes
- WebMCP requires a supported Chrome experiment or origin trial and a secure browsing context.
- `open_contact_form` opens the form for user review; it does not submit a contact request automatically.

## [2026-08-20] - 888 Paper Daily Research Radar & Skill Addition

### Added
- **888每日論文雷達 (Paper Daily)**: Added 888 Paper Daily (`https://tbdavid2019.github.io/paper-daily/`) to the AI applications catalog. It tracks Embodied AI and machine learning papers across arXiv, HuggingFace, and Semantic Scholar with daily LLM summaries.
- **論文雷達技能 (Daily Paper Scout Skill)**: Added Paper Daily Agent Skill (`https://github.com/tbdavid2019/paper-daily`) under Developer Skills for autonomous academic research workflows.

## [2026-08-10] - Mobile RWD UX Optimization & Featured Work Selection Fix

### Fixed
- **Featured Work Customization**: Configured exact representative works for categories based on user requirements:
  - **個人入口 (social)** ➔ `Podcast: DAVID888商業報告[Oli家]`
  - **實用工具 (tools)** ➔ `David888 Wiki 團隊知識庫` (`https://wiki.david888.com/`)
  - **AI 應用 (ai)** ➔ `台灣公司關係網路可視化` (`https://taiwan-company-network.david888.com/`)

### Added
- **Mobile Collapsible ProfileCard**: Added expandable/collapsible toggle button for `ProfileCard` on mobile screens (`<lg`), defaulting to a compact card so category content is immediately visible.
- **Auto Smooth Scroll on Category Switch**: Added smooth auto-scroll to the category section (`scroll-mt-28`) on mobile when tapping top category tabs, preventing the view from staying stuck at the top bio.
- **llms.txt Standard Support**: Added `/llms.txt` and `/llms-full.txt` generator adhering to the [llmstxt.org](https://llmstxt.org/) specification for LLM inference discoverability.
- **Discovery & SEO Injections**: Updated `generate-discovery-files.mjs`, `robots.txt`, `sitemap.xml`, and `<head>` HTML metadata to reference `/llms.txt` and `/llms-full.txt`.

## [2026-08-10] - 888-url2md Addition & 888box Naming Update

### Added
- **888-url2md Web Reader**: Added 888-url2md (`https://create360.ai`) under "實用工具" (Handy Tools) section for converting web pages & search results to clean Markdown.

### Changed
- **888box Title Update**: Renamed "888box 統一資產管理" to "888box 檔案中心" (888box File Center) to reflect updated project branding.

## [2026-07-20] - Modern UI Updates & Framer Motion Integration

### Added
- **Framer Motion Integration**: Introduced `framer-motion` for fluid spring animations, adding staggered layout transitions and micro-interactions.
- **Spotlight Hover Effect**: Added a cursor-tracking spotlight glow effect and SVG noise overlay to `CardWrapper.tsx` for a premium, Apple-like frosted glass feel.
- **Segmented Tabs**: Replaced the square category buttons with a modern, pill-shaped segmented tab control that spans full width above the main content grid.
- **Layout Animations**: Applied `AnimatePresence` for smooth layout transitions when switching categories.

### Changed
- **Category Navigation Alignment**: Moved the category tabs to the top of the grid and aligned them to the right, resolving the disjointed layout feel and providing more space for longer English category names.

## [2026-07-17] - Production Tailwind CSS Migration

### Changed
- **Tailwind CSS Compilation**: Migrated from the development-only Tailwind playground CDN (`cdn.tailwindcss.com`) to the compiler-optimized `@tailwindcss/vite` plugin for build-time compilation.
- **Project Styles**: Fixed an invalid `@apply` transition statement in `index.css` to comply with standard Tailwind CSS v4 compiler requirements.
- **Index HTML Clean Up**: Removed inline Tailwind configurations and CDN script tags from `index.html`, reducing HTML overhead.

## [2026-07-16] - WebTalk Tool Addition

### Added
- **WebTalk 333 Tool**: Added WebTalk real-time chat tool to the "實用工具" category with bilingual descriptions.

## [2026-07-16] - YouTube Playlist Addition and Threads Fix

### Added
- **DAVID888 Daily YouTube**: Added new "DAVID888 Daily 每日放送" YouTube playlist link to personal entry section.

### Changed
- **Threads Link Fix**: Fixed mismatched title in stacked social titles to properly match "Threads: @david888.chiang".

## [2026-07-16] - WebTalk Chat Integration

### Added
- **WebTalk Chat**: Integrated WebTalk AI chat widget into the homepage for real-time visitor engagement.
- **Chat Script**: Added the WebTalk JavaScript library with async loading to avoid blocking page render.

## [2026-07-14] - Firebase CRM and Homepage Operations

### Added

- **Firebase CRM**: Connected the site to the `aicreate360-official-web-stg` Firebase project and its `david888-crm2` web app.
- **Contact Form**: Replaced the public email button with a contact form that creates a `CS-YYYYMMDD-0000` service number.
- **CRM Admin Console**: Added `/?admin=1` for authenticated ticket management, customer replies, and homepage announcement editing.
- **Homepage Announcements**: Added a Firestore-backed announcement bar above the homepage categories, with external links opening in a new tab.
- **SMTP Notifications**: Added Firebase Secret Manager bindings for Gmail SMTP so new tickets and admin replies can send email without exposing credentials in the repository.
- **GitHub Activity Sync**: Added a daily GitHub Actions refresh, retained stale data when GitHub is unavailable, and excluded `david888-bento-portfolio` from the activity feed.

### Changed

- **Profile Content**: Moved the long-form profile copy into maintainable Markdown source files instead of hardcoding the content in React data structures.
- **Category Navigation**: Converted category counts into iPhone-style notification badges and kept each category button as a fixed square.
- **Social Layout**: Positioned LinkedIn below the Podcast commercial report card.
- **Blog Feed**: Rendered feature images for all three live blog posts and aligned the feed content to the top of its card to avoid large empty gaps.
- **Public Contact Surface**: Removed the visible `104@david888.com` link from the homepage in favor of the contact form.

## [2026-07-08] - Live Podcast Feed Card

### Added
- **Live Podcast Feed Card**: Added a new featured podcast card in the `social` category that fetches `https://podcast.david888.com/rss.xml` client-side and renders the latest episodes directly on the homepage.
- **Inline Audio Playback**: Added in-card audio playback for the newest podcast episode using the RSS `enclosure` MP3 URL.
- **Live Blog Feed Card**: Added a blog activity card in the `social` category that fetches the latest Ghost posts via the public Content API and surfaces recent articles on the homepage.
- **GitHub Activity Feed Card**: Added a GitHub activity card backed by a build-time snapshot of `https://github.com/tbdavid2019.atom`, showing recent public activity without relying on browser-side CORS access.

### Changed
- **Social Category Hero Content**: Promoted the latest podcast episode into a larger featured card with summary text and direct episode access, making the homepage feel more active and less repetitive.
- **Fallback Behavior**: Added graceful fallback UI when the podcast RSS cannot be loaded, so the page still renders cleanly.

## [2026-07-07] - Agent Discovery, Robots, and Sitemap

### Added
- **Robots Exclusion Protocol**: Added `/robots.txt` at the site root with explicit `User-agent`, `Allow`, and `Disallow` rules, plus a `Sitemap` reference.
- **Sitemap Publishing**: Added auto-generated `/sitemap.xml` with canonical URLs for the homepage and agent discovery documentation.
- **Agent Discovery Endpoints**: Added `/.well-known/api-catalog` and `/docs/api/` to advertise machine-readable and human-readable discovery resources.
- **Static Host Header Configs**: Added `public/_headers` and `vercel.json` so hosts that support custom headers can emit `Link` headers for `api-catalog` and `service-doc`.
- **GitHub Pages Compatibility**: Added `public/.nojekyll` to ensure dot-prefixed discovery assets under `/.well-known/` are published correctly.

### Changed
- **Build Pipeline**: Added `scripts/generate-discovery-files.mjs` and wired it into the `prebuild` step so `robots.txt`, `sitemap.xml`, and the API catalog stay current on publish.
- **Homepage Metadata**: Added canonical and discovery `<link>` relations in `index.html` for crawlers and agent clients that inspect document metadata.

## [2026-05-28]

### Added
- **888box 統一資產管理**: Added the open-source Dropbox-like storage and asset management application under the "Handy Tools" section.
- **888desturl 最終目的地網址追蹤**: Added the redirect trace application under the "Handy Tools" section.
- **Custom SVG Assets**: Added/cached custom SVG logos for `888box` (`/public/bento/888box.svg`) and `888desturl` (`/public/bento/888desturl.svg`) for optimized loading.

## [2026-04-22] - Bento Design System & Categorization Update

### Added
- **LLM Developer Skills**: Added 5 new high-density developer skill cards optimized for AI agents:
  - LINE Docs Skill
  - OpenClaw Docs Skill
  - SAP Spartacus Docs Skill
  - Telegram Docs Skill
  - Hermes Agent Docs Skill
- **Card Descriptions**: Enhanced `BentoLinkCard` to display descriptions, providing more context for each project/link.
- **Section Headers**: Added sticky headers and visual dividers to separate content into logical thematic groups.

### Changed
- **Bento Design System Migration**: 
  - Updated color palette to Primary Apricot (`#FAD4C0`) and warm Surface tones (`#FFF5E6`).
  - Refined typography hierarchy and spacing rhythm.
  - Implemented modern UI elements: `rounded-3xl` corners, layered shadows, and glassmorphism effects.
- **Tag-Based Categorization**: 
  - Migrated from hardcoded logic to a scalable `tag` system in `bento-links.json`.
  - Content is now organized into: Social & Content, LINE Bots, Telegram Bots, AI Apps, Handy Tools, Extensions, and Dev Skills.
- **Sticky Profile**: The `ProfileCard` is now sticky on large screens for constant access to bio and contact info.
- **Costco Link**: Updated the Costco tool URL to `https://cost.david888.com/`.

### Optimized
- **Responsive Layout**: Improved grid behavior across mobile, tablet, and desktop viewports.
- **Visual Contrast**: Enhanced icon backgrounds and border aesthetics for better scannability.
- **Performance**: Optimized image rendering and transition animations.
