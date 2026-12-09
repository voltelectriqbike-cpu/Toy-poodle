import type { MetadataRoute } from 'next';
import { PUPPIES } from '@/data/puppies';
import { getSiteUrl } from '@/data/seo';

const CATALOG_LAST_UPDATED = new Date('2026-12-08T00:00:00Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const puppyRoutes: MetadataRoute.Sitemap = PUPPIES.map((puppy) => ({
    url: `${baseUrl}/puppies/${puppy.id}`,
    lastModified: CATALOG_LAST_UPDATED,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: CATALOG_LAST_UPDATED,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/puppies`,
      lastModified: CATALOG_LAST_UPDATED,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    ...puppyRoutes,
  ];
}
