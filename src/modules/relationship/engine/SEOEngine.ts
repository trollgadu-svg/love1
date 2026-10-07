import { Article, SEOData, BreadcrumbItem, TableOfContents, FAQ, QuickAnswer } from "@/modules/relationship/types";
import { buildTableOfContents, countWords } from "@/modules/relationship/utils";

export interface FullSEOData extends SEOData {
  datePublished: string;
  dateModified: string;
  authorName: string;
  authorCredentials: string;
  breadcrumbs: BreadcrumbItem[];
  tableOfContents: TableOfContents[];
  faqs: FAQ[];
  quickAnswer?: QuickAnswer;
  keyTakeaways?: string[];
  summary?: string;
  speakable: boolean;
  wordCount: number;
  internalLinks: { title: string; href: string }[];
  externalLinks: { url: string; title: string }[];
  relatedArticles: { title: string; href: string }[];
  schemaTypes: {
    article: boolean;
    faq: boolean;
    breadcrumb: boolean;
    organization: boolean;
    searchAction: boolean;
    speakable: boolean;
    webpage: boolean;
    image: boolean;
    author: boolean;
  };
}

export function generateFullSEO(article: Article): FullSEOData {
  const base = article.seo;
  const internalLinks = extractInternalLinks(article.content);
  const externalLinks = extractExternalLinks(article.content);
  const relatedArticles = article.relatedArticles
    .map((id) => {
      const related = getRelatedArticleById(id, article);
      if (related) {
        return {
          title: related.title,
          href: `/relationship-advice/${related.category.slug}/${related.slug}`,
        };
      }
      return null;
    })
    .filter(Boolean) as { title: string; href: string }[];

  return {
    ...base,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    authorName: article.author.name,
    authorCredentials: article.author.credentials,
    breadcrumbs: buildBreadcrumbs(article),
    tableOfContents: buildTableOfContents(article.content),
    faqs: article.content.faqs || [],
    quickAnswer: article.content.quickAnswer,
    keyTakeaways: article.content.keyTakeaways,
    summary: article.content.summary,
    speakable: true,
    wordCount: countWords(article.content),
    internalLinks,
    externalLinks,
    relatedArticles,
    schemaTypes: {
      article: base.schemaType === "Article",
      faq: (article.content.faqs?.length || 0) > 0,
      breadcrumb: true,
      organization: true,
      searchAction: true,
      speakable: true,
      webpage: true,
      image: true,
      author: true,
    },
  };
}

export function generateMetadata(seo: FullSEOData) {
  return {
    title: seo.title,
    description: seo.description,
    canonical: seo.canonical,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      siteName: "LoveVerse",
      images: [
        {
          url: seo.ogImage,
          alt: seo.ogImageAlt,
        },
      ],
      type: "article",
      publishedTime: seo.datePublished,
      modifiedTime: seo.dateModified,
      authors: [seo.authorName],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [seo.ogImage],
    },
  };
}

export function buildArticleSchema(seo: FullSEOData, articleId: string) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: seo.title,
    description: seo.description,
    image: seo.ogImage,
    datePublished: seo.datePublished,
    dateModified: seo.dateModified,
    author: {
      "@type": "Person",
      name: seo.authorName,
      description: seo.authorCredentials,
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      logo: {
        "@type": "ImageObject",
        url: "/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": seo.canonical,
    },
    speakable: seo.speakable
      ? {
          "@type": "SpeakableSpecification",
          xpath: ["//h1", "//p[contains(@class, 'quick-answer')]"],
        }
      : undefined,
    wordCount: seo.wordCount,
    inLanguage: "en-US",
  };

  if (seo.schemaTypes.faq && seo.faqs.length > 0) {
    schema["@type"] = ["Article", "FAQPage"];
    schema["mainEntity"] = seo.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    }));
  }

  return schema;
}

export function buildFAQSchema(faqs: FAQ[]) {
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

export function buildBreadcrumbSchema(breadcrumbs: BreadcrumbItem[], canonical: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href.startsWith("http")
        ? item.href
        : `https://www.myloveverse.com${item.href}`,
    })),
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    description: "The definitive authority on relationship advice, love guidance, and healthy relationships.",
    url: "https://www.myloveverse.com",
    logo: "https://www.myloveverse.com/logo.png",
    sameAs: [
      "https://twitter.com/loveverse",
      "https://instagram.com/loveverse",
      "https://facebook.com/loveverse",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@loveverse.com",
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    description: "Expert relationship advice, love guides, and healthy relationship tips.",
    url: "https://www.myloveverse.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };
}

function buildBreadcrumbs(article: Article): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Relationship Advice", href: "/relationship-advice" },
    { label: article.category.name, href: `/relationship-advice/${article.category.slug}` },
    { label: article.title, href: `/relationship-advice/${article.category.slug}/${article.slug}` },
  ];
  return items;
}

function extractInternalLinks(
  content: { sections: { content: string }[] }
): { title: string; href: string }[] {
  // Placeholder for internal link extraction logic
  return [];
}

function extractExternalLinks(
  content: { sections: { content: string }[] }
): { url: string; title: string }[] {
  // Placeholder for external link extraction logic
  return [];
}

function getRelatedArticleById(id: string, current: Article): Article | null {
  // Placeholder for related article lookup logic
  // In production this would query the data layer
  return null;
}

