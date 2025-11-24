/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  env: {
    TZ: "Asia/Bangkok",
  },
};

module.exports = nextConfig;
