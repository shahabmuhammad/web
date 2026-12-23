import type { NextConfig } from 'next';

const pages = ['/', '/services', '/services/product', '/services/scale', '/services/ai', '/services/mobile', '/services/web', '/ai-solutions', '/work', '/how-we-work', '/about', '/contact'];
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
    return [
      ...html,
      { source: '/ar', destination: '/', permanent: true },
      { source: '/ar/:path*', destination: '/:path*', permanent: true },
    ];
  },
};
export default nextConfig;
