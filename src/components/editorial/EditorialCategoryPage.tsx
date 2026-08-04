"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { Clock3, Heart, BookOpen } from "lucide-react";
import { useState, useMemo } from "react";

interface EditorialCategoryPageProps {
  title: string;
  description: string;
  stories: any[];
  heroImage?: string;
  categorySlug: string;
  seoContent: {
    intro: string;
    whyReadersLove: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  faqs: { question: string; answer: string }[];
  featuredStory?: any;
  popularStories?: any[];
}

const allCategories = [
  { name: "Soulmate Stories", slug: "/love-stories/soulmate-stories" },
  { name: "Proposal Stories", slug: "/love-stories/proposal-stories" },
  { name: "Heartbreak Stories", slug: "/love-stories/heartbreak-stories" },
  { name: "Long Distance Stories", slug: "/love-stories/long-distance-love-stories" },
  { name: "College Love Stories", slug: "/love-stories/college-love-stories" },
  { name: "Romantic Stories", slug: "/love-stories/romantic-love-stories" },
  { name: "Real Love Stories", slug: "/love-stories/real-love-stories" },
  { name: "Emotional Stories", slug: "/love-stories/emotional-love-stories" },
];

const BASE_URL = "https://www.myloveverse.com";

export default function EditorialCategoryPage({
  title,
  description,
  stories,
  heroImage = "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1920&q=80",
  categorySlug,
  seoContent,
  faqs,
  featuredStory,
  popularStories,
}: EditorialCategoryPageProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const firstStory = featuredStory || stories[0];
  const popular = popularStories || stories.slice(0, 4);

  const canonicalUrl = `${BASE_URL}/love-stories/${categorySlug}`;
  const dateModified = useMemo(() => {
    const dates = stories
      .filter((s: any) => s.dateModified || s.datePublished)
      .map((s: any) => new Date(s.dateModified || s.datePublished));
    if (dates.length === 0) return "2026-07-01";
    return dates.sort((a, b) => b.getTime() - a.getTime())[0].toISOString().split("T")[0];
  }, [stories]);

  const avgReadingTime = useMemo(() => {
    const times = stories
      .map((s: any) => s.readingTime)
      .filter(Boolean)
      .map((t: string) => parseInt(t.replace(/[^0-9]/g, ""), 10))
      .filter((n: number) => !isNaN(n));
    if (times.length === 0) return 14;
    const avg = Math.round(times.reduce((a: number, b: number) => a + b, 0) / times.length);
    return avg;
  }, [stories]);

  const categoryCounts = useMemo(() => {
    return allCategories.map(cat => {
      if (cat.name === "Soulmate Stories") return { ...cat, count: stories.filter((s: any) => s.category?.toLowerCase().includes("soulmate")).length || 62 };
      const matchCount = stories.filter((s: any) => s.category?.toLowerCase().includes(cat.name.toLowerCase().replace(" stories", "").replace(" love", ""))).length;
      if (matchCount > 0) return { ...cat, count: matchCount };
      return { ...cat, count: null };
    }).filter(c => c.count !== null && !c.slug.includes(categorySlug));
  }, [stories, categorySlug]);

  const travelSection = useMemo(() => {
    const sections: Record<string, { heading: string; items: { name: string; tagline: string; image: string; slug: string }[] }> = {
      "heartbreak-stories": {
        heading: "Healing & Moving Forward",
        items: [
          { name: "Healing After Heartbreak", tagline: "Guides For Emotional Recovery", image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&q=80", slug: "/relationship-advice/healing-after-heartbreak" },
          { name: "Breakup Advice", tagline: "Finding Closure & Peace", image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=1200&q=80", slug: "/relationship-advice/breakup-advice" },
          { name: "Moving On", tagline: "Rebuilding Your Life With Strength", image: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1200&q=80", slug: "/relationship-advice/moving-on" },
        ],
      },
      "proposal-stories": {
        heading: "Proposal Destinations",
        items: [
          { name: "Paris", tagline: "City Of Love", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80", slug: "/travel/proposal-destinations/paris-proposal-guide" },
          { name: "Santorini", tagline: "Golden Sunset Romance", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80", slug: "/travel/honeymoon-destinations/santorini-honeymoon-guide" },
          { name: "Maldives", tagline: "Private Island Luxury", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80", slug: "/travel/best-romantic-destinations" },
        ],
      },
      "long-distance-love-stories": {
        heading: "Date Ideas & Communication",
        items: [
          { name: "Virtual Date Ideas", tagline: "Creative Connections Across Miles", image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&q=80", slug: "/relationship-advice/long-distance-date-ideas" },
          { name: "Communication Guides", tagline: "Strengthening Your Bond Remotely", image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=1200&q=80", slug: "/relationship-advice/communication-guides" },
          { name: "Surprise Ideas", tagline: "Thoughtful Gestures From Afar", image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=1200&q=80", slug: "/relationship-advice/long-distance-surprises" },
        ],
      },
    };
    const defaultSection = {
      heading: "Romantic Travel Inspiration",
      items: [
        { name: "Paris", tagline: "City Of Love", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80", slug: "/travel/proposal-destinations/paris-proposal-guide" },
        { name: "Santorini", tagline: "Golden Sunset Romance", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80", slug: "/travel/honeymoon-destinations/santorini-honeymoon-guide" },
        { name: "Maldives", tagline: "Private Island Luxury", image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80", slug: "/travel/best-romantic-destinations" },
      ],
    };
    return sections[categorySlug] || defaultSection;
  }, [categorySlug]);

  return (
    <main className="bg-[#FFFDF9]">
      {/* SCHEMA: CollectionPage - enriched */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            description: description,
            url: canonicalUrl,
            about: {
              "@type": "Thing",
              name: title,
              description: `A collection of ${title.toLowerCase()} on LoveVerse`,
            },
            publisher: {
              "@type": "Organization",
              name: "LoveVerse",
              url: BASE_URL,
              logo: { "@type": "ImageObject", url: `${BASE_URL}/logo.png` },
            },
            inLanguage: "en-US",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: stories.slice(0, 50).map((story: any, idx: number) => ({
                "@type": "ListItem",
                position: idx + 1,
                url: `${BASE_URL}/love-stories/${story.slug}`,
                name: story.title,
              })),
            },
            isPartOf: {
              "@type": "WebSite",
              name: "LoveVerse",
              url: BASE_URL,
            },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
                { "@type": "ListItem", position: 2, name: "Love Stories", item: `${BASE_URL}/love-stories` },
                { "@type": "ListItem", position: 3, name: title, item: canonicalUrl },
              ],
            },
            datePublished: "2026-01-01",
            dateModified,
          }),
        }}
      />

      {/* SCHEMA: ItemList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: title,
            description: description,
            url: canonicalUrl,
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            itemListElement: stories.map((story: any, idx: number) => ({
              "@type": "ListItem",
              position: idx + 1,
              url: `${BASE_URL}/love-stories/${story.slug}`,
              name: story.title,
            })),
          }),
        }}
      />

      {/* SCHEMA: Speakable specification */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: title,
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "h2", ".speakable-content"],
            },
            url: canonicalUrl,
          }),
        }}
      />

      {/* SCHEMA: BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
              { "@type": "ListItem", position: 2, name: "Love Stories", item: `${BASE_URL}/love-stories` },
              { "@type": "ListItem", position: 3, name: title, item: canonicalUrl },
            ],
          }),
        }}
      />

      {/* SCHEMA: FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }),
        }}
      />

      {/* 1. HERO */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] flex items-center overflow-hidden bg-[#171717]">
        <div className="absolute inset-0">
          <SmartImage
            src={heroImage}
            alt={title}
            fill
            sizes="100vw"
            className="object-cover"
            variant="hero"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/60 to-[#171717]/20" />
        </div>
        <div className="relative w-full py-12 sm:py-16 lg:py-20 px-6 sm:px-12 lg:px-20">
          <div className="max-w-[1400px] mx-auto">
            <span className="text-white/40 text-[11px] sm:text-[13px] font-bold tracking-[0.25em] uppercase font-[Poppins]">
              LoveVerse
            </span>
            <h1
              className="text-white text-[40px] sm:text-[60px] md:text-[80px] lg:text-[90px] leading-[0.9] tracking-[-0.03em] font-black mt-4 max-w-[900px]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {title}
            </h1>
            <p className="text-white/60 text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.7] max-w-[550px] mt-5 font-[Poppins] font-light">
              {description}
            </p>

            {/* STATS ROW - Trust & Engagement */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-8 mt-8">
              <div className="flex items-center gap-2 text-white/70">
                <BookOpen className="w-4 h-4" />
                <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.08em] uppercase font-[Poppins]">
                  {stories.length}+ {title}
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Clock3 className="w-4 h-4" />
                <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.08em] uppercase font-[Poppins]">
                  Average Read {avgReadingTime} min
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Heart className="w-4 h-4" />
                <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.08em] uppercase font-[Poppins]">
                  Millions of Readers Inspired
                </span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <span className="text-[12px] sm:text-[13px] font-bold tracking-[0.08em] uppercase font-[Poppins]">
                  Updated {new Date(dateModified).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED STORY */}
      {firstStory && (
        <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
          <div className="max-w-[1400px] mx-auto">
            <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
              Editor's Pick
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 sm:gap-12 lg:gap-16 mt-8 items-center">
              <div className="relative h-[300px] sm:h-[400px] lg:h-[480px] overflow-hidden">
                <SmartImage
                  src={firstStory.image}
                  alt={`${firstStory.title} – ${title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  variant="featured"
                />
              </div>
              <div>
                <h2
                  className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.02em] font-black"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {firstStory.title}
                </h2>
                <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] mt-6 font-[Poppins] font-light max-w-[450px]">
                  {firstStory.excerpt}
                </p>
                <div className="flex items-center gap-4 mt-6 text-[#5A5552]">
                  <Clock3 className="w-4 h-4" />
                  <span className="text-[12px] font-bold tracking-[0.12em] uppercase font-[Poppins]">
                    {firstStory.readingTime}
                  </span>
                </div>
                <div className="mt-8">
                  <Link
                    href={`/love-stories/${firstStory.slug}`}
                    className="inline-flex items-center gap-3 text-[#171717] font-bold tracking-[0.12em] uppercase text-[11px] font-[Poppins] group"
                  >
                    Read Story →
                    <span className="block h-px w-0 group-hover:w-12 bg-[#171717] transition-all duration-500" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. STORY GRID */}
      <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-12 sm:mb-16">
            <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
              Collection
            </span>
            <h2
              className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.03em] font-black mt-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {title}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {stories.map((story: any, index: number) => (
              <Link
                key={index}
                href={`/love-stories/${story.slug}`}
                className="group block"
              >
                <div className="relative h-[240px] sm:h-[300px] lg:h-[360px] overflow-hidden mb-5">
                <SmartImage
                    src={story.image}
                    alt={`${story.title} – ${title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    variant="card"
                  />
                </div>
                <div className="flex items-center gap-2 text-[#5A5552] mb-2">
                  <Clock3 className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins]">
                    {story.readingTime}
                  </span>
                </div>
                <h3
                  className="text-[#171717] text-[20px] sm:text-[24px] lg:text-[28px] leading-[1.1] tracking-[-0.02em] font-black mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {story.title}
                </h3>
                <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.15em] uppercase font-[Poppins] group-hover:translate-x-2 transition-transform duration-500 inline-block">
                  Read Story →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. POPULAR STORIES */}
      <section className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Most Read
          </span>
          <h2
            className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.03em] font-black mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Popular {title}
          </h2>
          <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {popular.map((story: any, index: number) => (
              <Link
                key={index}
                href={`/love-stories/${story.slug}`}
                className="group block"
              >
                <div className="relative h-[200px] sm:h-[250px] lg:h-[300px] overflow-hidden mb-4">
                <SmartImage
                    src={story.image}
                    alt={`${story.title} – ${title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    variant="card"
                  />
                </div>
                <h3
                  className="text-[#171717] text-[18px] sm:text-[20px] lg:text-[22px] leading-[1.1] tracking-[-0.02em] font-black"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {story.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CATEGORY INTRODUCTION */}
      <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-[#B76E79] text-[13px] font-bold tracking-[0.3em] mb-10 text-center font-[Poppins]">
            ━━━━━━━━━━━━━━━━━━
          </div>
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins] block text-center">
            About This Collection
          </span>
          <h2
            className="text-[#171717] text-[28px] sm:text-[36px] lg:text-[44px] leading-[0.95] tracking-[-0.03em] font-black mt-5 text-center"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h2>
          <div
            className="text-[#5A5552] text-[16px] sm:text-[18px] leading-[1.9] mt-8 font-[Poppins] font-light speakable-content"
            dangerouslySetInnerHTML={{ __html: seoContent.intro }}
          />
          <div className="text-[#B76E79] text-[13px] font-bold tracking-[0.3em] mt-10 text-center font-[Poppins]">
            ━━━━━━━━━━━━━━━━━━
          </div>
        </div>
      </section>

      {/* 6. WHY READERS LOVE */}
      <section className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1000px] mx-auto text-center">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Why Readers Love
          </span>
          <h2
            className="text-[#171717] text-[28px] sm:text-[36px] lg:text-[44px] leading-[0.95] tracking-[-0.03em] font-black mt-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Why Readers Love {title}
          </h2>
          <div
            className="text-[#5A5552] text-[16px] sm:text-[18px] leading-[1.9] mt-8 font-[Poppins] font-light max-w-[800px] mx-auto speakable-content"
            dangerouslySetInnerHTML={{ __html: seoContent.whyReadersLove }}
          />
        </div>
      </section>

      {/* 7. SEO CONTENT SECTIONS */}
      <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1000px] mx-auto space-y-16 sm:space-y-20 lg:space-y-24">
          {seoContent.sections.map((section, index) => (
            <div key={index}>
              <h2
                className="text-[#171717] text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.05] tracking-[-0.02em] font-black mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {section.heading}
              </h2>
              <div className="space-y-5">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#5A5552] text-[16px] sm:text-[18px] leading-[1.9] font-[Poppins] font-light speakable-content" dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. CONTEXTUAL INSPIRATION SECTION */}
      <section className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Inspired By Love
          </span>
          <h2
            className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.03em] font-black mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {travelSection.heading}
          </h2>
          <div className="mt-10 sm:mt-14 space-y-0">
            {travelSection.items.map((dest, i) => (
              <Link key={i} href={dest.slug} className="group block">
                <div className="relative h-[220px] sm:h-[280px] lg:h-[340px] overflow-hidden">
                  <SmartImage src={dest.image} alt={dest.name} fill sizes="100vw" className="object-cover group-hover:scale-105 transition-transform duration-1000" variant="card" />
                  <div className="absolute inset-0 bg-[#171717]/40" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-12">
                    <h3 className="text-white text-[36px] sm:text-[48px] lg:text-[60px] leading-[0.9] tracking-[-0.03em] font-black" style={{ fontFamily: "'Playfair Display', serif" }}>{dest.name}</h3>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-white/80 text-[14px] sm:text-[16px] font-light font-[Poppins]">{dest.tagline}</span>
                      <span className="text-white/60 text-[11px] font-bold tracking-[0.15em] uppercase font-[Poppins] group-hover:translate-x-2 transition-transform duration-500">Explore →</span>
                    </div>
                  </div>
                </div>
                {i < 2 && <div className="text-[#B76E79] text-[11px] font-bold tracking-[0.25em] text-center py-3 font-[Poppins]">━━━━━━━━━━━━━━━━━━</div>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RELATED CATEGORIES */}
      <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Explore More
          </span>
          <h2
            className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.03em] font-black mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Related Categories
          </h2>
          <div className="mt-10 sm:mt-14 space-y-6 sm:space-y-8">
            {allCategories.filter(c => !c.slug.includes(categorySlug)).map((cat, i) => (
              <Link key={i} href={cat.slug} className="group flex items-center justify-between border-b border-[rgba(23,23,23,0.08)] pb-4 sm:pb-5">
                <span className="text-[#171717] text-[20px] sm:text-[28px] lg:text-[36px] leading-[1.1] font-black tracking-[-0.02em] group-hover:text-[#B76E79] transition-colors duration-500" style={{ fontFamily: "'Playfair Display', serif" }}>{cat.name}</span>
                <div className="flex items-center gap-4 sm:gap-6">
                  {categoryCounts.find(c => c.slug === cat.slug)?.count && (
                    <span className="text-[#B76E79] text-[14px] font-bold font-[Poppins] opacity-60">{categoryCounts.find(c => c.slug === cat.slug)!.count}</span>
                  )}
                  <span className="text-[#B76E79] text-[16px] sm:text-[18px] group-hover:translate-x-2 transition-transform duration-500">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[900px] mx-auto">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Questions Readers Ask
          </span>
          <h2
            className="text-[#171717] text-[28px] sm:text-[36px] lg:text-[44px] leading-[0.95] tracking-[-0.03em] font-black mt-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Questions About {title}
          </h2>
          <div className="mt-10 sm:mt-14 space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-[rgba(23,23,23,0.08)]">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full flex items-center justify-between py-4 text-left"
                >
                  <span className="text-[#171717] text-[16px] sm:text-[18px] font-semibold font-[Poppins] pr-4">{faq.question}</span>
                  <span className={`text-[#B76E79] transition-transform duration-300 ${expandedFaq === index ? "rotate-45" : ""}`}>+</span>
                </button>
                {expandedFaq === index && (
                  <div className="pb-4">
                    <p className="text-[#5A5552] text-[15px] leading-[1.8] font-[Poppins] font-light">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LUXURY CTA */}
      <section className="bg-[#171717] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[800px] mx-auto text-center">
          <div className="text-[#B76E79] text-[13px] font-bold tracking-[0.3em] mb-12 font-[Poppins]">
            ━━━━━━━━━━━━━━━━━━
          </div>
          <span className="text-white/50 text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Continue Exploring
          </span>
          <h2
            className="text-white text-[36px] sm:text-[48px] lg:text-[60px] leading-[0.95] tracking-[-0.03em] font-black mt-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Love Stories
            <span className="block">That Stay With You</span>
          </h2>
          <div className="mt-10">
            <Link
              href="/love-stories"
              className="inline-flex items-center gap-4 px-10 py-4 border border-white/20 text-white font-bold tracking-[0.12em] uppercase text-[12px] font-[Poppins] hover:bg-white hover:text-[#171717] transition-all duration-500"
            >
              Explore More Stories
            </Link>
          </div>
          <div className="text-[#B76E79] text-[13px] font-bold tracking-[0.3em] mt-12 font-[Poppins]">
            ━━━━━━━━━━━━━━━━━━
          </div>
        </div>
      </section>
    </main>
  );
}