/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/AILIVE',
  assetPrefix: '/AILIVE/',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    typedRoutes: true,
  },
};

module.exports = nextConfig;
