import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";
import type { LoveStory, FAQItem } from "@/types/loveStories";

import { realLoveStories } from "../data/realLoveStories";
import { heartbreakStories } from "../data/heartbreakStories";
import { emotionalStories } from "../data/emotionalStories";
import { romanticLoveStories } from "../data/romanticLoveStories";
import { proposalStories } from "../data/proposalStories";
import { soulmateStories } from "../data/soulmateStories";
import { collegeLoveStories } from "../data/collegeLoveStories";
import { longDistanceStories } from "../data/longDistanceStories";

import EditorialHero from "@/components/editorial/EditorialHero";
import BreadcrumbNav from "@/components/editorial/BreadcrumbNav";
import EditorialStoryContent from "@/components/editorial/EditorialStoryContent";
import LuxuryQuote from "@/components/editorial/LuxuryQuote";
import EditorialGallery from "@/components/editorial/EditorialGallery";
import LoveLesson from "@/components/editorial/LoveLesson";
import DestinationShowcase from "@/components/editorial/DestinationShowcase";
import MinimalRelatedArticles from "@/components/editorial/MinimalRelatedArticles";
import LuxuryCTA from "@/components/editorial/LuxuryCTA";
import FAQSection from "@/components/editorial/FAQSection";
import InternalLinksHub from "@/components/editorial/InternalLinksHub";
import AuthorSection from "@/components/editorial/AuthorSection";
import ShareSection from "@/components/editorial/ShareSection";
import PrevNextNav from "@/components/editorial/PrevNextNav";
import ReferencesSection from "@/components/editorial/ReferencesSection";
import StoryIntroduction from "@/components/editorial/StoryIntroduction";
import StoryThemes from "@/components/editorial/StoryThemes";
import EditorialNote from "@/components/editorial/EditorialNote";
import EmotionalIntensity from "@/components/editorial/EmotionalIntensity";
import EmotionGroupedRelated from "@/components/editorial/EmotionGroupedRelated";

import {
  getRelatedStories,
  extractSampleQuote,
  buildGalleryImages,
  generateLoveLessons,
  generateStoryFAQs,
  getStoryNavigation,
} from "@/lib/story-helpers";

import {
  buildArticleSchema,
  buildWebPageSchema,
  buildBreadcrumbSchema,
  buildItemListSchema,
  buildFAQPageSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildSpeakableSpecification,
  buildImageObjectSchema,
} from "@/lib/schema-builders";

export const dynamicParams = false;

const BASE_URL = "https://www.myloveverse.com";

/* ------------------------------------------------------------------ */
/*  ALL STORIES                                                        */
/* ------------------------------------------------------------------ */

const loveStories: LoveStory[] = [
  ...realLoveStories,
  ...heartbreakStories,
  ...emotionalStories,
  ...romanticLoveStories,
  ...proposalStories,
  ...soulmateStories,
  ...collegeLoveStories,
  ...longDistanceStories,
];

/* ------------------------------------------------------------------ */
/*  STATIC PARAMS                                                      */
/* ------------------------------------------------------------------ */

export async function generateStaticParams() {
  return loveStories.map((story) => ({
    slug: story.slug,
  }));
}

/* ------------------------------------------------------------------ */
/*  SEO METADATA — Full EEAT                                          */
/* ------------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const story = loveStories.find(
    (item: LoveStory) => item.slug === slug
  );

  if (!story) {
    return {};
  }

  const url = `${BASE_URL}/love-stories/${story.slug}`;
  const imageUrl = story.image.startsWith("http")
    ? story.image
    : `${BASE_URL}${story.image}`;

  const datePublished = story.datePublished;
  const dateModified = story.dateModified ?? datePublished;

  const categoryLower = story.category.toLowerCase();

  const categoryKeywords: string[] = [];

  if (categoryLower.includes("heartbreak")) {
    categoryKeywords.push(
      "heartbreak story",
      "real heartbreak story",
      "sad love story",
      "breakup story",
      "emotional breakup story",
      "healing after heartbreak",
      "relationship breakup",
      "moving on story",
      "lost love story",
      "painful love story",
      "breakup recovery story",
      "heartbreak recovery",
      "emotional healing story",
      "crying love story",
      "heartbreaking story"
    );
  } else if (categoryLower.includes("emotional")) {
    categoryKeywords.push(
      "emotional love story",
      "touching love story",
      "deep connection story",
      "heartfelt story",
      "emotional romance story",
      "sad love story",
      "heart-touching story",
      "emotional journey story",
      "love story that makes you cry",
      "emotional relationship story",
      "soul touching story",
      "heartbreaking emotional story"
    );
  } else if (categoryLower.includes("college")) {
    categoryKeywords.push(
      "college love story",
      "campus romance story",
      "university love story",
      "first love story",
      "student romance story",
      "college relationship story",
      "young love story",
      "college sweetheart story",
      "campus love story",
      "academic romance story"
    );
  } else if (categoryLower.includes("long distance")) {
    categoryKeywords.push(
      "long distance love story",
      "LDR story",
      "distance relationship story",
      "love across miles",
      "long distance romance story",
      "separation love story",
      "long distance couple story",
      "miles apart love story",
      "long distance relationship story",
      "reunion love story"
    );
  } else if (categoryLower.includes("proposal")) {
    categoryKeywords.push(
      "proposal story",
      "engagement story",
      "marriage proposal story",
      "romantic proposal story",
      "engagement journey story",
      "wedding proposal story",
      "surprise proposal story",
      "love proposal story",
      "forever moment story",
      "saying yes story"
    );
  } else if (categoryLower.includes("soulmate")) {
    categoryKeywords.push(
      "soulmate story",
      "destiny love story",
      "twin flame story",
      "forever love story",
      "soulmate connection story",
      "meant to be story",
      "romantic destiny story",
      "soulmate journey story",
      "eternal love story",
      "destined love story"
    );
  } else if (categoryLower.includes("romantic")) {
    categoryKeywords.push(
      "romantic love story",
      "passionate love story",
      "romance story",
      "romantic relationship story",
      "true romance story",
      "romantic couple story",
      "heartfelt romance story",
      "romantic journey story",
      "beautiful love story",
      "romantic connection story"
    );
  } else {
    categoryKeywords.push(
      "real love story",
      "true love story",
      "authentic relationship story",
      "real romance story",
      "genuine love story",
      "real couple story",
      "true relationship story",
      "real life love story",
      "authentic love story",
      "real romantic story"
    );
  }

  const keywords = [
    story.title,
    `${story.category} story`,
    "love story",
    "romantic story",
    "real relationship story",
    "soulmate story",
    "relationship journey",
    "love stories online",
    "true romance stories",
    "emotional connection",
    "real love experiences",
    ...categoryKeywords,
    ...(story.tags ?? []),
  ].filter(Boolean) as string[];

  return {
    metadataBase: new URL(BASE_URL),
    title: story.seoTitle,
    description: story.seoDescription,
    applicationName: "LoveVerse",
    creator: "LoveVerse Editorial Team",
    publisher: "LoveVerse",
    category: story.category,
    keywords,

    authors: [
      {
        name: "LoveVerse Editorial Team",
        url: `${BASE_URL}/authors/loveverse-editorial-team`,
      },
    ],

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    icons: {
      icon: "/favicon.png",
      apple: "/apple-touch-icon.png",
    },

    openGraph: {
      title: story.seoTitle,
      description: story.seoDescription,
      url,
      siteName: "LoveVerse",
      type: "article",
      locale: "en_US",
      publishedTime: datePublished,
      modifiedTime: dateModified,
      section: story.category,
      tags: keywords.slice(0, 10),

      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: story.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: story.seoTitle,
      description: story.seoDescription,
      images: [imageUrl],
    },
  };
}

/* ------------------------------------------------------------------ */
/*  VIEWPORT                                                           */
/* ------------------------------------------------------------------ */

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const story = loveStories.find(
    (item: LoveStory) => item.slug === slug
  );

  if (!story) {
    notFound();
  }

  /* ---- Derived data (deterministic, memoized) ---- */

  const relatedStories: LoveStory[] = getRelatedStories(loveStories, story, 3);
  const sampleQuote: string | null = extractSampleQuote(story);
  const sampleLessons: string[] = generateLoveLessons(story);
  const galleryImages = buildGalleryImages(story, 3);
  const faqItems: FAQItem[] = generateStoryFAQs(story);
  const navigation = getStoryNavigation(loveStories, story);
  const storyUrl = `${BASE_URL}/love-stories/${story.slug}`;

  /* ---- JSON-LD Schemas ---- */

  const articleSchema = buildArticleSchema(story);
  const webPageSchema = buildWebPageSchema(story);
  const breadcrumbSchema = buildBreadcrumbSchema(story);
  const relatedStoriesSchema = buildItemListSchema(relatedStories);
  const faqSchema = buildFAQPageSchema(faqItems);
  const organizationSchema = buildOrganizationSchema();
  const webSiteSchema = buildWebSiteSchema();
  const speakableSpec = buildSpeakableSpecification();
  const heroImageSchema = buildImageObjectSchema(story.image, story.title, "LoveVerse", true);

  return (
    <main className="bg-[#FFFDF9]" role="main" aria-label={`${story.title} - Love Story`}>
      {/* ===== SCHEMA.ORG MARKUP ===== */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(relatedStoriesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSpec) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroImageSchema) }}
      />

      {/* ===== CONTENT SECTIONS ===== */}

      {/* 1. HERO */}
      <BreadcrumbNav items={[{ name: "Love Stories", href: "/love-stories" }, { name: story.title }]} />
      <EditorialHero story={story} />

      {/* 2. EDITORIAL NOTE (EEAT) */}
      <EditorialNote note={story.editorialNote} />

      {/* 3. STORY INTRODUCTION */}
      {story.storyIntroduction && (
        <StoryIntroduction introduction={story.storyIntroduction} />
      )}

      {/* 4. STORY THEMES */}
      {story.themes && story.themes.length > 0 && (
        <StoryThemes themes={story.themes} />
      )}

      {/* 5. EMOTIONAL INTENSITY & RICH FEATURES */}
      {story.emotionalIntensity && (
        <EmotionalIntensity
          intensity={story.emotionalIntensity}
          mood={story.mood}
          bestReadWith={story.bestReadWith}
          readingPlaylist={story.readingPlaylist}
          favoriteQuote={story.favoriteQuote}
          engagementQuestion={story.engagementQuestion}
        />
      )}

      {/* 6. STORY CONTENT */}
      <EditorialStoryContent story={story} />

      {/* 7. PULL QUOTE */}
      {sampleQuote && (
        <LuxuryQuote quote={sampleQuote} author={story.title} />
      )}

      {/* 8. GALLERY */}
      {galleryImages.length >= 3 && (
        <EditorialGallery images={galleryImages} />
      )}

      {/* 9. LOVE LESSON */}
      <LoveLesson lessons={sampleLessons} />

      {/* 10. DESTINATION SHOWCASE */}
      <DestinationShowcase />

      {/* 11. AUTHOR SECTION */}
      <AuthorSection story={story} />

      {/* 12. FAQ SECTION */}
      <FAQSection items={faqItems} />

      {/* 13. SHARE SECTION */}
      <ShareSection
        url={storyUrl}
        title={story.title}
        description={story.seoDescription}
        image={story.image}
      />

      {/* 14. PREVIOUS / NEXT NAVIGATION */}
      <PrevNextNav prev={navigation.prev} next={navigation.next} />

      {/* 15. RELATED STORIES */}
      <MinimalRelatedArticles articles={relatedStories} />

      {/* 16. EMOTION-GROUPED RELATED STORIES */}
      <EmotionGroupedRelated
        currentStory={story}
        allStories={loveStories}
      />

      {/* 17. INTERNAL LINKS HUB */}
      <InternalLinksHub />

      {/* 18. REFERENCES */}
      <ReferencesSection story={story} />

      {/* 19. LUXURY CTA */}
      <LuxuryCTA />
    </main>
  );
}
