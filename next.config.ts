import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";
import paginationRedirects from "./pagination-redirects.json";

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
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "img-src 'self' https: data: blob:",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://res.cloudinary.com https://www.googletagmanager.com https://prebid.revbid.net https://cmp.inmobi.com https://admd.ink https://scanner.openivt.io https://clicktrust.cc https://cdn.revbid.io https://securepubads.g.doubleclick.net https://play.revplay.io",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com http://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com http://fonts.gstatic.com",
      "connect-src 'self' https:",
      "frame-src 'self' https:",
      "media-src 'self' https:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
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

  // Enable experimental stale-while-revalidate for static pages
  // This improves caching behavior for static exports
  generateEtags: true,

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000, // 1 year cache for optimized images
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

  // Optimize bundle by excluding larger libraries from the server bundle
  // where they aren't needed
  serverExternalPackages: [],

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Cache static assets aggressively
      {
        source: "/:path*\\.(svg|png|jpg|jpeg|gif|webp|avif|ico)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*\\.(js|css)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*\\.(woff|woff2|ttf|otf|eot)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // HTML pages: short cache but allow stale while revalidating
      {
        source: "/:path*\\.html",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // Equivalent legacy paths verified against the full October GSC coverage export.
      { source: "/travel/bali-honeymoon-guide", destination: "/travel/honeymoon-destinations/bali-honeymoon-guide", permanent: true },
      { source: "/travel/venice-for-couples", destination: "/travel/romantic-destinations/venice-for-couples", permanent: true },
      { source: "/travel/santorini-romance-guide", destination: "/travel/romantic-destinations/santorini-romance-guide", permanent: true },
      { source: "/travel/romantic-destinations/munnar-for-couples", destination: "/travel/romantic-destinations/munnar-romance-guide", permanent: true },
      { source: "/travel/goa-proposal-guide", destination: "/travel/proposal-destinations/goa-proposal-guide", permanent: true },
      { source: "/proposal-ideas/beach-proposal-ideas", destination: "/proposal-ideas/beach-proposals", permanent: true },
      { source: "/proposal-ideas/marriage-proposal-ideas", destination: "/proposal-ideas", permanent: true },
      { source: "/proposal-ideas/home-proposals", destination: "/proposal-ideas/marriage-proposal-ideas-at-home", permanent: true },
      { source: "/proposal-ideas/budget-friendly-proposals", destination: "/proposal-ideas/low-budget-proposal-ideas", permanent: true },
      { source: "/quotes/romantic", destination: "/quotes/romantic-love-quotes", permanent: true },
      { source: "/faqs", destination: "/faq", permanent: true },

      // Exact-repeat curation removes these final pages; preserve their nearest collection destination.
      { source: '/quotes/quotes-for-wife/7', destination: '/quotes/quotes-for-wife/6', permanent: true },
      { source: '/quotes/short-anniversary-captions/5', destination: '/quotes/short-anniversary-captions/4', permanent: true },

      // Equivalent legacy URLs reported in the October 2026 GSC export.
      { source: '/terms', destination: '/terms-and-conditions', permanent: true },
      { source: '/date-night-ideas', destination: '/date-ideas/date-night-ideas', permanent: true },
      { source: '/love-tools/kiss-calculator', destination: '/love-tools/first-kiss-calculator', permanent: true },
      { source: '/about/editorial-team', destination: '/authors/loveverse-editorial-team', permanent: true },
      { source: '/gifts/gifts-for-girlfriend-Dating', destination: '/gifts/gifts-for-girlfriend', permanent: true },
      { source: '/gifts/proposal-gifts-Engagement', destination: '/gifts/proposal-gifts', permanent: true },
      { source: '/gifts/anniversary-gifts-Anniversary', destination: '/gifts/anniversary-gifts', permanent: true },
      { source: '/gifts/gifts-for-wife-Marriage', destination: '/gifts/gifts-for-wife', permanent: true },
      { source: '/gifts/luxury-romantic-gifts-Luxury', destination: '/gifts/luxury-romantic-gifts', permanent: true },
      { source: '/gifts/gifts-for-birthday', destination: '/gifts/birthday-gifts', permanent: true },
      { source: '/gifts/gifts-for-proposal', destination: '/gifts/proposal-gifts', permanent: true },
      { source: '/gifts/gifts-for-luxury', destination: '/gifts/luxury-romantic-gifts', permanent: true },

      { source: '/love-quotes', destination: '/quotes/romantic-love-quotes', permanent: true },
      { source: '/proposal-quotes', destination: '/quotes/love-proposal-quotes', permanent: true },
      { source: '/proposal-letters', destination: '/love-letters/proposal-love-letters', permanent: true },
      { source: '/soulmate-connection', destination: '/love-tools/soulmate-calculator', permanent: true },
      { source: '/marriage-quotes', destination: '/quotes/marriage-quotes', permanent: true },
      
      // Legacy honeymoon paths
      { source: '/honeymoon/:slug', destination: '/travel/honeymoon-destinations/:slug', permanent: true },
      { source: '/honeymoon', destination: '/travel/honeymoon-destinations', permanent: true },
      
      // Old travel route formats
      { source: '/travel/maldives-honeymoon-guide', destination: '/travel/honeymoon-destinations/maldives-honeymoon-guide', permanent: true },
      { source: '/travel/santorini-romantic-guide', destination: '/travel/romantic-destinations/santorini-romance-guide', permanent: true },
      { source: '/travel/bali-romantic-guide', destination: '/travel/romantic-destinations/bali-for-couples', permanent: true },
      { source: '/travel/paris-for-couples', destination: '/travel/romantic-destinations/paris-for-couples', permanent: true },
      
      // Stale romantic-destination guides
      { source: '/travel/romantic-destinations/goa-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/mumbai-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/bangalore-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/maldives-romance-guide', destination: '/travel/romantic-destinations', permanent: true },
      { source: '/travel/romantic-destinations/bali-romance', destination: '/travel/romantic-destinations/bali-for-couples', permanent: true },
      { source: '/travel/romantic-destinations/kashmir-romance', destination: '/travel/romantic-destinations/kashmir-for-couples', permanent: true },
      
      // Proposal destination redirects
      { source: '/travel/proposal-destinations/switzerland-proposal-guide', destination: '/travel/proposal-destinations/dubai-proposal-guide', permanent: true },
      { source: '/travel/proposal-destinations/bora-bora-proposal-guide', destination: '/travel/proposal-destinations/dubai-proposal-guide', permanent: true },
      { source: '/travel/proposal-destinations/andaman-proposal-guide', destination: '/travel/proposal-destinations/ooty-proposal-guide', permanent: true },
      
      // Love Tools redirects
      { source: '/love-tools/love-calculator', destination: '/love-games/love-calculator', permanent: true },
      { source: '/love-tools/attachment-style-quiz', destination: '/attachment-style-test', permanent: true },
      { source: '/love-tools/relationship-advice', destination: '/relationship-advice', permanent: true },
      { source: '/love-tools/marriage-advice', destination: '/relationship-advice/marriage', permanent: true },
      { source: '/love-tools/communication-tips', destination: '/relationship-advice', permanent: true },
      { source: '/love-tools/trust-building', destination: '/relationship-advice', permanent: true },
      { source: '/love-tools/couples-therapy', destination: '/relationship-advice', permanent: true },
      { source: '/love-tools/communication-style-test', destination: '/love-tools', permanent: true },
      { source: '/love-tools/anniversary-calculator', destination: '/love-tools', permanent: true },
      
      // Quote/Gift redirects
      { source: '/quotes/wedding-quotes/1', destination: '/quotes/marriage-quotes', statusCode: 301 },
      { source: '/gifts/romantic-gifts', destination: '/gifts', permanent: true },
      { source: '/gifts/experience-gifts-for-couples', destination: '/gifts/experience-gifts', permanent: true },
      
      // Other page redirects
      { source: '/wedding-planning', destination: '/gifts/wedding-gifts', permanent: true },
      { source: '/bedtime-stories', destination: '/love-stories', permanent: true },
      { source: '/reunion-ideas', destination: '/date-ideas', permanent: true },
      { source: '/date-ideas/virtual-date-ideas', destination: '/date-ideas', permanent: true },
      { source: '/love-stories/true-love-stories', destination: '/love-stories/real-love-stories', permanent: true },
      { source: '/love-tools/attachment-style-test', destination: '/attachment-style-test', permanent: true },      
      ...pageOneRedirects,
      ...paginationRedirects,
    ];
  },
};

export default function configureNext(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return nextConfig;

  return {
    ...nextConfig,
    // Development chunk URLs are reused across edits and server restarts.
    // Immutable caching here can mix an old client bundle with new server output.
    headers: async () => [{
      source: "/(.*)",
      headers: [...securityHeaders, { key: "Cache-Control", value: "no-store, max-age=0" }],
    }],
    experimental: { ...nextConfig.experimental, webpackMemoryOptimizations: true },
    webpack: (config) => {
      // Avoid large cache allocations on memory-constrained development machines.
      config.cache = false;
      config.parallelism = 1;
      return config;
    },
  };
}
