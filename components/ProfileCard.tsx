import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import NumberFlow, { NumberFlowGroup, continuous } from '@number-flow/react';
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  ExternalLink,
  Gamepad2,
  Keyboard,
  MapPin,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import profileData from '../data/bento-profile.json';
import { profileContent } from '../data/profile-content';
import { ProfileIntroduction } from './ProfileIntroduction';
import type { Locale } from '../types';

const HERO_SPIN_TIMING: EffectTiming = {
  duration: 1100,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

const HERO_TRANSFORM_TIMING: EffectTiming = {
  duration: 900,
  easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
};

interface ProfileCardProps {
  locale?: Locale;
  activeCategoryId?: string;
  onContact?: () => void;
  onSelectRoute?: (routeId: string) => void;
  isSearching?: boolean;
  searchQuery?: string;
  searchMatchesCount?: number;
  onClearSearch?: () => void;
  onScrollToResults?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  locale = 'zh',
  activeCategoryId,
  onContact,
  onSelectRoute,
  isSearching,
  searchQuery,
  searchMatchesCount = 0,
  onClearSearch,
  onScrollToResults,
}) => {
  const [isQrGameOpen, setIsQrGameOpen] = useState(false);
  const [heroMetrics, setHeroMetrics] = useState<{ team: number; repos: number }>({
    team: 0,
    repos: 0,
  });
  const qrDialogRef = React.useRef<HTMLDivElement>(null);
  const qrLastFocusedRef = React.useRef<HTMLElement | null>(null);
  const isEn = locale === 'en';

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setHeroMetrics({ team: 100, repos: 180 });
      return;
    }
    const timer = window.setTimeout(() => {
      setHeroMetrics({ team: 100, repos: 180 });
    }, 220);
    return () => window.clearTimeout(timer);
  }, []);

  const metrics = [
    {
      prefix: '',
      numberValue: heroMetrics.team,
      suffix: isEn ? '+ Team' : '+ 人團隊',
      label: isEn
        ? 'Proven leading 100+ cross-regional engineering & vendor teams'
        : '曾帶領最高 100+ 人跨區工程與外部 Vendor 團隊',
    },
    {
      prefix: '',
      numberValue: heroMetrics.repos,
      suffix: '+ Repos',
      label: isEn ? 'Open-Source Track Record & Live AI / Data Systems' : 'GitHub 開源實績與多套線上 AI / 數據系統',
      href: 'https://github.com/tbdavid2019?tab=repositories',
    },
  ];
  const engagementPills = isEn
    ? [
        { icon: Briefcase, text: 'Technical Strategy Advisor / Fractional CTO' },
        { icon: Users, text: 'CTO / VP of Engineering Leadership' },
        { icon: ShieldCheck, text: 'Architecture Audit & Technical Due Diligence' },
      ]
    : [
        { icon: Briefcase, text: '企業技術策略顧問 / Fractional CTO' },
        { icon: Users, text: '技術長 / 研發副總（CTO / VP of Eng）' },
        { icon: ShieldCheck, text: '企業架構體檢與投資前技術盡調（Tech DD）' },
      ];

  const content = profileContent[locale];
  const contactLine =
    locale === 'en' ? profileData.contactLineEn || profileData.contactLine : profileData.contactLine;

  useEffect(() => {
    if (!isQrGameOpen) return;
    qrLastFocusedRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialogEl = qrDialogRef.current;
    if (dialogEl) {
      const firstFocusable = dialogEl.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])',
      );
      (firstFocusable || dialogEl).focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsQrGameOpen(false);
        return;
      }
      if (event.key === 'Tab' && dialogEl) {
        const focusables = (Array.from(
          dialogEl.querySelectorAll(
            'button, [href], input, select, textarea, iframe, [tabindex]:not([tabindex="-1"])',
          ),
        ) as HTMLElement[]).filter((el) => !el.hasAttribute('disabled'));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      const restoreTarget = qrLastFocusedRef.current;
      window.requestAnimationFrame(() => restoreTarget?.focus?.());
    };
  }, [isQrGameOpen]);

  return (
    <div className="dossier-card p-5 sm:p-7 md:p-8">
      <div className="flex flex-col gap-6">
        {/* Top Header: Identity & Action Buttons */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
            <img
              src={profileData.avatar || '/bento/me.jpg'}
              alt={profileData.name}
              width={80}
              height={80}
              decoding="async"
              fetchPriority="high"
              className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[#17324d] object-cover shadow-sm sm:h-20 sm:w-20 dark:border-[#ffb010]"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="whitespace-nowrap font-mono text-base font-extrabold text-[#a9471d] sm:text-lg dark:text-[#ffb010]">
                  {profileData.name} (David888)
                </span>
                <span className="whitespace-nowrap rounded-md border border-[#17324d] bg-[#17324d] px-2.5 py-0.5 text-xs font-extrabold text-[#fff9e8] dark:border-[#ffb010] dark:bg-[#ffb010] dark:text-[#2b251a]">
                  {isEn ? 'CTO & TECHNICAL ADVISOR' : 'CTO & 技術顧問'}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-bold text-text-muted sm:text-sm">
                {isEn ? (
                  <>
                    <span className="whitespace-nowrap">System Architecture</span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">Integration</span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">AI &amp; New Tech</span>
                  </>
                ) : (
                  <>
                    <span className="whitespace-nowrap">系統架構</span>
                    <span aria-hidden="true">｜</span>
                    <span className="whitespace-nowrap">跨系統整合</span>
                    <span aria-hidden="true">｜</span>
                    <span className="whitespace-nowrap">AI 與新興技術</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex w-full shrink-0 flex-wrap items-center gap-2 sm:w-auto lg:flex-nowrap">
            {onContact && (
              <button
                type="button"
                onClick={onContact}
                className="btn-saffron inline-flex h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap px-4 text-sm font-extrabold sm:w-auto"
              >
                <span>{isEn ? 'Schedule Executive Briefing' : '預約經營層合作對焦'}</span>
                <ArrowRight size={15} className="shrink-0" />
              </button>
            )}
            <a
              href="https://www.linkedin.com/in/david11111/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[42px] flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border-2 border-[#17324d] bg-bg-elevated px-3.5 text-sm font-extrabold text-text-main no-underline transition-colors hover:bg-[#fff0cc] sm:flex-initial dark:border-[#ffb010]/70 dark:hover:bg-[#17324d]"
            >
              <ExternalLink size={14} className="shrink-0" />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={() => setIsQrGameOpen(true)}
              className="inline-flex h-[42px] flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border-2 border-[#17324d]/40 bg-bg-elevated px-3 text-sm font-extrabold text-text-main transition-colors hover:border-[#17324d] hover:bg-[#fff0cc] sm:flex-initial dark:border-[#ffb010]/40 dark:hover:border-[#ffb010] dark:hover:bg-[#17324d]"
              aria-label={isEn ? 'Open David888 website QR' : '開啟 David888 網站 QR'}
              aria-haspopup="dialog"
            >
              <Gamepad2 size={15} className="shrink-0 text-[#a9471d] dark:text-[#ffb010]" />
              <span>{isEn ? 'Website QR' : '網站 QR'}</span>
            </button>
          </div>
        </div>

        {/* Full-Width Hero H1 Headline with Natural Breathing Room */}
        <h1 className="text-2xl sm:text-3xl md:text-[2.15rem] lg:text-[2.35rem] font-extrabold leading-[1.28] tracking-tight text-text-main text-balance">
          {content.headline}
        </h1>

        {/* 3 Target Engagement Mandates */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
          {engagementPills.map((pill, idx) => {
            const Icon = pill.icon;
            return (
              <div
                key={idx}
                onClick={() => onSelectRoute?.('executive')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectRoute?.('executive');
                  }
                }}
                className="flex min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-bg-elevated px-3.5 py-3 text-xs font-extrabold text-text-main transition-colors hover:border-[#17324d] hover:bg-[#fff0cc] sm:text-sm dark:hover:border-[#ffb010] dark:hover:bg-[#17324d]"
              >
                <Icon size={17} className="shrink-0 text-[#17324d] dark:text-[#ffb010]" />
                <span className="min-w-0 break-words">{pill.text}</span>
              </div>
            );
          })}
        </div>

        {/* Key Hard Metrics Bar */}
        <NumberFlowGroup>
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-bg-elevated p-4 sm:grid-cols-2">
            {metrics.map((metric) => {
              const content = (
                <div key={metric.label} className="min-w-0 border-l-2 border-[#ffb010] pl-3">
                  <div className="flex items-center gap-1.5 font-mono text-xl font-extrabold tabular-nums text-text-main sm:text-2xl">
                    <span className="inline-flex items-baseline whitespace-nowrap">
                      {metric.prefix}
                      <NumberFlow
                        value={metric.numberValue}
                        suffix={metric.suffix}
                        trend={1}
                        plugins={[continuous]}
                        spinTiming={HERO_SPIN_TIMING}
                        transformTiming={HERO_TRANSFORM_TIMING}
                      />
                    </span>
                    {metric.href && (
                      <ExternalLink size={14} className="text-[#a9471d] dark:text-[#ffb010]" />
                    )}
                  </div>
                  <div className="mt-0.5 break-words text-xs font-bold text-text-muted">{metric.label}</div>
                </div>
              );

              return metric.href ? (
                <a
                  key={metric.label}
                  href={metric.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block no-underline transition-opacity hover:opacity-85"
                  title={metric.label}
                >
                  {content}
                </a>
              ) : (
                content
              );
            })}
          </div>
        </NumberFlowGroup>

        {isSearching ? (
          <div className="rounded-xl border-2 border-[#17324d] bg-[#fff9e8] p-4 text-sm text-[#2b251a] shadow-xs dark:border-[#ffb010] dark:bg-[#152332] dark:text-[#fff9e8]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <NumberFlowGroup>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg bg-[#17324d] px-1.5 font-mono text-sm font-extrabold tabular-nums text-[#fff9e8] dark:bg-[#ffb010] dark:text-[#2b251a]">
                    <NumberFlow value={searchMatchesCount} />
                  </span>
                  <div>
                    <div className="font-extrabold text-base">
                      {isEn ? (
                        <>
                          Found <NumberFlow value={searchMatchesCount} className="tabular-nums" /> works matching &quot;{searchQuery}&quot;
                        </>
                      ) : (
                        <>
                          搜尋「{searchQuery}」：找到 <NumberFlow value={searchMatchesCount} className="tabular-nums" /> 個相關作品
                        </>
                      )}
                    </div>
                    <div className="text-xs text-text-muted">
                      {isEn
                        ? 'Executive bio temporarily collapsed to highlight search results.'
                        : '已為您自動聚焦搜尋結果（詳細個人自傳暫時收起）。'}
                    </div>
                  </div>
                </div>
              </NumberFlowGroup>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onScrollToResults}
                  className="btn-saffron inline-flex h-9 items-center gap-1.5 px-3.5 text-xs font-bold"
                >
                  <span>{isEn ? 'Jump to Results' : '查看搜尋結果'}</span>
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="inline-flex h-9 items-center justify-center rounded-lg border border-border bg-bg-surface px-3 text-xs font-bold text-text-muted transition-colors hover:text-text-main"
                >
                  {isEn ? 'Clear' : '清除搜尋'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <ProfileIntroduction locale={locale} activeCategoryId={activeCategoryId} />
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs font-bold text-text-muted sm:text-sm">
          <div className="flex items-center gap-2">
            <MapPin size={15} className="shrink-0 text-[#a9471d] dark:text-[#ffb010]" aria-hidden="true" />
            <span>{contactLine}</span>
          </div>
          <div className="min-w-0 max-w-full break-words font-mono text-xs text-text-muted">
            {isEn
              ? 'Routes: /social · /executive · /finance · /agent-skills · /products'
              : '路由直達：/social · /executive · /finance · /agent-skills · /products'}
          </div>
        </div>
      </div>

      {isQrGameOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qacman-title"
            onMouseDown={(event) => event.target === event.currentTarget && setIsQrGameOpen(false)}
          >
            <div
              ref={qrDialogRef}
              tabIndex={-1}
              className="relative w-full max-w-lg rounded-2xl border-2 border-[#17324d] bg-bg-surface p-4 shadow-2xl outline-none sm:p-5"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2b251a] bg-[#ffb010] text-[#2b251a]">
                    <Gamepad2 size={19} />
                  </span>
                  <div className="min-w-0">
                    <h2 id="qacman-title" className="truncate text-base font-extrabold text-text-main">
                      {isEn ? 'David888 Website QR' : 'David888 網站 QR'}
                    </h2>
                    <p className="text-xs text-text-muted">
                      {isEn
                        ? 'Scan to open david888.com · WASD to play'
                        : '掃描 QR Code 開啟 david888.com · WASD 可遊玩'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsQrGameOpen(false)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-text-muted transition-colors hover:text-text-main"
                  aria-label={isEn ? 'Close game' : '關閉遊戲'}
                >
                  <X size={17} />
                </button>
              </div>

              <div className="aspect-square w-full overflow-hidden rounded-xl border border-border bg-black">
                <iframe
                  src="https://qacman.com/?embed=1&autoplay=1&mute=1&gh=4&q=david888.com"
                  title="David888 website QR code game"
                  className="h-full w-full border-0"
                  allow="autoplay"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone size={14} />
                  {isEn ? 'Scan with your phone' : '手機鏡頭掃碼直達'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Keyboard size={14} />
                  WASD / {isEn ? 'arrow keys' : '方向鍵'}
                </span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
};
