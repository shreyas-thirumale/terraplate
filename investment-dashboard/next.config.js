/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: '/api/proxy/:path*',
        destination: 'https://api.twelvedata.com/:path*',
      },
    ];
  },
};

module.exports = nextConfig;

