import {
  ALL_CATEGORY_NAV_ITEMS,
  COMPANY_NAV_ITEMS,
  CONTACT_EMAIL,
  SITE_NAME,
} from '@/src/config/site';
import { BrandMark } from '@/src/components/Header';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-2.5 text-slate-900"
            >
              <BrandMark />
              <span className="font-display text-lg font-semibold tracking-tight">
                {SITE_NAME}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Practical, honest guides on legitimate online earning, mobile-friendly digital skills,
              Telegram monetization, cryptocurrency safety, and low-overhead online businesses.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Editorial inquiries:{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-blue-700 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-slate-900">Categories</h2>
            <ul className="mt-4 space-y-2.5">
              {ALL_CATEGORY_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="inline-flex min-h-[32px] items-center text-sm text-slate-600 transition-colors hover:text-emerald-800"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-slate-900">Publication</h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="inline-flex min-h-[32px] items-center text-sm text-slate-600 transition-colors hover:text-emerald-800"
                >
                  Home
                </a>
              </li>
              {COMPANY_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="inline-flex min-h-[32px] items-center text-sm text-slate-600 transition-colors hover:text-emerald-800"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] items-center text-sm text-slate-600 transition-colors hover:text-blue-700"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Educational content only — no guaranteed income or financial advice.</p>
        </div>
      </div>
    </footer>
  );
}
