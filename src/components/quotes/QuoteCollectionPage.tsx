"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import CollectionWritingGuide from "@/components/editorial/CollectionWritingGuide";
import { useState } from "react";
import { Quote, Share2, CheckCircle2, Heart, Sparkles, BookMarked, Users, Infinity, AlertCircle } from "lucide-react";

type SEOSection = {
  heading: string;
  text: string;
};

type FAQItem = {
  question: string;
  answer: string;
};

type QuoteCollectionPageProps = {
  title: string;
  description: string;
  tag: string;
  quotes: string[];
  currentPage: number;
  totalPages: number;
  routeBase: string;
  seoSections?: SEOSection[];
  faqItems?: FAQItem[];
  isFirstPage?: boolean;
  pageKeywords?: string[];
  heroImage?: string;
};

const quoteCategories = [
  { name: "Quotes For Husband", href: "/quotes/quotes-for-husband", emoji: "💑" },
  { name: "Quotes For Wife", href: "/quotes/quotes-for-wife", emoji: "💕" },
  { name: "Funny Anniversary Quotes", href: "/quotes/funny-anniversary-quotes", emoji: "😄" },
  { name: "Short Anniversary Captions", href: "/quotes/short-anniversary-captions", emoji: "✨" },
  { name: "Instagram Captions", href: "/quotes/instagram-anniversary-captions", emoji: "📸" },
  { name: "Deep Love Messages", href: "/quotes/heart-touching-love-quotes", emoji: "💗" },
];

const popularSearches = [
  { name: "Love Quotes", href: "/quotes/cute-love-quotes" },
  { name: "Quotes For Husband", href: "/quotes/quotes-for-husband" },
  { name: "Quotes For Wife", href: "/quotes/quotes-for-wife" },
  { name: "Funny Anniversary Quotes", href: "/quotes/funny-anniversary-quotes" },
  { name: "Short Anniversary Captions", href: "/quotes/short-anniversary-captions" },
  { name: "Instagram Captions", href: "/quotes/instagram-anniversary-captions" },
  { name: "Marriage Quotes", href: "/quotes/marriage-quotes" },
  { name: "Anniversary Quotes", href: "/quotes/anniversary-quotes" },
];

export function QuoteCollectionPage({
  title,
  description,
  tag,
  quotes,
  currentPage,
  totalPages,
  routeBase,
  seoSections,
  faqItems,
  isFirstPage = true,
  pageKeywords = [],
  heroImage,
}: QuoteCollectionPageProps) {
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  const getShareUrl = () =>
    typeof window !== "undefined" ? window.location.href : "https://loveverse.in";

  const makeQuoteText = (quote: string) =>
    `${quote}\n\nShare this beautiful LoveVerse quote with someone special!\n${getShareUrl()}`;

  const isSecondOrLaterPage = currentPage > 1;
  const pageUrl = isSecondOrLaterPage ? `${routeBase}/${currentPage}` : routeBase;
  const previousPageUrl =
    currentPage > 2 ? `${routeBase}/${currentPage - 1}` : routeBase;

  // Reduced to 5 SEO sections
  const mainSeoSections: SEOSection[] = [
    {
      heading: "Romantic Anniversary Quotes",
      text: `Find anniversary quotes that capture romance, togetherness, and the joy of another year shared with your soulmate. This collection is built to help you express the deep love that grows stronger with time.`,
    },
    {
      heading: "Anniversary Wishes For Husband and Wife",
      text: `Show your partner how much they mean to you with a heartfelt quote that honors the life you have built together. Use these words to share gratitude, passion, and loving support.`,
    },
    {
      heading: "Short Anniversary Captions for Instagram",
      text: `When you need a simple, polished caption for social media, these short anniversary quotes deliver meaningful emotion in a few beautiful words. Perfect for Instagram, stories, and quick love notes.`,
    },
    {
      heading: "How Romantic Words Strengthen Relationships",
      text: `Romantic expressions are more than flattering phrases—they are tools for deepening trust, appreciation and closeness. When couples choose thoughtful words, they reinforce the belief that their love story is noticed, valued and growing stronger every day.`,
    },
    {
      heading: "Using Quotes In Messages, Letters And Captions",
      text: `Love quotes shine in handwritten letters, surprise notes, social captions and private messages alike. Each quote here is designed to make your words feel elegant, memorable and perfectly suited to the way you want to share your love.`,
    },
  ];

  // Reduced to 8 high-quality FAQs
  const mainFaqItems: FAQItem[] = [
    {
      question: "What are the best anniversary quotes for couples?",
      answer: "The best anniversary quotes are heartfelt, sincere, and reflect the unique bond you share with your partner. Choose quotes that honor your journey, celebrate your love, and express gratitude for the memories you have created together.",
    },
    {
      question: "What are romantic anniversary wishes for husband?",
      answer: "Romantic anniversary wishes for husband include expressing gratitude for his love, honoring the life you have built, celebrating his role as your partner, and looking forward to a future filled with more beautiful memories together.",
    },
    {
      question: "What are heartfelt anniversary wishes for wife?",
      answer: "Heartfelt anniversary wishes for wife celebrate her love, her heart, and the beautiful moments you treasure together. They express deep appreciation, admiration, and the joy of sharing life with your soulmate.",
    },
    {
      question: "What are the best Instagram captions for anniversary?",
      answer: "The best Instagram captions for anniversary are short, emotional, and pair beautifully with your photos. Use quotes that capture your love story, celebrate your bond, and resonate with your followers in a sincere and elegant way.",
    },
    {
      question: "How do I choose the right anniversary quote?",
      answer: "Choose a quote that matches your partner's personality, your shared story, and the emotion you want to express. If it feels true to your relationship, it is likely the right one for your anniversary message.",
    },
    {
      question: "Can anniversary quotes be used in cards?",
      answer: "Absolutely. A well-chosen quote can make an anniversary card more meaningful by capturing key feelings, memories, and the depth of your connection in just a few beautiful words.",
    },
    {
      question: "What makes an anniversary quote memorable?",
      answer: "The most memorable anniversary quotes combine emotional honesty, relatable experiences and simple language that resonates deeply with readers and reflects their unique love story.",
    },
    {
      question: "How many quotes should I include in an anniversary message?",
      answer: "Usually one or two well-chosen quotes are enough. Too many can dilute the message, so focus on the ones that best express what you want to say to your partner.",
    },
  ];

  const allSeoSections = seoSections ?? mainSeoSections;

  const faqList = faqItems ?? mainFaqItems;

  // Structured data
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: pageUrl,
    itemListElement: quotes.map((quote, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: quote,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // Author EEAT Schema
  const authorSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "LoveVerse Editorial Team",
    url: "https://www.myloveverse.com/about",
    description: "Expert relationship writers curating the finest romantic quotes, love stories, and relationship inspiration for couples worldwide.",
  };

  // Quote Category Schema (DefinedTermSet)
  const definedTermSetSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: `${title.replace(/ Quotes?$/, "")} Quotes`,
    description: description,
    hasDefinedTerm: quotes.slice(0, 10).map((quote, i) => ({
      "@type": "DefinedTerm",
      name: quote,
      position: i + 1,
    })),
  };

  const handleNativeShare = async (quote: string) => {
    const text = makeQuoteText(quote);
    if (typeof navigator !== "undefined" && (navigator as any).share) {
      try {
        await (navigator as any).share({
          title: title,
          text,
          url: getShareUrl(),
        });
      } catch {
        // ignore user cancel
      }
      return;
    }
    handleCopyQuote(quote, true);
  };

  const handleCopyQuote = async (quote: string, suppressMessage = false) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(makeQuoteText(quote));
      if (!suppressMessage) {
        setCopySuccess("Quote copied to clipboard!");
      }
      window.setTimeout(() => setCopySuccess(null), 2400);
    }
  };

  const handlePinterestShare = (quote: string) => {
    const url = getShareUrl();
    const text = encodeURIComponent(`${quote} — LoveVerse`);
    const pinUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${text}`;
    window.open(pinUrl, "_blank", "noopener,noreferrer,width=800,height=600");
  };

  // Mood filter state
  const moods = [
    { label: "All", emoji: "💗" },
    { label: "Romantic", emoji: "❤️" },
    { label: "Marriage", emoji: "💍" },
    { label: "Celebration", emoji: "🥂" },
    { label: "Soulmate", emoji: "✨" },
    { label: "Deep Love", emoji: "🌹" },
  ];
  const [activeMood, setActiveMood] = useState("All");

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FAF8F5]">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }}
      />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 lg:pt-10 pb-24 sm:pb-32">
        {/* Subtle top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          {/* ===== HERO SECTION ===== */}
          <div className="flex flex-col items-center text-center pb-10 sm:pb-14 lg:pb-16 relative z-20">
            {/* Hero Image */}
            {isFirstPage && heroImage && (
              <div className="w-full max-w-5xl mx-auto mb-8 sm:mb-10 rounded-[20px] sm:rounded-[28px] overflow-hidden relative">
                <div className="aspect-[21/9] relative bg-[#F0ECE6]">
                  <SmartImage
                    src={heroImage}
                    alt={`${title} - Romantic Love Quotes Collection`}
                    fill
                    className="object-cover"
                    priority
                    variant="hero"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B]/40 to-transparent" />
                  <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-8 right-4 sm:right-8">
                    <div className="flex flex-wrap gap-4 sm:gap-8 text-white/90 text-xs sm:text-sm font-medium">
                      <span className="flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 fill-white/80" strokeWidth={0} />
                        <span>500+ Handpicked Quotes</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>100K+ Couples Inspired</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Infinity className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Forever Memories</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Luxury tag badge */}
            <div className="flex justify-center mb-5 sm:mb-6">
              <div className="inline-flex items-center justify-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white border border-[#D4AF37]/30 text-[#6B7280] font-medium text-[10px] sm:text-[12px] tracking-[2px] uppercase shadow-sm">
                <Sparkles className="w-3 h-3 mr-1.5 text-[#D4AF37]" strokeWidth={1.5} />
                {tag}
              </div>
            </div>

            {/* Luxury headline */}
            <h1 className="text-[32px] sm:text-[52px] lg:text-[64px] font-serif font-light tracking-[-0.04em] text-[#18181B] leading-[1.05] max-w-5xl mx-auto mb-4 sm:mb-5">
              {title}
            </h1>

            {/* Gold divider */}
            <div className="flex justify-center gap-2 mb-5 sm:mb-6">
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <div className="w-8 h-[1px] bg-[#D4AF37]/60 mt-[3px]" />
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            </div>

            {/* Description - cleaner */}
            <p className="text-center text-[#6B7280] text-[14px] sm:text-lg lg:text-xl max-w-3xl mx-auto leading-[1.8] font-light tracking-[0.01em] px-2">
              {description}
            </p>

            {copySuccess ? (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#D4AF37]/30 px-4 py-3 text-sm font-medium text-[#1B1B1B] shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                {copySuccess}
              </div>
            ) : null}
          </div>

          {/* ===== QUOTE MOOD FILTER ===== */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
            {moods.map((mood) => (
              <button
                key={mood.label}
                onClick={() => setActiveMood(mood.label)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  activeMood === mood.label
                    ? "bg-[#1B1B1B] text-white shadow-lg"
                    : "bg-white border border-[#E5E0DB] text-[#6B7280] hover:border-[#D4AF37]/40 hover:text-[#1B1B1B]"
                }`}
              >
                <span>{mood.emoji}</span>
                {mood.label}
              </button>
            ))}
          </div>

          {/* ===== QUOTE CATEGORIES GRID ===== */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-14 sm:mb-16">
            {quoteCategories.map((cat, i) => (
              <Link
                key={i}
                href={cat.href}
                className="group relative rounded-[16px] bg-white border border-[#EDE8E2] p-4 sm:p-5 text-center hover:border-[#D4AF37]/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-xl sm:text-2xl mb-2">{cat.emoji}</div>
                <div className="text-[11px] sm:text-[13px] font-medium text-[#1B1B1B] group-hover:text-[#D4AF37] transition-colors leading-tight">
                  {cat.name}
                </div>
              </Link>
            ))}
          </section>

          {isFirstPage && <CollectionWritingGuide route={routeBase} kind="quote" />}

          {/* ===== QUOTE CARDS ===== */}
          <div className="grid gap-4 sm:gap-6 w-full relative z-10">
            {quotes.map((quote, index) => {
              const isFeatured = index % 5 === 0;
              const isAlternateBg = index % 5 === 4;

              if (isFeatured) {
                return (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white border border-[#EDE8E2] shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 w-full"
                  >
                    <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#E8C84A] to-[#D4AF37]" />
                    <div className="relative px-6 sm:px-10 lg:px-14 py-7 sm:py-9 lg:py-11">
                      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                        <span className="text-[10px] sm:text-xs font-medium text-[#D4AF37] tracking-[2px] uppercase bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#D4AF37]/20">
                          Featured
                        </span>
                      </div>
                      <p className="text-xl sm:text-[28px] lg:text-[34px] leading-[1.7] sm:leading-[1.8] font-serif font-light text-[#1B1B1B] text-center break-words max-w-full mx-auto">
                        &ldquo;{quote}&rdquo;
                      </p>
                      <div className="flex items-center justify-center gap-3 mt-6 mb-2">
                        <div className="h-px w-8 bg-[#D4AF37]/30" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/50" />
                        <div className="h-px w-8 bg-[#D4AF37]/30" />
                      </div>
                    </div>
                    <div className="flex justify-center gap-2 pb-5 sm:pb-6">
                      <button
                        type="button"
                        onClick={() => handleNativeShare(quote)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#1B1B1B] hover:bg-[#333] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-300"
                      >
                        <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Share
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePinterestShare(quote)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E60023] hover:bg-[#C0001E] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-300"
                      >
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 0C5.372 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.936 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.024 0 1.518.769 1.518 1.69 0 1.03-.655 2.569-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.628 0 12-5.372 12-12S18.628 0 12 0z" />
                        </svg>
                        Pin
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={index}
                  className={`group relative overflow-hidden rounded-[20px] sm:rounded-[24px] border transition-all duration-500 hover:-translate-y-0.5 w-full ${
                    isAlternateBg
                      ? "bg-[#fff7f8] border-[#EDE0E2]"
                      : "bg-white border-[#EDE8E2]"
                  } hover:shadow-lg`}
                >
                  <div className="relative px-5 sm:px-8 lg:px-10 py-5 sm:py-7 lg:py-8">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <Quote className="text-[#D4AF37]/40 shrink-0 w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1} />
                      <p className="text-base sm:text-xl lg:text-2xl leading-[1.7] sm:leading-[1.8] font-serif font-light text-[#1B1B1B] text-center break-words max-w-full min-w-0 mx-auto flex-grow">
                        &ldquo;{quote}&rdquo;
                      </p>
                      <Quote className="text-[#D4AF37]/40 shrink-0 w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1} />
                    </div>

                    <div className="flex justify-center mt-5">
                      <button
                        type="button"
                        onClick={() => handleNativeShare(quote)}
                        className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EDE8E2] px-4 py-2 text-xs sm:text-sm font-medium text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
                      >
                        <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        Share
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ===== POPULAR SEARCHES ===== */}
          <section className="max-w-4xl mx-auto mt-16 sm:mt-20">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em]">
                People Also Search For
              </h2>
              <p className="mt-2 text-sm text-[#6B7280] font-light">Popular relationship content our readers love</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {popularSearches.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#EDE8E2] text-xs sm:text-sm text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
                >
                  <span>·</span>
                  {item.name}
                </Link>
              ))}
            </div>
          </section>

          {/* ===== SEO TEXT (Reduced to 5) ===== */}
          <div className="max-w-4xl mx-auto relative z-10 mt-16 sm:mt-20 lg:mt-24">
            {isSecondOrLaterPage ? (
              <div className="rounded-[24px] border border-[#EDE8E2] bg-white p-6 sm:p-8 mb-10 shadow-sm">
                <p className="text-center text-[#D4AF37] text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  More Quotes, Deeper Feelings
                </p>
                <p className="text-center text-[#6B7280] text-sm sm:text-base leading-7 sm:leading-8 font-light">
                  Page {currentPage} continues your journey through more beautiful quotes designed to reach the deepest corners of your heart. Each additional quote brings fresh emotion, deeper reflection, and richer romantic expression for couples who want meaningful words that resonate.
                </p>
              </div>
            ) : null}

            <div className="space-y-8 mx-auto text-[#6B7280]">
              {allSeoSections.slice(0, 5).map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em] mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-sm sm:text-base leading-7 sm:leading-8 font-light">
                    {section.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ===== FAQ (Reduced to 8) ===== */}
          <section id="faq" className="max-w-4xl mx-auto mt-14 sm:mt-16">
            <div className="rounded-[24px] border border-[#EDE8E2] bg-white p-6 sm:p-8 shadow-sm">
              <div className="text-center mb-8">
                <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em]">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="grid gap-3">
                {faqList.slice(0, 8).map((faq) => (
                  <details
                    key={faq.question}
                    className="group overflow-hidden rounded-[16px] border border-[#EDE8E2] bg-[#FAF8F5] p-4 sm:p-5 transition-shadow duration-300 hover:shadow-sm"
                  >
                    <summary className="cursor-pointer text-sm sm:text-base font-medium text-[#1B1B1B] pr-6 relative">
                      {faq.question}
                      <span className="absolute right-0 top-0 text-[#D4AF37] group-open:rotate-180 transition-transform duration-300">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 5l3 3 3-3" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-3 text-[#6B7280] text-sm leading-7 font-light">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <br />
          {/* ===== PAGINATION ===== */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-16 flex-wrap">
            {/* Previous */}
            {currentPage > 1 && (
              <Link
                href={previousPageUrl}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-base font-medium bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
              >
                ←
              </Link>
            )}

            {/* First Page */}
            <Link
              href={routeBase}
              className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300 ${
                currentPage === 1
                  ? "bg-[#1B1B1B] text-white shadow-md"
                  : "bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B]"
              }`}
            >
              1
            </Link>

            {/* Left dots */}
            {currentPage > 4 && (
              <span className="px-2 text-[#6B7280] text-base">...</span>
            )}

            {/* Middle pages */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (pageNumber) =>
                  pageNumber !== 1 &&
                  pageNumber !== totalPages &&
                  pageNumber >= currentPage - 1 &&
                  pageNumber <= currentPage + 1
              )
              .map((pageNumber) => (
                <Link
                  key={pageNumber}
                  href={`${routeBase}/${pageNumber}`}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300 ${
                    currentPage === pageNumber
                      ? "bg-[#1B1B1B] text-white shadow-md"
                      : "bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B]"
                  }`}
                >
                  {pageNumber}
                </Link>
              ))}

            {/* Right dots */}
            {currentPage < totalPages - 3 && (
              <span className="px-2 text-[#6B7280] text-base">...</span>
            )}

            {/* Last Page */}
            {totalPages > 1 && (
              <Link
                href={`${routeBase}/${totalPages}`}
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300 ${
                  currentPage === totalPages
                    ? "bg-[#1B1B1B] text-white shadow-md"
                    : "bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B]"
                }`}
              >
                {totalPages}
              </Link>
            )}

            {/* Next */}
            {currentPage < totalPages && (
              <Link
                href={`${routeBase}/${currentPage + 1}`}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-base font-medium bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
              >
                →
              </Link>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
