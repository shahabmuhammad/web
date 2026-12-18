import type { NextConfig } from 'next';

const pages = ['/', '/services', '/services/product', '/services/scale', '/services/ai', '/services/mobile', '/services/web', '/ai-solutions', '/work', '/how-we-work', '/about', '/contact'];
// The generated rules below include /services.html and /ar/services.html.
const nextConfig: NextConfig = {
  experimental: {globalNotFound: true},
  async redirects() {
    const generated = pages.flatMap((route) => {
      const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
      const arRoute = route === '/' ? '/ar' : `/ar${route}`;
      const arFile = route === '/' ? '/ar/index.html' : `/ar/${route.slice(1)}.html`;
      return [
        { source: `/${file}`, destination: route, permanent: true },
        { source: arFile, destination: arRoute, permanent: true },
      ];
    });
    const aiSolutionRedirects = [
      { source: '/ai-solutions.html', destination: '/ai-solutions', permanent: true },
      { source: '/ar/ai-solutions.html', destination: '/ar/ai-solutions', permanent: true },
    ];
    return [...aiSolutionRedirects, ...generated];
  },
};
export default nextConfig;
