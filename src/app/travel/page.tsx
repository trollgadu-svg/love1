const pageUrl = "https://www.myloveverse.com/travel";

import { romanticDestinations } from "@/data/travel/romanticDestinations"
import { getSEOTitle } from '@/lib/seo-utils';
import { honeymoonDestinations } from "@/data/travel/honeymoonDestinations";
import { proposalDestinations } from "@/data/travel/proposalDestinations";
import Link from "next/link";
import Script from "next/script";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  Heart, Sparkles, Gift, Plane, Ship, Wine, PartyPopper,
  Gem, ArrowRight, Mountain, Building2, Sailboat,
  BookOpen, MapPin, Compass, Sun, Camera, Globe, Users, Clock,
  CheckCircle
} from "lucide-react";



export const metadata = {
  title:"Best Romantic Destinations & Honeymoon Guides for Couples (2026) | LoveVerse",

  description:
    "Discover romantic destinations, honeymoon guides, proposal destinations, luxury couple getaways, travel itineraries and unforgettable love-inspired adventures worldwide.",

  keywords: [
    "romantic destinations",
    "honeymoon destinations",
    "proposal destinations",
    "couple travel",
    "luxury honeymoon",
    "romantic getaways",
    "travel for couples",
    "best honeymoon destinations",
    "best proposal destinations",
    "LoveVerse",
  ],

  alternates: { canonical: pageUrl,
  },

  openGraph: {
    title:
      "Best Romantic Destinations, Honeymoon Guides & Proposal Ideas",
    description:
      "Explore the world's most romantic destinations, luxury honeymoons and unforgettable proposal locations.",
    url: "https://www.myloveverse.com/travel",
    siteName: "LoveVerse",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Best Romantic Destinations, Honeymoon Guides & Proposal Ideas",
    description:
      "Explore romantic travel inspiration from around the world.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const faqData = [
  {
    question: "What are the most romantic destinations for couples?",
    answer: "The most romantic destinations for couples include Paris with its charming streets and cafés, Santorini with its breathtaking sunsets, Maldives with overwater villas, Bali for spiritual retreats, Tuscany for wine country romance, and Venice for gondola rides. Each offers unique experiences perfect for couples seeking romance."
  },
  {
    question: "What are the best honeymoon destinations?",
    answer: "Best honeymoon destinations include the Maldives for overwater luxury, Santorini for iconic sunset views, Bali for tropical romance, Paris for cultural charm, Amalfi Coast for Italian elegance, Bora Bora for ultimate seclusion, and Switzerland for alpine romance. Each offers world-class resorts and unforgettable experiences."
  },
  {
    question: "What are the best proposal destinations?",
    answer: "Top proposal destinations include the Eiffel Tower in Paris at sunset, Santorini's Oia Castle during golden hour, Maldives overwater villas under the stars, Bali's Uluwatu Temple at sunset, New York's Central Park in autumn, and Amalfi Coast's scenic viewpoints. These iconic spots create unforgettable moments."
  },
  {
    question: "What is the best time to travel to romantic destinations?",
    answer: "The best time varies by destination: Paris and Europe from April to June or September to October, Maldives from November to April, Bali from April to October, Santorini from May to October, Caribbean from December to April, and Southeast Asia from November to February. Shoulder seasons offer great weather with fewer crowds."
  },
  {
    question: "What are budget-friendly romantic destinations?",
    answer: "Budget-friendly romantic destinations include Goa in India, Bali in Indonesia, Thailand's islands, Vietnam's Ha Long Bay, Portugal's Algarve, Greece's less touristy islands, Mexico's Riviera Maya, and Eastern European cities like Prague and Budapest. These offer incredible experiences at affordable prices."
  }
];

const editorialLinks = [
  { href: "/travel/romantic-destinations", icon: Heart, title: "Romantic Destinations", desc: "Dreamy escapes for couples worldwide" },
  { href: "/travel/honeymoon-destinations", icon: Ship, title: "Honeymoon Guides", desc: "Luxury escapes and romantic retreats" },
  { href: "/travel/proposal-destinations", icon: Gem, title: "Proposal Destinations", desc: "Iconic spots to pop the question" },
  { href: "/date-ideas/travel-date-ideas", icon: Plane, title: "Travel Date Ideas", desc: "Adventures for couples on the go" },
  { href: "/love-stories", icon: BookOpen, title: "Love Stories", desc: "Real travel romance experiences" },
  { href: "/proposal-ideas", icon: PartyPopper, title: "Proposal Ideas", desc: "Creative ways to propose abroad" },
];

const trendingDestinations = [
  { title: "Paris For Couples", slug: "paris-for-couples", category: "romantic-destinations", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg" },
  { title: "Maldives Honeymoon", slug: "maldives-honeymoon-guide", category: "honeymoon-destinations", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310091/rayyu-maldives-xPsFXsbXJRg-unsplash_w0mffo.jpg" },
  { title: "Santorini Romance Guide", slug: "santorini-romance-guide", category: "romantic-destinations", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076409/pexels-diego-f-parra-33199-15532995_viqiq8.jpg" },
  { title: "Venice For Couples", slug: "venice-for-couples", category: "romantic-destinations", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781076407/pexels-gryziu-36406197_o2us9x.jpg" },
  { title: "Bali Honeymoon", slug: "bali-honeymoon-guide", category: "honeymoon-destinations", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780941966/katarzyna-zygnerska-Y0UUhY1V7Po-unsplash_kx5sea.jpg" },
  { title: "Goa Proposal Guide", slug: "goa-proposal-guide", category: "proposal-destinations", image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310670/ashutosh-saraswat-CXyz3qljaH8-unsplash_wtk1im.jpg" },
];

const masterclassTopics = [
  { icon: Compass, title: "How To Choose The Perfect Romantic Destination", desc: "Find the ideal escape that matches your love story's unique rhythm." },
  { icon: MapPin, title: "Best Times To Visit Romantic Destinations", desc: "Seasonal guides for peak romance, avoiding crowds and enjoying perfect weather." },
  { icon: Sun, title: "How To Plan A Luxury Honeymoon", desc: "From overwater villas to private dining, craft your dream escape." },
  { icon: Camera, title: "Romantic Activities To Do Together", desc: "Curated experiences that bring couples closer while traveling." },
  { icon: Globe, title: "Budget Planning For Romantic Travel", desc: "Affordable destinations that still feel like a million-dollar escape." },
  { icon: Wine, title: "Best Seasons To Travel For Romance", desc: "When to visit the world's most romantic destinations for peak experiences." },
  { icon: Heart, title: "How To Plan A Surprise Getaway", desc: "Step-by-step guide to planning an unforgettable surprise trip." },
];

const footerHubLinks = [
  { category: "Travel", links: [
    { title: "Romantic Destinations", href: "/travel/romantic-destinations" },
    { title: "Honeymoon Destinations", href: "/travel/honeymoon-destinations" },
    { title: "Proposal Destinations", href: "/travel/proposal-destinations" },
    { title: "Travel Date Ideas", href: "/date-ideas/travel-date-ideas" },
    { title: "Paris Guide", href: "/travel/romantic-destinations/paris-for-couples" },
    { title: "Maldives Guide", href: "/travel/honeymoon-destinations/maldives-honeymoon-guide" },
    { title: "Bali Guide", href: "/travel/romantic-destinations/bali-for-couples" },
    { title: "Santorini Guide", href: "/travel/romantic-destinations/santorini-romance-guide" },
    { title: "Udaipur Romance Guide", href: "/travel/romantic-destinations/udaipur-romance-guide" },
  ]},
  { category: "Relationships", links: [
    { title: "Date Ideas", href: "/date-ideas" },
    { title: "Proposal Ideas", href: "/proposal-ideas" },
    { title: "Love Stories", href: "/love-stories" },
    { title: "Relationship Advice", href: "/love-tools" },
    { title: "Compatibility Tests", href: "/love-tools/categories/compatibility-tests" },
    { title: "Anniversary Ideas", href: "/date-ideas/anniversary-date-ideas" },
    { title: "Long Distance Love", href: "/date-ideas/long-distance-date-ideas" },
  ]},
  { category: "AI Tools", links: [
    { title: "Love Letter Generator", href: "/love-letter-generator" },
    { title: "Relationship Quiz", href: "/love-tools/red-flag-test" },
    { title: "Compatibility Test", href: "/love-tools/marriage-compatibility-test" },
    { title: "Soulmate Predictor", href: "/love-tools/soulmate-initial-predictor" },
    { title: "Red Flag Test", href: "/love-tools/red-flag-test" },
    { title: "Flirting Quiz", href: "/love-tools/flirting-style-quiz" },
  ]},
  { category: "Inspiration", links: [
    { title: "Love Letters", href: "/love-letters" },
    { title: "Romantic Quotes", href: "/quotes" },
    { title: "Love Letter Generator", href: "/love-letter-generator" },
    { title: "Gift Ideas", href: "/gifts" },
    { title: "Luxury Gifts", href: "/gifts/luxury-romantic-gifts" },
    { title: "Proposal Ideas", href: "/proposal-ideas" },
    { title: "Engagement Quotes", href: "/quotes/love-proposal-quotes" },
  ]},
];

const featuredDestinations = [
  ...romanticDestinations.slice(0, 2),
  ...honeymoonDestinations.slice(0, 2),
  ...proposalDestinations.slice(0, 2),
];

export default function TravelPage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "LoveVerse Travel - Romantic Destinations & Honeymoon Guides",
    description:
      "Romantic destinations, honeymoon guides, proposal destinations and couple travel experiences.",
    url: "https://www.myloveverse.com/travel",
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    sameAs: ["https://www.myloveverse.com/travel"],
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map(faq => ({
      "@type": "Question", name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com/" },
      { "@type": "ListItem", position: 2, name: "Travel", item: "https://www.myloveverse.com/travel" },
    ]
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Most Loved Destinations",
    numberOfItems: trendingDestinations.length,
    itemListElement: trendingDestinations.map((dest, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: dest.title,
      url: `https://www.myloveverse.com/travel/${dest.slug}`,
    })),
  };

  return (
    <>
      <Script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <Script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      <Script id="travel-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="itemlist-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

        {/* ─────── HERO ─────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <SmartImage
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310086/mike-swigunski-k9Zeq6EH_bk-unsplash_dxflcv.jpg"
              alt="Romantic Travel Destinations"
              className="object-cover scale-105"
              priority
              sizes="100vw"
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
                LoveVerse Travel Collection 2026
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">
                Romantic Destinations
              </span>
              <br />
              <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
                For Every Love Story
              </span>
            </h1>

            <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
              Discover breathtaking destinations, unforgettable honeymoon escapes,
              luxury resorts, and dream journeys curated for couples around the world.
            </p>

            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              <Link
                href="#collection"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]"
              >
                <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
                Explore Destinations
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#explore"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
              >
                Browse Guides
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
              {[
                {
                  value: String(
                    romanticDestinations.filter(
                      (destination) => destination.category === "romantic-destination"
                    ).length +
                      honeymoonDestinations.length +
                      proposalDestinations.length
                  ),
                  label: "Destination Guides",
                },
                { value: "3", label: "Categories" },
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

        {/* ─────── CURATED ESCAPES ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated Collections</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Curated Escapes</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            <Link
              href="/travel/romantic-destinations"
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900"
            >
              <div className="relative aspect-[3/4]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310673/johnny-africa-_ZX0S27D3fw-unsplash_wpbblo.jpg"
                  alt="Romantic Destinations"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="3/4"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">Romantic Destinations</h3>
                <p className="text-[10px] md:text-sm text-white/50">{romanticDestinations.length} dreamy escapes for couples worldwide</p>
                <div className="mt-3 md:mt-4 inline-flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  View Collection <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
            <Link
              href="/travel/honeymoon-destinations"
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900"
            >
              <div className="relative aspect-[3/4]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310082/alexey-turenkov-bWJiSZjIgTM-unsplash_gqvkxt.jpg"
                  alt="Honeymoon Destinations"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="3/4"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">Honeymoon Escapes</h3>
                <p className="text-[10px] md:text-sm text-white/50">{honeymoonDestinations.length} luxury honeymoon guides</p>
                <div className="mt-3 md:mt-4 inline-flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  View Collection <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
            <Link
              href="/travel/proposal-destinations"
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-slate-900"
            >
              <div className="relative aspect-[3/4]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780947430/martin-krchnacek-OyoaCpMCR0U-unsplash_dnq6ms.jpg"
                  alt="Proposal Destinations"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="3/4"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="text-lg md:text-2xl font-bold mb-1 md:mb-2">Proposal Spots</h3>
                <p className="text-[10px] md:text-sm text-white/50">{proposalDestinations.length} perfect places to pop the question</p>
                <div className="mt-3 md:mt-4 inline-flex items-center gap-1.5 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  View Collection <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* ─────── MOST LOVED DESTINATIONS ─────── */}
        <section id="collection" className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-6 md:mb-10">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Editor's Pick</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Most Loved Destinations</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {trendingDestinations.map((dest) => (
              <Link
                key={dest.title}
                href={`/travel/${dest.category}/${dest.slug}`}
                className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
              >
                <div className="relative aspect-[4/5] sm:aspect-[4/3]">
                  <SmartImage
                    src={dest.image}
                    alt={dest.title}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    aspectRatio="4/5"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                  <h3 className="text-xs md:text-lg font-bold leading-tight">{dest.title}</h3>
                  <div className="mt-1 md:mt-2 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ─────── THE COMPLETE COLLECTION ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="flex items-center justify-between mb-6 md:mb-10">
            <div>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-2">The Complete Collection</p>
              <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight">
                <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Featured Destinations</span>
              </h2>
            </div>
            <Link href="/travel/romantic-destinations" className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-amber-400 hover:text-amber-300 transition-colors">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
            {featuredDestinations.map((destination) => {
              const categoryPath = destination.category === "romantic-destination"
                ? "romantic-destinations"
                : destination.category === "proposal-destination"
                ? "proposal-destinations"
                : "honeymoon-destinations";
              return (
                <Link
                  key={destination.slug}
                  href={`/travel/${categoryPath}/${destination.slug}`}
                  className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
                >
                  <div className="relative aspect-[4/5]">
                    <SmartImage
                      src={destination.image}
                      alt={`${destination.title}, ${destination.country}`}
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      aspectRatio="4/5"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                    <div className="px-2 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-white/90 mb-1 md:mb-2 inline-block">
                      {destination.country}
                    </div>
                    <h3 className="text-[10px] md:text-sm font-bold leading-tight">{destination.title}</h3>
                    <div className="mt-1 md:mt-2 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center md:hidden">
            <Link href="/travel/romantic-destinations" className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 hover:text-amber-300 transition-colors">
              View All Featured <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </section>

        {/* ─────── EXPLORE MORE TRAVEL ─────── */}
        <section id="explore" className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore More Travel</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Discover Your Next Escape</span>
            </h2>
          </div>
          <div className="space-y-2 md:space-y-3">
            <Link
              href="/travel/romantic-destinations"
              className="group flex items-center justify-between rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <Heart className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">Romantic Destinations →</h3>
                  <p className="text-[10px] md:text-sm text-white/40 mt-0.5 md:mt-1">Dreamy escapes for couples worldwide</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-amber-400/40 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
            </Link>
            <Link
              href="/travel/honeymoon-destinations"
              className="group flex items-center justify-between rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <Ship className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">Honeymoon Guides →</h3>
                  <p className="text-[10px] md:text-sm text-white/40 mt-0.5 md:mt-1">Luxury escapes and romantic retreats</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-amber-400/40 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
            </Link>
            <Link
              href="/travel/proposal-destinations"
              className="group flex items-center justify-between rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <Gem className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">Proposal Destinations →</h3>
                  <p className="text-[10px] md:text-sm text-white/40 mt-0.5 md:mt-1">Iconic spots to pop the question</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-amber-400/40 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
            </Link>
            <Link
              href="/date-ideas/travel-date-ideas"
              className="group flex items-center justify-between rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <Plane className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">Travel Date Ideas →</h3>
                  <p className="text-[10px] md:text-sm text-white/40 mt-0.5 md:mt-1">Adventures for couples on the go</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-amber-400/40 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
            </Link>
            <Link
              href="/love-stories"
              className="group flex items-center justify-between rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <BookOpen className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">Love Stories →</h3>
                  <p className="text-[10px] md:text-sm text-white/40 mt-0.5 md:mt-1">Real travel romance experiences</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-amber-400/40 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
            </Link>
            <Link
              href="/proposal-ideas"
              className="group flex items-center justify-between rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04]"
            >
              <div className="flex items-center gap-3 md:gap-5">
                <div className="flex h-9 w-9 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                  <PartyPopper className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">Proposal Ideas →</h3>
                  <p className="text-[10px] md:text-sm text-white/40 mt-0.5 md:mt-1">Creative ways to propose abroad</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-amber-400/40 group-hover:text-amber-400 transition-all group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best Romantic Destinations?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            The best romantic destinations include Paris, Santorini, Maldives, Bali and Venice because they offer beautiful scenery, luxury hotels and couple-focused experiences. Each destination provides a unique atmosphere — from the cultural charm of Paris and Venice to the tropical luxury of the Maldives and the spiritual beauty of Bali — making them ideal for proposals, honeymoons, anniversaries, and romantic getaways.
          </p>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Are The Best Honeymoon Destinations?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            The best honeymoon destinations include the Maldives for overwater luxury, Santorini for iconic sunset views, Bali for tropical romance, Bora Bora for ultimate seclusion, and Switzerland for alpine romance. These destinations offer world-class resorts, private dining experiences, and activities designed specifically for couples celebrating their new life together.
          </p>
        </section>

        {/* ─────── GEO COMPARISON TABLE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Quick Comparison</p>
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Destinations Comparison</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs md:text-base border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Destination</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Best For</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget (USD)</th>
                  <th className="py-3 md:py-4 pr-3 md:pr-6 font-bold text-white/80">Budget (INR)</th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {[
                  { dest: "Paris", best: "Proposal / Romance", budgetUSD: "$3,000 - $5,000", budgetINR: "₹2.5L - ₹4.2L" },
                  { dest: "Santorini", best: "Honeymoon / Sunsets", budgetUSD: "$3,500 - $6,000", budgetINR: "₹2.9L - ₹5L" },
                  { dest: "Maldives", best: "Luxury Honeymoon", budgetUSD: "$5,000 - $10,000", budgetINR: "₹4.2L - ₹8.3L" },
                  { dest: "Bali", best: "Honeymoon / Spiritual", budgetUSD: "$1,500 - $3,000", budgetINR: "₹1.2L - ₹2.5L" },
                  { dest: "Venice", best: "Proposal / Culture", budgetUSD: "$2,500 - $4,500", budgetINR: "₹2.1L - ₹3.7L" },
                  { dest: "Bora Bora", best: "Ultimate Luxury", budgetUSD: "$6,000 - $12,000", budgetINR: "₹5L - ₹10L" },
                  { dest: "Goa", best: "Budget Romance", budgetUSD: "$500 - $1,500", budgetINR: "₹40K - ₹1.2L" },
                  { dest: "Switzerland", best: "Alpine Romance", budgetUSD: "$4,500 - $8,000", budgetINR: "₹3.7L - ₹6.6L" },
                  { dest: "Tuscany", best: "Wine / Countryside", budgetUSD: "$3,000 - $5,500", budgetINR: "₹2.5L - ₹4.6L" },
                  { dest: "Amalfi Coast", best: "Italian Romance", budgetUSD: "$3,000 - $5,000", budgetINR: "₹2.5L - ₹4.2L" },
                ].map((row, i) => (
                  <tr key={row.dest} className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.01]' : ''}`}>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 font-semibold text-white/80">{row.dest}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6">{row.best}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400 whitespace-nowrap">{row.budgetUSD}</td>
                    <td className="py-2 md:py-3 pr-3 md:pr-6 text-amber-400 whitespace-nowrap">{row.budgetINR}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs md:text-sm text-white/50">
              Budget figures are indicative planning ranges, not live quotes. Actual costs vary by travel dates, departure city, accommodation and activities; confirm current prices with providers.
            </p>
          </div>
        </section>

        {/* ─────── DESTINATION COMPARISONS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Compare Destinations</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Which Destination Wins?</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-6xl mx-auto text-xs md:text-base text-white/40">
              Side-by-side comparisons to help you choose the perfect romantic escape.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-5">
            <Link
              href="/compare/paris-vs-santorini"
              className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
            >
              <div className="relative aspect-[16/9]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780945282/chris-karidis-nnzkZNYWHaU-unsplash_d1lduv.jpg"
                  alt="Paris vs Santorini"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="16/9"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400">Compare</span>
                </div>
                <h3 className="text-sm md:text-xl font-bold leading-tight">Paris vs Santorini</h3>
                <p className="text-[10px] md:text-sm text-white/50 mt-0.5 md:mt-1">Classic European romance or iconic Greek island sunsets?</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Compare Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                </div>
              </div>
            </Link>
            <Link
              href="/compare/maldives-vs-bali"
              className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
            >
              <div className="relative aspect-[16/9]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310399/naman-jaswani-Xpwj1j1HX34-unsplash_clcaj5.jpg"
                  alt="Maldives vs Bali"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="16/9"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400">Compare</span>
                </div>
                <h3 className="text-sm md:text-xl font-bold leading-tight">Maldives vs Bali</h3>
                <p className="text-[10px] md:text-sm text-white/50 mt-0.5 md:mt-1">Overwater luxury or tropical spiritual charm?</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Compare Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                </div>
              </div>
            </Link>
            <Link
              href="/compare/goa-vs-maldives"
              className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
            >
              <div className="relative aspect-[16/9]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782310085/nikos-zacharoulis-O2wgGEZVvA4-unsplash_kxn8ok.jpg"
                  alt="Goa vs Maldives"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="16/9"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400">Compare</span>
                </div>
                <h3 className="text-sm md:text-xl font-bold leading-tight">Goa vs Maldives</h3>
                <p className="text-[10px] md:text-sm text-white/50 mt-0.5 md:mt-1">Indian beach vibes or private island luxury?</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Compare Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                </div>
              </div>
            </Link>
            <Link
              href="/compare/kashmir-vs-manali"
              className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-slate-900"
            >
              <div className="relative aspect-[16/9]">
                <SmartImage
                  src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780984410/naweedey-XHG0uFAlEGM-unsplash_gc4dnt.jpg"
                  alt="Kashmir vs Manali"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  aspectRatio="16/9"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.1em] text-amber-400">Compare</span>
                </div>
                <h3 className="text-sm md:text-xl font-bold leading-tight">Kashmir vs Manali</h3>
                <p className="text-[10px] md:text-sm text-white/50 mt-0.5 md:mt-1">Alpine lake paradise or hill station adventure?</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Compare Now <ArrowRight className="w-2.5 h-2.5 md:w-3 md:h-3" />
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Is The Most Romantic City In The World?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            Paris is widely considered the most romantic city in the world, known for its charming streets, world-class cuisine, iconic Eiffel Tower, and romantic Seine river cruises. Other top contenders include Venice with its gondola rides, Santorini with breathtaking sunsets, and Prague with its fairy-tale architecture. Each offers a unique romantic atmosphere that makes them ideal for couples.
          </p>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Is The Cheapest Romantic Destination?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            The cheapest romantic destinations include Goa in India, Bali in Indonesia, Thailand's islands, Vietnam's Ha Long Bay, and Portugal's Algarve. These destinations offer incredible experiences — beautiful beaches, delicious local cuisine, and comfortable accommodations — at a fraction of the cost of luxury destinations like the Maldives or French Riviera. Eastern European cities like Prague and Budapest are also affordable and highly romantic.
          </p>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Where Should I Go For A Honeymoon?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            For a honeymoon, consider the Maldives for overwater luxury and privacy, Santorini for iconic sunset views and whitewashed architecture, Bali for tropical romance and spiritual experiences, Bora Bora for ultimate seclusion in paradise, or the Amalfi Coast for Italian elegance and world-class cuisine. Each destination offers unique experiences, world-class resorts, and activities designed for newlyweds. Your choice depends on your preferred style — beach, culture, adventure, or luxury.
          </p>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Where Should I Propose To My Girlfriend?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            The best places to propose include the Eiffel Tower in Paris at sunset, Oia Castle in Santorini during golden hour, an overwater villa in the Maldives, Uluwatu Temple in Bali overlooking the ocean, or Central Park in New York in autumn. For a more intimate setting, consider a private beach dinner, a hot air balloon ride, or a scenic mountain viewpoint. The perfect <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destination</Link> depends on your partner's personality and your shared history. Browse our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas</Link> for more inspiration.
          </p>
        </section>

        {/* ─────── AEO DIRECT ANSWER BLOCK ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <h2 className="text-xl md:text-3xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">What Is The Best Time To Visit Romantic Destinations?</span>
          </h2>
          <p className="text-xs md:text-base text-white/60 leading-relaxed">
            The best time to visit romantic destinations varies: Paris and Europe are best from April to June or September to October for mild weather and fewer crowds. The Maldives is ideal from November to April during the dry season. Bali shines from April to October. Santorini is perfect from May to October. Caribbean destinations are best from December to April. Southeast Asia including Thailand and Vietnam is at its best from November to February. Shoulder seasons typically offer great weather with lower prices and fewer tourists.
          </p>
        </section>

        {/* ─────── SEO CONTENT: WHY ROMANTIC TRAVEL ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">The Love Of Travel</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Why Romantic Travel Strengthens Your Relationship</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Traveling together as a couple is one of the most powerful ways to deepen your connection and create lasting memories. When you step away from the routines and distractions of daily life, you create space for genuine intimacy, shared discovery, and moments that become the foundation of your love story. At LoveVerse, we believe that every couple deserves to experience the transformative power of romantic travel — whether it is a weekend escape to a charming countryside inn or a once-in-a-lifetime journey to an exotic paradise.
              </p>
              <p>
                The science backs this up: couples who travel together report higher levels of relationship satisfaction, better communication, and a stronger sense of partnership. Navigating new environments, making joint decisions about activities, and experiencing the thrill of discovery together all contribute to a deeper bond. Whether you are exploring the cobblestone streets of a historic European city or relaxing on a pristine beach in the tropics, the shared experience of travel creates a unique language of memories that only the two of you share.
              </p>
              <p>
                For couples considering an engagement, a romantic getaway can be the perfect setting. Many of the world's most <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destinations</Link> are designed to create unforgettable moments, from sunset proposals on Santorini's cliffs to beachfront proposals in the Maldives. If you are looking for creative ways to pop the question, our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal ideas guide</Link> offers inspiration from real couples who planned extraordinary surprises in spectacular locations.
              </p>
              <p>
                <em>Discover real stories of love and adventure in our <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Stories</Link> collection, where couples share their most memorable travel experiences.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: BEST ROMANTIC DESTINATIONS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Destination Guide</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Romantic Destinations For Couples</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                The world is filled with incredible <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> that cater to every style of romance. <strong>Paris</strong> remains the eternal City of Love, where couples can stroll along the Seine, picnic beneath the Eiffel Tower, and explore charming neighborhoods like Montmartre. The magic of Paris lies not just in its iconic landmarks but in its everyday romance — the sidewalk cafés, the patisseries on every corner, and the golden light that bathes the city at sunset. It is also one of the most popular <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destinations</Link> in the world.
              </p>
              <p>
                <strong>Santorini</strong> offers a different kind of magic with its iconic whitewashed buildings, blue-domed churches, and breathtaking caldera sunsets. The island's volcanic beaches, cliffside villages, and intimate cave hotels make it a dream destination for couples seeking beauty and tranquility. Oia Castle at golden hour is arguably the most photographed sunset spot in the world, and for good reason — it is pure romance.
              </p>
              <p>
                <strong>Maldives</strong> is the ultimate luxury escape, with overwater villas that stretch out over crystal-clear turquoise waters. Imagine waking up to the sound of gentle waves, breakfast delivered by boat, and evenings spent watching bioluminescent plankton light up the ocean. For <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link>, the Maldives sets the gold standard for privacy and indulgence.
              </p>
              <p>
                <strong>Bali</strong> combines tropical beauty with spiritual depth. Couples can explore ancient temples, practice yoga in lush rice terraces, indulge in traditional Balinese spa treatments, and watch the sun set over sacred sea temples like Uluwatu. Bali's unique blend of spirituality, nature, and luxury makes it one of the most versatile <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic getaways</Link> in the world.
              </p>
              <p>
                <strong>Venice</strong> is a city built on romance, with its winding canals, historic gondola rides, and magnificent architecture. From St. Mark's Square to the Bridge of Sighs, every corner of Venice feels like a scene from a love story. The city is especially magical during carnival season, when masked balls and costumed parades add an air of mystery and enchantment.
              </p>
              <p>
                <em>Planning a proposal at one of these dreamy destinations? Browse our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Proposal Ideas Collection</Link> for romantic and creative ways to pop the question.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: BEST HONEYMOON DESTINATIONS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Honeymoon Guide</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Honeymoon Destinations For Newlyweds</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Your honeymoon is the first chapter of your married life together, and choosing the right destination sets the tone for your journey as a couple. The best <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">honeymoon destinations</Link> offer a perfect blend of romance, relaxation, and adventure — creating an unforgettable start to your marriage.
              </p>
              <p>
                <strong>Bora Bora</strong> is the stuff of honeymoon dreams, with its iconic overwater bungalows, crystal-clear lagoon, and dramatic Mount Otemanu backdrop. Couples can enjoy private snorkeling excursions, sunset cruises, and romantic dinners on the beach. It is the definition of tropical luxury and consistently ranks among the world's most romantic destinations.
              </p>
              <p>
                <strong>Santorini</strong> offers a uniquely romantic experience with its cliffside villages, volcanic beaches, and world-famous sunsets. The island's luxury hotels carved into the caldera provide private plunge pools, cave spas, and terraces with panoramic views. It is an ideal destination for couples who appreciate natural beauty, fine dining, and intimate luxury.
              </p>
              <p>
                <strong>Switzerland</strong> provides a completely different honeymoon experience with its alpine romance. Imagine cozying up in a mountain chalet, taking scenic train rides through the Swiss Alps, and enjoying fondue dinners in charming villages. Destinations like Zermatt, Interlaken, and Lucerne offer year-round romance — skiing in winter and hiking in summer.
              </p>
              <p>
                <strong>Amalfi Coast</strong> delivers Italian romance at its finest, with dramatic coastal views, pastel-colored villages clinging to cliffs, and some of the world's best cuisine. Positano, Ravello, and Amalfi itself are perfect for couples who love good food, stunning scenery, and la dolce vita.
              </p>
              <p>
                For couples who want to combine their honeymoon with adventure, consider <Link href="/date-ideas/travel-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel date ideas</Link> that include activities like hot air balloon rides over Cappadocia, safari in Tanzania, or exploring the temples of Angkor Wat in Cambodia. These experiences create memories that will last a lifetime. And before you go, consider writing your vows or a love letter with our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link> to capture your feelings in the most beautiful way.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: BEST PROPOSAL DESTINATIONS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Proposal Guide</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Proposal Destinations For An Unforgettable Engagement</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                A proposal is one of life's most significant moments, and choosing the perfect setting can transform it from special to truly extraordinary. The world's most romantic <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destinations</Link> offer breathtaking backdrops that make the moment unforgettable. Whether you envision a grand gesture at a world-famous landmark or an intimate moment in a secluded paradise, the perfect proposal spot is waiting for you.
              </p>
              <p>
                <strong>Eiffel Tower, Paris</strong> — There is a reason Paris is called the City of Love. Proposing at the Eiffel Tower at sunset, especially when the tower begins to sparkle with lights, is the ultimate romantic gesture. The Trocadéro Gardens offer stunning views, or you can book a private dinner at the Jules Verne restaurant inside the tower itself. Paris remains one of the most beloved <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> for couples planning an unforgettable engagement.
              </p>
              <p>
                <strong>Oia Castle, Santorini</strong> — The sunset views from Oia Castle are legendary, and proposing here during golden hour creates a naturally dramatic and romantic atmosphere. The whitewashed buildings, blue domes, and caldera views provide a stunning backdrop that photographs beautifully. Many couples choose to hire a private photographer to capture the moment, and Santorini's luxury cave hotels offer the perfect place to celebrate afterward.
              </p>
              <p>
                <strong>Overwater Villa, Maldives</strong> — Proposing on the deck of an overwater villa in the Maldives, with nothing but turquoise ocean stretching to the horizon, is the epitome of tropical romance. Many resorts offer private proposal packages that include flower petals on the deck, a private chef, and a photographer hidden nearby to capture the exact moment you ask the question.
              </p>
              <p>
                <strong>Uluwatu Temple, Bali</strong> — Perched on dramatic cliffs overlooking the Indian Ocean, Uluwatu Temple offers a breathtaking setting for a proposal at sunset. After the question, enjoy a traditional Kecak fire dance performance that tells the story of love and devotion, adding a cultural dimension to your special moment.
              </p>
              <p>
                For more creative proposal ideas and detailed guides on planning the perfect engagement, explore our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Proposal Ideas</Link> collection. And capture your love story with the perfect words from our <Link href="/quotes/romantic-love-quotes" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Romantic Love Quotes</Link> collection.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: ROMANTIC WEEKEND GETAWAYS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Weekend Getaways</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Weekend Getaways For Couples</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Not every romantic escape requires a two-week vacation halfway around the world. Some of the most memorable couple experiences happen during a well-planned weekend getaway — a short but meaningful break from the everyday that rekindles romance and creates shared memories. The best weekend getaways are close enough to travel to easily but far enough to feel like a true escape.
              </p>
              <p>
                For couples in Europe, a weekend in Paris, Venice, or the Cotswolds offers instant romance with minimal travel time. In Southeast Asia, a weekend in Bali, Goa, or Thailand's islands provides tropical relaxation without the jet lag. In North America, cities like Charleston, Quebec City, and Napa Valley offer charming bed-and-breakfasts, wine tasting, and scenic walks that feel worlds away from daily life.
              </p>
              <p>
                The key to a successful weekend getaway is thoughtful planning. Choose a destination that requires less than four hours of travel, book accommodations with character, and plan at least one surprise experience — a sunset cruise, a couples' spa treatment, or a private dinner. For more short-break inspiration, explore our <Link href="/date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Date Ideas</Link> collection and read real couples' experiences in our <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Stories</Link> section.
              </p>
              <p>
                <em>Looking for a quick romantic escape? Our <Link href="/date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Romantic Date Ideas</Link> include plenty of weekend-friendly options.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: LONG DISTANCE TRAVEL ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Long Distance</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Long Distance Travel Ideas For Couples</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Long distance relationships require extra effort, but they also create unique opportunities for meaningful travel experiences. When you finally get to see your partner after weeks or months apart, every moment feels precious. Planning the perfect reunion trip can turn a long-awaited meeting into an unforgettable romantic experience that strengthens your bond and gives you both something to look forward to.
              </p>
              <p>
                For long distance couples, choosing a destination that is equally accessible and exciting for both partners is key. Consider meeting in a neutral city that neither of you has visited before — the novelty of discovering a new place together adds an extra layer of romance. Destinations like Bali, Paris, or Thailand offer the perfect blend of adventure, relaxation, and cultural experiences that make every moment count.
              </p>
              <p>
                When planning your reunion trip, prioritize quality time over sightseeing. Book accommodations with private spaces where you can reconnect, plan activities that encourage conversation and collaboration, and leave plenty of unscheduled time for spontaneity. Our <Link href="/date-ideas/long-distance-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Long Distance Date Ideas</Link> collection offers creative ways to make your time together special. And if you need help expressing your feelings, our <Link href="/love-letter-generator" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Letter Generator</Link> can help you write the perfect message before your reunion.
              </p>
              <p>
                <em>For more ideas on nurturing your connection from afar, explore our <Link href="/love-tools" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Relationship Tools</Link> and <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Stories</Link> from couples who have navigated long distance successfully.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: ANNIVERSARY TRAVEL GUIDE ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Anniversary Travel</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Anniversary Travel Guide For Couples</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                An anniversary is the perfect occasion to celebrate your love story with a special trip that reflects your journey together. Whether you are celebrating your first anniversary or your fiftieth, an anniversary getaway is a beautiful way to honor your commitment and create new memories. The key is choosing a destination and experience that feels meaningful to both of you.
              </p>
              <p>
                For milestone anniversaries, consider destinations that offer luxury and exclusivity. The Maldives, Bora Bora, and Santorini are popular choices for couples celebrating significant milestones. For a more intimate celebration, consider revisiting the place where you first met, got engaged, or spent your honeymoon — returning to a meaningful location adds emotional depth to the celebration.
              </p>
              <p>
                Planning an anniversary trip involves thoughtful touches that make your partner feel cherished. Book a private dinner, arrange for flowers or Champagne in your room, and consider renewing your vows in a beautiful setting. Our <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Anniversary Date Ideas</Link> collection offers inspiration for memorable celebrations, and our <Link href="/quotes" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Romantic Quotes</Link> can help you express your feelings in a heartfelt anniversary card or speech.
              </p>
              <p>
                <em>Celebrate your love in style. Explore our <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Anniversary Date Ideas</Link> for inspiration.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: TRAVEL PROPOSAL CHECKLIST ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Proposal Planning</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Travel Proposal Checklist: How To Plan The Perfect Engagement Trip</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Planning a proposal while traveling is an exciting but complex undertaking. From choosing the right destination to timing your question perfectly, there are many factors to consider. This travel proposal checklist will help you plan a seamless and unforgettable engagement experience that you and your partner will treasure forever.
              </p>
              <p>
                <strong>Choose Your Destination:</strong> The first step is selecting a location that is meaningful to both of you. Whether it is a <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">proposal destination</Link> like Paris or a secluded beach in the Maldives, the setting should reflect your relationship. Consider the time of year, weather conditions, and whether the location will be crowded during your visit.
              </p>
              <p>
                <strong>Plan The Logistics:</strong> Research whether you need permits for proposing at certain locations (like national parks or historic landmarks). Hire a photographer if you want the moment captured professionally. Arrange for a private dinner or celebration after the proposal. Pack the ring in your carry-on luggage and keep it secure throughout your journey.
              </p>
              <p>
                <strong>Create The Perfect Moment:</strong> Time your proposal for golden hour (just before sunset) for the most beautiful lighting. Consider incorporating local traditions or elements that are meaningful to your relationship. For more creative proposal ideas, browse our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Proposal Ideas</Link> collection. And explore our <Link href="/travel/proposal-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Proposal Destinations</Link> guide for inspiration on where to pop the question.
              </p>
              <p>
                <em>Ready to plan the perfect proposal? Our <Link href="/proposal-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Proposal Ideas Guide</Link> has everything you need.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: LUXURY COUPLE TRAVEL ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Luxury Travel Guide</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Luxury Couple Travel Guide</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Luxury couple travel is about more than just staying at five-star hotels — it is about creating experiences that are tailored to your unique love story. From private yacht charters in the Greek Islands to helicopter tours over the Grand Canyon, the world offers countless ways to make your romantic getaway truly exceptional. At LoveVerse, we curate the finest travel experiences for couples who value quality, privacy, and unforgettable moments.
              </p>
              <p>
                For couples who love adventure without compromising on comfort, our <Link href="/date-ideas/travel-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">travel date ideas</Link> include luxury safari experiences in South Africa, private villa stays in Tuscany with cooking classes, and chartered sailing trips along the Amalfi Coast. These experiences combine the thrill of discovery with the indulgence of world-class service and accommodation.
              </p>
              <p>
                A luxury romance trip is also the perfect opportunity to celebrate a milestone — an anniversary, a birthday, or simply your love for each other. Imagine renewing your vows on a beach in Bora Bora, celebrating a milestone birthday with a private dinner in a Parisian wine cellar, or surprising your partner with a weekend at a château in the French countryside. These are the moments that become the most cherished chapters of your love story.
              </p>
              <p>
                When planning a luxury couple getaway, consider destinations that offer exclusive experiences: private dining under the stars in the Namib Desert, hot air balloon rides over Cappadocia at dawn, or a helicopter tour landing on a glacier in New Zealand. Our <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Stories</Link> feature real couples who have taken extraordinary trips, providing inspiration for your own luxury adventure. And don't forget to browse our <Link href="/gifts" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Gift Ideas</Link> for the perfect travel companion — from luxury luggage to romantic surprise boxes.
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: BUDGET-FRIENDLY ROMANTIC TRAVEL ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Budget Travel</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Budget-Friendly Romantic Travel</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Romance does not have to come with a luxury price tag. Some of the most memorable couple getaways are surprisingly affordable, proving that the best things in life — and love — do not have to cost a fortune. Budget-friendly <Link href="/travel/romantic-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">romantic destinations</Link> offer incredible experiences, beautiful scenery, and intimate moments without breaking the bank.
              </p>
              <p>
                Goa, India, is a paradise for couples seeking sun, sand, and spirituality at a fraction of the cost of other beach destinations. Thailand's islands — from Koh Samui to Krabi — offer stunning beaches, delicious street food, and affordable luxury resorts. Vietnam's Ha Long Bay provides breathtaking scenery with overnight cruise experiences that are surprisingly wallet-friendly. Portugal's Algarve region delivers Mediterranean charm, dramatic cliffs, and golden beaches at prices far lower than the French Riviera or Amalfi Coast.
              </p>
              <p>
                Eastern European cities like Prague, Budapest, and Krakow offer fairy-tale architecture, rich history, and vibrant culture at budget-friendly prices. These destinations are perfect for couples who value experiences over extravagance. For more affordable romantic escapes, check our <Link href="/date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Date Ideas</Link> section for inspiration that fits any budget. Remember, the most romantic trips are defined not by how much you spend, but by the moments you share together.
              </p>
              <p>
                <em>Looking for the perfect anniversary celebration? Browse our <Link href="/date-ideas/anniversary-date-ideas" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Anniversary Date Ideas</Link> for inspiration that works for every budget.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── SEO CONTENT: COUPLE TRAVEL TIPS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="max-w-6xl">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Travel Tips</p>
            <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Essential Couple Travel Tips</span>
            </h2>
            <div className="text-xs md:text-base text-white/60 leading-relaxed space-y-4 md:space-y-5">
              <p>
                Traveling together as a couple is one of the most rewarding experiences you can share, but it also requires thoughtful planning and communication. Whether you are embarking on your first trip together or you are seasoned travel partners, these couple travel tips will help you make the most of your journey. The key to a successful romantic getaway lies in balancing adventure with relaxation, and ensuring both partners feel heard and valued throughout the experience.
              </p>
              <p>
                Start by choosing a destination that appeals to both of you. If one partner loves the beach and the other prefers mountains, consider a destination like Bali that offers both. Communicate openly about your budget, must-do activities, and downtime preferences. Our <Link href="/love-tools" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Relationship Tools</Link> can help you understand each other's travel styles better before you book.
              </p>
              <p>
                Packing together, planning surprise moments, and leaving room for spontaneity are all part of the adventure. Create a shared travel playlist, book one surprise activity for each other, and most importantly, put away your phones and be present with each other. The best memories are often made in unplanned moments — getting lost in a charming neighborhood, discovering a hidden café, or watching the sunset from an unexpected viewpoint. For more travel inspiration, explore our <Link href="/love-stories" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Love Stories</Link> to see how real couples have experienced the world together.
              </p>
              <p>
                <em>Ready to plan your next adventure? Check out our <Link href="/travel/honeymoon-destinations" className="text-amber-400 hover:text-amber-300 underline underline-offset-4 decoration-amber-500/30 transition-colors">Honeymoon Destinations</Link> for luxury couple travel inspiration.</em>
              </p>
            </div>
          </div>
        </section>

        {/* ─────── DESTINATION MASTERCLASS ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Masterclass</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Romantic Travel Masterclass</span>
            </h2>
            <p className="mt-3 md:mt-4 max-w-6xl mx-auto text-xs md:text-base text-white/40">
              Everything you need to know about planning the perfect romantic escape, from choosing a destination to creating unforgettable memories.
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

        {/* ─────── FOOTER INTERLINK HUB ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 border-t border-white/5">
          <div className="text-center mb-8 md:mb-12">
            <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore LoveVerse</p>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">More Travel Inspiration</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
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

        {/* ─────── FAQ ─────── */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-20 border-t border-white/5">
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

        {/* ─────── CTA ─────── */}
        <section className="pb-32 px-6 lg:px-10">
          <div className="max-w-[1500px] mx-auto">
            <div className="relative overflow-hidden rounded-[50px] bg-gradient-to-br from-amber-500 via-rose-500 to-pink-600 p-10 sm:p-16 lg:p-24">
              <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-white font-black text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.0] tracking-[-2px]">
                  Start Planning Your
                  <span className="block">Dream Romantic Escape</span>
                </h2>
                <p className="mt-8 text-white/80 text-lg sm:text-xl leading-relaxed">
                  Discover breathtaking destinations, proposal ideas, love letters, date ideas and stories to inspire your next romantic journey.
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