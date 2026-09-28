import type { NextConfig } from "next";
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
      // The Adsterra Social Bar serves its creative over PLAIN HTTP (observed
      // fetching http://cdn.bakestubborn.com/.../img/1.jpg), so the exact
      // origin is listed alongside the https:// wildcard.
      "img-src 'self' https: data: blob: http://*.bakestubborn.com http://flushpersist.com",
      // Adsterra (popunder + Social Bar). Both are injected via next/script in
      // src/app/layout.tsx and cannot load without being allowlisted here, so
      // these entries are what make the tags actually work.
      //
      // The `*.profitableratecpmnetwork.com` wildcard covers the rotating
      // per-publisher subdomains (pl31279923/pl31279924.*) rather than pinning
      // one exact host that Adsterra can change. The other two are the
      // Social Bar's script origin and its iframe/stylesheet CDN
      // (srcDomain = //cdn.bakestubborn.com). The http:// entries exist only
      // because that creative is not served over TLS.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://res.cloudinary.com https://*.profitableratecpmnetwork.com https://portalfluently.com http://*.bakestubborn.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com http://fonts.googleapis.com https://*.bakestubborn.com http://*.bakestubborn.com",
      // The Social Bar's creative also pulls the Roboto webfont over plain HTTP
      // (http://fonts.gstatic.com), so http:// is needed here as well.
      "font-src 'self' https://fonts.gstatic.com http://fonts.gstatic.com",
      // XHR/beacon/pixel egress for ad serving + impression tracking.
      //
      // `https:` is intentionally broad here. The Adsterra Social Bar fetches
      // its config (sbar.json) and creative from a RANDOMLY-ROTATED domain on
      // every request. Six page loads of the same route in testing hit five
      // different hosts (zoologyfibre.com, realizationnewestfangs.com,
      // kettledroopingcontinuation.com, spendsdetachment.com,
      // workdeadlinededicate.com) with no public list of the pool, so a
      // domain allowlist makes the bar render blank on most page loads.
      //
      // The tradeoff: this directive no longer restricts which HTTPS hosts the
      // page may beacon/fetch to. Combined with the 'unsafe-inline' and
      // 'unsafe-eval' already present in script-src above, this CSP is a
      // defence-in-depth measure rather than a hard boundary.
      //
      // If the Social Bar is ever removed, restore a strict allowlist here.
      "connect-src 'self' https: http://*.bakestubborn.com",
      // Adsterra Social Bar renders its ad creative inside an iframe, and that
      // creative is served over plain HTTP.
      "frame-src 'self' https://*.bakestubborn.com http://*.bakestubborn.com",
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

export default nextConfig;
