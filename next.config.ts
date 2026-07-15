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

const quoteCollectionSlugs = [
  "anniversary-quotes",
  "cute-love-quotes",
  "deep-love-quotes",
  "friendship-love-quotes",
  "funny-anniversary-quotes",
  "good-morning-love-quotes",
  "heart-touching-love-quotes",
  "i-love-you-quotes",
  "instagram-anniversary-captions",
  "instagram-captions",
  "long-distance-love-quotes",
  "love-proposal-quotes",
  "marriage-quotes",
  "missing-you-quotes",
  "quotes-for-husband",
  "quotes-for-wife",
  "relationship-quotes",
  "romantic-love-quotes",
  "sad-love-quotes",
  "short-anniversary-captions",
  "short-love-quotes",
  "soulmate-quotes",
];

const messageCollectionSlugs = [
  "good-morning-messages",
  "good-night-messages",
  "love-messages",
  "romantic-messages",
  "miss-you-messages",
  "thinking-of-you-messages",
  "sorry-messages",
  "apology-messages",
  "thank-you-love-messages",
  "appreciation-messages",
  "long-distance-messages",
  "anniversary-messages",
  "wedding-anniversary-messages",
  "birthday-messages-for-boyfriend",
  "birthday-messages-for-girlfriend",
  "birthday-messages-for-husband",
  "birthday-messages-for-wife",
  "proposal-messages",
  "engagement-messages",
  "valentine-messages",
  "wedding-wishes",
  "marriage-wishes",
  "relationship-messages",
  "flirty-text-messages",
  "cute-text-messages",
  "emotional-love-messages",
  "deep-love-messages",
  "soulmate-messages",
  "i-love-you-messages",
  "good-luck-messages",
  "breakup-messages",
  "get-well-soon-love-messages",
  "congratulations-messages",
  "christmas-love-messages",
  "new-year-love-messages",
  "morning-texts-for-her",
  "morning-texts-for-him",
  "night-texts-for-her",
  "night-texts-for-him",
  "paragraphs-for-boyfriend",
  "paragraphs-for-girlfriend",
  "paragraphs-for-husband",
  "paragraphs-for-wife",
];

const pageOneRedirects = [
  ...quoteCollectionSlugs.map((slug) => ({
    source: `/quotes/${slug}/1`,
    destination: `/quotes/${slug}`,
    statusCode: 301,
  })),
  ...messageCollectionSlugs.map((slug) => ({
    source: `/messages/${slug}/1`,
    destination: `/messages/${slug}`,
    statusCode: 301,
  })),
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
      { source: '/quotes/wedding-quotes/1', destination: '/quotes/marriage-quotes', statusCode: 301 },
      { source: '/gifts/romantic-gifts', destination: '/gifts', permanent: true },
      ...pageOneRedirects,
    ];
  },
};

export default nextConfig;
