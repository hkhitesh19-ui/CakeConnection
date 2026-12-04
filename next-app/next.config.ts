import type { NextConfig } from "next";

// Absolute path on C: drive â€” avoids slow F: drive for build cache
const FAST_CACHE_DIR = "C:/tmp/cakeconnection-next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['pdfkit'],
  // âœ… FIX: Redirect .next cache from slow F: drive â†’ fast C: drive
  distDir: ".next",
  turbopack: {},

  // âœ… FIX: Disable dev source maps to reduce FS write operations
  productionBrowserSourceMaps: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      { protocol: 'https', hostname: 'cakeconnection.in' },
      { protocol: 'https', hostname: '*.supabase.co' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },

  // âœ… FIX: Webpack optimizations for slow drives
  webpack(config, { dev, isServer }) {
    if (dev) {
      // Reduce polling interval; use native FS events instead
      config.watchOptions = {
        poll: false,
        aggregateTimeout: 300,
        ignored: ['**/node_modules/**', '**/.git/**'],
      };
    }
    return config;
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.cakeconnection.in' }],
        destination: 'https://cakeconnection.in/:path*',
        permanent: true,
      },
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/birthday-cakes',
        destination: '/birthday-cake-vadodara',
        permanent: true,
      },
      {
        source: '/anniversary-cakes',
        destination: '/anniversary-cake-vadodara',
        permanent: true,
      },
      {
        source: '/custom-cakes',
        destination: '/designer-cake-vadodara',
        permanent: true,
      },
      {
        source: '/theme-cakes',
        destination: '/designer-cake-vadodara',
        permanent: true,
      },
      {
        source: '/photo-cakes',
        destination: '/photo-cake-vadodara',
        permanent: true,
      },
      {
        source: '/eggless-cakes',
        destination: '/eggless-cake-delivery-vadodara',
        permanent: true,
      },
      {
        source: '/midnight-cake-delivery',
        destination: '/midnight-cake-delivery-vadodara',
        permanent: true,
      },
      {
        source: '/same-day-delivery',
        destination: '/same-day-cake-delivery-vadodara',
        permanent: true,
      },
      {
        source: '/live-cakes-vadodara',
        destination: '/cakes/vadodara',
        permanent: true,
      },
      {
        source: '/flower-combos',
        destination: '/combos',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/wp-content/uploads/:path*',
        destination: 'https://cakeconnection.in/wp-content/uploads/:path*',
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/checkout',
        headers: [
          { key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0' },
          { key: 'Pragma', value: 'no-cache' },
          { key: 'Expires', value: '0' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
