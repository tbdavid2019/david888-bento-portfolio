import React from 'react';
import NumberFlow, { NumberFlowGroup, continuous } from '@number-flow/react';
import { ArrowUpRight, FolderGit2, Github, GitCommitHorizontal, Sparkles, Star } from 'lucide-react';
import { CardWrapper } from './CardWrapper';
import type { Locale } from '../../types';

const STATS_SPIN_TIMING: EffectTiming = {
  duration: 1100,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

const STATS_TRANSFORM_TIMING: EffectTiming = {
  duration: 900,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

const GITHUB_PROFILE_URL = 'https://github.com/tbdavid2019';
const GITHUB_ACTIVITY_JSON_URL = '/github-activity.json';
const GITHUB_STATUS_JSON_URL = '/github-status.json';

const BUILD_VERSION = typeof __BUILD_ID__ === 'string' && __BUILD_ID__ ? __BUILD_ID__ : 'v1';

const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#663399',
  Go: '#00ADD8',
  Shell: '#89e051',
  Vue: '#41b883',
  Rust: '#dea584',
  Java: '#b07219',
};

type GithubActivityEntry = {
  title: string;
  url: string;
  updated: string;
  summary?: string;
};

type GithubActivityPayload = {
  entries: GithubActivityEntry[];
  lastSyncedAt?: string;
  syncStatus?: 'ok' | 'stale';
};

type GithubStatusPayload = {
  generatedAt?: string | null;
  syncedAt?: string | null;
  syncStatus?: 'ok' | 'stale';
  profileUrl?: string;
  statusRepoUrl?: string;
  publicRepos: number;
  stars: number;
  forks: number;
  contributions?: {
    year: number;
    total: number;
    commits: number;
  } | null;
  topLanguages?: Array<{
    name: string;
    percent: number;
  }>;
};

function normalizeText(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

function extractRepoKey(entry: { title: string; url: string }) {
  const match = entry.url.match(/github\.com\/([^/]+\/[^/]+)/i);
  return (match ? match[1] : entry.title).toLowerCase();
}

function cleanSummary(value: string) {
  const text = normalizeText(value);
  if (!text) return '';
  return text
    .replace(/^[^·]+·\s*[A-Z][a-z]+\s+\d{1,2},\s+\d{4}\s+\d{1,2}:\d{2}\s+\d+\s+commits?\s+to\s+\S+\s+[0-9a-f]{7,40}\s+/i, '')
    .replace(/^\S+\s+pushed\s+to\s+\S+\s+in\s+\S+\s*/i, '')
    .trim();
}

export const GithubActivityCard: React.FC<{ locale: Locale }> = ({ locale }) => {
  const [entries, setEntries] = React.useState<GithubActivityEntry[]>([]);
  const [statusData, setStatusData] = React.useState<GithubStatusPayload | null>(null);
  const [isReady, setIsReady] = React.useState(false);
  const [lastSyncedAt, setLastSyncedAt] = React.useState<string | null>(null);
  const [syncStatus, setSyncStatus] = React.useState<'ok' | 'stale'>('ok');

  React.useEffect(() => {
    let cancelled = false;

    async function loadGithubData() {
      const [activityResult, statusResult] = await Promise.allSettled([
        fetch(`${GITHUB_ACTIVITY_JSON_URL}?v=${encodeURIComponent(BUILD_VERSION)}`).then(async (res) => {
          if (!res.ok) throw new Error(`Failed to fetch GitHub activity JSON: ${res.status}`);
          return (await res.json()) as GithubActivityPayload;
        }),
        fetch(`${GITHUB_STATUS_JSON_URL}?v=${encodeURIComponent(BUILD_VERSION)}`).then(async (res) => {
          if (!res.ok) throw new Error(`Failed to fetch GitHub status JSON: ${res.status}`);
          return (await res.json()) as GithubStatusPayload;
        }),
      ]);

      if (cancelled) return;

      if (activityResult.status === 'fulfilled') {
        const payload = activityResult.value;
        const seen = new Set<string>();
        const nextEntries: GithubActivityEntry[] = [];
        if (Array.isArray(payload.entries)) {
          for (const rawEntry of payload.entries) {
            const entry = {
              title: normalizeText(rawEntry.title || ''),
              url: rawEntry.url || '',
              updated: rawEntry.updated || '',
              summary: rawEntry.summary ? cleanSummary(rawEntry.summary) : '',
            };
            if (!entry.title || !entry.url) continue;
            const repoKey = extractRepoKey(entry);
            if (seen.has(repoKey)) continue;
            seen.add(repoKey);
            nextEntries.push(entry);
            if (nextEntries.length >= 4) break;
          }
        }
        setEntries(nextEntries);
        setLastSyncedAt(payload.lastSyncedAt || null);
        setSyncStatus(payload.syncStatus === 'stale' ? 'stale' : 'ok');
      } else {
        console.error(activityResult.reason);
        setEntries([]);
        setLastSyncedAt(null);
        setSyncStatus('stale');
      }

      if (statusResult.status === 'fulfilled' && statusResult.value) {
        setStatusData(statusResult.value);
      }

      setIsReady(true);
    }

    void loadGithubData();

    return () => {
      cancelled = true;
    };
  }, []);

  const formatter = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'zh-TW', {
        month: 'short',
        day: 'numeric',
      }),
    [locale],
  );

  const numberLocale = locale === 'en' ? 'en-US' : 'zh-TW';
  const statsContainerRef = React.useRef<HTMLDivElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = React.useState(false);
  const [displayStats, setDisplayStats] = React.useState<{
    publicRepos: number;
    stars: number;
    third: number;
  }>({ publicRepos: 0, stars: 0, third: 0 });

  React.useEffect(() => {
    if (!statusData || hasEnteredViewport) return;
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      setHasEnteredViewport(true);
      return;
    }
    const targetEl = statsContainerRef.current;
    if (!targetEl) return;

    const observer = new IntersectionObserver(
      (observerEntries) => {
        if (observerEntries.some((entry) => entry.isIntersecting)) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [statusData, hasEnteredViewport]);

  React.useEffect(() => {
    if (!statusData || !hasEnteredViewport) return;
    const target = {
      publicRepos: statusData.publicRepos,
      stars: statusData.stars,
      third: statusData.contributions?.total ?? statusData.forks,
    };
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayStats(target);
      return;
    }
    const frameId = window.requestAnimationFrame(() => {
      setDisplayStats(target);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [statusData, hasEnteredViewport]);

  if (isReady && entries.length === 0 && !statusData) {
    return null;
  }

  const formatDate = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return formatter.format(date);
  };

  const formatSyncDate = (value: string | null) => {
    if (!value) return null;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return null;

    return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'zh-TW', {
      month: 'numeric',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const syncDateLabel = formatSyncDate(lastSyncedAt || statusData?.syncedAt || null);
  const topLanguages = statusData?.topLanguages?.slice(0, 4) ?? [];
  const totalTopLangPercent = topLanguages.reduce((sum, lang) => sum + lang.percent, 0) || 100;

  return (
    <CardWrapper className="min-h-[280px] justify-between border-border bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.06),transparent_35%),linear-gradient(160deg,rgba(255,252,247,0.96),rgba(248,244,238,0.9))] dark:bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_35%),linear-gradient(160deg,rgba(34,29,26,0.96),rgba(24,20,18,0.9))]">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-text-main text-bg-base shadow-sm">
            <Github size={22} />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-[0.24em] text-text-muted">
              {locale === 'en' ? 'Daily GitHub Sync' : '每日 GitHub 同步'}
            </div>
            <h3 className="mt-2 text-xl font-black leading-tight text-text-main md:text-2xl">
              {locale === 'en' ? 'GitHub Stats & Activity' : 'GitHub 數據與最新動態'}
            </h3>
            {syncDateLabel && (
              <div className={`mt-2 text-xs font-bold ${syncStatus === 'stale' ? 'text-warning' : 'text-text-muted'}`}>
                {syncStatus === 'stale'
                  ? locale === 'en'
                    ? `Last successful sync: ${syncDateLabel}`
                    : `上次成功同步：${syncDateLabel}`
                  : locale === 'en'
                    ? `Synced: ${syncDateLabel}`
                    : `最後同步：${syncDateLabel}`}
              </div>
            )}
          </div>
        </div>

        <a
          href={GITHUB_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-bg-surface/80 px-4 text-sm font-bold text-text-main transition-colors hover:border-border-hover hover:bg-bg-elevated"
        >
          GitHub
          <ArrowUpRight size={14} />
        </a>
      </div>

      {statusData && (
        <div ref={statsContainerRef} className="mt-5 rounded-2xl border border-border bg-bg-surface/75 p-4">
          <NumberFlowGroup>
            <div className="grid grid-cols-3 gap-2.5 text-center sm:gap-3">
              <div className="rounded-xl border border-border/70 bg-bg-elevated/70 px-2.5 py-2.5">
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-text-muted">
                  <FolderGit2 size={12} />
                  {locale === 'en' ? 'Repos' : '公開專案'}
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold tabular-nums text-text-main">
                  <NumberFlow
                    value={displayStats.publicRepos}
                    locales={numberLocale}
                    trend={1}
                    plugins={[continuous]}
                    spinTiming={STATS_SPIN_TIMING}
                    transformTiming={STATS_TRANSFORM_TIMING}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border/70 bg-bg-elevated/70 px-2.5 py-2.5">
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-text-muted">
                  <Star size={12} />
                  {locale === 'en' ? 'Stars' : '累計星數'}
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold tabular-nums text-text-main">
                  <NumberFlow
                    value={displayStats.stars}
                    locales={numberLocale}
                    trend={1}
                    plugins={[continuous]}
                    spinTiming={STATS_SPIN_TIMING}
                    transformTiming={STATS_TRANSFORM_TIMING}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border/70 bg-bg-elevated/70 px-2.5 py-2.5">
                <div className="flex items-center justify-center gap-1 text-[11px] font-bold text-text-muted">
                  <Sparkles size={12} />
                  {statusData.contributions
                    ? locale === 'en'
                      ? `${statusData.contributions.year} Contrib`
                      : `${statusData.contributions.year} 貢獻`
                    : locale === 'en'
                      ? 'Forks'
                      : 'Forks'}
                </div>
                <div className="mt-1 font-mono text-lg font-extrabold tabular-nums text-text-main">
                  <NumberFlow
                    value={displayStats.third}
                    locales={numberLocale}
                    trend={1}
                    plugins={[continuous]}
                    spinTiming={STATS_SPIN_TIMING}
                    transformTiming={STATS_TRANSFORM_TIMING}
                  />
                </div>
              </div>
            </div>
          </NumberFlowGroup>

          {topLanguages.length > 0 && (
            <div className="mt-3.5">
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-bg-elevated">
                {topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    title={`${lang.name} ${lang.percent}%`}
                    style={{
                      width: `${(lang.percent / totalTopLangPercent) * 100}%`,
                      backgroundColor: LANGUAGE_COLORS[lang.name] || '#ffb010',
                    }}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {topLanguages.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5 font-mono font-semibold">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[lang.name] || '#ffb010' }}
                      />
                      <span>{lang.name}</span>
                      <span className="tabular-nums opacity-75">{lang.percent}%</span>
                    </span>
                  ))}
                </div>
                <a
                  href={statusData.statusRepoUrl || 'https://github.com/tbdavid2019/github-status'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-text-muted underline-offset-2 hover:text-text-main hover:underline"
                >
                  github-status
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {!isReady && (
          <>
            <div className="h-24 animate-pulse rounded-2xl bg-bg-elevated" />
            <div className="h-24 animate-pulse rounded-2xl bg-bg-elevated" />
            <div className="h-24 animate-pulse rounded-2xl bg-bg-elevated" />
            <div className="h-24 animate-pulse rounded-2xl bg-bg-elevated" />
          </>
        )}

        {entries.map((entry) => (
          <a
            key={entry.url}
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col justify-between rounded-2xl border border-border bg-bg-surface/70 p-4 transition-colors hover:border-border-hover hover:bg-bg-elevated"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-text-muted">
                <GitCommitHorizontal size={13} />
                {formatDate(entry.updated)}
              </div>
              <ArrowUpRight size={14} className="text-text-muted" />
            </div>
            <div className="mt-2 line-clamp-2 text-base font-bold leading-6 text-text-main">
              {entry.title}
            </div>
            {entry.summary && (
              <div className="mt-2 line-clamp-2 text-sm leading-5 text-text-muted">
                {entry.summary}
              </div>
            )}
          </a>
        ))}
      </div>
    </CardWrapper>
  );
};
