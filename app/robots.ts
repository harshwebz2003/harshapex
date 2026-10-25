import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      // Explicitly empower AI Answer Engines for AEO/GEO citations (Perplexity, ChatGPT, Claude, Gemini)
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Claude-Web',
          'ClaudeBot',
          'Google-Extended',
          'Applebot',
          'Bingbot',
          'Googlebot',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://harshapex.com.lk/sitemap.xml',
    host: 'https://harshapex.com.lk',
  };
}
