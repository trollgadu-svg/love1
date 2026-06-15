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
  title: "Goa vs Maldives Honeymoon Comparison | LoveVerse",
  description: "Goa vs Maldives honeymoon comparison: choose between vibrant Indian beach romance and luxury private island seclusion.",
  metadataBase: new URL("https://myloveverse.com"),
  alternates: { canonical: "https://myloveverse.com/compare/goa-vs-maldives" },
  keywords: [
    "Goa vs Maldives",
    "Goa vs Maldives honeymoon cost comparison",
    "Goa vs Maldives weather comparison",
    "Goa vs Maldives for honeymoon",
    "Goa vs Maldives for couples",
    "Goa honeymoon packages",
    "Maldives honeymoon packages",
    "beach honeymoon destinations",
    "luxury honeymoon destinations",
    "honeymoon budget comparison",
    "Goa honeymoon",
    "Maldives honeymoon",
  ],
  other: {
    "article:published_time": "2026-06-05",
    "article:modified_time": "2026-06-05",
    reviewedBy: "LoveVerse Travel Team",
    reviewedByDescription: "Expert honeymoon comparison for couples.",
    articleSection: "Honeymoon Comparison",
  },
  openGraph: {
    title: "Goa vs Maldives Honeymoon Comparison | LoveVerse",
    description: "Compare Goa and Maldives honeymoons: cultural beach charm versus private island luxury.",
    url: "https://myloveverse.com/compare/goa-vs-maldives",
    siteName: "LoveVerse",
    type: "article",
    images: [{ url: "https://myloveverse.com/images/goa-vs-maldives-compare.jpg", width: 1200, height: 630, alt: "Goa vs Maldives honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Goa vs Maldives Honeymoon Comparison | LoveVerse",
    description: "Compare Goa and Maldives honeymoons to find the best beach romance for your couple getaway.",
    images: ["https://myloveverse.com/images/goa-vs-maldives-compare.jpg"],
  },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Is Goa better than Maldives for a honeymoon?",
    answer: "Goa is better for couples who want budget-friendly beaches, cultural life and flexible experiences. Maldives is better for those seeking private island luxury and quiet overwater romance.",
  },
  {
    question: "Which destination is more affordable for honeymoon travel?",
    answer: "Goa generally offers more affordable accommodation and dining options, while Maldives is more expensive due to resort transfers and premium island experiences.",
  },
  {
    question: "When is the best time to visit Goa or Maldives for a honeymoon?",
    answer: "The best time for Goa is November to February. For Maldives, November to April gives the best weather for beach and water activities.",
  },
  {
    question: "How do Goa and Maldives honeymoon costs compare?",
    answer: "Goa costs less overall on hotels and food, while Maldives costs more because of luxury resorts, island transfers and high-end experiences.",
  },
  {
    question: "Can I combine Goa and Maldives in one honeymoon?",
    answer: "Yes, an itinerary with Goa first and Maldives second gives a dynamic contrast between local culture and private island luxury.",
  },
];

const winnerCards = [
  { label: "Best Budget", value: "Goa", emoji: "🏆" },
  { label: "Best Luxury", value: "Maldives", emoji: "🏆" },
  { label: "Best Food", value: "Goa", emoji: "🏆" },
  { label: "Best Privacy", value: "Maldives", emoji: "🏆" },
  { label: "Best Honeymoon", value: "Maldives", emoji: "🏆" },
  { label: "Best Value", value: "Goa", emoji: "🏆" },
];

const scoreRows = [
  { feature: "Budget", goa: "9/10", maldives: "5/10" },
  { feature: "Luxury", goa: "7/10", maldives: "10/10" },
  { feature: "Food", goa: "9/10", maldives: "7/10" },
  { feature: "Privacy", goa: "6/10", maldives: "10/10" },
  { feature: "Romance", goa: "8/10", maldives: "10/10" },
];

const relatedCompareLinks = [
  { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400" },
  { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=400" },
  { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali", image: "https://images.unsplash.com/photo-1502920917128-1aa500764b2f?q=80&w=400" },
];

const relatedLinks = [
  { href: "/travel/honeymoon-destinations/goa-honeymoon-guide", label: "Goa Honeymoon Guide" },
  { href: "/travel/honeymoon-destinations/maldives-honeymoon-guide", label: "Maldives Honeymoon Guide" },
  { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini" },
  { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali" },
  { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali" },
];

const bestForCards = [
  { label: "Best Luxury", value: "Maldives", emoji: "👑" },
  { label: "Best Value", value: "Goa", emoji: "💰" },
  { label: "Best Food", value: "Goa", emoji: "🍽️" },
  { label: "Best Privacy", value: "Maldives", emoji: "🤫" },
  { label: "Best Adventure", value: "Goa", emoji: "🏄" },
  { label: "Best Romance", value: "Maldives", emoji: "💕" },
  { label: "Best Photography", value: "Maldives", emoji: "📸" },
  { label: "Best Couples Experience", value: "Maldives", emoji: "💑" },
];

const budgetCards = [
  { budget: "₹1 Lakh", winner: "Goa", detail: "Affordable beach stays and local dining" },
  { budget: "₹3 Lakhs", winner: "Goa", detail: "Mid-range luxury with great value" },
  { budget: "₹5 Lakh+", winner: "Maldives", detail: "Premium overwater villa experience" },
];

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
    { "@type": "ListItem", position: 3, name: "Goa vs Maldives", item: "https://myloveverse.com/compare/goa-vs-maldives" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Goa vs Maldives Honeymoon Comparison",
  description: "A complete comparison of Goa and Maldives honeymoon travel for couples.",
  author: { "@type": "Organization", name: "LoveVerse" },
  publisher: { "@type": "Organization", name: "LoveVerse" },
  datePublished: "2026-06-05",
  dateModified: "2026-06-05",
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Goa vs Maldives Honeymoon Comparison",
  description: "A comparison guide for choosing between Goa and Maldives for a romantic honeymoon.",
  url: "https://myloveverse.com/compare/goa-vs-maldives",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LoveVerse",
  url: "https://myloveverse.com",
  logo: "https://myloveverse.com/logo.png",
};

const tableRows = [
  { feature: "Budget", destA: "⭐⭐⭐⭐⭐ Affordable", destB: "⭐⭐ Premium" },
  { feature: "Luxury", destA: "⭐⭐⭐ Mid-range", destB: "⭐⭐⭐⭐⭐ Ultra-luxury" },
  { feature: "Privacy", destA: "⭐⭐⭐ Moderate", destB: "⭐⭐⭐⭐⭐ Secluded" },
  { feature: "Food Scene", destA: "⭐⭐⭐⭐⭐ Vibrant local cuisine", destB: "⭐⭐⭐⭐ Resort dining" },
  { feature: "Romance", destA: "⭐⭐⭐⭐ Beach charm", destB: "⭐⭐⭐⭐⭐ Ultimate romance" },
  { feature: "Activities", destA: "⭐⭐⭐⭐⭐ Nightlife & water sports", destB: "⭐⭐⭐⭐ Spa & relaxation" },
  { feature: "Best Season", destA: "Nov-Feb", destB: "Nov-Apr" },
  { feature: "Honeymoon Vibe", destA: "Lively & cultural", destB: "Quiet & exclusive" },
];

const prosConsData = {
  prosA: ["Vibrant beach culture and nightlife", "Excellent and affordable local cuisine", "Wide range of accommodation options", "Easy to reach from Indian cities", "Rich Portuguese-colonial heritage"],
  consA: ["Can be crowded during peak season", "Beaches less pristine than Maldives", "Limited luxury ultra-premium resorts", "Monsoon season affects travel"],
  prosB: ["World-class overwater villas", "Unmatched privacy and seclusion", "Crystal clear waters and marine life", "Ultimate romantic experience", "Premium all-inclusive resorts"],
  consB: ["Very expensive compared to Goa", "Limited nightlife and local culture", "Requires seaplane or speedboat transfers", "Fewer dining variety outside resorts"],
};

const chooseData = {
  chooseA: ["Budget under ₹2 lakhs for your honeymoon", "Love vibrant nightlife and beach parties", "Want to explore local food and culture", "Prefer flexible, independent travel style"],
  chooseB: ["Dream of overwater villa honeymoon", "Want private, romantic escape", "Value luxury and premium service", "Seeking quiet seclusion and spa retreats"],
};

export default function Page() {
  return (
    <main className="relative overflow-hidden bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

      {/* 1. Cinematic Hero Section */}
      <section className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-slate-950/85 px-6 py-16 text-white shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
        <Image
          src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1600"
          alt="Goa romantic beach honeymoon"
          fill
          sizes="100vw"
          className="absolute inset-0 object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(17,24,39,0.85),transparent_50%)]" />
        <div className="relative mx-auto max-w-4xl space-y-8">
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8D68D]">
              Updated 2026
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Expert Comparison
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              30+ Factors Compared
            </span>
          </div>
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Honeymoon Destination Comparison</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.06em]" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Goa vs Maldives:<br />
            <span className="text-[#F8D68D]">Which Romantic Paradise Deserves Your Honeymoon?</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-8 text-slate-200">
            Compare Goa and Maldives honeymoon travel with side-by-side insight into weather, costs, hotels, food and the kind of unforgettable couple experience each destination delivers.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Best for</p>
              <p className="mt-3 text-lg font-semibold">Beach culture or private island luxury</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Season</p>
              <p className="mt-3 text-lg font-semibold">Nov-Feb vs Nov-Apr</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Style</p>
              <p className="mt-3 text-lg font-semibold">Vibrant & local vs quiet & curated</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Best for</p>
              <p className="mt-3 text-lg font-semibold">Couples seeking contrast or seclusion</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Premium Comparison Scoreboard (immediately below hero) */}
      <PremiumScoreboard rows={scoreRows} destA="Goa" destB="Maldives" />

      {/* 3. Quick Winner Scoreboard + Best For Cards */}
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

      {/* 4. Destination Showcase Cards */}
      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <article className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-72 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1517524285303-d6fc683dddf8?q=80&w=1200"
              alt="Goa beach resort"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Goa Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Goa beach life, food markets and coastal elegance</h2>
            <p className="mt-4 text-slate-700 leading-7">
              Goa combines sandy beaches, Portuguese architecture and a vibrant food scene for couples who want a romantic seaside honeymoon.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Beach shacks, seafood dinners and sunset markets.</li>
              <li>Luxury villas, boutique resorts and private pool suites.</li>
              <li>Easy access to water sports, heritage villages and beach clubs.</li>
            </ul>
          </div>
        </article>

        <article className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-72 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200"
              alt="Maldives overwater villa honeymoon"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Maldives Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Maldives overwater villas, sunset cruises and private lagoons</h2>
            <p className="mt-4 text-slate-700 leading-7">
              Maldives delivers the quintessential luxury honeymoon with private water villas, spa rituals and quiet ocean-front romance.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Overwater bungalows, private dining and private beaches.</li>
              <li>Sunset cruises, snorkeling and spa rituals.</li>
              <li>Quiet island days with premium service and romance.</li>
            </ul>
          </div>
        </article>
      </section>

      {/* 5. Luxury Comparison Table (SEO optimized) */}
      <LuxuryComparisonTable
        rows={tableRows}
        destA="Goa"
        destB="Maldives"
        title="Goa vs Maldives Comparison Table: Cost, Luxury, Romance & More"
      />

      {/* 6. Cost Comparison - SEO H2 */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Goa vs Maldives Cost Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Flights</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Goa flights are often cheaper from India and nearby international airports, while Maldives flights typically include resort transfers and can cost more for premium carriers.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Hotels</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Goa offers budget to luxury hotels along the coast. Maldives resorts are almost always luxury properties with higher nightly rates and private island exclusivity.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Food</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Goa dining is affordable, flavorful and often local. Maldives resort meals are premium and usually higher in price.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Activities</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Goa activities can be budget-friendly, while Maldives private excursions, spa experiences and curated marine adventures cost more but feel ultra-luxurious.
            </p>
          </article>
        </div>
      </section>

      {/* 7. Honeymoon Budget Cards */}
      <HoneymoonBudgetCards cards={budgetCards} destA="Goa" destB="Maldives" />

      {/* 8. Weather Comparison - SEO H2 */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Goa vs Maldives Weather Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Goa Weather Month by Month</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Nov-Feb: Ideal honeymoon weather with clear skies and warm evenings.</li>
              <li>Mar-May: Hotter days and quieter beaches before the season peaks.</li>
              <li>Jun-Oct: Monsoon brings lush scenery and quieter resorts.</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Maldives Weather Month by Month</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Nov-Apr: Best honeymoon season with calm seas and sunny days.</li>
              <li>May-Oct: Rainy season with lower rates and fewer crowds.</li>
              <li>Dec-Mar: Peak luxury season with warm days and excellent visibility.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 9. Hotel Comparison */}
      <section className="mt-16 rounded-4xl border border-[#e2e8f0] bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Best Honeymoon Hotels: Goa vs Maldives</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Goa Honeymoon Hotels</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Alila Diwa Goa — quiet beachfront luxury with private villas.</li>
              <li>W Goa — stylish resort with vibrant nightlife and wellness offerings.</li>
              <li>Park Hyatt Goa Resort — elegant gardens, pools and tropical romance.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Maldives Honeymoon Resorts</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Soneva Fushi — barefoot luxury, private dining and eco-luxe villas.</li>
              <li>Gili Lankanfushi — signature overwater villas with butler service.</li>
              <li>Conrad Maldives Rangali Island — underwater restaurant and premium spas.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 10. Food Comparison - SEO H2 */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Goa vs Maldives Food Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Goa Food Scene</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Goa is famous for fresh seafood, spicy curries and beachside cafés. The food scene blends local Konkani flavors with Portuguese influences for a memorable honeymoon dining experience.
            </p>
          </article>
          <article className="rounded-3xl bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Maldives Dining Experience</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Maldives dining is centered on private resort meals, overwater restaurants and international cuisine. Many resorts offer curated tasting menus and candlelit dinners by the lagoon.
            </p>
          </article>
        </div>
      </section>

      {/* 11. Nightlife Comparison - SEO H2 */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Goa vs Maldives Nightlife Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Goa Nightlife</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Goa is famous for its beach parties, nightclubs and vibrant nightlife scene. From beach shacks to high-end clubs, there is something for every couple looking to dance the night away.
            </p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Maldives Nightlife</h3>
            <p className="mt-4 text-slate-700 leading-7">
              Maldives nightlife is quieter and more refined — think sunset cocktails, private dinners and starlit lagoon experiences rather than clubs and loud parties.
            </p>
          </article>
        </div>
      </section>

      {/* 12. Luxury Comparison - SEO H2 */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Goa vs Maldives Luxury Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7 max-w-3xl">
          While both destinations offer luxury experiences, the nature of that luxury differs significantly. Goa provides boutique luxury with cultural charm, while Maldives delivers unmatched overwater villa extravagance.
        </p>
      </section>

      {/* 13. Honeymoon Comparison - SEO H2 */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Goa vs Maldives Honeymoon Comparison</h2>
        <div className="mt-6 space-y-6 text-slate-700 leading-7">
          <p>
            For couples planning their honeymoon, the choice between Goa and Maldives comes down to budget, style and the kind of romance you envision. Goa offers vibrant beach culture, diverse dining and value, while Maldives offers private island seclusion and overwater luxury.
          </p>
        </div>
      </section>

      {/* 14. Activities Comparison */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Activities Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Goa Activities</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Water sports, parasailing and beach cruises.</li>
              <li>Markets, nightlife and spice farm visits.</li>
              <li>Heritage tours, river cruises and coastal dining.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Maldives Activities</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Snorkeling, diving and marine safaris.</li>
              <li>Private sunset cruises and sandbank picnics.</li>
              <li>Spa rituals, overwater relaxation and ocean dining.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 15. Romance Score */}
      <RomanceScore destA="Goa" destB="Maldives" scoreA="8.5/10" scoreB="10/10" />

      {/* 16. Couple Type Matcher */}
      <CoupleTypeSelector
        destA="Goa"
        destB="Maldives"
        chooseA={chooseData.chooseA}
        chooseB={chooseData.chooseB}
      />

      {/* 17. Pros & Cons */}
      <ProsCons
        prosA={prosConsData.prosA}
        consA={prosConsData.consA}
        prosB={prosConsData.prosB}
        consB={prosConsData.consB}
        destA="Goa"
        destB="Maldives"
      />

      {/* 18. How to choose */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Final Verdict: How to choose between Goa and Maldives</h2>
        <div className="mt-6 space-y-6 text-slate-700 leading-7">
          <p>
            Choose Goa for beach culture, lively local dining and better honeymoon value. Choose Maldives for private luxury, overwater seclusion and a more intimate resort experience.
          </p>
          <p>
            If you want a honeymoon with cultural energy and coastal variety, Goa is the stronger choice. If you want a premium romantic escape with the ultimate privacy, Maldives is the better match.
          </p>
        </div>
      </section>

      {/* 19. FAQ */}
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

      {/* 20. People Also Compare */}
      <PeopleAlsoCompare links={relatedCompareLinks} />

      {/* 21. Related Guides */}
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