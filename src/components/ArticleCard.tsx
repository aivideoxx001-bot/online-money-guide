import { ArrowUpRight } from 'lucide-react';
import { formatEditorialDate } from '@/src/config/site';
import { contentRepository } from '@/src/services/contentRepository';
import type { Article } from '@/src/types/content';
import { ArticleVisual } from '@/src/components/ArticleVisual';

interface ArticleCardProps {
  article: Article;
  onNavigate: (path: string) => void;
  variant?: 'lead' | 'standard' | 'compact';
}

export function ArticleCard({
  article,
  onNavigate,
  variant = 'standard',
}: ArticleCardProps) {
  const category = contentRepository.getCategoryBySlug(article.category);
  const href = `/article/${article.slug}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate(href);
  };

  if (variant === 'lead') {
    return (
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-emerald-300">
        <a
          href={href}
          onClick={handleClick}
          className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <ArticleVisual media={article.media} aspectClass="aspect-[16/10]" priority />
        </a>
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
            <span className={category?.accent === 'blue' ? 'text-blue-700' : 'text-emerald-700'}>
              {category?.name ?? 'Guide'}
            </span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <time dateTime={article.publishedAt}>{formatEditorialDate(article.publishedAt)}</time>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="tabular-nums">{article.readTimeMinutes} min read</span>
          </div>

          <h3 className="font-display mt-3 text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl">
            <a
              href={href}
              onClick={handleClick}
              className="transition-colors duration-150 group-hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {article.title}
            </a>
          </h3>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            {article.excerpt}
          </p>

          <div className="mt-auto pt-6">
            <a
              href={href}
              onClick={handleClick}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors duration-150 hover:text-emerald-900"
            >
              <span>Read full guide</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group border-b border-slate-200 py-5 first:pt-0 last:border-b-0 last:pb-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
          <span className={category?.accent === 'blue' ? 'text-blue-700' : 'text-emerald-700'}>
            {category?.name ?? 'Guide'}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="tabular-nums">{article.readTimeMinutes} min read</span>
        </div>
        <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-slate-900">
          <a
            href={href}
            onClick={handleClick}
            className="transition-colors duration-150 group-hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {article.title}
          </a>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-blue-300">
      <a
        href={href}
        onClick={handleClick}
        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <ArticleVisual media={article.media} aspectClass="aspect-[4/3]" />
      </a>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-600">
          <span className={category?.accent === 'blue' ? 'text-blue-700' : 'text-emerald-700'}>
            {category?.name ?? 'Guide'}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <time dateTime={article.publishedAt}>{formatEditorialDate(article.publishedAt)}</time>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="tabular-nums">{article.readTimeMinutes} min</span>
        </div>

        <h3 className="font-display mt-2.5 text-xl font-semibold leading-snug text-slate-900">
          <a
            href={href}
            onClick={handleClick}
            className="transition-colors duration-150 group-hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {article.title}
          </a>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {article.excerpt}
        </p>

        <div className="mt-auto pt-4">
          <a
            href={href}
            onClick={handleClick}
            className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-blue-700 transition-colors duration-150 hover:text-blue-900"
          >
            <span>Read article</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
