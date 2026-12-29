import type { MetadataRoute } from 'next';
import { landings } from '@/components/editorial/landing';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.harshapex.com.lk';
  const lastModified = new Date('2026-12-29');
  return [
    { url: `${base}/`, lastModified, changeFrequency: 'weekly', priority: 1, images: [`${base}/media/social/01-og-harsh-apex.png`] },
    { url: `${base}/services`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    ...landings.map((l) => ({ url: `${base}/services/${l.slug}`, lastModified, changeFrequency: 'monthly' as const, priority: 0.9, images: [`${base}${l.img}`] })),
    { url: `${base}/si`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms-and-conditions`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/refund-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/return-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
