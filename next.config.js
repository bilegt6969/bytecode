/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: process.cwd(),
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'see.fontimg.com' },
      { protocol: 'https', hostname: 'www.w3schools.com' },
      { protocol: 'https', hostname: 'www.windows11news.com' },
      { protocol: 'https', hostname: 'www.ui.dev' },
      { protocol: 'https', hostname: 'www.abcd.mn' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  // The service worker must never be served from a stale HTTP cache, or offline fixes would not reach learners.
  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          { key: 'Content-Type', value: 'application/javascript; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Content-Security-Policy', value: "default-src 'self'; script-src 'self'" },
        ],
      },
    ]
  },
  // Legacy lesson URLs (misspelled "cources") keep working permanently.
  async redirects() {
    return [
      { source: '/cources', destination: '/courses', permanent: true },
      { source: '/cources/python/:path*', destination: '/courses/python', permanent: true },
      { source: '/cources/cpp/:path*', destination: '/courses/cpp', permanent: true },
      { source: '/cources/csharp/:path*', destination: '/courses/csharp', permanent: true },
      // Empty stub page that was removed from the curriculum.
      { source: '/cources/javascript/js-number', destination: '/courses/javascript', permanent: true },
      { source: '/cources/:course(html|css|javascript)', destination: '/courses/:course', permanent: true },
      { source: '/cources/:course(html|css|javascript)/:lesson', destination: '/courses/:course/:lesson', permanent: true },
    ]
  },
  webpack: (config, { isServer }) => {
    // Handle Node.js built-in modules for browser compatibility
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        child_process: false,
        fs: false,
        path: false,
        os: false,
        crypto: false,
        stream: false,
        http: false,
        https: false,
        net: false,
        tls: false,
        zlib: false,
      };
    }
    
    // Handle node: protocol imports
    config.resolve.alias = {
      ...config.resolve.alias,
      'node:child_process': 'child_process',
      'node:fs': 'fs',
      'node:path': 'path',
      'node:os': 'os',
      'node:crypto': 'crypto',
      'node:stream': 'stream',
    };
    
    return config;
  },
};

module.exports = nextConfig;
  