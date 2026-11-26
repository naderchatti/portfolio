import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // `/lab/` → out/lab/index.html, `/fr/lab/` → out/fr/lab/index.html: plain static files on Cloudflare Pages.
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
