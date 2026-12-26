// To use a copy of the game running on this Mac: ESCAPE_ROOM_URL=http://localhost:3200
const ESCAPE_ROOM = process.env.ESCAPE_ROOM_URL || 'https://escape-room-eight-umber.vercel.app';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60,
    unoptimized: true,
  },
  // The escape room is its own project. It's shown here, under this site's address.
  async rewrites() {
    return ['/escape-room', '/escape-room/:path*'].map((source) => ({ source, destination: ESCAPE_ROOM + source }));
  },
  // The escape room post's first address
  async redirects() {
    return [{ source: '/writing/same-room-17-months-apart', destination: '/writing/its-fun-to-build-again', permanent: true }];
  },
  // Ensure all assets are served over HTTPS
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          }
        ],
      },
    ]
  },
};

module.exports = nextConfig;