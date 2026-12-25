import { useEffect } from 'react';
import { isValidScriptUrl, MONETAG_CONFIG } from '@/src/config/ads';

/**
 * Loads the official Monetag verification tag and auto-tag script only after
 * site approval when MONETAG_CONFIG.enabled is set to true with valid HTTPS values.
 */
export function MonetagAutoScript() {
  useEffect(() => {
    if (!MONETAG_CONFIG.enabled) return;

    if (MONETAG_CONFIG.verificationMeta) {
      let meta = document.head.querySelector<HTMLMetaElement>('meta[name="monetag"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'monetag';
        document.head.appendChild(meta);
      }
      meta.content = MONETAG_CONFIG.verificationMeta;
    }

    if (MONETAG_CONFIG.autoTagSrc && isValidScriptUrl(MONETAG_CONFIG.autoTagSrc)) {
      const existing = document.getElementById('monetag-auto-tag');
      if (!existing) {
        const script = document.createElement('script');
        script.id = 'monetag-auto-tag';
        script.src = MONETAG_CONFIG.autoTagSrc;
        script.async = true;
        script.setAttribute('data-cfasync', 'false');
        document.head.appendChild(script);
      }
    }
  }, []);

  return null;
}
