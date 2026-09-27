"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Quote, Share2, CheckCircle2, Sparkles, Brain, Search, Lightbulb, ListChecks, Volume2, Star, ChevronDown } from "lucide-react";

type SEOSection = {
  heading: string;
  text: string;
};

type FAQItem = {
  question: string;
  answer: string;
};

type InternalLink = {
  name: string;
  href: string;
};

type PeopleAlsoSearchItem = {
  name: string;
  href: string;
};

type AEOContent = {
  aiSummary: string;
  quickAnswer: string;
  keyTakeaways: string[];
  voiceSearchAnswer: string;
  featuredSnippet: string;
};

type GEOEntity = {
  entity: string;
  context: string;
};

type KeywordCluster = string[];

type MessageCollectionPageProps = {
  title: string;
  description: string;
  tag: string;
  messages: string[];
  currentPage: number;
  totalPages: number;
  routeBase: string;
  seoSections?: SEOSection[];
  faqItems?: FAQItem[];
  isFirstPage?: boolean;
  internalLinks?: InternalLink[];
  peopleAlsoSearch?: PeopleAlsoSearchItem[];
  aeoContent?: AEOContent;
  geoEntities?: GEOEntity[];
  keywordCluster?: KeywordCluster;
  categoryName?: string;
  introHeading?: string;
  introText?: string[];
};

export function MessageCollectionPage({
  title,
  description,
  tag,
  messages,
  currentPage,
  totalPages,
  routeBase,
  seoSections,
  faqItems,
  isFirstPage = true,
  internalLinks,
  peopleAlsoSearch,
  aeoContent,
  geoEntities,
  keywordCluster,
  categoryName,
  introHeading,
  introText,
}: MessageCollectionPageProps) {
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const firstMessages = messages.slice(0, 10);
  const remainingMessages = messages.slice(10);

  const getShareUrl = () =>
    typeof window !== "undefined" ? window.location.href : "https://www.myloveverse.com";

  const makeMessageText = (msg: string) =>
    `${msg}\n\nShare this beautiful LoveVerse message with someone special!\n${getShareUrl()}`;

  const isSecondOrLaterPage = currentPage > 1;
  const pageUrl = isSecondOrLaterPage ? `${routeBase}/${currentPage}` : routeBase;
  const previousPageUrl =
    currentPage > 2 ? `${routeBase}/${currentPage - 1}` : routeBase;

  const messageCategories = useMemo(() => [
    { name: "Love Messages", href: "/messages/love-messages", emoji: "💕" },
    { name: "Romantic Messages", href: "/messages/romantic-messages", emoji: "❤️" },
    { name: "Good Morning", href: "/messages/good-morning-messages", emoji: "🌅" },
    { name: "Good Night", href: "/messages/good-night-messages", emoji: "🌙" },
    { name: "Miss You", href: "/messages/miss-you-messages", emoji: "💗" },
    { name: "Anniversary", href: "/messages/anniversary-messages", emoji: "🥂" },
  ], []);

  const defaultInternalLinks = useMemo(() => [
    { name: "Love Messages", href: "/messages/love-messages" },
    { name: "Romantic Messages", href: "/messages/romantic-messages" },
    { name: "Good Morning Messages", href: "/messages/good-morning-messages" },
    { name: "Good Night Messages", href: "/messages/good-night-messages" },
    { name: "Anniversary Messages", href: "/messages/anniversary-messages" },
    { name: "Apology Messages", href: "/messages/apology-messages" },
  ], []);

  const defaultPeopleAlsoSearch = useMemo(() => [
    { name: "Love Messages", href: "/messages/love-messages" },
    { name: "Good Morning Texts", href: "/messages/good-morning-messages" },
    { name: "Good Night Texts", href: "/messages/good-night-messages" },
    { name: "Miss You Messages", href: "/messages/miss-you-messages" },
    { name: "Anniversary Messages", href: "/messages/anniversary-messages" },
    { name: "Birthday Messages", href: "/messages/birthday-messages-for-girlfriend" },
    { name: "Romantic Texts", href: "/messages/romantic-messages" },
    { name: "Flirty Texts", href: "/messages/flirty-text-messages" },
  ], []);

  const mainSeoSections: SEOSection[] = [
    {
      heading: "Romantic Love Messages for Every Occasion",
      text: "Find the perfect love messages to express your deepest feelings for your partner. This collection is built to help you share your emotions with elegance and sincerity.",
    },
    {
      heading: "How Love Messages Strengthen Relationships",
      text: "Thoughtful messages are the foundation of strong relationships. They show your partner you care, you are thinking of them, and you value the connection you share.",
    },
    {
      heading: "Using Messages in Texts, Notes and Captions",
      text: "Love messages shine in text messages, handwritten notes, social captions and private messages alike. Each message here is designed to make your words feel elegant and memorable.",
    },
    {
      heading: "The Art of Expressing Love Through Words",
      text: "Expressing love through words is a beautiful skill that deepens intimacy. Thoughtful messages create lasting memories and strengthen the emotional bond between partners.",
    },
    {
      heading: "Creating Lasting Memories with Love Notes",
      text: "A well-written love message becomes a treasured keepsake. Your partner can revisit your words whenever they need a reminder of your love and devotion.",
    },
  ];

  const mainFaqItems: FAQItem[] = [
    { question: "What are the best love messages for couples?", answer: "The best love messages are heartfelt, sincere, and reflect the unique bond you share. Choose messages that honor your journey together." },
    { question: "How do I choose the right love message?", answer: "Choose a message that matches your partner's personality and your current feelings. If it feels true to your relationship, it is the right one." },
    { question: "Can love messages be used in cards?", answer: "Absolutely. A well-chosen message can make a card more meaningful by capturing key feelings in just a few beautiful words." },
    { question: "How often should I send love messages?", answer: "There is no set rule. Sending thoughtful messages regularly helps maintain emotional intimacy and shows your partner they are always on your mind." },
    { question: "What makes a love message memorable?", answer: "The most memorable messages combine emotional honesty, relatable experiences and simple language that resonates deeply with your partner." },
    { question: "Can I personalize these messages?", answer: "Absolutely. We encourage you to use these messages as inspiration and personalize them with your own words and shared memories." },
    { question: "Are these messages suitable for any relationship stage?", answer: "Yes, whether you are dating, engaged, or married, you will find messages that match your relationship stage." },
    { question: "How can I make my message more special?", answer: "Add a personal memory, mention something specific about your partner, or combine multiple messages for a unique expression." },
  ];

  const allSeoSections = seoSections ?? mainSeoSections;
  const faqList = faqItems ?? mainFaqItems;
  const internalLinksList = internalLinks ?? defaultInternalLinks;
  const peopleAlsoSearchList = peopleAlsoSearch ?? defaultPeopleAlsoSearch;

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url: pageUrl,
    itemListElement: messages.map((msg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: msg,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const authorSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "LoveVerse Editorial Team",
    url: "https://www.myloveverse.com/about",
    description: "Expert relationship writers curating the finest love messages, texts, and relationship inspiration for couples worldwide.",
  };

  const definedTermSetSchema = keywordCluster ? {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: `${categoryName ?? title} Keywords`,
    description: `Semantic keyword cluster for ${categoryName ?? title}`,
    hasDefinedTerm: keywordCluster.map((kw) => ({
      "@type": "DefinedTerm",
      name: kw,
      inDefinedTermSet: `${categoryName ?? title} Keywords`,
    })),
  } : null;

  const imageObjectSchema = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    url: `https://www.myloveverse.com/og/${routeBase.replace(/\/messages\//, "")}-og.jpg`,
    width: 1200,
    height: 630,
    caption: `${title} - LoveVerse`,
    description: description,
  };

  const searchActionSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://www.myloveverse.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const handleNativeShare = async (msg: string) => {
    const text = makeMessageText(msg);
    if (typeof navigator !== "undefined" && (navigator as any).share) {
      try { await (navigator as any).share({ title, text, url: getShareUrl() }); } catch {}
      return;
    }
    handleCopyMessage(msg, true);
  };

  const handleCopyMessage = async (msg: string, suppressMessage = false) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(makeMessageText(msg));
      if (!suppressMessage) setCopySuccess("Message copied to clipboard!");
      window.setTimeout(() => setCopySuccess(null), 2400);
    }
  };
  const renderMessageCard = (msg: string, actualIndex: number) => {
    const isFeatured = actualIndex % 5 === 0;
    const isAlternateBg = actualIndex % 5 === 4;

    if (isFeatured) {
      return (
        <div key={actualIndex} className="group relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-white border border-[#EDE8E2] shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 w-full">
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#D4AF37] via-[#E8C84A] to-[#D4AF37]" />
          <div className="relative px-6 sm:px-10 lg:px-14 py-7 sm:py-9 lg:py-11">
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <span className="text-[10px] sm:text-xs font-medium text-[#D4AF37] tracking-[2px] uppercase bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#D4AF37]/20">Featured</span>
            </div>
            <p className="text-xl sm:text-[28px] lg:text-[34px] leading-[1.7] sm:leading-[1.8] font-serif font-light text-[#1B1B1B] text-center break-words max-w-full mx-auto">
              &ldquo;{msg}&rdquo;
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
              onClick={() => handleNativeShare(msg)}
              className="inline-flex items-center gap-2 rounded-full bg-[#1B1B1B] hover:bg-[#333] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-all duration-300"
            >
              <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Share
            </button>
            <button
              type="button"
              onClick={() => handleCopyMessage(msg)}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EDE8E2] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
            >
              Copy Message
            </button>
          </div>
        </div>
      );
    }

    return (
      <div key={actualIndex} className={`group relative overflow-hidden rounded-[20px] sm:rounded-[24px] border transition-all duration-500 hover:-translate-y-0.5 w-full ${
        isAlternateBg ? "bg-[#fff7f8] border-[#EDE0E2]" : "bg-white border-[#EDE8E2]"
      } hover:shadow-lg`}>
        <div className="relative px-5 sm:px-8 lg:px-10 py-5 sm:py-7 lg:py-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <Quote className="text-[#D4AF37]/40 shrink-0 w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1} />
            <p className="text-base sm:text-xl lg:text-2xl leading-[1.7] sm:leading-[1.8] font-serif font-light text-[#1B1B1B] text-center break-words max-w-full min-w-0 mx-auto flex-grow">
              &ldquo;{msg}&rdquo;
            </p>
            <Quote className="text-[#D4AF37]/40 shrink-0 w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1} />
          </div>
          <div className="flex justify-center mt-5 gap-2">
            <button
              type="button"
              onClick={() => handleNativeShare(msg)}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EDE8E2] px-4 py-2 text-xs sm:text-sm font-medium text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
            >
              <Share2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              Share
            </button>
            <button
              type="button"
              onClick={() => handleCopyMessage(msg)}
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#EDE8E2] px-4 py-2 text-xs sm:text-sm font-medium text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    );
  };



  const moods = useMemo(() => [
    { label: "All", emoji: "💗" },
    { label: "Romantic", emoji: "❤️" },
    { label: "Sweet", emoji: "✨" },
    { label: "Deep", emoji: "🌹" },
    { label: "Cute", emoji: "🥰" },
    { label: "Passionate", emoji: "🔥" },
  ], []);
  const [activeMood, setActiveMood] = useState("All");

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FAF8F5]">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }} />
      {definedTermSetSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSetSchema) }} />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(searchActionSchema) }} />

      <section className="relative px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 lg:pt-10 pb-24 sm:pb-32">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

        <div className="max-w-6xl mx-auto relative">
          {/* ===== HERO SECTION ===== */}
          <div className="flex flex-col items-center text-center pb-10 sm:pb-14 lg:pb-16 relative z-20">
            <div className="flex justify-center mb-5 sm:mb-6">
              <div className="inline-flex items-center justify-center px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white border border-[#D4AF37]/30 text-[#6B7280] font-medium text-[10px] sm:text-[12px] tracking-[2px] uppercase shadow-sm">
                <Sparkles className="w-3 h-3 mr-1.5 text-[#D4AF37]" strokeWidth={1.5} />
                {tag}
              </div>
            </div>
            <h1 className="text-[32px] sm:text-[52px] lg:text-[64px] font-serif font-light tracking-[-0.04em] text-[#18181B] leading-[1.05] max-w-6xl mx-auto mb-4 sm:mb-5">
              {title}
            </h1>
            <div className="flex justify-center gap-2 mb-5 sm:mb-6">
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <div className="w-8 h-[1px] bg-[#D4AF37]/60 mt-[3px]" />
              <div className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            </div>
            <p className="text-center text-[#6B7280] text-[14px] sm:text-lg lg:text-xl max-w-6xl mx-auto leading-[1.8] font-light tracking-[0.01em] px-2">
              {description}
            </p>
            {copySuccess ? (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/90 border border-[#D4AF37]/30 px-4 py-3 text-sm font-medium text-[#1B1B1B] shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                {copySuccess}
              </div>
            ) : null}
          </div>

          {/* ===== MOOD FILTER ===== */}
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

          {/* ===== CATEGORIES GRID ===== */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-14 sm:mb-16">
            {messageCategories.map((cat, i) => (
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

          {/* ===== INTRO (first page only) ===== */}
          {isFirstPage && introText && introText.length > 0 && (
            <section className="max-w-6xl mx-auto mb-14 sm:mb-16">
              <div className="rounded-[24px] border border-[#EDE8E2] bg-white p-6 sm:p-8 shadow-sm">
                {introHeading && (
                  <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em] mb-4">
                    {introHeading}
                  </h2>
                )}
                <div className="space-y-4 text-[#6B7280] text-sm sm:text-base leading-7 sm:leading-8 font-light">
                  {introText.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ===== MESSAGE CARDS ===== */}
          <div className="grid gap-4 sm:gap-6 w-full relative z-10">
            {firstMessages.map((msg, index) =>
              renderMessageCard(msg, index)
            )}

            {aeoContent && isFirstPage && (
              <div className="max-w-6xl mx-auto mb-6 sm:mb-8">
                <div className="rounded-[20px] border border-[#EDE8E2] bg-white p-4 sm:p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" strokeWidth={1.5} />
                    <h2 className="text-[11px] font-medium text-[#1B1B1B] tracking-[0.1em] uppercase">AI Summary</h2>
                  </div>
                  <p className="text-[#6B7280] text-xs sm:text-sm leading-6 sm:leading-7 font-light">
                    {aeoContent.aiSummary}
                  </p>
                  <div className="mt-3 pt-3 border-t border-[#EDE8E2]">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-3.5 h-3.5 text-[#D4AF37]" strokeWidth={1.5} />
                      <h3 className="text-[10px] font-medium text-[#1B1B1B] tracking-[0.1em] uppercase">Key Takeaways</h3>
                    </div>
                    <ul className="space-y-1.5">
                      {aeoContent.keyTakeaways.slice(0, 4).map((takeaway, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[#6B7280] text-xs leading-5 font-light">
                          <Star className="w-3 h-3 text-[#D4AF37] mt-0.5 shrink-0" strokeWidth={1.5} />
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#EDE8E2]">
                    <div className="flex items-center gap-2 mb-2">
                      <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" strokeWidth={1.5} />
                      <h3 className="text-[10px] font-medium text-[#1B1B1B] tracking-[0.1em] uppercase">Voice Search Answer</h3>
                    </div>
                    <p className="text-[#6B7280] text-xs leading-6 font-light italic">
                      &ldquo;{aeoContent.voiceSearchAnswer}&rdquo;
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#EDE8E2]">
                    <div className="flex items-center gap-2 mb-2">
                      <ListChecks className="w-3.5 h-3.5 text-[#D4AF37]" strokeWidth={1.5} />
                      <h3 className="text-[10px] font-medium text-[#1B1B1B] tracking-[0.1em] uppercase">Quick Answer</h3>
                    </div>
                    <p className="text-[#6B7280] text-xs leading-6 font-light">
                      {aeoContent.quickAnswer}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {remainingMessages.map((msg, index) =>
              renderMessageCard(msg, index + firstMessages.length)
            )}
          </div>

          {/* ===== INTERNAL LINKING ===== */}
          <section className="max-w-6xl mx-auto mt-16 sm:mt-20">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em]">
                Related Categories
              </h2>
              <p className="mt-2 text-sm text-[#6B7280] font-light">Explore more message collections on LoveVerse</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {internalLinksList.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#EDE8E2] text-xs sm:text-sm text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
                >
                  <span className="text-[#D4AF37]">·</span>
                  {item.name}
                </Link>
              ))}
            </div>
          </section>

          {/* ===== PEOPLE ALSO SEARCH ===== */}
          <section className="max-w-6xl mx-auto mt-14 sm:mt-16">
            <div className="text-center mb-8">
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em]">
                People Also Search For
              </h2>
              <p className="mt-2 text-sm text-[#6B7280] font-light">Popular relationship content our readers love</p>
            </div>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {peopleAlsoSearchList.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#EDE8E2] text-xs sm:text-sm text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
                >
                  <Search className="w-3 h-3 text-[#D4AF37]" strokeWidth={1.5} />
                  {item.name}
                </Link>
              ))}
            </div>
          </section>

          {/* ===== GEO ENTITIES ===== */}
          {geoEntities && geoEntities.length > 0 && isFirstPage && (
            <section className="max-w-6xl mx-auto mt-14 sm:mt-16">
              <div className="text-center mb-6">
                <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em]">
                  Related Topics
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {geoEntities.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-[#EDE8E2] text-xs sm:text-sm text-[#6B7280]"
                  >
                    {item.entity}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* ===== SEO TEXT ===== */}
          <div className="max-w-6xl mx-auto relative z-10 mt-16 sm:mt-20 lg:mt-24">
            {isSecondOrLaterPage ? (
              <div className="rounded-[24px] border border-[#EDE8E2] bg-white p-6 sm:p-8 mb-10 shadow-sm">
                <p className="text-center text-[#D4AF37] text-xs font-medium uppercase tracking-[0.2em] mb-4">
                  More Messages, Deeper Feelings
                </p>
                <p className="text-center text-[#6B7280] text-sm sm:text-base leading-7 sm:leading-8 font-light">
                  Page {currentPage} continues your journey through more beautiful messages designed to reach the deepest corners of your heart. Each additional message brings fresh emotion, deeper reflection, and richer romantic expression for couples who want meaningful words that resonate.
                </p>
              </div>
            ) : null}

            <div className="space-y-8 mx-auto text-[#6B7280]">
              {allSeoSections.slice(0, 12).map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em] mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-sm sm:text-base leading-7 sm:leading-8 font-light">{section.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ===== FEATURED SNIPPET (AEO) ===== */}
          {aeoContent && isFirstPage && (
            <div className="max-w-6xl mx-auto mt-14 sm:mt-16">
              <div className="rounded-[24px] border border-[#EDE8E2] bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.5} />
                  <h2 className="text-sm font-medium text-[#1B1B1B] tracking-[0.1em] uppercase">Featured Snippet</h2>
                </div>
                <p className="text-[#6B7280] text-sm sm:text-base leading-7 sm:leading-8 font-light">
                  {aeoContent.featuredSnippet}
                </p>
              </div>
            </div>
          )}

          {/* ===== FAQ ===== */}
          <section id="faq" className="max-w-6xl mx-auto mt-14 sm:mt-16">
            <div className="rounded-[24px] border border-[#EDE8E2] bg-white p-6 sm:p-8 shadow-sm">
              <div className="text-center mb-8">
                <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] tracking-[-0.02em]">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="grid gap-3">
                {faqList.slice(0, 8).map((faq, index) => (
                  <div key={faq.question} className="overflow-hidden rounded-[16px] border border-[#EDE8E2] bg-[#FAF8F5] transition-shadow duration-300 hover:shadow-sm">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-4 sm:p-5 text-left"
                      aria-expanded={openFaqIndex === index}
                    >
                      <span className="text-sm sm:text-base font-medium text-[#1B1B1B] pr-6">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                          openFaqIndex === index ? "rotate-180" : ""
                        }`}
                        strokeWidth={2}
                      />
                    </button>
                    {openFaqIndex === index && (
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
                        <p className="text-[#6B7280] text-sm leading-7 font-light">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <br />
          {/* ===== PAGINATION ===== */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-16 flex-wrap">
            {currentPage > 1 && (
              <Link
                href={previousPageUrl}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-base font-medium bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
                rel="prev"
                aria-label={`Previous page: Page ${currentPage - 1}`}
              >
                ←
              </Link>
            )}
            <Link
              href={routeBase}
              className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300 ${
                currentPage === 1 ? "bg-[#1B1B1B] text-white shadow-md" : "bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B]"
              }`}
              aria-label="Page 1"
            >
              1
            </Link>
            {currentPage > 4 && <span className="px-2 text-[#6B7280] text-base">...</span>}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p !== 1 && p !== totalPages && p >= currentPage - 1 && p <= currentPage + 1)
              .map((pageNumber) => (
                <Link
                  key={pageNumber}
                  href={`${routeBase}/${pageNumber}`}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300 ${
                    currentPage === pageNumber ? "bg-[#1B1B1B] text-white shadow-md" : "bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B]"
                  }`}
                  aria-label={`Page ${pageNumber}`}
                >
                  {pageNumber}
                </Link>
              ))}
            {currentPage < totalPages - 3 && <span className="px-2 text-[#6B7280] text-base">...</span>}
            {totalPages > 1 && (
              <Link
                href={`${routeBase}/${totalPages}`}
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-all duration-300 ${
                  currentPage === totalPages ? "bg-[#1B1B1B] text-white shadow-md" : "bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B]"
                }`}
                aria-label={`Last page: Page ${totalPages}`}
              >
                {totalPages}
              </Link>
            )}
            {currentPage < totalPages && (
              <Link
                href={`${routeBase}/${currentPage + 1}`}
                className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-base font-medium bg-white border border-[#EDE8E2] text-[#6B7280] hover:border-[#D4AF37]/30 hover:text-[#1B1B1B] transition-all duration-300"
                rel="next"
                aria-label={`Next page: Page ${currentPage + 1}`}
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
