import { dateIdeas } from "@/data/dateIdeas"
import { getSEOTitle } from '@/lib/seo-utils';
import { SmartImage } from "@/components/ui/SmartImage";
import DateIdeasGrid from "@/components/dateIdeas/DateIdeasGrid";
import Link from "next/link";
import Script from "next/script";
import dynamic from "next/dynamic";
import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Waves, MapPin, Compass, Coffee, Home, CheckCircle2
} from "lucide-react";

const SeoContent = dynamic(() => import("./SeoContent"), {
  ssr: true,
  loading: () => null,
});

const optimizedTitle = getSEOTitle(__filename);

export const metadata = {
  title: optimizedTitle || "150+ Romantic Date Ideas for Couples (2026) | LoveVerse",
  description: "Explore 150+ curated date ideas for couples including luxury experiences, anniversary dates, first dates, indoor & outdoor activities, travel dates, and unforgettable date night ideas.",
  keywords: ["date ideas", "romantic date ideas", "date night ideas", "luxury date ideas", "valentine date ideas", "anniversary date ideas", "first date ideas", "proposal date ideas", "beach date ideas", "travel date ideas"],
  alternates: { canonical: "https://www.myloveverse.com/date-ideas" },
  
    openGraph: {
      title: "150+ Romantic Date Ideas for Couples (2026) | LoveVerse",
      description: "Explore 150+ curated date ideas for couples including luxury experiences, anniversary dates, first dates, indoor & outdoor activities, travel dates, and unforgettable date night ideas.",
      url: "https://www.myloveverse.com/date-ideas",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/date-ideas.jpg",
          width: 1200,
          height: 630,
          alt: "150+ Romantic Date Ideas for Couples (2026) | LoveVerse",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: "150+ Romantic Date Ideas for Couples (2026) | LoveVerse",
      description: "Explore 150+ curated date ideas for couples including luxury experiences, anniversary dates, first dates, indoor & outdoor activities, travel dates, and unforgettable date night ideas.",
      images: ["/og/date-ideas.jpg"],
    },
};

const locationCategories = [
  { name: "Mumbai", href: "/date-ideas/mumbai" },
  { name: "Bangalore", href: "/date-ideas/bangalore" },
  { name: "Hyderabad", href: "/date-ideas/hyderabad" },
  { name: "Delhi", href: "/date-ideas/delhi" },
  { name: "Goa", href: "/date-ideas/goa" },
  { name: "Jaipur", href: "/date-ideas/jaipur" },
  { name: "Udaipur", href: "/date-ideas/udaipur" },
  { name: "Kerala", href: "/date-ideas/kerala" },
  { name: "Chennai", href: "/date-ideas/chennai" },
  { name: "Pune", href: "/date-ideas/pune" },
  { name: "Kolkata", href: "/date-ideas/kolkata" },
  { name: "Ooty", href: "/date-ideas/ooty" },
  { name: "Manali", href: "/date-ideas/manali" },
  { name: "Shimla", href: "/date-ideas/shimla" },
  { name: "Pondicherry", href: "/date-ideas/pondicherry" },
  { name: "Visakhapatnam", href: "/date-ideas/visakhapatnam" },
];

const worldLocationCategories = [
  { name: "Paris", href: "/date-ideas/paris" },
  { name: "Santorini", href: "/date-ideas/santorini" },
  { name: "Bali", href: "/date-ideas/bali" },
  { name: "Tokyo", href: "/date-ideas/tokyo" },
  { name: "Kyoto", href: "/date-ideas/kyoto" },
  { name: "Rome", href: "/date-ideas/rome" },
  { name: "Venice", href: "/date-ideas/venice" },
  { name: "Dubai", href: "/date-ideas/dubai" },
  { name: "Maldives", href: "/date-ideas/maldives" },
  { name: "Prague", href: "/date-ideas/prague" },
  { name: "Vienna", href: "/date-ideas/vienna" },
  { name: "Cappadocia", href: "/date-ideas/cappadocia" },
  { name: "Swiss Alps", href: "/date-ideas/swiss-alps" },
];

const featuredCards = [
  { title: "Luxury Dates", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop", description: "Bespoke experiences & exclusive escapes" },
  { title: "Anniversary Dates", image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=800&auto=format&fit=crop", description: "Timeless celebrations for your love story" },
  { title: "Beach Dates", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop", description: "Sunset moments & shore side romance" },
  { title: "Travel Dates", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop", description: "Adventures that take you away together" },
];

const trendingIdeas = [
  { title: "Rooftop Date", slug: "first-date-ideas", emoji: "❤️" },
  { title: "Sunset Date", slug: "beach-date-ideas", emoji: "🌅" },
  { title: "Wine Date", slug: "luxury-date-ideas", emoji: "🍷" },
  { title: "Road Trip", slug: "travel-date-ideas", emoji: "🚗" },
  { title: "Spa Day", slug: "romantic-date-ideas", emoji: "💆" },
  { title: "Stargazing", slug: "outdoor-date-ideas", emoji: "✨" },
  { title: "Picnic Date", slug: "outdoor-date-ideas", emoji: "🧺" },
  { title: "Cooking Together", slug: "indoor-date-ideas", emoji: "👩‍🍳" },
];

const collectionLinks = [
  { title: "Luxury Date Ideas", slug: "luxury-date-ideas", icon: Wine },
  { title: "Anniversary Date Ideas", slug: "anniversary-date-ideas", icon: PartyPopper },
  { title: "First Date Ideas", slug: "first-date-ideas", icon: Heart },
  { title: "Beach Date Ideas", slug: "beach-date-ideas", icon: Waves },
  { title: "Travel Date Ideas", slug: "travel-date-ideas", icon: Plane },
  { title: "Proposal Date Ideas", slug: "proposal-date-ideas", icon: Gem },
  { title: "Honeymoon Date Ideas", slug: "honeymoon-date-ideas", icon: Ship },
  { title: "Valentine Date Ideas", slug: "valentine-date-ideas", icon: Gift },
];

const moodIdeas = [
  { label: "Romantic", icon: Heart, slug: "romantic-date-ideas" },
  { label: "Adventurous", icon: Compass, slug: "outdoor-date-ideas" },
  { label: "Luxury", icon: Wine, slug: "luxury-date-ideas" },
  { label: "Cozy", icon: Home, slug: "indoor-date-ideas" },
  { label: "Party", icon: PartyPopper, slug: "cute-date-ideas" },
  { label: "Relaxed", icon: Coffee, slug: "romantic-date-ideas" },
  { label: "Budget", icon: Gem, slug: "cheap-date-ideas" },
  { label: "Surprise", icon: Gift, slug: "proposal-date-ideas" },
];

const heroChecklist = [
  "First Dates", "Anniversary Dates", "Travel Dates", "Luxury Dates",
  "Cheap Dates", "Indoor & Outdoor", "India", "Worldwide"
];

export default function DateIdeasPage() {
  const schemaData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "LoveVerse",
      "url": "https://www.myloveverse.com/date-ideas"
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "LoveVerse",
      "url": "https://www.myloveverse.com/date-ideas"
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: dateIdeas.slice(0, 20).map((idea, i) => ({
        "@type": "ListItem", position: i + 1, name: idea.title,
        url: `https://www.myloveverse.com/date-ideas/${idea.slug}`
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com/" },
        { "@type": "ListItem", position: 2, name: "Date Ideas", item: "https://www.myloveverse.com/date-ideas" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "150+ Romantic Date Ideas For Every Couple (2026)",
      description: "Explore 150+ romantic date ideas for couples including anniversary dates, first dates, luxury experiences, indoor activities, outdoor adventures, date night ideas, travel dates, beach dates and unforgettable experiences.",
      url: "https://www.myloveverse.com/date-ideas"
    }
  ];

  return (
    <>
      {schemaData.map((schema, i) => (
        <Script key={i} id={`schema-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

        {/* ─────── HERO ─────── */}
        <section className="relative min-h-[85svh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <SmartImage
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
              alt="Romantic Date Ideas For Couples"
              className="object-cover scale-105"
              priority
              sizes="100vw"
              variant="hero"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,168,31,0.08),transparent_60%)]" />

          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-6xl mx-auto px-5 text-center py-16 md:py-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
              <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">
                LoveVerse Collection 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">
                150+ Romantic Date Ideas
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                For Every Couple
              </span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-8">
              From intimate candlelit dinners and luxury escapes
              to spontaneous road trips and sunset beach walks — find the perfect date for every mood, budget, and occasion.
            </p>

            {/* Hero Checklist */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 md:mb-10">
              {heroChecklist.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 md:gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-3 py-1.5 md:px-4 md:py-2 text-[9px] md:text-xs font-semibold text-white/70"
                >
                  <CheckCircle2 className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-400" strokeWidth={2} />
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              <Link
                href="#collection"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]"
              >
                <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
                Explore Collection
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
              >
                Browse Categories
              </Link>
            </div>

            <div className="mt-10 md:mt-14 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
              {[
                { value: "150+", label: "Date Ideas" },
                { value: "25+", label: "Categories" },
                { value: "30+", label: "Destinations" },
                { value: "12", label: "Date Types" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────── FEATURED CATEGORIES ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated Collections</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Featured Categories</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {featuredCards.map((card) => (
              <Link
                key={card.title}
                href="#collection"
                className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900"
              >
                <div className="relative aspect-[3/4]">
                  <SmartImage src={card.image} alt={card.title} className="object-cover transition-all duration-700 group-hover:scale-110" aspectRatio="3/4" variant="featured" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <h3 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">{card.title}</h3>
                  <p className="text-[10px] md:text-sm text-white/50 md:line-clamp-1">{card.description}</p>
                  <div className="mt-3 md:mt-4 inline-flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    View Collection <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── INDIA PREMIUM CARD ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-12">
          <Link
            href="/date-ideas/india"
            className="group relative block overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-gradient-to-r from-amber-500/10 via-rose-500/5 to-transparent p-6 md:p-10 transition-all duration-500 hover:border-amber-500/20 hover:from-amber-500/15"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex h-12 w-12 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/20 to-rose-400/20 text-3xl md:text-4xl">
                  🇮🇳
                </div>
                <div>
                  <h2 className="text-xl md:text-3xl lg:text-4xl font-black tracking-tight">
                    <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas in India</span>
                  </h2>
                  <p className="mt-1 md:mt-2 text-xs md:text-base text-white/50">
                    100+ romantic places across Mumbai, Delhi, Goa, Jaipur, Udaipur & more
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 md:gap-4 shrink-0">
                <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 md:px-4 md:py-2 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                  100+ Ideas
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-4 py-2 md:px-6 md:py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-black transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(251,168,31,0.3)]">
                  Explore
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        {/* ─────── WORLD PREMIUM CARD ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-4 md:py-8">
          <Link
            href="/date-ideas/world"
            className="group relative block overflow-hidden rounded-2xl md:rounded-3xl border border-white/5 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-transparent p-6 md:p-10 transition-all duration-500 hover:border-sky-500/20 hover:from-sky-500/15"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="flex h-12 w-12 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-indigo-400/20 text-3xl md:text-4xl">
                  🌍
                </div>
                <div>
                  <h2 className="text-xl md:text-3xl lg:text-4xl font-black tracking-tight">
                    <span className="bg-gradient-to-r from-white to-sky-200 bg-clip-text text-transparent">Date Ideas Around The World</span>
                  </h2>
                  <p className="mt-1 md:mt-2 text-xs md:text-base text-white/50">
                    150+ destinations across Paris, Santorini, Bali, Tokyo, Rome & more
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 md:gap-4 shrink-0">
                <span className="rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1.5 md:px-4 md:py-2 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                  150+ Destinations
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 px-4 py-2 md:px-6 md:py-3 text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-black transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.3)]">
                  Explore
                  <ArrowRight className="w-3 h-3 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        {/* ─────── MOOD FILTER ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Find Your Vibe</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas By Mood</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4">
            {moodIdeas.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={`/date-ideas/${item.slug}`}
                  className="group flex items-center gap-3 md:gap-4 rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.03] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-0.5"
                >
                  <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                    <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────── DATE CATEGORIES ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated For You</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Categories</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4">
            {collectionLinks.map((col) => {
              const Icon = col.icon;
              return (
                <Link
                  key={col.slug}
                  href={`/date-ideas/${col.slug}`}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.03] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-0.5"
                >
                  <div className="flex h-9 w-9 md:h-12 md:w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                    <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-2 md:mt-3 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors leading-tight">{col.title}</h3>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────── TRENDING (NO IMAGES - ICON CARDS) ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Trending Now</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Most Popular This Year</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4">
            {trendingIdeas.map((idea) => (
              <Link
                key={idea.title}
                href={`/date-ideas/${idea.slug}`}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.03] p-4 md:p-6 text-center transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-0.5"
              >
                <div className="mx-auto flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-full bg-amber-500/10 text-2xl md:text-3xl transition-transform duration-300 group-hover:scale-110">
                  {idea.emoji}
                </div>
                <h3 className="mt-3 md:mt-4 text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors">{idea.title}</h3>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── DATE IDEAS GRID ─────── */}
        <section id="collection" className="max-w-7xl mx-auto px-5 pb-8 md:pb-20">
          <div className="text-center mb-8 md:mb-16">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore Experiences</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
                Complete Collection
              </span>
            </h2>
            <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
              Browse our full collection of romantic date ideas for every mood, budget, and occasion.
            </p>
          </div>
          <DateIdeasGrid />
        </section>

        {/* ─────── BROWSE BY OCCASION ─────── */}
        <section id="categories" className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Topical Clusters</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Browse By Occasion</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
            {collectionLinks.map((col) => {
              const Icon = col.icon;
              return (
                <Link
                  key={col.slug}
                  href={`/date-ideas/${col.slug}`}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-0.5"
                >
                  <Icon className="w-5 h-5 md:w-8 md:h-8 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 md:mt-3 text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors">{col.title}</h3>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────── LOCATIONS: INDIA ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Destinations</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas By Location</span>
            </h2>
          </div>

          {/* India */}
          <div className="mb-8 md:mb-12">
            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <span className="text-xl md:text-2xl">🇮🇳</span>
              <h3 className="text-lg md:text-2xl font-bold text-white/80">
                Date Ideas in India
              </h3>
              <div className="h-px flex-1 bg-gradient-to-r from-amber-500/20 to-transparent" />
              <Link href="/date-ideas/india" className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 hover:text-amber-300 transition-colors shrink-0">
                View All →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {locationCategories.map((loc) => (
                <Link
                  key={loc.name}
                  href={loc.href}
                  className="inline-flex items-center gap-1.5 md:gap-2 rounded-full border border-white/5 bg-white/[0.02] px-3 py-1.5 md:px-5 md:py-2.5 text-[10px] md:text-sm font-medium text-white/50 transition-all duration-300 hover:border-amber-500/20 hover:text-amber-400 hover:bg-white/[0.04]"
                >
                  <MapPin className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-amber-400/60" />
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>

          {/* World */}
          <div>
            <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
              <span className="text-xl md:text-2xl">🌍</span>
              <h3 className="text-lg md:text-2xl font-bold text-white/80">
                Date Ideas Around The World
              </h3>
              <div className="h-px flex-1 bg-gradient-to-r from-sky-500/20 to-transparent" />
              <Link href="/date-ideas/world" className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-sky-400 hover:text-sky-300 transition-colors shrink-0">
                View All →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {worldLocationCategories.map((loc) => (
                <Link
                  key={loc.name}
                  href={loc.href}
                  className="inline-flex items-center gap-1.5 md:gap-2 rounded-full border border-white/5 bg-white/[0.02] px-3 py-1.5 md:px-5 md:py-2.5 text-[10px] md:text-sm font-medium text-white/50 transition-all duration-300 hover:border-sky-500/20 hover:text-sky-400 hover:bg-white/[0.04]"
                >
                  <MapPin className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 text-sky-400/60" />
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─────── DYNAMIC SEO CONTENT (below the fold) ─────── */}
        <SeoContent />

      </main>
    </>
  );
}