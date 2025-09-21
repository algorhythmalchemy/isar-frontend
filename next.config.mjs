/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  // Only use basePath in production
  ...(process.env.NODE_ENV === "production" && {
    basePath: "/login",
    assetPrefix: "/login",
  }),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
