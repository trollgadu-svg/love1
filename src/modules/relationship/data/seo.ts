/**
 * LoveVerse — Relationship Advice Hub
 * SEO system. Centralises Next.js Metadata builders and JSON-LD structured
 * data so every page ships consistent canonical URLs, Open Graph, Twitter
 * cards, and rich schema (Article, FAQPage, BreadcrumbList, Person, Image).
 *
 * This module is server-safe and has no React dependencies.
 */

import type { Metadata } from "next";
import { normalizeTitleForMetadata } from "@/lib/seo-utils";
import type { Article, BreadcrumbItem, Category, FAQ } from "../types";
import {
  HUB_BASE_PATH,
  HUB_DESCRIPTION,
  HUB_OG_IMAGE,
  HUB_URL,
  SITE_NAME,
  SITE_URL,
  hubUrl,
} from "../constants";
import { countWords, isoDate } from "../utils";

const OG_IMAGE_ABS = `${SITE_URL}${HUB_OG_IMAGE}`;

export const ORGANIZATION = {
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/logo.png`,
  },
  sameAs: [
    "https://www.myloveverse.com",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Metadata builders                                                   */
/* ------------------------------------------------------------------ */

interface BaseMetaInput {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  ogImageAlt?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authorName?: string;
  authorUrl?: string;
  articleSection?: string;
  tags?: string[];
  category?: string;
}

function absoluteUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;
}

export function buildArticleOgImageUrl(article: Article): string {
  return `${article.seo.canonical.replace(/\/$/, "")}/opengraph-image`;
}

/** Construct a full, consistent Next.js Metadata object. */
function buildMetadata(input: BaseMetaInput): Metadata {
  const image = absoluteUrl(input.ogImage ?? OG_IMAGE_ABS);
  const imageAlt = input.ogImageAlt ?? input.title;

  const normalizedTitle = normalizeTitleForMetadata(input.title, {
    appendBrand: true,
    // Keep the complete editorial title; display truncation belongs to the search engine.
    maxLength: Number.MAX_SAFE_INTEGER,
  });

  return {
    metadataBase: new URL(SITE_URL),
    title: normalizedTitle,
    description: input.description,
    keywords: input.keywords,
    applicationName: SITE_NAME,
    authors: input.authorName
      ? [{ name: input.authorName, url: input.authorUrl ?? `${SITE_URL}/about` }]
      : [{ name: `${SITE_NAME} Editorial Team`, url: `${SITE_URL}/about` }],
    creator: input.authorName ?? SITE_NAME,
    publisher: SITE_NAME,
    category: input.category,
    alternates: { canonical: input.canonical },
    openGraph: {
      title: normalizedTitle,
      description: input.description,
      url: input.canonical,
      siteName: SITE_NAME,
      type: input.type ?? "website",
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt, type: "image/png" }],
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
            authors: input.authorName ? [input.authorName] : undefined,
            section: input.articleSection,
            tags: input.tags,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: normalizedTitle,
      description: input.description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/** Metadata for the hub home page. */
export function buildHubMetadata(): Metadata {
  return buildMetadata({
    title: "Relationship Advice & Communication Tips | LoveVerse",
    description:
      "Find practical relationship guides on communication, trust, dating, boundaries and breakups. Browse by topic and choose a step to try together.",
    canonical: HUB_URL,
    ogImageAlt: "LoveVerse Relationship Advice Hub",
    keywords: [
      "relationship advice",
      "relationship advice for couples",
      "love advice",
      "communication tips",
      "dating advice",
      "relationship help",
      "trust issues",
      "breakup advice",
      "attachment styles",
      "healthy relationship advice",
      "red flags in relationships",
      "green flags in relationships",
      "relationship guide",
      "how to fix communication issues",
      "relationship tips",
    ],
    type: "website",
  });
}

/** Metadata for a category page. */
export function buildCategoryMetadata(category: Category): Metadata {
  return buildMetadata({
    title:
      category.metaTitle ?? `${category.name} Advice & Guides`,
    description: category.metaDescription ?? category.description,
    canonical: hubUrl.category(category.slug),
    ogImage: category.heroImage,
    ogImageAlt: `${category.name} — relationship advice`,
    keywords: [
      category.name.toLowerCase(),
      `${category.name.toLowerCase()} advice`,
      `${category.name.toLowerCase()} tips`,
      "relationship advice",
    ],
    type: "website",
  });
}

/** Metadata for an article page. */
export function buildArticleMetadata(article: Article): Metadata {
  const authorUrl = article.author.socialLinks?.website ?? `${SITE_URL}/about`;

  return buildMetadata({
    title: article.seo.title,
    description: article.seo.description,
    canonical: article.seo.canonical,
    ogImage:
      article.seo.ogImage === HUB_OG_IMAGE
        ? buildArticleOgImageUrl(article)
        : article.seo.ogImage,
    ogImageAlt: article.seo.ogImageAlt,
    keywords: article.seo.keywords,
    type: "article",
    publishedTime: isoDate(article.publishedAt),
    modifiedTime: isoDate(article.updatedAt),
    authorName: article.author.name,
    authorUrl,
    articleSection: article.category.name,
    tags: article.tags,
    category: article.category.name,
  });
}

/** SearchAction schema for the hub search bar. */
export function buildSearchActionSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_NAME} Relationship Advice`,
    url: HUB_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${HUB_URL}?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** CollectionPage schema for the hub home. */
export function buildCollectionSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LoveVerse Relationship Advice Hub",
    description: HUB_DESCRIPTION,
    url: HUB_URL,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD structured data                                             */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

/** BreadcrumbList schema from breadcrumb items. */
export function buildBreadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href.startsWith("http")
        ? item.href
        : `${SITE_URL}${item.href}`,
    })),
  };
}

/** FAQPage schema from a list of FAQs. */
export function buildFaqSchema(faqs: FAQ[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Person schema for an article author (E-E-A-T).
 *
 * Attribution policy: articles are written and reviewed by the LoveVerse
 * Editorial Team. We do not claim individual expert credentials we cannot
 * verify, so this emits an honest Organization attribution instead of a
 * fabricated Person profile.
 */
export function buildAuthorSchema(_article: Article): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse Editorial Team",
    url: `${SITE_URL}/about`,
    description:
      "The LoveVerse Editorial Team researches, writes, and reviews relationship guidance that is informational and educational, not a substitute for professional counseling.",
  };
}

/** Article schema with author, publisher, dates and image. */
export function buildArticleSchema(article: Article): JsonLd {
  const wordCount = countWords(article.content);
  const articleOgImage = buildArticleOgImageUrl(article);
  const featuredImage = absoluteUrl(article.featuredImage);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    image: {
      "@type": "ImageObject",
      url: articleOgImage,
      width: 1200,
      height: 630,
      caption: article.seo.ogImageAlt,
    },
    thumbnailUrl: featuredImage,
    datePublished: isoDate(article.publishedAt),
    dateModified: isoDate(article.updatedAt),
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: `${SITE_URL}/about`,
      description:
        "The LoveVerse Editorial Team researches, writes, and reviews relationship guidance that is informational and educational, not a substitute for professional counseling.",
    },
    publisher: ORGANIZATION,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.seo.canonical,
    },
    articleSection: article.category.name,
    keywords: article.seo.keywords.join(", "),
    wordCount,
    timeRequired: `PT${article.readingTime}M`,
    about: article.tags.map((tag) => ({ "@type": "Thing", name: tag })),
    ...(article.content.quickAnswer
      ? {
          mainEntity: {
            "@type": "Question",
            name: article.content.quickAnswer.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: article.content.quickAnswer.answer,
            },
          },
        }
      : {}),
    ...(article.factChecked
      ? {
          reviewedBy: {
            "@type": "Organization",
            name: article.factCheckedBy ?? SITE_NAME,
          },
        }
      : {}),
  };
}

/** WebSite schema with search action. */
export function buildWebsiteSchema(url?: string, description?: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE_NAME} Relationship Advice`,
    url: url ?? HUB_URL,
    description: description ?? HUB_DESCRIPTION,
    publisher: ORGANIZATION,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${HUB_URL}?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** CollectionPage schema for a category or hub page. */
export function buildCollectionPageSchema(
  name: string,
  description: string,
  url: string
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
}

/** Category-specific CollectionPage schema with articles. */
export function buildCategorySchema(
  category: Category,
  articles: Article[]
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.description,
    url: hubUrl.category(category.slug),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: HUB_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: articles.length,
      itemListElement: articles.map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: a.seo.canonical,
        name: a.title,
      })),
    },
  };
}

/** Helper to render a JSON-LD object as a serialised string for a script tag. */
export function jsonLdString(...schemas: JsonLd[]): string {
  const payload = schemas.length === 1 ? schemas[0] : schemas;
  return JSON.stringify(payload);
}

/** Standard breadcrumb trails. */
export const breadcrumbs = {
  hub(): BreadcrumbItem[] {
    return [
      { label: "Home", href: "/" },
      { label: "Relationship Advice", href: HUB_BASE_PATH },
    ];
  },
  category(category: Category): BreadcrumbItem[] {
    return [
      ...this.hub(),
      { label: category.name, href: `${HUB_BASE_PATH}/${category.slug}` },
    ];
  },
  article(article: Article): BreadcrumbItem[] {
    return [
      ...this.category(article.category),
      {
        label: article.title,
        href: `${HUB_BASE_PATH}/${article.category.slug}/${article.slug}`,
      },
    ];
  },
};
