import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.openai.com",
      },
    ],
    // Cloudinary already optimizes images, skip Next.js optimization
    // to avoid timeout errors on high-resolution images
    unoptimized: true,
  },
};

export default nextConfig;