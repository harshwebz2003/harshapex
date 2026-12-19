import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://harshapex.com.lk';
  const lastModified = new Date('2026-12-19');
  return [
    { url: `${base}/`, lastModified, changeFrequency: 'weekly', priority: 1, images: [`${base}/media/social/01-og-harsh-apex.png`] },
    { url: `${base}/privacy-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms-and-conditions`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/refund-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/return-policy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
