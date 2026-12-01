import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-worldwide-4k.com'),
  title: {
    default: 'IPTV Worldwide 4K | 57,000+ Channels in 4K',
    template: '%s | IPTV Worldwide 4K',
  },
  description:
    'Premium IPTV around the world: 57,000+ live channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO, Showtime, Starz. Free 24-hour trial.',
  keywords: ['iptv worldwide 4k', 'iptv worldwide', 'iptv 4k 8k worldwide', 'iptv free trial', 'nfl iptv', 'ufc ppv iptv', 'premium iptv'],
  alternates: {
    canonical: 'https://iptv-worldwide-4k.com/',
    languages: { en: 'https://iptv-worldwide-4k.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-worldwide-4k.com/',
    siteName: 'IPTV Worldwide 4K',
    title: 'IPTV Worldwide 4K | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League. Free 24-hour trial.',
    images: [{ url: '/hero-worldwide-4k.jpg', width: 1600, height: 900, alt: 'Watch premium IPTV in 4K at home around the world' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV Worldwide 4K | 57,000+ Channels in 4K',
    description: '57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
    images: ['/hero-worldwide-4k.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-worldwide-4k.svg', type: 'image/svg+xml' }], apple: '/logo-worldwide-4k.svg' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
