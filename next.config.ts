import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // Vercel's image-optimization quota is exhausted (402
    // OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED), so any image size not already
    // cached fails to load. Serve the static files directly instead.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
