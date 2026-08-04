import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage"
import { getSEOTitle } from '@/lib/seo-utils';;
import Script from "next/script";
import { Metadata } from "next";
const pageUrl = "https://www.myloveverse.com/compare/goa-vs-maldives";

import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp
} from "lucide-react";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
  description: "Detailed Goa vs Maldives comparison for honeymoon 2026 — compare cost, romance, weather, luxury hotels, food scene, and choose the perfect beach escape for your love story.",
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
    "LoveVerse",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Goa vs Maldives: Best Honeymoon Destination Comparison 2026",
    description: "Compare Goa and Maldives honeymoons — cost, romance, weather, luxury hotels, food scene and choose the perfect beach escape.",
    url: "https://www.myloveverse.com/compare/goa-vs-maldives",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://www.myloveverse.com/images/goa-vs-maldives-compare.jpg", width: 1200, height: 630, alt: "Goa vs Maldives honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
    description: "Compare Goa and Maldives for your dream honeymoon — expert analysis on cost, romance, weather, hotels and food.",
    images: ["https://www.myloveverse.com/images/goa-vs-maldives-compare.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Is Goa better than Maldives for a honeymoon?",
    answer: "Goa is better for couples who want budget-friendly beaches, cultural life and flexible experiences. Maldives is better for those seeking private island luxury and quiet overwater romance. Your choice depends on budget and the style of romance you envision."
  },
  {
    question: "Which destination is more affordable for honeymoon travel?",
    answer: "Goa generally offers more affordable accommodation and dining options, while Maldives is more expensive due to resort transfers and premium island experiences. A luxury Goa trip costs a fraction of a comparable Maldives experience."
  },
  {
    question: "When is the best time to visit Goa or Maldives for a honeymoon?",
    answer: "The best time for Goa is November to February when the weather is perfect for beach activities and exploration. For Maldives, November to April gives the best weather for beach and water activities with calm seas and sunny days."
  },
  {
    question: "How do Goa and Maldives honeymoon costs compare?",
    answer: "Goa costs significantly less overall on hotels and food, with luxury options available at moderate prices. Maldives costs more because of luxury resorts, seaplane transfers and high-end experiences. A Goa honeymoon can be 60-70% cheaper than a comparable Maldives trip."
  },
  {
    question: "Can I combine Goa and Maldives in one honeymoon?",
    answer: "Yes, an itinerary with Goa first and Maldives second gives a dynamic contrast between vibrant local culture and private island luxury. This combination offers the best of both worlds for adventurous couples."
  },
];

const scoreRows = [
  { feature: "Budget", goa: "9/10", maldives: "5/10" },
  { feature: "Luxury", goa: "7/10", maldives: "10/10" },
  { feature: "Food", goa: "9/10", maldives: "7/10" },
  { feature: "Privacy", goa: "6/10", maldives: "10/10" },
  { feature: "Romance", goa: "8/10", maldives: "10/10" },
  { feature: "Activities", goa: "9/10", maldives: "7/10" },
];

const bestForCards = [
  { label: "Best Luxury", value: "Maldives", emoji: "👑" },
  { label: "Best Value", value: "Goa", emoji: "💰" },
  { label: "Best Food", value: "Goa", emoji: "🍽️" },
  { label: "Best Privacy", value: "Maldives", emoji: "🤫" },
  { label: "Best Adventure", value: "Goa", emoji: "🏄" },
  { label: "Best Romance", value: "Maldives", emoji: "💕" },
  { label: "Best Photography", value: "Maldives", emoji: "📸" },
  { label: "Best Couples", value: "Maldives", emoji: "💑" },
];

const budgetCards = [
  { budget: "₹1L / $1.2K", winner: "Goa", detail: "Affordable beach stays and local dining" },
  { budget: "₹3L / $3.6K", winner: "Goa", detail: "Mid-range luxury with great value" },
  { budget: "₹5L+ / $6K+", winner: "Maldives", detail: "Premium overwater villa experience" },
];

const tableRows = [
  { feature: "Budget", destA: "⭐⭐⭐⭐⭐ Affordable", destB: "⭐⭐ Premium" },
  { feature: "Budget (USD)", destA: "$500 - $1,500", destB: "$5,000 - $10,000" },
  { feature: "Budget (INR)", destA: "₹40K - ₹1.2L", destB: "₹4.2L - ₹8.3L" },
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

const masterclassTopics = [
  { icon: Compass, title: "How To Choose Between Goa And Maldives", desc: "A step-by-step guide to match your honeymoon style with the perfect beach destination." },
  { icon: MapPin, title: "Best Times To Visit Goa vs Maldives", desc: "Seasonal guide for peak romance, avoiding monsoons and enjoying perfect beach weather." },
  { icon: Sun, title: "How To Plan A Goa-Maldives Combined Honeymoon", desc: "The ultimate itinerary blending vibrant Indian beach culture with private island luxury." },
  { icon: Camera, title: "Most Romantic Activities In Goa vs Maldives", desc: "Curated experiences that bring couples closer in both beach paradises." },
  { icon: Globe, title: "Budget Planning For Goa Or Maldives Honeymoon", desc: "From budget-friendly Goa to ultra-luxury Maldives — plan your perfect trip." },
  { icon: Wine, title: "Best Resorts For Romance In Goa And Maldives", desc: "Where to stay for the most romantic honeymoon experience in each destination." },
  { icon: Heart, title: "How To Plan A Surprise Proposal In Goa Or Maldives", desc: "Step-by-step guide to an unforgettable beach proposal in either paradise." },
];

const footerHubLinks = [
  { category: "Destinations", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Goa Guide", href: "/travel/honeymoon-destinations/goa-honeymoon-guide" },
    { title: "Maldives Guide", href: "/travel/romantic-destinations/maldives-honeymoon-guide" },
  ]},
  { category: "Comparisons", links: [
    { title: "Paris vs Santorini", href: "/compare/paris-vs-santorini" },
    { title: "Maldives vs Bali", href: "/compare/maldives-vs-bali" },
    { title: "Kashmir vs Manali", href: "/compare/kashmir-vs-manali" },
    { title: "Goa vs Maldives", href: "/compare/goa-vs-maldives" },
  ]},
  { category: "Travel Resources", links: [
    { title: "Date Ideas", href: "/date-ideas" },
    { title: "Proposal Ideas", href: "/proposal-ideas" },
    { title: "Love Stories", href: "/love-stories" },
    { title: "Travel Date Ideas", href: "/date-ideas/travel-date-ideas" },
    { title: "Love Letter Generator", href: "/love-letter-generator" },
  ]},
  { category: "Inspiration", links: [
    { title: "Love Letters", href: "/love-letters" },
    { title: "Romantic Quotes", href: "/quotes" },
    { title: "Gift Ideas", href: "/gifts" },
    { title: "Luxury Gifts", href: "/gifts/luxury-romantic-gifts" },
    { title: "Proposal Ideas", href: "/proposal-ideas" },
  ]},
];

export default function Page() {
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
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "https://www.myloveverse.com/compare" },
      { "@type": "ListItem", position: 3, name: "Goa vs Maldives", item: "https://www.myloveverse.com/compare/goa-vs-maldives" },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Goa vs Maldives Honeymoon Comparison 2026",
    description: "An expert comparison of Goa and Maldives honeymoon experiences for couples planning their dream beach escape.",
    author: { "@type": "Organization", name: "LoveVerse" },
    publisher: { "@type": "Organization", name: "LoveVerse" },
    datePublished: "2026-06-05",
    dateModified: "2026-06-24",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    logo: "https://www.myloveverse.com/logo.png",
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Goa vs Maldives Honeymoon Comparison",
    description: "Detailed comparison of Goa and Maldives for honeymoon, covering cost, romance, weather, hotels, food and activities.",
    url: "https://www.myloveverse.com/compare/goa-vs-maldives",
  };

  return (
    <>
      <Script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <Script id="collection-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

        {/* ─────── HERO ─────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <SmartImage
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310091/rayyu-maldives-xPsFXsbXJRg-unsplash_w0mffo.jpg"
              alt="Goa vs Maldives - Honeymoon Comparison"
              className="object-cover scale-105"
              priority
              sizes="100vw"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,168,31,0.08),transparent_60%)]" />

          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
              <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">
                LoveVerse Destination Comparison 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">
                Goa vs Maldives
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                Vibrant Beach Culture or Private Island Luxury?
              </span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Compare Goa and Maldives for your dream honeymoon — expert analysis on cost, romance, weather, luxury hotels, food scene, and the unforgettable moments each beach paradise creates.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              <Link
                href="#comparison-table"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]"
              >
                <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
                View Comparison
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#faq"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
              >
                Browse FAQ
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
              {[
                { value: "30+", label: "Factors Compared" },
                { value: "2", label: "Destinations" },
                { value: "Expert", label: "Analysis" },
                { value: "2026", label: "Updated Guide" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 md:mt-20 flex flex-col items-center animate-bounce">
              <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-amber-400/40 to-transparent" />
            </div>
          </div>
        </section>

        {/* ─────── BEST FOR CARDS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">At A Glance</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Winner Cards</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {bestForCards.map((card) => (
              <div
                key={card.label}
                className="relative overflow-hidden rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500/50 via-amber-300 to-amber-500/50" />
                <span className="text-2xl md:text-3xl">{card.emoji}</span>
                <p className="mt-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-amber-400/80 font-medium">{card.label}</p>
                <p className="mt-1 text-sm md:text-lg font-bold text-white/90">{card.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── DESTINATION SHOWCASE ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Destinations</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Meet The Destinations</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310085/nikos-zacharoulis-O2wgGEZVvA4-unsplash_kxn8ok.jpg"
                  alt="Goa beach resort"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Goa Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Goa Beach Life, Food Markets & Coastal Elegance</h3>
                <p className="text-xs md:text-sm text-white/60">Goa combines sandy beaches, Portuguese architecture and a vibrant food scene for couples who want a romantic seaside honeymoon with cultural charm.</p>
              </div>
            </article>
            <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310086/mike-swigunski-k9Zeq6EH_bk-unsplash_dxflcv.jpg"
                  alt="Maldives overwater villa honeymoon"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Maldives Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Overwater Villas, Sunset Cruises & Private Lagoons</h3>
                <p className="text-xs md:text-sm text-white/60">Maldives delivers the quintessential luxury honeymoon with private water villas, spa rituals and quiet ocean-front romance in pure paradise.</p>
              </div>
            </article>
          </div>
        </section>

        {/* ─────── PREMIUM COMPARISON SCOREBOARD ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Scoreboard</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Premium Comparison Scoreboard</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Factor</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Goa</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Maldives</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {scoreRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.feature}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.goa}</td>
                    <td className="py-2 md:py-3 text-amber-400">{row.maldives}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─────── GEO COMPARISON TABLE ─────── */}
        <section id="comparison-table" className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Quick Comparison</p>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Goa vs Maldives Comparison Table: Cost, Luxury, Romance & More</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Feature</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Goa</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Maldives</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {tableRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.feature}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-white/70">{row.destA}</td>
                    <td className="py-2 md:py-3 text-white/70">{row.destB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─────── BUDGET CARDS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Budget Guide</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Honeymoon Budget Comparison</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5">
            {budgetCards.map((card) => (
              <div
                key={card.budget}
                className="relative overflow-hidden rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-7 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500/50 via-amber-300 to-amber-500/50" />
                <p className="text-lg md:text-2xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{card.budget}</p>
                <p className="mt-2 text-sm md:text-lg font-bold text-amber-400">{card.winner}</p>
                <p className="mt-1 text-[10px] md:text-sm text-white/40">{card.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── AEO: COST COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Goa vs Maldives Cost Comparison — Which Is More Expensive?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Goa is significantly more affordable than Maldives for honeymoon travel. Accommodation in Goa ranges from budget guesthouses to luxury beach resorts at a fraction of Maldives prices. Local Goan cuisine is incredibly affordable and delicious, while Maldives resort dining commands premium prices. Flights to Goa are cheaper, especially from Indian cities, while Maldives requires additional seaplane or speedboat transfers. Overall, a Goa honeymoon costs 60-70% less than a comparable Maldives trip, making it ideal for budget-conscious couples.
          </p>
        </section>

        {/* ─────── AEO: WEATHER COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Goa vs Maldives Weather Comparison — Best Time To Visit</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Goa's best season is November to February with clear skies, warm days and perfect beach weather. The monsoon season from June to October brings lush greenery and quieter resorts. Maldives is best from November to April during the dry northeast monsoon with calm seas and sunny days. The rainy season from May to October offers lower rates but more cloud cover. For a combined trip, December to February provides excellent weather in both destinations.
          </p>
        </section>

        {/* ─────── AEO: FOOD COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Goa vs Maldives Food Comparison — Which Has Better Cuisine?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Goa wins decisively for food lovers. Goan cuisine is a vibrant blend of local Konkani flavors with Portuguese influences — fresh seafood, spicy curries, beachside shacks and fine-dining restaurants offer incredible variety at affordable prices. Maldives dining is primarily resort-based with international cuisine, overwater restaurants and private candlelit dinners. While the quality in Maldives is excellent, the variety is limited and prices are significantly higher. For couples who love culinary exploration, Goa is the superior choice.
          </p>
        </section>

        {/* ─────── AEO: LUXURY COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Goa vs Maldives Luxury Comparison — Which Is More Luxurious?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            While both destinations offer luxury experiences, the nature of that luxury differs significantly. Goa provides boutique luxury with cultural charm at more accessible prices. Maldives delivers unmatched overwater villa extravagance with private island seclusion, butler service and world-class spas. For absolute luxury and privacy, Maldives is the winner. For couples who want luxury with cultural experiences and better value, Goa offers exceptional boutique resorts and premium experiences.
          </p>
        </section>

        {/* ─────── AEO: HOTELS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Hotels: Goa vs Maldives</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Goa Honeymoon Hotels</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Alila Diwa Goa — quiet beachfront luxury with private villas</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> W Goa — stylish resort with vibrant nightlife and wellness</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Park Hyatt Goa Resort — elegant gardens, pools and tropical romance</li>
              </ul>
            </div>
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Maldives Honeymoon Resorts</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Soneva Fushi — barefoot luxury and eco-luxe villas</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Gili Lankanfushi — signature overwater villas with butler service</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Conrad Maldives Rangali Island — underwater restaurant and premium spas</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─────── PROS & CONS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Pros & Cons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Goa vs Maldives Pros & Cons</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Goa Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosA.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Goa Cons</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.consA.map((con, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5 shrink-0">—</span> {con}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Maldives Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosB.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Maldives Cons</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.consB.map((con, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5 shrink-0">—</span> {con}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─────── EEAT ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">The Love Of Travel</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Choosing The Right Beach Honeymoon Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Your honeymoon is a once-in-a-lifetime celebration of your love, and choosing between Goa and Maldives shapes your entire experience as a couple. At LoveVerse, we believe every couple deserves a honeymoon that matches their vision — whether that means dancing at vibrant beach shacks in Goa or enjoying complete privacy in a Maldives overwater villa. Our expert comparison helps you navigate the differences in cost, culture, romance and activities.
              </p>
              <p>
                Both destinations offer incredible <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic getaways</Link> that have created countless love stories. Explore our complete <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link> guide for more beach inspiration, and if you are planning a proposal, browse our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link>. Capture your feelings before the trip with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── EEAT: FINAL VERDICT ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Final Verdict</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Final Verdict: How To Choose Between Goa And Maldives</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4">
              <p>
                <strong>Choose Goa</strong> for beach culture, lively local dining, vibrant nightlife and better honeymoon value. Goa is perfect for couples who want cultural energy, coastal variety, and a mix of relaxation with adventure at an affordable price.
              </p>
              <p>
                <strong>Choose Maldives</strong> for private luxury, overwater seclusion and a more intimate resort experience. Maldives is ideal for couples who want the ultimate romantic escape with complete privacy and world-class service.
              </p>
              <p>
                If you want a honeymoon with cultural energy and coastal variety, Goa is the stronger choice. If you want a premium romantic escape with the ultimate privacy, Maldives is the better match. Explore more <Link href="/travel" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel inspiration</Link> and read <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> from couples who found their perfect beach paradise.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Beach Honeymoon Planning Masterclass</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-6xl mx-auto text-xs md:text-base text-white/40">
              Everything you need to know about planning the perfect beach honeymoon in Goa or Maldives.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
            {masterclassTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <div
                  key={topic.title}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]"
                >
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400">
                      <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="text-xs md:text-lg font-bold text-white/80 group-hover:text-white transition-colors">{topic.title}</h3>
                      <p className="mt-1 text-[10px] md:text-sm text-white/40 leading-relaxed">{topic.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ─────── FAQ ─────── */}
        <section id="faq" className="max-w-6xl mx-auto px-5 py-8 md:py-20 border-t border-white/5">
          <div className="text-center mb-6 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">FAQ</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Frequently Asked Questions</span>
            </h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            {faqEntries.map((faq, index) => (
              <details
                key={index}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/10 open:bg-white/[0.04]"
              >
                <summary className="flex cursor-pointer items-center justify-between text-xs md:text-lg font-semibold text-white/80 group-open:text-white">
                  <span>{faq.question}</span>
                  <span className="ml-3 md:ml-4 text-base md:text-xl text-amber-400 transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-2 md:mt-3 text-[10px] md:text-sm leading-6 md:leading-7 text-white/40">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ─────── PEOPLE ALSO COMPARE ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">More Comparisons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">People Also Compare</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5">
            {[
              { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg" },
              { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg" },
              { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
              >
                <div className="relative aspect-[16/9]">
                  <SmartImage src={item.image} alt={item.label} className="object-cover transition-all duration-700 group-hover:scale-110" aspectRatio="16/9" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <h3 className="text-sm md:text-lg font-bold">{item.label}</h3>
                  <div className="mt-1 md:mt-2 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Compare Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── RELATED GUIDES ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Related Guides</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">More Honeymoon Inspiration</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {[
              { href: "/travel/honeymoon-destinations/goa-honeymoon-guide", label: "Goa Honeymoon Guide", icon: Heart },
              { href: "/travel/honeymoon-destinations/maldives-honeymoon-guide", label: "Maldives Honeymoon Guide", icon: Heart },
              { href: "/travel/romantic-destinations", label: "Romantic Destinations", icon: Globe },
              { href: "/travel/proposal-destinations", label: "Proposal Destinations", icon: Gem },
              { href: "/date-ideas/travel-date-ideas", label: "Travel Date Ideas", icon: Plane },
              { href: "/love-stories", label: "Love Stories", icon: BookOpen },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.label}</h3>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────── FOOTER INTERLINK HUB ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore LoveVerse</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">More Travel Inspiration</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            {footerHubLinks.map((group) => (
              <div key={group.category}>
                <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-3 md:mb-5">{group.category}</h3>
                <ul className="space-y-2 md:space-y-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-2 text-xs md:text-base text-white/50 hover:text-amber-400 transition-colors"
                      >
                        <span className="w-1 h-1 rounded-full bg-amber-500/30 group-hover:bg-amber-400 transition-colors" />
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─────── CTA ─────── */}
        <section className="pb-32 px-6 lg:px-10">
          <div className="max-w-[1500px] mx-auto">
            <div className="relative overflow-hidden rounded-[50px] bg-gradient-to-br from-amber-500 via-rose-500 to-pink-600 p-10 sm:p-16 lg:p-24">
              <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-white font-black text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.0] tracking-[-2px]">
                  Start Planning Your
                  <span className="block">Dream Beach Honeymoon</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Whether you choose Goa or Maldives, your perfect beach romantic getaway awaits. Explore more destinations, proposal ideas, and love stories to inspire your journey.
                </p>
                <Link
                  href="/share-your-story"
                  className="inline-flex mt-10 items-center justify-center h-[64px] px-10 rounded-full bg-white text-[#09122C] font-black hover:scale-105 transition-transform"
                >
                  Share Your Love Story
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}