import type { StaticPagePath } from '@/src/types/content';

export const SITE_NAME = 'ONLINE MONEY GUIDE';
export const SITE_TAGLINE = 'Practical Digital Income & Online Business Guides';
export const SITE_DEFAULT_DESCRIPTION =
  'Discover real ways to make money online. Explore practical guides on freelancing, Telegram earning, mobile apps, crypto airdrops, and digital businesses.';

/**
 * Safe default values so the site runs everywhere (AI Studio Preview, local dev,
 * and Vercel) without requiring any environment variables.
 * Update these constants when connecting your own custom domain or email inbox.
 */
export const DEFAULT_SITE_URL = 'https://online-money-guide-tq8t.vercel.app/';
export const SITE_URL =
  typeof window !== 'undefined' && window.location.origin
    ? window.location.origin.replace(/\/+$/, '')
    : DEFAULT_SITE_URL.replace(/\/+$/, '');

export const CONTACT_EMAIL = 'editorial@onlinemoneyguide.example';

export interface NavItem {
  label: string;
  path: StaticPagePath;
}

/**
 * Top navigation keeps 5 concise single-line links to respect the header layout contract.
 * Additional categories and legal pages are linked inside the mobile drawer and footer.
 */
export const HEADER_NAV_ITEMS: NavItem[] = [
  { label: 'Make Money', path: '/make-money-online' },
  { label: 'Telegram', path: '/telegram-earning' },
  { label: 'Crypto', path: '/crypto-airdrops' },
  { label: 'Mobile Apps', path: '/mobile-apps' },
  { label: 'Business', path: '/online-business' },
];

export const ALL_CATEGORY_NAV_ITEMS: NavItem[] = [
  { label: 'Make Money Online', path: '/make-money-online' },
  { label: 'Telegram Earning', path: '/telegram-earning' },
  { label: 'Crypto & Airdrops', path: '/crypto-airdrops' },
  { label: 'Mobile Apps That Pay', path: '/mobile-apps' },
  { label: 'Online Business', path: '/online-business' },
  { label: 'Tutorials', path: '/tutorials' },
];

export const COMPANY_NAV_ITEMS: NavItem[] = [
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Disclaimer', path: '/disclaimer' },
];

export function formatEditorialDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
