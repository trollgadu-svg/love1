/**
 * LoveVerse — Relationship Advice Hub
 * Premium production homepage with 17 luxury sections.
 * Uses Phase 1 data layer and Phase 2 reusable components.
 *
 * Sections:
 *  1. Luxury Hero (search, stats, CTA, animated shapes)
 *  2. Quick Answer Card (GEO "What is relationship advice?")
 *  3. Why Trust LoveVerse
 *  4. Explore Categories (15 luxury cards)
 *  5. Featured Guide
 *  6. Popular Articles (ranked)
 *  7. Newest Guides
 *  8. Browse by Situation (pill buttons)
 *  9. Relationship Health Checklist
 * 10. Featured Quote
 * 11. LoveVerse AI Advisor
 * 12. Relationship Tools
 * 13. Trending Topics
 * 14. FAQ (12-item accordion + FAQ schema)
 * 15. Related Hubs
 * 16. Luxury Newsletter
 * 17. Final CTA
 */

import type { Metadata } from "next";
import Link from "next/link";
import {
  AdviceLayout
} from "@/modules/relationship/layouts";
import {
  FeaturedArticle,
  CategoryCard,
  PopularArticles,
  LatestArticles,
  FAQAccordion,
  RelationshipCTA,
  Breadcrumb,
  NewsletterCard,
  AIAdvisorCard,
  QuoteBlock,
  SearchBar,
} from "@/modules/relationship/components";
import {
  getFeaturedArticle,
  getPopularArticles,
  getLatestArticles,
  getAllCategories,
  getAllArticles,
} from "@/modules/relationship/data";
import {
  buildHubMetadata,
  buildWebsiteSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildSearchActionSchema,
  buildCollectionSchema,
  jsonLdString,
} from "@/modules/relationship/data/seo";
import { hubFaqs } from "@/modules/relationship/data/faqs";
import { HUB_URL, SITE_URL, SITE_NAME, RELATED_LOVEVERSE_LINKS } from "@/modules/relationship/constants";

export const metadata: Metadata = buildHubMetadata();

/* ------------------------------------------------------------------ */
/* Static data for sections drawn from the existing data layer         */
/* ------------------------------------------------------------------ */

const TRUST_PILLARS = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
      </svg>
    ),
    title: "Research-Informed",
    description: "Guides draw on widely published relationship frameworks — including attachment theory and Gottman research — with sources cited where claims are made.",
    color: "from-rose-500/20 to-rose-400/5",
    border: "border-rose-500/20",
    iconColor: "text-rose-400",
  
    openGraph: {
      title: "Research-Informed",
      description: "Guides draw on widely published relationship frameworks — including attachment theory and Gottman research — with sources cited where claims are made.",
      url: "https://www.myloveverse.com/relationship-advice",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Research-Informed",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Research-Informed",
      description: "Guides draw on widely published relationship frameworks — including attachment theory and Gottman research — with sources cited where claims are made.",
      images: ["/og/loveverse-og.jpg"],
    },
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Editorial Review",
    description: "Every guide is written and reviewed by the LoveVerse Editorial Team and updated regularly so the advice stays practical, current, and clearly labeled as informational.",
    color: "from-purple-500/20 to-purple-400/5",
    border: "border-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Easy to Understand",
    description: "Complex concepts explained in plain, compassionate language — with real examples you can apply today.",
    color: "from-sky-500/20 to-sky-400/5",
    border: "border-sky-500/20",
    iconColor: "text-sky-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Updated Regularly",
    description: "Guides reviewed and refreshed at least quarterly to reflect the latest relationship science and research.",
    color: "from-amber-500/20 to-amber-400/5",
    border: "border-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Privacy First",
    description: "Read freely with no paywall, no tracking, and no data collection. Your relationship journey stays private.",
    color: "from-emerald-500/20 to-emerald-400/5",
    border: "border-emerald-500/20",
    iconColor: "text-emerald-400",
  },
];

const SITUATIONS = [
  { label: "I think they like me", href: "/relationship-advice/dating-tips" },
  { label: "We argue too much", href: "/relationship-advice/conflict-resolution" },
  { label: "Trust issues", href: "/relationship-advice/trust" },
  { label: "Long distance", href: "/relationship-advice/long-distance" },
  { label: "Going through a breakup", href: "/relationship-advice/breakups" },
  { label: "Dating advice", href: "/relationship-advice/dating-tips" },
  { label: "Jealousy", href: "/relationship-advice/red-flags" },
  { label: "Communication", href: "/relationship-advice/communication" },
  { label: "Marriage help", href: "/relationship-advice/marriage" },
  { label: "First relationship", href: "/relationship-advice/first-relationships" },
  { label: "Moving on", href: "/relationship-advice/breakups" },
  { label: "Relationship anxiety", href: "/relationship-advice/attachment-styles" },
];

const HEALTH_CHECKLIST = [
  { label: "Trust", description: "You feel safe and can rely on your partner" },
  { label: "Communication", description: "You express needs without fear of retaliation" },
  { label: "Boundaries", description: "Your limits are respected, not negotiated" },
  { label: "Respect", description: "You are treated as an equal, not a subordinate" },
  { label: "Support", description: "Your goals and growth are encouraged" },
  { label: "Growth", description: "The relationship helps you become a better version of yourself" },
];

const TRENDING_TOPICS = [
  { label: "Red Flags", href: "/relationship-advice/red-flags" },
  { label: "Green Flags", href: "/relationship-advice/green-flags" },
  { label: "Communication Skills", href: "/relationship-advice/communication" },
  { label: "Trust Building", href: "/relationship-advice/trust" },
  { label: "Emotional Intimacy", href: "/relationship-advice/emotional-intimacy" },
  { label: "Attachment Styles", href: "/relationship-advice/attachment-styles" },
  { label: "Boundaries", href: "/relationship-advice/boundaries" },
  { label: "Conflict Resolution", href: "/relationship-advice/conflict-resolution" },
  { label: "Self Love", href: "/relationship-advice/self-love" },
  { label: "Marriage Advice", href: "/relationship-advice/marriage" },
  { label: "Dating Tips", href: "/relationship-advice/dating-tips" },
  { label: "Long Distance", href: "/relationship-advice/long-distance" },
  { label: "Breakups", href: "/relationship-advice/breakups" },
  { label: "Family Relationships", href: "/relationship-advice/family-relationships" },
  { label: "First Relationships", href: "/relationship-advice/first-relationships" },
];

const RELATIONSHIP_TOOLS = [
  {
    title: "Love Calculator",
    description: "Discover your love compatibility percentage",
    href: "/love-tools/love-percentage-calculator",
    gradient: "from-rose-500/20 to-pink-500/10",
    border: "border-rose-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: "Compatibility Quiz",
    description: "Find out how compatible you really are",
    href: "/love-tools/relationship-compatibility-test",
    gradient: "from-purple-500/20 to-fuchsia-500/10",
    border: "border-purple-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    title: "Love Language Quiz",
    description: "Discover your primary love language",
    href: "/love-tools",
    gradient: "from-sky-500/20 to-blue-500/10",
    border: "border-sky-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
      </svg>
    ),
  },
  {
    title: "Attachment Style Quiz",
    description: "Understand how you connect in relationships",
    href: "/attachment-style-test",
    gradient: "from-amber-500/20 to-yellow-500/10",
    border: "border-amber-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
  },
  {
    title: "Relationship Quiz",
    description: "Assess the overall health of your relationship",
    href: "/love-tools/relationship-readiness-test",
    gradient: "from-emerald-500/20 to-teal-500/10",
    border: "border-emerald-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: "Relationship Messages",
    description: "Heartfelt messages for every occasion",
    href: "/messages",
    gradient: "from-rose-500/20 to-purple-500/10",
    border: "border-rose-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    ),
  },
  {
    title: "Relationship Quotes",
    description: "Beautiful quotes about love and connection",
    href: "/quotes",
    gradient: "from-amber-500/20 to-rose-500/10",
    border: "border-amber-500/20",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688-.06-1.386-.09-2.09-.09H7.5a4.5 4.5 0 1 1 0-9h.75c.704 0 1.402-.03 2.09-.09m0 9.18c.253.962.584 1.892.985 2.783.247.55.06 1.21-.463 1.511l-.657.38a.485.485 0 0 1-.483-.024 18.142 18.142 0 0 1-2.873-2.385m3.746-2.265a24.57 24.57 0 0 1-2.225-.412m0 0a24.45 24.45 0 0 1-2.31-.677m11.444-1.077c.688.06 1.386.09 2.09.09h.75a4.5 4.5 0 1 0 0-9h-.75c-.704 0-1.402.03-2.09.09m0 9.18c-.253.962-.584 1.892-.985 2.783-.247.55-.06 1.21.463 1.511l.657.38a.485.485 0 0 0 .483-.024 18.142 18.142 0 0 0 2.873-2.385m-3.746 2.265a24.57 24.57 0 0 0 2.225-.412m0 0a24.45 24.45 0 0 0 2.31-.677" />
      </svg>
    ),
  },
];

const RELATED_HUBS = [
  { label: "Love Messages", href: "/messages", description: "Messages for every relationship moment", gradient: "from-pink-500/10 to-rose-500/5" },
  { label: "Love Quotes", href: "/quotes", description: "Quotes to express your feelings", gradient: "from-purple-500/10 to-fuchsia-500/5" },
  { label: "Love Wishes", href: "/messages", description: "Wishes for every occasion", gradient: "from-amber-500/10 to-rose-500/5" },
  { label: "Love Calculator", href: "/love-tools/love-percentage-calculator", description: "Calculate your love compatibility", gradient: "from-sky-500/10 to-blue-500/5" },
  { label: "Compatibility Tests", href: "/love-tools/categories/compatibility-tests", description: "Test your relationship fit", gradient: "from-emerald-500/10 to-teal-500/5" },
  { label: "Relationship Quizzes", href: "/love-tools/categories/quizzes", description: "Fun and insightful quizzes", gradient: "from-rose-500/10 to-purple-500/5" },
];

/* ------------------------------------------------------------------ */
/* Page Component                                                      */
/* ------------------------------------------------------------------ */

export default function RelationshipAdviceHomePage() {
  const featured = getFeaturedArticle();
  const popular = getPopularArticles(6);
  const latest = getLatestArticles(4);
  const categories = getAllCategories();
  const allArticles = getAllArticles();

  const totalArticles = allArticles.length;
  const totalCategories = categories.length;
  const totalReadingTime = allArticles.reduce((sum, a) => sum + a.readingTime, 0);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Relationship Advice", href: "/relationship-advice" },
  ];

  return (
    <AdviceLayout>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            buildWebsiteSchema(),
            buildBreadcrumbSchema(breadcrumbItems),
            buildFaqSchema(hubFaqs),
            buildSearchActionSchema(),
            buildCollectionSchema(),
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
              description: "LoveVerse is an online publication offering relationship advice, tools, and resources for couples.",
              sameAs: [
                "https://twitter.com/myloveverse",
                "https://instagram.com/myloveverseofficial",
                "https://www.myloveverse.com",
              ],
            }
          ),
        }}
      />

      <Breadcrumb items={breadcrumbItems} />

      {/* ================================================================ */}
      {/* SECTION 1 — Luxury Hero                                          */}
      {/* ================================================================ */}
      <section
        aria-label="Relationship Advice Hero"
        className="relative mb-16 sm:mb-20 overflow-hidden rounded-2xl sm:rounded-3xl"
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a1a] via-[#12081a] to-[#0a0a0f]" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-[-10%] left-[-5%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-rose-500/20 to-pink-500/5 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-purple-500/15 to-fuchsia-500/5 blur-[100px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
          <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-gradient-to-br from-amber-500/10 to-rose-500/5 blur-[80px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
        </div>

        {/* Animated CSS shapes */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="shape-1 absolute top-[15%] right-[10%] w-16 h-16 border border-rose-500/20 rounded-full animate-float-slow" />
          <div className="shape-2 absolute top-[30%] left-[8%] w-10 h-10 border border-purple-500/20 rounded-lg rotate-45 animate-float-slower" />
          <div className="shape-3 absolute bottom-[20%] right-[20%] w-12 h-12 border border-amber-500/20 rounded-full animate-float-slow" style={{ animationDelay: '3s' }} />
          <div className="shape-4 absolute top-[60%] left-[15%] w-8 h-8 border border-sky-500/20 rounded-lg rotate-12 animate-float-slower" style={{ animationDelay: '5s' }} />
        </div>

        <style>{`
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-10px) rotate(5deg); }
            66% { transform: translateY(5px) rotate(-3deg); }
          }
          @keyframes float-slower {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(8deg); }
          }
          .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
          .animate-float-slower { animation: float-slower 8s ease-in-out infinite; }
        `}</style>

        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
          {/* LoveVerse brand mark */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-400 to-purple-400 flex items-center justify-center shadow-lg shadow-rose-500/20">
              <span className="text-white font-bold text-sm">LV</span>
            </div>
            <span className="text-sm font-medium text-white/60 tracking-widest uppercase">LoveVerse</span>
          </div>

          {/* Premium headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 max-w-4xl">
            Relationship Advice That Helps{' '}
            <span className="bg-gradient-to-r from-rose-400 via-pink-300 to-purple-400 bg-clip-text text-transparent">
              Real People
            </span>{' '}
            Build Healthier Relationships
          </h1>

          {/* Luxury subtitle */}
          <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl mb-8">
            Research-informed guides on communication, trust, dating, breakups, marriage and more —
            written and reviewed by our editorial team. Free, private, and always up to date.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4 mb-10">
            <Link
              href="/relationship-advice/green-flags"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold hover:from-rose-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40"
            >
              Browse Guides
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/relationship-advice/communication"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
            >
              Start Reading
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
              </svg>
            </Link>
          </div>

          {/* Search bar */}
          <div className="max-w-lg mb-8">
            <SearchBar placeholder="Search relationship advice..." />
          </div>

          {/* Quick statistics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            <div className="rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm px-4 py-3">
              <p className="text-2xl sm:text-3xl font-bold text-white">{totalArticles}</p>
              <p className="text-xs sm:text-sm text-white/40 mt-1">Editorial Guides</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm px-4 py-3">
              <p className="text-2xl sm:text-3xl font-bold text-white">{totalCategories}</p>
              <p className="text-xs sm:text-sm text-white/40 mt-1">Categories</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm px-4 py-3">
              <p className="text-2xl sm:text-3xl font-bold text-white">1</p>
              <p className="text-xs sm:text-sm text-white/40 mt-1">Editorial Team</p>
            </div>
            <div className="rounded-xl border border-white/5 bg-white/[0.03] backdrop-blur-sm px-4 py-3">
              <p className="text-2xl sm:text-3xl font-bold text-white">{Math.round(totalReadingTime / totalArticles)}</p>
              <p className="text-xs sm:text-sm text-white/40 mt-1">Min Avg. Reading</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 2 — Quick Answer Card (GEO)                              */}
      {/* ================================================================ */}
      <section aria-label="What is relationship advice" className="mb-16 sm:mb-20">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 sm:p-10 lg:p-12 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center">
              <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">What Is Relationship Advice?</h2>
          </div>

          <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-3xl mb-6">
            <span className="text-white font-medium">Relationship advice</span> is expert or experience-based guidance
            that helps people improve communication, trust, emotional connection, and long-term relationship success.
            At LoveVerse, we provide research-informed, editorially reviewed advice on every major relationship topic —
            from red flags and green flags to communication, trust, dating, breakups, marriage, and more.
          </p>

          <details className="group">
            <summary className="cursor-pointer text-sm text-rose-400 hover:text-rose-300 font-medium transition-colors list-none flex items-center gap-2">
              <svg className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 4.5 6.75 6.75L9 18" />
              </svg>
              Read more about relationship advice
            </summary>
            <div className="mt-4 space-y-3 text-white/60 leading-relaxed">
              <p>
                <strong className="text-white/80">Who is it for?</strong> Relationship advice is for anyone who wants to build
                healthier, more fulfilling relationships — singles, new couples, long-term partners, and those healing after
                a breakup. It is equally valuable for individuals seeking self-growth and couples looking to strengthen their bond.
              </p>
              <p>
                <strong className="text-white/80">How can LoveVerse help?</strong> LoveVerse offers
                editorially reviewed guides across the major relationship categories, free relationship quizzes, compatibility
                tools, and an AI-powered advisor. Every resource is designed to give you actionable, compassionate guidance you can trust.
              </p>
              <p>
                <strong className="text-white/80">What topics are covered?</strong> Our hub covers red flags, green flags,
                communication, trust, dating tips, breakups, long-distance relationships, marriage, emotional intimacy,
                self love, conflict resolution, attachment styles, boundaries, family relationships, and first relationships.
              </p>
              <p>
                <strong className="text-white/80">Why trust LoveVerse?</strong> Our guides are researched using
                reliable published sources, reviewed by the LoveVerse Editorial Team, and clearly labeled as
                informational rather than professional counseling. Where they draw on established frameworks
                such as Gottman relationship research and attachment theory, we attribute them honestly.
              </p>
            </div>
          </details>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 3 — Why Trust LoveVerse                                   */}
      {/* ================================================================ */}
      <section aria-label="Why Trust LoveVerse" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Why Trust LoveVerse</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className={`rounded-xl border ${pillar.border} bg-gradient-to-br ${pillar.color} p-6 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]`}
            >
              <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4 ${pillar.iconColor}`}>
                {pillar.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{pillar.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 4 — Explore Categories (15 luxury cards)                  */}
      {/* ================================================================ */}
      <section aria-label="Relationship advice categories" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Explore Categories</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.slug}
              id={category.slug}
              name={category.name}
              slug={category.slug}
              description={category.tagline || category.description}
              articleCount={category.articleCount}
            />
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 5 — Featured Guide                                       */}
      {/* ================================================================ */}
      {featured && (
        <section aria-label="Featured guide" className="mb-16 sm:mb-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Guide</h2>
          </div>
          <div className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-white/[0.01] overflow-hidden transition-all duration-500 hover:border-rose-500/30 hover:shadow-xl hover:shadow-rose-500/5">
            <Link href={`/relationship-advice/${featured.category.slug}/${featured.slug}`} className="block">
              <div className="aspect-[21/9] sm:aspect-[2.35/1] w-full overflow-hidden bg-slate-900">
                {featured.featuredImage && (
                  <img
                    src={featured.featuredImage}
                    alt={featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f/40] to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 text-xs sm:text-sm font-medium backdrop-blur-sm">
                    {featured.category.name}
                  </span>
                  <span className="text-xs sm:text-sm text-white/40">{featured.readingTime} min read</span>
                  {featured.factChecked && (
                    <span className="text-xs text-emerald-400/60 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                      </svg>
                      Fact-checked
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-rose-400 transition-colors">
                  {featured.title}
                </h3>
                <p className="text-sm sm:text-base text-white/50 line-clamp-2 max-w-2xl">{featured.excerpt}</p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 flex items-center justify-center text-white text-xs font-bold">
                    {featured.author.name.charAt(0)}
                  </div>
                  <span className="text-sm text-white/40">{featured.author.name}</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ================================================================ */}
      {/* SECTION 6 — Popular Articles (ranked)                             */}
      {/* ================================================================ */}
      <section aria-label="Popular articles" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Popular Articles</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popular.map((article, index) => (
            <Link
              key={article.id}
              href={`/relationship-advice/${article.category.slug}/${article.slug}`}
              className="group relative rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:border-white/10 hover:bg-white/[0.04] transition-all duration-300"
            >
              {/* Ranking badge */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gradient-to-br from-rose-500/20 to-purple-500/20 border border-white/5 flex items-center justify-center">
                <span className="text-xs font-bold text-rose-400">{index + 1}</span>
              </div>

              <h3 className="text-base font-semibold text-white mb-2 group-hover:text-rose-400 transition-colors pr-10">
                {article.title}
              </h3>
              <p className="text-sm text-white/40 line-clamp-2 mb-3">
                {article.excerpt || article.subtitle}
              </p>
              <div className="flex items-center gap-3 text-xs text-white/30">
                <span>{article.readingTime} min read</span>
                <span>•</span>
                <span className="text-rose-400/60">{article.category.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 7 — Newest Guides                                        */}
      {/* ================================================================ */}
      <section aria-label="Latest articles" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Newest Guides</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {latest.map((article) => (
            <Link
              key={article.id}
              href={`/relationship-advice/${article.category.slug}/${article.slug}`}
              className="group rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:border-rose-500/20 hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-white mb-1 group-hover:text-rose-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-white/40 line-clamp-2 mb-2">{article.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-white/30">
                    <span>{article.readingTime} min read</span>
                    <span>•</span>
                    <span>{article.category.name}</span>
                  </div>
                </div>
                {article.updatedAt && (
                  <span className="text-xs text-white/20 whitespace-nowrap mt-1">
                    {new Date(article.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 8 — Browse by Situation (pill buttons)                    */}
      {/* ================================================================ */}
      <section aria-label="Browse by situation" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Browse by Situation</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {SITUATIONS.map((situation) => (
            <Link
              key={situation.label}
              href={situation.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-white/60 hover:text-white hover:bg-white/[0.08] hover:border-rose-500/30 transition-all duration-300 backdrop-blur-sm"
            >
              {situation.label}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m9 4.5 6.75 6.75L9 18" />
              </svg>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 9 — Relationship Health Checklist                         */}
      {/* ================================================================ */}
      <section aria-label="Relationship health checklist" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Relationship Health Checklist</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HEALTH_CHECKLIST.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/5 bg-white/[0.02] p-5 flex items-start gap-4 hover:border-emerald-500/20 transition-all duration-300"
            >
              <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">{item.label}</h3>
                <p className="text-sm text-white/40">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 10 — Featured Quote                                      */}
      {/* ================================================================ */}
      <section aria-label="Featured quote" className="mb-16 sm:mb-20">
        <div className="relative rounded-2xl border border-white/5 bg-gradient-to-br from-white/[0.03] to-white/[0.01] p-10 sm:p-14 lg:p-16 text-center overflow-hidden backdrop-blur-sm">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-rose-500/10 blur-[100px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[100px]" />
          </div>
          <div className="relative z-10">
            <svg className="w-12 h-12 mx-auto mb-6 text-rose-500/20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <blockquote>
              <p className="text-2xl sm:text-3xl lg:text-4xl text-white font-light leading-relaxed mb-6 max-w-3xl mx-auto">
                "The quality of your relationships determines the quality of your life. Healthy love doesn't
                happen by accident — it is built, nurtured, and protected with intention."
              </p>
            </blockquote>
            <div className="flex items-center justify-center gap-2 text-sm text-white/30">
              <span className="w-8 h-px bg-white/10" />
              <span>LoveVerse Relationship Editorial Team</span>
              <span className="w-8 h-px bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 11 — LoveVerse AI Advisor                                 */}
      {/* ================================================================ */}
      <section aria-label="AI Relationship Advisor" className="mb-16 sm:mb-20">
        <div className="relative rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-fuchsia-500/5 to-blue-500/10 p-8 sm:p-10 lg:p-12 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[80px]" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[80px]" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-blue-500/30 flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                  </svg>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">LoveVerse AI Advisor</h2>
              </div>
              <p className="text-lg text-white/60 mb-6 max-w-lg">
                Ask your relationship question and get personalized, compassionate guidance powered by our
                relationship-trained AI — available 24/7, completely private.
              </p>
              <Link
                href="/relationship-advisor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:from-purple-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-purple-500/25"
              >
                Ask AI Advisor
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
            <div className="flex-shrink-0 w-full lg:w-64 h-48 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-white/5 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-12 h-12 mx-auto mb-2 text-purple-400/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
                </svg>
                <p className="text-sm text-white/30">AI-powered guidance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 12 — Relationship Tools                                  */}
      {/* ================================================================ */}
      <section aria-label="Relationship tools" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Relationship Tools</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RELATIONSHIP_TOOLS.map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className={`group rounded-xl border ${tool.border} bg-gradient-to-br ${tool.gradient} p-5 hover:scale-[1.02] transition-all duration-300`}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 text-white/40 group-hover:text-white/70 transition-colors">
                  {tool.icon}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1 group-hover:text-rose-400 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-white/40">{tool.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 13 — Trending Topics (SEO internal links)                  */}
      {/* ================================================================ */}
      <section aria-label="Trending relationship topics" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Trending Topics</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {TRENDING_TOPICS.map((topic) => (
            <Link
              key={topic.label}
              href={topic.href}
              className="px-4 py-2 rounded-full border border-white/5 bg-white/[0.02] text-sm text-white/40 hover:text-white hover:bg-white/[0.06] hover:border-rose-500/20 transition-all duration-300"
            >
              {topic.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 14 — Frequently Asked Questions (12-item accordion)       */}
      {/* ================================================================ */}
      <section aria-label="Frequently asked questions about relationship advice" className="mb-16 sm:mb-20">
        <FAQAccordion
          title="Frequently Asked Questions"
          items={hubFaqs}
        />
      </section>

      {/* ================================================================ */}
      {/* SECTION 15 — Related Hubs                                        */}
      {/* ================================================================ */}
      <section aria-label="Related hubs" className="mb-16 sm:mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Explore More from LoveVerse</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RELATED_HUBS.map((hub) => (
            <Link
              key={hub.label}
              href={hub.href}
              className={`group rounded-xl border border-white/5 bg-gradient-to-br ${hub.gradient} p-5 hover:border-white/10 transition-all duration-300`}
            >
              <h3 className="text-base font-semibold text-white mb-1 group-hover:text-rose-400 transition-colors">
                {hub.label}
              </h3>
              <p className="text-sm text-white/40">{hub.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 16 — Luxury Newsletter                                   */}
      {/* ================================================================ */}
      <section aria-label="Newsletter signup" className="mb-16 sm:mb-20">
        <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 sm:p-10 lg:p-12 overflow-hidden backdrop-blur-sm">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-rose-500/20 blur-[80px]" />
          </div>
          <div className="relative z-10 max-w-lg mx-auto text-center">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
              Get Weekly Relationship Insights
            </h2>
            <p className="text-white/50 mb-6">
              Practical advice delivered to your inbox every week. Free, no spam, unsubscribe anytime.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="#">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-white/30 focus:outline-none focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/10 transition-all backdrop-blur-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold hover:from-rose-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-rose-500/20"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* SECTION 17 — Final CTA                                           */}
      {/* ================================================================ */}
      <section aria-label="Continue exploring" className="mb-8">
        <div className="relative rounded-2xl bg-gradient-to-br from-rose-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 p-10 sm:p-14 text-center overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-[-20%] left-[50%] translate-x-[-50%] w-[60%] h-[60%] rounded-full bg-gradient-to-r from-rose-500/20 to-purple-500/20 blur-[120px]" />
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Your Healthier Relationship Starts Here
            </h2>
            <p className="text-lg text-white/50 mb-8 max-w-xl mx-auto">
              Readers trust LoveVerse for practical, compassionate relationship guidance.
              Start your journey today — free, private, and always here when you need it.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/relationship-advice/green-flags"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold hover:from-rose-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-rose-500/25"
              >
                Browse All Guides
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/relationship-advice/communication"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Start Reading
              </Link>
              <Link
                href="/relationship-advisor"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-purple-500/20 bg-purple-500/5 text-purple-400 font-semibold hover:bg-purple-500/10 transition-all duration-300"
              >
                Ask AI Advisor
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </AdviceLayout>
  );
}