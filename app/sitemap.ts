import { MetadataRoute } from 'next';
import { buildSiteUrl, siteUrl } from './lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl || '';

  return [
    {
      url: buildSiteUrl('/'),
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ];
}
