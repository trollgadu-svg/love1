import { dateIdeas } from "@/data/dateIdeas";
import { SmartImage } from "@/components/ui/SmartImage";
import DateIdeasGrid from "@/components/dateIdeas/DateIdeasGrid";
import Link from "next/link";
import Script from "next/script";
import {
  Heart, Sparkles, Star, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Search, Waves, Mountain, Sunset,
  Globe, MapPin, Trophy, Users, Compass, Coffee, Home,
  BookOpen, Sun, Snowflake, Leaf, Flower2, Sparkle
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
      "@type": "Organization",
      "name": "LoveVerse",
      "url": "https://myloveverse.com"
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "LoveVerse",
      "url": "https://myloveverse.com"
    },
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

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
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
                  <SmartImage src={card.image} alt={card.title} className="object-cover transition-all duration-700 group-hover:scale-110" aspectRatio="3/4" />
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
                  <SmartImage src={idea.image} alt={idea.title} className="object-cover transition-all duration-700 group-hover:scale-110" aspectRatio="4/5" />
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

        {/* ─────── DATE CATEGORIES ─────── */}
        <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated For You</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Categories</span>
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

        {/* ─────── SEO CONTENT: WHAT ARE THE BEST ROMANTIC DATE IDEAS? ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">The Ultimate Guide</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best Romantic Date Ideas?</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
            <p>
              The best <Link href="/date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic date ideas</Link> are those that create space for genuine connection, whether through shared experiences, heartfelt conversations, or simply being present together. After curating hundreds of date experiences at LoveVerse, we have found that the most memorable dates are not necessarily the most expensive — they are the ones that feel intentional and personal. From a quiet sunset picnic at a scenic viewpoint to a surprise weekend escape to a charming bed and breakfast, the best romantic dates reflect your unique relationship and show your partner that you truly know what makes them smile.
            </p>
            <p>
              For couples seeking inspiration, we recommend starting with experiences that encourage conversation and discovery. <Link href="/date-ideas/romantic-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Romantic date ideas</Link> like cooking a new recipe together, taking a couple's dance class, or going stargazing with a telescope and a blanket create natural opportunities for bonding. If you love the written word, pairing your date with a heartfelt <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter</Link> can transform an already special evening into something truly unforgettable. And for couples who draw inspiration from others, reading real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> can spark ideas for your own romantic adventures.
            </p>
            <p>
              The key is to focus on the quality of time spent together rather than the scale of the gesture. A perfectly planned evening — complete with your partner's favorite music, cuisine, and atmosphere — will always outshine a generic luxury experience. Browse our complete collection of 150+ romantic date ideas and find the perfect experience for your next special moment.
            </p>
          </div>
        </section>

        {/* ─────── AEO: FIRST DATE IDEAS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best First Date Ideas?</span>
          </h2>
          <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
            The best <Link href="/date-ideas/first-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">first date ideas</Link> focus on low-pressure environments that encourage natural conversation and connection. Coffee dates at a cozy café, casual walks in a scenic park, visiting a museum or art gallery, trying a fun activity like mini golf or bowling, or grabbing a casual meal at a neighborhood restaurant are all excellent choices. The goal is to create a relaxed setting where both people can be themselves, ask questions, and discover common interests. For conversation inspiration, explore our <Link href="/love-tools/crush-compatibility-test" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">conversation starters</Link> and <Link href="/love-tools/marriage-compatibility-test" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">compatibility test</Link> to learn more about what makes a connection thrive.
          </p>
        </section>

        {/* ─────── AEO: ANNIVERSARY DATE IDEAS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best Anniversary Date Ideas?</span>
          </h2>
          <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
            The best <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">anniversary date ideas</Link> celebrate your unique journey as a couple. Recreate your first date, plan a surprise weekend getaway, exchange heartfelt letters using our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter generator</Link>, book a private dinner at a restaurant with meaning, or arrange a couples photoshoot to capture this milestone. Adding a collection of <Link href="/quotes" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic quotes</Link> to your anniversary card or speech can make the moment even more special. Whether it is your first anniversary or your fiftieth, the most meaningful celebrations honor your shared history while creating new memories to cherish.
          </p>
        </section>

        {/* ─────── AEO: LUXURY DATE EXPERIENCES ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Luxury Date Experiences For Couples</span>
          </h2>
          <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
            Luxury date experiences elevate romance to an extraordinary level, creating memories that last a lifetime. From private yacht cruises along stunning coastlines to helicopter tours over iconic cityscapes, these experiences are designed for couples who appreciate the finer things in life. A Michelin-starred dinner with wine pairing, a weekend at a world-class spa resort, or a private villa stay with butler service can transform an ordinary date into an unforgettable celebration of your love. For the ultimate in romantic luxury, consider booking a stay at one of the world's most <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link>, planning a surprise <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal</Link> at an exclusive location, or surprising your partner with a curated <Link href="/gifts/luxury-romantic-gifts" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">luxury gift</Link> that speaks their love language.
          </p>
        </section>

        {/* ─────── AEO: INDOOR DATE IDEAS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Indoor Date Ideas For Couples</span>
          </h2>
          <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
            Indoor date ideas prove that you do not need to leave home to create a magical romantic experience. Cook a gourmet meal together, set up a wine and paint night in your living room, build an indoor fort with fairy lights for a cozy movie marathon, or create a couples spa day with face masks and massages. Board game tournaments, karaoke nights, themed dinner parties, and baking challenges are also wonderful ways to bond indoors. For even more inspiration, read real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> from couples who found creative ways to connect at home, and surprise your partner with a handwritten <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter</Link> to set the mood for a perfect evening in.
          </p>
        </section>

        {/* ─────── AEO: OUTDOOR DATE IDEAS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Outdoor Date Ideas For Couples</span>
          </h2>
          <p className="text-sm md:text-lg text-white/60 leading-relaxed max-w-6xl">
            Outdoor date ideas connect couples with nature, adventure, and each other. Hike to a scenic viewpoint for a packed picnic, cycle along a coastal path hand in hand, go kayaking on a calm lake at sunset, or simply lie on a blanket and stargaze far from city lights. Beach walks at sunrise, vineyard tours with wine tasting, botanical garden explorations, and outdoor concerts are all wonderful ways to enjoy the fresh air together. For couples who love to explore, planning a weekend road trip or visiting one of the world's most <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> can turn a simple outdoor date into an unforgettable adventure. Discover more outdoor inspiration in our <Link href="/travel" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel</Link> section, built for couples who love exploring together.
          </p>
        </section>

        {/* ─────── SEO: BEST DATE IDEAS FOR LONG DISTANCE COUPLES ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Distance Love</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Date Ideas For Long Distance Couples</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
            <p>
              Long distance relationships require creativity and intention when it comes to date nights, but distance does not have to diminish romance. Virtual date ideas have evolved far beyond simple video calls — you can cook the same recipe together over a video call, watch a movie simultaneously using streaming party apps, play online multiplayer games, or take a virtual museum tour side by side. The key is creating shared experiences that make you feel connected despite the miles between you.
            </p>
            <p>
              One of the most powerful tools for long distance couples is the written word. Exchanging heartfelt <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letters</Link> or using our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter generator</Link> to craft the perfect message can bridge emotional distance in ways that texts and calls cannot. Sending surprise care packages, planning future trips together, and scheduling regular "date nights" with a set activity all help maintain intimacy. And when you are feeling the weight of separation, our collection of <Link href="/quotes/missing-you-quotes" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">missing you messages</Link> can help you express exactly what is in your heart.
            </p>
            <p>
              The most important thing is to stay consistent with your connection rituals. Whether it is a Sunday morning video call with coffee, a shared digital journal, or a surprise delivery of their favorite takeout, these small gestures add up to a strong, resilient bond that can withstand any distance.
            </p>
          </div>
        </section>

        {/* ─────── SEO: CHEAP DATE IDEAS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Budget Romance</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Cheap Date Ideas For Couples</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
            <p>
              Romance does not require a big budget — some of the most meaningful date experiences cost little to nothing. A picnic in a scenic park with homemade sandwiches, a sunset walk along the beach, or a stargazing session with a blanket and a thermos of hot chocolate can be far more romantic than an expensive dinner. The magic lies in the intention and presence you bring, not the price tag.
            </p>
            <p>
              For couples looking to keep things affordable, explore our collection of <Link href="/date-ideas/cheap-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">cheap date ideas</Link> and <Link href="/date-ideas/romantic-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic date ideas</Link> that prioritize creativity over cost. Free community events, hiking trails, museum free days, and volunteer activities are all wonderful ways to spend quality time together without spending much. You can also explore our <Link href="/love-tools" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">relationship activities</Link> section for interactive experiences that strengthen your bond without breaking the bank.
            </p>
            <p>
              Remember, the best dates are defined by the connection they create, not the money spent. A homemade dinner with candlelight, a DIY spa night, or a bike ride through a scenic route can create memories that rival any luxury experience.
            </p>
          </div>
        </section>

        {/* ─────── SEO: DATE NIGHT IDEAS AT HOME ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Home Romance</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Night Ideas At Home</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
            <p>
              Staying in does not mean settling for a boring evening. With a little creativity, your home can transform into the most romantic venue imaginable. Set the scene with dim lighting, candles, and a carefully curated playlist. Cook a multi-course meal together, complete with a new recipe you have never tried. Create a DIY wine tasting with bottles from different regions, or set up a paint-and-sip night in your living room.
            </p>
            <p>
              Themed date nights at home add an element of fun and adventure. Try an indoor camping night with a blanket fort, fairy lights, and a projector for outdoor movies. Host a board game tournament with prizes, have a karaoke showdown, or build a pillow fort and watch your favorite childhood movies. For couples who love storytelling, reading real <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love stories</Link> together or writing <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letters</Link> to each other can create deeply intimate moments that strengthen your emotional connection.
            </p>
            <p>
              The beauty of at-home date nights is that they can be as simple or as elaborate as you want. What matters most is the intentionality — setting aside distractions, being fully present with each other, and creating a space where your relationship can thrive.
            </p>
          </div>
        </section>

        {/* ─────── SEO: SEASONAL DATE IDEAS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Seasonal Romance</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Seasonal Date Ideas For Couples</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-6 md:space-y-8 max-w-6xl">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
                <Flower2 className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
                Spring Date Ideas
              </h3>
              <p className="text-white/60 leading-relaxed">
                Spring brings blooming flowers, warming weather, and a sense of renewal that is perfect for romance. Visit a botanical garden in full bloom, plan a picnic in a cherry blossom park, go on a scenic hike to see wildflowers, attend an outdoor farmers market together, or take a weekend trip to a countryside bed and breakfast. Spring is also ideal for outdoor photography sessions, bike rides through nature trails, and al fresco dining at sidewalk cafés.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
                <Sun className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
                Summer Date Ideas
              </h3>
              <p className="text-white/60 leading-relaxed">
                Summer is the season of long days, warm nights, and endless possibilities for romance. Beach days with sunset walks, outdoor concerts under the stars, rooftop dining with city views, road trips to coastal towns, and stargazing on warm nights are all quintessential summer date experiences. Try paddleboarding together at sunrise, attend a food festival, go on a sunset sail, or simply enjoy ice cream while strolling through a boardwalk. Summer is also perfect for planning a weekend getaway to a lake house or beach resort.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
                <Leaf className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
                Fall Date Ideas
              </h3>
              <p className="text-white/60 leading-relaxed">
                Autumn's crisp air, vibrant foliage, and cozy atmosphere create a naturally romantic backdrop. Go apple picking at an orchard, take a scenic drive through fall colors, visit a pumpkin patch, attend a harvest festival, or plan a hike through a forest ablaze with autumn leaves. Cooler evenings are perfect for bonfires with s'mores, outdoor movie nights with blankets, and couples photoshoots among the golden leaves. Fall is also the season for wine tasting tours, as vineyards are at their most beautiful during the harvest.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3 flex items-center gap-3">
                <Snowflake className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
                Winter Date Ideas
              </h3>
              <p className="text-white/60 leading-relaxed">
                Winter transforms the world into a cozy wonderland perfect for intimate romance. Ice skating under twinkling lights, visiting Christmas markets with mulled wine, building a snowman together, or cozying up by a fireplace with hot chocolate are classic winter date experiences. Plan a weekend cabin getaway in the mountains, go skiing or snowboarding together, attend a holiday concert, or simply enjoy a movie marathon with homemade cookies. Winter evenings are also perfect for cooking hearty meals together, playing board games by the fire, and writing <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letters</Link> while snow falls outside the window.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO: DATE IDEAS BY RELATIONSHIP STAGE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Relationship Stages</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas By Relationship Stage</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-6 md:space-y-8 max-w-6xl">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">First Date</h3>
              <p className="text-white/60 leading-relaxed">
                First dates are about creating a comfortable, low-pressure environment where genuine connection can flourish. Coffee at a cozy café, a walk through a scenic park, visiting a museum or art gallery, or trying a fun activity like mini golf are all excellent choices. The goal is conversation and discovery — choose settings where you can talk easily and learn about each other without distractions. Keep it simple, be yourself, and focus on having fun rather than trying to impress.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">New Relationship</h3>
              <p className="text-white/60 leading-relaxed">
                In the early stages of a relationship, dates should balance excitement with getting to know each other deeper. Try new experiences together like cooking classes, hiking new trails, attending live music shows, or exploring different neighborhoods in your city. This is the time to discover shared interests and create inside jokes. Plan dates that allow for both conversation and shared activity — a pottery class, a dance lesson, or a bike ride with a picnic stop all provide natural opportunities for bonding.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">Serious Relationship</h3>
              <p className="text-white/60 leading-relaxed">
                For established couples, date nights are essential for maintaining the spark and preventing routine from taking over. Prioritize quality time by scheduling regular date nights, trying new activities together, and planning surprise experiences. Weekend getaways, trying restaurants you have never been to, taking a class together, or volunteering for a cause you both care about can deepen your connection. This is also the stage where <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter generator</Link> tools and <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link> become relevant as you think about the future together.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">Engagement</h3>
              <p className="text-white/60 leading-relaxed">
                The engagement period is a magical time filled with celebration and anticipation. Plan dates that honor this special chapter — visit the place where you got engaged for an anniversary, take engagement photos in a meaningful location, attend wedding tastings together as fun date activities, or plan a couples getaway to celebrate before the wedding. This is also the perfect time to explore <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> for your honeymoon and dream about your future adventures together.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white/80 mb-3">Marriage</h3>
              <p className="text-white/60 leading-relaxed">
                Married couples often need to be most intentional about date nights, as daily responsibilities can easily take over. Prioritize regular date nights that feel like the early days — dress up, go somewhere new, and focus on each other without distractions. Recreate your first date, plan surprise date nights for each other, take weekend trips to rekindle romance, and never stop courting each other. Long-term married couples can explore <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">anniversary date ideas</Link> and <Link href="/gifts" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">gift ideas</Link> to keep the romance alive year after year.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── GEO COMPARISON TABLE 1 ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Quick Comparison</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Date Ideas Comparison Table</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Date Idea</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Romance</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Difficulty</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {[
                  { idea: "Picnic", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★", difficulty: "Easy" },
                  { idea: "Rooftop Dinner", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★", difficulty: "Medium" },
                  { idea: "Beach Sunset", budgetINR: "₹500–₹2k", budgetUSD: "$10–$25", romance: "★★★★★", difficulty: "Easy" },
                  { idea: "Spa Day", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★", difficulty: "Easy" },
                  { idea: "Road Trip", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★", difficulty: "Medium" },
                  { idea: "Hot Air Balloon", budgetINR: "₹10k+", budgetUSD: "$120+", romance: "★★★★★", difficulty: "Hard" },
                  { idea: "Cooking Class", budgetINR: "₹500–₹2k", budgetUSD: "$10–$25", romance: "★★★★", difficulty: "Easy" },
                  { idea: "Wine Tasting", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★", difficulty: "Easy" },
                  { idea: "Stargazing", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★★", difficulty: "Easy" },
                  { idea: "Private Yacht", budgetINR: "₹10k+", budgetUSD: "$120+", romance: "★★★★★", difficulty: "Hard" },
                ].map((row, i) => (
                  <tr key={row.idea} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.idea}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">
                      <span className="block">{row.budgetINR}</span>
                      <span className="block text-[10px] text-white/40">{row.budgetUSD}</span>
                    </td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">{row.romance}</td>
                    <td className="py-2 md:py-3">{row.difficulty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─────── GEO COMPARISON TABLE 2 ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Occasion Guide</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Date Ideas By Occasion</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Occasion</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Best Date</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget</th>
                  <th className="py-3 md:py-4 font-bold text-white/80">Romance</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {[
                  { occasion: "First Date", best: "Coffee Date", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★" },
                  { occasion: "Anniversary", best: "Luxury Dinner", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                  { occasion: "Long Distance", best: "Virtual Movie Night", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★" },
                  { occasion: "Proposal", best: "Beach Sunset", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                  { occasion: "Married Couples", best: "Weekend Escape", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                  { occasion: "Valentine's Day", best: "Romantic Dinner", budgetINR: "₹2k–₹10k", budgetUSD: "$25–$120", romance: "★★★★★" },
                  { occasion: "Birthday", best: "Surprise Getaway", budgetINR: "₹5k+", budgetUSD: "$60+", romance: "★★★★★" },
                  { occasion: "Just Because", best: "Picnic In The Park", budgetINR: "₹500", budgetUSD: "$10", romance: "★★★★" },
                  { occasion: "New Relationship", best: "Cooking Class", budgetINR: "₹500–₹2k", budgetUSD: "$10–$25", romance: "★★★★" },
                  { occasion: "Engagement", best: "Sunset Cruise", budgetINR: "₹10k+", budgetUSD: "$120+", romance: "★★★★★" },
                ].map((row, i) => (
                  <tr key={row.occasion} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.occasion}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-white/70">{row.best}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400">
                      <span className="block">{row.budgetINR}</span>
                      <span className="block text-[10px] text-white/40">{row.budgetUSD}</span>
                    </td>
                    <td className="py-2 md:py-3 text-amber-400">{row.romance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ─────── HOW TO CHOOSE THE PERFECT DATE IDEA ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-4 md:mb-6">Date Planning Guide</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">How To Choose The Perfect Date Idea</span>
          </h2>
          <div className="text-sm md:text-lg text-white/60 leading-relaxed space-y-5 md:space-y-6 max-w-6xl">
            <p>
              Choosing the perfect date idea can feel overwhelming with so many options available, but the best approach is to start with your partner's personality and preferences. Are they adventurous or more introverted? Do they prefer quiet, intimate settings or lively, social environments? The most successful dates are those that align with your partner's natural inclinations while adding a touch of thoughtfulness that shows you have put genuine effort into planning.
            </p>
            <p>
              Consider the stage of your relationship and the message you want to send. A first date should be low-pressure and focused on conversation, while a milestone anniversary calls for something more elaborate and meaningful. For couples who love words and emotional connection, pairing a date with a heartfelt <Link href="/love-letters" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">love letter</Link> can elevate any experience. If you are planning a <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal</Link>, choose a location that holds significance in your relationship or one of the world's most <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> to create an unforgettable moment.
            </p>
            <p>
              Budget is another important factor, but remember that creativity often matters more than cost. A thoughtfully planned picnic with your partner's favorite foods can be more romantic than an expensive restaurant where you cannot hear each other talk. Pay attention to the little details — their favorite music playing softly, a small surprise that references an inside joke, or a location that has special meaning. These personal touches are what transform a good date into an unforgettable one.
            </p>
          </div>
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
        <section className="max-w-5xl mx-auto px-5 py-8 md:py-20">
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

          <div className="mb-8 md:mb-12">
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-4 md:mb-6">Relationship Resources</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[
                { href: "/love-letter-generator", icon: BookOpen, title: "Love Letter Generator", desc: "Generate heartfelt love letters with AI" },
                { href: "/love-letters", icon: BookOpen, title: "Love Letters", desc: "Inspiring love letter examples for every occasion" },
                { href: "/love-stories", icon: BookOpen, title: "Love Stories", desc: "Real love stories from couples worldwide" },
                { href: "/quotes", icon: Star, title: "Romantic Quotes", desc: "The best romantic quotes to express your love" },
                { href: "/love-tools", icon: Heart, title: "Love Tools", desc: "Quizzes and tests to strengthen your bond" },
                { href: "/love-tools/soulmate-calculator", icon: Heart, title: "Soulmate Calculator", desc: "Calculate your soulmate compatibility" },
                { href: "/love-tools/marriage-compatibility-test", icon: Heart, title: "Compatibility Test", desc: "Test your relationship compatibility" },
                { href: "/love-tools/red-flag-test", icon: Heart, title: "Red Flag Test", desc: "Identify red flags in your relationship" },
                { href: "/love-tools/green-flag-test", icon: Heart, title: "Green Flag Test", desc: "Spot healthy relationship signs" },
                { href: "/love-tools/flirting-style-quiz", icon: Heart, title: "Flirting Quiz", desc: "Discover your flirting style" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                    <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                    <p className="mt-1 text-[10px] md:text-xs text-white/40">{item.desc}</p>
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-amber-500/80 mb-4 md:mb-6">Planning & Inspiration</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[
                { href: "/travel/romantic-destinations", icon: Plane, title: "Romantic Destinations", desc: "Dreamy escapes for couples worldwide" },
                { href: "/proposal-ideas", icon: Gem, title: "Proposal Ideas", desc: "Creative ways to pop the question" },
                { href: "/gifts", icon: Gift, title: "Gifts For Couples", desc: "Thoughtful gifts for every occasion" },
                { href: "/travel", icon: Plane, title: "Travel Guides", desc: "Romantic getaways and travel inspiration" },
                { href: "/date-ideas/anniversary-date-ideas", icon: PartyPopper, title: "Anniversary Ideas", desc: "Celebrate your love in style" },
                { href: "/date-ideas/luxury-date-ideas", icon: Wine, title: "Luxury Dates", desc: "Premium date experiences" },
                { href: "/date-ideas/travel-date-ideas", icon: Plane, title: "Travel Dates", desc: "Adventures for couples on the go" },
                { href: "/gifts/luxury-romantic-gifts", icon: Gift, title: "Luxury Gifts", desc: "Premium gift ideas for your partner" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-5 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
                    <h3 className="mt-2 text-xs md:text-sm font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                    <p className="mt-1 text-[10px] md:text-xs text-white/40">{item.desc}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

      </main>
    </>
  );
}