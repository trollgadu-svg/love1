import LoveStoriesHero from "@/components/loveStories/LoveStoriesHero";
import StorySection from "@/components/loveStories/StorySection";

import { realLoveStories } from "./data/realLoveStories";
import { heartbreakStories } from "./data/heartbreakStories";
import { emotionalStories } from "./data/emotionalStories";
import { romanticLoveStories } from "./data/romanticLoveStories";
import { proposalStories } from "./data/proposalStories";
import { soulmateStories } from "./data/soulmateStories";
import { collegeLoveStories } from "./data/collegeLoveStories";
import { longDistanceStories } from "./data/longDistanceStories";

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
    <main className="bg-[#fff8fb] overflow-hidden">
      <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(collectionSchema),
  }}
/>

      {/* HERO */}
      <LoveStoriesHero />

      {/* REAL LOVE STORIES */}
      <StorySection
        title="Real Love Stories"
        description="Beautiful real romantic journeys and unforgettable memories."
        stories={realLoveStories}
        href="/love-stories/real-love-stories"
      />

      {/* SOULMATE STORIES */}
      <StorySection
        title="Soulmate Stories"
        description="Destiny, forever connections and emotional soulmate journeys."
        stories={soulmateStories}
        href="/love-stories/soulmate-stories"
      />

      {/* ROMANTIC STORIES */}
      <StorySection
        title="Romantic Love Stories"
        description="Beautiful romantic memories filled with love and emotions."
        stories={romanticLoveStories}
        href="/love-stories/romantic-love-stories"
      />

      {/* PROPOSAL STORIES */}
      <StorySection
        title="Proposal Stories"
        description="Forever promises and unforgettable proposal moments."
        stories={proposalStories}
        href="/love-stories/proposal-stories"
      />

      {/* HEARTBREAK STORIES */}
      <StorySection
        title="Heartbreak Stories"
        description="Painful memories, emotional endings and healing journeys."
        stories={heartbreakStories}
        href="/love-stories/heartbreak-stories"
      />

      {/* COLLEGE LOVE STORIES */}
      <StorySection
        title="College Love Stories"
        description="Campus romance, unforgettable friendships and young love."
        stories={collegeLoveStories}
        href="/love-stories/college-love-stories"
      />

      {/* LONG DISTANCE */}
      <StorySection
        title="Long Distance Love Stories"
        description="Relationships tested by distance, trust and emotional connection."
        stories={longDistanceStories}
        href="/love-stories/long-distance-love-stories"
      />

      {/* EMOTIONAL STORIES */}
      <StorySection
        title="Emotional Love Stories"
        description="Deep emotional journeys that touch the heart forever."
        stories={emotionalStories}
        href="/love-stories/emotional-love-stories"
      />
  <section className="max-w-7xl mx-auto px-6 py-24">

    <div className="max-w-7xl mx-auto text-center mb-12">
      <p className="text-sm uppercase tracking-[0.32em] text-pink-500 font-semibold mb-4">
        Travel Inspiration
      </p>
      <h2 className="text-4xl sm:text-5xl font-black text-[#09122C]">
        Romantic Travel Inspiration
      </h2>
      <p className="mt-4 text-base sm:text-lg text-slate-600 leading-8">
        Plan your most memorable getaway with expertly curated guides for proposals, honeymoons and romantic escapes.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-3">

      <a
        href="/travel/proposal-destinations"
        className="group block rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <h3 className="text-xl font-semibold text-slate-900 mb-3">
          Proposal Destinations
        </h3>
        <p className="text-sm leading-7 text-slate-600">
          Find the most romantic settings to ask the question and create an unforgettable moment.
        </p>
      </a>

      <a
        href="/travel/honeymoon-destinations"
        className="group block rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <h3 className="text-xl font-semibold text-slate-900 mb-3">
          Honeymoon Guides
        </h3>
        <p className="text-sm leading-7 text-slate-600">
          Discover serene retreats and luxury escapes designed for newlyweds and romantic travelers.
        </p>
      </a>

      <a
        href="/travel/romantic-destinations"
        className="group block rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      >
        <h3 className="text-xl font-semibold text-slate-900 mb-3">
          Romantic Destinations
        </h3>
        <p className="text-sm leading-7 text-slate-600">
          Explore destinations known for intimate experiences, scenic beauty and unforgettable romance.
        </p>
      </a>

    </div>

</section>
<section className="max-w-7xl mx-auto px-6 pb-24 text-center">

  <h2 className="text-4xl font-black mb-8 max-w-7xl mx-auto">
    Why Readers Love LoveVerse Stories
  </h2>

  <p className="text-lg leading-relaxed text-gray-700 max-w-7xl mx-auto">
    LoveVerse brings together real love stories,
    emotional romantic journeys, soulmate connections,
    proposal memories, long-distance relationships and
    unforgettable moments that celebrate the beauty of love.
    Every story is crafted to inspire readers, create emotional
    connections and share meaningful experiences from around
    the world.
  </p>

</section>
    </main>
  );
}