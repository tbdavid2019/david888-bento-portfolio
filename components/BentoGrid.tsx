import React from 'react';
import NumberFlow from '@number-flow/react';
import {
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Gamepad2,
  Layers,
  Radio,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { ProfileCard } from './ProfileCard';
import { ExecutiveBriefing } from './ExecutiveBriefing';
import { FlagshipShowcase } from './FlagshipShowcase';
import { BentoLinkCard } from './cards/BentoLinkCard';
import { GithubCard } from './cards/GithubCard';
import { TwitterCard } from './cards/TwitterCard';
import { ProjectCard } from './cards/ProjectCard';
import { TechStackCard } from './cards/TechStackCard';
import { DesignSystemCard } from './cards/DesignSystemCard';
import { PodcastFeedCard } from './cards/PodcastFeedCard';
import { BlogFeedCard } from './cards/BlogFeedCard';
import { GithubActivityCard } from './cards/GithubActivityCard';
import { AnnouncementBar } from './AnnouncementBar';
import { NextCategoryGuide } from './NextCategoryGuide';
import { normalizeCategoryForSequence, useSwipeCategory } from '../lib/useSwipeCategory';
import {
  getCategoryById,
  getLocalizedCategoryLabel,
  getLocalizedItemSection,
  searchSiteItems,
  siteItems,
} from '../lib/siteCatalog';
import type { BentoItem, Locale } from '../types';

const renderItem = (item: BentoItem, locale: Locale, onTagClick?: (tag: string) => void) => {
  if (item.type === 'github') return <GithubCard data={item} />;
  if (item.type === 'twitter') return <TwitterCard data={item} />;
  if (item.type === 'project') return <ProjectCard data={item} />;
  if (item.type === 'techstack') return <TechStackCard data={item} />;
  if (item.type === 'design-system') return <DesignSystemCard data={item} />;
  return <BentoLinkCard link={item as any} locale={locale} onTagClick={onTagClick} />;
};

const PLAYGROUND_SECTIONS = new Set([
  '奇門曆法與人生決策 (Qi & Life Decisions)',
  '3D 視覺與 WebXR (3D Visuals & WebXR)',
  '遊戲與互動實驗 (Games & Interactive Experiments)',
  '生活應用與地圖工具 (Lifestyle & Map Utilities)',
]);

const isPlaygroundItem = (item: BentoItem): boolean =>
  PLAYGROUND_SECTIONS.has(item.section || '');

const getSectionAnchorId = (categoryId: string, _section: string, index: number) =>
  `section-${categoryId}-${index}`;
const getSectionLabel = (section: string) => section.replace(/\s+\([^)]*\)$/, '');

interface BentoGridProps {
  locale: Locale;
  activeCategoryId: string;
  onCategoryChange: (categoryId: string) => void;
  searchQuery: string;
  onSearchChange?: (query: string) => void;
  onClearSearch: () => void;
  onContact?: () => void;
}

export const BentoGrid: React.FC<BentoGridProps> = ({
  locale,
  activeCategoryId,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onContact,
}) => {
  const contentSectionRef = React.useRef<HTMLElement>(null);
  const navRef = React.useRef<HTMLElement>(null);
  const [showScrollTop, setShowScrollTop] = React.useState(false);
  const [systemsFilter, setSystemsFilter] = React.useState<'all' | 'finance' | 'agent-skills' | 'products'>('all');
  const [playgroundFilter, setPlaygroundFilter] = React.useState<'all' | 'qi' | 'games' | 'lifestyle'>('all');
  const [expandedSections, setExpandedSections] = React.useState<Record<string, boolean>>({});
  const items = siteItems;

  const toggleSectionExpanded = (key: string) =>
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));

  // Sync legacy sub-routes (/finance, /agent-skills, /products) into systems sub-filter
  React.useEffect(() => {
    if (activeCategoryId === 'finance') setSystemsFilter('finance');
    else if (activeCategoryId === 'agent-skills') setSystemsFilter('agent-skills');
    else if (activeCategoryId === 'products') setSystemsFilter('products');
    else if (activeCategoryId === 'systems') setSystemsFilter('all');
  }, [activeCategoryId]);

  const handleTagClick = (tag: string) => {
    onSearchChange?.(tag);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    contentSectionRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const mediaItems = React.useMemo(
    () => items.filter((item) => item.tag === 'social'),
    [items],
  );

  const playgroundItems = React.useMemo(
    () => items.filter((item) => isPlaygroundItem(item)),
    [items],
  );

  const systemItems = React.useMemo(
    () => items.filter((item) => item.tag !== 'social' && !isPlaygroundItem(item)),
    [items],
  );

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedSearchQuery.length > 0;
  const activePage = normalizeCategoryForSequence(activeCategoryId);
  const isExecutiveView = activePage === 'executive' && !isSearching;
  const isSystemsView = activePage === 'systems' && !isSearching;
  const isMediaView = activePage === 'media' && !isSearching;
  const isPlaygroundView = activePage === 'playground' && !isSearching;
  const isFlagshipsView = activeCategoryId === 'flagships' && !isSearching;

  const handleCategorySelect = (categoryId: string) => {
    if (isSearching) {
      onClearSearch();
    }
    onCategoryChange(categoryId);

    setTimeout(() => {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }, 30);
  };

  useSwipeCategory({
    activeCategoryId: activePage,
    onCategoryChange: handleCategorySelect,
    isSearching,
    enabled: true,
    targetRef: contentSectionRef,
  });

  const searchMatches = React.useMemo(() => {
    return searchSiteItems(searchQuery, items);
  }, [items, searchQuery]);

  const searchSections: Array<[string, BentoItem[]]> = React.useMemo(() => {
    const grouped = new Map<string, BentoItem[]>();
    for (const item of searchMatches) {
      const category = getCategoryById(item.tag || 'others');
      const categoryLabel = category
        ? getLocalizedCategoryLabel(category, locale)
        : item.tag || 'Other';
      const section = getLocalizedItemSection(item, locale);
      const label = section ? `${categoryLabel} / ${getSectionLabel(section)}` : categoryLabel;
      grouped.set(label, [...(grouped.get(label) ?? []), item]);
    }
    return [...grouped.entries()];
  }, [locale, searchMatches]);

  const filteredSystemItems = React.useMemo(() => {
    if (systemsFilter === 'all') return systemItems;
    return systemItems.filter((item) => item.tag === systemsFilter);
  }, [systemItems, systemsFilter]);

  const filteredPlaygroundItems = React.useMemo(() => {
    if (playgroundFilter === 'all') return playgroundItems;
    if (playgroundFilter === 'qi') {
      return playgroundItems.filter((item) => item.section === '奇門曆法與人生決策 (Qi & Life Decisions)');
    }
    if (playgroundFilter === 'games') {
      return playgroundItems.filter(
        (item) =>
          item.section === '3D 視覺與 WebXR (3D Visuals & WebXR)' ||
          item.section === '遊戲與互動實驗 (Games & Interactive Experiments)',
      );
    }
    return playgroundItems.filter((item) => item.section === '生活應用與地圖工具 (Lifestyle & Map Utilities)');
  }, [playgroundItems, playgroundFilter]);

  const activeListItems = isSystemsView
    ? filteredSystemItems
    : isPlaygroundView
      ? filteredPlaygroundItems
      : isMediaView
        ? mediaItems
        : [];

  const groupedActiveSections = activeListItems.reduce(
    (acc, item) => {
      const section = locale === 'en' ? item.sectionEn || item.section || '' : item.section || '';
      if (!acc[section]) acc[section] = [];
      acc[section].push(item);
      return acc;
    },
    {} as Record<string, BentoItem[]>,
  );
  const activeSections: Array<[string, BentoItem[]]> = Object.entries(groupedActiveSections);
  const sectionsToRender = isSearching ? searchSections : activeSections;
  const tocSections = sectionsToRender.filter(([section]) => section);
  const navigationCategoryId = isSearching ? 'search' : activePage;

  const systemsCounts = React.useMemo(
    () => ({
      all: systemItems.length,
      finance: systemItems.filter((item) => item.tag === 'finance').length,
      'agent-skills': systemItems.filter((item) => item.tag === 'agent-skills').length,
      products: systemItems.filter((item) => item.tag === 'products').length,
    }),
    [systemItems],
  );

  const playgroundCounts = React.useMemo(
    () => ({
      all: playgroundItems.length,
      qi: playgroundItems.filter((item) => item.section === '奇門曆法與人生決策 (Qi & Life Decisions)').length,
      games: playgroundItems.filter(
        (item) =>
          item.section === '3D 視覺與 WebXR (3D Visuals & WebXR)' ||
          item.section === '遊戲與互動實驗 (Games & Interactive Experiments)',
      ).length,
      lifestyle: playgroundItems.filter((item) => item.section === '生活應用與地圖工具 (Lifestyle & Map Utilities)').length,
    }),
    [playgroundItems],
  );

  React.useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="dossier-shell space-y-6 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:pb-[calc(7.5rem+env(safe-area-inset-bottom))] pt-5">
      {/* 1. 4-Page Top Navigation Bar (Multi-Page Architecture) */}
      <nav
        id="section-nav-bar"
        ref={navRef}
        aria-label={locale === 'en' ? 'Primary site pages' : '網站獨立分頁導覽'}
        className="section-nav-bar scroll-mt-4"
      >
        {/* Page 1: 首頁 · 企業合作 (/) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleCategorySelect('executive');
          }}
          aria-current={isExecutiveView ? 'page' : undefined}
          className={cn(
            'flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[9px] px-3.5 py-1.5 text-xs sm:text-sm md:text-base font-bold transition-colors no-underline whitespace-nowrap md:w-full md:min-w-0 md:px-2',
            isExecutiveView
              ? 'bg-[#ffb010] text-[#2b251a] shadow-xs'
              : 'text-[#fff9e8] hover:bg-[#ffb010]/20 hover:text-[#ffb010]',
          )}
        >
          <Briefcase size={15} className="shrink-0" />
          <span className="min-w-0 text-center leading-tight">
            {locale === 'en' ? 'Executive' : '企業合作'}
          </span>
          <span
            className={cn(
              'inline-flex h-5 shrink-0 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-extrabold leading-none sm:text-[11px]',
              isExecutiveView ? 'bg-[#17324d] text-[#fff9e8]' : 'bg-[#ffb010] text-[#2b251a]',
            )}
          >
            CTO
          </span>
        </a>

        {/* Page 2: 技術系統 (/systems) */}
        <a
          href="/systems"
          onClick={(e) => {
            e.preventDefault();
            handleCategorySelect('systems');
          }}
          aria-current={isSystemsView ? 'page' : undefined}
          className={cn(
            'flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[9px] px-3.5 py-1.5 text-xs sm:text-sm md:text-base font-bold transition-colors no-underline whitespace-nowrap md:w-full md:min-w-0 md:px-2',
            isSystemsView
              ? 'bg-[#ffb010] text-[#2b251a] shadow-xs'
              : 'text-[#fff9e8] hover:bg-[#ffb010]/20 hover:text-[#ffb010]',
          )}
        >
          <Layers size={15} className="shrink-0" />
          <span className="min-w-0 text-center leading-tight">
            {locale === 'en' ? 'Systems' : '技術系統'}
          </span>
          <span
            className={cn(
              'inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-extrabold leading-none sm:text-[11px]',
              isSystemsView ? 'bg-[#17324d] text-[#fff9e8]' : 'bg-white/15 text-[#fff9e8]',
            )}
          >
            {systemItems.length}
          </span>
        </a>

        {/* Page 3: 媒體 & Podcast (/media) */}
        <a
          href="/media"
          onClick={(e) => {
            e.preventDefault();
            handleCategorySelect('media');
          }}
          aria-current={isMediaView ? 'page' : undefined}
          className={cn(
            'flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[9px] px-3.5 py-1.5 text-xs sm:text-sm md:text-base font-bold transition-colors no-underline whitespace-nowrap md:w-full md:min-w-0 md:px-2',
            isMediaView
              ? 'bg-[#ffb010] text-[#2b251a] shadow-xs'
              : 'text-[#fff9e8] hover:bg-[#ffb010]/20 hover:text-[#ffb010]',
          )}
        >
          <Radio size={15} className="shrink-0" />
          <span className="min-w-0 text-center leading-tight">
            {locale === 'en' ? 'Media & Podcast' : '媒體 & Podcast'}
          </span>
          <span
            className={cn(
              'inline-flex h-5 shrink-0 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-extrabold leading-none sm:text-[11px]',
              isMediaView ? 'bg-[#17324d] text-[#fff9e8]' : 'bg-white/15 text-[#fff9e8]',
            )}
          >
            Blog
          </span>
        </a>

        {/* Page 4: 娛樂實驗室 (/playground) */}
        <a
          href="/playground"
          onClick={(e) => {
            e.preventDefault();
            handleCategorySelect('playground');
          }}
          aria-current={isPlaygroundView ? 'page' : undefined}
          className={cn(
            'flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[9px] px-3.5 py-1.5 text-xs sm:text-sm md:text-base font-bold transition-colors no-underline whitespace-nowrap md:w-full md:min-w-0 md:px-2',
            isPlaygroundView
              ? 'bg-[#ffb010] text-[#2b251a] shadow-xs'
              : 'text-[#fff9e8] hover:bg-[#ffb010]/20 hover:text-[#ffb010]',
          )}
        >
          <Gamepad2 size={15} className="shrink-0" />
          <span className="min-w-0 text-center leading-tight">
            {locale === 'en' ? 'Playground' : '娛樂實驗室'}
          </span>
          <span
            className={cn(
              'inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-md px-1.5 font-mono text-[10px] font-extrabold leading-none sm:text-[11px]',
              isPlaygroundView ? 'bg-[#17324d] text-[#fff9e8]' : 'bg-white/15 text-[#fff9e8]',
            )}
          >
            {playgroundItems.length}
          </span>
        </a>
      </nav>

      {/* 2. Executive Hero Dossier — Dedicated to Home (/) and Search Context */}
      {(isExecutiveView || isSearching) && (
        <ProfileCard
          locale={locale}
          activeCategoryId={activeCategoryId}
          onContact={onContact}
          onSelectRoute={(routeId) => handleCategorySelect(routeId)}
          isSearching={isSearching}
          searchQuery={searchQuery}
          searchMatchesCount={searchMatches.length}
          onClearSearch={onClearSearch}
          onScrollToResults={() => {
            const prefersReduced =
              typeof window !== 'undefined' &&
              window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
            contentSectionRef.current?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
          }}
        />
      )}

      {/* 3. Main Page Content Surface */}
      <section
        id="search-results"
        ref={contentSectionRef}
        className="min-w-0 scroll-mt-24 space-y-6"
      >
        {(isSystemsView || isMediaView) && <AnnouncementBar />}

        {isExecutiveView ? (
          <>
            <ExecutiveBriefing
              locale={locale}
              onContact={onContact || (() => {})}
              onSwitchToCatalog={() => handleCategorySelect('systems')}
            />
            <GithubActivityCard locale={locale} />
          </>
        ) : isFlagshipsView ? (
          <FlagshipShowcase locale={locale} />
        ) : (
          <>
            {isSearching ? (
              <div className="dossier-card flex flex-col gap-3 p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-text-main md:text-3xl">
                    {locale === 'en' ? (
                      <>
                        Search results: <NumberFlow value={searchMatches.length} className="tabular-nums" /> works found
                      </>
                    ) : (
                      <>
                        搜尋結果：找到 <NumberFlow value={searchMatches.length} className="tabular-nums" /> 個作品
                      </>
                    )}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border-2 border-[#17324d] bg-bg-elevated px-4 text-sm font-extrabold text-text-main transition-colors hover:bg-[#17324d] hover:text-[#fff9e8]"
                >
                  {locale === 'en' ? 'Clear search' : '清除搜尋'}
                </button>
              </div>
            ) : isSystemsView ? (
              <div className="dossier-card space-y-4 p-5 sm:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-4">
                      <h1 className="shrink-0 text-2xl font-extrabold text-text-main md:text-3xl">
                        {locale === 'en' ? 'Enterprise, Quant & AI Systems' : '技術與金融系統總覽'}
                      </h1>
                      <span className="font-mono text-xs font-bold text-[#a9471d] dark:text-[#ffb010]">
                        /systems
                      </span>
                    </div>
                    <p className="mt-1 max-w-3xl text-base leading-relaxed text-text-muted">
                      {locale === 'en'
                        ? 'Production quantitative finance platforms, reusable AI Agent Skills & MCP engines, and cloud-native productivity systems.'
                        : '收錄台美股量化與估值平台、AI Agent Skills 與遠端 MCP 工具，以及實際上線運營的雲端生產力與開發者系統。'}
                    </p>
                  </div>
                  <a
                    href="https://stockdata.david888.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-saffron inline-flex h-11 shrink-0 items-center justify-center gap-1.5 px-4 text-sm no-underline"
                  >
                    <span>{locale === 'en' ? 'Featured System' : '主力系統'}</span>
                    <ArrowUpRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  {(
                    [
                      { id: 'all', labelZh: '全部系統', labelEn: 'All Systems', count: systemsCounts.all },
                      { id: 'finance', labelZh: '金融量化', labelEn: 'Quant Finance', count: systemsCounts.finance },
                      { id: 'agent-skills', labelZh: 'AI Skills & MCP', labelEn: 'AI Skills & MCP', count: systemsCounts['agent-skills'] },
                      { id: 'products', labelZh: '雲端與生產力工具', labelEn: 'Cloud & Productivity', count: systemsCounts.products },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSystemsFilter(tab.id)}
                      className={cn(
                        'inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs sm:text-sm font-extrabold transition-colors',
                        systemsFilter === tab.id
                          ? 'border-[#17324d] bg-[#17324d] text-[#fff9e8] dark:border-[#ffb010] dark:bg-[#ffb010] dark:text-[#2b251a]'
                          : 'border-border bg-bg-elevated text-text-main hover:border-[#17324d] dark:hover:border-[#ffb010]',
                      )}
                    >
                      <span>{locale === 'en' ? tab.labelEn : tab.labelZh}</span>
                      <span className="font-mono text-[11px] opacity-80">{tab.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : isMediaView ? (
              <div className="dossier-card flex flex-col gap-3 p-5 sm:p-6 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-4">
                    <h1 className="shrink-0 text-2xl font-extrabold text-text-main md:text-3xl">
                      {locale === 'en' ? 'Media, Blog & Podcast' : '媒體、Blog & Podcast'}
                    </h1>
                    <span className="font-mono text-xs font-bold text-[#a9471d] dark:text-[#ffb010]">
                      /media
                    </span>
                  </div>
                  <p className="mt-1 max-w-3xl text-base leading-relaxed text-text-muted">
                    {locale === 'en'
                      ? 'Auto-synced DAVID888 Daily podcast episodes, engineering essays, YouTube broadcasts, and Threads updates.'
                      : '集中收錄自動更新的 DAVID888 Daily 播客、技術與架構部落格文章、YouTube 頻道與 Threads 動態。'}
                  </p>
                </div>
                <a
                  href="https://podcast.david888.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-saffron inline-flex h-11 shrink-0 items-center justify-center gap-1.5 px-4 text-sm no-underline"
                >
                  <span>{locale === 'en' ? 'Listen to Podcast' : '收聽每日播客'}</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            ) : (
              <div className="dossier-card space-y-4 p-5 sm:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-col gap-1.5 md:flex-row md:items-baseline md:gap-4">
                      <h1 className="shrink-0 text-2xl font-extrabold text-text-main md:text-3xl">
                        {locale === 'en' ? 'Playground: Games, Lifestyle & Metaphysics' : '娛樂、生活與玄學實驗室'}
                      </h1>
                      <span className="font-mono text-xs font-bold text-[#a9471d] dark:text-[#ffb010]">
                        /playground
                      </span>
                    </div>
                    <p className="mt-1 max-w-3xl text-base leading-relaxed text-text-muted">
                      {locale === 'en'
                        ? 'Independent playground for 3D WebXR visuals, interactive games, Taiwan lifestyle map utilities, and Qi/metaphysics systems.'
                        : '獨立收錄 3D 視覺與 WebXR 互動實驗、遊戲原型、台灣生活地圖工具，以及奇門曆法與玄學決策系統——好玩有趣的 side projects 都在這頁。'}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                  {(
                    [
                      { id: 'all', labelZh: '全部作品', labelEn: 'All', count: playgroundCounts.all },
                      { id: 'qi', labelZh: '奇門曆法與玄學', labelEn: 'Qi & Metaphysics', count: playgroundCounts.qi },
                      { id: 'games', labelZh: '3D 視覺與遊戲', labelEn: '3D & Games', count: playgroundCounts.games },
                      { id: 'lifestyle', labelZh: '生活與地圖工具', labelEn: 'Lifestyle & Maps', count: playgroundCounts.lifestyle },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPlaygroundFilter(tab.id)}
                      className={cn(
                        'inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs sm:text-sm font-extrabold transition-colors',
                        playgroundFilter === tab.id
                          ? 'border-[#17324d] bg-[#17324d] text-[#fff9e8] dark:border-[#ffb010] dark:bg-[#ffb010] dark:text-[#2b251a]'
                          : 'border-border bg-bg-elevated text-text-main hover:border-[#17324d] dark:hover:border-[#ffb010]',
                      )}
                    >
                      <span>{locale === 'en' ? tab.labelEn : tab.labelZh}</span>
                      <span className="font-mono text-[11px] opacity-80">{tab.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {tocSections.length > 1 && (
              <nav
                aria-label={locale === 'en' ? 'Section navigation' : '子分類目錄'}
                className="dossier-card px-4 py-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="shrink-0 text-sm font-extrabold text-text-muted">
                    {locale === 'en' ? 'Sections:' : '子分類：'}
                  </span>
                  {tocSections.map(([section], sectionIndex) => (
                    <a
                      key={section}
                      href={`#${getSectionAnchorId(navigationCategoryId, section, sectionIndex)}`}
                      className="rounded-lg border border-border bg-bg-elevated px-3 py-1.5 text-sm font-bold text-text-main no-underline transition-colors hover:border-[#17324d] hover:bg-[#fff0cc] dark:hover:border-[#ffb010] dark:hover:bg-[#17324d]"
                    >
                      {getSectionLabel(section)}
                    </a>
                  ))}
                </div>
              </nav>
            )}

            {isSearching && searchMatches.length === 0 ? (
              <div className="dossier-card p-8 text-center text-base font-bold text-text-muted">
                {locale === 'en' ? 'No matching works found.' : '找不到符合的作品。'}
              </div>
            ) : (
              <div className="space-y-8">
                {sectionsToRender.map(([section, sectionItems], sectionIndex) => (
                  <div
                    key={section || 'default'}
                    id={section ? getSectionAnchorId(navigationCategoryId, section, sectionIndex) : undefined}
                    className="scroll-mt-28 space-y-4"
                  >
                    {section && (
                      <div className="flex items-center gap-3">
                        <h3 className="shrink-0 text-lg font-extrabold text-text-main md:text-xl">
                          {section}
                        </h3>
                        <div className="h-px flex-1 bg-border" />
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {isMediaView && !section && (
                        <div className="min-w-0 h-full">
                          <PodcastFeedCard locale={locale} />
                        </div>
                      )}

                      {isMediaView && !section && (
                        <div className="min-w-0 h-full">
                          <BlogFeedCard locale={locale} />
                        </div>
                      )}

                      {(() => {
                        const filteredItems = sectionItems;
                        const sectionKey = `${activePage}-${section || 'main'}`;
                        const isExpanded = !!expandedSections[sectionKey];
                        const shouldLimit =
                          filteredItems.length > 8 && !isSearching && !isMediaView;
                        const displayedItems =
                          shouldLimit && !isExpanded ? filteredItems.slice(0, 8) : filteredItems;

                        return (
                          <>
                            {displayedItems.map((item, index) => {
                              const colSpanClass = item.colSpan === 2 ? 'md:col-span-2' : '';

                              return (
                                <div
                                  key={`${activePage}-${section}-${index}`}
                                  className={cn('min-w-0 h-full', colSpanClass)}
                                >
                                  {renderItem(item, locale, handleTagClick)}
                                </div>
                              );
                            })}

                            {shouldLimit && (
                              <div className="col-span-full flex justify-center pt-2">
                                <button
                                  type="button"
                                  onClick={() => toggleSectionExpanded(sectionKey)}
                                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-[#17324d] bg-bg-surface px-6 py-2.5 text-sm font-extrabold text-text-main shadow-xs transition-colors hover:bg-[#17324d] hover:text-[#fff9e8] dark:border-[#ffb010] dark:hover:bg-[#ffb010] dark:hover:text-[#2b251a]"
                                >
                                  <span>
                                    {isExpanded
                                      ? locale === 'en'
                                        ? 'Show Less'
                                        : '收起部分作品'
                                      : locale === 'en'
                                        ? `Show all ${filteredItems.length} works (+${filteredItems.length - 8})`
                                        : `展開全部 ${filteredItems.length} 個作品 (+${filteredItems.length - 8})`}
                                  </span>
                                  <ChevronDown
                                    size={16}
                                    className={cn(
                                      'transition-transform duration-200',
                                      isExpanded && 'rotate-180',
                                    )}
                                  />
                                </button>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Next Page Exploration Guide */}
        {!isSearching && !isFlagshipsView && (
          <NextCategoryGuide
            currentCategoryId={activePage}
            locale={locale}
            onSelectCategory={handleCategorySelect}
            onContact={onContact}
          />
        )}
      </section>

      {showScrollTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth',
            })
          }
          aria-label={locale === 'en' ? 'Back to top' : '回到頂端'}
          className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] sm:bottom-[calc(6.5rem+env(safe-area-inset-bottom))] right-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#17324d] bg-[#ffb010] text-[#2b251a] shadow-lg transition-transform hover:-translate-y-1"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </main>
  );
};
