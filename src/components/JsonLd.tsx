export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const arr = Array.isArray(data) ? data : [data];
  return (
    <>
      {arr.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  );
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'IPTV Worldwide 4K',
    alternateName: ['IPTV Worldwide 4K', 'IPTV Worldwide 4K', 'iptv-worldwide-4k'],
    url: 'https://iptv-worldwide-4k.com/',
    logo: 'https://iptv-worldwide-4k.com/logo-worldwide-4k.svg',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+212-604-034-330',
      contactType: 'customer service',
      availableLanguage: ['English'],
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'IPTV Worldwide 4K',
    url: 'https://iptv-worldwide-4k.com/',
    inLanguage: 'en',
  };
}

export function breadcrumbJsonLd(pageName: string, pagePath: string) {
  const base = orgJsonLd().url.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: pageName, item: `${base}${pagePath}` },
    ],
  };
}
