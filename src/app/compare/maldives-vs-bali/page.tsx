import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage"
import { getSEOTitle } from '@/lib/seo-utils';;
import Script from "next/script";
import { Metadata } from "next";
const pageUrl = "https://www.myloveverse.com/compare/maldives-vs-bali";

import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp
} from "lucide-react";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
  description: "Detailed Maldives vs Bali comparison for honeymoon 2026 — compare cost, romance, weather, luxury resorts, food scene, and choose the perfect tropical escape for your love story.",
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
    "LoveVerse",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Maldives vs Bali: Best Honeymoon Destination Comparison 2026",
    description: "Compare Maldives and Bali honeymoons — cost, romance, weather, luxury resorts, food scene and choose the perfect tropical escape.",
    url: "https://www.myloveverse.com/compare/maldives-vs-bali",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://www.myloveverse.com/images/maldives-vs-bali-compare.jpg", width: 1200, height: 630, alt: "Maldives vs Bali honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
    description: "Compare Maldives and Bali for your dream honeymoon — expert analysis on cost, romance, weather, resorts and food.",
    images: ["https://www.myloveverse.com/images/maldives-vs-bali-compare.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Is Maldives or Bali better for honeymoon romance?",
    answer: "Maldives is better for secluded luxury and overwater privacy. Bali is better for cultural exploration, beach clubs and wellness retreats. Your choice depends on whether you want quiet lagoon luxury or a vibrant tropical experience."
  },
  {
    question: "Which destination offers better value for honeymoon couples?",
    answer: "Bali offers better overall value with luxury villas at a fraction of Maldives prices. Maldives is more expensive due to resort transfers and premium overwater villa experiences, but delivers unparalleled seclusion and luxury."
  },
  {
    question: "When should we visit Maldives or Bali for a honeymoon?",
    answer: "Visit Maldives from November to April for the best weather. Bali is best from April to October. The dry seasons in both destinations offer calm seas, sunny days and perfect romantic conditions for couples."
  },
  {
    question: "Can we book both Maldives and Bali in one honeymoon?",
    answer: "Yes, combining Maldives and Bali creates an incredible honeymoon that blends private island luxury with cultural tropical adventure. A 12-16 day itinerary allows 5-7 days in each destination with a direct flight between them."
  },
  {
    question: "Which has better beaches — Maldives or Bali?",
    answer: "Maldives has superior beaches with powdery white sand, crystal-clear turquoise waters and pristine coral reefs. Bali's beaches are beautiful but can be crowded, with darker sand in some areas. For pristine beach romance, Maldives wins."
  },
];

const scoreRows = [
  { feature: "Privacy", maldives: "10/10", bali: "7/10" },
  { feature: "Culture", maldives: "6/10", bali: "9/10" },
  { feature: "Value", maldives: "5/10", bali: "8/10" },
  { feature: "Romance", maldives: "9/10", bali: "8/10" },
  { feature: "Activities", maldives: "7/10", bali: "9/10" },
  { feature: "Food", maldives: "7/10", bali: "9/10" },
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
  { budget: "$3k / ₹2.5L", winner: "Bali", detail: "Great value with diverse experiences" },
  { budget: "$5k / ₹4.2L", winner: "Bali", detail: "Luxury villas and premium dining" },
  { budget: "$8k+ / ₹6.6L+", winner: "Maldives", detail: "Overwater villa and private island experience" },
];

const tableRows = [
  { feature: "Romantic Mood", destA: "Private island calm", destB: "Beach culture and wellness" },
  { feature: "Budget (USD)", destA: "$5,000 - $10,000", destB: "$1,500 - $3,000" },
  { feature: "Budget (INR)", destA: "₹4.2L - ₹8.3L", destB: "₹1.2L - ₹2.5L" },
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

const masterclassTopics = [
  { icon: Compass, title: "How To Choose Between Maldives And Bali", desc: "A step-by-step guide to match your honeymoon style with the perfect tropical destination." },
  { icon: MapPin, title: "Best Times To Visit Maldives vs Bali", desc: "Seasonal guide for peak romance, avoiding monsoons and enjoying perfect weather." },
  { icon: Sun, title: "How To Plan A Maldives-Bali Combined Honeymoon", desc: "The ultimate itinerary blending private island luxury with cultural tropical adventure." },
  { icon: Camera, title: "Most Romantic Activities In Maldives vs Bali", desc: "Curated experiences that bring couples closer in both tropical paradises." },
  { icon: Globe, title: "Budget Planning For Maldives Or Bali Honeymoon", desc: "From budget-friendly Bali villas to ultra-luxury Maldives overwater suites." },
  { icon: Wine, title: "Best Resorts For Romance In Maldives And Bali", desc: "Where to stay for the most romantic honeymoon experience in each destination." },
  { icon: Heart, title: "How To Plan A Surprise Proposal In Maldives Or Bali", desc: "Step-by-step guide to an unforgettable tropical proposal in either paradise." },
];

const footerHubLinks = [
  { category: "Destinations", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Bali Guide", href: "/travel/romantic-destinations/bali-for-couples" },
    { title: "Maldives Guide", href: "/travel/romantic-destinations/maldives-honeymoon-guide" },
  ]},
  { category: "Comparisons", links: [
    { title: "Paris vs Santorini", href: "/compare/paris-vs-santorini" },
    { title: "Goa vs Maldives", href: "/compare/goa-vs-maldives" },
    { title: "Kashmir vs Manali", href: "/compare/kashmir-vs-manali" },
    { title: "Maldives vs Bali", href: "/compare/maldives-vs-bali" },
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
      { "@type": "ListItem", position: 3, name: "Maldives vs Bali", item: "https://www.myloveverse.com/compare/maldives-vs-bali" },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Maldives vs Bali Honeymoon Comparison 2026",
    description: "An expert comparison of Maldives and Bali honeymoon experiences for couples planning their dream tropical escape.",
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
    name: "Maldives vs Bali Honeymoon Comparison",
    description: "Detailed comparison of Maldives and Bali for honeymoon, covering cost, romance, weather, resorts, food and activities.",
    url: "https://www.myloveverse.com/compare/maldives-vs-bali",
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
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310086/mike-swigunski-k9Zeq6EH_bk-unsplash_dxflcv.jpg"
              alt="Maldives vs Bali - Honeymoon Comparison"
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
                Maldives vs Bali
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                Private Island Luxury or Vibrant Tropical Paradise?
              </span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Compare Maldives and Bali for your dream honeymoon — expert analysis on romance, cost, weather, luxury resorts, food scene, and the unforgettable moments each tropical paradise creates.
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

            {/* Scroll indicator */}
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
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310091/rayyu-maldives-xPsFXsbXJRg-unsplash_w0mffo.jpg"
                  alt="Maldives overwater villa honeymoon"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Maldives Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Luxury Overwater Privacy</h3>
                <p className="text-xs md:text-sm text-white/60">Maldives is the ultimate honeymoon destination for couples who want private water villas, spa treatments, and quiet ocean romance in pure seclusion.</p>
              </div>
            </article>
            <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg"
                  alt="Bali temple honeymoon"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Bali Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Cultural Beaches And Wellness Rituals</h3>
                <p className="text-xs md:text-sm text-white/60">Bali offers rice terraces, temples, beach clubs and boutique villas — ideal for couples who want both relaxation, cultural discovery and vibrant tropical energy.</p>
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
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Maldives</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Bali</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {scoreRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.feature}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.maldives}</td>
                    <td className="py-2 md:py-3 text-amber-400">{row.bali}</td>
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
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Maldives vs Bali Comparison Table: Cost, Luxury, Culture & More</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Feature</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Maldives</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Bali</th>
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
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Maldives vs Bali Cost Comparison — Which Is More Expensive?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Bali offers significantly better value than Maldives for luxury honeymoon experiences. A luxury villa in Bali costs a fraction of a comparable overwater villa in Maldives. Bali dining, activities and transportation are also much more affordable. Maldives commands premium prices due to its remote island locations, seaplane transfers and all-inclusive resort model. For budget-conscious couples, Bali delivers incredible romance at a fraction of the cost. For those seeking the ultimate luxury experience without budget constraints, Maldives offers unparalleled seclusion and overwater luxury.
          </p>
        </section>

        {/* ─────── AEO: WEATHER COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Maldives vs Bali Weather Comparison — Best Time To Visit</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Maldives is best visited from November to April during the dry northeast monsoon, with calm seas and sunny days perfect for beach romance. The rainy season from May to October brings lower rates but more clouds. Bali's dry season runs from April to October with sunny days and perfect beach weather. November to March is Bali's rainy season but still warm with fewer tourists. For a combined trip, the window from April to November offers the best overlap of good weather in both destinations.
          </p>
        </section>

        {/* ─────── AEO: FOOD COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Maldives vs Bali Food Comparison — Which Has Better Cuisine?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Bali has an incredibly diverse and affordable food scene — from local warungs serving authentic Balinese cuisine to world-class restaurants, trendy cafes and beachfront dining. The variety is unmatched. Maldives dining is primarily resort-based with international cuisine, overwater restaurants and private candlelit dinners. While the quality is high in Maldives, variety is limited compared to Bali. For foodie couples who love exploring new flavors every meal, Bali is the clear winner.
          </p>
        </section>

        {/* ─────── AEO: LUXURY COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Maldives vs Bali Luxury Comparison — Which Is More Luxurious?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Maldives represents the pinnacle of tropical luxury with iconic overwater villas, private island resorts, butler service and world-class spas. The entire experience is curated for seclusion and indulgence. Bali offers luxurious experiences at a more accessible price point — private pool villas, clifftop resorts, wellness retreats and boutique hotels that still feel world-class. While Maldives wins for absolute luxury and privacy, Bali offers exceptional luxury experiences that provide better value and more variety.
          </p>
        </section>

        {/* ─────── AEO: RESORTS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Hotels: Maldives vs Bali</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Maldives Resorts</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Gili Lankanfushi — barefoot luxury and water villa privacy</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Soneva Fushi — eco-luxe villas and private dining experiences</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Conrad Maldives Rangali Island — underwater restaurant and spa retreats</li>
              </ul>
            </div>
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Bali Resorts</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Four Seasons Resort Bali at Sayan — jungle villas and wellness rituals</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Alila Uluwatu — clifftop views and intimate ocean dining</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> The Mulia Bali — luxurious beachfront living with resort village feel</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─────── PROS & CONS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Pros & Cons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Maldives vs Bali Pros & Cons</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Maldives Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosA.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Maldives Cons</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.consA.map((con, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5 shrink-0">—</span> {con}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Bali Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosB.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Bali Cons</h3>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Choosing The Right Tropical Honeymoon Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Your honeymoon is one of the most important trips you will ever take, and choosing between Maldives and Bali is a decision that shapes your entire experience as a newlywed couple. At LoveVerse, we understand that every couple has a unique vision of paradise — whether that means absolute privacy in an overwater villa or a vibrant cultural adventure through temples, rice terraces and beach clubs.
              </p>
              <p>
                Both Maldives and Bali are world-class <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> that have inspired countless love stories. Our expert comparison helps you understand the nuances — from budget and weather to romance and activities — so you can choose the destination that truly reflects your love story. Explore our complete <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link> guide for more tropical inspiration.
              </p>
              <p>
                Whether you choose the overwater luxury of Maldives or the cultural richness of Bali, the most important factor is that your honeymoon feels authentic to you. For proposal planning in either paradise, explore our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link>. And capture your feelings before the trip with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── EEAT: FINAL VERDICT ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Final Verdict</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Final Verdict: How To Choose Between Maldives And Bali</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4">
              <p>
                <strong>Choose Maldives</strong> for a honeymoon centered on quiet luxury, private overwater villas and ocean romance. It is the ultimate destination for couples who want complete seclusion, world-class service and the most Instagrammable tropical experience on earth.
              </p>
              <p>
                <strong>Choose Bali</strong> for a honeymoon with culture, wellness retreats, diverse dining and a more varied itinerary. Bali offers incredible value for luxury experiences, vibrant energy and endless opportunities for discovery — from ancient temples to surf breaks.
              </p>
              <p>
                If you want every moment to feel intimate and serene, Maldives is the better fit. If you want options for temples, beaches, wellness and dining, Bali gives a more varied and culturally rich tropical honeymoon. Explore more <Link href="/travel" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel inspiration</Link> and read <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> from couples who found paradise.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Tropical Honeymoon Planning Masterclass</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-6xl mx-auto text-xs md:text-base text-white/40">
              Everything you need to know about planning the perfect honeymoon in Maldives or Bali.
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
              { href: "/compare/paris-vs-santorini", label: "Paris vs Santorini", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310673/johnny-africa-_ZX0S27D3fw-unsplash_wpbblo.jpg" },
              { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310670/ashutosh-saraswat-CXyz3qljaH8-unsplash_wtk1im.jpg" },
              { href: "/compare/kashmir-vs-manali", label: "Kashmir vs Manali", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310399/naman-jaswani-Xpwj1j1HX34-unsplash_clcaj5.jpg" },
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
              { href: "/travel/honeymoon-destinations/maldives-honeymoon-guide", label: "Maldives Honeymoon Guide", icon: Heart },
              { href: "/travel/honeymoon-destinations/bali-honeymoon-guide", label: "Bali Honeymoon Guide", icon: Heart },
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
                  <span className="block">Dream Tropical Honeymoon</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Whether you choose Maldives or Bali, your perfect tropical romantic getaway awaits. Explore more destinations, proposal ideas, and love stories to inspire your journey.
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