import type { AdPlacement, MonetagConfig } from '@/src/types/content';

/**
 * Monetag advertising configuration — prepared and safely disabled by default.
 *
 * No environment variables, fake zone IDs, or mock ad scripts are used.
 * The website runs cleanly with zero configuration in AI Studio Preview and Vercel.
 *
 * When your site is approved by Monetag, replace the empty strings below with
 * your real Monetag details and set `enabled: true` (or optionally read them
 * from your own Vercel environment variables at that time).
 */
export const MONETAG_CONFIG: MonetagConfig = {
  enabled: false,
  autoTagSrc: '',
  verificationMeta: '',
  zones: {
    'below-header': '',
    'in-article': '',
    sidebar: '',
    'before-footer': '',
  },
};

export function hasApprovedZone(placement: AdPlacement): boolean {
  return MONETAG_CONFIG.enabled && MONETAG_CONFIG.zones[placement].length > 0;
}

export function isValidScriptUrl(url: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
