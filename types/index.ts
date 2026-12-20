export type Locale = 'zh' | 'en';

export interface CapabilityArea {
    id: string;
    title: string;
    titleEn: string;
    description: string;
    descriptionEn: string;
    keywords: string[];
}

export type CardType = 'link' | 'github' | 'twitter' | 'project' | 'experience' | 'techstack' | 'design-system';

export type BentoLinkIcon =
    | 'tarot'
    | 'bazi'
    | 'fengshui'
    | 'yinyuan'
    | 'network'
    | 'candlestick'
    | 'newspaper'
    | 'trending-up'
    | 'line-chart'
    | 'bar-chart'
    | 'bot'
    | 'book-open'
    | 'mic'
    | 'audio-lines'
    | 'sparkles'
    | 'linkedin'
    | 'file-search'
    | 'youtube'
    | 'file-text'
    | 'eye'
    | 'camera'
    | 'graduation-cap'
    | 'message-square'
    | 'type'
    | 'languages'
    | 'message-circle'
    | 'activity'
    | 'at-sign'
    | 'smile'
    | 'store'
    | 'box'
    | 'search'
    | 'file-code'
    | 'wrench'
    | 'library'
    | 'compass'
    | 'scroll-text'
    | 'house'
    | 'heart-handshake'
    | 'map-pin'
    | 'heart'
    | 'link'
    | 'navigation'
    | 'dice-5'
    | 'users'
    | 'help-circle'
    | 'cpu'
    | 'radar'
    | 'share-2'
    | 'file-edit'
    | 'package'
    | 'book'
    | 'layers'
    | 'workflow'
    | 'music'
    | 'shopping-bag'
    | 'copy'
    | 'shopping-cart'
    | 'tree-pine'
    | 'crosshair'
    | 'sparkle'
    | 'podcast'
    | 'gamepad-2'
    | 'shield-check'
    | 'terminal'
    | 'globe'
    | 'image'
    | 'sticky-note'
    | 'layout-dashboard'
    | 'tablet'
    | (string & {});
export type BentoLinkRuntimeStatus = 'paused' | 'sleeping';

export interface BaseCard {
    type: CardType;
    colSpan?: 1 | 2;
    featured?: boolean;
    flagship?: boolean;
    hidden?: boolean;
    tag?: string;
    section?: string;
    sectionEn?: string;
    highlights?: string[];
    highlightsEn?: string[];
    techStack?: string[];
}

export interface LinkCardData extends BaseCard {
    type: 'link';
    title: string;
    titleEn?: string;
    description?: string;
    descriptionEn?: string;
    url: string;
    image?: string | null;
    imageSource?: string | null;
    icon?: BentoLinkIcon;
    runtimeStatus?: BentoLinkRuntimeStatus;
    repoUrl?: string;
    cloneCommand?: string;
    installCommand?: string;
    docUrl?: string;
    docLabel?: string;
    docLabelZh?: string;
    docLabelEn?: string;
    mcpConfig?: {
        serverName?: string;
        type?: string;
        url: string;
        configJson?: string;
        description?: string;
        descriptionEn?: string;
    };
}

export interface GithubCardData extends BaseCard {
    type: 'github';
    title?: string;
    username: string; // e.g., "tbdavid2019"
    repoCount?: number;
    url: string; // e.g., "https://github.com/tbdavid2019"
}

export interface TwitterCardData extends BaseCard {
    type: 'twitter';
    title?: string;
    username: string; // e.g., "@david_dev"
    url: string;
}

export interface ExperienceCardData extends BaseCard {
    type: 'experience';
    yearRange: string; // e.g., "3+ Years"
    description: string;
    history: Array<{
        name: string;
        hasSeparator?: boolean;
    }>;
}

export interface ProjectCardData extends BaseCard {
    type: 'project';
    label?: string; // e.g., "Featured Project"
    title: string;
    description: string;
    linkText?: string;
    url?: string;
    previewImage?: string;
}

export interface TechStackCardData extends BaseCard {
    type: 'techstack';
    title?: string;
    subtitle?: string;
    // Tech stack tools could be complex, for now assume they are static/hardcoded logic or could be extended later
    // We can add a list of tools if needed, but for now the design might be fixed.
    // Let's add basic configuration if we want customization, but the user plan mentioned passing "tools list".
    // Re-reading plan: "Accept tools list".
}

export interface DesignSystemCardData extends BaseCard {
    type: 'design-system';
    title: string;
    subtitle: string;
    url?: string;
}

export type BentoItem =
    | LinkCardData
    | GithubCardData
    | TwitterCardData
    | ExperienceCardData
    | ProjectCardData
    | TechStackCardData
    | DesignSystemCardData;
