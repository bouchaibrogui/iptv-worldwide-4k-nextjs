import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { GlobeMark } from '@/components/CtaPair';

const REGIONS = [
  { href: '/blog/iptv-worldwide-uk-channels-4k', label: 'UK channels in 4K' },
  { href: '/blog/iptv-worldwide-europe-channels-4k', label: 'Europe channels in 4K' },
  { href: '/blog/iptv-worldwide-arabic-channels-4k', label: 'Arabic channels in 4K' },
  { href: '/blog/iptv-worldwide-asian-channels-4k', label: 'Asian channels in 4K' },
  { href: '/blog/iptv-worldwide-sports-4k', label: 'Worldwide sports in 4K' },
  { href: '/blog/iptv-worldwide-for-travellers', label: 'IPTV for travellers' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-300">
      {/* Footer CTA band — stacked Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <GlobeMark className="globe-spin mx-auto h-10 w-10 text-gold-light" />
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-300">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-slate-400">✓ No card details needed &nbsp;•&nbsp; ✓ Clear prices, no hidden fees &nbsp;•&nbsp; ✓ WhatsApp support</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Image src="/logo-worldwide-4k.svg" alt="IPTV Worldwide 4K logo" width={210} height={44} className="h-11 w-auto" loading="lazy" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            One worldwide IPTV subscription: 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K — UK, Europe, Arabic, Asian and Latino channels, plus every major sport.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            IPTV Worldwide 4K is a general IPTV guide and review site. We are not affiliated with any IPTV provider or channel owner, and we do not own or operate any channel. All trademarks belong to their respective owners.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About IPTV Worldwide 4K</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </nav>
        <nav aria-label="Regions">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">Watch by region</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {REGIONS.map((r) => (
              <li key={r.href}><Link href={r.href} className="hover:text-white">{r.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">Support &amp; contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="font-bold text-gold-light hover:text-white">Start your free 24-hour trial</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
            <li className="pt-2"><a href={waLink('hello iptv-worldwide-4k.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        © 2026 IPTV Worldwide 4K. All rights reserved. IPTV Worldwide 4K is an independent review and guide website and is not affiliated with any IPTV provider, its owners, or any channel owner. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
