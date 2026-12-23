/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 828, 1080, 1366, 1920],
    imageSizes: [96, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // optimised images cached for 30 days
  },
  experimental: { optimizePackageImports: ["react-icons", "framer-motion"] },
  async headers() {
    return [
      {
        // Static images: cache for a week, revalidate in the background.
        // (Rename a file if you need visitors to see a replacement immediately.)
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/resume/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, must-revalidate" }],
      },
    ];
  },
};
export default nextConfig;
