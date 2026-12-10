import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are optimised once at build (scripts/optimize-images.mjs) and served as static files.
    // There is no /_next/image resizer on Cloudflare, so <Image> must point at the file itself.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
