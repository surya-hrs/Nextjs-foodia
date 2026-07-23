/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    domains: ['api-foodia-staging.nuncorp.id'],
  },

  devIndicators: {
    buildActivity: false,
  },

  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://api-foodia-staging.nuncorp.id/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;