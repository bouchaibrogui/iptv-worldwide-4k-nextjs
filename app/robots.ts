import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: [] }],
    sitemap: 'https://iptv-worldwide-4k.com/sitemap.xml',
  };
}
