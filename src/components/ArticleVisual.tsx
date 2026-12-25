import { useState } from 'react';
import { BookOpen, ShieldCheck, Smartphone, Workflow } from 'lucide-react';
import type { ArticleMedia } from '@/src/types/content';

interface ArticleVisualProps {
  media: ArticleMedia;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
}

export function ArticleVisual({
  media,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  className = '',
}: ArticleVisualProps) {
  const [failed, setFailed] = useState(false);

  if (media.type === 'image' && !failed) {
    const dimensions = aspectClass.includes('16/9')
      ? { width: 1600, height: 900 }
      : aspectClass.includes('16/10')
        ? { width: 1600, height: 1000 }
        : { width: 1200, height: 900 };

    return (
      <div className={`relative w-full overflow-hidden bg-slate-100 ${aspectClass} ${className}`}>
        <img
          src={media.src}
          alt={media.alt}
          width={dimensions.width}
          height={dimensions.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Custom typographic/SVG editorial visual (used for non-photo articles & fallback)
  const motif = media.type === 'editorial-card' ? media.motif : 'workflow';
  const eyebrow = media.type === 'editorial-card' ? media.eyebrow : 'Online Money Guide';
  const headline = media.type === 'editorial-card' ? media.headline : media.alt;

  const palette =
    motif === 'security'
      ? {
          bg: 'bg-gradient-to-br from-slate-50 via-blue-50/80 to-emerald-50/60',
          iconBg: 'bg-blue-700 text-white',
          stroke: '#1d4ed8',
          secondaryStroke: '#047857',
          Icon: ShieldCheck,
        }
      : motif === 'mobile-ng'
        ? {
            bg: 'bg-gradient-to-br from-emerald-50/90 via-white to-blue-50/70',
            iconBg: 'bg-emerald-700 text-white',
            stroke: '#047857',
            secondaryStroke: '#1d4ed8',
            Icon: Smartphone,
          }
        : {
            bg: 'bg-gradient-to-br from-blue-50/80 via-white to-emerald-50/70',
            iconBg: 'bg-slate-900 text-white',
            stroke: '#047857',
            secondaryStroke: '#1d4ed8',
            Icon: media.type === 'editorial-card' ? Workflow : BookOpen,
          };

  const Icon = palette.Icon;

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden border border-slate-200/80 p-5 sm:p-6 ${palette.bg} ${aspectClass} ${className}`}
      role="img"
      aria-label={media.alt}
    >
      {/* Subtle geometric editorial accent graphic */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-8 h-40 w-40 opacity-20"
        viewBox="0 0 160 160"
        fill="none"
      >
        <circle cx="80" cy="80" r="68" stroke={palette.stroke} strokeWidth="1.5" />
        <circle cx="80" cy="80" r="44" stroke={palette.secondaryStroke} strokeWidth="1.5" />
        <path
          d="M28 112L66 74L92 98L132 48"
          stroke={palette.stroke}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative flex items-center gap-3">
        <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${palette.iconBg}`}>
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="text-xs font-medium text-slate-600">{eyebrow}</span>
      </div>

      <p className="font-display relative mt-4 max-w-[18ch] text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
        {headline}
      </p>
    </div>
  );
}
