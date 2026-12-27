import type { Metadata } from 'next';
import copy from '../content/en/meta.json';
import { FALLBACK_EMAIL } from './contact';

// The name and facts that search engines and AI tools read. Titles for the main pages are in content/en/meta.json.
export const SITE = 'https://aisrtix.com';
export const BRAND = 'AISRTIX';
export const ORG_ID = `${SITE}/#organization`;

// The agency's own public pages. Search engines use them to tell AISRTIX apart from similar names.
const PROFILES = [
  'https://www.linkedin.com/company/aisrtix/',
  'https://www.facebook.com/profile.php?id=61597966014679',
  'https://x.com/aisrtix',
];

/** Title, description and sharing preview for a page that is not in meta.json. */
export function seo(path: string, { title, description }: { title: string; description: string }): Metadata {
  const url = `${SITE}${path}`;
  return { title, description, alternates: { canonical: url }, openGraph: { type: 'website', siteName: BRAND, url, title, description, images: copy.index.og.images } };
}

// Only facts that the site also shows. No address, phone, rating or founding date, because the site states none.
export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: BRAND,
      alternateName: 'Aisrtix',
      url: SITE,
      logo: `${SITE}/apple-icon.png`,
      description: copy.about.description,
      email: FALLBACK_EMAIL,
      sameAs: PROFILES,
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, name: BRAND, alternateName: ['Aisrtix', 'aisrtix.com'], url: SITE, inLanguage: 'en', publisher: { '@id': ORG_ID } },
  ],
};

export const breadcrumbData = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path}` })),
});
