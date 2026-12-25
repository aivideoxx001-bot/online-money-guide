import { formatEditorialDate } from '@/src/config/site';
import type { Author } from '@/src/types/content';

interface AuthorBioCardProps {
  author: Author | undefined;
  publishedAt: string;
  updatedAt: string;
  onNavigate: (path: string) => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function AuthorBioCard({
  author,
  publishedAt,
  updatedAt,
  onNavigate,
}: AuthorBioCardProps) {
  const displayName = author?.name ?? 'Editorial Research Desk';
  const displayRole = author?.role ?? 'Online Money Guide';
  const displayBio =
    author?.bio ??
    'Our editorial team reviews digital work methods, mobile earning tools, and platform policies with a focus on realistic expectations and reader safety.';
  const initials = getInitials(displayName);

  return (
    <section
      aria-labelledby="author-bio-heading"
      className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
    >
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-semibold text-white"
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-emerald-700">Written &amp; reviewed by</p>
          <h2
            id="author-bio-heading"
            className="font-display mt-0.5 text-lg font-semibold text-slate-900"
          >
            {displayName}
          </h2>
          <p className="text-xs text-slate-500">{displayRole}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-700">{displayBio}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200 pt-4 text-xs text-slate-500">
        <span>
          Published <time dateTime={publishedAt}>{formatEditorialDate(publishedAt)}</time>
        </span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <span>
          Updated <time dateTime={updatedAt}>{formatEditorialDate(updatedAt)}</time>
        </span>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <a
          href="/about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/about');
          }}
          className="font-medium text-blue-700 hover:underline"
        >
          Editorial standards
        </a>
        <span aria-hidden="true" className="text-slate-300">·</span>
        <a
          href="/disclaimer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/disclaimer');
          }}
          className="font-medium text-blue-700 hover:underline"
        >
          Disclaimer
        </a>
      </div>
    </section>
  );
}
