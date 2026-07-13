import type { LoveStory, FAQItem } from "@/types/loveStories";
import type { DateIdea } from "@/types/dateIdea";

const BASE_URL = "https://myloveverse.com";
const SITE_NAME = "LoveVerse";
const ORGANIZATION_NAME = "LoveVerse";
const ORGANIZATION_URL = "https://myloveverse.com";
const LOGO_URL = "https://myloveverse.com/logo.png";
const SAME_AS = [
  "https://instagram.com/myloveverseofficial",
  "https://pinterest.com/myloveverseofficial",
  "https://facebook.com/myloveverse",
];

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

function buildStoryUrl(slug: string): string {
  return `${BASE_URL}/love-stories/${slug}`;
}

function buildStoryImage(image: string): string {
  if (image.startsWith("http")) return image;
  return `${BASE_URL}${image}`;
}

/* ------------------------------------------------------------------ */
/*  ORGANIZATION                                                       */
/* ------------------------------------------------------------------ */

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: ORGANIZATION_NAME,
    url: ORGANIZATION_URL,
    logo: LOGO_URL,
    description:
      "Discover real love stories, romantic stories, soulmate journeys and emotional memories.",
    sameAs: SAME_AS,
  };
}

/* ------------------------------------------------------------------ */
/*  WEB SITE                                                           */
/* ------------------------------------------------------------------ */

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: BASE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/* ------------------------------------------------------------------ */
/*  ARTICLE                                                            */
/* ------------------------------------------------------------------ */

export function buildArticleSchema(story: LoveStory) {
  const storyUrl = buildStoryUrl(story.slug);
  const imageUrl = buildStoryImage(story.image);
  const datePublished = story.datePublished ?? "2026-06-01";
  const dateModified = story.dateModified ?? new Date().toISOString().split("T")[0];
  const wordCount = story.wordCount ?? estimateWordCount(story);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.seoDescription,
    image: imageUrl,
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: `${BASE_URL}/authors/loveverse-editorial-team`,
    },
    editor: {
      "@type": "Person",
      name: "LoveVerse Editorial Team",
    },
    reviewer: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION_NAME,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
    datePublished,
    dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": storyUrl,
    },
    wordCount,
    timeRequired: story.readingTime,
    articleSection: story.category,
    inLanguage: "en-US",
    isAccessibleForFree: true,
    keywords: buildKeywords(story),
    about: {
      "@type": "Thing",
      name: story.category,
    },
    mentions: story.tags?.map((tag) => ({
      "@type": "Thing",
      name: tag,
    })) ?? [],
  };
}

/* ------------------------------------------------------------------ */
/*  WEB PAGE                                                           */
/* ------------------------------------------------------------------ */

export function buildWebPageSchema(story: LoveStory) {
  const storyUrl = buildStoryUrl(story.slug);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": storyUrl,
    url: storyUrl,
    name: story.title,
    description: story.seoDescription,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
    },
    about: {
      "@type": "Thing",
      name: story.category,
    },
    mainEntity: {
      "@type": "Article",
      headline: story.title,
    },
  };
}

/* ------------------------------------------------------------------ */
/*  BREADCRUMB LIST                                                    */
/* ------------------------------------------------------------------ */

export function buildBreadcrumbSchema(story: LoveStory) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Love Stories",
        item: `${BASE_URL}/love-stories`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: story.title,
        item: buildStoryUrl(story.slug),
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/*  ITEM LIST (Related Stories)                                        */
/* ------------------------------------------------------------------ */

export function buildItemListSchema(
  stories: LoveStory[],
  name: string = "Related Love Stories"
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: stories.length,
    itemListElement: stories.map((s, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: s.title,
      url: buildStoryUrl(s.slug),
      image: buildStoryImage(s.image),
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  FAQ PAGE                                                           */
/* ------------------------------------------------------------------ */

export function buildFAQPageSchema(faqItems: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/* ------------------------------------------------------------------ */
/*  IMAGE OBJECT                                                       */
/* ------------------------------------------------------------------ */

export function buildImageObjectSchema(
  url: string,
  caption: string,
  author: string = "LoveVerse",
  representativeOfPage: boolean = false
) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    url: buildStoryImage(url),
    caption,
    description: caption,
    author: {
      "@type": "Organization",
      name: author,
    },
    ...(representativeOfPage ? { representativeOfPage: "True" } : {}),
  };
}

/* ------------------------------------------------------------------ */
/*  SPEAKABLE SPECIFICATION                                            */
/* ------------------------------------------------------------------ */

export function buildSpeakableSpecification() {
  return {
    "@context": "https://schema.org",
    "@type": "SpeakableSpecification",
    cssSelector: [
      "h1",
      ".drop-cap",
    ],
  };
}

/* ------------------------------------------------------------------ */
/*  DATE IDEA SCHEMA BUILDERS                                         */
/* ------------------------------------------------------------------ */

function buildDateIdeaUrl(slug: string): string {
  return `${BASE_URL}/date-ideas/${slug}`;
}

export function buildDateIdeaArticleSchema(idea: DateIdea) {
  const url = buildDateIdeaUrl(idea.slug);
  const imageUrl = idea.image.startsWith("http") ? idea.image : `${BASE_URL}${idea.image}`;
  const datePublished = "2026-06-01";
  const dateModified = new Date().toISOString().split("T")[0];

  return {
    "@type": "Article",
    headline: idea.seoTitle,
    description: idea.seoDescription,
    image: imageUrl,
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: `${BASE_URL}/authors/loveverse-editorial-team`,
    },
    editor: {
      "@type": "Person",
      name: "LoveVerse Editorial Team",
    },
    reviewer: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION_NAME,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
    datePublished,
    dateModified,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    articleSection: "Date Ideas",
    inLanguage: "en-US",
    isAccessibleForFree: true,
    keywords: buildDateIdeaKeywords(idea),
    about: {
      "@type": "Thing",
      name: "Date Ideas",
    },
  };
}

export function buildDateIdeaWebPageSchema(idea: DateIdea) {
  const url = buildDateIdeaUrl(idea.slug);

  return {
    "@type": "WebPage",
    "@id": url,
    url,
    name: idea.seoTitle,
    description: idea.seoDescription,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: BASE_URL,
    },
    about: {
      "@type": "Thing",
      name: "Date Ideas",
    },
    mainEntity: {
      "@type": "Article",
      headline: idea.seoTitle,
    },
  };
}

export function buildDateIdeaBreadcrumbSchema(idea: DateIdea) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Date Ideas",
        item: `${BASE_URL}/date-ideas`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: idea.title,
        item: buildDateIdeaUrl(idea.slug),
      },
    ],
  };
}

export function buildDateIdeaFAQPageSchema(faqs: DateIdea["faqs"]) {
  if (!faqs || faqs.length === 0) return null;
  return {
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

export function buildDateIdeaImageObjectSchema(idea: DateIdea) {
  const imageUrl = idea.image.startsWith("http") ? idea.image : `${BASE_URL}${idea.image}`;
  return {
    "@type": "ImageObject",
    url: imageUrl,
    caption: idea.title,
    description: idea.seoDescription,
    author: {
      "@type": "Organization",
      name: "LoveVerse",
    },
    representativeOfPage: "True",
  };
}

export function buildDateIdeaGraphSchema(
  idea: DateIdea,
  options?: { includeOrganization?: boolean; includeWebsite?: boolean; includeSpeakable?: boolean }
) {
  const graph: Record<string, unknown>[] = [];

  // Article
  graph.push(buildDateIdeaArticleSchema(idea));

  // WebPage
  graph.push(buildDateIdeaWebPageSchema(idea));

  // BreadcrumbList
  graph.push(buildDateIdeaBreadcrumbSchema(idea));

  // FAQPage
  const faqSchema = buildDateIdeaFAQPageSchema(idea.faqs);
  if (faqSchema) graph.push(faqSchema);

  // ImageObject
  graph.push(buildDateIdeaImageObjectSchema(idea));

  // Organization
  if (options?.includeOrganization !== false) {
    graph.push(buildOrganizationSchema());
  }

  // WebSite
  if (options?.includeWebsite !== false) {
    graph.push(buildWebSiteSchema());
  }

  // SpeakableSpecification
  if (options?.includeSpeakable !== false) {
    graph.push(buildSpeakableSpecification());
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function buildDateIdeaKeywords(idea: DateIdea): string[] {
  const base = [
    idea.title,
    `${idea.title} for couples`,
    `romantic ${idea.title}`,
    "date ideas for couples",
    "romantic date ideas",
    "luxury date ideas",
    "anniversary date ideas",
    "romantic experiences",
    "couple activities",
    "romantic getaways",
  ];

  const slugWords = idea.slug
    .split("-")
    .filter((w) => w.length > 3 && !["that", "with", "this", "from", "the", "and"].includes(w));
  if (slugWords.length > 0) {
    base.push(...slugWords);
  }

  return [...new Set(base)];
}

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */

function buildKeywords(story: LoveStory): string[] {
  const base = [
    story.title,
    `${story.category} story`,
    "love story",
    "romantic story",
    "real relationship story",
    "soulmate story",
  ];

  if (story.tags) {
    base.push(...story.tags);
  }

  if (story.category.toLowerCase().includes("college")) {
    base.push("college romance story");
  }
  if (story.category.toLowerCase().includes("proposal")) {
    base.push("proposal story");
  }
  if (story.category.toLowerCase().includes("long distance")) {
    base.push("long distance love story");
  }
  if (story.category.toLowerCase().includes("heartbreak")) {
    base.push("emotional love story");
  }

  // Add slug-based keywords
  const slugWords = story.slug
    .split("-")
    .filter((w) => w.length > 3 && !["that", "with", "this", "from"].includes(w));
  if (slugWords.length > 0) {
    base.push(...slugWords);
  }

  return [...new Set(base)];
}

function estimateWordCount(story: LoveStory): number {
  if (!story.sections) return 0;
  return story.sections.reduce((count, section) => {
    const words = section.content
      ? section.content.split(/\s+/).filter(Boolean).length
      : 0;
    return count + words;
  }, 0);
}