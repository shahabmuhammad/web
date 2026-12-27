import type { MetadataRoute } from 'next';
import { SITE } from '../lib/seo';

// Every search and AI crawler may read the site. The form's address has nothing to read.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE}/sitemap.xml` };
}
