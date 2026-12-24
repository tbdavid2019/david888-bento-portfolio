import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { BentoGrid } from './components/BentoGrid';
import { BottomConciergeDock, type BottomConciergeDockHandle } from './components/BottomConciergeDock';
import { SuiteSwitcherCapsule } from './components/SuiteSwitcherCapsule';
import { useConciergeSession } from './lib/useConciergeSession';
import { defaultCategoryId, getVisibleCategories } from './lib/siteCatalog';
import { registerPortfolioWebMcp } from './lib/webmcp';
import type { Locale } from './types';

const AdminConsole = lazy(() =>
  import('./components/AdminConsole').then((module) => ({ default: module.AdminConsole })),
);

const ContactDialog = lazy(() =>
  import('./components/ContactDialog').then((module) => ({ default: module.ContactDialog })),
);

export const VALID_CANONICAL_ROUTES = new Set([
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
  'social',
  'finance',
  'products',
  'agent-skills',
  'experiments',
  'metaphysics',
]);

const normalizeRouteAlias = (raw: string): string => {
  const cleaned = raw.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (cleaned === 'promises') return 'commitments';
  if (cleaned === 'advisory') return 'executive';
  if (cleaned === 'social') return 'media';
  if (cleaned === 'metaphysics' || cleaned === 'experiments' || cleaned === 'fun') return 'playground';
  return cleaned;
};

export const isContactRoute = (): boolean => {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('contact') === '1' || params.has('contact')) return true;
  const path = normalizeRouteAlias(window.location.pathname);
  if (path === 'contact' || path === 'contact/form' || path.startsWith('contact/')) return true;
  const hash = normalizeRouteAlias(window.location.hash.replace(/^#/, ''));
  if (hash === 'contact' || hash === 'contact/form' || hash.startsWith('contact/')) return true;
  return false;
};

export const getContactInitialTab = (): 'chat' | 'form' => {
  if (typeof window === 'undefined') return 'chat';
  const path = normalizeRouteAlias(window.location.pathname);
  if (path === 'contact/form' || path === 'form') return 'form';
  const params = new URLSearchParams(window.location.search);
  if (params.get('tab') === 'form' || params.get('mode') === 'form' || params.has('form')) return 'form';
  const hash = normalizeRouteAlias(window.location.hash.replace(/^#/, ''));
  if (hash === 'contact/form' || hash === 'form') return 'form';
  return 'chat';
};

const getInitialLocale = (): Locale => {
  const params = new URLSearchParams(window.location.search);
  return params.get('lang') === 'en' ? 'en' : 'zh';
};

const getInitialCategory = (): string => {
  const params = new URLSearchParams(window.location.search);
  const queryCategory = params.get('category');
  if (queryCategory) {
    const normalized = normalizeRouteAlias(queryCategory);
    if (normalized !== 'contact' && normalized !== 'contact/form' && !normalized.startsWith('contact/') && VALID_CANONICAL_ROUTES.has(normalized)) {
      return normalized;
    }
  }

  const pathSegment = normalizeRouteAlias(window.location.pathname);
  if (
    pathSegment &&
    pathSegment !== 'contact' &&
    pathSegment !== 'contact/form' &&
    !pathSegment.startsWith('contact/') &&
    VALID_CANONICAL_ROUTES.has(pathSegment)
  ) {
    return pathSegment;
  }

  const hashSegment = normalizeRouteAlias(window.location.hash.replace(/^#/, ''));
  if (
    hashSegment &&
    hashSegment !== 'contact' &&
    hashSegment !== 'contact/form' &&
    !hashSegment.startsWith('contact/') &&
    VALID_CANONICAL_ROUTES.has(hashSegment)
  ) {
    return hashSegment;
  }

  return 'executive';
};

const getInitialDarkMode = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.localStorage.getItem('david888-theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
  } catch {
    // Ignore storage access errors
  }
  return Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches);
};

export default function App() {
  const isAdmin = new URLSearchParams(window.location.search).get('admin') === '1';
  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center text-sm font-bold text-text-muted">
            載入管理後台…
          </div>
        }
      >
        <AdminConsole />
      </Suspense>
    );
  }

  return <PortfolioApp />;
}

function PortfolioApp() {
  const [darkMode, setDarkMode] = useState<boolean>(getInitialDarkMode);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activeCategoryId, setActiveCategoryId] = useState(getInitialCategory);
  const [contactOpen, setContactOpen] = useState(isContactRoute);
  const [contactInitialTab, setContactInitialTab] = useState<'chat' | 'form'>(getContactInitialTab);
  const [contactDefaultSubjectId, setContactDefaultSubjectId] = useState<string>('consulting');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const localeRef = useRef(locale);
  const activeCategoryIdRef = useRef(activeCategoryId);
  const dockRef = useRef<BottomConciergeDockHandle>(null);
  const lastFocusedBeforeModalRef = useRef<HTMLElement | null>(null);
  const visibleCategories = getVisibleCategories();
  const conciergeSession = useConciergeSession(locale);

  const openContactDialog = (defaultSubjectId = 'consulting', tab: 'chat' | 'form' = 'chat') => {
    if (typeof document !== 'undefined') {
      lastFocusedBeforeModalRef.current = document.activeElement as HTMLElement | null;
    }
    setContactDefaultSubjectId(defaultSubjectId);
    setContactInitialTab(tab);
    setContactOpen(true);
    const targetPath = tab === 'form' ? '/contact/form' : '/contact';
    const params = new URLSearchParams(window.location.search);
    params.delete('category');
    params.delete('contact');
    params.delete('tab');
    params.delete('mode');
    params.delete('form');
    const queryStr = params.toString();
    const targetUrl = queryStr ? `${targetPath}?${queryStr}` : targetPath;
    if (window.location.pathname !== targetPath || window.location.search !== (queryStr ? `?${queryStr}` : '')) {
      window.history.pushState(null, '', targetUrl);
    }
  };

  const closeContactDialog = () => {
    setContactOpen(false);
    const params = new URLSearchParams(window.location.search);
    params.delete('contact');
    params.delete('tab');
    params.delete('mode');
    params.delete('form');

    const fallbackPath =
      activeCategoryIdRef.current &&
      activeCategoryIdRef.current !== defaultCategoryId &&
      activeCategoryIdRef.current !== 'contact' &&
      activeCategoryIdRef.current !== 'contact/form' &&
      !activeCategoryIdRef.current.startsWith('contact/')
        ? `/${activeCategoryIdRef.current}`
        : '/';

    const queryStr = params.toString();
    const nextUrl = queryStr ? `${fallbackPath}?${queryStr}` : fallbackPath;
    window.history.replaceState(null, '', nextUrl);
    if (typeof window !== 'undefined' && lastFocusedBeforeModalRef.current) {
      const targetEl = lastFocusedBeforeModalRef.current;
      window.requestAnimationFrame(() => targetEl?.focus?.());
    }
  };

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  useEffect(() => {
    activeCategoryIdRef.current = activeCategoryId;
  }, [activeCategoryId]);

  useEffect(() => {
    const cleanup = registerPortfolioWebMcp({
      getLocale: () => localeRef.current,
      getActiveCategoryId: () => activeCategoryIdRef.current,
      setActiveCategoryId: (categoryId) => setCategoryAndSyncUrl(categoryId),
      openContactForm: () => openContactDialog('consulting'),
    });

    return cleanup;
  }, []);

  useEffect(() => {
    const allowedPages = new Set([
      'executive',
      'commitments',
      'systems',
      'media',
      'playground',
      'flagships',
      'finance',
      'agent-skills',
      'products',
    ]);
    if (
      !allowedPages.has(activeCategoryId) &&
      !visibleCategories.some((category) => category.id === activeCategoryId)
    ) {
      setActiveCategoryId('executive');
    }
  }, [activeCategoryId, visibleCategories]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveCategoryId(getInitialCategory());
      setLocale(getInitialLocale());
      setContactOpen(isContactRoute());
      setContactInitialTab(getContactInitialTab());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem('david888-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [darkMode]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-Hant-TW';
    if (contactOpen) {
      document.title =
        locale === 'en'
          ? 'Schedule Executive Briefing | David Chiang (David888)'
          : '預約經營層合作對焦 | David Chiang (David888)';
    } else if (activeCategoryId === 'systems' || activeCategoryId === 'finance' || activeCategoryId === 'agent-skills' || activeCategoryId === 'products' || activeCategoryId === 'flagships') {
      document.title =
        locale === 'en'
          ? 'Enterprise, Quant & AI Systems | David Chiang (David888)'
          : '技術與金融系統 | David Chiang (David888)';
    } else if (activeCategoryId === 'media' || activeCategoryId === 'social') {
      document.title =
        locale === 'en'
          ? 'Media, Blog & Podcast | David Chiang (David888)'
          : '媒體、Blog & Podcast | David Chiang (David888)';
    } else if (activeCategoryId === 'playground') {
      document.title =
        locale === 'en'
          ? 'Playground: Games, Lifestyle & Metaphysics | David Chiang (David888)'
          : '娛樂、生活與玄學實驗室 | David Chiang (David888)';
    } else {
      document.title =
        locale === 'en'
          ? 'David Chiang (David888) | CTO & Technical Strategy Partner'
          : 'David Chiang (David888) | CTO & 企業技術策略顧問';
    }
    const canonicalPath = contactOpen
      ? contactInitialTab === 'form'
        ? '/contact/form'
        : '/contact'
      : activeCategoryId === 'executive'
        ? '/'
        : `/${activeCategoryId}`;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', `https://david888.com${canonicalPath}`);
    }
  }, [locale, activeCategoryId, contactOpen, contactInitialTab]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const updateUrlState = (nextLocale = locale, nextCategory = activeCategoryId) => {
    const params = new URLSearchParams(window.location.search);
    if (nextLocale === 'en') {
      params.set('lang', 'en');
    } else {
      params.delete('lang');
    }
    params.delete('category');

    const canonicalPath =
      nextCategory === 'executive' ? '/' : `/${nextCategory}`;
    const queryStr = params.toString();
    const nextUrl = queryStr ? `${canonicalPath}?${queryStr}` : canonicalPath;
    window.history.pushState(null, '', nextUrl);

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', `https://david888.com${canonicalPath}`);
    }
  };

  const setCategoryAndSyncUrl = (nextCategory: string) => {
    const normalized = normalizeRouteAlias(nextCategory);
    setActiveCategoryId(normalized);
    updateUrlState(localeRef.current, normalized);
  };

  const changeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale);
    updateUrlState(nextLocale, activeCategoryId);
  };

  const changeCategory = (nextCategory: string) => {
    setCategoryAndSyncUrl(nextCategory);
  };

  const handleDockNavigateCategory = (nextCategory: string) => {
    setSearchQuery('');
    setIsSearchOpen(false);
    setCategoryAndSyncUrl(nextCategory);
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
      window.requestAnimationFrame(() => {
        if (nextCategory === 'commitments' || nextCategory === 'promises') {
          document.getElementById('commitments')?.scrollIntoView({ behavior, block: 'start' });
        } else {
          document.getElementById('section-nav-bar')?.scrollIntoView({ behavior, block: 'start' });
        }
      });
    }
  };

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;

      if (e.key === 'Escape') {
        if (contactOpen) {
          e.preventDefault();
          closeContactDialog();
          return;
        }
        if (isSearchOpen) {
          e.preventDefault();
          setSearchQuery('');
          setIsSearchOpen(false);
          return;
        }
        if (dockRef.current?.isExpanded()) {
          e.preventDefault();
          dockRef.current.collapseDrawer(true);
          return;
        }
      }

      if (contactOpen) return;
      const target = e.target as HTMLElement | null;
      const tagName = target?.tagName;
      if (tagName === 'INPUT' || tagName === 'TEXTAREA' || tagName === 'SELECT' || target?.isContentEditable) {
        return;
      }

      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        dockRef.current?.focusInput('/');
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dockRef.current?.expandDrawer();
        dockRef.current?.focusInput('');
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [contactOpen, isSearchOpen]);

  return (
    <div className="min-h-screen bg-bg-base text-text-main transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        locale={locale}
        onLocaleChange={changeLocale}
        onContact={() => openContactDialog('tech_chat')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isSearchOpen={isSearchOpen}
        onToggleSearch={() => {
          if (isSearchOpen) {
            setSearchQuery('');
            setIsSearchOpen(false);
          } else {
            setIsSearchOpen(true);
          }
        }}
        activeCategoryId={activeCategoryId}
        onNavigatePage={(pageId) => {
          setSearchQuery('');
          setIsSearchOpen(false);
          changeCategory(pageId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      <BentoGrid
        locale={locale}
        activeCategoryId={activeCategoryId}
        onCategoryChange={changeCategory}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim()) setIsSearchOpen(true);
        }}
        onClearSearch={() => setSearchQuery('')}
        onContact={() => openContactDialog('consulting')}
      />
      <SuiteSwitcherCapsule locale={locale} isHidden={contactOpen} />
      <BottomConciergeDock
        ref={dockRef}
        locale={locale}
        session={conciergeSession}
        onNavigateCategory={handleDockNavigateCategory}
        onOpenContact={(tab: 'chat' | 'form' = 'chat') => openContactDialog('consulting', tab)}
        isContactModalOpen={contactOpen}
      />
      {contactOpen && (
        <Suspense fallback={null}>
          <ContactDialog
            locale={locale}
            defaultSubjectId={contactDefaultSubjectId}
            initialTab={contactInitialTab}
            session={conciergeSession}
            onClose={closeContactDialog}
          />
        </Suspense>
      )}
    </div>
  );
}
