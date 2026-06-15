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
  title: "Maldives vs Bali Honeymoon Comparison | LoveVerse",
  description: "Maldives vs Bali honeymoon comparison: choose between private island luxury and cultural tropical romance.",
  metadataBase: new URL("https://myloveverse.com"),
  alternates: { canonical: "https://myloveverse.com/compare/maldives-vs-bali" },
  keywords: [
    "Maldives vs Bali",
    "Maldives vs Bali honeymoon comparison",
    "Maldives vs Bali cost",
    "Maldives vs Bali weather",
    "Maldives vs Bali best honeymoon",
    "Maldives honeymoon",
    "Bali honeymoon",
    "tropical honeymoon comparison",
    "private island honeymoon",
    "cultural honeymoon Bali",
    "best island honeymoon guide",
  ],
  other: {
    "article:published_time": "2026-06-05",
    "article:modified_time": "2026-06-05",
    reviewedBy: "LoveVerse Travel Team",
    reviewedByDescription: "Expert honeymoon comparison recommendations.",
    articleSection: "Honeymoon Comparison",
  },
  openGraph: {
    title: "Maldives vs Bali Honeymoon Comparison | LoveVerse",
    description: "Compare Maldives and Bali honeymoons to find the ideal tropical romance.",
    url: "https://myloveverse.com/compare/maldives-vs-bali",
    siteName: "LoveVerse",
    type: "article",
    images: [{ url: "https://myloveverse.com/images/maldives-vs-bali-compare.jpg", width: 1200, height: 630, alt: "Maldives vs Bali honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maldives vs Bali Honeymoon Comparison | LoveVerse",
    description: "Compare Maldives and Bali honeymoons for best tropical couple travel.",
    images: ["https://myloveverse.com/images/maldives-vs-bali-compare.jpg"],
  },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Is Maldives or Bali better for honeymoon romance?",
    answer: "Maldives is better for secluded luxury and overwater privacy. Bali is better for cultural exploration, beach clubs and wellness retreats.",
  },
  {
    question: "Which destination offers better value for honeymoon couples?",
    answer: "Bali offers better overall value, while Maldives is more expensive due to resort transfers and premium villa experiences.",
  },
  {
    question: "When should we visit Maldives or Bali for a honeymoon?",
    answer: "Visit Maldives from November to April, and Bali from April to October for the best weather and romantic atmosphere.",
  },
  {
    question: "Can we book both Maldives and Bali in one honeymoon?",
    answer: "Yes, combining Maldives and Bali makes a honeymoon that blends private island luxury with cultural tropical adventure.",
  },
];

const scoreRows = [
  { feature: "Privacy", maldives: "10/10", bali: "7/10" },
  { feature: "Culture", maldives: "6/10", bali: "9/10" },
  { feature: "Value", maldives: "5/10", bali: "8/10" },
  { feature: "Romance", maldives: "9/10", bali: "8/10" },
  { feature: "Activities", maldives: "7/10", bali: "9/10" },
];

const relatedCompareLinks = [
  { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=400" },
  { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali", image: "https://images.unsplash.com/photo-1502920917128-1aa500764b2f?q=80&w=400" },
  { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400" },
];

const relatedLinks = [
  { href: "/travel/honeymoon-destinations/maldives-honeymoon-guide", label: "Maldives Honeymoon Guide" },
  { href: "/travel/honeymoon-destinations/bali-honeymoon-guide", label: "Bali Honeymoon Guide" },
  { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives" },
  { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali" },
  { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini" },
];

const bestForCards = [
  { label: "Best Luxury", value: "Maldives", emoji: "👑" },
  { label: "Best Culture", value: "Bali", emoji: "🏛️" },
  { label: "Best Privacy", value: "Maldives", emoji: "🤫" },
  { label: "Best Value", value: "Bali", emoji: "💰" },
  { label: "Best Romance", value: "Maldives", emoji: "💕" },
  { label: "Best Adventure", value: "Bali", emoji: "🏄" },
  { label: "Best Photography", value: "Maldives", emoji: "📸" },
  { label: "Best Wellness", value: "Bali", emoji: "🧘" },
];

const budgetCards = [
  { budget: "$3k", winner: "Bali", detail: "Great value with diverse experiences" },
  { budget: "$5k", winner: "Bali", detail: "Luxury villas and premium dining" },
  { budget: "$8k+", winner: "Maldives", detail: "Overwater villa and private island experience" },
];

const tableRows = [
  { feature: "Romantic Mood", destA: "Private island calm", destB: "Beach culture and wellness" },
  { feature: "Budget", destA: "High", destB: "Moderate" },
  { feature: "Best Season", destA: "Nov-Apr", destB: "Apr-Oct" },
  { feature: "Top Highlights", destA: "Overwater villas, spa rituals", destB: "Temples, rice terraces, beach clubs" },
  { feature: "Couple Style", destA: "Luxury seclusion", destB: "Tropical variety" },
  { feature: "Food Scene", destA: "⭐⭐⭐⭐ Resort dining", destB: "⭐⭐⭐⭐⭐ Local & international" },
  { feature: "Activities", destA: "Snorkeling, diving, spa", destB: "Surfing, yoga, temple tours" },
  { feature: "Nightlife", destA: "⭐⭐ Quiet & refined", destB: "⭐⭐⭐⭐⭐ Beach clubs & bars" },
];

const prosConsData = {
  prosA: ["World's best overwater villa experiences", "Unmatched privacy and seclusion", "Crystal clear waters with incredible marine life", "Ultimate romantic and luxury experience", "Premium all-inclusive resort packages"],
  consA: ["Extremely expensive compared to Bali", "Limited cultural and local experiences", "Requires seaplane or speedboat transfers", "Fewer dining and entertainment options"],
  prosB: ["Rich cultural experiences and temple visits", "Excellent value for luxury experiences", "Diverse landscapes from beaches to rice terraces", "Vibrant food scene and beach clubs", "Wellness retreats and yoga culture"],
  consB: ["Can be crowded in popular areas", "Beaches less pristine than Maldives", "Traffic can be challenging", "Less privacy in resort areas"],
};

const chooseData = {
  chooseA: ["Dream of staying in an overwater villa", "Want complete privacy and seclusion", "Value luxury and premium service above all", "Seeking a slow, romantic pace focused on each other"],
  chooseB: ["Love cultural exploration and temple visits", "Want diverse activities from surfing to yoga", "Enjoy vibrant beach clubs and local food", "Prefer better value with varied experiences"],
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
    { "@type": "ListItem", position: 3, name: "Maldives vs Bali", item: "https://myloveverse.com/compare/maldives-vs-bali" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Maldives vs Bali Honeymoon Comparison",
  description: "A detailed comparison of Maldives and Bali honeymoon travel for couples.",
  author: { "@type": "Organization", name: "LoveVerse" },
  publisher: { "@type": "Organization", name: "LoveVerse" },
  datePublished: "2026-06-05",
  dateModified: "2026-06-05",
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Maldives vs Bali Honeymoon Comparison",
  description: "A comparison guide for choosing between Maldives and Bali for a romantic tropical honeymoon.",
  url: "https://myloveverse.com/compare/maldives-vs-bali",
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
          src="https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1600"
          alt="Maldives honeymoon island romance"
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
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Tropical Honeymoon Comparison</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.06em]" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Maldives vs Bali:<br />
            <span className="text-[#F8D68D]">Private Island Luxury or Vibrant Tropical Paradise?</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-8 text-slate-200">
            Compare Maldives and Bali honeymoons to decide whether your ideal couple trip is quiet lagoon luxury or a culturally rich tropical getaway.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Best for</p>
              <p className="mt-3 text-lg font-semibold">Secluded luxury vs cultural tropical escape</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Season</p>
              <p className="mt-3 text-lg font-semibold">Nov-Apr vs Apr-Oct</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Style</p>
              <p className="mt-3 text-lg font-semibold">Private lagoon romance vs beach culture & wellness</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Why compare</p>
              <p className="mt-3 text-lg font-semibold">Pinpoint the honeymoon vibe that suits you</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Premium Comparison Scoreboard */}
      <PremiumScoreboard rows={scoreRows} destA="Maldives" destB="Bali" />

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
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200"
              alt="Maldives overwater villa honeymoon"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Maldives Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Luxury overwater privacy</h2>
            <p className="mt-4 text-slate-700 leading-7">Maldives is the ultimate honeymoon destination for couples who want private water villas, spa treatments, and quiet ocean romance.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Overwater villas with direct lagoon access.</li>
              <li>Private dining, sunset cruises and spa rituals.</li>
              <li>Perfect for a calm, high-end honeymoon experience.</li>
            </ul>
          </div>
        </article>
        <article className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-72 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200"
              alt="Bali temple honeymoon"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Bali Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Cultural beaches and wellness rituals</h2>
            <p className="mt-4 text-slate-700 leading-7">Bali offers rice terraces, temples, beach clubs and boutique villas. It is ideal for couples who want both relaxation and cultural discovery.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Private pool villas, jungle retreats and beachfront resorts.</li>
              <li>Temple ceremonies, yoga, dining and surfside evenings.</li>
              <li>Best for a more varied tropical honeymoon.</li>
            </ul>
          </div>
        </article>
      </section>

      {/* 5. Luxury Comparison Table */}
      <LuxuryComparisonTable rows={tableRows} destA="Maldives" destB="Bali" title="Maldives vs Bali Comparison Table: Cost, Luxury, Culture & More" />

      {/* 6. Cost Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Maldives vs Bali Cost Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Accommodation</h3>
            <p className="mt-4 text-slate-700 leading-7">Maldives resorts start at premium rates with overwater villas commanding top prices. Bali offers everything from budget guesthouses to luxury villas at much better value.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Food & Dining</h3>
            <p className="mt-4 text-slate-700 leading-7">Bali has an incredibly affordable and diverse food scene. Maldives dining is mostly resort-based and significantly more expensive.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Activities</h3>
            <p className="mt-4 text-slate-700 leading-7">Bali activities from temple tours to surf lessons are very affordable. Maldives excursions like private snorkeling and spa treatments are premium-priced.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Transfers</h3>
            <p className="mt-4 text-slate-700 leading-7">Bali is easily accessible with direct flights. Maldives requires additional seaplane or speedboat transfers that add significant cost.</p>
          </article>
        </div>
      </section>

      {/* 7. Budget Cards */}
      <HoneymoonBudgetCards cards={budgetCards} destA="Maldives" destB="Bali" />

      {/* 8. Weather Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Maldives vs Bali Weather Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Maldives Weather</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Nov-Apr: Best honeymoon season with calm seas and sunny days.</li>
              <li>May-Oct: Rainy season with lower rates and fewer crowds.</li>
              <li>Dec-Mar: Peak luxury season with warm days and excellent visibility.</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Bali Weather</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Apr-Oct: Dry season with sunny days and perfect beach weather.</li>
              <li>Nov-Mar: Rainy season but still warm with fewer tourists.</li>
              <li>Jul-Sep: Peak season with best surfing conditions.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 9. Food Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Maldives vs Bali Food Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Maldives Dining</h3>
            <p className="mt-4 text-slate-700 leading-7">Resort-based dining with international cuisine, overwater restaurants and private candlelit dinners. High quality but limited variety compared to Bali.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Bali Food Scene</h3>
            <p className="mt-4 text-slate-700 leading-7">Incredibly diverse from local warungs to world-class restaurants. Balinese cuisine, fresh seafood and trendy cafes make every meal an adventure.</p>
          </article>
        </div>
      </section>

      {/* 10. Luxury Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Maldives vs Bali Luxury Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7 max-w-3xl">Maldives represents the pinnacle of tropical luxury with overwater villas and private island resorts. Bali offers luxurious experiences at a fraction of the cost, with boutique villas and wellness retreats that still feel world-class.</p>
      </section>

      {/* 11. Honeymoon Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Maldives vs Bali Honeymoon Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7">Choose Maldives for a honeymoon centered on quiet luxury, private villas and ocean romance. Choose Bali for a honeymoon with culture, wellness retreats and a more diverse itinerary.</p>
      </section>

      {/* 12. Hotels */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Best Honeymoon Hotels: Maldives vs Bali</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Maldives Resorts</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Gili Lankanfushi — barefoot luxury and water villa privacy.</li>
              <li>Soneva Fushi — eco-luxe villas and private dining experiences.</li>
              <li>Conrad Maldives Rangali Island — underwater restaurant and spa retreats.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Bali Resorts</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Four Seasons Resort Bali at Sayan — jungle villas and wellness rituals.</li>
              <li>Alila Uluwatu — clifftop views and intimate ocean dining.</li>
              <li>The Mulia Bali — luxurious beachfront living with a resort village feel.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 13. Romance Score */}
      <RomanceScore destA="Maldives" destB="Bali" scoreA="9.5/10" scoreB="8/10" />

      {/* 14. Couple Type Matcher */}
      <CoupleTypeSelector destA="Maldives" destB="Bali" chooseA={chooseData.chooseA} chooseB={chooseData.chooseB} />

      {/* 15. Pros & Cons */}
      <ProsCons prosA={prosConsData.prosA} consA={prosConsData.consA} prosB={prosConsData.prosB} consB={prosConsData.consB} destA="Maldives" destB="Bali" />

      {/* 16. How to choose */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Final Verdict: How to choose between Maldives and Bali</h2>
        <div className="mt-6 space-y-6 text-slate-700 leading-7">
          <p>Choose Maldives for a honeymoon centered on quiet luxury, private villas and ocean romance. Choose Bali for a honeymoon with culture, wellness retreats and a more diverse itinerary.</p>
          <p>If you want every moment to feel intimate and serene, Maldives is the better fit. If you want options for temples, beaches, wellness and dining, Bali gives a more varied tropical honeymoon.</p>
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