import type { Metadata } from "next";
import Link from "next/link";
import type { LoveStory, FAQItem } from "@/types/loveStories";

import { realLoveStories } from "./data/realLoveStories"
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
  buildCanonicalUrl,
} from "@/lib/story-utils";

/* ------------------------------------------------------------------ */
/*  TYPED METADATA                                                     */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Love Stories | Romantic, Emotional & College Stories | LoveVerse",
  description:
    "Browse LoveVerse's original romantic, emotional, college, soulmate and heartbreak stories. Find a story by theme, read a complete narrative, or share your own experience.",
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
        url: "https://www.myloveverse.com/og/love-stories.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Stories Collection - Real Romantic Journeys",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Love Stories | Romantic, Emotional & College Stories | LoveVerse",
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

// Feature stories marked by the editorial data; no live view-count claim.
const popularStories: LoveStory[] = allStories.filter((story) => story.featured).slice(0, 3);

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
    question: "Are LoveVerse stories reader submissions?",
    answer:
      "The stories in this collection are original LoveVerse narratives inspired by relationship experiences. Characters or events may be adapted for storytelling, as each story's editorial note explains. Readers can also send an inquiry about sharing their own experience.",
  },
  {
    question: "Can I submit my own love story to LoveVerse?",
    answer:
      "Yes. Read the story submission guidelines, then start with a short inquiry through the contact page. Review the privacy and permission guidance before sending personal details. An inquiry does not guarantee publication.",
  },
  {
    question: "How are stories selected for Editor's Picks?",
    answer:
      "Editor's Picks highlight selected romantic and soulmate stories from this collection. Browse the categories to find a different theme.",
  },
  {
    question: "How often are new stories added?",
    answer:
      "New stories appear when they are ready for publication. The featured stories on this page are editorial selections; they are not a live popularity chart.",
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
      "Original romantic, emotional, soulmate, college and heartbreak stories from LoveVerse.",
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
    name: "Featured Love Stories",
    description: "Editorial selections from the LoveVerse stories collection",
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

        {/* 8. FEATURED STORIES */}
        <MinimalRelatedArticles
          articles={popularStories}
          title="Featured Stories"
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

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="all-stories-title">
          <h2 id="all-stories-title" className="font-playfair mb-3 text-2xl text-[#1A1A2E] sm:text-3xl">
            Browse Every Love Story
          </h2>
          <p className="mb-6 text-sm leading-6 text-[#5A5552]">
            Find a story by title, or use the categories above to browse by theme.
          </p>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {allStories.map((story) => (
              <li key={story.slug}>
                <Link
                  href={`/love-stories/${story.slug}`}
                  className="block rounded-lg px-3 py-2 text-sm leading-6 text-[#1A1A2E] hover:bg-[#FAFAF8] hover:text-[#B76E79]"
                >
                  {story.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 12. LOVEVERSE PHILOSOPHY - Manifesto section */}
        <LoveVersePhilosophy />

        {/* 13. LUXURY CTA - Dark background */}
        <LuxuryCTA />
      </main>
    </>
  );
}
