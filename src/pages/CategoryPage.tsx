import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { DEFAULT_SITE_URL, SITE_NAME } from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';
import { contentRepository } from '@/src/services/contentRepository';
import type { CategorySlug } from '@/src/types/content';
import { AdSlot } from '@/src/components/ads/AdSlot';
import { ArticleCard } from '@/src/components/ArticleCard';
import { NewsletterSection } from '@/src/components/NewsletterSection';

interface CategoryPageProps {
  categorySlug: CategorySlug;
  onNavigate: (path: string) => void;
}

export function CategoryPage({ categorySlug, onNavigate }: CategoryPageProps) {
  const category = contentRepository.getCategoryBySlug(categorySlug);
  const allCategories = contentRepository.getCategories();
  const articles = contentRepository.getArticlesByCategory(categorySlug);
  const otherArticles = contentRepository
    .getLatestArticles()
    .filter((article) => article.category !== categorySlug)
    .slice(0, 3);

  const origin = DEFAULT_SITE_URL.replace(/\/+$/, '');

  const structuredData = useMemo(() => {
    if (!category) return undefined;
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: category.name,
        description: category.seoDescription,
        url: `${origin}${category.path}`,
        inLanguage: 'en',
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${origin}/`,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: category.name,
            item: `${origin}${category.path}`,
          },
        ],
      },
    ];
  }, [category, origin]);

  useSeo({
    title: category?.seoTitle ?? `Category | ${SITE_NAME}`,
    description: category?.seoDescription ?? '',
    path: category?.path ?? '/',
    type: 'website',
    jsonLd: structuredData,
  });

  if (!category) {
    return null;
  }

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-slate-600">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-emerald-800 hover:underline"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="font-medium text-slate-900">{category.name}</span>
          </nav>

          <h1 className="font-display text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {category.description}
          </p>
          <p className="mt-4 text-xs font-medium text-slate-500 tabular-nums">
            {articles.length} published {articles.length === 1 ? 'article' : 'articles'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Main article list */}
          <div className="lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {articles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onNavigate={onNavigate}
                />
              ))}
            </div>

            <div className="mt-10">
              <AdSlot placement="in-article" />
            </div>

            {/* Further reading from other categories */}
            <section aria-labelledby="more-topics-heading" className="mt-12 border-t border-slate-200 pt-10">
              <h2
                id="more-topics-heading"
                className="font-display text-2xl font-semibold text-slate-900"
              >
                Also explore
              </h2>
              <div className="mt-6">
                {otherArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    onNavigate={onNavigate}
                    variant="compact"
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Right sidebar */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                All categories
              </h2>
              <ul className="mt-4 divide-y divide-slate-100">
                {allCategories.map((item) => {
                  const isCurrent = item.slug === categorySlug;
                  const count = contentRepository.getArticlesByCategory(item.slug).length;
                  return (
                    <li key={item.slug}>
                      <a
                        href={item.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.path);
                        }}
                        className={`flex min-h-[44px] items-center justify-between text-sm transition-colors ${
                          isCurrent
                            ? 'font-semibold text-emerald-700'
                            : 'text-slate-700 hover:text-blue-700'
                        }`}
                      >
                        <span>{item.name}</span>
                        <span className="text-xs text-slate-500 tabular-nums">{count}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Before you start
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Never pay an upfront fee to unlock work, verify regional eligibility directly on
                official sites, and treat online earning guides strictly as educational resources.
              </p>
              <a
                href="/article/spotting-online-earning-scams-before-you-start"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/article/spotting-online-earning-scams-before-you-start');
                }}
                className="mt-4 inline-flex min-h-[36px] items-center text-sm font-semibold text-blue-700 hover:underline"
              >
                Read our safety checklist
              </a>
            </div>

            <AdSlot placement="sidebar" />
          </aside>
        </div>
      </div>

      <NewsletterSection sourcePath={category.path} />
    </>
  );
}
