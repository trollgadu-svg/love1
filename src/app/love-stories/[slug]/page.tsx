import { notFound } from "next/navigation";

import { realLoveStories } from "../data/realLoveStories";
import { heartbreakStories } from "../data/heartbreakStories";
import { emotionalStories } from "../data/emotionalStories";
import { romanticLoveStories } from "../data/romanticLoveStories";
import { proposalStories } from "../data/proposalStories";
import { soulmateStories } from "../data/soulmateStories";
import { collegeLoveStories } from "../data/collegeLoveStories";
import { longDistanceStories } from "../data/longDistanceStories";

import EditorialHero from "@/components/editorial/EditorialHero";
import EditorialStoryContent from "@/components/editorial/EditorialStoryContent";
import LuxuryQuote from "@/components/editorial/LuxuryQuote";
import EditorialGallery from "@/components/editorial/EditorialGallery";
import LoveLesson from "@/components/editorial/LoveLesson";
import DestinationShowcase from "@/components/editorial/DestinationShowcase";
import MinimalRelatedArticles from "@/components/editorial/MinimalRelatedArticles";
import LuxuryCTA from "@/components/editorial/LuxuryCTA";

export const dynamicParams = false;

/*
 -----------------------------------------
 ALL STORIES
 -----------------------------------------
*/

const loveStories = [
  ...realLoveStories,
  ...heartbreakStories,
  ...emotionalStories,
  ...romanticLoveStories,
  ...proposalStories,
  ...soulmateStories,
  ...collegeLoveStories,
  ...longDistanceStories,
];

/*
 -----------------------------------------
 STATIC PARAMS
 -----------------------------------------
*/

export async function generateStaticParams() {
  return loveStories.map((story) => ({
    slug: story.slug,
  }));
}

/*
 -----------------------------------------
 SEO METADATA
 -----------------------------------------
*/

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const story = loveStories.find(
    (item) => item.slug === slug
  );

  if (!story) {
    return {};
  }

  const url = `https://myloveverse.com/love-stories/${story.slug}`;

  // Enhanced keywords with long-tail optimization
  const keywords = [
    story.title,
    `${story.category} story`,
    "love story",
    "romantic story",
    "real relationship story",
    "soulmate story",
    story.category.toLowerCase().includes("college") && "college romance story",
    story.category.toLowerCase().includes("proposal") && "proposal story",
    story.category.toLowerCase().includes("long distance") && "long distance love story",
    story.category.toLowerCase().includes("heartbreak") && "emotional love story",
    "relationship journey",
    "love stories online",
    "true romance stories",
    "emotional connection",
    "real love experiences",
  ].filter(Boolean) as string[];

return {
  title: story.seoTitle,
  description: story.seoDescription,
  keywords: keywords,

  alternates: {
    canonical: url,
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: story.seoTitle,
    description: story.seoDescription,
    url,
    siteName: "LoveVerse",
    type: "article",

    images: [
      {
        url: story.image,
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
    images: [story.image],
  },
};
}

/*
 -----------------------------------------
 PAGE
 -----------------------------------------
*/

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const story = loveStories.find(
    (item) => item.slug === slug
  );

  if (!story) {
    notFound();
  }

  /*
   -----------------------------------------
   RELATED STORIES (max 3)
   -----------------------------------------
  */

 const relatedStories = loveStories
  .filter(
    (item) =>
      item.slug !== story.slug &&
      item.category === story.category
  )
  .sort(() => 0.5 - Math.random())
.slice(0, 3);

  // Extract sample quote from first section if available
  const sampleQuote = story.sections?.[0]?.content
    ?.split("\n")
    ?.filter((l: string) => l.trim().length > 30 && l.trim().length < 150)?.[0]
    ?.replace(/^["""]|["""]$/g, "") || null;

  // Extract sample lessons from story sections
  const sampleLessons = [
    "Trust grows slowly, but breaks in a moment.",
    "Communication is the bridge between two hearts.",
    "Love is choosing the same person every single day.",
  ];

  // Build gallery images from sections
  const galleryImages = story.sections
    ?.filter((s: any) => s.image)
    ?.slice(0, 3)
    ?.map((s: any) => ({
      src: s.image,
      alt: s.title,
    })) || [];

  const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: story.title,
  description: story.seoDescription,
  image: story.image,
  author: {
    "@type": "Organization",
    name: "LoveVerse",
  },
  publisher: {
    "@type": "Organization",
    name: "LoveVerse",
  },
  datePublished: "2026-06-01",
  dateModified: new Date().toISOString().split("T")[0],
  mainEntityOfPage: `https://myloveverse.com/love-stories/${story.slug}`,
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: `https://myloveverse.com/love-stories/${story.slug}`,
  name: story.title,
  description: story.seoDescription,
  mainEntity: articleSchema,
};

const relatedStoriesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Related Love Stories",
  itemListElement: relatedStories.map((s, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: s.title,
    url: `https://myloveverse.com/love-stories/${s.slug}`,
    image: s.image,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://myloveverse.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Love Stories",
      item: "https://myloveverse.com/love-stories",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: story.title,
      item: `https://myloveverse.com/love-stories/${story.slug}`,
    },
  ],
};

  return (
    <main className="bg-[#FFFDF9]">
      {/* SCHEMA.ORG MARKUP */}
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(articleSchema),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(breadcrumbSchema),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(webPageSchema),
  }}
/>

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(relatedStoriesSchema),
  }}
/>

      {/* 1. HERO - Large Image, Category, Reading Time, Title, Description, Scroll Indicator */}
      <EditorialHero story={story} />

      {/* 2. AT A GLANCE + STORY CONTENT - Magazine style with drop cap */}
      <EditorialStoryContent story={story} />

      {/* 3. PULL QUOTE */}
      {sampleQuote && (
        <LuxuryQuote
          quote={sampleQuote}
          author={story.title}
        />
      )}

      {/* 4. GALLERY - Large Landscape + 2 Small Portraits */}
      {galleryImages.length >= 3 && (
        <EditorialGallery images={galleryImages} />
      )}

      {/* 5. LOVE LESSON - What This Story Teaches About Love */}
      <LoveLesson lessons={sampleLessons} />

      {/* 6. DESTINATION SHOWCASE - Inspired By This Story */}
      <DestinationShowcase />

      {/* 7. RELATED STORIES - Minimal, max 3 */}
      <MinimalRelatedArticles
        articles={relatedStories as any}
      />

      {/* 8. LUXURY CTA - Dark background, elegant */}
      <LuxuryCTA />

    </main>
  );
}