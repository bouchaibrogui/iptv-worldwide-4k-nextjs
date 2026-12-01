import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { GlobeMark } from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV Worldwide 4K | 57,000+ Channels in 4K',
  },
  description:
    'Worldwide IPTV in 4K: 57,000+ channels, 185,000+ movies, 49,000+ series — UK, Europe, Arabic, Asian and Latino channels, all sports and PPV. Free 24-hour trial.',
  alternates: { canonical: 'https://iptv-worldwide-4k.com/', languages: { en: 'https://iptv-worldwide-4k.com/' } },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Worldwide 4K Premium IPTV Subscription',
  description: 'Worldwide IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-worldwide-4k.com/hero-worldwide-4k.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Worldwide 4K' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://iptv-worldwide-4k.com/' }],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV Worldwide 4K',
  url: 'https://iptv-worldwide-4k.com/',
  logo: 'https://iptv-worldwide-4k.com/logo-worldwide-4k.svg',
  description: 'Worldwide IPTV subscription: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-worldwide-4k.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+212-604-034-330',
    email: 'info@iptv-worldwide-4k.com',
    availableLanguage: ['English'],
  },
};

const REGIONS: { name: string; tag: string; channels: string; href: string }[] = [
  { name: 'UK & Ireland', tag: 'BBC, ITV, Sky Sports', channels: 'Premier League, BBC One, ITV, Channel 4, Sky Atlantic', href: '/blog/iptv-worldwide-uk-channels-4k' },
  { name: 'Europe', tag: 'Canal+, Rai, RTL', channels: 'Champions League, Serie A, La Liga, Bundesliga, Ligue 1', href: '/blog/iptv-worldwide-europe-channels-4k' },
  { name: 'Arabic', tag: 'MBC, beIN, Rotana', channels: 'Saudi League, Ramadan series, Arabic movies and news', href: '/blog/iptv-worldwide-arabic-channels-4k' },
  { name: 'Asia', tag: 'Sony, Star Plus, Zee', channels: 'Cricket, Bollywood, K-dramas, anime and Asian news', href: '/blog/iptv-worldwide-asian-channels-4k' },
  { name: 'Latino', tag: 'Telemundo, Univision', channels: 'Liga MX, novelas, Globo and Spanish-language news', href: '/blog/iptv-4k-international-channels' },
  { name: 'North America', tag: 'ABC, ESPN, HBO', channels: 'NFL, NBA, UFC PPV, HBO, Showtime and Starz', href: '/blog/iptv-worldwide-sports-4k' },
];

const REGION_GROUPS: { title: string; channels: string[] }[] = [
  { title: 'UK & Europe', channels: ['BBC One', 'BBC Two', 'ITV', 'Sky Sports', 'Sky Atlantic', 'Channel 4', 'Canal+', 'RMC Sport', 'Rai 1', 'Mediaset', 'RTL'] },
  { title: 'Arabic & Middle East', channels: ['beIN Sports', 'Al Jazeera', 'MBC', 'Rotana', 'Al Arabiya'] },
  { title: 'Asia', channels: ['Sony', 'Star Plus', 'Zee TV'] },
  { title: 'Latino & Americas', channels: ['TV Globo', 'Telemundo', 'Univision', 'ESPN', 'ESPN2', 'NFL Network', 'NBA TV'] },
  { title: 'Premium movies & series', channels: ['HBO', 'Showtime', 'Starz', 'Paramount+', 'TNT', 'AMC', 'FX', 'DAZN'] },
];

const HOW_IT_WORKS = [
  { n: '1', t: 'Start the free trial', d: 'Message us on WhatsApp. We activate 24 hours of full Premium access — no card details, no forms, no payment.' },
  { n: '2', t: 'Check your own channels', d: 'Open the channels from your country in the evening, watch a 4K movie, test the game that matters to you. One evening tells you everything.' },
  { n: '3', t: 'Pay only if convinced', d: 'If it works on your TV and your internet, pick a plan — Basic from $14.99 a month, Premium from $19.99. If not, you walk away and pay nothing.' },
];

const TRUST_ITEMS = [
  ['No card details needed', 'The trial starts with a WhatsApp message, not a payment form. Nothing is charged and nothing renews on its own.'],
  ['Clear prices, no hidden fees', 'Every price is on the plans page: Basic from $14.99 a month, Premium from $19.99. What you see is what you pay.'],
  ['Worried about scams? Test first', 'That is exactly why the trial exists. You see the real service on your own TV before any money changes hands.'],
  ['Buffering? Check it in the trial', 'Picture quality depends on your internet too. The trial is the honest test: watch in the evening, at peak time, and judge for yourself.'],
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd, breadcrumbJsonLd]} />
      {/* HERO — split layout: copy left, spinning globe + hero image right */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <Particles />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-14 sm:pt-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold-light sm:text-sm">One subscription · Every country · 4K</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
              The whole world&apos;s TV, <span className="grad-text">in 4K.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
              57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — UK, European, Arabic, Asian and Latino channels, every major sport and every big game, on every screen you own. Living abroad and missing home? Travelling and want your channels with you? This is the service built for that. Try before you pay: test everything free for 24 hours, no card details needed — and pay only when you are 100% convinced.
            </p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mt-8 max-w-sm" />
            <p className="mt-4 text-sm text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Clear prices, no hidden fees &nbsp;•&nbsp; ✓ Cancel anytime</p>
          </div>
          <div className="relative">
            <GlobeMark className="globe-spin pointer-events-none absolute -right-4 -top-6 h-32 w-32 text-gold/30" />
            <div className="overflow-hidden rounded-3xl border border-gold/40 shadow-2xl">
              <Image
                src="/hero-worldwide-4k.jpg"
                alt="IPTV Worldwide 4K — watch TV from every country in 4K"
                width={1600}
                height={900}
                className="kenburns h-64 w-full object-cover sm:h-80 lg:h-96"
                priority
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {['UK', 'Europe', 'Arabic', 'Asia', 'Latino', 'North America'].map((r) => (
                <span key={r} className="rounded-full border border-gold/50 bg-white/5 px-3 py-1 text-xs font-bold text-gold-light">{r}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REGIONS — cards per world region, each linking to its guide */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Regions">
        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">Wherever home is</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold tracking-tight text-navy-deep">Your channels, wherever you are</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Pick your region and see what is inside — then check it yourself in the free trial before you pay anything.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REGIONS.map((r) => (
            <Link key={r.name} href={r.href} className="card group overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <GlobeMark className="h-8 w-8 text-gold" />
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-brand-dark">{r.tag}</span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-navy-deep">{r.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{r.channels}</p>
              <p className="mt-4 text-sm font-bold text-brand-dark group-hover:text-navy-deep">Read the {r.name} guide →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* STATS — bare counters */}
      <section className="border-y border-gold/30 bg-amber-50/60" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-gold/20 lg:grid-cols-4">
          <Counter bare value={57000} suffix="+" label="Live channels" />
          <Counter bare value={185000} suffix="+" label="Movies &amp; series" />
          <Counter bare value={49000} suffix="+" label="Series in the library" />
          <Counter bare value={24} suffix="h" label="Free trial, full access" />
        </div>
      </section>

      {/* HOW IT WORKS — three steps, gold numbers */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">How it works</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold tracking-tight text-navy-deep">Three steps. No card. No risk.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((s) => (
            <div key={s.n} className="card p-6 text-center">
              <p className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold font-display text-2xl font-bold text-navy-deep">{s.n}</p>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-deep">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">Our IPTV plans</p>
          <h2 className="mt-2 text-center font-display text-4xl font-bold tracking-tight text-navy-deep">One price, <span className="grad-text">every country</span></h2>
          <p className="mt-2 text-center text-slate-500">Pick a plan — every Buy button opens WhatsApp with your exact plan in the message.</p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* CHANNELS BY REGION */}
      <section className="mx-auto max-w-7xl px-4 py-16" aria-label="Channels by region">
        <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">What you can watch</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold tracking-tight text-navy-deep">Channels from every corner of the world</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">A sample of what viewers ask for first. Channel lists change — the free trial is where you check your own list before paying.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REGION_GROUPS.map((g) => (
            <div key={g.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold tracking-wide text-navy-deep">
                <GlobeMark className="h-5 w-5 text-gold" />{g.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.channels.filter((c) => CHANNELS.includes(c)).map((c) => (
                  <li key={c} className="rounded-full bg-amber-50 px-3 py-1.5 text-sm font-bold text-navy-deep">{c}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="flex flex-col justify-center rounded-3xl border border-gold/50 bg-navy-deep p-6 text-white shadow-sm">
            <h3 className="font-display text-lg font-bold text-gold-light">Not sure your channels are there?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">Do not take our word for it — or anyone else&apos;s. Start the free trial, search for your channels, and watch them on your own TV for 24 hours.</p>
            <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" className="mt-5" />
          </div>
        </div>
      </section>

      {/* TRUST — honest answers to the real worries */}
      <section className="bg-navy-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-gold-light">Try before you pay</p>
          <h2 className="mx-auto mt-2 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Try it free. Pay nothing. Test for 24 hours — only then decide.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_ITEMS.map(([t, d]) => (
              <div key={t} className="border-l-2 border-gold/60 pl-4">
                <h3 className="font-display text-base font-bold tracking-wide text-white">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{d}</p>
              </div>
            ))}
          </div>
          <CtaPair dark buyLabel="BUY NOW" trialLabel="START MY FREE TRIAL" className="mx-auto mt-10 max-w-sm" />
        </div>
      </section>

      {/* FAQ — two-column grid */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center font-display text-4xl font-bold tracking-tight text-navy-deep">Frequently asked questions</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="border-t border-gold/20 bg-amber-50/50">
        <div className="mx-auto max-w-4xl px-4 py-16">
          <p className="text-center text-sm font-bold uppercase tracking-[0.25em] text-brand-dark">Worldwide IPTV guides</p>
          <h2 className="mt-2 text-center font-display text-4xl font-bold tracking-tight text-navy-deep">Latest worldwide guides</h2>
          <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on worldwide IPTV in 4K — regions, devices, sports, setup and honest reviews.</p>
          <div className="mt-10 space-y-4">
            {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
          <p className="mt-8 text-center"><Link href="/blog" className="font-display font-bold tracking-wide text-brand-dark">See all guides →</Link></p>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center">
        <GlobeMark className="globe-spin mx-auto h-9 w-9 text-gold" />
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-deep">Ready to watch tonight?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-500">Buy now and get activated — or test everything free for 24 hours first. No card details needed for the trial.</p>
        <CtaPair buyLabel="BUY NOW" trialLabel="START YOUR 24-HOUR FREE TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </>
  );
}
