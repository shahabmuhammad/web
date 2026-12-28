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

// Who AISRTIX is. The About page shows the same facts, so change them here and both stay in step.
export const CITY = 'Islamabad';
export const LEAD = { name: 'Muhammad Shahab', role: 'co-founder and senior AI engineer' };
export const PARTNERS = [
  { name: 'Hushaam Shah', role: 'senior software engineer' },
  { name: 'Muhammad Suleman Khan', role: 'AI engineer' },
];

// Only facts that the site also shows. City only: no street address, phone, rating or founding date.
export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: BRAND,
      alternateName: 'Aisrtix',
      url: SITE,
      logo: `${SITE}/icon.png`,
      description: copy.about.description,
      email: FALLBACK_EMAIL,
      address: { '@type': 'PostalAddress', addressLocality: CITY, addressCountry: 'PK' },
      founder: { '@type': 'Person', name: LEAD.name, jobTitle: LEAD.role },
      member: PARTNERS.map(({ name, role }) => ({ '@type': 'Person', name, jobTitle: role })),
      sameAs: PROFILES,
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, name: BRAND, alternateName: ['Aisrtix', 'aisrtix.com'], url: SITE, inLanguage: 'en', publisher: { '@id': ORG_ID } },
  ],
};

export const breadcrumbData = (items: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${path}` })),
});
