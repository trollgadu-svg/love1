import { realLoveStories } from "./data/realLoveStories";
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

export const metadata = {
  title:
    "Real Love Stories, Romantic Stories & Emotional Love Journeys | LoveVerse",

  description:
    "Discover real love stories, soulmate journeys, romantic memories, proposal stories, heartbreak experiences and emotional love stories from around the world.",

  keywords: [
    "real love stories",
    "romantic love stories",
    "emotional love stories",
    "soulmate stories",
    "proposal stories",
    "heartbreak stories",
    "long distance love stories",
    "college love stories",
    "love stories",
    "LoveVerse",
  ],

  alternates: {
    canonical: "https://myloveverse.com/love-stories",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Real Love Stories, Romantic Stories & Emotional Love Journeys",

    description:
      "Explore unforgettable love stories, soulmate connections and emotional romantic journeys.",

    url: "https://myloveverse.com/love-stories",

    siteName: "LoveVerse",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Real Love Stories, Romantic Stories & Emotional Love Journeys",

    description:
      "Discover emotional and romantic stories from around the world.",
  },
};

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

// Featured story (first one with featured: true)
const featuredStory = loveStories.find((s) => s.featured) || loveStories[0];

// Editors picks: 3 mixed from romantic + soulmate stories
const editorsPicks = [...romanticLoveStories, ...soulmateStories]
  .sort(() => 0.5 - Math.random())
  .slice(0, 3);

// Popular stories: 4 most viewed
const popularStories = [...loveStories]
  .sort((a, b) => {
    const aViews = parseInt(String(a.views).replace(/[^0-9]/g, "")) || 0;
    const bViews = parseInt(String(b.views).replace(/[^0-9]/g, "")) || 0;
    return bViews - aViews;
  })
  .slice(0, 4);

export default function LoveStoriesPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Love Stories",
    description:
      "Collection of real love stories, romantic stories, soulmate journeys and emotional memories.",
    url: "https://myloveverse.com/love-stories",
  };

  return (
    <main className="bg-[#FFFDF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
      />

      {/* 1. HERO - Full screen with background image */}
      <EditorialHomeHero />

      {/* 2. FEATURED STORY - Editor's Pick with grid layout */}
      <FeaturedStory story={featuredStory} />

      {/* 3. STORY CATEGORIES - Explore By Emotion */}
      <StoryCategories />

      {/* 4. EDITOR'S PICKS - 3 best stories, minimal layout */}
      <EditorsPicks stories={editorsPicks} />

      {/* 5. ROMANTIC DESTINATIONS - Image backgrounds, no cards */}
      <RomanticDestinations />

      {/* 6. LOVEVERSE COLLECTIONS - Editorial list layout */}
      <LoveVerseCollections />

      {/* 7. POPULAR STORIES - 4 most read this month */}
      <MinimalRelatedArticles
        articles={popularStories as any}
        title="Most Read This Month"
      />

      {/* 8. LOVEVERSE PHILOSOPHY - Manifesto section */}
      <LoveVersePhilosophy />

      {/* 9. LUXURY CTA - Dark background */}
      <LuxuryCTA />

    </main>
  );
}