import type { Metadata } from "next";
import Link from "next/link";
import type { LoveStory, FAQItem } from "@/types/loveStories";

import { realLoveStories } from "./data/realLoveStories"
import { getSEOTitle } from '@/lib/seo-utils';;
import { heartbreakStories } from "./data/heartbreakStories";
import { emotionalStories } from "./data/emotionalStories";
import { romanticLoveStories } from "./data/romanticLoveStories";
import { proposalStories } from "./data/proposalStories";
import { soulmateStories } from "./data/soulmateStories";
import { collegeLoveStories } from "./data/collegeLoveStories";
import { longDistanceStories } from "./data/longDistanceStories";

import EditorialHomeHero from "@/components/editorial/EditorialHomeHero";
import FeaturedStory from "@/components/editorial/FeaturedStory";
import StoryCategories from "@/components/editorial/StoryCategories";
import EditorsPicks from "@/components/editorial/EditorsPicks";
import RomanticDestinations from "@/components/editorial/RomanticDestinations";
import LoveVerseCollections from "@/components/editorial/LoveVerseCollections";
import MinimalRelatedArticles from "@/components/editorial/MinimalRelatedArticles";
import LoveVersePhilosophy from "@/components/editorial/LoveVersePhilosophy";
import LuxuryCTA from "@/components/editorial/LuxuryCTA";
import BreadcrumbNav from "@/components/editorial/BreadcrumbNav";
import EditorialIntroduction from "@/components/editorial/EditorialIntroduction";
import FAQSection from "@/components/editorial/FAQSection";
import TrustSignals from "@/components/editorial/TrustSignals";
import InternalLinksHub from "@/components/editorial/InternalLinksHub";

import {
  getFeaturedStory,
  getEditorsPicks,
  getPopularStories,
  buildCanonicalUrl,
} from "@/lib/story-utils";

/* ------------------------------------------------------------------ */
/*  TYPED METADATA                                                     */
/* ------------------------------------------------------------------ */

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: optimizedTitle || "Emotional Love Stories | 50+ Heart Touching Stories (2026) | LoveVerse",
  description:
    "Discover 50+ emotional love stories that will touch your heart. Read heartbreaking real love stories, sad love stories, touching romantic stories and deep soulmate connections. Experience love, loss, and healing through authentic narratives.",
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://www.myloveverse.com/authors/loveverse-editorial-team",
    },
  ],
  category: "Love Stories",
  keywords: [
    "emotional love stories",
    "heartbreaking love stories",
    "sad love stories",
    "emotional romantic stories",
    "real love stories",
    "touching love stories",
    "emotional love story",
    "romantic love stories",
    "soulmate stories",
    "proposal stories",
    "heartbreak stories",
    "long distance love stories",
    "college love stories",
    "love stories",
    "LoveVerse",
  ],
  alternates: {
    canonical: buildCanonicalUrl("/love-stories"),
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
    title:
      "Real Love Stories, Romantic Stories & Emotional Love Journeys",
    description:
      "Explore unforgettable love stories, soulmate connections and emotional romantic journeys from around the world.",
    url: buildCanonicalUrl("/love-stories"),
    siteName: "LoveVerse",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.myloveverse.com/love-stories",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Stories Collection - Real Romantic Journeys",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emotional Love Stories | 50+ Heart Touching Stories (2026) | LoveVerse",
    description:
      "Discover emotional and romantic stories from around the world on LoveVerse.",
    images: ["/og/loveverse-og.jpg"],
  },
};

/* ------------------------------------------------------------------ */
/*  ALL STORIES                                                        */
/* ------------------------------------------------------------------ */

const allStories: LoveStory[] = [
  ...realLoveStories,
  ...heartbreakStories,
  ...emotionalStories,
  ...romanticLoveStories,
  ...proposalStories,
  ...soulmateStories,
  ...collegeLoveStories,
  ...longDistanceStories,
];

// Featured story (first one with featured: true)
const featuredStory: LoveStory = getFeaturedStory(allStories);

// Editor's picks: deterministic selection from romantic + soulmate stories
const editorsPicks: LoveStory[] = getEditorsPicks(
  romanticLoveStories,
  soulmateStories
);

// Popular stories: top 4 by view count
const popularStories: LoveStory[] = getPopularStories(allStories, 4);

/* ------------------------------------------------------------------ */
/*  FAQ DATA                                                           */
/* ------------------------------------------------------------------ */

const faqItems: FAQItem[] = [
  {
    question: "What types of love stories can I find on LoveVerse?",
    answer:
      "LoveVerse features eight categories of love stories: Real Love Stories, Romantic Love Stories, Emotional Love Stories, Soulmate Stories, Proposal Stories, College Love Stories, Long Distance Love Stories, and Heartbreak Stories. Each category offers unique perspectives on love, relationships, and human connection.",
  },
  {
    question: "Are the love stories on LoveVerse real?",
    answer:
      "Yes. Every story published on LoveVerse is a genuine submission from a real person. Our editorial team reviews each story for authenticity and emotional truth. We do not publish AI-generated content or fabricated narratives.",
  },
  {
    question: "Can I submit my own love story to LoveVerse?",
    answer:
      "Absolutely! We welcome love story submissions from readers around the world. You can share your story through our Share Your Story page. Our editorial team will review your submission and work with you to publish it if it meets our guidelines.",
  },
  {
    question: "How are stories selected for Editor's Picks?",
    answer:
      "Editor's Picks are selected based on a combination of factors including emotional impact, narrative quality, reader engagement, and editorial review. We aim to highlight stories that represent the best of what LoveVerse offers — authentic, moving, and universally relatable love narratives.",
  },
  {
    question: "How often are new stories added?",
    answer:
      "We add new stories regularly as submissions are reviewed and approved by our editorial team. The Most Read This Month section is updated dynamically based on reader engagement, ensuring you always have access to fresh, popular content.",
  },
];

/* ------------------------------------------------------------------ */
/*  JSON-LD STRUCTURED DATA                                            */
/* ------------------------------------------------------------------ */

const jsonLd = {
  collectionPage: {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Love Stories Collection",
    description:
      "Collection of real love stories, romantic stories, soulmate journeys and emotional memories from around the world.",
    url: buildCanonicalUrl("/love-stories"),
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
    },
  },
  webPage: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Real Love Stories, Romantic Stories & Emotional Love Journeys | LoveVerse",
    description:
      "Discover real love stories, soulmate journeys, romantic memories, proposal stories, heartbreak experiences and emotional love stories from around the world.",
    url: buildCanonicalUrl("/love-stories"),
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
    },
    about: {
      "@type": "Thing",
      name: "Love Stories",
    },
  },
  breadcrumbList: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Love Stories", item: "https://www.myloveverse.com/love-stories" },
    ],
  },
  organization: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    logo: "https://www.myloveverse.com/logo.png",
    description:
      "Discover real love stories, romantic stories, soulmate journeys and emotional memories.",
    sameAs: ["https://instagram.com/myloveverseofficial"],
  },
  itemList: {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Popular Love Stories",
    description: "Most read love stories this month on LoveVerse",
    url: buildCanonicalUrl("/love-stories"),
    numberOfItems: popularStories.length,
    itemListElement: popularStories.map((story, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: story.title,
      url: `https://www.myloveverse.com/love-stories/${story.slug}`,
    })),
  },
  webSite: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.myloveverse.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  },
  faqPage: {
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
  },
};

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function LoveStoriesPage() {
  return (
    <>
      {/* JSON-LD STRUCTURED DATA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.collectionPage),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.webPage),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.breadcrumbList),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.organization),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.itemList),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.webSite),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd.faqPage),
        }}
      />

      <main className="bg-[#FFFDF9]" role="main" aria-label="Love Stories Collection">
        {/* BREADCRUMB NAVIGATION */}
        <BreadcrumbNav
          items={[
            { name: "Love Stories" },
          ]}
        />

        {/* 1. HERO - Full screen with background image */}
        <EditorialHomeHero />

        {/* 2. FEATURED STORY - Editor's Pick with grid layout */}
        <FeaturedStory story={featuredStory} />

        {/* 3. STORY CATEGORIES - Explore By Emotion */}
        <StoryCategories />

        {/* 4. EDITOR'S PICKS - 3 best stories, minimal layout */}
        <EditorsPicks stories={editorsPicks} />

        {/* 5. EDITORIAL INTRODUCTION - Rich content section */}
        <EditorialIntroduction />

        {/* 6. ROMANTIC DESTINATIONS - Image backgrounds, no cards */}
        <RomanticDestinations />

        {/* 7. LOVEVERSE COLLECTIONS - Editorial list layout */}
        <LoveVerseCollections />

        {/* 8. POPULAR STORIES - 4 most read this month */}
        <MinimalRelatedArticles
          articles={popularStories}
          title="Most Read This Month"
        />

        {/* 9. TRUST SIGNALS - Editorial Process, Fact Checking, Why Trust */}
        <TrustSignals />

        {/* 10. FAQ SECTION */}
        <FAQSection items={faqItems} />

        {/* 11. INTERNAL LINKS HUB */}
        <InternalLinksHub />
        
        {/* 11b. BROWSE ALL CATEGORIES - Direct Links */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-[rgba(23,23,23,0.06)]">
          <h2 className="font-playfair text-2xl sm:text-3xl text-[#1A1A2E] mb-6">Browse All Story Categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link href="/love-stories/soulmate-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Soulmate Stories</Link>
            <Link href="/love-stories/proposal-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Proposal Stories</Link>
            <Link href="/love-stories/heartbreak-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Heartbreak Stories</Link>
            <Link href="/love-stories/long-distance-love-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Long Distance Stories</Link>
            <Link href="/love-stories/college-love-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">College Love Stories</Link>
            <Link href="/love-stories/romantic-love-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Romantic Stories</Link>
            <Link href="/love-stories/real-love-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Real Love Stories</Link>
            <Link href="/love-stories/emotional-love-stories" className="px-4 py-3 bg-[#FAFAF8] rounded-xl text-sm text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-all text-center">Emotional Stories</Link>
          </div>
          <div className="flex justify-center mt-6">
            <Link href="/love-stories/submit" className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A2E] text-white rounded-xl text-sm hover:bg-[#2A2A4E] transition-all">Share Your Love Story</Link>
          </div>
        </section>

        {/* 12. LOVEVERSE PHILOSOPHY - Manifesto section */}
        <LoveVersePhilosophy />

        {/* 13. LUXURY CTA - Dark background */}
        <LuxuryCTA />
      </main>
    </>
  );
}