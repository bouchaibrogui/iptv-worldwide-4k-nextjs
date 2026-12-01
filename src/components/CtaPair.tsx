import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

export function GlobeMark({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3.5 9.5h17M3.5 14.5h17" />
    </svg>
  );
}

/**
 * Stacked Buy + Free Trial CTA pair — Buy ALWAYS on top, Trial directly
 * underneath. Used by every CTA group on the site (hero, pricing, footer,
 * article CTAs, install/reseller pages). The sticky banner stays trial-only.
 */
export default function CtaPair({
  buyLabel = 'BUY NOW',
  trialLabel = 'START YOUR 24-HOUR FREE TRIAL',
  dark = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      <a href={BUY_LINK} className="btn-buy flex items-center justify-center gap-2 px-6 py-3 text-center text-sm font-bold">
        <GlobeMark />
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className={`flex items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-bold transition ${
          dark
            ? 'border-2 border-gold-light/70 text-white hover:border-gold-light hover:bg-white/10'
            : 'border-2 border-gold/60 bg-white text-navy hover:border-gold'
        }`}
      >
        {trialLabel}
      </a>
    </div>
  );
}
