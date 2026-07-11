/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    // Article images come from arbitrary third-party news sources at runtime,
    // so we allow any https host rather than an unbounded remotePatterns list.
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
  compress: true,
};

module.exports = nextConfig;
