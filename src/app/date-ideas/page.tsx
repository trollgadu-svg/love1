import Image from 'next/image';
import { dateIdeas } from "@/data/dateIdeas";
import DateIdeasGrid from "@/components/dateIdeas/DateIdeasGrid";
import Link from "next/link";
import Script from "next/script";

export const metadata = {
  title:
    "100+ Romantic Date Ideas For Couples (2026) | Cute, Luxury & Fun Date Nights",
  description:
    "Discover 100+ romantic date ideas for couples including luxury dates, anniversary ideas, indoor date nights, outdoor adventures, beach dates, road trips and unforgettable experiences.",
  keywords: [
    "date ideas",
    "romantic date ideas",
    "date night ideas",
    "cute date ideas",
    "luxury date ideas",
    "valentine date ideas",
    "cheap date ideas",
    "summer date ideas",
    "indoor date ideas",
    "outdoor date ideas",
    "double date ideas",
    "birthday date ideas",
    "rainy day date ideas",
    "christmas date ideas",
    "proposal date ideas",
    "travel date ideas",
    "honeymoon date ideas",
    "date ideas for couples",
    "anniversary date ideas",
    "first date ideas"
  ],
  alternates: {
    canonical: "https://myloveverse.com/date-ideas",
  },
};

const faqData = [
  {
    question: "What are the best romantic date ideas?",
    answer:
      "The best romantic date ideas include sunset beach walks, candlelit dinner at home, rooftop stargazing, couples spa day, hot air balloon ride, wine tasting, and weekend getaways to scenic destinations. For more inspiration, explore our collection of 100+ curated date ideas for every mood and budget.",
  },
  {
    question: "What are cheap date ideas for couples?",
    answer:
      "Cheap date ideas include picnic in the park, movie night at home with homemade popcorn, hiking on a scenic trail, cooking together, visiting a free museum, bike riding, board game night, watching sunset, stargazing, and exploring a new neighborhood on foot.",
  },
  {
    question: "What are luxury date experiences?",
    answer:
      "Luxury date experiences include private yacht cruises, fine dining at Michelin-starred restaurants, helicopter tours, luxury spa retreats, private villa stays, first-class travel to exotic destinations, champagne tasting experiences, and exclusive penthouse dining with skyline views.",
  },
  {
    question: "What are indoor date ideas?",
    answer:
      "Indoor date ideas include cooking a gourmet meal together, wine and paint night, indoor camping with blankets and fairy lights, board game marathon, baking challenge, movie marathon with themed snacks, karaoke night, building a fort, and having a spa night at home.",
  },
  {
    question: "What are anniversary date ideas?",
    answer:
      "Anniversary date ideas include recreating your first date, booking a romantic hotel suite, writing love letters to each other, planning a surprise getaway, renewing vows on a beach, private dinner under the stars, couples photoshoot, and gifting a personalized memory book of your journey together.",
  },
];

const locationCategories = [
  { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
  { name: "Date Ideas In Bangalore", href: "/date-ideas/bangalore" },
  { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
  { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
  { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
  { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  { name: "Date Ideas In Santorini", href: "/date-ideas/santorini" },
  { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
];

const browseCategories = [
  { label: "Romantic Dates", emoji: "❤️", href: "#collection" },
  { label: "Valentine Dates", emoji: "🌹", href: "#collection" },
  { label: "Cheap Dates", emoji: "💰", href: "#collection" },
  { label: "Cute Dates", emoji: "🥰", href: "#collection" },
  { label: "Summer Dates", emoji: "☀️", href: "#collection" },
  { label: "Beach Dates", emoji: "🏖️", href: "#collection" },
  { label: "Travel Dates", emoji: "✈️", href: "#collection" },
  { label: "Luxury Dates", emoji: "🍷", href: "#collection" },
  { label: "Indoor Dates", emoji: "🏡", href: "#collection" },
  { label: "Outdoor Dates", emoji: "🌿", href: "#collection" },
  { label: "Double Dates", emoji: "👫", href: "#collection" },
  { label: "Date Night", emoji: "🌙", href: "#collection" },
  { label: "Birthday Dates", emoji: "🎂", href: "#collection" },
  { label: "Rainy Day Dates", emoji: "🌧️", href: "#collection" },
  { label: "Christmas Dates", emoji: "🎄", href: "#collection" },
  { label: "Proposal Dates", emoji: "💍", href: "#collection" },
  { label: "Honeymoon Dates", emoji: "�️", href: "#collection" },
  { label: "Anniversary Dates", emoji: "🎉", href: "#collection" },
  { label: "Sunset Dates", emoji: "�", href: "#collection" },
];

const featuredCards = [
  { title: "Luxury Dates", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop", description: "Bespoke experiences, fine dining & exclusive escapes" },
  { title: "Anniversary Dates", image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?q=80&w=1800&auto=format&fit=crop", description: "Timeless celebrations for your love story" },
  { title: "Beach Dates", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop", description: "Sunset moments & shore side romance" },
  { title: "Travel Dates", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1800&auto=format&fit=crop", description: "Adventures that take you away together" },
];

export default function DateIdeasPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: dateIdeas.slice(0, 20).map((idea, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: idea.title,
      url: `https://myloveverse.com/date-ideas/${idea.slug}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com/" },
      { "@type": "ListItem", position: 2, name: "Date Ideas", item: "https://myloveverse.com/date-ideas" },
    ],
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "100+ Romantic Date Ideas For Couples (2026)",
    description:
      "Discover 100+ romantic date ideas for couples including luxury dates, anniversary ideas, indoor date nights, outdoor adventures, beach dates, road trips and unforgettable experiences.",
    url: "https://myloveverse.com/date-ideas",
  };

  return (
    <>
      <Script
        id="itemlist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="collection-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
      />

      <main className="bg-[#faf8f7] text-slate-950 overflow-x-hidden">

        {/* HERO */}
        <section className="relative min-h-[90vh] overflow-hidden">

          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
              alt="Romantic Date Ideas For Couples"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/75" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,191,36,0.18),transparent_40%)]" />

          <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-xl">
              <span className="text-xs uppercase tracking-[0.5em] text-amber-300">
                LoveVerse Collection 2026
              </span>
            </div>

            <h1 className="mt-10 max-w-5xl text-5xl font-black leading-[1.05] tracking-[-0.04em] text-white md:text-6xl lg:text-7xl">
              100+ Romantic Date Ideas For Couples
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-amber-200/90 md:text-xl">
              Luxury, Cute, Indoor, Outdoor & Anniversary Date Experiences
            </p>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-200 md:text-lg">
              Discover romantic experiences designed to transform
              ordinary evenings into unforgettable memories.
              From luxury escapes and anniversary celebrations
              to cozy moments at home and breathtaking beach sunsets.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <Link
                href="#collection"
                className="rounded-full bg-amber-300 px-10 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-950 transition hover:bg-amber-200"
              >
                Explore Collection
              </Link>

              <Link
                href="#categories"
                className="rounded-full border border-white/20 bg-white/10 px-10 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-xl transition hover:bg-white/20"
              >
                Browse Categories
              </Link>

            </div>

            {/* Trust Bar */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-sm uppercase tracking-[0.15em] text-white/80">100+ Date Ideas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-sm uppercase tracking-[0.15em] text-white/80">25+ Categories</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-sm uppercase tracking-[0.15em] text-white/80">Updated 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-400 text-lg">✦</span>
                <span className="text-sm uppercase tracking-[0.15em] text-white/80">Curated By LoveVerse</span>
              </div>
            </div>

            <div className="mt-16 flex flex-col items-center">
              <span className="text-xs uppercase tracking-[0.4em] text-white/60">
                Scroll To Explore
              </span>
              <div className="mt-4 h-16 w-[1px] bg-gradient-to-b from-white/80 to-transparent" />
            </div>

          </div>
        </section>

        {/* EDITORIAL INTRO */}
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="inline-flex items-center rounded-full border border-amber-200/30 bg-amber-50 px-5 py-2">
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-600 font-semibold">
              LoveVerse Editorial
            </span>
          </div>
          <p className="mt-8 text-lg leading-[1.9] text-slate-600 md:text-xl md:leading-8">
            Finding the perfect date idea can transform an ordinary evening into a memory that lasts forever.
          </p>
          <p className="mt-6 text-lg leading-[1.9] text-slate-600 md:text-xl md:leading-8">
            Whether you're planning a first date, celebrating an anniversary, searching for romantic indoor activities, luxury experiences, or fun adventures, this guide brings together the best date ideas for couples.
          </p>
          <p className="mt-6 text-lg leading-[1.9] text-slate-600 md:text-xl md:leading-8">
            From beach sunsets and luxury staycations to cozy movie nights and unforgettable travel experiences, LoveVerse helps couples discover meaningful ways to connect, celebrate love, and create memories that last a lifetime.
          </p>
          <p className="mt-6 text-lg leading-[1.9] text-slate-600 md:text-xl md:leading-8">
            The most romantic collection of date ideas designed for couples seeking meaningful moments, luxury experiences, adventure, and unforgettable memories.
          </p>
        </section>

        {/* FEATURED CATEGORIES ROW */}
        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Curated Collections</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">Featured Categories</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCards.map((card) => (
              <Link
                key={card.title}
                href="#collection"
                className="group relative isolate overflow-hidden rounded-[24px] border border-white/10 bg-slate-950 shadow-[0_28px_80px_rgba(15,23,42,0.15)] transition-transform duration-500 hover:-translate-y-2"
              >
                <div className="aspect-[4/5]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{card.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* BROWSE BY CATEGORY */}
        <section id="categories" className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Navigate</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">Browse By Category</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {browseCategories.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
              >
                <span className="text-lg">{cat.emoji}</span>
                {cat.label}
              </Link>
            ))}
          </div>
        </section>

        {/* DATE IDEAS GRID */}
        <section
          id="collection"
          className="mx-auto max-w-7xl px-6 pb-20"
        >
          <div className="mb-16 text-center">
            <p className="uppercase tracking-[0.4em] text-amber-500">
              Explore Experiences
            </p>
            <h2 className="mt-6 text-5xl font-black tracking-tight md:text-6xl">
              Romantic Experiences Collection
            </h2>
          </div>

          <DateIdeasGrid />
        </section>

        {/* LOCATIONS SECTION */}
        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">Destinations</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">Date Ideas By Location</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Discover romantic date ideas in the world's most beautiful cities and destinations.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {locationCategories.map((loc) => (
              <Link
                key={loc.name}
                href={loc.href}
                className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition hover:border-amber-300 hover:text-amber-700"
              >
                {loc.name}
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-amber-500">FAQ</p>
            <h2 className="mt-4 text-4xl font-black text-slate-950 sm:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-5">
            {faqData.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-amber-200/50 open:shadow-lg"
              >
                <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-slate-900">
                  <span>{faq.question}</span>
                  <span className="ml-4 text-2xl text-amber-500 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* RELATED GUIDES */}
        <section className="border-t border-slate-200 bg-white mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 text-center">
            <h2 className="text-4xl font-black text-slate-950 sm:text-5xl">Related Guides</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/travel/romantic-destinations"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-amber-200/50 hover:shadow-lg"
            >
              <span className="text-3xl">✈️</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Romantic Destinations
              </h3>
              <p className="mt-2 text-slate-500">
                Explore the most romantic travel destinations for couples around the world.
              </p>
            </Link>
            <Link
              href="/proposal-ideas"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-amber-200/50 hover:shadow-lg"
            >
              <span className="text-3xl">💍</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Proposal Ideas
              </h3>
              <p className="mt-2 text-slate-500">
                Creative and romantic ways to pop the question and start your forever.
              </p>
            </Link>
            <Link
              href="/gifts"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-amber-200/50 hover:shadow-lg"
            >
              <span className="text-3xl">🎁</span>
              <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-amber-600">
                Gifts For Couples
              </h3>
              <p className="mt-2 text-slate-500">
                Thoughtful gifts and surprise ideas for every occasion and budget.
              </p>
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}