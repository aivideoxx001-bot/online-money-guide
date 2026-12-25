import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Coins,
  Globe,
  Search,
  Send,
  Smartphone,
  X,
} from 'lucide-react';
import {
  DEFAULT_SITE_URL,
  SITE_DEFAULT_DESCRIPTION,
  SITE_NAME,
} from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';
import { contentRepository } from '@/src/services/contentRepository';
import type { CategorySlug } from '@/src/types/content';
import { AdSlot } from '@/src/components/ads/AdSlot';
import { ArticleCard } from '@/src/components/ArticleCard';
import { NewsletterSection } from '@/src/components/NewsletterSection';

interface HomePageProps {
  initialQuery?: string;
  onNavigate: (path: string) => void;
}

const CATEGORY_ICONS: Record<CategorySlug, typeof Globe> = {
  'make-money-online': Globe,
  'telegram-earning': Send,
  'crypto-airdrops': Coins,
  'mobile-apps': Smartphone,
  'online-business': Briefcase,
  tutorials: BookOpen,
};

export function HomePage({ initialQuery = '', onNavigate }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedFilter, setSelectedFilter] = useState<'all' | CategorySlug>('all');

  const categories = contentRepository.getCategories();
  const featuredArticles = contentRepository.getFeaturedArticles(3);
  const allArticles = contentRepository.getLatestArticles();

  const leadArticle = featuredArticles[0];
  const secondaryFeatured = featuredArticles.slice(1, 3);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    return contentRepository.searchArticles(searchQuery);
  }, [searchQuery]);

  const filteredLatest = useMemo(() => {
    const base =
      selectedFilter === 'all'
        ? allArticles
        : allArticles.filter((article) => article.category === selectedFilter);
    return base.slice(0, 6);
  }, [allArticles, selectedFilter]);

  const structuredData = useMemo(() => {
    const origin = DEFAULT_SITE_URL.replace(/\/+$/, '');
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${origin}/`,
        inLanguage: 'en',
        description: SITE_DEFAULT_DESCRIPTION,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${origin}/`,
      },
    ];
  }, []);

  useSeo({
    title: 'Online Money Guide – Real Ways to Earn Money Online',
    description: SITE_DEFAULT_DESCRIPTION,
    path: '/',
    type: 'website',
    image: leadArticle?.media.type === 'image' ? leadArticle.media.src : undefined,
    imageAlt: leadArticle?.media.alt,
    jsonLd: structuredData,
  });

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = document.getElementById('search-results-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Editorial Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50/70 to-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-display text-[clamp(2.1rem,5vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-slate-900">
              Discover Real Ways to Make Money Online
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore online opportunities, earning apps, digital business ideas, and practical
              guides.
            </p>

            {/* Working Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Search articles"
              className="mx-auto mt-8 max-w-xl"
            >
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="home-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search freelancing, Telegram, apps, Nigeria, airdrops..."
                  aria-label="Search online earning guides"
                  className="min-h-[50px] w-full rounded-xl border border-slate-300 bg-white pl-12 pr-12 text-base text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span>Popular searches:</span>
                {['Freelancing', 'Telegram', 'Nigeria', 'Airdrops'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchQuery(term)}
                    className="font-medium text-blue-700 underline-offset-4 hover:underline"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Instant Search Results (shown only when searching) */}
      {searchResults !== null && (
        <section
          id="search-results-section"
          aria-live="polite"
          className="border-b border-slate-200 bg-white py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-2xl font-semibold text-slate-900">
                Search results for “{searchQuery.trim()}”
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-sm font-medium text-blue-700 hover:underline"
              >
                Clear search
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-600 tabular-nums">
              {searchResults.length} {searchResults.length === 1 ? 'guide' : 'guides'} found
            </p>

            {searchResults.length === 0 ? (
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
                <p className="text-base font-medium text-slate-900">
                  No articles matched your search.
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Try a shorter keyword like “Telegram”, “smartphone”, “freelancing”, or “crypto”.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onNavigate={onNavigate}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Optional non-intrusive ad placement (renders nothing until Monetag is enabled) */}
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <AdSlot placement="below-header" />
      </div>

      {/* Featured Articles — 3-tier editorial salience */}
      {leadArticle && (
        <section
          aria-labelledby="featured-heading"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <h2
              id="featured-heading"
              className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl"
            >
              Featured guides
            </h2>
            <a
              href="/make-money-online"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/make-money-online');
              }}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-emerald-700 hover:text-emerald-900"
            >
              <span>Browse all</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ArticleCard
                article={leadArticle}
                onNavigate={onNavigate}
                variant="lead"
              />
            </div>
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryFeatured.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onNavigate={onNavigate}
                  variant="standard"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular Categories */}
      <section
        aria-labelledby="categories-heading"
        className="border-y border-slate-200 bg-slate-50/60 py-12 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2
              id="categories-heading"
              className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl"
            >
              Popular categories
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Jump directly to the topic that matches your device, skill level, and goals.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = CATEGORY_ICONS[category.slug];
              const count = contentRepository.getArticlesByCategory(category.slug).length;
              return (
                <a
                  key={category.slug}
                  href={category.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(category.path);
                  }}
                  className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                        category.accent === 'blue'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {count} {count === 1 ? 'guide' : 'guides'}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-slate-900 group-hover:text-emerald-800">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles with interactive category filters */}
      <section
        aria-labelledby="latest-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="latest-heading"
              className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl"
            >
              Latest articles
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Original step-by-step explainers written without exaggerated income claims.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter latest articles by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`min-h-[36px] whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={selectedFilter === cat.slug}
                onClick={() => setSelectedFilter(cat.slug)}
                className={`min-h-[36px] whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                  selectedFilter === cat.slug
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLatest.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <div className="mt-10">
          <AdSlot placement="before-footer" />
        </div>
      </section>

      {/* Newsletter Section */}
      <NewsletterSection sourcePath="/" />
    </>
  );
}
