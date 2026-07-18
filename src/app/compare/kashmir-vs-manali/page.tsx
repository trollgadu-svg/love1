import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage"
import { getSEOTitle } from '@/lib/seo-utils';;
import Script from "next/script";
import { Metadata } from "next";
const pageUrl = "https://myloveverse.com/compare/kashmir-vs-manali";

import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle, Star, Award, TrendingUp
} from "lucide-react";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
  description: "Detailed Kashmir vs Manali comparison for honeymoon 2026 — compare cost, romance, weather, luxury hotels, food scene, and choose the perfect mountain escape for your love story.",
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
    "LoveVerse",
  ],
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Kashmir vs Manali: Best Honeymoon Destination Comparison 2026",
    description: "Compare Kashmir and Manali honeymoons — cost, romance, weather, luxury hotels, food scene and choose the perfect mountain escape.",
    url: "https://myloveverse.com/compare/kashmir-vs-manali",
    siteName: "LoveVerse",
    type: "website",
    images: [{ url: "https://myloveverse.com/images/kashmir-vs-manali-compare.jpg", width: 1200, height: 630, alt: "Kashmir vs Manali honeymoon comparison" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Honeymoon Destinations (2026) | Dream Locations | LoveVerse",
    description: "Compare Kashmir and Manali for your dream honeymoon — expert analysis on cost, romance, weather, hotels and food.",
    images: ["https://myloveverse.com/images/kashmir-vs-manali-compare.jpg"],
  },
  robots: { index: true, follow: true },
  authors: [{ name: "LoveVerse Travel Team" }],
};

const faqEntries = [
  {
    question: "Is Kashmir or Manali better for a honeymoon?",
    answer: "Kashmir is better for calm lake romance, luxury houseboats and serene valley retreats. Manali is better for hill station charm, adventure activities like trekking and rafting, and cozy cafe culture. Your choice depends on whether you want tranquil luxury or energetic mountain exploration."
  },
  {
    question: "Which is more affordable, Kashmir or Manali?",
    answer: "Manali is typically more affordable with budget-friendly cottages, lodges and a vibrant cafe culture. Kashmir's high-end luxury stays, houseboats and premium resorts command higher prices. For couples seeking value, Manali offers more affordable options."
  },
  {
    question: "What is the best season for a Kashmir or Manali honeymoon?",
    answer: "Kashmir is best from April to October when the weather is pleasant and gardens are in full bloom. Manali is best from May to June and September to October for the best weather conditions. Both destinations are magical during these peak seasons."
  },
  {
    question: "Can we combine Kashmir and Manali in one trip?",
    answer: "Yes, combining Kashmir and Manali creates a wonderful varied mountain honeymoon experience. A 10-12 day itinerary allows you to experience Kashmir's serene lakes and luxury houseboats alongside Manali's adventure activities and cozy mountain lodges."
  },
  {
    question: "Which has better food — Kashmir or Manali?",
    answer: "Kashmir offers rich Mughlai-inspired cuisine including Wazwan, Rogan Josh and Yakhni, best enjoyed in heritage settings or houseboats. Manali boasts a vibrant cafe culture with Tibetan momos, thukpa and trendy mountain cafes. Both offer unique culinary experiences."
  },
];

const scoreRows = [
  { feature: "Romance", kashmir: "9/10", manali: "8/10" },
  { feature: "Adventure", kashmir: "7/10", manali: "9/10" },
  { feature: "Luxury", kashmir: "9/10", manali: "7/10" },
  { feature: "Budget", kashmir: "6/10", manali: "8/10" },
  { feature: "Access", kashmir: "7/10", manali: "8/10" },
  { feature: "Food", kashmir: "8/10", manali: "8/10" },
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
  { budget: "₹50k / $600", winner: "Manali", detail: "Budget-friendly cottages and local dining" },
  { budget: "₹1.5L / $1.8K", winner: "Manali", detail: "Great mid-range options available" },
  { budget: "₹3L+ / $3.6K+", winner: "Kashmir", detail: "Premium houseboat and luxury resort experience" },
];

const tableRows = [
  { feature: "Romantic Mood", destA: "Tranquil lake romance", destB: "Cozy mountain adventure" },
  { feature: "Budget (USD)", destA: "$500 - $1,200", destB: "$400 - $900" },
  { feature: "Budget (INR)", destA: "₹40K - ₹1L", destB: "₹30K - ₹75K" },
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

const masterclassTopics = [
  { icon: Compass, title: "How To Choose Between Kashmir And Manali", desc: "A step-by-step guide to match your honeymoon style with the perfect mountain destination." },
  { icon: MapPin, title: "Best Times To Visit Kashmir vs Manali", desc: "Seasonal guide for peak romance, avoiding crowds and enjoying perfect mountain weather." },
  { icon: Sun, title: "How To Plan A Kashmir-Manali Combined Honeymoon", desc: "The ultimate itinerary blending serene lake luxury with mountain adventure." },
  { icon: Camera, title: "Most Romantic Activities In Kashmir vs Manali", desc: "Curated experiences that bring couples closer in both Himalayan paradises." },
  { icon: Globe, title: "Budget Planning For Kashmir Or Manali Honeymoon", desc: "From budget-friendly Manali to luxury Kashmir houseboats — plan your perfect trip." },
  { icon: Wine, title: "Best Hotels For Romance In Kashmir And Manali", desc: "Where to stay for the most romantic mountain honeymoon experience." },
  { icon: Heart, title: "How To Plan A Surprise Proposal In Kashmir Or Manali", desc: "Step-by-step guide to an unforgettable mountain proposal in either destination." },
];

const footerHubLinks = [
  { category: "Destinations", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Kashmir Guide", href: "/travel/kashmir-romantic-guide" },
    { title: "Manali Guide", href: "/travel/manali-romantic-guide" },
  ]},
  { category: "Comparisons", links: [
    { title: "Paris vs Santorini", href: "/compare/paris-vs-santorini" },
    { title: "Maldives vs Bali", href: "/compare/maldives-vs-bali" },
    { title: "Goa vs Maldives", href: "/compare/goa-vs-maldives" },
    { title: "Kashmir vs Manali", href: "/compare/kashmir-vs-manali" },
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
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Compare", item: "https://myloveverse.com/compare" },
      { "@type": "ListItem", position: 3, name: "Kashmir vs Manali", item: "https://myloveverse.com/compare/kashmir-vs-manali" },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Kashmir vs Manali Honeymoon Comparison 2026",
    description: "An expert comparison of Kashmir and Manali honeymoon experiences for couples planning their dream mountain escape.",
    author: { "@type": "Organization", name: "LoveVerse" },
    publisher: { "@type": "Organization", name: "LoveVerse" },
    datePublished: "2026-06-05",
    dateModified: "2026-06-24",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://myloveverse.com",
    logo: "https://myloveverse.com/logo.png",
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Kashmir vs Manali Honeymoon Comparison",
    description: "Detailed comparison of Kashmir and Manali for honeymoon, covering cost, romance, weather, hotels, food and activities.",
    url: "https://myloveverse.com/compare/kashmir-vs-manali",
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
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941369/isa-72GwiojCwoI-unsplash_mdfrjx.jpg"
              alt="Kashmir vs Manali - Honeymoon Comparison"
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
                Kashmir vs Manali
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                Alpine Lake Luxury or Hill Station Adventure?
              </span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Compare Kashmir and Manali for your dream mountain honeymoon — expert analysis on cost, romance, weather, luxury hotels, food scene, and the unforgettable moments each Himalayan paradise creates.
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
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg"
                  alt="Kashmir lake houseboat honeymoon"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Kashmir Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Serene Lakes, Houseboats & Valley Romance</h3>
                <p className="text-xs md:text-sm text-white/60">Kashmir offers a honeymoon filled with Dal Lake houseboats, private Mughal gardens and alpine luxury — ideal for couples seeking scenic calm and premium mountain hospitality.</p>
              </div>
            </article>
            <article className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310399/naman-jaswani-Xpwj1j1HX34-unsplash_clcaj5.jpg"
                  alt="Manali mountain cottage honeymoon"
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="4/3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400 mb-2">Manali Honeymoon</span>
                <h3 className="text-xl md:text-3xl font-bold mb-2">Hillside Charm, Adventure & Cozy Cottages</h3>
                <p className="text-xs md:text-sm text-white/60">Manali blends pine forests, wooden cottages and mountain cafés with adventure — perfect for couples who want active days balanced by cozy romantic evenings in the Himalayas.</p>
              </div>
            </article>
          </div>
        </section>

        {/* ─────── SCOREBOARD ─────── */}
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
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Kashmir</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Manali</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {scoreRows.map((row, i) => (
                  <tr key={row.feature} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.feature}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.kashmir}</td>
                    <td className="py-2 md:py-3 text-amber-400">{row.manali}</td>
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
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Kashmir vs Manali Comparison Table: Romance, Adventure, Cost & More</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Feature</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Kashmir</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Manali</th>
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

        {/* ─────── AEO: COST ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Kashmir vs Manali Cost Comparison — Which Is More Expensive?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Manali is generally more affordable than Kashmir for honeymoon travel. Accommodation in Manali ranges from budget-friendly cottages to comfortable mid-range lodges at excellent value. Kashmir's luxury houseboats, heritage hotels and premium resorts command higher prices, especially during peak season. Dining in Manali's cafe culture is very affordable, while Kashmir's fine dining and houseboat meals are typically more expensive but offer unique cultural experiences.
          </p>
        </section>

        {/* ─────── AEO: WEATHER ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Kashmir vs Manali Weather Comparison — Best Time To Visit</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Kashmir is best visited from April to October with pleasant temperatures, clear skies and blooming gardens. Winter (November-February) brings snowfall that transforms the valley into a magical wonderland. Manali is best from May to June and September to October for the most pleasant weather. December to February offers heavy snowfall for winter sports enthusiasts. For a combined trip, May-June or September-October offers the best weather in both destinations.
          </p>
        </section>

        {/* ─────── AEO: FOOD ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Kashmir vs Manali Food Comparison — Which Has Better Cuisine?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Kashmir offers rich Mughlai-inspired cuisine including the famous Wazwan feast, Rogan Josh, Yakhni and Kashmiri pulao. The food is a highlight of any Kashmir honeymoon, best enjoyed in heritage houseboats or mountain-view restaurants. Manali boasts a vibrant cafe culture with Tibetan momos, steaming thukpa, and trendy mountain cafes serving everything from Italian to Himachali cuisine. Both offer unique culinary experiences — Kashmir for royal indulgence, Manali for cozy cafe charm.
          </p>
        </section>

        {/* ─────── AEO: LUXURY ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Kashmir vs Manali Luxury Comparison — Which Is More Luxurious?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Kashmir leads in luxury with its premium heritage houseboats, palace hotels like The Lalit Grand Palace, and world-class resorts like Khyber Himalayan Resort. The luxury experience in Kashmir is about regal opulence and serene natural beauty. Manali offers cozy boutique luxury — think wooden cottages with fireplaces, riverside spa resorts and charming lodges. While Kashmir offers higher-end luxury, Manali provides excellent value with comfortable and charming accommodations.
          </p>
        </section>

        {/* ─────── AEO: HOTELS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Hotels: Kashmir vs Manali</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Kashmir Hotels</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> The Lalit Grand Palace Srinagar — lake views and heritage luxury</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Vivanta Dal View — lakeside elegance with romantic dining</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Khyber Himalayan Resort & Spa — alpine seclusion and spa treatments</li>
              </ul>
            </div>
            <div className="rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-5 md:p-6">
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3">Top Manali Hotels</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Span Resort & Spa — upscale cottages by the river</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> Solang Valley Resort — cozy alpine retreat near adventure activities</li>
                <li className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" /> The Himalayan — charming wooden villas with fireplace lounges</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─────── PROS & CONS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Pros & Cons</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Kashmir vs Manali Pros & Cons</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Kashmir Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosA.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Kashmir Cons</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.consA.map((con, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5 shrink-0">—</span> {con}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mb-3 flex items-center gap-2"><span className="text-green-400">✓</span> Manali Pros</h3>
              <ul className="space-y-2 text-xs md:text-sm text-white/50">
                {prosConsData.prosB.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" /> {pro}</li>
                ))}
              </ul>
              <h3 className="text-lg md:text-xl font-bold text-white/80 mt-6 mb-3 flex items-center gap-2"><span className="text-red-400">✗</span> Manali Cons</h3>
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
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Choosing The Right Mountain Honeymoon Matters</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Your honeymoon in the mountains is a celebration of your love against the backdrop of nature's most majestic landscapes. At LoveVerse, we believe that every couple deserves a mountain honeymoon that matches their vision — whether that means drifting on a shikara on Dal Lake or trekking through pine forests in Manali. Our expert comparison helps you navigate the differences in cost, romance, adventure and luxury.
              </p>
              <p>
                Both Kashmir and Manali offer incredible <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic getaways</Link> that have inspired countless love stories. Explore our <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link> guide for more mountain inspiration, and if you are planning a proposal, browse our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link>. Capture your feelings before the trip with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link>.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── EEAT: FINAL VERDICT ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Final Verdict</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Final Verdict: How To Choose Between Kashmir And Manali</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4">
              <p>
                <strong>Choose Kashmir</strong> for a slower, more luxurious honeymoon with houseboat privacy, serene lake views and premium valley retreats. Kashmir is ideal for couples who want mountain romance with high-end service and peaceful natural beauty.
              </p>
              <p>
                <strong>Choose Manali</strong> for a more energetic mountain honeymoon with adventure activities, cozy cafes and charming wooden cottages. Manali is perfect for couples who want a mix of scenic drives, hiking and vibrant mountain culture.
              </p>
              <p>
                If you want mountain romance with high-end service and calm scenery, Kashmir is the clear choice. If you want a mix of adventure and cozy winter-lodge charm, Manali will feel more dynamic. Explore more <Link href="/travel" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel inspiration</Link> and read <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> from couples who found their perfect mountain escape.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── MASTERCLASS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Mountain Honeymoon Planning Masterclass</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-6xl mx-auto text-xs md:text-base text-white/40">
              Everything you need to know about planning the perfect mountain honeymoon in Kashmir or Manali.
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
              { href: "/compare/maldives-vs-bali", label: "Maldives vs Bali", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310091/rayyu-maldives-xPsFXsbXJRg-unsplash_w0mffo.jpg" },
              { href: "/compare/goa-vs-maldives", label: "Goa vs Maldives", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310085/nikos-zacharoulis-O2wgGEZVvA4-unsplash_kxn8ok.jpg" },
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
              { href: "/travel/honeymoon-destinations/kashmir-honeymoon-guide", label: "Kashmir Honeymoon Guide", icon: Heart },
              { href: "/travel/honeymoon-destinations/manali-honeymoon-guide", label: "Manali Honeymoon Guide", icon: Heart },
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
                  <span className="block">Dream Mountain Honeymoon</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Whether you choose Kashmir or Manali, your perfect mountain romantic getaway awaits. Explore more destinations, proposal ideas, and love stories to inspire your journey.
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