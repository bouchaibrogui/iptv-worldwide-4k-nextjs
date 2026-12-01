import CtaPair, { GlobeMark } from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card needed, no risk, no pressure: see it with your own eyes first, and pay only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="rounded-3xl border border-gold/40 bg-navy-deep p-8 text-center text-white shadow-xl sm:p-10">
        <GlobeMark className="globe-spin mx-auto h-9 w-9 text-gold-light" />
        <p className="mt-3 text-sm font-bold uppercase tracking-[0.25em] text-gold-light">Try before you pay</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">{text}</p>
        <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
        <p className="mt-4 text-xs text-slate-400">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Clear prices, no hidden fees &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Prefer to look first? <a href="/plans" className="font-bold text-gold-light">See all plans &amp; prices</a> — every plan includes the free trial.
        </p>
      </div>
    </section>
  );
}
