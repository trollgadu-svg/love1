import { notFound } from "next/navigation";

import { realLoveStories } from "../data/realLoveStories";
import { heartbreakStories } from "../data/heartbreakStories";
import { emotionalStories } from "../data/emotionalStories";
import { romanticLoveStories } from "../data/romanticLoveStories";
import { proposalStories } from "../data/proposalStories";
import { soulmateStories } from "../data/soulmateStories";
import { collegeLoveStories } from "../data/collegeLoveStories";
import { longDistanceStories } from "../data/longDistanceStories";

import StoryDetailHero from "@/components/loveStories/StoryDetailHero";
import StoryContent from "@/components/loveStories/StoryContent";
import RelatedStories from "@/components/loveStories/RelatedStories";
import StoryAtGlance from "@/components/loveStories/StoryAtGlance";
import WhyReadersLoveThis from "@/components/loveStories/WhyReadersLoveThis";
import StoryFAQSection from "@/components/loveStories/StoryFAQSection";
import StoryCategoriesGrid from "@/components/loveStories/StoryCategoriesGrid";
import SEOContentBlock from "@/components/loveStories/SEOContentBlock";
import StoryNavigation from "@/components/loveStories/StoryNavigation";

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
   RELATED STORIES
   -----------------------------------------
  */

 const relatedStories = loveStories
  .filter(
    (item) =>
      item.slug !== story.slug &&
      item.category === story.category
  )
  .sort(() => 0.5 - Math.random())
.slice(0, 9);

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
    <main className="relative overflow-hidden bg-[#fff8fb] min-h-screen">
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

      {/* HERO */}
      <StoryDetailHero story={story} />

      {/* STORY AT A GLANCE */}
      <StoryAtGlance 
        category={story.category}
        readingTime={story.readingTime}
        title={story.title}
      />

      {/* STORY CONTENT */}
      <StoryContent story={story} />

      {/* WHY READERS LOVE THIS STORY */}
      <WhyReadersLoveThis 
        title={story.title}
        category={story.category}
        excerpt={story.excerpt}
      />

      {/* SEO CONTENT BLOCK */}
      <SEOContentBlock 
        category={story.category}
        title={story.title}
      />

      <section className="max-w-7xl mx-auto px-6 py-16">
  <h2 className="text-4xl max-w-7xl font-black mb-6">
    Explore More Romantic Stories
  </h2>

  <p className="text-lg leading-relaxed text-gray-700">
    Discover soulmate stories, long distance love stories,
    proposal stories, college romances and emotional love journeys
    from around the world.
  </p>
</section>

{/* FAQ SECTION */}
<StoryFAQSection 
  title={story.title}
  category={story.category}
  slug={story.slug}
/>

{/* STORY NAVIGATION */}
<StoryNavigation 
  stories={loveStories}
  currentSlug={story.slug}
/>

{/* STORY CATEGORIES GRID */}
<StoryCategoriesGrid currentCategory={story.category} />

{/* RELATED TRAVEL INSPIRATION */}
<section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">

  <div className="text-center mb-12">

    <span className="text-pink-500 font-bold uppercase tracking-[0.2em]">
      Romantic Travel Inspiration
    </span>

    <h2 className="mt-4 text-4xl md:text-5xl font-black text-[#09122C]">
      Turn Your Love Story Into Reality
    </h2>

    <p className="mt-6 max-w-7xl mx-auto text-lg text-gray-600">
      Inspired by this story? Explore romantic destinations,
      proposal locations and honeymoon guides loved by couples
      around the world.
    </p>

  </div>

  <div className="grid md:grid-cols-3 gap-8">

    <a
      href="/travel/proposal-destinations/paris-proposal-guide"
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
    >
      <h3 className="text-2xl font-black mb-3">
        Paris Proposal Guide
      </h3>

      <p className="text-gray-600">
        Discover the world's most romantic proposal destination.
      </p>
    </a>

    <a
      href="/travel/honeymoon-destinations/paris-honeymoon-guide"
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
    >
      <h3 className="text-2xl font-black mb-3">
        Paris Honeymoon Guide
      </h3>

      <p className="text-gray-600">
        Plan the ultimate honeymoon in the City of Love.
      </p>
    </a>

    <a
      href="/travel/best-romantic-destinations"
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition"
    >
      <h3 className="text-2xl font-black mb-3">
        Best Romantic Destinations
      </h3>

      <p className="text-gray-600">
        Explore unforgettable destinations for couples.
      </p>
    </a>

  </div>

</section>

{/* RELATED STORIES */}
<RelatedStories stories={relatedStories} />

      {/* FINAL CTA */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-32 overflow-hidden">

        {/* GLOW */}
        <div className="absolute top-0 left-0 w-125 h-125 bg-pink-200/30 blur-[140px] rounded-full" />

        <div className="absolute bottom-0 right-0 w-125 h-125 bg-rose-200/30 blur-[140px] rounded-full" />

        <div className="relative max-w-375 mx-auto">

          <div className="relative overflow-hidden rounded-[52px] bg-linear-to-br from-[#ff2f7b] via-[#ff3f88] to-[#ff5a97] p-10 sm:p-16 lg:p-24 shadow-[0_40px_120px_rgba(255,105,180,0.25)]">

            {/* LIGHT EFFECT */}
            <div className="absolute top-0 right-0 w-100 h-100 bg-white/10 blur-[140px] rounded-full" />

            <div className="relative text-center max-w-7xl mx-auto">

              {/* SMALL TEXT */}
              <div className="inline-flex items-center px-5 py-2 rounded-full bg-white/15 backdrop-blur-xl border border-white/20 text-white text-[11px] font-black tracking-[0.18em] uppercase mb-10">

                ♡ Continue Your Romantic Journey

              </div>

              {/* TITLE */}
              <h2 className="text-white text-[46px] sm:text-[82px] lg:text-[110px] leading-[0.9] tracking-[-5px] font-black mb-10">

                Every Love Story
                <span className="block">
                  Deserves To Be Felt
                </span>

              </h2>

              {/* DESCRIPTION */}
              <p className="text-white/80 text-[20px] sm:text-[26px] leading-loose font-medium max-w-7xl mx-auto mb-14">

                Explore more emotional romantic stories, soulmate journeys,
                heartbreak memories and unforgettable forever moments only on LoveVerse.

              </p>

              {/* BUTTON */}
              <a
                href="/love-stories"
                className="inline-flex items-center justify-center gap-4 px-14 pr-16 h-20.5 rounded-full bg-white text-[#09122C] font-black tracking-[0.12em] uppercase shadow-2xl hover:scale-[1.03] transition-all duration-500"
              >

                Explore More Stories

              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}