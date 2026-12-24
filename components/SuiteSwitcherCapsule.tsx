import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, LayoutGrid, X } from 'lucide-react';
import { SUITE_SWITCHER_APPS } from '../lib/suite-apps';
import type { Locale } from '../types';

interface SuiteSwitcherCapsuleProps {
  locale: Locale;
  isHidden?: boolean;
}

export const SuiteSwitcherCapsule: React.FC<SuiteSwitcherCapsuleProps> = ({
  locale,
  isHidden = false,
}) => {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const isZh = locale === 'zh';

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (isHidden) {
    return null;
  }

  const suiteApps = SUITE_SWITCHER_APPS.filter((app) => app.group === 'suite');
  const serviceApps = SUITE_SWITCHER_APPS.filter((app) => app.group === 'services');

  return (
    <div
      ref={rootRef}
      id="suite-switcher-root"
      className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] left-4 z-40 sm:bottom-[calc(6.5rem+env(safe-area-inset-bottom))] sm:left-6"
    >
      {open && (
        <div
          id="suite-switcher-menu"
          role="menu"
          aria-label={isZh ? '888 套件與線上服務快捷選單' : '888 Suite & Live Services Menu'}
          className="absolute bottom-full left-0 mb-2.5 w-[280px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border-2 border-[#17324d] bg-[#fffefa]/98 text-[#2b251a] shadow-[0_16px_38px_rgba(23,50,77,0.26)] backdrop-blur-md sm:w-[304px] dark:border-[#ffb010] dark:bg-[#152332]/98 dark:text-[#fff9e8]"
        >
          <div className="flex items-center justify-between border-b border-[#d6bc7c]/60 bg-[#fff9e8] px-3.5 py-2.5 dark:border-[#2a4563] dark:bg-[#17324d]">
            <div className="flex items-center gap-2">
              <LayoutGrid size={14} className="text-[#a9471d] dark:text-[#ffb010]" aria-hidden="true" />
              <span className="font-mono text-xs font-extrabold tracking-wide text-[#17324d] dark:text-[#fff9e8]">
                {isZh ? '888 套件快捷切換' : '888 Suite Launcher'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isZh ? '關閉快捷選單' : 'Close launcher menu'}
              className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#594e36] transition-colors hover:bg-[#17324d]/10 hover:text-[#17324d] dark:text-[#d8cfbc] dark:hover:bg-[#ffb010]/20 dark:hover:text-[#ffb010]"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="max-h-[min(60dvh,420px)] overflow-y-auto p-2">
            <div className="px-2 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#a9471d] dark:text-[#ffb010]">
              {isZh ? '888 生產力套件' : '888 Productivity Suite'}
            </div>
            <div className="space-y-0.5">
              {suiteApps.map((app) => (
                <a
                  key={app.id}
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 no-underline transition-colors hover:bg-[#fff0cc] dark:hover:bg-[#17324d]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#17324d]/25 bg-[#17324d] font-mono text-[11px] font-extrabold text-[#fff9e8] dark:border-[#ffb010]/40 dark:bg-[#ffb010] dark:text-[#2b251a]">
                    {app.badge}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-extrabold text-[#17324d] dark:text-[#fff9e8]">
                      {app.name}
                    </span>
                    <span className="block truncate text-[11px] text-[#594e36] dark:text-[#d8cfbc]">
                      {isZh ? app.descZh : app.descEn}
                    </span>
                  </span>
                  <ExternalLink
                    size={12}
                    className="shrink-0 text-[#594e36] opacity-60 transition-opacity group-hover:opacity-100 dark:text-[#d8cfbc]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="mt-2 border-t border-[#d6bc7c]/50 px-2 pt-2 pb-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#a9471d] dark:border-[#2a4563] dark:text-[#ffb010]">
              {isZh ? '其他線上服務' : 'Live Services & Tools'}
            </div>
            <div className="space-y-0.5">
              {serviceApps.map((app) => (
                <a
                  key={app.id}
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 no-underline transition-colors hover:bg-[#fff0cc] dark:hover:bg-[#17324d]"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#d6bc7c] bg-[#fff9e8] font-mono text-[10px] font-extrabold text-[#17324d] dark:border-[#2a4563] dark:bg-[#0f2337] dark:text-[#ffb010]">
                    {app.badge}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-extrabold text-[#17324d] dark:text-[#fff9e8]">
                      {app.name}
                    </span>
                    <span className="block truncate text-[11px] text-[#594e36] dark:text-[#d8cfbc]">
                      {isZh ? app.descZh : app.descEn}
                    </span>
                  </span>
                  <ExternalLink
                    size={12}
                    className="shrink-0 text-[#594e36] opacity-60 transition-opacity group-hover:opacity-100 dark:text-[#d8cfbc]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <button
        id="suite-switcher-trigger"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? 'suite-switcher-menu' : undefined}
        title={isZh ? '切換 888 生產力套件與服務' : 'Switch 888 Suite & Live Services'}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border-2 border-[#17324d] bg-[#fff9e8]/95 px-3.5 font-mono text-xs font-extrabold tracking-wide text-[#17324d] shadow-[0_6px_18px_rgba(23,50,77,0.18)] backdrop-blur-md transition-transform hover:-translate-y-0.5 hover:bg-[#fff0cc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17324d] dark:border-[#ffb010] dark:bg-[#152332]/95 dark:text-[#fff9e8] dark:hover:bg-[#17324d] dark:focus-visible:outline-[#ffb010]"
      >
        <span aria-hidden="true">⊞</span>
        <span>888</span>
      </button>
    </div>
  );
};
