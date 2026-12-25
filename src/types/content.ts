export type CategorySlug =
  | 'make-money-online'
  | 'telegram-earning'
  | 'crypto-airdrops'
  | 'mobile-apps'
  | 'online-business'
  | 'tutorials';

export type StaticPagePath =
  | '/'
  | '/make-money-online'
  | '/telegram-earning'
  | '/crypto-airdrops'
  | '/mobile-apps'
  | '/online-business'
  | '/tutorials'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/disclaimer';

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  path: `/${CategorySlug}`;
  description: string;
  seoTitle: string;
  seoDescription: string;
  accent: 'green' | 'blue';
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletList?: string[];
  callout?: {
    title: string;
    body: string;
    variant: 'note' | 'caution';
  };
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export type ArticleMedia =
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'editorial-card';
      eyebrow: string;
      headline: string;
      motif: 'mobile-ng' | 'workflow' | 'security';
      alt: string;
      caption?: string;
    };

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  authorId: string;
  publishedAt: string; // ISO date string YYYY-MM-DD
  updatedAt: string; // ISO date string YYYY-MM-DD
  readTimeMinutes: number;
  featured: boolean;
  featuredRank?: number;
  status: 'published' | 'draft';
  media: ArticleMedia;
  seoTitle: string;
  seoDescription: string;
  tags: string[];
  keyTakeaways: string[];
  sections: ArticleSection[];
  faqs?: ArticleFaq[];
}

export type AdPlacement =
  | 'below-header'
  | 'in-article'
  | 'sidebar'
  | 'before-footer';

export interface MonetagConfig {
  enabled: boolean;
  autoTagSrc: string;
  verificationMeta: string;
  zones: Record<AdPlacement, string>;
}

export interface AdjacentArticles {
  previous: Article | undefined;
  next: Article | undefined;
}

/**
 * Admin-ready repository contract.
 * Replace StaticContentRepository with an API/CMS adapter (e.g., REST, Sanity,
 * Supabase, or Firebase) when adding a private editorial dashboard in the future.
 */
export interface ContentRepository {
  getCategories(): Category[];
  getCategoryBySlug(slug: CategorySlug): Category | undefined;
  getAuthors(): Author[];
  getAuthorById(id: string): Author | undefined;
  getPublishedArticles(): Article[];
  getFeaturedArticles(limit?: number): Article[];
  getLatestArticles(limit?: number): Article[];
  getArticlesByCategory(slug: CategorySlug): Article[];
  getArticleBySlug(slug: string): Article | undefined;
  getRelatedArticles(article: Article, limit?: number): Article[];
  getAdjacentArticles(article: Article): AdjacentArticles;
  searchArticles(query: string): Article[];
}

export interface NewsletterSubscriptionRecord {
  email: string;
  subscribedAt: string;
  sourcePath: string;
}

export interface ContactMessageDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}
