import React from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Gamepad2,
  Layers,
  Radio,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import {
  CATEGORY_SEQUENCE,
  CategorySequenceId,
  normalizeCategoryForSequence,
} from '../lib/useSwipeCategory';
import type { Locale } from '../types';

interface NextCategoryGuideProps {
  currentCategoryId: string;
  locale: Locale;
  onSelectCategory: (categoryId: string) => void;
  onContact?: () => void;
}

interface GuideMetadata {
  id: CategorySequenceId;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  actionText: string;
  actionTextEn: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const CATEGORY_GUIDES: Record<CategorySequenceId, GuideMetadata> = {
  executive: {
    id: 'executive',
    title: '首頁 · 企業合作與 CTO 實績',
    titleEn: 'Home · Executive Partnership & CTO Track Record',
    summary: '查看 5 個交付標準、策略合作模式、百人級跨國專案實績與主力系統。',
    summaryEn: 'Review the 5 standards of execution, partnership models, enterprise track record, and flagship systems.',
    actionText: '回到首頁',
    actionTextEn: 'Back to Home',
    icon: Briefcase,
  },
  systems: {
    id: 'systems',
    title: '技術與金融系統總覽',
    titleEn: 'Enterprise, Quant & AI Systems',
    summary: '完整收錄台美股量化平台、AI Agent Skills & MCP 工具與雲端生產力產品。',
    summaryEn: 'Explore quant finance platforms, AI Agent Skills & MCP tools, and cloud productivity apps.',
    actionText: '前往技術系統',
    actionTextEn: 'Explore Systems',
    icon: Layers,
  },
  media: {
    id: 'media',
    title: '媒體中心：Podcast、Blog 與社群頻道',
    titleEn: 'Media Hub: Podcast, Blog & Channels',
    summary: '自動同步 DAVID888 Daily 播客、技術部落格文章、YouTube 與 Threads 動態。',
    summaryEn: 'Auto-synced DAVID888 Daily podcast episodes, architecture blogs, YouTube, and Threads updates.',
    actionText: '前往媒體 & Podcast',
    actionTextEn: 'Explore Media & Podcast',
    icon: Radio,
  },
  playground: {
    id: 'playground',
    title: '娛樂、生活與玄學實驗室',
    titleEn: 'Playground: Games, Lifestyle & Metaphysics',
    summary: '3D 視覺與 WebXR 互動實驗、遊戲原型、台灣生活地圖工具與奇門曆法系統。',
    summaryEn: '3D & WebXR experiments, interactive games, lifestyle map utilities, and Qi/metaphysics systems.',
    actionText: '前往娛樂實驗室',
    actionTextEn: 'Explore Playground',
    icon: Gamepad2,
  },
};

export const NextCategoryGuide: React.FC<NextCategoryGuideProps> = ({
  currentCategoryId,
  locale,
  onSelectCategory,
  onContact,
}) => {
  const isEn = locale === 'en';
  const currentNormalized = normalizeCategoryForSequence(currentCategoryId);
  const currentIndex = CATEGORY_SEQUENCE.indexOf(currentNormalized);
  const isLastCategory = currentIndex === CATEGORY_SEQUENCE.length - 1;

  if (isLastCategory) {
    return (
      <aside
        aria-label={isEn ? 'All pages explored' : '全站頁面探索完畢'}
        className="dossier-card mt-8 flex flex-col justify-between gap-5 border-2 border-[#17324d] p-6 transition-all sm:p-7 md:flex-row md:items-center dark:border-[#ffb010]/60"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 size={26} />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <span>{isEn ? 'All 4 Sections Explored' : '已探索完 4 大獨立專區'}</span>
            </div>
            <h3 className="text-xl font-extrabold text-text-main sm:text-2xl">
              {isEn ? 'Ready to Scale Your Technology and Engineering Organization?' : '準備好把技術與團隊推向下一階段？'}
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-text-muted">
              {isEn
                ? 'For enterprise architecture transformation, production AI, technical due diligence, or CTO leadership—verified inquiries reach David directly.'
                : '無論是企業架構轉型、AI 商業落地、投資前技術盡調或核心技術領導合作，完成信箱驗證後訊息將直送 David 本人。'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {onContact && (
            <button
              type="button"
              onClick={onContact}
              className="btn-saffron inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold no-underline"
            >
              <span>{isEn ? 'Schedule Executive Briefing' : '預約經營層對焦'}</span>
              <ArrowRight size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={() => onSelectCategory('executive')}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#17324d] bg-bg-elevated px-4 py-2.5 text-sm font-bold text-text-main transition-colors hover:bg-[#fff0cc] dark:border-[#ffb010]/50 dark:hover:bg-[#17324d]"
          >
            <RotateCcw size={15} />
            <span>{isEn ? 'Back to Home' : '回到企業首頁'}</span>
          </button>
        </div>
      </aside>
    );
  }

  const nextCategoryKey = CATEGORY_SEQUENCE[currentIndex + 1];
  const nextGuide = CATEGORY_GUIDES[nextCategoryKey];
  const NextIcon = nextGuide.icon;

  return (
    <aside
      aria-label={isEn ? `Next section: ${nextGuide.titleEn}` : `下一章節：${nextGuide.title}`}
      className="dossier-card mt-8 overflow-hidden border-2 border-[#17324d] p-6 transition-all hover:border-[#ffb010] sm:p-7 dark:border-[#ffb010]/50 dark:hover:border-[#ffb010]"
    >
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ffb010]/20 text-[#2b251a] dark:bg-[#ffb010]/15 dark:text-[#ffb010]">
            <NextIcon size={24} />
          </div>
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#a9471d] dark:text-[#ffb010]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#ffb010] animate-pulse" />
              <span>{isEn ? 'Next Chapter · Continue Reading' : '下一章節 · 接續探索'}</span>
            </div>
            <h3 className="text-xl font-extrabold text-text-main sm:text-2xl">
              {isEn ? nextGuide.titleEn : nextGuide.title}
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-text-muted">
              {isEn ? nextGuide.summaryEn : nextGuide.summary}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => onSelectCategory(nextGuide.id)}
            className="btn-saffron inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold no-underline md:w-auto"
          >
            <span>{isEn ? nextGuide.actionTextEn : nextGuide.actionText}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Mobile Swipe Hint Micro-badge */}
      <div className="mt-4 flex items-center gap-2 border-t border-[#17324d]/15 pt-3.5 text-xs font-semibold text-text-muted dark:border-[#ffb010]/20 md:hidden">
        <Smartphone size={14} className="shrink-0 text-[#a9471d] dark:text-[#ffb010]" />
        <span>
          {isEn
            ? 'Tip: Swipe left anytime to advance to the next category'
            : '提示：在手機上亦可向左滑動隨時切換至下一分類'}
        </span>
      </div>
    </aside>
  );
};
