import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage"
import { getSEOTitle } from '@/lib/seo-utils';;
import Script from "next/script";
import { Metadata } from "next";
const pageUrl = "https://www.myloveverse.com/compare/paris-vs-santorini";

import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp
} from "lucide-react";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
  description: "Detailed Paris vs Santorini comparison for honeymoon 2026 — compare cost, romance, weather, luxury hotels, food scene, and choose the perfect romantic escape for your love story.",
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
    "Paris honeymoon guide",
    "Santorini honeymoon guide",
    "LoveVerse",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Paris vs Santorini: Best Honeymoon Destination Comparison 2026",
    description: "Compare Paris and Santorini honeymoons — cost, romance, weather, luxury hotels, food scene and choose the perfect romantic escape.",
    url: "https://www.myloveverse.com/compare/paris-vs-santorini",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://www.myloveverse.com/images/paris-vs-santorini-compare.jpg", width: 1200, height: 630, alt: "Paris vs Santorini honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
    description: "Compare Paris and Santorini for your dream honeymoon — expert analysis on cost, romance, weather, hotels and food.",
    images: ["https://www.myloveverse.com/images/paris-vs-santorini-compare.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Should I pick Paris or Santorini for my honeymoon?",
    answer: "Pick Paris for culture, cuisine and iconic city romance. Pick Santorini for dramatic island sunsets, boutique villas and relaxed coastal luxury. Your choice depends on whether you prefer urban elegance (Paris) or scenic seclusion (Santorini)."
  },
  {
    question: "Which destination is more romantic for couples?",
    answer: "Both are exceptionally romantic. Paris offers Eiffel Tower proposals, Seine river cruises and candlelit bistros. Santorini offers caldera sunset views, cliffside infinity pools and intimate cave hotels. Santorini edges ahead for natural scenery, Paris for cultural romance."
  },
  {
    question: "What is the best time to honeymoon in Paris or Santorini?",
    answer: "Paris is best in spring (April-June) or fall (September-October) for mild weather and fewer crowds. Santorini is best in late spring (May-June) and early fall (September) when crowds are smaller, weather is warm, and sunsets are spectacular."
  },
  {
    question: "Can we visit both Paris and Santorini in one honeymoon?",
    answer: "Yes, combining Paris with Santorini creates a perfect honeymoon that blends world-class city culture with breathtaking Greek island romance. A 10-14 day itinerary allows 4-5 days in each destination with a short flight between them."
  },
  {
    question: "Which is more expensive — Paris or Santorini honeymoon?",
    answer: "A Santorini honeymoon is generally more expensive for luxury experiences, especially cliffside villas with caldera views. Paris offers a wider range from boutique hotels to palace hotels with more dining options across price points."
  },
];

const scoreRows = [
  { feature: "Romance", paris: "9/10", santorini: "10/10" },
  { feature: "Food", paris: "10/10", santorini: "8/10" },
  { feature: "Scenery", paris: "8/10", santorini: "10/10" },
  { feature: "Luxury", paris: "8/10", santorini: "9/10" },
  { feature: "Travel", paris: "9/10", santorini: "7/10" },
  { feature: "Value", paris: "8/10", santorini: "6/10" },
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
  { budget: "€3k / ₹2.5L", winner: "Paris", detail: "Budget-friendly stays and bistro dining" },
  { budget: "€5k / ₹4.2L", winner: "Paris", detail: "Luxury hotels and fine dining experiences" },
  { budget: "€8k+ / ₹6.6L+", winner: "Santorini", detail: "Cliffside villas and caldera views" },
];

const tableRows = [
  { feature: "Romantic Mood", destA: "Elegant city romance", destB: "Sunset island magic" },
  { feature: "Budget (USD)", destA: "$3,000 - $5,000", destB: "$3,500 - $6,000" },
  { feature: "Budget (INR)", destA: "₹2.5L - ₹4.2L", destB: "₹2.9L - ₹5L" },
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

const masterclassTopics = [
  { icon: Compass, title: "How To Choose Between Paris And Santorini", desc: "A step-by-step guide to match your honeymoon style with the perfect destination." },
  { icon: MapPin, title: "Best Times To Visit Paris vs Santorini", desc: "Seasonal guide for peak romance, avoiding crowds and enjoying perfect weather." },
  { icon: Sun, title: "How To Plan A Paris-Santorini Combined Honeymoon", desc: "The ultimate itinerary that blends city culture with island romance." },
  { icon: Camera, title: "Most Romantic Activities In Paris vs Santorini", desc: "Curated experiences that bring couples closer in both destinations." },
  { icon: Globe, title: "Budget Planning For Your Paris Or Santorini Honeymoon", desc: "Affordable tips and luxury splurges for every budget range." },
  { icon: Wine, title: "Best Hotels For Romance In Paris And Santorini", desc: "Where to stay for the most romantic honeymoon experience." },
  { icon: Heart, title: "How To Plan A Surprise Proposal In Paris Or Santorini", desc: "Step-by-step guide to planning an unforgettable proposal in either destination." },
];

const footerHubLinks = [
  { category: "Destinations", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Paris Guide", href: "/travel/romantic-destinations/paris-for-couples" },
    { title: "Santorini Guide", href: "/travel/romantic-destinations/santorini-romance-guide" },
  ]},
  { category: "Comparisons", links: [
    { title: "Maldives vs Bali", href: "/compare/maldives-vs-bali" },
    { title: "Goa vs Maldives", href: "/compare/goa-vs-maldives" },
    { title: "Kashmir vs Manali", href: "/compare/kashmir-vs-manali" },
    { title: "Paris vs Santorini", href: "/compare/paris-vs-santorini" },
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
      { "@type": "ListItem", position: 3, name: "Paris vs Santorini", item: "https://www.myloveverse.com/compare/paris-vs-santorini" },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Paris vs Santorini Honeymoon Comparison 2026",
    description: "An expert comparison of Paris and Santorini honeymoon experiences for couples planning their dream romantic escape.",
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
    name: "Paris vs Santorini Honeymoon Comparison",
    description: "Detailed comparison of Paris and Santorini for honeymoon, covering cost, romance, weather, hotels, food and activities.",
    url: "https://www.myloveverse.com/compare/paris-vs-santorini",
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
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076409/pexels-diego-f-parra-33199-15532995_viqiq8.jpg"
              alt="Paris vs Santorini - Honeymoon Comparison"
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
                Paris vs Santorini
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                City Romance or Sunset Island Luxury?
              </span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Compare Paris and Santorini for your dream honeymoon — expert analysis on romance, cost, weather, luxury hotels, food scene, and the unforgettable moments each destination creates.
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
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20">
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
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
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg"
                  alt="Paris honeymoon city skyline"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Paris Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Classic European City Romance</h3>
                <p className="text-xs md:text-sm text-white/60">Paris offers timeless romance with museums, Michelin dining, river cruises and iconic landmarks — best for couples seeking elegant nights and cultural depth.</p>
              </div>
            </article>
            <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310673/johnny-africa-_ZX0S27D3fw-unsplash_wpbblo.jpg"
                  alt="Santorini caldera sunset"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Santorini Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Aegean Cliffside Sunset Romance</h3>
                <p className="text-xs md:text-sm text-white/60">Santorini is famous for its caldera views, whitewashed villages and sunset-led luxury — ideal for couples who want dramatic scenery and intimate island charm.</p>
              </div>
            </article>
          </div>
        </section>

        {/* ─────── PREMIUM COMPARISON SCOREBOARD ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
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
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Paris</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Santorini</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {scoreRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.feature}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.paris}</td>
                    <td className="py-2 md:py-3 text-amber-400">{row.santorini}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─────── GEO COMPARISON TABLE ─────── */}
        <section id="comparison-table" className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Quick Comparison</p>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Paris vs Santorini Comparison Table: Cost, Romance, Luxury & More</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Feature</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Paris</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Santorini</th>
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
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
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Paris vs Santorini Cost Comparison — Which Is More Expensive?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            A Santorini honeymoon is generally more expensive than Paris for luxury experiences, especially cliffside villas with caldera views. Paris offers a wider range of accommodation from boutique hotels to palace hotels, with more dining options across price points. For budget-conscious couples, Paris provides better value with affordable bistros and public transport. However, Santorini's private villa experience and sunset dining create a unique luxury that justifies the premium for many couples.
          </p>
        </section>

        {/* ─────── AEO: WEATHER COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Paris vs Santorini Weather Comparison — Best Time To Visit</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Paris is best visited in spring (April-June) and fall (September-October) for mild temperatures and blooming gardens. Winter (November-March) is cold but magical with fewer crowds. Santorini shines in late spring (May-June) and early fall (September) when weather is warm and crowds are smaller. Summer (July-August) is peak season with intense heat and higher prices. For a combined trip, late May to early June offers the best weather in both destinations.
          </p>
        </section>

        {/* ─────── AEO: FOOD COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Paris vs Santorini Food Comparison — Which Has Better Cuisine?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Paris is the undisputed world capital of gastronomy with 100+ Michelin-starred restaurants, world-class patisseries, and charming bistros on every corner. Every meal in Paris is a cultural experience. Santorini offers fresh Mediterranean seafood, Greek salads, local wines, and sunset cliffside dining — the food is simple, fresh, and deeply satisfying. For foodie couples, Paris offers unmatched culinary depth, while Santorini excels in romantic settings and authentic local flavors.
          </p>
        </section>

        {/* ─────── AEO: LUXURY COMPARISON ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Paris vs Santorini Luxury Comparison — Which Is More Luxurious?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Paris offers palace hotels, Michelin-star dining, private shopping experiences, and bespoke services at legendary establishments like Hôtel Plaza Athénée and Ritz Paris. Santorini offers cliffside infinity pools, private sunset terraces, boutique cave villas, and intimate spa experiences with caldera views at properties like Canaves Oia Suites and Grace Hotel. Both deliver world-class luxury in completely different ways — Paris for cultured opulence, Santorini for natural seclusion.
          </p>
        </section>

        {/* ─────── AEO: HOTELS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Hotels: Paris vs Santorini</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Paris Hotels</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Hôtel Plaza Athénée — iconic Paris glamour and luxury service</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Le Bristol Paris — classic elegance in the heart of the city</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Ritz Paris — legendary romance and Michelin-star fine dining</li>
              </ul>
            </div>
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Santorini Hotels</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Canaves Oia Suites — cliffside pools with caldera views</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Grace Hotel Santorini — boutique luxury and dramatic sunsets</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Perivolas Hotel — serene suites and private sea access</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─────── PROS & CONS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Pros & Cons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Paris vs Santorini Pros & Cons</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Paris Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosA.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Paris Cons</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.consA.map((con, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5 shrink-0">—</span> {con}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Santorini Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosB.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Santorini Cons</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.consB.map((con, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5 shrink-0">—</span> {con}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─────── EEAT: WHY THIS COMPARISON MATTERS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">The Love Of Travel</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Choosing The Right Honeymoon Destination Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Your honeymoon is the first chapter of your married life together, and choosing the right destination sets the tone for your journey as a couple. At LoveVerse, we believe that every couple deserves a honeymoon that reflects their unique love story — whether that means strolling hand in hand through the cobblestone streets of Paris or watching a fiery sunset from a cliffside villa in Santorini. Our expert comparison helps you understand the nuances of each destination, from budget and weather to romance and luxury.
              </p>
              <p>
                The science of honeymoon planning shows that couples who align their destination choice with their shared values and travel style report higher satisfaction and stronger memories. Paris offers cultural depth, world-class cuisine, and iconic landmarks that create a sense of timeless elegance. Santorini offers dramatic natural beauty, intimate luxury, and a relaxed pace that allows couples to focus entirely on each other. Both are exceptional <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> that have inspired countless love stories.
              </p>
              <p>
                Whether you choose the City of Light or the Jewel of the Aegean, the most important factor is that your honeymoon feels authentic to you. Browse our complete collection of <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link> for more inspiration, explore <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link> if you are planning an engagement, and capture your feelings with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link> to write the perfect message before your trip.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── EEAT: HOW TO CHOOSE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Final Verdict</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Final Verdict: How To Choose Between Paris And Santorini</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4">
              <p>
                <strong>Choose Paris</strong> if you want a honeymoon rich in culture, world-class cuisine, and iconic city attractions. Paris is ideal for couples who love art, fashion, museums, and the energy of a world-class capital. The City of Light offers unparalleled dining, shopping, and cultural experiences that create a sophisticated and unforgettable honeymoon.
              </p>
              <p>
                <strong>Choose Santorini</strong> if you dream of dramatic caldera sunsets, private infinity pools, and a relaxed island pace. Santorini is perfect for couples who want to disconnect from the world, enjoy breathtaking natural beauty, and experience intimate luxury in a setting that feels like a movie scene.
              </p>
              <p>
                If you want fashion, art and historic city nights, Paris is the ideal choice. If you want a more intimate and scenic island pace, Santorini will feel like a dream honeymoon. And if you cannot decide — a combined Paris and Santorini itinerary offers the best of both worlds. Explore more <Link href="/travel" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel inspiration</Link> and <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> from couples who found their perfect romantic escape.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Honeymoon Planning Masterclass</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-6xl mx-auto text-xs md:text-base text-white/40">
              Everything you need to know about planning the perfect honeymoon in Paris or Santorini.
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">More Comparisons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">People Also Compare</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-5">
            {[
              { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310091/rayyu-maldives-xPsFXsbXJRg-unsplash_w0mffo.jpg" },
              { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310085/nikos-zacharoulis-O2wgGEZVvA4-unsplash_kxn8ok.jpg" },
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Related Guides</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">More Honeymoon Inspiration</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {[
              { href: "/travel/honeymoon-destinations/paris-honeymoon-guide", label: "Paris Honeymoon Guide", icon: Heart },
              { href: "/travel/honeymoon-destinations/santorini-honeymoon-guide", label: "Santorini Honeymoon Guide", icon: Heart },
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
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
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
                  <span className="block">Dream Honeymoon Escape</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Whether you choose Paris or Santorini, your perfect romantic getaway awaits. Explore more destinations, proposal ideas, and love stories to inspire your journey.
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