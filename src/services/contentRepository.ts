import { ARTICLES } from '@/src/data/articles';
import { AUTHORS, CATEGORIES } from '@/src/data/categories';
import type {
  Article,
  Author,
  Category,
  CategorySlug,
  ContentRepository,
} from '@/src/types/content';

/**
 * Default static repository backed by local TypeScript editorial modules.
 * Keeps the site fast, zero-cost, and 100% Vercel compatible while isolating
 * all data reads behind ContentRepository for future CMS/admin integration.
 */
class StaticContentRepository implements ContentRepository {
  getCategories(): Category[] {
    return CATEGORIES;
  }

  getCategoryBySlug(slug: CategorySlug): Category | undefined {
    return CATEGORIES.find((category) => category.slug === slug);
  }

  getAuthors(): Author[] {
    return AUTHORS;
  }

  getAuthorById(id: string): Author | undefined {
    return AUTHORS.find((author) => author.id === id);
  }

  getPublishedArticles(): Article[] {
    return ARTICLES.filter((article) => article.status === 'published').sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt)
    );
  }

  getFeaturedArticles(limit = 3): Article[] {
    return this.getPublishedArticles()
      .filter((article) => article.featured)
      .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99))
      .slice(0, limit);
  }

  getLatestArticles(limit?: number): Article[] {
    const articles = this.getPublishedArticles();
    return typeof limit === 'number' ? articles.slice(0, limit) : articles;
  }

  getArticlesByCategory(slug: CategorySlug): Article[] {
    return this.getPublishedArticles().filter((article) => article.category === slug);
  }

  getArticleBySlug(slug: string): Article | undefined {
    return this.getPublishedArticles().find((article) => article.slug === slug);
  }

  getRelatedArticles(article: Article, limit = 3): Article[] {
    const others = this.getPublishedArticles().filter((item) => item.id !== article.id);
    const sameCategory = others.filter((item) => item.category === article.category);
    const otherCategories = others.filter((item) => item.category !== article.category);
    return [...sameCategory, ...otherCategories].slice(0, limit);
  }

  getAdjacentArticles(article: Article): { previous: Article | undefined; next: Article | undefined } {
    // Sorted newest -> oldest: index + 1 is older (previous), index - 1 is newer (next)
    const ordered = this.getPublishedArticles();
    const index = ordered.findIndex((item) => item.id === article.id);
    if (index === -1) {
      return { previous: undefined, next: undefined };
    }
    return {
      previous: ordered[index + 1],
      next: ordered[index - 1],
    };
  }

  searchArticles(query: string): Article[] {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    const terms = normalized.split(/\s+/).filter(Boolean);

    return this.getPublishedArticles().filter((article) => {
      const category = this.getCategoryBySlug(article.category);
      const haystack = [
        article.title,
        article.excerpt,
        article.tags.join(' '),
        category?.name ?? '',
        article.sections.map((section) => `${section.heading} ${section.paragraphs.join(' ')}`).join(' '),
      ]
        .join(' ')
        .toLowerCase();

      return terms.every((term) => haystack.includes(term));
    });
  }
}

export const contentRepository: ContentRepository = new StaticContentRepository();
