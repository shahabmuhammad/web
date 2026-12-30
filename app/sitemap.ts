import type { MetadataRoute } from 'next';
import { SITE } from '../lib/seo';
import { aiPages } from '../lib/aiPages';

// Change a page's date when its wording changes. Google reads this date and ignores priority and change frequency.
const pages: [string, string][] = [
  ['', '2026-12-29'],
  ['/services', '2026-12-29'],
  ['/ai-solutions', '2026-12-27'],
  ...aiPages.map((p): [string, string] => [`/ai-solutions/${p.slug}`, p.updated || '2026-12-27']),
  ['/work', '2026-12-29'],
  ['/how-we-work', '2026-12-29'],
  ['/about', '2026-12-29'],
  ['/contact', '2026-12-29'],
  ['/privacy', '2026-12-25'],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, lastModified]) => ({ url: `${SITE}${path}`, lastModified }));
}
