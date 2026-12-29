import type { Metadata } from 'next';

const OG = '/media/social/01-og-harsh-apex.png';

export function pageMeta(title: string, description: string, path: string, extra: Metadata = {}): Metadata {
  const images = [{ url: OG, width: 1200, height: 630, alt: 'Harsh Apex Digital Solutions — Web, POS, ERP and AI' }];
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'en_LK', siteName: 'Harsh Apex Digital Solutions', url: path, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
    ...extra,
  };
}
