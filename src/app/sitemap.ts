import type { MetadataRoute } from 'next';
import { PUPPIES } from '@/data/puppies';
import { getSiteUrl } from '@/data/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const puppyRoutes: MetadataRoute.Sitemap = PUPPIES.map((puppy) => ({
    url: `${baseUrl}/puppies/${puppy.id}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/puppies`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    ...puppyRoutes,
  ];
}
