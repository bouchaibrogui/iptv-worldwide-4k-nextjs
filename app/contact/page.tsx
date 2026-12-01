import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ContactRedirect from '@/components/ContactRedirect';

export const metadata: Metadata = {
  title: 'Contact — WhatsApp support',
  description:
    'Contact IPTV Worldwide 4K on WhatsApp: +212 604 034 330 or info@iptv-worldwide-4k.com. Free fast installation help, trials and support in English.',
  alternates: { canonical: 'https://iptv-worldwide-4k.com/contact', languages: { en: 'https://iptv-worldwide-4k.com/contact' } },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactRedirect />
    </>
  );
}
