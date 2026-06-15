import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import PremiumScoreboard from "@/components/compare/PremiumScoreboard";
import LuxuryComparisonTable from "@/components/compare/LuxuryComparisonTable";
import RomanceScore from "@/components/compare/RomanceScore";
import ProsCons from "@/components/compare/ProsCons";
import CoupleTypeSelector from "@/components/compare/CoupleTypeSelector";
import HoneymoonBudgetCards from "@/components/compare/HoneymoonBudgetCards";
import PeopleAlsoCompare from "@/components/compare/PeopleAlsoCompare";

export const metadata: Metadata = {
  title: "Paris vs Santorini Honeymoon Comparison | LoveVerse",
  description: "Paris vs Santorini honeymoon comparison: city romance or iconic island sunset luxury for couples.",
  metadataBase: new URL("https://myloveverse.com"),
  alternates: { canonical: "https://myloveverse.com/compare/paris-vs-santorini" },
  keywords: [
    "Paris vs Santorini",
    "Paris vs Santorini honeymoon comparison",
    "Paris vs Santorini honeymoon cost",
    "Paris vs Santorini weather comparison",
    "Paris vs Santorini for honeymoon",
    "Paris honeymoon",
    "Santorini honeymoon",
    "romantic destination showdown",
    "best honeymoon destinations",
    "couples travel comparison",
    "island honeymoon",
    "city romance",
  ],
  other: {
    "article:published_time": "2026-06-05",
    "article:modified_time": "2026-06-05",
    reviewedBy: "LoveVerse Travel Team",
    reviewedByDescription: "Expert honeymoon comparison analysis.",
    articleSection: "Honeymoon Comparison",
  },
  openGraph: {
    title: "Paris vs Santorini Honeymoon Comparison | LoveVerse",
    description: "Compare Paris and Santorini honeymoons for the best city or island romance.",
    url: "https://myloveverse.com/compare/paris-vs-santorini",
    siteName: "LoveVerse",
    type: "article",
    images: [{ url: "https://myloveverse.com/images/paris-vs-santorini-compare.jpg", width: 1200, height: 630, alt: "Paris vs Santorini honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paris vs Santorini Honeymoon Comparison | LoveVerse",
    description: "Compare Paris and Santorini honeymoons to choose the perfect city or island romance.",
    images: ["https://myloveverse.com/images/paris-vs-santorini-compare.jpg"],
  },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Should I pick Paris or Santorini for my honeymoon?",
    answer: "Pick Paris for culture, cuisine and iconic city romance. Pick Santorini for dramatic island sunsets, boutique villas and relaxed coastal luxury.",
  },
  {
    question: "Which destination is more romantic for couples?",
    answer: "Both are romantic, but Paris is better for urban elegance while Santorini is better for scenic seclusion and sunset moments.",
  },
  {
    question: "What is the best time to honeymoon in Paris or Santorini?",
    answer: "Paris is best in spring or fall. Santorini is best in late spring and early fall when crowds are smaller and weather is warm.",
  },
  {
    question: "Can we visit both Paris and Santorini in one honeymoon?",
    answer: "Yes, combining Paris with Santorini creates a honeymoon that blends city culture and Greek island romance.",
  },
];

const scoreRows = [
  { feature: "Romance", paris: "9/10", santorini: "10/10" },
  { feature: "Food", paris: "10/10", santorini: "8/10" },
  { feature: "Scenery", paris: "8/10", santorini: "10/10" },
  { feature: "Luxury", paris: "8/10", santorini: "9/10" },
  { feature: "Travel", paris: "9/10", santorini: "7/10" },
];

const relatedCompareLinks = [
  { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=400" },
  { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=400" },
  { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali", image: "https://images.unsplash.com/photo-1502920917128-1aa500764b2f?q=80&w=400" },
];

const relatedLinks = [
  { href: "/travel/honeymoon-destinations/paris-honeymoon-guide", label: "Paris Honeymoon Guide" },
  { href: "/travel/honeymoon-destinations/santorini-honeymoon-guide", label: "Santorini Honeymoon Guide" },
  { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali" },
  { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives" },
  { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali" },
];

const bestForCards = [
  { label: "Best Luxury", value: "Santorini", emoji: "👑" },
  { label: "Best Culture", value: "Paris", emoji: "🎨" },
  { label: "Best Food", value: "Paris", emoji: "🍽️" },
  { label: "Best Views", value: "Santorini", emoji: "🌅" },
  { label: "Best Romance", value: "Santorini", emoji: "💕" },
  { label: "Best Shopping", value: "Paris", emoji: "🛍️" },
  { label: "Best Photography", value: "Santorini", emoji: "📸" },
  { label: "Best Nightlife", value: "Paris", emoji: "🌃" },
];

const budgetCards = [
  { budget: "€3k", winner: "Paris", detail: "Budget-friendly stays and bistro dining" },
  { budget: "€5k", winner: "Paris", detail: "Luxury hotels and fine dining experiences" },
  { budget: "€8k+", winner: "Santorini", detail: "Cliffside villas and caldera views" },
];

const tableRows = [
  { feature: "Romantic Mood", destA: "Elegant city romance", destB: "Sunset island magic" },
  { feature: "Budget", destA: "Moderate to premium", destB: "Premium" },
  { feature: "Best Season", destA: "Apr-Jun, Sep-Oct", destB: "May-Jun, Sep" },
  { feature: "Top Highlights", destA: "Museums, cafes, river cruises", destB: "Cliffside sunsets, pools, sea views" },
  { feature: "Travel Pace", destA: "Elegant and cultural", destB: "Relaxed and scenic" },
  { feature: "Food Scene", destA: "⭐⭐⭐⭐⭐ World-class cuisine", destB: "⭐⭐⭐⭐ Greek island dining" },
  { feature: "Accommodation", destA: "⭐⭐⭐⭐⭐ Boutique luxury hotels", destB: "⭐⭐⭐⭐⭐ Cliffside villas" },
  { feature: "Activities", destA: "Museums, shopping, dining", destB: "Sunset sailing, beach clubs, wine tours" },
];

const prosConsData = {
  prosA: ["World-class museums, art and architecture", "Unmatched fine dining and Michelin-star restaurants", "Iconic romantic landmarks — Eiffel Tower, Seine", "Excellent shopping and fashion scene", "Easy to navigate with excellent public transport"],
  consA: ["Can be expensive in peak tourist season", "Weather can be rainy and cold", "Crowded at major attractions", "Less natural scenery compared to Santorini"],
  prosB: ["Dramatic caldera views and famous sunsets", "Beautiful cliffside villas with private pools", "Relaxed island pace perfect for romance", "Excellent wine tourism and local cuisine", "Stunning photo opportunities everywhere"],
  consB: ["Very expensive during peak season", "Limited activities beyond relaxation", "Can be crowded in Oia during sunset", "Fewer cultural attractions than Paris"],
};

const chooseData = {
  chooseA: ["Love world-class art, museums and culture", "Dream of Seine river cruises and Eiffel Tower views", "Want Michelin-star dining and fashion districts", "Prefer elegant city energy and nightlife"],
  chooseB: ["Dream of caldera sunset views", "Want a relaxed island honeymoon pace", "Love cliffside villas with private plunge pools", "Seek dramatic scenery and photo-worthy moments"],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqEntries.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
    { "@type": "ListItem", position: 2, name: "Compare", item: "https://myloveverse.com/compare" },
    { "@type": "ListItem", position: 3, name: "Paris vs Santorini", item: "https://myloveverse.com/compare/paris-vs-santorini" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Paris vs Santorini Honeymoon Comparison",
  description: "An expert comparison of Paris and Santorini honeymoon experiences for couples.",
  author: { "@type": "Organization", name: "LoveVerse" },
  publisher: { "@type": "Organization", name: "LoveVerse" },
  datePublished: "2026-06-05",
  dateModified: "2026-06-05",
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Paris vs Santorini Honeymoon Comparison",
  description: "A comparison guide for choosing between Paris and Santorini for a romantic honeymoon.",
  url: "https://myloveverse.com/compare/paris-vs-santorini",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LoveVerse",
  url: "https://myloveverse.com",
  logo: "https://myloveverse.com/logo.png",
};

export default function Page() {
  return (
    <main className="relative overflow-hidden bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

      {/* 1. Cinematic Hero */}
      <section className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-slate-950/85 px-6 py-16 text-white shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
        <Image
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600"
          alt="Paris honeymoon city romance"
          fill
          sizes="100vw"
          className="absolute inset-0 object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(17,24,39,0.85),transparent_50%)]" />
        <div className="relative mx-auto max-w-4xl space-y-8">
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8D68D]">Updated 2026</span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">Expert Comparison</span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">30+ Factors Compared</span>
          </div>
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#F8D68D]">European Honeymoon Comparison</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.06em]" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Paris vs Santorini:<br />
            <span className="text-[#F8D68D]">City Romance or Sunset Island Luxury?</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-8 text-slate-200">
            Compare Paris and Santorini for honeymoon travel based on romance style, hotel experience, weather and the kind of unforgettable moments each destination creates.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Best for</p>
              <p className="mt-3 text-lg font-semibold">Culture-driven romance vs Aegean sunsets</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Season</p>
              <p className="mt-3 text-lg font-semibold">Apr-Jun, Sep-Oct vs May-Jun, Sep</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Style</p>
              <p className="mt-3 text-lg font-semibold">City elegance vs island serenity</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Why compare</p>
              <p className="mt-3 text-lg font-semibold">Find the best honeymoon tone for your trip</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Premium Comparison Scoreboard */}
      <PremiumScoreboard rows={scoreRows} destA="Paris" destB="Santorini" />

      {/* 3. Winner Cards */}
      <section className="mt-16">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Winner Cards</p>
          <h2 className="mt-2 text-3xl font-black">At a Glance</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bestForCards.map((card) => (
            <div key={card.label} className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#F5E6CC] to-[#D4AF37]" />
              <span className="text-3xl">{card.emoji}</span>
              <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{card.label}</p>
              <p className="mt-1 text-xl font-bold text-slate-900">{card.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Destination Showcase */}
      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <article className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-72 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1511735473114-942f81d8a1c7?q=80&w=1200"
              alt="Paris honeymoon city skyline"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Paris Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Classic European city romance</h2>
            <p className="mt-4 text-slate-700 leading-7">Paris offers timeless romance with museums, Michelin dining, river cruises and iconic landmarks. It is best for couples seeking elegant nights, cultural depth and stylish city stays.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Candlelit dinners, Seine cruises and historic neighborhoods.</li>
              <li>Luxury boutique hotels near the Eiffel Tower and Louvre.</li>
              <li>Great for couples who love art, fashion and romantic city energy.</li>
            </ul>
          </div>
        </article>
        <article className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-72 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1522706604298-0a23e23f6a44?q=80&w=1200"
              alt="Santorini caldera sunset"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Santorini Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Aegean cliffside sunset romance</h2>
            <p className="mt-4 text-slate-700 leading-7">Santorini is famous for its caldera views, whitewashed villages and sunset-led luxury. It is ideal for couples who want dramatic scenery, beach clubs and intimate island charm.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Cliffside villas with private pools and sunset views.</li>
              <li>Sea breezes, island dining and relaxed Greek hospitality.</li>
              <li>Best for couples who want memorable photo-worthy moments.</li>
            </ul>
          </div>
        </article>
      </section>

      {/* 5. Luxury Comparison Table */}
      <LuxuryComparisonTable rows={tableRows} destA="Paris" destB="Santorini" title="Paris vs Santorini Comparison Table: Cost, Romance, Luxury & More" />

      {/* 6. Cost Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Paris vs Santorini Cost Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Accommodation</h3>
            <p className="mt-4 text-slate-700 leading-7">Paris offers a wide range from boutique hotels to palace hotels. Santorini cliffside villas command premium prices, especially those with caldera views.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Food & Dining</h3>
            <p className="mt-4 text-slate-700 leading-7">Paris dining ranges from affordable bistros to Michelin-starred restaurants. Santorini dining is generally premium, especially at sunset-view tavernas.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Activities</h3>
            <p className="mt-4 text-slate-700 leading-7">Paris has many free or low-cost attractions. Santorini activities like sunset cruises and wine tours are moderately priced.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Transport</h3>
            <p className="mt-4 text-slate-700 leading-7">Paris has excellent public transport. Santorini requires taxis or ATVs for getting around the island.</p>
          </article>
        </div>
      </section>

      {/* 7. Budget Cards */}
      <HoneymoonBudgetCards cards={budgetCards} destA="Paris" destB="Santorini" />

      {/* 8. Weather Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Paris vs Santorini Weather Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Paris Weather</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Spring (Apr-Jun): Mild temperatures and blooming gardens.</li>
              <li>Fall (Sep-Oct): Pleasant weather with golden light.</li>
              <li>Winter (Nov-Mar): Cold but magical with fewer crowds.</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Santorini Weather</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Late spring (May-Jun): Warm and less crowded.</li>
              <li>Early fall (Sep): Perfect temperatures and stunning sunsets.</li>
              <li>Summer (Jul-Aug): Peak season with intense heat.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 9. Food Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Paris vs Santorini Food Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Paris Cuisine</h3>
            <p className="mt-4 text-slate-700 leading-7">Paris is the world capital of gastronomy with Michelin-starred restaurants, patisseries and charming bistros. Every meal is a cultural experience.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Santorini Dining</h3>
            <p className="mt-4 text-slate-700 leading-7">Fresh Mediterranean seafood, Greek salads, local wines and sunset cliffside dining. The food is simple, fresh and deeply satisfying.</p>
          </article>
        </div>
      </section>

      {/* 10. Luxury Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Paris vs Santorini Luxury Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7 max-w-3xl">Paris offers palace hotels, Michelin dining and bespoke shopping. Santorini offers cliffside infinity pools, private sunset terraces and boutique cave villas. Both deliver world-class luxury in completely different ways.</p>
      </section>

      {/* 11. Honeymoon Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Paris vs Santorini Honeymoon Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7">Choose Paris for culture-filled days and elegant evenings. Choose Santorini for relaxed island pace and breathtaking scenery. Both deliver unforgettable honeymoon experiences for couples.</p>
      </section>

      {/* 12. Hotels */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Best Honeymoon Hotels: Paris vs Santorini</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Paris Hotels</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Hôtel Plaza Athénée — iconic Paris glamour and luxury service.</li>
              <li>Le Bristol Paris — classic elegance in the heart of the city.</li>
              <li>Ritz Paris — legendary romance and Michelin-star fine dining.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Santorini Hotels</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Canaves Oia Suites — cliffside pools with caldera views.</li>
              <li>Grace Hotel Santorini — boutique luxury and dramatic sunsets.</li>
              <li>Perivolas Hotel — serene suites and private sea access.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 13. Romance Score */}
      <RomanceScore destA="Paris" destB="Santorini" scoreA="9/10" scoreB="9.5/10" />

      {/* 14. Couple Type Matcher */}
      <CoupleTypeSelector destA="Paris" destB="Santorini" chooseA={chooseData.chooseA} chooseB={chooseData.chooseB} />

      {/* 15. Pros & Cons */}
      <ProsCons prosA={prosConsData.prosA} consA={prosConsData.consA} prosB={prosConsData.prosB} consB={prosConsData.consB} destA="Paris" destB="Santorini" />

      {/* 16. How to choose */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Final Verdict: How to choose between Paris and Santorini</h2>
        <div className="mt-6 space-y-6 text-slate-700 leading-7">
          <p>Choose Paris if you want a honeymoon rich in culture, cuisine and iconic city attractions. Choose Santorini if you want island romance, private terraces and unforgettable seaside sunsets.</p>
          <p>If you want fashion, art and historic city nights, Paris is the ideal choice. If you want a more intimate and scenic island pace, Santorini will feel like a movie-worthy honeymoon.</p>
        </div>
      </section>

      {/* 17. FAQ */}
      <section id="faq" className="mt-16 space-y-8">
        <h2 className="text-3xl font-black">Frequently asked questions</h2>
        <div className="grid gap-6">
          {faqEntries.map((faq) => (
            <div key={faq.question} className="rounded-4xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-900">{faq.question}</h3>
              <p className="mt-4 text-slate-700 leading-7">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 18. People Also Compare */}
      <PeopleAlsoCompare links={relatedCompareLinks} />

      {/* 19. Related Guides */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Related honeymoon guides</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {relatedLinks.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-3xl border border-slate-200 px-5 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-300 hover:bg-slate-50">
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}