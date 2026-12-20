import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Network,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { FlagshipShowcase } from './FlagshipShowcase';
import type { Locale } from '../types';

interface ExecutiveBriefingProps {
  locale: Locale;
  onContact: () => void;
  onSwitchToCatalog: () => void;
}

export const ExecutiveBriefing: React.FC<ExecutiveBriefingProps> = ({
  locale,
  onContact,
  onSwitchToCatalog,
}) => {
  const isEn = locale === 'en';

  const engagementPackages = [
    {
      id: 'annual-retainer',
      icon: Briefcase,
      title: isEn
        ? 'Flexible Technical Advisory'
        : '彈性技術顧問合作',
      target: isEn
        ? 'For Startups, SMEs & Enterprises (Monthly, Quarterly, Project or Annual)'
        : '適合：各階段企業與新創（按月、按季、專案或年度皆可彈性配合）',
      deliverables: isEn
        ? [
            'Flexible cadence (one-off advisory, weekly/bi-weekly reviews, or project accompaniment) covering architecture, tech selection & cloud cost optimization',
            'Domain-agnostic scope: from enterprise system integration (CRM/ERP/data pipelines) and AI applications to embodied AI and emerging technologies',
            'Hiring & mentoring support: interviewing, evaluating, and coaching engineering leads and core engineers',
          ]
        : [
            '依需求彈性配合（單次諮詢、每週／雙週檢視或專案陪跑皆可），涵蓋架構把關、技術選型與雲端成本調整',
            '不限產業與技術領域：從企業系統整合（CRM/ERP/資料流）、AI 應用到具身智能等新興技術方向皆可評估合作',
            '技術人才招募與培育：協助面試、評估與培養技術主管或核心工程師',
          ],
    },
    {
      id: 'fulltime-cto',
      icon: Users,
      title: isEn
        ? 'Full-Time CTO / VP of Engineering'
        : '技術長 / 研發部門負責人 (CTO / VP of Engineering)',
      target: isEn
        ? 'For Growing Startups, SMEs, Listed Groups & Multinationals (Any Team Size)'
        : '適合：成長期新創、中小企業、上市櫃與跨國公司（團隊規模不限）',
      deliverables: isEn
        ? [
            'Any team size welcome: able to build engineering baselines from 0 to 1 for lean teams, backed by hands-on experience leading up to 100+ cross-regional R&D members',
            'Cross-domain architecture & delivery: software platforms, AI systems, embodied AI, and CRM/ERP integration—balancing cost, risk & reliability',
            'Combine organizational leadership with deep technical judgment: make high-stakes architectural decisions, establish baselines, and drive execution to completion',
          ]
        : [
            '團隊規模不限：小團隊可協助從 0 到 1 建立工程制度與交付節奏；亦具備實際帶領 100+ 人跨區工程、資料與產品組織的實戰經驗',
            '跨領域架構與系統落地：涵蓋軟體平台、AI 應用、具身智能及跨系統 CRM/ERP 整合，兼顧成本、風險與交付穩定度',
            '兼具組織管理與底層技術深度：在重大技術決策時做出精準判斷，親手建立技術基準並負責把戰略徹底落地',
          ],
    },
    {
      id: 'tech-dd',
      icon: ShieldCheck,
      title: isEn
        ? 'System Health Check & Tech Assessment'
        : '系統體檢與技術風險評估',
      target: isEn
        ? 'For Founders, Executives & Investors Assessing System Health or Risk'
        : '適合：想釐清系統現況的企業主、團隊主管，以及投資／併購前評估',
      deliverables: isEn
        ? [
            'Rapid system checkup: depending on available access, deliver a plain-language report on architecture, code quality & security settings in ~1–2 weeks (also covers pre-investment Tech DD)',
            'Technical debt & cost clarity: help executives and investors understand real delivery progress, hidden risks, and ongoing maintenance costs',
            'Bottleneck & reliability audit: untangle messy data flows, integration friction, and single points of failure (SPOF) to cut waste and boost efficiency',
          ]
        : [
            '系統現況快速體檢：視資料完整度，約 1–2 週交付白話易懂的架構、程式碼品質與資安設定檢視報告（亦適用於投資前評估，即一般常稱的 Tech DD）',
            '技術債與後續維護成本盤點：協助經營層或投資人看清實際開發進度、隱藏風險與後續投入預算',
            '跨系統流程與瓶頸診斷：針對疊床架屋的資料流、多方串接摩擦與單點故障 (SPOF) 風險逐一排查，找出無效浪費與真正效能瓶頸，協助降本增效',
          ],
    },
  ];

  const flagshipCases = [
    {
      id: 'sap-ecommerce',
      title: isEn
        ? 'Led Engineering & Vendor Teams: Multinational Retailer Commerce Platform Operations'
        : '帶領工程與外部 Vendor 團隊：跨國零售集團大型商務平台維運',
      metrics: isEn
        ? [
            { label: 'Management Scope', value: 'Eng & Vendor Teams' },
            { label: 'Platform Scope', value: 'Multi-Region Commerce' },
            { label: 'Core Platform', value: 'SAP Commerce' },
          ]
        : [
            { label: '團隊管理', value: '跨國工程與 Vendor 團隊' },
            { label: '維運範圍', value: '跨區商務系統與交易流' },
            { label: '核心平台', value: 'SAP Commerce' },
          ],
      challenge: isEn
        ? 'Multinational retail platforms required continuous stability during high-volume sales, multi-currency checkout, and coordinated vendor delivery.'
        : '跨國零售商務系統涉及跨區多幣別結帳、會員機制與外部廠商協同，需要兼顧日常穩定營運與版本交付節奏。',
      solution: isEn
        ? 'Led in-house engineering and external vendor teams managing SAP Commerce Cloud operations, infrastructure maintenance, and high-availability releases.'
        : '帶領內部工程與外部 Vendor 團隊負責 SAP Commerce Cloud 商務系統營運維護、版本發佈與基礎設施監控，確保跨國交易穩定。',
      tags: ['Engineering Leadership', 'SAP Commerce', 'Vendor Management', 'Operations & Resilience'],
      icon: Building2,
    },
    {
      id: 'crm-erp-integration',
      title: isEn
        ? 'Consumer Electronics Brand: Multichannel CRM / ERP Cross-System Integration'
        : '跨國消費性電子品牌：客服與 CRM / ERP 跨系統資料流整合',
      metrics: isEn
        ? [
            { label: 'Systems Connected', value: '5 Systems' },
            { label: 'Key Platforms', value: 'SFDC · HubSpot' },
            { label: 'Workflow Impact', value: 'Silos Eliminated' },
          ]
        : [
            { label: '串接系統', value: '5 個跨部門系統' },
            { label: '核心平台', value: 'SFDC · HubSpot' },
            { label: '流程改善', value: '打通資訊孤島' },
          ],
      challenge: isEn
        ? 'Customer support, sales, telephony, and ERP inventory were spread across disconnected tools, creating data silos and manual handoff friction.'
        : '客服、業務、通訊與 ERP 庫存分散在不同系統，人工跨部門傳遞造成資訊孤島、對帳誤差與溝通摩擦。',
      solution: isEn
        ? 'Connected Salesforce Service Cloud, HubSpot, RingCentral voice, and ERP inventory data flows to automate cross-system synchronization.'
        : '串接 Salesforce Service Cloud、HubSpot、RingCentral 語音系統與 ERP 庫存資料流，打通跨部門資訊孤島，消除人工傳遞摩擦。',
      tags: ['System Integration', 'Salesforce', 'HubSpot', 'RingCentral', 'ERP Workflow'],
      icon: Network,
    },
    {
      id: 'tech-due-diligence',
      title: isEn
        ? 'System Health Check & Pre-Investment Tech Assessment'
        : '系統體檢與投資前技術風險評估',
      metrics: isEn
        ? [
            { label: 'Scale Experience', value: 'Up to 100+ Team' },
            { label: 'Review Scope', value: 'Arch · Code · Sec' },
            { label: 'Turnaround', value: 'Within 2 Weeks' },
          ]
        : [
            { label: '管理經驗規模', value: '最高 100+ 人' },
            { label: '評估範圍', value: '架構 · 程式碼 · 資安' },
            { label: '交付時程', value: '2 週內出件' },
          ],
      challenge: isEn
        ? 'Investors and executives often cannot see technical debt, scaling bottlenecks, or team delivery issues from pitch decks alone.'
        : '投資人與經營層在投資、併購或大型專案前，不容易只靠簡報看出背後的技術債、擴充瓶頸與團隊交付狀況。',
      solution: isEn
        ? 'Conduct codebase reviews, architecture evaluations, and team capability assessments before investment decisions.'
        : '實際檢視程式碼品質、系統負載、技術債成本與工程團隊開發流程，提供架構、程式碼與資安三面向評估報告。',
      tags: ['System Assessment', 'Architecture Review', 'Tech DD', 'Risk Assessment'],
      icon: ShieldCheck,
    },
    {
      id: 'institutional-quant',
      title: isEn
        ? '888 StockBot & StockQuant: Equity Valuation & Corporate Network'
        : '888 StockBot & StockQuant：台美股估值分析與上市櫃關係網路',
      metrics: isEn
        ? [
            { label: 'Forecasting', value: 'TimesFM + LSTM' },
            { label: 'Valuation', value: 'DCF · SEPA · Options' },
            { label: 'Graph Model', value: 'TW Listed Network' },
          ]
        : [
            { label: '時間序列預測', value: 'TimesFM + LSTM' },
            { label: '估值試算', value: 'DCF · SEPA · 選擇權' },
            { label: '企業關係圖', value: '台灣上市櫃股權網' },
          ],
      challenge: isEn
        ? 'Combining fundamental valuation, time-series forecasting, institutional chip flows, and corporate ownership networks in one workspace.'
        : '整合基本面估值試算、時間序列預測、三大法人與券商分點籌碼，以及上市櫃公司交叉持股關係於同一工作台。',
      solution: isEn
        ? 'Built a quantitative analysis suite in TypeScript & Python with DCF/SEPA calculators, time-series models, and corporate ownership graphs.'
        : '以 TypeScript 與 Python 開發金融分析工具群：包含 DCF/SEPA 估值試算、時間序列預測模型與台灣企業法人持股關係圖。',
      tags: ['Quantitative Finance', 'TimesFM & Timestral', 'Data Pipeline', 'Knowledge Graph'],
      icon: Cpu,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Section 1: 3 Advisory & Executive Engagement Models */}
      <div className="dossier-card border-2 border-[#17324d] p-5 sm:p-7 dark:border-[#ffb010]/70">
        <div className="flex flex-col gap-3 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-text-main sm:text-3xl">
              {isEn
                ? 'CTO & Technical Advisory'
                : '合作方式：企業技術顧問 ＆ 技術管理'}
            </h2>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-text-muted">
              {isEn
                ? 'Flexible ways to work together for companies, founders, investors, and executive search partners—any team size, any domain (from enterprise systems & AI to embodied AI), backed by hands-on experience leading up to 100+ person teams.'
                : '提供企業主、新創團隊、投資人與獵頭夥伴三種彈性合作方式——不限公司規模、合作週期或技術領域（從企業系統整合、AI 應用到具身智能等皆可聊），並具備最高 100+ 人團隊管理實戰經驗。'}
            </p>
          </div>
          <button
            type="button"
            onClick={onContact}
            className="btn-saffron inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm md:w-auto"
          >
            <span>{isEn ? 'Discuss Advisory / CTO Role' : '預約顧問合作 / 職缺洽談'}</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {engagementPackages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-bg-elevated p-5 transition-colors hover:border-[#17324d] dark:hover:border-[#ffb010]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2b251a] bg-[#ffb010] text-[#2b251a]">
                      <Icon size={20} strokeWidth={2} />
                    </span>
                    <h3 className="min-w-0 break-words text-lg font-extrabold leading-snug text-text-main">
                      {pkg.title}
                    </h3>
                  </div>

                  <p className="mt-3 rounded-lg border border-border/80 bg-bg-surface px-3 py-2 text-xs font-bold text-[#a9471d] dark:text-[#ffb010]">
                    {pkg.target}
                  </p>

                  <ul className="mt-4 m-0 list-none space-y-2.5 p-0">
                    {pkg.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-text-main">
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[#17324d] dark:text-[#ffb010]"
                        />
                        <span className="min-w-0 break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={onContact}
                  className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#17324d] bg-bg-surface px-3 py-2 text-xs font-extrabold text-text-main transition-colors hover:bg-[#17324d] hover:text-[#fff9e8] dark:border-[#ffb010]/60 dark:hover:bg-[#ffb010] dark:hover:text-[#2b251a]"
                >
                  <span>{isEn ? 'Inquire About This Option' : '洽詢此合作方式'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Enterprise Leadership Case Studies */}
      <div className="dossier-card p-5 sm:p-7">
        <div className="border-b border-border pb-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-text-main sm:text-3xl">
            {isEn
              ? 'Representative Enterprise Experience'
              : '跨國企業代表經歷與系統整合實績'}
          </h2>
          <p className="mt-1.5 text-sm font-semibold text-text-muted sm:text-base">
            {isEn
              ? 'Past delivery highlights across global retail platforms, enterprise CRM/ERP integration, teams up to 100+, and system health assessments'
              : '過往代表實績：大型平台架構、跨國企業 CRM/ERP 整合、最高 100+ 人團隊管理與系統風險評估'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {flagshipCases.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="flex h-full flex-col rounded-xl border border-border bg-bg-elevated p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-lg font-extrabold leading-snug text-text-main sm:text-xl">
                    {item.title}
                  </h3>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#17324d]/30 bg-bg-surface text-[#17324d] dark:border-[#ffb010]/40 dark:text-[#ffb010]">
                    <Icon size={20} />
                  </div>
                </div>

                {/* Metrics Banner */}
                <div className="my-4 grid grid-cols-1 gap-2.5 rounded-lg border border-border bg-bg-surface p-3 text-left sm:grid-cols-3 sm:gap-2 sm:text-center">
                  {item.metrics.map((metric, idx) => (
                    <div key={idx} className="min-w-0 flex items-center justify-between gap-2 sm:block">
                      <div className="break-words font-mono text-xs font-extrabold tabular-nums text-text-main sm:text-sm">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 break-words text-[11px] font-bold text-text-muted">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Problem & Solution Narrative */}
                <div className="space-y-2.5 text-sm leading-relaxed text-text-muted">
                  <div>
                    <span className="font-extrabold text-text-main">
                      {isEn ? 'Challenge: ' : '面臨挑戰：'}
                    </span>
                    <span>{item.challenge}</span>
                  </div>
                  <div>
                    <span className="font-extrabold text-text-main">
                      {isEn ? 'Solution & Outcome: ' : '解決方案與成果：'}
                    </span>
                    <span>{item.solution}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="mt-auto flex flex-wrap gap-1.5 border-t border-border pt-4 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border bg-bg-surface px-2 py-0.5 font-mono text-[11px] font-bold text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 3: The Flagship Live Production Systems */}
      <FlagshipShowcase locale={locale} />

      {/* Bottom Direct Advisory Callout */}
      <div className="dossier-card flex flex-col items-start justify-between gap-4 border-2 border-[#17324d] p-5 sm:flex-row sm:items-center sm:p-7 dark:border-[#ffb010]">
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold text-text-main">
            {isEn
              ? 'Looking for a Technical Advisor, CTO, or System Health Check?'
              : '需要彈性技術顧問、研發主管，或幫系統做一次體檢？'}
          </h3>
          <p className="text-sm font-semibold text-text-muted">
            {isEn
              ? 'Send an inquiry directly—once verified via confirmation email, your message goes straight to David.'
              : '歡迎直接填寫表單或透過小秘書聯繫，完成信箱點擊驗證後即會將訊息直達呈報給 David。'}
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
          <button
            type="button"
            onClick={onContact}
            className="btn-saffron inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm sm:w-auto"
          >
            <span>{isEn ? 'Get in Touch' : '立即聯繫洽談'}</span>
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            onClick={onSwitchToCatalog}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#17324d] bg-bg-elevated px-4 py-2.5 text-sm font-bold text-text-main transition-colors hover:bg-[#fff0cc] sm:w-auto dark:border-[#ffb010]/60 dark:hover:bg-[#17324d]"
          >
            <span>{isEn ? 'Browse Full Work Directory' : '瀏覽全部作品與開源專案'}</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
