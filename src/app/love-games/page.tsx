import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Users,
  Globe,
  Star,
  Clock,
  TrendingUp,
  Sparkles,
  Flame,
  HeartHandshake,
  Wrench,
  MessageCircle,
  Gem,
  BookOpen,
  Plus,
} from "lucide-react";
import FloatingHearts from "@/components/animations/FloatingHearts";

export const metadata = {
  title:
    "Love Games for Couples (2026) | Love Calculator, Couple Quiz & Relationship Games",
  description:
    "Play the best free online love games for couples. Try Love Calculator, Couple Quiz, Love Challenge, Soulmate Quiz and relationship games. Discover compatibility, strengthen your bond and have fun together.",
  keywords: [
    "love games for couples",
    "couple games online",
    "free love games",
    "love calculator",
    "couple quiz",
    "relationship games",
    "romantic games for couples",
    "online love games",
    "love challenge",
    "soulmate quiz",
    "couples activities",
    "fun couple games",
    "love compatibility test",
    "relationship quiz",
    "games for couples online free",
    "love language quiz",
    "truth or dare for couples",
    "interactive couple games",
    "romantic online games",
    "couple bonding activities",
    "love games online",
    "couple relationship games",
    "fun games for couples",
    "romantic couple games",
    "love test for couples",
  ],
};

const stats = [
  { icon: Heart, value: "1M+", label: "Games Played" },
  { icon: Users, value: "500K+", label: "Couples" },
  { icon: Globe, value: "150+", label: "Countries" },
  { icon: Star, value: "4.9", label: "Average Rating" },
];

const categories = [
  { label: "All", active: true },
  { label: "Compatibility", active: false },
  { label: "Quiz", active: false },
  { label: "Challenge", active: false },
  { label: "Fun", active: false },
  { label: "Relationship", active: false },
];

const games = [
  {
    title: "Love Calculator",
    description:
      "Calculate romantic compatibility, generate shareable love results and discover your soulmate energy.",
    href: "/love-games/love-calculator",
    image: "/game/loveGame.svg",
    tag: "Viral Romantic Game",
    gradient: "from-pink-500 to-rose-500",
    playTime: "2 min",
    popularity: "1M+ plays",
    category: "Compatibility",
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
    popularity: "500K+ plays",
    category: "Quiz",
  },
  
  {
    title: "Soulmate Quiz",
    description:
      "Discover if you've found your true soulmate with our cosmic compatibility quiz.",
    href: "/love-games/soulmate-quiz",
    image: "/game/soulmateQuiz.svg",
    tag: "New",
    gradient: "from-purple-500 to-pink-500",
    playTime: "3 min",
    popularity: "50K+ plays",
    category: "Compatibility",
  },
  {
    title: "This Or That Couples Game",
    description:
      "Fun 'this or that' questions designed to spark conversation and laughter between couples.",
    href: "this-or-that",
    image: "/game/thisOrThat.svg",
    tag: "Fun Game",
    gradient: "from-orange-400 to-pink-500",
    playTime: "5 min",
    popularity: "100K+ plays",
    category: "Fun",
  },
  {
    title: "Relationship Compatibility Test",
    description:
      "Deep relationship analysis to understand your compatibility across multiple dimensions.",
    href: "/love-tools/relationship-compatibility-test",
    image: "/game/compatibilityGame.svg",
    tag: "Popular",
    gradient: "from-emerald-500 to-teal-500",
    playTime: "8 min",
    popularity: "750K+ plays",
    category: "Relationship",
  },
  {
    title: "Love Language Quiz",
    description:
      "Discover your love language and learn how you and your partner express love best.",
    href: "/love-tools/love-language-quiz",
    image: "/game/loveLanguage.svg",
    tag: "Recommended",
    gradient: "from-rose-400 to-orange-400",
    playTime: "4 min",
    popularity: "400K+ plays",
    category: "Quiz",
  },
  {
    title: "Truth Or Dare For Couples",
    description:
      "Cute, romantic and emotional truth or dare questions designed for couples.",
    href: "truth-or-dare-couples",
    image: "/game/truthOrDare.svg",
    tag: "Coming Soon",
    gradient: "from-blue-500 to-indigo-500",
    playTime: "15 min",
    popularity: "New",
    category: "Fun",
  },
];

const internalLinks = [
  {
    title: "Explore Love Tools",
    description: "Compatibility tests, quizzes and calculators",
    href: "/love-tools",
    icon: Wrench,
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
    title: "Love Challenge",
    description: "Fun relationship challenges for two",
    href: "/love-games/love-challenge",
  },
  {
    title: "Compatibility Test",
    description: "Deep relationship analysis",
    href: "/love-tools/relationship-compatibility-test",
  },
];

const faqData = [
  {
    question: "What are the best love games for couples?",
    answer:
      "The best love games for couples include Love Calculator for compatibility scoring, Couple Quiz for testing how well you know each other, Love Challenge for fun relationship tasks, and Soulmate Quiz for cosmic connection analysis. All are free to play on LoveVerse.",
  },
  {
    question: "How does the Love Calculator work?",
    answer:
      "The Love Calculator analyzes your names and relationship inputs to generate a romantic compatibility percentage. It considers emotional connection, communication style, and shared values to give you a personalized love score that you can share with your partner.",
  },
  {
    question: "Are these couple games free?",
    answer:
      "Yes, all love games and couple quizzes on LoveVerse are completely free to play. There are no hidden charges, no subscriptions, and no downloads required. Simply visit our website and start playing instantly.",
  },
  {
    question: "Can long-distance couples play these games?",
    answer:
      "Absolutely! Our online love games are perfect for long-distance couples. You can play together virtually, share your results, and use the conversation starters to stay connected despite the distance. Games like Couple Quiz and This or That are especially great for LDR couples.",
  },
  {
    question: "What is the most popular relationship game?",
    answer:
      "The Love Calculator is our most popular relationship game with over 1 million plays. It's followed by the Couple Quiz and Relationship Compatibility Test. These games help couples discover new things about each other while having fun together.",
  },
];

export default function LoveGamesPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://loveverse.com" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Love Games for Couples",
        item: "https://loveverse.com/love-games",
      },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Love Games for Couples",
    description:
      "Free online love games for couples including Love Calculator, Couple Quiz, Love Challenge, Soulmate Quiz and more romantic relationship games.",
    url: "https://loveverse.com/love-games",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: games.map((game, index) => ({
        "@type": "Game",
        position: index + 1,
        name: game.title,
        description: game.description,
        url: `https://loveverse.com${game.href.startsWith("/") ? game.href : "/love-games/" + game.href}`,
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
    <main className="relative overflow-hidden min-h-screen">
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

      <FloatingHearts />

      {/* ========== DARK LUXURY HERO ========== */}
      <section className="relative bg-[#070B14] overflow-hidden">
        {/* Ambient glows */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-pink-600/10 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute -top-20 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-rose-600/5 blur-[140px] rounded-full pointer-events-none" />

        {/* Glass orb decoration */}
        <div className="absolute top-32 right-[15%] w-32 h-32 rounded-full bg-gradient-to-br from-pink-400/20 to-purple-400/10 blur-[40px] pointer-events-none" />
        <div className="absolute bottom-40 left-[10%] w-24 h-24 rounded-full bg-gradient-to-br from-rose-400/20 to-pink-400/10 blur-[30px] pointer-events-none" />

        <div className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-16 sm:pb-28">
          <div className="max-w-[1700px] mx-auto">
            {/* Hero Content */}
            <div className="text-center max-w-7xl mx-auto mb-10 sm:mb-16">
              {/* Glass pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-pink-300 text-xs sm:text-sm font-black uppercase tracking-[0.16em] shadow-sm mb-6 sm:mb-8">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400" />
                Romantic Interactive Games
              </div>

              <h1 className="text-[22px] sm:text-[52px] lg:text-[60px] leading-[1.15] sm:leading-tight tracking-[-1px] sm:tracking-[-2px] font-black text-white mb-3 sm:mb-8 px-1 sm:px-0">
                The Internet&#39;s Favorite
                <span className="block bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 bg-clip-text text-transparent mt-1 sm:mt-0">
                  Love & Couple Games
                </span>
              </h1>

              <p className="text-[13px] sm:text-[18px] leading-relaxed text-white/60 max-w-7xl mx-auto font-medium px-2 sm:px-0">
                Play romantic compatibility games, couple quizzes, relationship
                challenges and interactive experiences designed to bring couples
                closer together.
              </p>
            </div>

            {/* Stats Row - Glass Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 max-w-7xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="relative group">
                    <div className="relative overflow-hidden rounded-xl sm:rounded-[32px] bg-white/[0.04] backdrop-blur-xl border border-white/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.3)] p-3 sm:p-6 text-center transition-all duration-500 hover:bg-white/[0.07] hover:-translate-y-1">
                      {/* Glass shine */}
                      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
                      <div className="inline-flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-pink-500/20 to-rose-500/20 border border-pink-400/10 mb-2 sm:mb-4">
                        <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-pink-400" strokeWidth={1.5} />
                      </div>
                      <div className="text-[20px] sm:text-[32px] lg:text-[36px] font-black text-white tracking-[-0.5px] sm:tracking-[-1px] leading-none mb-0.5 sm:mb-1">
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-[14px] text-white/50 font-semibold">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========== TRANSITION GLASS DECORATION ========== */}
      <div className="relative bg-[#070B14]">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#fff9fb] pointer-events-none" />
      </div>

      {/* ========== LIGHT SECTION START ========== */}
      <section className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-24 bg-[#fff9fb]">
        {/* Floating glass decorations */}
        <div className="absolute top-40 right-[5%] w-48 h-48 rounded-full bg-gradient-to-br from-pink-300/10 to-purple-300/10 blur-[60px] pointer-events-none" />
        <div className="absolute bottom-60 left-[8%] w-36 h-36 rounded-full bg-gradient-to-br from-rose-300/10 to-pink-300/10 blur-[50px] pointer-events-none" />
        <div className="absolute top-96 left-[30%] w-20 h-20 rounded-full bg-gradient-to-br from-pink-400/10 to-purple-400/10 blur-[30px] pointer-events-none" />

        <div className="relative max-w-[1700px] mx-auto">
          {/* ========== FEATURED GAME CARD ========== */}
          <div className="-mt-16 sm:-mt-24 mb-10 sm:mb-20 relative z-10">
            <Link
              href="/love-games/love-calculator"
              className="group relative block overflow-hidden rounded-2xl sm:rounded-[48px] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] shadow-[0_20px_60px_rgba(233,69,96,0.15)] hover:shadow-[0_30px_90px_rgba(233,69,96,0.25)] transition-all duration-700 hover:-translate-y-2"
            >
              {/* Background image */}
              <div className="relative h-[280px] sm:h-[400px] md:h-[500px] overflow-hidden">
                <Image
                  src="/game/loveGame.svg"
                  alt="Love Calculator - Most Played Game"
                  fill
                  sizes="100vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/95 via-[#16213e]/80 to-[#0f3460]/60" />

                {/* Badge */}
                <div className="absolute top-3 sm:top-6 left-3 sm:left-6">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 text-white text-[9px] sm:text-[12px] font-black tracking-[0.1em] sm:tracking-[0.12em] uppercase shadow-lg">
                    <Flame className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2.5} />
                    Trending #1
                  </div>
                </div>

                {/* Floating mini-stats */}
                <div className="absolute top-3 sm:top-6 right-3 sm:right-6 flex flex-col gap-2">
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-[12px] font-bold">
                    <span className="text-pink-300">Players Today:</span> 12,000+
                  </div>
                  <div className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] sm:text-[12px] font-bold">
                    <span className="text-pink-300">Average Score:</span> 78%
                  </div>
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center">
                  <div className="px-5 sm:px-12 lg:px-16 max-w-7xl">
                    <p className="inline-flex items-center gap-1 text-pink-300 text-[10px] sm:text-[14px] font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-4">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2} />
                      Most Played Game
                    </p>
                    <h2 className="text-white text-[24px] sm:text-[52px] lg:text-[64px] leading-[1.1] sm:leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-2 sm:mb-4">
                      Love Calculator
                    </h2>
                    <p className="text-white/70 text-[12px] sm:text-[18px] leading-relaxed font-medium mb-4 sm:mb-8 max-w-7xl hidden sm:block">
                      Discover your romantic compatibility score and see if
                      you&#39;re truly made for each other. The most popular love
                      game on LoveVerse.
                    </p>
                    <p className="text-white/70 text-[12px] sm:text-[18px] leading-relaxed font-medium mb-4 sm:mb-8 max-w-7xl block sm:hidden">
                      Discover your romantic compatibility score with the most popular love game.
                    </p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-3 px-4 py-2.5 sm:px-7 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-[11px] sm:text-[17px] shadow-lg shadow-pink-500/25 group-hover:shadow-pink-500/40 transition-all duration-500 group-hover:scale-105">
                      Calculate Love Score
                      <ArrowRight
                        className="w-3.5 h-3.5 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* ========== CATEGORY PILLS ========== */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-[14px] font-black tracking-[0.05em] uppercase transition-all duration-300 ${
                  cat.active
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/20"
                    : "bg-white/70 backdrop-blur-sm border border-pink-100/60 text-[#5b6275] hover:border-pink-300 hover:text-pink-600"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* ========== GAME CARDS HEADING ========== */}
          <div className="text-center mb-6 sm:mb-12">
            <h2 className="text-[20px] sm:text-[38px] lg:text-[44px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-[#09122C] mb-2 sm:mb-3">
              All Love Games
            </h2>
            <p className="text-[13px] sm:text-[17px] text-[#5b6275] font-medium px-4 sm:px-0">
              Choose from our collection of romantic games and quizzes
            </p>
          </div>

          {/* ========== GAMES GRID ========== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-24">
            {games.map((game, index) => (
              <Link
                key={index}
                href={
                  game.href.startsWith("/")
                    ? game.href
                    : "/love-games/" + game.href
                }
                className="group relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-white/80 backdrop-blur-sm border border-pink-100/80 shadow-[0_12px_40px_rgba(255,105,180,0.08)] hover:shadow-[0_30px_90px_rgba(255,105,180,0.16)] transition-all duration-500 hover:-translate-y-1.5 sm:hover:-translate-y-2"
              >
                {/* GLASS OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-white/0 pointer-events-none z-10" />

                {/* IMAGE */}
                <div className="relative h-44 sm:h-[300px] md:h-[380px] overflow-hidden">
                  <Image
                    src={game.image}
                    alt={game.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/90 via-[#09122C]/25 to-transparent" />

                  {/* TAG */}
                  <div className="absolute top-2.5 sm:top-4 left-2.5 sm:left-4 z-20">
                    <div
                      className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-full bg-gradient-to-r ${game.gradient} text-white text-[8px] sm:text-[11px] font-black tracking-[0.1em] sm:tracking-[0.12em] uppercase shadow-lg`}
                    >
                      {game.tag}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 md:p-6 z-20">
                    <h2 className="text-white text-[17px] sm:text-[28px] md:text-[32px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-1.5 sm:mb-3">
                      {game.title}
                    </h2>

                    <p className="text-white/80 text-[11px] sm:text-[14px] md:text-[15px] leading-relaxed font-medium mb-2 sm:mb-4 line-clamp-1 sm:line-clamp-2">
                      {game.description}
                    </p>

                    {/* Game metadata */}
                    <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-4">
                      <div className="flex items-center gap-1 text-white/60 text-[9px] sm:text-[11px] font-semibold">
                        <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={2} />
                        {game.playTime}
                      </div>
                      <div className="flex items-center gap-1 text-white/60 text-[9px] sm:text-[11px] font-semibold">
                        <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={2} />
                        {game.popularity}
                      </div>
                      <div className="flex items-center gap-1 text-white/60 text-[9px] sm:text-[11px] font-semibold">
                        <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={2} />
                        {game.category}
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 sm:gap-2 text-white font-black text-[11px] sm:text-[15px]">
                      Explore Game
                      <ArrowRight
                        className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300"
                        strokeWidth={2.5}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* ========== SEO CONTENT + FAQ SECTION ========== */}
          <div className="max-w-7xl mx-auto mb-12 sm:mb-24">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl sm:rounded-[42px] border border-pink-100/80 shadow-[0_12px_40px_rgba(255,105,180,0.06)] p-5 sm:p-10 lg:p-14">
              <h2 className="text-[18px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-[#09122C] mb-4 sm:mb-8">
                Best Free Online Love Games for Couples
              </h2>
              <div className="space-y-4 sm:space-y-6 text-[13px] sm:text-[17px] leading-relaxed text-[#5b6275]">
                <p>
                  <strong>LoveVerse</strong> offers the best collection of{" "}
                  <strong>free online love games for couples</strong> including
                  compatibility calculators, <strong>couple quizzes</strong>, relationship
                  challenges and interactive experiences. Whether you're in
                  a new relationship, long-distance relationship or married,
                  these <strong>love games</strong> help create meaningful conversations and
                  unforgettable moments together. Our <strong>romantic games for couples</strong>
                  are designed to strengthen your bond through fun and engaging couple activities.
                </p>

                <p>
                  Looking for the perfect <strong>love calculator</strong> to test your romantic compatibility?
                  Our <strong>Love Calculator</strong> is the most popular <strong>couple game online</strong>,
                  used by millions of couples worldwide. Try our <strong>free love games</strong> and
                  discover your compatibility score, learn about each other through our{" "}
                  <strong>couple quiz</strong>, and take on the exciting <strong>Love Challenge</strong>{" "}
                  designed to bring you closer together.
                </p>

                <h3 className="text-[16px] sm:text-[26px] font-black text-[#09122C] tracking-[-0.3px] sm:tracking-[-0.5px] mt-6 sm:mt-10 mb-3 sm:mb-4">
                  Popular Relationship Games for Couples
                </h3>
                <p>
                  From <strong>love calculators</strong> and <strong>soulmate quizzes</strong> to relationship
                  compatibility tests and <strong>truth or dare for couples</strong>, LoveVerse
                  provides engaging ways for <strong>couples to connect</strong> and learn more about each
                  other while having fun. Our <strong>couple games online free</strong> collection
                  includes the <strong>Love Challenge</strong>, <strong>Couple Quiz</strong>, and{" "}
                  <strong>Love Language Quiz</strong> - perfect for date night or long-distance bonding.
                  Try our <strong>interactive couple games</strong> today and discover how well you really
                  know your partner.
                </p>

                <h3 className="text-[16px] sm:text-[24px] font-black text-[#09122C] tracking-[-0.3px] sm:tracking-[-0.5px] mt-6 sm:mt-10 mb-3 sm:mb-4">
                  Love Games for Every Relationship Stage
                </h3>
                <p>
                  Whether you're just starting a new relationship or celebrating decades together,
                  our <strong>couple bonding activities</strong> are designed for every stage.{" "}
                  <strong>New couples</strong> can break the ice with our <strong>This or That game</strong>{" "}
                  and <strong>Couple Quiz</strong>, while <strong>long-distance couples</strong> can stay
                  connected through our <strong>online love games</strong>. <strong>Married couples</strong>{" "}
                  can rediscover each other with our <strong>Love Language Quiz</strong> and{" "}
                  <strong>Relationship Compatibility Test</strong>. No matter where you are in your journey,
                  these <strong>interactive couple games</strong> will bring you closer.
                </p>
              </div>

              {/* FAQ SECTION */}
              <div className="mt-10 sm:mt-16 pt-8 sm:pt-12 border-t border-pink-100/60">
                <h2 className="text-[18px] sm:text-[32px] lg:text-[38px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-[#09122C] mb-6 sm:mb-10">
                  Frequently Asked Questions About Love Games
                </h2>
                <div className="space-y-4 sm:space-y-6">
                  {faqData.map((faq, index) => (
                    <details
                      key={index}
                      className="group rounded-xl sm:rounded-2xl bg-white/70 border border-pink-100/60 overflow-hidden transition-all duration-300 hover:border-pink-200/80"
                    >
                      <summary className="flex items-center justify-between px-4 py-3.5 sm:px-6 sm:py-5 cursor-pointer list-none text-[13px] sm:text-[17px] font-bold text-[#09122C]">
                        <span>{faq.question}</span>
                        <Plus className="text-pink-400 w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-open:rotate-45 shrink-0" strokeWidth={2.5} />
                      </summary>
                      <div className="px-4 pb-4 sm:px-6 sm:pb-6 text-[12px] sm:text-[15px] leading-relaxed text-[#5b6275] border-t border-pink-100/40 pt-3 sm:pt-4">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ========== INTERNAL LINKING SECTION ========== */}
          <div className="mb-12 sm:mb-24">
            <h2 className="text-[18px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-[#09122C] text-center mb-6 sm:mb-12 px-4 sm:px-0">
              Explore More LoveVerse
            </h2>
            {/* Row 1 - Category links */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-4 sm:mb-6">
              {internalLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <Link
                    key={index}
                    href={link.href}
                    className="group relative overflow-hidden rounded-xl sm:rounded-[32px] bg-white/70 backdrop-blur-xl border border-pink-100/80 shadow-[0_8px_24px_rgba(255,105,180,0.06)] p-4 sm:p-7 transition-all duration-500 hover:shadow-[0_16px_48px_rgba(255,105,180,0.12)] hover:-translate-y-1"
                  >
                    <div className="mb-2 sm:mb-4">
                      <IconComponent className="w-6 h-6 sm:w-10 sm:h-10 text-pink-500" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-[14px] sm:text-[20px] font-black text-[#09122C] mb-1 sm:mb-2">
                      {link.title}
                    </h3>
                    <p className="text-[11px] sm:text-[14px] text-[#5b6275] font-medium leading-snug sm:leading-normal">
                      {link.description}
                    </p>
                    <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 text-pink-500 font-black text-[11px] sm:text-[14px] group-hover:gap-1.5 sm:group-hover:gap-2.5 transition-all duration-300">
                      Explore
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2.5} />
                    </div>
                  </Link>
                );
              })}
            </div>
            {/* Row 2 - Game specific links */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {gameInternalLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="group relative overflow-hidden rounded-xl sm:rounded-[32px] bg-white/70 backdrop-blur-xl border border-pink-100/80 shadow-[0_8px_24px_rgba(255,105,180,0.06)] p-4 sm:p-7 transition-all duration-500 hover:shadow-[0_16px_48px_rgba(255,105,180,0.12)] hover:-translate-y-1"
                >
                  <div className="mb-2 sm:mb-4">
                    <Heart className="w-6 h-6 sm:w-10 sm:h-10 text-pink-500" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-[14px] sm:text-[20px] font-black text-[#09122C] mb-1 sm:mb-2">
                    {link.title}
                  </h3>
                  <p className="text-[11px] sm:text-[14px] text-[#5b6275] font-medium leading-snug sm:leading-normal">
                    {link.description}
                  </p>
                  <div className="mt-2 sm:mt-4 inline-flex items-center gap-1 text-pink-500 font-black text-[11px] sm:text-[14px] group-hover:gap-1.5 sm:group-hover:gap-2.5 transition-all duration-300">
                    Play Now
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" strokeWidth={2.5} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* ========== CTA BANNER ========== */}
          <div className="relative overflow-hidden rounded-2xl sm:rounded-[48px] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] shadow-[0_20px_60px_rgba(233,69,96,0.15)] p-6 sm:p-16 lg:p-20 text-center">
            {/* Decorative */}
            <div className="absolute -top-20 -right-20 w-40 h-40 sm:w-60 sm:h-60 bg-pink-500/10 blur-[80px] sm:blur-[100px] rounded-full" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 sm:w-60 sm:h-60 bg-rose-500/10 blur-[80px] sm:blur-[100px] rounded-full" />

            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="mb-3 sm:mb-6 flex justify-center">
                <HeartHandshake className="w-10 h-10 sm:w-16 sm:h-16 text-pink-400" strokeWidth={1.5} />
              </div>
              <h2 className="text-[20px] sm:text-[42px] lg:text-[52px] leading-tight tracking-[-1px] sm:tracking-[-1.5px] font-black text-white mb-3 sm:mb-6">
                Ready to Play?
              </h2>
              <p className="text-white/70 text-[13px] sm:text-[18px] leading-relaxed font-medium mb-6 sm:mb-10 max-w-7xl mx-auto px-2 sm:px-0">
                Start playing love games with your partner and discover new
                things about each other today.
              </p>
              <Link
                href="/love-games/love-calculator"
                className="inline-flex items-center gap-1.5 sm:gap-3 px-5 py-3 sm:px-9 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-black text-[13px] sm:text-[18px] shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-all duration-500 hover:scale-105"
              >
                Start Playing Now
                <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}