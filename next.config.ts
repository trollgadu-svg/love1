import type { NextConfig } from "next";

const securityHeaders = [
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains; preload",
  },
  {
    key: "X-XSS-Protection",
    value: "1; mode=block",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  poweredByHeader: false,

  compress: true,

  images: {
    qualities: [70, 75],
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
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },

  async redirects() {
    return [
      { source: '/love-quotes', destination: '/quotes/romantic-love-quotes', permanent: true },
      { source: '/proposal-quotes', destination: '/quotes/love-proposal-quotes', permanent: true },
      { source: '/proposal-letters', destination: '/love-letters/proposal-love-letters', permanent: true },
      { source: '/travel/romantic-destinations/goa-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/mumbai-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/bangalore-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/maldives-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/love-tools/love-calculator', destination: '/love-games/love-calculator', permanent: true },
      { source: '/love-tools/attachment-style-quiz', destination: '/attachment-style-test', permanent: true },
      { source: '/quotes/wedding-quotes/1', destination: '/quotes/marriage-quotes/1', permanent: true },
      { source: '/gifts/romantic-gifts', destination: '/gifts', permanent: true },
    ];
  },
};

export default nextConfig;