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

  // Love Tools with different names
  "red-flag-test": "/og/relationship-compatibility-test.jpg",
  "love-bombing-test": "/og/relationship-compatibility-test.jpg",
  "love-language-quiz": "/og/relationship-compatibility-test.jpg",

  // Quotes
  "love-quotes": "/og/love-quotes.jpg",
  "anniversary-quotes": "/og/anniversary-quotes.jpg",
  "romantic-quotes": "/og/romantic-quotes.jpg",
  "romantic-love-quotes": "/og/romantic-quotes.jpg",
  "wedding-quotes": "/og/wedding-quotes.jpg",
  "relationship-quotes": "/og/relationship-quotes.jpg",
  "cute-love-quotes": "/og/love-quotes.jpg",
  "deep-love-quotes": "/og/love-quotes.jpg",
  "heart-touching-love-quotes": "/og/love-quotes.jpg",
  "short-love-quotes": "/og/love-quotes.jpg",
  "i-love-you-quotes": "/og/love-quotes.jpg",
  "good-morning-love-quotes": "/og/love-quotes.jpg",
  "long-distance-love-quotes": "/og/love-quotes.jpg",
  "sad-love-quotes": "/og/love-quotes.jpg",
  "soulmate-quotes": "/og/love-quotes.jpg",
  "friendship-love-quotes": "/og/love-quotes.jpg",
  "love-proposal-quotes": "/og/love-quotes.jpg",
  "missing-you-quotes": "/og/love-quotes.jpg",
  "funny-anniversary-quotes": "/og/anniversary-quotes.jpg",
  "short-anniversary-captions": "/og/anniversary-quotes.jpg",
  "instagram-anniversary-captions": "/og/anniversary-quotes.jpg",
  "quotes-for-husband": "/og/romantic-quotes.jpg",
  "quotes-for-wife": "/og/romantic-quotes.jpg",
  "instagram-captions": "/og/love-quotes.jpg",
  "marriage-quotes": "/og/marriage-category.jpg",
  "romantic-quotes-main": "/og/romantic-quotes.jpg",

  // Proposal pages
  "proposal-ideas": "/og/proposal-ideas.jpg",
  "proposal-ideas-main": "/og/proposal-ideas.jpg",
  "romantic-proposals": "/og/romantic-proposals.jpg",
  "beach-proposals": "/og/beach-proposals.jpg",
  "rooftop-proposals": "/og/rooftop-proposals.jpg",
  "adventure-proposals": "/og/romantic-proposals.jpg",
  "surprise-proposals": "/og/romantic-proposals.jpg",
  "destination-proposals": "/og/proposal-destinations.jpg",

  // Travel pages
  "romantic-destinations": "/og/romantic-destinations.jpg",
  "honeymoon-destinations": "/og/honeymoon-destinations.jpg",
  "proposal-destinations": "/og/proposal-destinations.jpg",
  "best-romantic-destinations": "/og/romantic-destinations.jpg",
  "best-honeymoon-destinations": "/og/honeymoon-destinations.jpg",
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

  // Gifts
  "gifts": "/og/home-og.jpg",
  "date-ideas": "/og/home-og.jpg",
  "love-games": "/og/home-og.jpg",
  "love-stories": "/og/home-og.jpg",
  "travel": "/og/home-og.jpg",
  "dashboard": "/og/loveverse-og.jpg",
  "my-proposals": "/og/loveverse-og.jpg",
  "faq": "/og/loveverse-og.jpg",
  "sitemap": "/og/loveverse-og.jpg",
  "login": "/og/loveverse-og.jpg",
  "register": "/og/loveverse-og.jpg",
  "privacy-policy": "/og/loveverse-og.jpg",
  "terms-and-conditions": "/og/loveverse-og.jpg",
  "disclaimer": "/og/loveverse-og.jpg",
  "share-your-story": "/og/loveverse-og.jpg",
  "contact-us-surprise": "/og/loveverse-og.jpg",
  "compare": "/og/home-og.jpg",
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
  const fullTitle = `${title} - LoveVerse`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    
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
    
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

/**
 * Create canonical URL
 */
export function getCanonical(path: string): string {
  return `${SITE_URL}/${path.replace(/^\//, "")}`;
}