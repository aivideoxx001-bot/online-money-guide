import { useEffect, useRef } from 'react';
import { hasApprovedZone, MONETAG_CONFIG } from '@/src/config/ads';
import type { AdPlacement } from '@/src/types/content';

interface AdSlotProps {
  placement: AdPlacement;
  className?: string;
}

/**
 * Reusable, non-intrusive advertising container prepared for Monetag.
 *
 * When Monetag is not enabled or a zone ID is not configured, this component
 * intentionally renders nothing so visitors never see fake ad banners or broken
 * boxes. Once approved zone IDs are added in src/config/ads.ts (and enabled is
 * set to true), Monetag renders cleanly inside the reserved container without
 * blocking reading.
 */
export function AdSlot({ placement, className = '' }: AdSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const zoneId = MONETAG_CONFIG.zones[placement];
  const isActive = hasApprovedZone(placement);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;
    containerRef.current.dataset.monetagZone = zoneId;
    containerRef.current.dataset.adPlacement = placement;
  }, [isActive, zoneId, placement]);

  if (!isActive) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-center ${className}`}
    >
      <p className="mb-2 text-[11px] font-medium tracking-wide text-slate-500">
        Advertisement
      </p>
      <div
        ref={containerRef}
        className={
          placement === 'sidebar'
            ? 'mx-auto flex min-h-[250px] w-full items-center justify-center'
            : 'mx-auto flex min-h-[90px] w-full items-center justify-center'
        }
      />
    </aside>
  );
}
