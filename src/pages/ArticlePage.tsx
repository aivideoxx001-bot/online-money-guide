import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, List } from 'lucide-react';
import { DEFAULT_SITE_URL, formatEditorialDate, SITE_NAME } from '@/src/config/site';
import { useSeo } from '@/src/hooks/useSeo';
import { contentRepository } from '@/src/services/contentRepository';
import { AdSlot } from '@/src/components/ads/AdSlot';
import { ArticleCard } from '@/src/components/ArticleCard';
import { ArticleVisual } from '@/src/components/ArticleVisual';
import { AuthorBioCard } from '@/src/components/AuthorBioCard';
import { NewsletterSection } from '@/src/components/NewsletterSection';
import { ShareBar } from '@/src/components/ShareBar';

interface ArticlePageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ slug, onNavigate }: ArticlePageProps) {
  const article = contentRepository.getArticleBySlug(slug);
  const category = article ? contentRepository.getCategoryBySlug(article.category) : undefined;
  const author = article ? contentRepository.getAuthorById(article.authorId) : undefined;
  const related = article ? contentRepository.getRelatedArticles(article, 3) : [];
  const adjacent = article
    ? contentRepository.getAdjacentArticles(article)
    : { previous: undefined, next: undefined };

  const articleBodyRef = useRef<HTMLDivElement>(null);
  const [readProgress, setReadProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const showToc = Boolean(article && article.sections.length >= 3);

  // Compute reading progress relative to the article body for an accurate estimate
  useEffect(() => {
    setMobileTocOpen(false);
    setActiveSectionId(article?.sections[0]?.id ?? '');

    const handleScroll = () => {
      const target = articleBodyRef.current;
      if (!target) {
        setReadProgress(0);
        return;
      }
      const rect = target.getBoundingClientRect();
      const startOffset = window.scrollY + rect.top - 100;
      const totalDistance = Math.max(1, target.offsetHeight - window.innerHeight * 0.45);
      const raw = ((window.scrollY - startOffset) / totalDistance) * 100;
      setReadProgress(Math.min(100, Math.max(0, Math.round(raw))));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [slug, article?.sections]);

  // Track active section heading while reading
  useEffect(() => {
    if (!article || article.sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 }
    );

    article.sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [slug, article]);

  const origin = DEFAULT_SITE_URL.replace(/\/+$/, '');
  const articleUrl = article ? `${origin}/article/${article.slug}` : origin;

  const minutesRemaining = article
    ? Math.max(0, Math.ceil(((100 - readProgress) / 100) * article.readTimeMinutes))
    : 0;

  const wordCount = useMemo(() => {
    if (!article) return 0;
    const text = [
      article.title,
      article.excerpt,
      ...article.keyTakeaways,
      ...article.sections.flatMap((s) => [
        s.heading,
        ...s.paragraphs,
        ...(s.bulletList ?? []),
        s.callout ? `${s.callout.title} ${s.callout.body}` : '',
      ]),
      ...(article.faqs?.flatMap((f) => [f.question, f.answer]) ?? []),
    ]
      .join(' ')
      .trim();
    return text ? text.split(/\s+/).length : 0;
  }, [article]);

  const structuredData = useMemo(() => {
    if (!article) return undefined;
    const schemas: Array<Record<string, unknown>> = [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        inLanguage: 'en',
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: articleUrl,
        ...(category ? { articleSection: category.name } : {}),
        ...(article.tags.length > 0 ? { keywords: article.tags.join(', ') } : {}),
        ...(wordCount > 0 ? { wordCount } : {}),
        author: {
          '@type': 'Person',
          name: author?.name ?? 'Editorial Research Desk',
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${origin}/`,
        },
        ...(article.media.type === 'image'
          ? { image: `${origin}${article.media.src}` }
          : {}),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          ...(category
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: category.name,
                  item: `${origin}${category.path}`,
                },
              ]
            : []),
          {
            '@type': 'ListItem',
            position: category ? 3 : 2,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ];

    if (article.faqs && article.faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    return schemas;
  }, [article, articleUrl, author, category, origin, wordCount]);

  useSeo({
    title: article?.seoTitle ?? `Article | ${SITE_NAME}`,
    description: article?.seoDescription ?? '',
    path: article ? `/article/${article.slug}` : '/',
    type: 'article',
    image: article?.media.type === 'image' ? article.media.src : undefined,
    imageAlt: article?.media.alt,
    publishedTime: article?.publishedAt,
    modifiedTime: article?.updatedAt,
    articleSection: category?.name,
    jsonLd: structuredData,
  });

  if (!article) {
    return null;
  }

  const handleTocLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    setMobileTocOpen(false);
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.history.replaceState({}, '', `${window.location.pathname}#${sectionId}`);
  };

  const progressLabel =
    readProgress >= 98
      ? 'Finished reading'
      : minutesRemaining > 0
        ? `~${minutesRemaining} min left`
        : 'Less than 1 min left';

  return (
    <>
      {/* Fixed hairline reading progress indicator beneath the header */}
      <div
        role="progressbar"
        aria-label="Article reading progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={readProgress}
        className="fixed left-0 right-0 top-16 z-30 h-0.5 bg-slate-200/70"
      >
        <div
          className="h-full bg-emerald-600 transition-[width] duration-100 ease-out"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-600"
        >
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
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <a
                href={category.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(category.path);
                }}
                className="hover:text-emerald-800 hover:underline"
              >
                {category.name}
              </a>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="max-w-[26ch] truncate font-medium text-slate-900 sm:max-w-none">
            {article.title}
          </span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Article body column */}
          <article className="lg:col-span-8">
            <header>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
                {category && (
                  <a
                    href={category.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(category.path);
                    }}
                    className={
                      category.accent === 'blue'
                        ? 'text-blue-700 hover:underline'
                        : 'text-emerald-700 hover:underline'
                    }
                  >
                    {category.name}
                  </a>
                )}
                <span aria-hidden="true" className="text-slate-300">·</span>
                <time dateTime={article.publishedAt}>
                  Published {formatEditorialDate(article.publishedAt)}
                </time>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="tabular-nums">{article.readTimeMinutes} min read</span>
              </div>

              <h1 className="font-display mt-3 text-[clamp(1.85rem,4vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-slate-900">
                {article.title}
              </h1>

              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
                {article.excerpt}
              </p>

              {/* Byline & estimated reading status */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-4 text-sm">
                <div>
                  <p className="font-semibold text-slate-900">
                    {author?.name ?? 'Editorial Research Desk'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {author?.role ?? SITE_NAME} · Updated{' '}
                    <time dateTime={article.updatedAt}>
                      {formatEditorialDate(article.updatedAt)}
                    </time>
                  </p>
                </div>
                <p className="text-xs font-medium text-slate-500 tabular-nums lg:hidden">
                  {readProgress}% read · {progressLabel}
                </p>
              </div>

              {/* Quick share controls under article header */}
              <div className="mt-4 border-b border-slate-200 pb-4">
                <ShareBar title={article.title} url={articleUrl} label="Share this guide" />
              </div>
            </header>

            <figure className="mt-8">
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <ArticleVisual
                  media={article.media}
                  aspectClass="aspect-[16/9]"
                  priority
                />
              </div>
              {article.media.caption && (
                <figcaption className="mt-2.5 text-xs italic text-slate-500">
                  {article.media.caption}
                </figcaption>
              )}
            </figure>

            {/* Key takeaways box */}
            <section
              aria-labelledby="takeaways-heading"
              className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/50 p-6"
            >
              <h2
                id="takeaways-heading"
                className="font-display text-lg font-semibold text-emerald-950"
              >
                Key takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-emerald-950/90">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Collapsible Table of Contents for Android mobile & tablets */}
            {showToc && (
              <nav
                aria-label="Table of contents"
                className="mt-6 rounded-xl border border-slate-200 bg-white lg:hidden"
              >
                <button
                  type="button"
                  onClick={() => setMobileTocOpen((prev) => !prev)}
                  aria-expanded={mobileTocOpen}
                  aria-controls="mobile-article-toc"
                  className="flex min-h-[48px] w-full items-center justify-between gap-3 px-5 py-3 text-left text-sm font-semibold text-slate-900"
                >
                  <span className="inline-flex items-center gap-2">
                    <List className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Table of contents</span>
                    <span className="text-xs font-normal text-slate-500 tabular-nums">
                      ({article.sections.length} sections)
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      mobileTocOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileTocOpen && (
                  <ol
                    id="mobile-article-toc"
                    className="divide-y divide-slate-100 border-t border-slate-200 px-5 py-2"
                  >
                    {article.sections.map((section, idx) => {
                      const isActive = activeSectionId === section.id;
                      return (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            onClick={(e) => handleTocLinkClick(e, section.id)}
                            className={`flex min-h-[44px] items-center gap-3 py-2 text-sm transition-colors ${
                              isActive
                                ? 'font-semibold text-emerald-800'
                                : 'text-slate-700 hover:text-emerald-800'
                            }`}
                          >
                            <span className="text-xs font-semibold text-slate-400 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="leading-snug">{section.heading}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </nav>
            )}

            {/* Article sections with in-article Monetag ad slots */}
            <div
              ref={articleBodyRef}
              className="mt-10 max-w-prose space-y-10 text-base leading-[1.75] text-slate-700"
            >
              {article.sections.map((section, index) => (
                <div key={section.id} id={section.id} className="scroll-mt-24">
                  <section>
                    <h2 className="font-display text-2xl font-semibold leading-snug text-slate-900">
                      {section.heading}
                    </h2>

                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p
                          key={pIdx}
                          className={
                            index === 0 && pIdx === 0 ? 'article-dropcap' : undefined
                          }
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.bulletList && (
                      <ul className="mt-4 space-y-2.5 pl-1">
                        {section.bulletList.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.callout && (
                      <div
                        className={`mt-6 rounded-xl border p-5 text-sm leading-relaxed ${
                          section.callout.variant === 'caution'
                            ? 'border-blue-200 bg-blue-50/60 text-blue-950'
                            : 'border-slate-200 bg-slate-50 text-slate-800'
                        }`}
                      >
                        <p className="font-semibold">{section.callout.title}</p>
                        <p className="mt-1.5">{section.callout.body}</p>
                      </div>
                    )}
                  </section>

                  {/* Non-intrusive Monetag in-article placement after section 2 */}
                  {index === 1 && (
                    <div className="mt-8">
                      <AdSlot placement="in-article" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Optional FAQs */}
            {article.faqs && article.faqs.length > 0 && (
              <section
                aria-labelledby="faq-heading"
                className="mt-12 max-w-prose border-t border-slate-200 pt-10"
              >
                <h2
                  id="faq-heading"
                  className="font-display text-2xl font-semibold text-slate-900"
                >
                  Frequently asked questions
                </h2>
                <div className="mt-6 divide-y divide-slate-200">
                  {article.faqs.map((faq) => (
                    <div key={faq.question} className="py-5 first:pt-0">
                      <h3 className="text-base font-semibold text-slate-900">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom share bar */}
            <div className="mt-10 max-w-prose border-y border-slate-200 py-5">
              <ShareBar
                title={article.title}
                url={articleUrl}
                label="Found this useful? Share it"
              />
            </div>

            {/* Author / Editor information card */}
            <div className="mt-8 max-w-prose">
              <AuthorBioCard
                author={author}
                publishedAt={article.publishedAt}
                updatedAt={article.updatedAt}
                onNavigate={onNavigate}
              />
            </div>

            {/* Previous & Next article navigation */}
            {(adjacent.previous || adjacent.next) && (
              <nav
                aria-label="Article pagination"
                className="mt-8 grid max-w-prose gap-4 sm:grid-cols-2"
              >
                {adjacent.previous ? (
                  <a
                    href={`/article/${adjacent.previous.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/article/${adjacent.previous!.slug}`);
                    }}
                    className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-colors duration-150 hover:border-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                      <span>Previous article</span>
                    </span>
                    <span className="font-display mt-2 text-base font-semibold leading-snug text-slate-900 group-hover:text-emerald-800">
                      {adjacent.previous.title}
                    </span>
                  </a>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {adjacent.next && (
                  <a
                    href={`/article/${adjacent.next.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/article/${adjacent.next!.slug}`);
                    }}
                    className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors duration-150 hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-right"
                  >
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 sm:justify-end">
                      <span>Next article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    <span className="font-display mt-2 text-base font-semibold leading-snug text-slate-900 group-hover:text-blue-800">
                      {adjacent.next.title}
                    </span>
                  </a>
                )}
              </nav>
            )}
          </article>

          {/* Sticky Editorial Margin Sidebar */}
          <aside className="space-y-8 lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-24">
              {showToc && (
                <nav
                  aria-label="In this guide"
                  className="hidden rounded-xl border border-slate-200 bg-white p-6 lg:block"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-slate-900">
                      In this guide
                    </h2>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      {readProgress}%
                    </span>
                  </div>

                  {/* Reading progress estimate bar inside sidebar TOC */}
                  <div className="mt-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-[width] duration-150 ease-out"
                        style={{ width: `${readProgress}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-slate-500 tabular-nums">
                      {progressLabel}
                    </p>
                  </div>

                  <ol className="mt-5 space-y-2 text-sm">
                    {article.sections.map((section, idx) => {
                      const isActive = activeSectionId === section.id;
                      return (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            onClick={(e) => handleTocLinkClick(e, section.id)}
                            className={`flex items-start gap-2.5 rounded-md px-2 py-1.5 transition-colors ${
                              isActive
                                ? 'bg-emerald-50 font-semibold text-emerald-800'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-800'
                            }`}
                          >
                            <span
                              className={`mt-0.5 text-xs font-semibold tabular-nums ${
                                isActive ? 'text-emerald-700' : 'text-slate-400'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span className="leading-snug">{section.heading}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              )}

              <AdSlot placement="sidebar" />

              {related.length > 0 && (
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h2 className="font-display text-lg font-semibold text-slate-900">
                    Related reading
                  </h2>
                  <div className="mt-4">
                    {related.slice(0, 2).map((item) => (
                      <ArticleCard
                        key={item.id}
                        article={item}
                        onNavigate={onNavigate}
                        variant="compact"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* Related Articles Grid */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mt-16 border-t border-slate-200 pt-12"
          >
            <h2
              id="related-heading"
              className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl"
            >
              Related articles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard
                  key={item.id}
                  article={item}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <NewsletterSection sourcePath={`/article/${article.slug}`} />
    </>
  );
}
