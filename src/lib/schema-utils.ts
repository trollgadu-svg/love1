/**
 * LoveVerse Schema.org Structured Data Utilities
 * Provides factory functions for JSON-LD structured data
 */

export const SITE_URL = "https://myloveverse.com";
export const SITE_NAME = "LoveVerse";

/**
 * Organization Schema
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/LoveVerse.png`,
    description: "Create beautiful romantic proposal pages, love messages, anniversary surprises, and magical relationship memories.",
    sameAs: [],
  };
}

/**
 * WebSite Schema with SearchAction
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * WebApplication Schema for interactive tools
 */
export function webApplicationSchema(params: {
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    description: params.description,
    url: params.url,
    applicationCategory: params.applicationCategory || "LifestyleApplication",
    operatingSystem: params.operatingSystem || "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

/**
 * FAQPage Schema
 */
export function faqPageSchema(questions: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

/**
 * BreadcrumbList Schema
 */
export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

/**
 * Article Schema for blog/content pages
 */
export function articleSchema(params: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: `${SITE_URL}${params.url}`,
    image: params.image || `${SITE_URL}/og/loveverse-og.jpg`,
    datePublished: params.datePublished || new Date().toISOString(),
    dateModified: params.dateModified || new Date().toISOString(),
    author: {
      "@type": "Person",
      name: params.authorName || "LoveVerse Team",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/LoveVerse.png`,
      },
    },
  };
}

/**
 * Common breadcrumb paths used across the site
 */
export function getBreadcrumbs(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  const items: Array<{ name: string; url: string }> = [
    { name: "Home", url: "/" },
  ];

  let currentPath = "";
  for (const part of parts) {
    currentPath += `/${part}`;
    const name = part
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase())
      .replace(/\[.*?\]/g, "");
    items.push({ name, url: currentPath });
  }

  return breadcrumbSchema(items);
}