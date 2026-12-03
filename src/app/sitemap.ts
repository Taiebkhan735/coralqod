import type { MetadataRoute } from 'next';
import { CORAL_APPS, BLOG_POSTS } from '@/lib/apps-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://coralqod.com';
  const staticRoutes = ['', '/apps', '/pricing', '/about', '/blog', '/contact', '/docs', '/legal/privacy', '/legal/terms', '/legal/refund'];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...CORAL_APPS.map((app) => ({
      url: `${base}/apps/${app.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
    ...BLOG_POSTS.map((post) => ({
      url: `${base}/blog#${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
