import type { NextConfig } from 'next';

const pages = ['/', '/services', '/ai-solutions', '/work', '/how-we-work', '/about', '/contact'];
const nextConfig: NextConfig = {
  experimental: {globalNotFound: true},
  async redirects() {
    // Old .html addresses, and the Arabic pages that used to live under /ar, lead to the matching page.
    const html = pages.flatMap((route) => {
      const file = route === '/' ? '/index.html' : `${route}.html`;
      return [
        { source: file, destination: route, permanent: true },
        { source: `/ar${file}`, destination: route, permanent: true },
      ];
    });
    // The old service detail pages were folded into /services and /ai-solutions.
    const moved = [
      ['/services/product', '/services#web-apps'], ['/services/web', '/services#websites'],
      ['/services/scale', '/services#rescue'], ['/services/mobile', '/services#also'], ['/services/ai', '/ai-solutions'],
    ].flatMap(([from, to]) => [from, `${from}.html`, `/ar${from}.html`].map((source) => ({ source, destination: to, permanent: true })));
    return [
      ...moved,
      ...html,
      { source: '/ar', destination: '/', permanent: true },
      { source: '/ar/:path*', destination: '/:path*', permanent: true },
    ];
  },
};
export default nextConfig;
