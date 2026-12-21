import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/cv/thank-you/'],
    },
    sitemap: 'https://thongtruong.com/sitemap.xml',
  };
}
