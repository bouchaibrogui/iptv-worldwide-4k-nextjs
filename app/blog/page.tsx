import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import BlogIndex from '@/components/BlogIndex';
import TrialBanner from '@/components/TrialBanner';
import { ARTICLES } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'IPTV Blog — Premium Guides',
  description:
    'IPTV guides in English: Firestick setup, best premium IPTV around the world, sports, buffering fixes, player apps, prices and setup help — all from IPTV Worldwide 4K.',
  alternates: { canonical: 'https://iptv-worldwide-4k.com/blog', languages: { en: 'https://iptv-worldwide-4k.com/blog' } },
};

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'IPTV Worldwide 4K Blog',
  url: 'https://iptv-worldwide-4k.com/blog',
  description: 'IPTV installation guides, reviews and troubleshooting from IPTV Worldwide 4K.',
  inLanguage: 'en-US',
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[blogJsonLd, breadcrumbJsonLd('Blog', '/blog')]} />
      <h1 className="text-4xl font-bold text-slate-900">IPTV blog</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        Installation guides, buying advice, sports coverage and troubleshooting — every article ends with a free 24-hour trial so you can test for yourself.
      </p>
      <BlogIndex articles={ARTICLES} />
      <TrialBanner title="Finished reading? Try free" text="Everything in these guides works best with a real subscription — test it yourself free for 24 hours, no card details needed. Subscribe only when you are 100% convinced." />
    </div>
  );
}
