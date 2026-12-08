/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      '/api/kits/[id]/download': ['./storage/kits/**/*'],
    },
  },
};

export default nextConfig;
