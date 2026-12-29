import type { Metadata } from 'next';
import EditorialHome from '@/components/editorial/Home';
import { homeJsonLd } from '@/components/editorial/schema';
import WhatsAppButton from '@/components/sections/WhatsAppButton';

export const metadata: Metadata = { alternates: { canonical: '/', languages: { 'en-LK': '/', 'si-LK': '/si', 'x-default': '/' } } };

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      <EditorialHome />
      <WhatsAppButton />
    </>
  );
}
