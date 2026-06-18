import Image from 'next/image';
import { dateIdeas } from "@/data/dateIdeas";
import DateIdeasGrid from "@/components/dateIdeas/DateIdeasGrid";
import Link from "next/link";
import Script from "next/script";
import {
  Heart, Sparkles, Star, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Search, Waves, Mountain, Sunset,
  Globe, MapPin, Trophy, Users, Compass, Coffee, Home
} from "lucide-react";

export const metadata = {
  title: "150+ Romantic Date Ideas For Couples (2026) | Luxury & Anniversary Date Ideas",
  description: "Explore 150+ curated romantic date ideas for couples including luxury experiences, anniversary dates, first dates, indoor & outdoor activities, travel dates, and unforgettable date night ideas.",
  keywords: ["date ideas", "romantic date ideas", "date night ideas", "luxury date ideas", "valentine date ideas", "anniversary date ideas", "first date ideas", "proposal date ideas", "beach date ideas", "travel date ideas"],
  alternates: { canonical: "https://myloveverse.com/date-ideas" },
};

const faqData = [
  {
    question: "What are the best romantic date ideas?",
    answer: "The best romantic date ideas include sunset beach walks, candlelit dinner at home, rooftop stargazing, couples spa day, hot air balloon ride, wine tasting, and weekend getaways. Explore our 150+ curated date ideas for every mood and budget."
  },
  {
    question: "What are cheap date ideas for couples?",
    answer: "Cheap date ideas include picnic in the park, movie night at home with homemade popcorn, hiking on a scenic trail, cooking together, visiting a free museum, bike riding, board game night, watching sunset, and stargazing."
  },
  {
    question: "What are luxury date experiences?",
    answer: "Luxury date experiences include private yacht cruises, fine dining at Michelin-starred restaurants, helicopter tours, spa retreats, private villa stays, first-class travel to exotic destinations, and penthouse dining with skyline views."
  },
  {
    question: "What are indoor date ideas?",
    answer: "Indoor date ideas include cooking a gourmet meal together, wine and paint night, indoor camping with fairy lights, board game marathon, themed movie night, karaoke, building a fort, and having a spa night at home."
  },
  {
    question: "What are anniversary date ideas?",
    answer: "Anniversary date ideas include recreating your first date, booking a romantic suite, writing love letters, planning a surprise getaway, renewing vows on a beach, private dinner under the stars, and a couples photoshoot."
  }
];

const locationCategories = [
  { name: "Mumbai", href: "/date-ideas/mumbai" },
  { name: "Bangalore", href: "/date-ideas/bangalore" },
  { name: "Hyderabad", href: "/date-ideas/hyderabad" },
  { name: "Delhi", href: "/date-ideas/delhi" },
  { name: "Paris", href: "/date-ideas/paris" },
  { name: "Bali", href: "/date-ideas/bali" },
  { name: "Santorini", href: "/date-ideas/santorini" },
  { name: "Goa", href: "/date-ideas/goa" },
];

const featuredCards = [
  { title: "Luxury Dates", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop", description: "Bespoke experiences & exclusive escapes" },
  { title: "Anniversary Dates", image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1800&auto=format&fit=crop", description: "Timeless celebrations for your love story" },
  { title: "Beach Dates", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop", description: "Sunset moments & shore side romance" },
  { title: "Travel Dates", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1800&auto=format&fit=crop", description: "Adventures that take you away together" },
];

const trendingIdeas = [
  { title: "Rooftop Date Night", slug: "first-date-ideas", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1800&auto=format&fit=crop" },
  { title: "Sunset Beach Date", slug: "beach-date-ideas", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop" },
  { title: "Luxury Staycation", slug: "luxury-date-ideas", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1800&auto=format&fit=crop" },
  { title: "Couples Spa Day", slug: "romantic-date-ideas", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1800&auto=format&fit=crop" },
  { title: "Stargazing Date", slug: "outdoor-date-ideas", image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1800&auto=format&fit=crop" },
  { title: "Picnic Date", slug: "outdoor-date-ideas", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1800&auto=format&fit=crop" },
  { title: "Road Trip Date", slug: "travel-date-ideas", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1800&auto=format&fit=crop" },
  { title: "Wine Tasting Date", slug: "luxury-date-ideas", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1800&auto=format&fit=crop" },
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

export default function DateIdeasPage() {
  const schemaData = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: dateIdeas.slice(0, 20).map((idea, i) => ({
        "@type": "ListItem", position: i + 1, name: idea.title,
        url: `https://myloveverse.com/date-ideas/${idea.slug}`
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqData.map(faq => ({
        "@type": "Question", name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com/" },
        { "@type": "ListItem", position: 2, name: "Date Ideas", item: "https://myloveverse.com/date-ideas" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "150+ Romantic Date Ideas For Couples (2026)",
      description: "Explore 150+ romantic date ideas for couples including anniversary dates, first dates, luxury experiences, indoor activities, outdoor adventures, date night ideas, travel dates, beach dates and unforgettable experiences.",
      url: "https://myloveverse.com/date-ideas"
    }
  ];

  return (
    <>
      {schemaData.map((schema, i) => (
        <Script key={i} id={`schema-${i}`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

        {/* ─────── HERO ─────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
              alt="Romantic Date Ideas"
              fill className="object-cover scale-105"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,168,31,0.08),transparent_60%)]" />

          {/* Floating orbs */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

          <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
              <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" />
              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">
                LoveVerse Collection 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">
                Romantic Date Ideas
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                For Couples
              </span>
            </h1>

            <p className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              150+ curated experiences — from intimate candlelit dinners and luxury escapes
              to spontaneous road trips and sunset beach walks.
            </p>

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

            {/* Stats */}
            <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
              {[
                { value: "150+", label: "Date Ideas" },
                { value: "25+", label: "Categories" },
                { value: "8", label: "Cities" },
                { value: "1M+", label: "Couples Inspired" },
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
                  <Image src={card.image} alt={card.title} fill className="object-cover transition-all duration-700 group-hover:scale-110" />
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

        {/* ─────── TRENDING ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Trending Now</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Most Popular This Year</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {trendingIdeas.map((idea) => (
              <Link
                key={idea.title}
                href={`/date-ideas/${idea.slug}`}
                className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
              >
                <div className="relative aspect-[4/5] sm:aspect-[4/3]">
                  <Image src={idea.image} alt={idea.title} fill className="object-cover transition-all duration-700 group-hover:scale-110" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                  <h3 className="text-xs md:text-lg font-bold leading-tight">{idea.title}</h3>
                  <div className="mt-1 md:mt-2 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── POPULAR COLLECTIONS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated For You</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Popular Collections</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-4">
            {collectionLinks.slice(0, 8).map((col) => {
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

        {/* ─────── POPULAR LINKS ─────── */}
        <section id="categories" className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Topical Clusters</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Popular Collections</span>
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
                  <Icon className="w-5 h-5 md:w-8 md:h-8 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 md:mt-3 text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors">{col.title}</h3>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────── LOCATIONS ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Destinations</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas By Location</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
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
        </section>

        {/* ─────── FAQ ─────── */}
        <section className="max-w-4xl mx-auto px-5 py-8 md:py-20">
          <div className="text-center mb-6 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">FAQ</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Frequently Asked Questions</span>
            </h2>
          </div>
          <div className="space-y-3 md:space-y-4">
            {faqData.map((faq, index) => (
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

        {/* ─────── RELATED GUIDES ─────── */}
        <section className="border-t border-white/5 max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Related Guides</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {[
              { href: "/travel/romantic-destinations", icon: Plane, title: "Romantic Destinations", desc: "Explore the most romantic travel destinations for couples around the world." },
              { href: "/proposal-ideas", icon: Gem, title: "Proposal Ideas", desc: "Creative and romantic ways to pop the question and start your forever." },
              { href: "/gifts", icon: Gift, title: "Gifts For Couples", desc: "Thoughtful gifts and surprise ideas for every occasion and budget." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-8 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                  <Icon className="w-5 h-5 md:w-8 md:h-8 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                  <h3 className="mt-2 md:mt-4 text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="mt-1 md:mt-2 text-[10px] md:text-sm text-white/40">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </section>

      </main>
    </>
  );
}