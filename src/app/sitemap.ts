import type { MetadataRoute } from 'next';
import { profile } from '../data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/projects', '/resume'].map((path) => ({ url: `${profile.siteUrl}${path}` }));
}
