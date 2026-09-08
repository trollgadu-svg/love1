import Link from "next/link";
import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import {
  ArrowRight,
  Heart,
  Sparkles,
  Star,
  Clock,
  TrendingUp,
  BarChart3,
  HeartHandshake,
  Flame,
  MessageCircle,
  Gem,
  BookOpen,
  Plus,
  ShieldCheck,
  MoonStar,
  Gamepad2,
  Brain,
  Quote,
  Zap,
  Users,
  Globe,
  Crown,
} from "lucide-react";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Love Games for Couples (2026) - Free Online Romantic Games & Quizzes | LoveVerse",
  description:
    "Play the best free online love games for couples. Try Love Calculator, Couple Quiz, Would You Rather Couples, Soulmate Calculator, Love Percentage Calculator and First Kiss Calculator. Discover compatibility, strengthen your bond and have fun together.",
  keywords: [
    "love games for couples",
    "couple games online",
    "free love games",
    "love calculator",
    "couple quiz",
    "would you rather couples",
    "relationship games",
    "romantic games for couples",
    "online love games",
    "love percentage calculator",
    "soulmate calculator",
    "first kiss calculator",
    "couples activities",
    "fun couple games",
    "couple bonding activities",
    "love games online",
    "couple relationship games",
    "fun games for couples",
    "romantic couple games",
    "love test for couples",
    "interactive couple games",
    "free online games for couples",
  ],
  
    openGraph: {
      title: "Love Games for Couples (2026) - Free Online Romantic Games & Quizzes | LoveVerse",
      description: "Play the best free online love games for couples. Try Love Calculator, Couple Quiz, Would You Rather Couples, Soulmate Calculator, Love Percentage Calculator and First Kiss Calculator. Discover compatibility, strengthen your bond and have fun together.",
      url: "/og/love-games.jpg",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/love-games.jpg",
          width: 1200,
          height: 630,
          alt: "Love Games for Couples (2026) - Free Online Romantic Games & Quizzes | LoveVerse",
        },
      ],
    },
  alternates: {
    canonical: "https://www.myloveverse.com/love-games",
  },

    twitter: {
      card: "summary_large_image",
      title: "Love Games for Couples (2026) - Free Online Romantic Games & Quizzes | LoveVerse",
      description: "Play the best free online love games for couples. Try Love Calculator, Couple Quiz, Would You Rather Couples, Soulmate Calculator, Love Percentage Calculator and First Kiss Calculator. Discover compatibility, strengthen your bond and have fun together.",
      images: ["/og/love-games.jpg"],
    },
};

const stats = [
  { icon: Heart, value: "2M+", label: "Games Played" },
  { icon: Users, value: "800K+", label: "Couples" },
  { icon: Globe, value: "150+", label: "Countries" },
  { icon: Star, value: "4.9", label: "Average Rating" },
];

const categories = [
  { label: "All", active: true },
  { label: "Compatibility", active: false },
  { label: "Quiz", active: false },
  { label: "Fun", active: false },
  { label: "Calculator", active: false },
];

const games = [
  {
    title: "Love Calculator",
    description:
      "Calculate romantic compatibility, generate shareable love results and discover your soulmate energy.",
    href: "/love-games/love-calculator",
    image: "/game/loveGame.svg",
    tag: "Viral Game",
    gradient: "from-pink-500 to-rose-500",
    playTime: "2 min",
    popularity: "Trending",
    category: "Compatibility",
    questions: "Instant",
  },
  {
    title: "Couple Quiz",
    description:
      "Discover how well you truly know your partner with emotional relationship questions.",
    href: "/love-games/couple-quiz",
    image: "/game/coupleGame.svg",
    tag: "Couple Favorite",
    gradient: "from-violet-500 to-fuchsia-500",
    playTime: "5 min",
    popularity: "Popular",
    category: "Quiz",
    questions: "15 Questions",
  },
  {
    title: "Would You Rather? Couples",
    description:
      "A fun and revealing game that sparks conversation, laughter, and deeper connection between partners.",
    href: "/would-you-rather-couples",
    image: "/game/thisOrThat.svg",
    tag: "Fun Game",
    gradient: "from-orange-400 to-pink-500",
    playTime: "15 min",
    popularity: "Popular",
    category: "Fun",
    questions: "100+ Questions",
  },
  {
    title: "Love Percentage Calculator",
    description:
      "Calculate your love percentage and discover the romantic potential between you and your partner.",
    href: "/love-tools/love-percentage-calculator",
    image: "/game/compatibilityGame.svg",
    tag: "Fun",
    gradient: "from-rose-400 to-pink-500",
    playTime: "1 min",
    popularity: "Popular",
    category: "Calculator",
    questions: "Instant",
  },
  {
    title: "Soulmate Calculator",
    description:
      "Discover if you've found your true soulmate with our romantic compatibility and connection analysis tool.",
    href: "/love-tools/soulmate-calculator",
    image: "/game/soulmateQuiz.svg",
    tag: "Romantic",
    gradient: "from-purple-500 to-pink-500",
    playTime: "3 min",
    popularity: "Popular",
    category: "Compatibility",
    questions: "15 Questions",
  },
  {
    title: "First Kiss Calculator",
    description:
      "Calculate how many days have passed since your first kiss and celebrate your romantic milestones.",
    href: "/love-tools/first-kiss-calculator",
    image: "/game/loveLanguage.svg",
    tag: "New",
    gradient: "from-rose-500 to-purple-500",
    playTime: "1 min",
    popularity: "New",
    category: "Calculator",
    questions: "Instant",
  },
];

const internalLinks = [
  {
    title: "Explore Love Tools",
    description: "Compatibility tests, quizzes and calculators",
    href: "/love-tools",
    icon: HeartHandshake,
  },
  {
    title: "Explore Love Quotes",
    description: "Heartfelt quotes to share with your special someone",
    href: "/quotes",
    icon: MessageCircle,
  },
  {
    title: "Explore Proposal Ideas",
    description: "Creative ways to pop the question",
    href: "/proposal-ideas",
    icon: Gem,
  },
  {
    title: "Explore Love Stories",
    description: "Real love stories from couples around the world",
    href: "/love-stories",
    icon: BookOpen,
  },
];

const gameInternalLinks = [
  {
    title: "Love Calculator",
    description: "Calculate your romantic compatibility score",
    href: "/love-games/love-calculator",
  },
  {
    title: "Couple Quiz",
    description: "Test how well you know your partner",
    href: "/love-games/couple-quiz",
  },
  {
    title: "Would You Rather",
    description: "Fun conversation game for two",
    href: "/would-you-rather-couples",
  },
  {
    title: "Love Percentage",
    description: "Calculate your love percentage",
    href: "/love-tools/love-percentage-calculator",
  },
];

const faqData = [
  {
    question: "What are the best love games for couples?",
    answer:
      "The best love games for couples include Love Calculator for compatibility scoring, Couple Quiz for testing how well you know each other, Would You Rather Couples for fun conversations, Love Percentage Calculator for romantic scores, Soulmate Calculator for cosmic connection, and First Kiss Calculator for milestone celebrations. All are free to play on LoveVerse.",
  },
  {
    question: "How does the Love Calculator work?",
    answer:
      "The Love Calculator analyzes your names and relationship inputs to generate a romantic compatibility percentage. It considers emotional connection, communication style, and shared values to give you a personalized love score that you can share with your partner.",
  },
  {
    question: "Are these couple games free?",
    answer:
      "Yes, all love games, couple quizzes, and romantic calculators on LoveVerse are completely free to play. There are no hidden charges, no subscriptions, and no downloads required. Simply visit our website and start playing instantly.",
  },
  {
    question: "Can long-distance couples play these games?",
    answer:
      "Absolutely! Our online love games are perfect for long-distance couples. You can play together virtually, share your results, and use the conversation starters to stay connected despite the distance. Games like Couple Quiz and Would You Rather are especially great for LDR couples.",
  },
  {
    question: "What is the most popular love game on LoveVerse?",
    answer:
      "The Love Calculator is our most popular love game with over 1 million plays. It's followed by the Couple Quiz and Love Percentage Calculator. These games help couples discover new things about each other while having fun together.",
  },
];

export default function LoveGamesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Love Games for Couples",
        item: "https://www.myloveverse.com/love-games",
      },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Love Games for Couples",
    description:
      "Free online love games for couples including Love Calculator, Couple Quiz, Would You Rather Couples, Soulmate Calculator, Love Percentage Calculator and First Kiss Calculator.",
    url: "https://www.myloveverse.com/love-games",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: games.map((game, index) => ({
        "@type": "Game",
        position: index + 1,
        name: game.title,
        description: game.description,
        url: `https://www.myloveverse.com${game.href.startsWith("/") ? game.href : "/love-games/" + game.href}`,
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#1a0a14] to-[#0f0a1a]">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-pink-600/10 blur-[160px] rounded-full" />
          <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rose-600/5 blur-[140px] rounded-full" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(233,69,96,0.06),transparent_60%)]" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
            <Sparkles className="w-3 h-3 text-pink-400 md:w-4 md:h-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-pink-300/80 md:text-xs font-medium">
              Romantic Interactive Games
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white via-white to-pink-200 bg-clip-text text-transparent">
              The Internet&#39;s Favorite
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 bg-clip-text text-transparent">
              Love & Couple Games
            </span>
          </h1>

          <p className="max-w-6xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
            Play romantic compatibility games, couple quizzes, fun conversation
            games and interactive experiences designed to bring couples closer
            together. All completely free.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#games"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(233,69,96,0.3)]"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
              Browse Games
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#popular"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
            >
              Popular Games
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-pink-500/20 to-rose-500/20 border border-pink-400/10 mb-2 md:mb-3 mx-auto">
                    <Icon className="w-5 h-5 md:w-7 md:h-7 text-pink-400" strokeWidth={1.5} />
                  </div>
                  <p className="text-2xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{stat.value}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 md:mt-20 flex flex-col items-center animate-bounce">
            <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-pink-400/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ─────── FEATURED GAME ─────── */}
      <section id="popular" className="max-w-6xl mx-auto px-5 py-8 md:py-16">
        <Link
          href="/love-games/love-calculator"
          className="group relative block overflow-hidden rounded-3xl md:rounded-[48px] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] shadow-[0_20px_60px_rgba(233,69,96,0.15)] hover:shadow-[0_30px_90px_rgba(233,69,96,0.25)] transition-all duration-700 hover:-translate-y-2"
        >
          <div className="relative h-[280px] sm:h-[400px] md:h-[500px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/95 via-[#16213e]/80 to-[#0f3460]/60 z-10" />

            <div className="absolute top-3 sm:top-6 left-3 sm:left-6 z-20">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 text-white text-[9px] sm:text-[12px] font-black tracking-[0.1em] sm:tracking-[0.12em] uppercase shadow-lg">
                <Flame className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2.5} />
                Trending #1
              </div>
            </div>

            <div className="absolute top-3 sm:top-6 right-3 sm:right-6 flex flex-col gap-2 z-20">
              <div className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-[12px] font-bold">
                <span className="text-pink-300">Players Today:</span> 12,000+
              </div>
              <div className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-[12px] font-bold">
                <span className="text-pink-300">Average Score:</span> 78%
              </div>
            </div>

            <div className="absolute inset-0 flex items-center z-20">
              <div className="px-5 sm:px-12 lg:px-16 max-w-6xl">
                <p className="inline-flex items-center gap-1 text-pink-300 text-[10px] sm:text-[14px] font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-4">
                  <Star className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2} />
                  Most Played Game
                </p>
                <h2 className="text-white text-[24px] sm:text-[52px] lg:text-[64px] leading-[1.1] sm:leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-2 sm:mb-4">
                  Love Calculator
                </h2>
                <p className="text-white/70 text-[12px] sm:text-[18px] leading-relaxed font-medium mb-4 sm:mb-8 max-w-6xl">
                  Discover your romantic compatibility score and see if you&#39;re truly made for each other. The most popular love game on LoveVerse.
                </p>
                <div className="inline-flex items-center gap-1.5 sm:gap-3 px-4 py-2.5 sm:px-7 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-[11px] sm:text-[17px] shadow-lg shadow-pink-500/25 group-hover:shadow-pink-500/40 transition-all duration-500 group-hover:scale-105">
                  Calculate Love Score
                  <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </div>
              </div>
            </div>
          </div>
        </Link>
      </section>

      {/* ─────── CATEGORY PILLS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-4 md:py-8">
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          {categories.map((cat, index) => (
            <button
              key={index}
              className={`px-4 py-2 md:px-6 md:py-2.5 rounded-full text-[11px] md:text-[14px] font-black tracking-[0.05em] uppercase transition-all duration-300 ${
                cat.active
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/20"
                  : "border border-white/10 bg-white/5 text-white/70 backdrop-blur-sm hover:border-pink-300/30 hover:text-pink-300"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ─────── GAMES GRID ─────── */}
      <section id="games" className="max-w-6xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-8 md:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-pink-400/70 font-medium">Game Collection</span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              All Love Games
            </span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs md:text-sm text-white/40">
            Choose from our collection of romantic games, quizzes, and fun calculators
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {games.map((game, index) => (
            <Link
              key={index}
              href={game.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-pink-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
            >
              <div className="relative p-4 md:p-6">
                <div
                  className={`absolute top-3 md:top-4 right-3 md:right-4 z-10 px-2 py-1 rounded-full bg-gradient-to-r ${game.gradient} text-white text-[8px] md:text-[10px] font-bold tracking-[0.1em] uppercase shadow`}
                >
                  {game.tag}
                </div>

                <div className="mb-3 md:mb-4 mt-6 md:mt-8 text-pink-400/80 group-hover:text-pink-400 transition-colors">
                  {index === 0 && <Heart className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />}
                  {index === 1 && <Gamepad2 className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />}
                  {index === 2 && <Zap className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />}
                  {index === 3 && <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />}
                  {index === 4 && <MoonStar className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />}
                  {index === 5 && <Crown className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={1.5} />}
                </div>

                <h3 className="text-sm md:text-xl font-bold text-white/90 mb-1.5 md:mb-2 group-hover:text-white transition-colors">
                  {game.title}
                </h3>

                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-relaxed mb-3 md:mb-4 line-clamp-2">
                  {game.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4 text-[9px] md:text-[10px] text-white/30 font-semibold">
                  <span className="flex items-center gap-1">
                    <Clock className="w-2.5 h-2.5" strokeWidth={2} />
                    {game.playTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <BarChart3 className="w-2.5 h-2.5" strokeWidth={2} />
                    {game.questions}
                  </span>
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-2.5 h-2.5" strokeWidth={2} />
                    {game.popularity}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 text-pink-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Play Now <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── SEO CONTENT + FAQ ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-14">
          <h2 className="text-xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-8">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              Best Free Online Love Games for Couples
            </span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-xs md:text-sm leading-relaxed text-white/50">
            <p>
              <strong className="text-white/80">LoveVerse</strong> offers the best collection of{" "}
              <strong className="text-white/80">free online love games for couples</strong> including
              the <Link href="/love-games/love-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Love Calculator</Link>,{" "}
              <Link href="/love-games/couple-quiz" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Couple Quiz</Link>,{" "}
              <Link href="/would-you-rather-couples" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Would You Rather Couples</Link>,{" "}
              <Link href="/love-tools/love-percentage-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Love Percentage Calculator</Link>,{" "}
              <Link href="/love-tools/soulmate-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Soulmate Calculator</Link>, and{" "}
              <Link href="/love-tools/first-kiss-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">First Kiss Calculator</Link>. Whether you're in a new relationship, long-distance or married, these love games help create meaningful conversations and unforgettable moments together.
            </p>

            <p>
              Looking for the perfect <strong className="text-white/80">love calculator</strong> to test your romantic compatibility?
              Our <Link href="/love-games/love-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Love Calculator</Link> is the most popular couple game online, used by millions worldwide. Try our{" "}
              <Link href="/love-games/couple-quiz" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Couple Quiz</Link> to test how well you know your partner, or play{" "}
              <Link href="/would-you-rather-couples" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Would You Rather Couples</Link> for a fun date night activity.
            </p>

            <h3 className="text-base md:text-2xl font-black text-white/80 tracking-tight mt-6 md:mt-10 mb-3 md:mb-4">
              Popular Relationship Games for Couples
            </h3>
            <p>
              From <strong className="text-white/80">love calculators</strong> and{" "}
              <strong className="text-white/80">soulmate quizzes</strong> to relationship
              compatibility tests and fun conversation games, LoveVerse provides engaging ways for couples to connect. Our{" "}
              <Link href="/love-tools/love-percentage-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Love Percentage Calculator</Link> is perfect for a quick romantic score, while the{" "}
              <Link href="/love-tools/soulmate-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">Soulmate Calculator</Link> offers deeper cosmic insights. Track your journey with the{" "}
              <Link href="/love-tools/first-kiss-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">First Kiss Calculator</Link> and celebrate your romantic milestones.
            </p>

            <h3 className="text-base md:text-2xl font-black text-white/80 tracking-tight mt-6 md:mt-10 mb-3 md:mb-4">
              Love Games for Every Relationship Stage
            </h3>
            <p>
              Whether you're just starting a new relationship or celebrating decades together, our couple bonding activities are designed for every stage. New couples can break the ice with <strong className="text-white/80">Would You Rather Couples</strong> and <strong className="text-white/80">Couple Quiz</strong>, while long-distance couples can stay connected through our online love games. Married couples can rediscover each other with our <strong className="text-white/80">Love Percentage Calculator</strong> and <strong className="text-white/80">Soulmate Calculator</strong>. No matter where you are in your journey, these interactive couple games will bring you closer.
            </p>
          </div>

          {/* FAQ */}
          <div className="mt-8 md:mt-14 pt-6 md:pt-10 border-t border-white/5">
            <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight mb-6 md:mb-10">
              <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                Frequently Asked Questions About Love Games
              </span>
            </h3>
            <div className="space-y-3 md:space-y-4">
              {faqData.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-300 hover:border-pink-500/10 open:bg-white/[0.04]"
                >
                  <summary className="flex cursor-pointer items-center justify-between text-xs md:text-base font-semibold text-white/70 group-open:text-white">
                    <span>{faq.question}</span>
                    <span className="ml-3 md:ml-4 text-base md:text-lg text-pink-400 transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 md:mt-3 text-[10px] md:text-sm leading-6 md:leading-7 text-white/40">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────── INTERNAL LINKS ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-center mb-6 md:mb-12">
          <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
            Explore More LoveVerse
          </span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-4 md:mb-6">
          {internalLinks.map((link, index) => {
            const IconComponent = link.icon;
            return (
              <Link
                key={index}
                href={link.href}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-pink-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="mb-2 md:mb-4">
                  <IconComponent className="w-6 h-6 sm:w-10 sm:h-10 text-pink-400/70 group-hover:text-pink-400 transition-colors" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors mb-1 md:mb-2">
                  {link.title}
                </h3>
                <p className="text-[10px] md:text-xs text-white/40 leading-snug md:leading-normal">
                  {link.description}
                </p>
                <div className="mt-2 md:mt-4 inline-flex items-center gap-1 text-pink-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
                  Explore <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {gameInternalLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-pink-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
            >
              <div className="mb-2 md:mb-4">
                <Heart className="w-6 h-6 sm:w-10 sm:h-10 text-pink-400/70 group-hover:text-pink-400 transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors mb-1 md:mb-2">
                {link.title}
              </h3>
              <p className="text-[10px] md:text-xs text-white/40 leading-snug md:leading-normal">
                {link.description}
              </p>
              <div className="mt-2 md:mt-4 inline-flex items-center gap-1 text-pink-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
                Play Now <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── RELATED CONTENT ─────── */}
      <section className="border-t border-white/5 max-w-6xl mx-auto px-5 pt-12 md:pt-20 pb-8 md:pb-16">
        <div className="text-center mb-8 md:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-pink-400/70 font-medium">Explore More</span>
          </div>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              Related Love Resources
            </span>
          </h2>
          <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-xs md:text-base leading-6 md:leading-7 text-white/40">
            Discover more romantic content to inspire your love journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          <Link
            href="/love-tools"
            className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-rose-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
          >
            <div className="mb-3 md:mb-4 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-rose-500/10 text-rose-400">
              <HeartHandshake className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm md:text-lg font-bold text-white/80 group-hover:text-white transition-colors mb-1">Love Tools</h3>
            <p className="text-[10px] md:text-xs text-white/40 leading-snug mb-2">Compatibility tests, relationship health assessments, quizzes and calculators.</p>
            <div className="mt-2 inline-flex items-center gap-1 text-rose-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all">
              Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
            </div>
          </Link>

          <Link
            href="/quotes"
            className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
          >
            <div className="mb-3 md:mb-4 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-amber-500/10 text-amber-400">
              <Quote className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm md:text-lg font-bold text-white/80 group-hover:text-white transition-colors mb-1">Love Quotes</h3>
            <p className="text-[10px] md:text-xs text-white/40 leading-snug mb-2">Browse thousands of romantic quotes for every occasion and mood.</p>
            <div className="mt-2 inline-flex items-center gap-1 text-amber-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all">
              Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
            </div>
          </Link>

          <Link
            href="/love-stories"
            className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-sky-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
          >
            <div className="mb-3 md:mb-4 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-sky-500/10 text-sky-400">
              <BookOpen className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm md:text-lg font-bold text-white/80 group-hover:text-white transition-colors mb-1">Love Stories</h3>
            <p className="text-[10px] md:text-xs text-white/40 leading-snug mb-2">Read heartwarming real love stories from couples around the world.</p>
            <div className="mt-2 inline-flex items-center gap-1 text-sky-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all">
              Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
            </div>
          </Link>

          <Link
            href="/date-ideas"
            className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
          >
            <div className="mb-3 md:mb-4 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Heart className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.5} />
            </div>
            <h3 className="text-sm md:text-lg font-bold text-white/80 group-hover:text-white transition-colors mb-1">Date Ideas</h3>
            <p className="text-[10px] md:text-xs text-white/40 leading-snug mb-2">Explore 150+ curated romantic date ideas for every mood and budget.</p>
            <div className="mt-2 inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all">
              Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
            </div>
          </Link>
        </div>
      </section>

      {/* ─────── CTA ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[40px] bg-gradient-to-br from-pink-900/40 via-rose-900/30 to-purple-900/40 border border-pink-500/10 p-8 md:p-16 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-pink-500/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-rose-500/5 blur-[120px] rounded-full" />
          <div className="relative z-10">
            <div className="mb-3 md:mb-6 flex justify-center">
              <HeartHandshake className="w-10 h-10 md:w-16 md:h-16 text-pink-400" strokeWidth={1.5} />
            </div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-4">
              Ready to Play?
            </h2>
            <p className="text-white/50 text-xs md:text-sm font-medium mb-6 md:mb-8 max-w-6xl mx-auto">
              Start playing love games with your partner and discover new things about each other today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              <Link
                href="/love-games/love-calculator"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(233,69,96,0.3)]"
              >
                Start Playing Now <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </Link>
              <Link
                href="/love-games/couple-quiz"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white hover:scale-105"
              >
                Take Couple Quiz <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── MORE FROM LOVERSE ─────── */}
      <section className="border-t border-white/5 max-w-6xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">More from LoveVerse</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {[
            { href: "/gifts", icon: Star, title: "Gifts For Couples", desc: "Thoughtful gifts and surprise ideas for every occasion and budget." },
            { href: "/love-stories", icon: BookOpen, title: "Love Stories", desc: "Read real love stories and find inspiration for your own romance." },
            { href: "/quotes", icon: Quote, title: "Romantic Quotes", desc: "Explore thousands of beautiful love quotes for every moment." },
            { href: "/date-ideas", icon: Heart, title: "Date Ideas", desc: "Discover 150+ creative and romantic date ideas." },
            { href: "/proposal-ideas", icon: Gem, title: "Proposal Ideas", desc: "Creative and romantic ways to pop the question." },
            { href: "/love-tools", icon: Sparkles, title: "Love Tools", desc: "Free relationship tests, quizzes and compatibility calculators." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-8 transition-all duration-300 hover:border-pink-500/10 hover:bg-white/[0.04]">
                <Icon className="w-5 h-5 md:w-8 md:h-8 text-pink-400/60 group-hover:text-pink-400 transition-colors" strokeWidth={1.5} />
                <h3 className="mt-2 md:mt-4 text-sm md:text-xl font-bold text-white/80 group-hover:text-white transition-colors">{item.title}</h3>
                <p className="mt-1 md:mt-2 text-[10px] md:text-sm text-white/40">{item.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}