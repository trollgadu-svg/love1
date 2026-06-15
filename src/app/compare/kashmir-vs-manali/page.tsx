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
  title: "Kashmir vs Manali Honeymoon Comparison | LoveVerse",
  description: "Kashmir vs Manali honeymoon comparison: choose between alpine lake luxury and hill station adventure for couples.",
  metadataBase: new URL("https://myloveverse.com"),
  alternates: { canonical: "https://myloveverse.com/compare/kashmir-vs-manali" },
  keywords: [
    "Kashmir vs Manali",
    "Kashmir vs Manali honeymoon comparison",
    "Kashmir vs Manali honeymoon cost",
    "Kashmir vs Manali weather comparison",
    "Kashmir vs Manali for honeymoon",
    "Kashmir honeymoon",
    "Manali honeymoon",
    "mountain honeymoon",
    "Himalayan honeymoon",
    "Indian hill station honeymoon",
    "luxury mountain romance",
    "adventure honeymoon destinations",
  ],
  other: {
    "article:published_time": "2026-06-05",
    "article:modified_time": "2026-06-05",
    reviewedBy: "LoveVerse Travel Team",
    reviewedByDescription: "Expert mountain honeymoon recommendations.",
    articleSection: "Honeymoon Comparison",
  },
  openGraph: {
    title: "Kashmir vs Manali Honeymoon Comparison | LoveVerse",
    description: "Compare Kashmir and Manali honeymoon travel for couples seeking mountain romance.",
    url: "https://myloveverse.com/compare/kashmir-vs-manali",
    siteName: "LoveVerse",
    type: "article",
    images: [{ url: "https://myloveverse.com/images/kashmir-vs-manali-compare.jpg", width: 1200, height: 630, alt: "Kashmir vs Manali honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashmir vs Manali Honeymoon Comparison | LoveVerse",
    description: "Compare Kashmir and Manali honeymoon destinations for the best mountain romance.",
    images: ["https://myloveverse.com/images/kashmir-vs-manali-compare.jpg"],
  },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Is Kashmir or Manali better for a honeymoon?",
    answer: "Kashmir is better for calm lake romance and luxury houseboats, while Manali is better if you want hill station charm, adventure and cozy cafes.",
  },
  {
    question: "Which is more affordable, Kashmir or Manali?",
    answer: "Manali is typically more affordable, while high-end luxury stays in Kashmir can be more expensive.",
  },
  {
    question: "What is the best season for a Kashmir or Manali honeymoon?",
    answer: "Kashmir is best from April to October. Manali is best from May to June and September to October for pleasant weather.",
  },
  {
    question: "Can we combine Kashmir and Manali in one trip?",
    answer: "Yes, combining Kashmir and Manali gives a varied mountain honeymoon with lakes, valleys, pine forests and alpine adventure.",
  },
];

const scoreRows = [
  { feature: "Romance", kashmir: "9/10", manali: "8/10" },
  { feature: "Adventure", kashmir: "7/10", manali: "9/10" },
  { feature: "Luxury", kashmir: "9/10", manali: "7/10" },
  { feature: "Budget", kashmir: "6/10", manali: "8/10" },
  { feature: "Access", kashmir: "7/10", manali: "8/10" },
];

const relatedCompareLinks = [
  { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives", image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=400" },
  { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400" },
  { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali", image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=400" },
];

const relatedLinks = [
  { href: "/travel/honeymoon-destinations/kashmir-honeymoon-guide", label: "Kashmir Honeymoon Guide" },
  { href: "/travel/honeymoon-destinations/manali-honeymoon-guide", label: "Manali Honeymoon Guide" },
  { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives" },
  { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini" },
  { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali" },
];

const bestForCards = [
  { label: "Best Luxury", value: "Kashmir", emoji: "👑" },
  { label: "Best Adventure", value: "Manali", emoji: "🏔️" },
  { label: "Best Romance", value: "Kashmir", emoji: "💕" },
  { label: "Best Value", value: "Manali", emoji: "💰" },
  { label: "Best Lake Views", value: "Kashmir", emoji: "🏞️" },
  { label: "Best Cafes", value: "Manali", emoji: "☕" },
  { label: "Best Photography", value: "Kashmir", emoji: "📸" },
  { label: "Best Winter Sports", value: "Manali", emoji: "⛷️" },
];

const budgetCards = [
  { budget: "₹50k", winner: "Manali", detail: "Budget-friendly cottages and local dining" },
  { budget: "₹1.5 Lakhs", winner: "Manali", detail: "Great mid-range options available" },
  { budget: "₹3 Lakh+", winner: "Kashmir", detail: "Premium houseboat and luxury resort experience" },
];

const tableRows = [
  { feature: "Romantic Mood", destA: "Tranquil lake romance", destB: "Cozy mountain adventure" },
  { feature: "Budget", destA: "Moderate to premium", destB: "Budgets start lower" },
  { feature: "Best Season", destA: "Apr-Oct", destB: "May-Jun, Sep-Oct" },
  { feature: "Top Highlights", destA: "Houseboats, gardens, lakes", destB: "Cafes, adventure, snow views" },
  { feature: "Couple Style", destA: "Calm and luxurious", destB: "Active and scenic" },
  { feature: "Accommodation", destA: "⭐⭐⭐⭐⭐ Premium resorts", destB: "⭐⭐⭐⭐ Cozy lodges" },
  { feature: "Food Scene", destA: "⭐⭐⭐⭐ Kashmiri cuisine", destB: "⭐⭐⭐⭐⭐ Cafe culture" },
  { feature: "Activities", destA: "Shikara rides, gardens", destB: "Trekking, rafting, skiing" },
];

const prosConsData = {
  prosA: ["Breathtaking Dal Lake and houseboat experiences", "Rich Mughal gardens and scenic valleys", "Premium luxury resorts with mountain views", "Unique Kashmiri cuisine and hospitality", "Peaceful and romantic atmosphere"],
  consA: ["Higher costs for premium experiences", "Limited nightlife and evening activities", "Can be crowded during peak summer", "Access can be affected by weather"],
  prosB: ["Excellent value for money", "Thriving cafe culture and local food", "Wide range of adventure activities", "Cozy wooden cottages and lodges", "Easy to combine with nearby attractions"],
  consB: ["Can be very crowded in peak season", "Less luxury ultra-premium options", "Weather can be unpredictable", "Some areas very touristy"],
};

const chooseData = {
  chooseA: ["Dream of staying on a luxury houseboat on Dal Lake", "Love serene gardens, calm waters and mountain views", "Prefer a slow, romantic pace with premium experiences", "Want to experience unique Kashmiri culture"],
  chooseB: ["Love adventure activities like trekking and rafting", "Enjoy cozy cafes, wooden lodges and vibrant markets", "Want a mix of scenic drives and mountain explorations", "Prefer better value for your honeymoon budget"],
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
    { "@type": "ListItem", position: 3, name: "Kashmir vs Manali", item: "https://myloveverse.com/compare/kashmir-vs-manali" },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Kashmir vs Manali Honeymoon Comparison",
  description: "A detailed comparison of Kashmir and Manali honeymoon travel for romantic couples.",
  author: { "@type": "Organization", name: "LoveVerse" },
  publisher: { "@type": "Organization", name: "LoveVerse" },
  datePublished: "2026-06-05",
  dateModified: "2026-06-05",
};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Kashmir vs Manali Honeymoon Comparison",
  description: "A comparison guide for choosing between Kashmir and Manali for a romantic mountain honeymoon.",
  url: "https://myloveverse.com/compare/kashmir-vs-manali",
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
          src="https://images.unsplash.com/photo-1502920917128-1aa500764b2f?q=80&w=1600"
          alt="Kashmir honeymoon lake romance"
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
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Mountain Honeymoon Comparison</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.06em]" style={{ fontFamily: "var(--font-playfair), serif" }}>
            Kashmir vs Manali:<br />
            <span className="text-[#F8D68D]">Alpine Lake Luxury or Hill Station Adventure?</span>
          </h1>
          <p className="max-w-3xl text-base sm:text-lg leading-8 text-slate-200">
            Compare Kashmir and Manali for mountain honeymoon travel with insight into lodging styles, climate, romance pace, activities and what makes each destination unforgettable.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Best for</p>
              <p className="mt-3 text-lg font-semibold">Quiet lake stays vs lively mountain charm</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Season</p>
              <p className="mt-3 text-lg font-semibold">Apr-Oct vs May-Jun, Sep-Oct</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Style</p>
              <p className="mt-3 text-lg font-semibold">Luxury calm vs adventure cozy</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.35em] text-[#F8D68D]">Why compare</p>
              <p className="mt-3 text-lg font-semibold">Choose the right mountain honeymoon mood</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Premium Comparison Scoreboard */}
      <PremiumScoreboard rows={scoreRows} destA="Kashmir" destB="Manali" />

      {/* 3. Winner Cards - Best For */}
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
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200"
              alt="Kashmir lake houseboat honeymoon"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Kashmir Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Serene lakes, houseboats and valley romance</h2>
            <p className="mt-4 text-slate-700 leading-7">Kashmir offers a honeymoon filled with Dal Lake houseboats, private gardens and alpine luxury. Its quiet beauty is perfect for couples who want scenic calm and premium hospitality.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Luxury houseboats, lakeside resorts and Mughal garden serenity.</li>
              <li>Private valley views, waterfall hikes and snowy mountain evenings.</li>
              <li>Ideal for intimate couple experiences in a peaceful setting.</li>
            </ul>
          </div>
        </article>
        <article className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
          <div className="relative h-72 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1519817650390-64a93db51114?q=80&w=1200"
              alt="Manali mountain cottage honeymoon"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Manali Honeymoon</p>
            <h2 className="mt-4 text-3xl font-semibold">Hillside charm, adventure and cozy cottages</h2>
            <p className="mt-4 text-slate-700 leading-7">Manali blends pine forests, cottages and mountain cafés with a sense of adventure. It is ideal for couples who want a romantic base plus easy access to hikes, river rafting and scenic drives.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-5">
              <li>Pine-fringed villages, snow-covered ridges and cozy lodge stays.</li>
              <li>Adventure activities, local markets and warm mountain cuisine.</li>
              <li>Best for couples who want active days balanced by romantic evenings.</li>
            </ul>
          </div>
        </article>
      </section>

      {/* 5. Luxury Comparison Table */}
      <LuxuryComparisonTable rows={tableRows} destA="Kashmir" destB="Manali" title="Kashmir vs Manali Comparison Table: Romance, Adventure, Cost & More" />

      {/* 6. Cost Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Kashmir vs Manali Cost Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Accommodation</h3>
            <p className="mt-4 text-slate-700 leading-7">Kashmir houseboats and luxury resorts command premium rates, while Manali offers more budget-friendly cottages and lodges with great value.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Food & Dining</h3>
            <p className="mt-4 text-slate-700 leading-7">Manali's cafe culture is very affordable. Kashmir's fine dining and houseboat meals are typically more expensive but offer unique experiences.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Activities</h3>
            <p className="mt-4 text-slate-700 leading-7">Shikara rides and garden visits in Kashmir are moderately priced. Manali adventure activities like rafting and trekking offer excellent value.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Transport</h3>
            <p className="mt-4 text-slate-700 leading-7">Both destinations require similar travel costs from major Indian cities, with Manali being slightly easier to reach by road.</p>
          </article>
        </div>
      </section>

      {/* 7. Budget Cards */}
      <HoneymoonBudgetCards cards={budgetCards} destA="Kashmir" destB="Manali" />

      {/* 8. Weather Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Kashmir vs Manali Weather Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Kashmir Weather</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Apr-Oct: Best season with pleasant temperatures and clear skies.</li>
              <li>Nov-Feb: Snowfall transforms the valley into a winter wonderland.</li>
              <li>Mar: Spring blooms make gardens and valleys spectacular.</li>
            </ul>
          </article>
          <article className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-6">
            <h3 className="text-2xl font-semibold">Manali Weather</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>May-Jun: Warm days perfect for outdoor adventures.</li>
              <li>Sep-Oct: Clear skies and golden foliage — ideal for honeymoons.</li>
              <li>Dec-Feb: Heavy snowfall for winter sports enthusiasts.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 9. Food Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Kashmir vs Manali Food Comparison</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Kashmiri Cuisine</h3>
            <p className="mt-4 text-slate-700 leading-7">Famous for Wazwan, Rogan Josh and Yakhni. The rich Mughlai-inspired cuisine is a highlight of any Kashmir honeymoon, best enjoyed in houseboats or heritage restaurants.</p>
          </article>
          <article className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Manali Food Scene</h3>
            <p className="mt-4 text-slate-700 leading-7">Manali boasts a vibrant cafe culture with Tibetan momos, steaming thukpa and trendy mountain cafes. Perfect for couples who love casual dining with scenic views.</p>
          </article>
        </div>
      </section>

      {/* 10. Luxury Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Kashmir vs Manali Luxury Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7 max-w-3xl">Kashmir leads in luxury with its premium houseboats, heritage palaces and world-class resorts. Manali offers cozy, boutique luxury that focuses on alpine charm rather than opulence.</p>
      </section>

      {/* 11. Honeymoon Comparison - SEO */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 shadow-sm">
        <h2 className="text-3xl font-black">Kashmir vs Manali Honeymoon Comparison</h2>
        <p className="mt-4 text-slate-700 leading-7">For couples, Kashmir is the top pick for serene lakefront luxury, while Manali wins for adventure-filled mountain romance. Your choice depends on whether you want calm scenic beauty or energetic mountain exploration.</p>
      </section>

      {/* 12. Hotels */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Best Honeymoon Hotels: Kashmir vs Manali</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Kashmir Stays</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>The Lalit Grand Palace Srinagar — lake views and heritage luxury.</li>
              <li>Vivanta Dal View — lakeside elegance with romantic dining.</li>
              <li>Khyber Himalayan Resort & Spa — alpine seclusion and spa treatments.</li>
            </ul>
          </article>
          <article className="rounded-3xl bg-[#f8fafc] p-6 shadow-sm">
            <h3 className="text-2xl font-semibold">Top Manali Stays</h3>
            <ul className="mt-4 space-y-3 text-slate-700 list-disc pl-5">
              <li>Span Resort & Spa — upscale cottages by the river with mountain views.</li>
              <li>Solang Valley Resort — cozy alpine retreat near adventure activities.</li>
              <li>The Himalayan — charming wooden villas with fireplace lounges.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* 13. Romance Score */}
      <RomanceScore destA="Kashmir" destB="Manali" scoreA="9/10" scoreB="7.5/10" />

      {/* 14. Couple Type Matcher */}
      <CoupleTypeSelector destA="Kashmir" destB="Manali" chooseA={chooseData.chooseA} chooseB={chooseData.chooseB} />

      {/* 15. Pros & Cons */}
      <ProsCons prosA={prosConsData.prosA} consA={prosConsData.consA} prosB={prosConsData.prosB} consB={prosConsData.consB} destA="Kashmir" destB="Manali" />

      {/* 16. How to choose */}
      <section className="mt-16 rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-3xl font-black">Final Verdict: How to choose between Kashmir and Manali</h2>
        <div className="mt-6 space-y-6 text-slate-700 leading-7">
          <p>Pick Kashmir for a slower honeymoon with houseboat privacy and luxurious valley retreats. Pick Manali for a more energetic honeymoon with mountain drives, hiking and cozy village experiences.</p>
          <p>If you want mountain romance with high-end service and calm scenery, Kashmir is the clear choice. If you want a mix of adventure and cozy winter-lodge charm, Manali will feel more dynamic.</p>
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