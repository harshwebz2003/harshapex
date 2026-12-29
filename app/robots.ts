import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin.html'] },
      // Allow AI answer engines to read and cite the site (AEO / GEO)
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot'],
        allow: '/',
        disallow: ['/admin.html'],
      },
    ],
    sitemap: 'https://www.harshapex.com.lk/sitemap.xml',
    host: 'https://www.harshapex.com.lk',
  };
}
