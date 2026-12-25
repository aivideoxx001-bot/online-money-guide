import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  ALL_CATEGORY_NAV_ITEMS,
  COMPANY_NAV_ITEMS,
  HEADER_NAV_ITEMS,
  SITE_NAME,
} from '@/src/config/site';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="7" fill="#047857" />
      <path
        d="M9 21L14 15L18 18L24 11"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 11H24V15"
        stroke="#93C5FD"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:text-lg"
        >
          <BrandMark />
          <span className="font-display font-semibold">{SITE_NAME}</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'border-b-2 border-emerald-700 text-emerald-800'
                    : 'text-slate-600 hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-4'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/#newsletter"
            onClick={(e) => handleLinkClick(e, '/#newsletter')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:inline-flex"
          >
            Subscribe
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="mx-auto max-w-6xl space-y-5">
            <div>
              <p className="mb-2 text-xs font-semibold text-slate-500">Topics</p>
              <ul className="divide-y divide-slate-100">
                <li>
                  <a
                    href="/"
                    onClick={(e) => handleLinkClick(e, '/')}
                    className={`flex min-h-[44px] items-center text-base font-medium ${
                      currentPath === '/' ? 'text-emerald-700' : 'text-slate-900'
                    }`}
                  >
                    Home
                  </a>
                </li>
                {ALL_CATEGORY_NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className={`flex min-h-[44px] items-center text-base font-medium ${
                        currentPath === item.path ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <p className="mb-2 text-xs font-semibold text-slate-500">About & Policies</p>
              <ul className="grid grid-cols-2 gap-x-4">
                {COMPANY_NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      className={`flex min-h-[44px] items-center text-sm font-medium ${
                        currentPath === item.path ? 'text-blue-700' : 'text-slate-600'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="/#newsletter"
              onClick={(e) => handleLinkClick(e, '/#newsletter')}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Subscribe to newsletter
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
