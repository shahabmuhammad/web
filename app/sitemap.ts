import type { MetadataRoute } from 'next';

const routes = ['/', '/services', '/ai-solutions', '/work', '/how-we-work', '/about', '/contact', '/privacy'];
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `https://aisrtix.com${route === '/' ? '' : route}`, changeFrequency: 'monthly', priority: route === '/' ? 1 : 0.7 }));
}
