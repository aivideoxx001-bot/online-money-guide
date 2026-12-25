import { useSeo } from '@/src/hooks/useSeo';
import { contentRepository } from '@/src/services/contentRepository';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  useSeo({
    title: 'Page Not Found | Online Money Guide',
    description:
      'The requested page could not be found. Browse our latest online earning guides, mobile tips, and digital business categories.',
    path: '/404',
    noIndex: true,
  });

  const categories = contentRepository.getCategories();

  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-semibold text-emerald-700">404</p>
      <h1 className="font-display mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-4 text-base text-slate-600">
        The link you followed may have moved or been mistyped. Head back home or pick a topic below.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[44px] items-center rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          Back to Home
        </a>
        {categories.slice(0, 3).map((cat) => (
          <a
            key={cat.slug}
            href={cat.path}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(cat.path);
            }}
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-800"
          >
            {cat.shortName}
          </a>
        ))}
      </div>
    </section>
  );
}
