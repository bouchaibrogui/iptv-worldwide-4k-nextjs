'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, buyPlanLink } from '@/lib/site';
import { GlobeMark } from '@/components/CtaPair';

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  const popular = badge === 'MOST POPULAR';
  const buyHref = buyPlanLink(tier, name, price);
  return (
    <article className={`relative flex flex-col overflow-hidden rounded-3xl border shadow-sm ${popular ? 'border-gold bg-navy-deep text-white ring-2 ring-gold/60' : 'border-slate-200 bg-white'}`}>
      <div className={`h-1.5 w-full ${popular ? 'bg-gradient-to-r from-gold-light via-gold to-accent' : 'bg-gold/50'}`} />
      <div className="flex items-center justify-between px-5 py-3">
        <h3 className={`font-display text-base font-bold tracking-wide ${popular ? 'text-gold-light' : 'text-navy-deep'}`}>{tier} — {name}</h3>
        {badge && (
          <span className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-black ${popular ? 'bg-gold text-navy-deep' : 'bg-amber-100 text-brand-dark'}`}>
            <GlobeMark className="h-3 w-3" />{badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 pt-0">
        {perMonth && <p className={`text-xs ${popular ? 'text-slate-300' : 'text-slate-500'}`}>{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
        <p className={`mt-2 flex items-start ${popular ? 'text-white' : 'text-navy-deep'}`}>
          <span className="mt-2 text-lg font-bold">$</span>
          <span className="font-display text-5xl font-bold leading-none">{whole}</span>
          <span className="mt-2 text-lg font-bold">.{cents}</span>
        </p>
        <ul className={`mt-5 flex-1 space-y-2 text-sm ${popular ? 'text-slate-200' : 'text-slate-600'}`}>
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <GlobeMark className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2.5">
          <a href={buyHref} className="btn-buy flex items-center justify-center gap-2 px-4 py-3 text-center text-sm font-bold">
            <GlobeMark />
            BUY NOW — SUBSCRIBE
          </a>
          <a href={TRIAL_LINK} className={`rounded-full border-2 px-4 py-3 text-center text-sm font-bold ${popular ? 'border-gold-light/60 text-white hover:border-gold-light' : 'border-gold/50 bg-white text-navy hover:border-gold'}`}>
            START FREE TRIAL — 24H FREE
          </a>
        </div>
        <p className={`mt-3 text-center text-xs ${popular ? 'text-slate-300' : 'text-slate-500'}`}>
          Trial: full Premium access, no card needed. Pay only if convinced.
        </p>
      </div>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden.
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border-2 border-gold/40 bg-amber-50 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-6 py-2.5 font-display text-sm font-bold tracking-wide ${!premium ? 'bg-navy-deep text-white' : 'text-slate-600'}`} aria-pressed={!premium}>Basic</button>
          <button onClick={() => setPremium(true)} className={`flex items-center gap-1.5 rounded-full px-6 py-2.5 font-display text-sm font-bold tracking-wide ${premium ? 'btn-buy' : 'text-slate-600'}`} aria-pressed={premium}><GlobeMark className="h-4 w-4" />Premium</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
