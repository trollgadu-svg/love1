"use client";

import { useState } from "react";
import { getCategoryData } from "@/data/loveLetters";
import { LoveLetter } from "@/data/loveLetters";
import Link from "next/link";
import LoveLetterCard from "./LoveLetterCard";
import LetterModal from "./LetterModal";
import {
  Heart,
  ArrowRight,
  Wand2,
  BookOpen,
  Quote,
  ChevronDown,
  Star,
  Clock,
  BookHeart,
  Users,
} from "lucide-react";

interface Props {
  slug: string;
}

const TONES = [
  { label: "Romantic", icon: "💕" },
  { label: "Emotional", icon: "💗" },
  { label: "Passionate", icon: "🔥" },
  { label: "Tender", icon: "🕊️" },
  { label: "Playful", icon: "😊" },
];

const QUOTES = [
  { text: "A love letter is a gift that can be reread on difficult days.", author: "LoveVerse" },
  { text: "Words become memories when they come from the heart.", author: "LoveVerse" },
  { text: "The simplest words often carry the deepest feelings.", author: "LoveVerse" },
  { text: "Every great love story begins with a single word.", author: "LoveVerse" },
];

const FIRST_LOVE_SITUATIONS = [
  { title: "For a crush", desc: "Say you enjoy their company and would like to get to know them better. Keep it warm and leave them room to respond honestly." },
  { title: "For a girlfriend", desc: "Explain why you wanted to write your first letter to her, then include a small memory or quality you appreciate." },
  { title: "For a boyfriend", desc: "Be direct and personal. Mention a moment that made you feel close and what you are looking forward to sharing." },
  { title: "Long-distance first love", desc: "Share a detail from your day, say what you miss, and suggest a time you can talk or see each other next." },
  { title: "Confessing feelings", desc: "Name your feelings simply, avoid asking for an immediate answer, and make it clear you will respect their response." },
];

const SHORT_FIRST_LOVE_MESSAGES = [
  "I have been wanting to tell you that I really like you. I would love to spend more time together.",
  "You make ordinary days brighter. I am glad we met, and I hope we can keep getting to know each other.",
  "This is my first letter to you, but I hope it is not the last. You have become someone I think about often.",
  "I feel a little nervous writing this, but I want to be honest: you are special to me.",
  "I like who I am when I am with you. If you feel the same, I would love to see where this could go.",
];

const FIRST_LOVE_PERSONALIZATION_TIPS = [
  { title: "Use one real detail", desc: "Replace a general compliment with a small moment, quality, or conversation that only you would think to mention." },
  { title: "Match your relationship", desc: "Use a friendly, low-pressure tone for a crush; choose warmer language if you are already together." },
  { title: "Keep your own voice", desc: "Read the letter aloud. If a phrase sounds unlike something you would say, rewrite it in your natural words." },
  { title: "Make the invitation gentle", desc: "If you are confessing feelings, say what you hope for without demanding an answer or promising more than you know." },
];

export default function LoveLettersCategoryPage({ slug }: Props) {
  const [selectedLetter, setSelectedLetter] = useState<LoveLetter | null>(null);
  const category = getCategoryData(slug);

  if (!category) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1A1A2E] font-playfair mb-4">Category Not Found</h1>
          <p className="text-gray-500 mb-6 font-poppins">The love letter category you&apos;re looking for doesn&apos;t exist yet.</p>
          <Link
            href="/love-letters"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A2E] text-white rounded-full font-medium hover:bg-[#2A2A4E] transition-all"
          >
            Browse All Love Letters
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const canonicalUrl = `https://www.myloveverse.com/love-letters/${slug}`;
  const catTitle = category.title;
  const categoryName = catTitle.replace("Love Letters ", "").replace("Love Letters", "").trim();
  const isFirstLoveLetter = slug === "first-love-letter";

  // For recipient categories the title resolves to "For Wife" / "For Girlfriend"
  // etc., which reads correctly in the H1 ("Love Letters For Wife") but produces
  // broken grammar when spliced mid-sentence, e.g.
  //   "How to Write the Perfect For Wife Letter".
  // Strip the leading preposition so guide copy reads "the perfect wife letter".
  const guideTopic = categoryName.replace(/^For\s+/i, "").trim();

  const isForGirlfriend = slug.includes("girlfriend");
  const isForBoyfriend = slug.includes("boyfriend");
  const isForWife = slug.includes("wife");
  const isForHusband = slug.includes("husband");

  const recipient = isForGirlfriend ? "your girlfriend" :
    isForBoyfriend ? "your boyfriend" :
    isForWife ? "your wife" :
    isForHusband ? "your husband" :
    "your loved one";

  const featuredLetter = category.letters[0];
  const otherLetters = category.letters.slice(1);

  // Split into groups of 2 for editorial breaks
  const letterGroups: LoveLetter[][] = [];
  for (let i = 0; i < otherLetters.length; i += 2) {
    letterGroups.push(otherLetters.slice(i, i + 2));
  }

  const tocSections = [
    { id: "featured-letter", label: isFirstLoveLetter ? "First Example" : "Featured Letter" },
    { id: "collection", label: isFirstLoveLetter ? "Examples" : "Letter Collection" },
    { id: "writing-tips", label: isFirstLoveLetter ? "How to Write" : "Writing Guide" },
    { id: "faq", label: "FAQs" },
  ];

  return (
    <main className="bg-[#FAFAF8] min-h-screen">
      {/* SCHEMA */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: category.title,
          description: category.description,
          url: canonicalUrl,
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Love Letters", item: "https://www.myloveverse.com/love-letters" },
            { "@type": "ListItem", position: 2, name: category.title, item: canonicalUrl },
          ],
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: category.faq.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      }} />

      <div className="max-w-[1440px] mx-auto">
        {/* ============================================================ */}
        {/* HERO - LUXURY EDITORIAL */}
        {/* ============================================================ */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAFAF8] via-white to-[#FAFAF8]" />
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute top-20 left-20 w-80 h-80 bg-[#C9A96E] rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#C9A96E] rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 w-full px-5 lg:px-10">
            <div className="max-w-6xl mx-auto text-center py-20">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full mb-8">
                <Star className="w-3 h-3 text-[#C9A96E]" />
                <span className="text-[10px] font-medium text-[#C9A96E] uppercase tracking-[0.2em]">LoveVerse Editorial</span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-[90px] font-bold text-[#1A1A2E] font-playfair leading-[0.92] tracking-[-0.04em] mb-6">
                {isFirstLoveLetter ? (
                  <span className="text-[#C9A96E]">First Love Letters</span>
                ) : (
                  <>
                    Love Letters
                    <br />{" "}
                    <span className="text-[#C9A96E]">
                      {categoryName || "Collection"}
                    </span>
                  </>
                )}
              </h1>

              <div className="text-gray-500 font-poppins text-sm sm:text-base leading-relaxed max-w-6xl mx-auto mb-10 space-y-4">
                {isFirstLoveLetter ? (
                  <p>Find first love letter examples for a crush, girlfriend, boyfriend, or someone special, along with simple advice for expressing new feelings with care.</p>
                ) : category.intro
                  ? category.intro.split("\n\n").map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))
                  : `Discover beautifully written ${categoryName.toLowerCase() || "love"} letters that express romance, appreciation, gratitude, deep emotions, and everlasting love. Perfect for every special moment and every relationship.`}
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/love-letter-generator"
                  className="px-8 py-4 bg-[#1A1A2E] text-white rounded-full font-medium text-sm hover:bg-[#2A2A4E] transition-all duration-300 inline-flex items-center gap-2"
                >
                  <Wand2 className="w-4 h-4" />
                  {isFirstLoveLetter ? "Draft Your First Love Letter" : "Generate AI Letter"}
                </Link>
                <a
                  href="#collection"
                  className="px-8 py-4 border border-[#E5E7EB] text-[#1A1A2E] rounded-full font-medium text-sm hover:border-[#C9A96E] transition-all duration-300 inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  {isFirstLoveLetter ? "See the 15 Examples" : "Browse Collection"}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Trust Signals */}
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-6 text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span> {category.letters.length} {isFirstLoveLetter ? "First Love Letters" : "Love Letters"}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span> Free to Read
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span> Expert Curated
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-500">✓</span> Ready to Copy
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* STATS ROW - Premium Trust Signals */}
        {/* ============================================================ */}
        {!isFirstLoveLetter && <section className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#EFE7DB] rounded-[24px] overflow-hidden">
              {[
                { icon: BookHeart, label: "Letters", value: `${category.letters.length}+` },
                { icon: Star, label: "Occasions", value: "Multiple" },
                { icon: Clock, label: "Reading Styles", value: "5" },
                { icon: Users, label: "Cost", value: "100% Free" },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 sm:p-8 text-center">
                  <stat.icon className="w-5 h-5 text-[#C9A96E] mx-auto mb-3" />
                  <p className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] font-playfair mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.15em] text-gray-400 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {/* ============================================================ */}
        {/* TOC - Sticky Editorial Rail */}
        {/* ============================================================ */}
        <div className="sticky top-0 z-30 bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#EFE7DB]">
          <div className="px-5 lg:px-10">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide py-3">
                {tocSections.map((section, i) => (
                  <div key={section.id} className="flex items-center flex-shrink-0">
                    {i > 0 && (
                      <span className="w-px h-4 bg-[#EFE7DB] flex-shrink-0 mx-3" />
                    )}
                    <a
                      href={`#${section.id}`}
                      className="text-xs uppercase tracking-[0.15em] text-gray-400 hover:text-[#1A1A2E] transition-colors whitespace-nowrap flex-shrink-0"
                    >
                      {section.label}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* INTRODUCTION - Brief 2 Column */}
        {/* ============================================================ */}
        <section className="px-5 lg:px-10 pt-16 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Introduction</span>
              <div className="h-px flex-1 bg-[#EFE7DB]" />
            </div>
            {isFirstLoveLetter ? (
              <div className="max-w-4xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-6 leading-tight">
                  What Is a First Love Letter, and When Should You Send One?
                </h2>
                <div className="space-y-4 text-gray-500 leading-relaxed font-poppins text-sm sm:text-base">
                  {category.intro.split("\n\n").map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-2 gap-10">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-6 leading-tight">
                    What Makes A Love Letter Unforgettable?
                  </h2>
                  <p className="text-gray-500 leading-relaxed font-poppins text-sm sm:text-base">
                    {catTitle} are heartfelt, carefully crafted messages designed to express deep affection, appreciation, and emotional connection. Unlike a quick text or a casual message, a love letter is a timeless gesture that captures your feelings in a way that can be revisited and treasured forever.
                  </p>
                </div>
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-6 leading-tight">
                    When Should You Send One?
                  </h2>
                  <p className="text-gray-500 leading-relaxed font-poppins text-sm sm:text-base">
                    In today&apos;s fast-paced digital world, taking the time to write a thoughtful love letter stands out as one of the most romantic and meaningful things you can do. Whether you&apos;re celebrating a special occasion, apologizing after a disagreement, or simply wanting to remind {recipient} how much they mean to you, these letters provide the perfect words when you need them most.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================ */}
        {/* FEATURED LETTER - Hero Card */}
        {/* ============================================================ */}
        {/* PERFECT FOR — Topical Relevance Section */}
        {!isFirstLoveLetter && <section className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Perfect For</span>
              <div className="h-px flex-1 bg-[#EFE7DB]" />
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                "❤️ Anniversary",
                "❤️ Birthday",
                "❤️ Apology",
                "❤️ Long Distance",
                "❤️ Missing You",
                "❤️ Good Morning",
                "❤️ Good Night",
                "❤️ Valentine's Day",
                "❤️ Just Because",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-white border border-[#EFE7DB] rounded-full text-sm text-gray-600 hover:border-[#C9A96E]/30 hover:text-[#1A1A2E] transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>}

        {featuredLetter && (
          <section id="featured-letter" className="px-5 lg:px-10 pb-16">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">{isFirstLoveLetter ? "Letter 1" : "Editor's Choice"}</span>
                <div className="h-px flex-1 bg-[#EFE7DB]" />
              </div>
              <p className="text-gray-400 text-xs mb-8 tracking-wide">
                {isFirstLoveLetter ? "A gentle, sweet example for putting new feelings into words." : "Most Loved Letter — our readers’ favorite in this collection."}
              </p>
            </div>

            <div className="max-w-6xl mx-auto">
              <LoveLetterCard
                letter={featuredLetter}
                index={1}
                featured
                onReadMore={setSelectedLetter}
              />
            </div>
          </section>
        )}

        {/* ============================================================ */}
        {/* LOVEVERSE SIGNATURE - Editorial Divider */}
        {/* ============================================================ */}
        <section className="px-5 lg:px-10 pb-8">
          <div className="max-w-6xl mx-auto text-center">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent mx-auto mb-4" />
            <p className="text-[10px] font-medium text-[#C9A96E] uppercase tracking-[0.3em]">
              Words That Become Memories
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* COLLECTION - 2 Column Masonry with Editorial Breaks */}
        {/* ============================================================ */}
        <section id="collection" className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Collection</span>
              <div className="h-px flex-1 bg-[#EFE7DB]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-2">
              {isFirstLoveLetter
                ? `${category.letters.length} First Love Letter Examples`
                : otherLetters.length > 0 ? `Browse All ${category.title}` : category.title}
            </h2>
            <p className="text-gray-400 text-sm mb-12">
              {isFirstLoveLetter
                ? "Choose an example that fits your feelings, then adapt the details so it sounds like you."
                : "Browse all letters in this curated collection."}
            </p>

            {/* Reading Filters — decorative chips (no URL params to avoid duplicate content) */}
            <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#EFE7DB]">
              {(isFirstLoveLetter
                ? ["Sweet", "Deep", "For a Crush", "For a Girlfriend", "For a Boyfriend", "Shy", "Confession", "Short"]
                : ["Romantic", "Cute", "Long", "Short", "Emotional", "Apology", "Anniversary", "Funny"]
              ).map((filter) => (
                <span
                  key={filter}
                  className="px-4 py-2 bg-white border border-[#EFE7DB] rounded-full text-xs text-gray-500 cursor-default"
                >
                  {filter}
                </span>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto space-y-16">
            {otherLetters.length > 0 ? (
              letterGroups.map((group, groupIndex) => (
                <div key={groupIndex}>
                  {/* 2 Column Grid */}
                  <div className="lg:grid lg:grid-cols-2 gap-8 space-y-6 lg:space-y-0">
                    {group.map((letter, i) => (
                      <LoveLetterCard
                        key={letter.id}
                        letter={letter}
                        index={groupIndex * 2 + i + 2}
                        onReadMore={setSelectedLetter}
                      />
                    ))}
                  </div>

                  {/* Editorial Break after every 2 cards */}
                  {groupIndex < letterGroups.length - 1 && (
                    <>
                      {/* Quote Banner */}
                      {groupIndex % 4 === 0 && (
                        <div className="my-16 text-center">
                          <div className="max-w-2xl mx-auto px-6 py-10 bg-white border border-[#EFE7DB] rounded-[32px] shadow-sm">
                            <Quote className="w-8 h-8 text-[#C9A96E]/20 mx-auto mb-4" />
                            <p className="text-xl sm:text-2xl font-playfair italic text-[#1A1A2E] leading-relaxed">
                              &ldquo;{QUOTES[groupIndex % QUOTES.length].text}&rdquo;
                            </p>
                            <p className="text-xs text-gray-400 mt-4">&mdash; {QUOTES[groupIndex % QUOTES.length].author}</p>
                          </div>
                        </div>
                      )}

                      {/* Relationship Insight */}
                      {groupIndex % 4 === 2 && (
                        <div className="my-16">
                          <div className="max-w-6xl mx-auto px-6 py-10 bg-gradient-to-br from-[#1A1A2E] to-[#2A2A4E] rounded-[32px] text-white text-center">
                            <Heart className="w-6 h-6 text-[#C9A96E] mx-auto mb-4" />
                            <h3 className="text-xl sm:text-2xl font-bold font-playfair mb-3">
                              The Power of Written Words
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed max-w-6xl mx-auto font-poppins">
                              When you write a love letter, you are not just sharing feelings &mdash; you are creating a keepsake that can be read again on hard days. Take your time, write in your own words, and include the details only the two of you share.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* LoveVerse Generator CTA — shown earlier for faster discovery */}
                      {groupIndex === 0 && !isFirstLoveLetter && (
                        <div className="my-16 text-center">
                          <div className="max-w-lg mx-auto px-6 py-10 bg-gradient-to-br from-[#D4AF37]/5 to-[#F7E7A1]/10 border border-[#D4AF37]/20 rounded-[32px]">
                            <Wand2 className="w-6 h-6 text-[#C9A96E] mx-auto mb-4" />
                            <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A2E] font-playfair mb-3">
                              Need the Perfect Words?
                            </h3>
                            <p className="text-gray-500 text-sm mb-6 font-poppins">
                              Let our AI craft a personalized love letter for your unique story.
                            </p>
                            <Link
                              href="/love-letter-generator"
                              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A1A2E] text-white rounded-full text-xs font-medium hover:bg-[#2A2A4E] transition-all"
                            >
                              Generate Your Letter
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))
            ) : (
              <div className="bg-white rounded-[32px] p-12 text-center border border-[#EFE7DB]">
                <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#1A1A2E] font-playfair mb-2">More letters coming soon</h3>
                <p className="text-gray-400 text-sm">We&apos;re adding new love letters to this collection regularly.</p>
              </div>
            )}
          </div>
        </section>

        {/* ============================================================ */}
        {/* LOVEVERSE SIGNATURE - Editorial Divider */}
        {/* ============================================================ */}
        <section className="px-5 lg:px-10 pb-8">
          <div className="max-w-6xl mx-auto text-center">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent mx-auto mb-4" />
            <p className="text-[10px] font-medium text-[#C9A96E] uppercase tracking-[0.3em]">
              Crafted For Modern Love Stories
            </p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* WRITING GUIDE */}
        {/* ============================================================ */}
        <section id="writing-tips" className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-6xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Writing Guide</span>
                <div className="h-px flex-1 bg-[#EFE7DB]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-2">
                {isFirstLoveLetter ? "How to Write Your First Love Letter" : `How to Write the Perfect ${guideTopic || "Love"} Letter`}
              </h2>
              <p className="text-gray-400 text-sm mb-10">
                {isFirstLoveLetter
                  ? "Four simple steps can help you express your feelings honestly and without pressure."
                  : "Simple principles to make your letter unforgettable."}
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8">
              {(isFirstLoveLetter
                ? [
                    { num: "01", title: "Start with a simple greeting", desc: "Use their name or a greeting that feels natural for your relationship. You do not need a dramatic opening." },
                    { num: "02", title: "Say what you feel", desc: "Be clear and sincere. If you have a crush, say you like them; if you are together, explain what this first letter means to you." },
                    { num: "03", title: "Add one personal detail", desc: "Mention a shared moment, a quality you admire, or a small reason you look forward to seeing them." },
                    { num: "04", title: "Close without pressure", desc: "End warmly and, if it feels right, suggest talking or spending time together. Give them space to respond in their own time." },
                  ]
                : [
                    { num: "01", title: "Be Specific", desc: `Avoid generic phrases. Instead of "I love you," describe the exact moment you knew. Instead of "you're amazing," mention a specific memory. Specificity creates emotional resonance that generic compliments never can.` },
                    { num: "02", title: "Write Naturally", desc: "Don't try to sound like a poet. Write the way you speak. Your natural voice is far more romantic and authentic than flowery, formal language." },
                    { num: "03", title: "Mention Memories", desc: `Reference specific moments you've shared with ${recipient} — your first date, a memorable trip, the first time you said "I love you." Shared memories are the foundation of intimate connection.` },
                    { num: "04", title: "Look Ahead", desc: "Share your hopes for your future together. Whether it's next weekend or years from now, looking forward shows commitment and excitement about your shared journey." },
                    { num: "05", title: "Keep It Personal", desc: `Include inside jokes, nicknames, and details that only ${recipient} would understand. The more personal the letter, the more powerful its impact will be.` },
                    { num: "06", title: "Handwrite If Possible", desc: "Your handwriting adds a layer of intimacy and effort that typing cannot replicate. If you can, write the letter by hand on quality paper." },
                  ]
              ).map((tip) => (
                <div key={tip.num} className="flex gap-5 p-6 bg-white border border-[#EFE7DB] rounded-[24px] hover:shadow-sm transition-all">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#F5F0EB] text-[#1A1A2E] font-bold text-sm font-mono flex-shrink-0">
                    {tip.num}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#1A1A2E] font-playfair mb-1.5">{tip.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {isFirstLoveLetter && (
          <>
            <section className="px-5 lg:px-10 pb-16">
              <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">By Situation</span>
                  <div className="h-px flex-1 bg-[#EFE7DB]" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-8">
                  First Love Letter Ideas by Situation
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {FIRST_LOVE_SITUATIONS.map((situation) => (
                    <article key={situation.title} className="p-6 bg-white border border-[#EFE7DB] rounded-[24px]">
                      <h3 className="font-semibold text-[#1A1A2E] font-playfair mb-2">{situation.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{situation.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="px-5 lg:px-10 pb-16">
              <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Keep It Brief</span>
                  <div className="h-px flex-1 bg-[#EFE7DB]" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-8">
                  Short First Love Messages
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {SHORT_FIRST_LOVE_MESSAGES.map((message, index) => (
                    <p key={index} className="p-5 bg-white border border-[#EFE7DB] rounded-2xl text-sm text-gray-600 leading-relaxed">
                      “{message}”
                    </p>
                  ))}
                </div>
              </div>
            </section>

            <section className="px-5 lg:px-10 pb-16">
              <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Make It Yours</span>
                  <div className="h-px flex-1 bg-[#EFE7DB]" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-8">
                  Personalization Tips
                </h2>
                <div className="grid md:grid-cols-2 gap-5">
                  {FIRST_LOVE_PERSONALIZATION_TIPS.map((tip) => (
                    <article key={tip.title} className="p-6 bg-white border border-[#EFE7DB] rounded-[24px]">
                      <h3 className="font-semibold text-[#1A1A2E] font-playfair mb-2">{tip.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{tip.desc}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* ============================================================ */}
        {/* MISTAKES TO AVOID */}
        {/* ============================================================ */}
        {!isFirstLoveLetter && <section className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-6xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Common Mistakes</span>
                <div className="h-px flex-1 bg-[#EFE7DB]" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-2">
                Mistakes to Avoid When Writing
              </h2>
              <p className="text-gray-400 text-sm mb-10">
                Don&apos;t let these common pitfalls ruin your perfect letter.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {[
                { title: "Being Too Generic", desc: "Avoid templates that could apply to anyone. Your letter should feel uniquely written for your partner." },
                { title: "Overcomplicating It", desc: "You don't need to be Shakespeare. Simple, honest words from the heart are far more powerful than elaborate prose." },
                { title: "Focusing Only on Them", desc: "Share how they've impacted your life too. The best letters express gratitude for what they've brought to your world." },
              ].map((mistake, i) => (
                <div key={i} className="p-6 bg-white border border-[#EFE7DB] rounded-[24px]">
                  <span className="text-sm font-mono text-[#C9A96E] font-semibold mb-3 block">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-semibold text-[#1A1A2E] font-playfair mb-2">{mistake.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{mistake.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {/* ============================================================ */}
        {/* BROWSE OTHER COLLECTIONS */}
        {/* ============================================================ */}
        {!isFirstLoveLetter && <section className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Explore</span>
              <div className="h-px flex-1 bg-[#EFE7DB]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-8">
              Browse Other Collections
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "For Girlfriend", desc: "Letters for the woman who changed your world.", href: "/love-letters/love-letters-for-girlfriend" },
                { title: "For Wife", desc: "Words for the one who made your life complete.", href: "/love-letters/love-letters-for-wife" },
                { title: "For Boyfriend", desc: "Notes for the man who stole your heart.", href: "/love-letters/love-letters-for-boyfriend" },
                { title: "For Husband", desc: "Messages for the one you chose forever.", href: "/love-letters/love-letters-for-husband" },
                { title: "Long Distance", desc: "Bridging the miles with words that travel.", href: "/love-letters/long-distance-love-letters" },
                { title: "Anniversary", desc: "Celebrating love that grows stronger with time.", href: "/love-letters/anniversary-love-letters" },
              ].map((pair) => (
                <Link
                  key={pair.href}
                  href={pair.href}
                  className="group flex flex-col justify-between p-5 bg-white border border-[#EFE7DB] rounded-[24px] hover:border-[#C9A96E]/30 hover:shadow-sm transition-all"
                >
                  <div>
                    <p className="text-base font-semibold text-[#1A1A2E] group-hover:text-[#C9A96E] transition-colors">{pair.title}</p>
                    <p className="text-xs text-gray-400 mt-1 mb-4">{pair.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400 group-hover:text-[#C9A96E] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>}

        {/* ============================================================ */}
        {/* FAQ */}
        {/* ============================================================ */}
        <section id="faq" className="px-5 lg:px-10 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs font-medium text-[#C9A96E] uppercase tracking-wider">Help Center</span>
              <div className="h-px flex-1 bg-[#EFE7DB]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] font-playfair mb-2">
              {isFirstLoveLetter ? "First Love Letter FAQs" : "Frequently Asked Questions"}
            </h2>
            <p className="text-gray-400 text-sm mb-10">
              {isFirstLoveLetter
                ? "Clear answers to common questions about writing and sending your first letter."
                : "Everything you need to know about writing the perfect love letter."}
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-3">
            {category.faq.map((item, i) => (
              <details
                key={i}
                className="group bg-white rounded-2xl border border-[#EFE7DB] overflow-hidden transition-all duration-300 hover:border-[#C9A96E]/20"
              >
                <summary className="px-6 py-5 cursor-pointer flex items-center justify-between text-[#1A1A2E] font-medium font-poppins text-sm">
                  <span>{item.question}</span>
                  <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-300 group-open:rotate-180 flex-shrink-0 ml-4" />
                </summary>
                <div className="px-6 pb-5 text-gray-600 leading-relaxed font-poppins text-sm border-t border-[#EFE7DB] pt-4">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ============================================================ */}
        {/* AI GENERATOR CTA */}
        {/* ============================================================ */}
        <section className="px-5 lg:px-10 pb-16">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-xs font-medium text-[#C9A96E] uppercase tracking-[0.3em] mb-3">LoveVerse Original</p>
            <Heart className="w-6 h-6 text-[#C9A96E] mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A1A2E] font-playfair leading-[1.1] mb-4">
              Create a Letter Written
              <br />
              <span className="text-[#C9A96E]">
                Just For Your Story
              </span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base mb-10 max-w-6xl mx-auto">
              Our AI helps you craft the perfect love letter — personalized, emotional, and uniquely yours in seconds.
            </p>
            <Link
              href="/love-letter-generator"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1A1A2E] text-white rounded-full font-medium text-sm hover:bg-[#2A2A4E] transition-all duration-300"
            >
              <Wand2 className="w-5 h-5" />
              Generate Your Letter
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-xs text-gray-400 mt-6 italic">&ldquo;Words That Become Memories&rdquo; &mdash; LoveVerse</p>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FINAL CTA */}
        {/* ============================================================ */}
        <section className="relative py-28 overflow-hidden">
          <div className="absolute inset-0 bg-[#1A1A2E]" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#C9A96E] rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#C9A96E] rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-playfair leading-[0.92] mb-6">
              Some feelings are too important
              <br />
              <span className="text-[#C9A96E]">
                to remain unspoken.
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-xl mx-auto leading-relaxed">
              Write the words they&apos;ll remember forever.
            </p>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <Link
                href="/love-letter-generator"
                className="px-10 py-5 bg-[#C9A96E] text-[#1A1A2E] rounded-full font-semibold text-base hover:bg-[#D4B87A] transition-all inline-flex items-center gap-3 shadow-lg shadow-[#C9A96E]/20"
              >
                <Wand2 className="w-5 h-5" />
                Generate Letter
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/love-letters"
                className="px-6 py-3 border border-white/20 text-white/70 rounded-full font-medium text-sm hover:text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                Browse Letters
              </Link>
            </div>
            <p className="text-xs text-gray-500 mt-10 uppercase tracking-[0.25em]">LoveVerse &middot; Words That Become Memories</p>
          </div>
        </section>
      </div>

      {/* Letter Modal */}
      <LetterModal letter={selectedLetter} onClose={() => setSelectedLetter(null)} />
    </main>
  );
}