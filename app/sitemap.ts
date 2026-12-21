import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from './blog/posts';

export const dynamic = 'force-static';

const SITE_URL = 'https://thongtruong.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/about/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/projects/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/blog/`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/cv/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/contact/`, changeFrequency: 'yearly', priority: 0.6 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
