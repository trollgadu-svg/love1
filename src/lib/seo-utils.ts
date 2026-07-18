/**
 * LoveVerse SEO Utilities
 * 
 * Reusable SEO configuration helpers for consistent meta tags,
 * Open Graph images, Twitter cards, and canonical URLs.
 */

import type { Metadata } from "next";

// Base URL
export const SITE_URL = "https://myloveverse.com";

// Branding
export const SITE_NAME = "LoveVerse";
export const SITE_TAGLINE = "Where Love Stories Begin";

// Default OG image (fallback)
export const DEFAULT_OG_IMAGE = "/og/loveverse-og.jpg";

// OG image mapping - filename to preferred OG image
export const OG_IMAGE_MAP: Record<string, string> = {
  // Core pages
  "home": "/og/home-og.jpg",
  "about": "/og/about-og.jpg",
  "contact": "/og/contact-og.jpg",
  "loveverse": "/og/loveverse-og.jpg",

  // Love Tools
  "love-calculator": "/og/love-calculator.jpg",
  "love-calc": "/og/love-calculator.jpg",
  "zodiac-compatibility": "/og/zodiac-compatibility.jpg",
  "zodiac-compatibility-calculator": "/og/zodiac-compatibility.jpg",
  "soulmate-calculator": "/og/soulmate-calculator.jpg",
  "relationship-compatibility-test": "/og/relationship-compatibility-test.jpg",
  "name-compatibility-calculator": "/og/name-compatibility-calculator.jpg",
  "love-language-quiz": "/og/love-language-quiz.jpg",
  "green-flag-test": "/og/green-flag-test.jpg",
  "red-flag-test": "/og/red-flag-test.jpg",
  "toxic-relationship-test": "/og/toxic-relationship-test.jpg",
  "love-bombing-test": "/og/love-bombing-test.jpg",

  // Quotes - dedicated images
  "love-quotes": "/og/quotes/romantic-love-quotes.jpg",
  "anniversary-quotes": "/og/anniversary-quotes.jpg",
  "romantic-quotes": "/og/romantic-quotes.jpg",
  "romantic-love-quotes": "/og/romantic-quotes.jpg",
  "wedding-quotes": "/og/wedding-quotes.jpg",
  "relationship-quotes": "/og/relationship-quotes.jpg",
  "cute-love-quotes": "/og/cute-love-quotes.jpg",
  "deep-love-quotes": "/og/deep-love-quotes.jpg",
  "heart-touching-love-quotes": "/og/heart-touching-quotes.jpg",
  "short-love-quotes": "/og/short-love-quotes.jpg",
  "i-love-you-quotes": "/og/i-love-you-quotes.jpg",
  "good-morning-love-quotes": "/og/good-morning-quotes.jpg",
  "long-distance-love-quotes": "/og/long-distance-quotes.jpg",
  "sad-love-quotes": "/og/sad-love-quotes.jpg",
  "soulmate-quotes": "/og/soulmate-quotes.jpg",
  "friendship-love-quotes": "/og/friendship-love-quotes.jpg",
  "love-proposal-quotes": "/og/love-proposal-quotes.jpg",
  "missing-you-quotes": "/og/missing-you-quotes.jpg",
  "funny-anniversary-quotes": "/og/funny-anniversary-quotes.jpg",
  "short-anniversary-captions": "/og/short-anniversary-captions.jpg",
  "instagram-anniversary-captions": "/og/anniversary-quotes.jpg",
  "instagram-captions": "/og/instagram-captions.jpg",
  "quotes-for-husband": "/og/quotes-for-husband.jpg",
  "quotes-for-wife": "/og/quotes-for-wife.jpg",
  "marriage-quotes": "/og/quotes/marriage-quotes.jpg",
  "romantic-quotes-main": "/og/romantic-quotes-main.jpg",

  // Proposal pages
  "proposal-ideas": "/og/proposal-ideas.jpg",
  "proposal-ideas-main": "/og/proposal-ideas.jpg",
  "romantic-proposals": "/og/romantic-proposals.jpg",
  "beach-proposals": "/og/beach-proposals.jpg",
  "rooftop-proposals": "/og/rooftop-proposals.jpg",
  "adventure-proposals": "/og/adventure-proposals.jpg",
  "surprise-proposals": "/og/surprise-proposals.jpg",
  "destination-proposals": "/og/destination-proposals.jpg",

  // Travel pages
  "romantic-destinations": "/og/romantic-destinations.jpg",
  "honeymoon-destinations": "/og/travel/honeymoon-destinations-destinations.jpg",
  "proposal-destinations": "/og/proposal-destinations.jpg",
  "best-romantic-destinations": "/og/best-romantic-destinations.jpg",
  "best-honeymoon-destinations": "/og/best-honeymoon-destinations.jpg",
  "best-proposal-destinations": "/og/proposal-destinations.jpg",

  // Categories
  "communication-category": "/og/communication-category.jpg",
  "dating-category": "/og/dating-category.jpg",
  "marriage-category": "/og/marriage-category.jpg",
  "anniversary-category": "/og/anniversary-category.jpg",
  "communication": "/og/communication-category.jpg",
  "dating": "/og/dating-category.jpg",
  "marriage": "/og/marriage-category.jpg",
  "anniversary": "/og/anniversary-category.jpg",

  // Date Ideas
  "date-ideas": "/og/date-ideas.jpg",
  "date-ideas-mumbai": "/og/date-ideas-mumbai.jpg",
  "date-ideas-delhi": "/og/date-ideas-delhi.jpg",
  "date-ideas-bangalore": "/og/date-ideas-bangalore.jpg",
  "date-ideas-hyderabad": "/og/date-ideas-hyderabad.jpg",
  "date-ideas-goa": "/og/date-ideas-goa.jpg",

  // Attachment Style
  "attachment-style-test": "/og/attachment-style-test.jpg",
  "attachment-style": "/og/attachment-style-test.jpg",
  "secure": "/og/attachment-style-test.jpg",
  "anxious": "/og/attachment-style-test.jpg",
  "avoidant": "/og/attachment-style-test.jpg",
  "fearful-avoidant": "/og/attachment-style-test.jpg",

  // Gifts / Games / Stories
  "gifts": "/og/gifts.jpg",
  "love-games": "/og/love-games.jpg",
  "couple-quiz": "/og/couple-quiz.jpg",
  "would-you-rather-couples": "/og/would-you-rather.jpg",
  "would-you-rather-couples-funny": "/og/would-you-rather-funny.jpg",
  "would-you-rather-couples-romantic": "/og/would-you-rather-romantic.jpg",
  "would-you-rather-couples-deep": "/og/would-you-rather-deep.jpg",
  "would-you-rather-couples-spicy": "/og/would-you-rather-spicy.jpg",
  "would-you-rather-couples-long-distance": "/og/would-you-rather-long-distance.jpg",
  "would-you-rather-couples-married": "/og/would-you-rather-married.jpg",
  "would-you-rather-new-couples": "/og/would-you-rather-new-couples.jpg",
  "love-stories": "/og/love-stories.jpg",
  "travel": "/og/loveverse-og.jpg",
  "dashboard": "/og/loveverse-og.jpg",
  "my-proposals": "/og/loveverse-og.jpg",

  // Utility pages
  "faq": "/og/faq.jpg",
  "sitemap": "/og/sitemap.jpg",
  "login": "/og/login.jpg",
  "register": "/og/register.jpg",
  "privacy-policy": "/og/privacy-policy.jpg",
  "terms-and-conditions": "/og/terms.jpg",
  "disclaimer": "/og/disclaimer.jpg",
  "share-your-story": "/og/share-your-story.jpg",
  "contact-us-surprise": "/og/contact-og.jpg",
  "compare": "/og/loveverse-og.jpg",
  "proposal-page": "/og/loveverse-og.jpg",
};

/**
 * Get the appropriate OG image for a given path
 */
export function getOgImage(pathname: string): string {
  // Remove leading/trailing slashes and split
  const parts = pathname.replace(/^\//, "").replace(/\/$/, "").split("/");
  
  // Check specific path first
  const fullPath = parts.join("-").replace(/\[.*?\]/g, "").replace(/--/g, "-").replace(/^-|-$/g, "");
  if (fullPath && OG_IMAGE_MAP[fullPath]) {
    return OG_IMAGE_MAP[fullPath];
  }
  
  // Check first segment
  if (parts[0] && OG_IMAGE_MAP[parts[0]]) {
    return OG_IMAGE_MAP[parts[0]];
  }
  
  return DEFAULT_OG_IMAGE;
}

/**
 * Create SEO metadata with OG and Twitter images
 */
function stripBrandSuffix(title: string): string {
  return title
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\s*(?:\||-|–|—)\s*(?:LoveVerse|myloveverse)\s*$/i, "")
    .replace(/\s+(?:LoveVerse|myloveverse)\s*$/i, "")
    .trim();
}

export function normalizeTitleForMetadata(
  title: string,
  options: { appendBrand?: boolean; maxLength?: number } = {}
): string {
  const { appendBrand = false, maxLength = 60 } = options;

  let normalized = stripBrandSuffix(title);
  if (!normalized) {
    return SITE_NAME;
  }

  if (appendBrand && !/loveverse/i.test(normalized)) {
    normalized = `${normalized} | ${SITE_NAME}`;
  }

  if (normalized.length > maxLength) {
    const trimmed = normalized.slice(0, maxLength).trim();
    const cutoff = trimmed.lastIndexOf(" ");
    normalized = cutoff > 20 ? trimmed.slice(0, cutoff) : trimmed;
  }

  return normalized;
}

export function createSEOMetadata(params: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  canonical?: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const { 
    title, 
    description, 
    path, 
    ogImage, 
    canonical,
    keywords = [],
    type = "website"
  } = params;

  const imageUrl = ogImage || getOgImage(path);
  const canonicalUrl = canonical || `${SITE_URL}/${path.replace(/^\//, "")}`;
  const normalizedTitle = normalizeTitleForMetadata(title);
  const fullTitle = normalizeTitleForMetadata(title, { appendBrand: true });

  return {
    metadataBase: new URL(SITE_URL),
    title: normalizedTitle,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    
    openGraph: {
      title: fullTitle,
      description,
      type,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function getCanonical(path: string): string {
  return `${SITE_URL}/${path.replace(/^\//, "")}`;
}

export function buildPaginationCanonicalUrl(basePath: string, page: number | string): string {
  const normalizedPage = Number(page);

  if (!Number.isFinite(normalizedPage) || normalizedPage <= 1) {
    return `${SITE_URL}${basePath}`;
  }

  return `${SITE_URL}${basePath}/${normalizedPage}`;
}

/**
 * Get optimized SEO title from seo-top-titles.json
 * 
 * This function loads the pre-optimized titles from the JSON file
 * that was generated by the CTR optimization process.
 * 
 * @param filePath - The absolute path to the current file (e.g., __filename or use new URL(import.meta.url).pathname)
 * @returns The optimized title, or null if not found
 * 
 * @example
 * // In a page component:
 * import { getSEOTitle } from '@/lib/seo-utils';
 * 
 * export const metadata = {
 *   title: getSEOTitle(__filename) || "Default Title | LoveVerse"
 * };
 */
export function getSEOTitle(filePath: string): string | null {
  try {
    // Normalize the file path - handle both forward and backslashes
    const normalizedPath = filePath.replace(/\\/g, "/");
    
    // Try to require the JSON file
    // This will be processed at build time in Next.js
    const seoData = require('../../seo-top-titles.json');
    
    if (!seoData.titles || !Array.isArray(seoData.titles)) {
      console.warn('[getSEOTitle] Invalid seo-top-titles.json format');
      return null;
    }
    
    // Find the matching title by file path
    const entry = seoData.titles.find((item: any) => {
      const titleFilePath = item.file.replace(/\\/g, "/");
      // Match if the file path ends with the same segments
      return normalizedPath.endsWith(titleFilePath) || titleFilePath.endsWith(normalizedPath);
    });
    
    if (entry && entry.title) {
      return entry.title;
    }
    
    return null;
  } catch (error) {
    console.warn('[getSEOTitle] Error loading optimized titles:', error);
    return null;
  }
}