import Link from "next/link";
import Image from "next/image";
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
  BookHeart,
  Gem,
  MessageCircle,
  Flame,
  CheckCircle,
  Users,
  Globe,
  Target,
  Award,
  Brain,
  Compass,
  BookOpen,
  Shield,
  Search,
  ArrowLeft,
} from "lucide-react";
import { loveTools } from "@/data/loveTools";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Free Relationship Compatibility Test | Couple Quiz | LoveVerse",
  description: "Take free love quizzes for couples including the Love Language Quiz. Discover how you express love, learn about your partner, strengthen your emotional connection. Used by 400K+ couples.",
  keywords: [
    "love quizzes",
    "love language quiz",
    "couple quizzes",
    "relationship quiz",
    "free love quiz",
    "love language test",
    "5 love languages quiz",
    "couple love quiz",
    "romantic quiz for couples",
    "partner quiz",
    "love relationship quiz",
    "online love quiz",
    "couple bonding quiz",
    "love language assessment",
    "relationship quiz online",
    "fun couple quizzes",
    "romantic quizzes",
    "love test for couples",
    "partner love quiz",
    "relationship understanding quiz",
  ],
  openGraph: {
    title: "Love Quizzes for Couples - Free Relationship Quizzes Online | LoveVerse",
    description: "Take free love quizzes including the Love Language Quiz. Discover how you express love and strengthen your emotional connection.",
    url: "https://www.myloveverse.com/love-tools/categories/quizzes",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "https://www.myloveverse.com/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Love Quizzes for Couples",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Relationship Compatibility Test | Couple Quiz | LoveVerse",
    description: "Take free love quizzes including the Love Language Quiz. Discover how you express love.",
    images: ["https://www.myloveverse.com/og/love-tools.jpg"],
  },
  alternates: {
    canonical: "https://www.myloveverse.com/love-tools/categories/quizzes",
  },
};

export default function QuizzesPage() {
  const catTools = loveTools.filter((t) => t.category === "quizzes");

  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807073/thomas-grams-yV67Np2NQRg-unsplash_lsxn2v.jpg"
            alt="Love Quizzes for Couples"
            fill className="object-cover scale-105"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(236,72,153,0.08),transparent_60%)]" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-pink-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
            <Sparkles className="w-3 h-3 text-pink-400 md:w-4 md:h-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-pink-300/80 md:text-xs font-medium">
              LoveVerse Collection 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white via-white to-pink-200 bg-clip-text text-transparent">
              Love Quizzes
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-300 via-rose-300 to-pink-200 bg-clip-text text-transparent">
              for Couples
            </span>
          </h1>

          <p className="max-w-7xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
            Fun, insightful quizzes to learn more about each other and discover your unique love dynamics. Take our Love Language Quiz and more.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(236,72,153,0.3)]"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
              Explore Quizzes
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#why"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
            >
              Why Quizzes Matter
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
            {[
              { value: "400K+", label: "Quizzes Taken" },
              { value: "300K+", label: "Couples Helped" },
              { value: "90+", label: "Countries" },
              { value: "4.8★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-4xl font-black bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Scroll indicator */}
          <div className="mt-10 md:mt-20 flex flex-col items-center animate-bounce">
            <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-pink-400/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ─────── TOOLS SECTION ─────── */}
      <section id="collection" className="max-w-7xl mx-auto px-5 pb-8 md:pb-20">
        <div className="text-center mb-8 md:mb-16">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-pink-500/80 font-medium mb-3">Curated Quizzes</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              Available Love Quizzes
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Each quiz is designed to help you understand your partner better and strengthen your emotional connection through fun, engaging questions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {catTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-pink-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
            >
              {/* Top gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.gradient}`} />

              <div className="relative p-4 md:p-6">
                {/* Tag */}
                <div className={`absolute top-3 md:top-4 right-3 md:right-4 z-10 px-2 py-1 rounded-full bg-gradient-to-r ${tool.gradient} text-white text-[8px] md:text-[10px] font-bold tracking-[0.1em] uppercase shadow`}>
                  {tool.tag}
                </div>

                {/* Icon */}
                <div className="mb-3 md:mb-4 mt-8 md:mt-10">
                  <span className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-pink-500/10 border border-pink-500/20 text-2xl md:text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
                    {tool.icon}
                  </span>
                </div>

                <h2 className="text-sm md:text-xl lg:text-2xl font-bold text-white/90 mb-1.5 md:mb-2 group-hover:text-white transition-colors">{tool.title}</h2>

                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-relaxed mb-3 md:mb-4 line-clamp-3">{tool.description}</p>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4 pb-3 md:pb-4 border-b border-white/5 text-[9px] md:text-[10px] text-white/30 font-semibold">
                  <div className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" strokeWidth={2} />{tool.playTime}</div>
                  <div className="flex items-center gap-1"><BarChart3 className="w-2.5 h-2.5" strokeWidth={2} />{tool.questions}</div>
                  <div className="flex items-center gap-1"><TrendingUp className="w-2.5 h-2.5" strokeWidth={2} />{tool.popularity}</div>
                </div>

                {/* Features */}
                <div className="space-y-1.5 mb-3 md:mb-4">
                  {tool.features.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                      <span className="text-[9px] md:text-[11px] text-white/40 font-medium">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className="inline-flex items-center gap-1 text-pink-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Take Quiz <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── WHY QUIZZES MATTER ─────── */}
      <section id="why" className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-pink-500/80 font-medium mb-3">Deep Dive</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">Why Love Quizzes Matter</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          {/* Feature block */}
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-pink-900/40 via-rose-900/30 to-pink-900/40 border border-pink-500/10 p-5 md:p-10 lg:p-14">
            <div className="absolute top-0 right-0 w-40 h-40 md:w-60 md:h-60 bg-pink-500/5 blur-[80px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 md:w-40 md:h-40 bg-rose-500/5 blur-[60px] rounded-full" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.12em] mb-4 md:mb-6">
                <BookOpen className="w-3 h-3 md:w-3.5 md:h-3.5" />Why Quizzes Matter
              </div>
              <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight text-white mb-4 md:mb-6">Love quizzes deepen emotional intimacy and understanding</h3>
              <div className="space-y-3 md:space-y-4 text-xs md:text-sm leading-relaxed text-white/50">
                <p>Love quizzes are powerful tools for deepening emotional intimacy and understanding in your relationship. Whether you're discovering your love language or exploring your partner's preferences, these quizzes spark meaningful conversations that bring you closer.</p>
                <p>Our quizzes are designed to be fun, engaging, and insightful—providing results you can use immediately to strengthen your bond.</p>
              </div>
              <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { value: "92%", label: "Improved Communication" },
                  { value: "78%", label: "Deeper Understanding" },
                  { value: "85%", label: "Meaningful Conversations" },
                  { value: "4.9★", label: "Couple Rating" },
                ].map((item, i) => (
                  <div key={i} className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <p className="text-xl md:text-2xl font-black text-white">{item.value}</p>
                    <p className="text-[10px] md:text-xs text-white/40 font-semibold mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* What You'll Discover */}
          <div className="space-y-3 md:space-y-4">
            <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-6">
              <h4 className="text-sm md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 md:w-5 md:h-5 text-pink-400" /> What You'll Discover
              </h4>
              <ul className="space-y-2 md:space-y-3">
                {[
                  { title: "Primary Love Language", desc: "How you best express and receive love" },
                  { title: "Partner's Preferences", desc: "Understand what makes your partner feel loved" },
                  { title: "Communication Style", desc: "How to express love more effectively" },
                  { title: "Relationship Strengths", desc: "What makes your bond unique and special" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-2.5 h-2.5 md:w-3 md:h-3 text-pink-400" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-bold text-white/80">{item.title}</p>
                      <p className="text-[10px] md:text-xs text-white/40">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick links to each tool */}
            {catTools.map((tool, i) => (
              <Link
                key={i}
                href={tool.href}
                className="block rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-4 transition-all duration-500 hover:border-pink-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-xl md:text-2xl">{tool.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs md:text-sm font-bold text-white/80 truncate">{tool.title}</h4>
                    <p className="text-[10px] md:text-[11px] text-white/40 line-clamp-1">{tool.tag} · {tool.questions} · {tool.playTime}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-pink-400 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── SEO CONTENT ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-16">
          <h2 className="text-xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-8">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">The Complete Guide to Love Quizzes for Couples</span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-xs md:text-sm leading-relaxed text-white/50">
            <p className="text-sm md:text-base font-semibold text-white/80">What is a Love Language Quiz?</p>
            <p>A <strong className="text-white/80">love language quiz</strong> is a powerful tool that helps you discover how you and your partner best express and receive love. Based on Dr. Gary Chapman's bestselling 5 Love Languages framework—Words of Affirmation, Quality Time, Acts of Service, Gifts, and Physical Touch—our <strong className="text-white/80">free love language test</strong> reveals your primary love language and provides insights into your relationship dynamics.</p>

            <p className="text-sm md:text-base font-semibold text-white/80">Why Take a Love Quiz?</p>
            <ul className="space-y-2 pl-4 md:pl-6">
              {[
                "Discover how each partner prefers to give and receive love",
                "Reduce misunderstandings in how you express affection",
                "Deepen emotional intimacy through better communication",
                "Learn practical ways to make your partner feel valued",
                "Create more meaningful romantic gestures",
                "Build a stronger, more resilient partnership",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-pink-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid sm:grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-6">
              {[
                { title: "Words of Affirmation", desc: "Verbal expressions of love, appreciation, and encouragement. If this is your language, hearing 'I love you' and receiving compliments fills your emotional tank.", icon: "💬" },
                { title: "Quality Time", desc: "Undivided attention and meaningful presence. If this is your language, nothing says love like focused, one-on-one time together.", icon: "⏰" },
                { title: "Acts of Service", desc: "Actions speak louder than words. For you, love is expressed through helpful deeds—making coffee, running errands, fixing things around the house.", icon: "🛠️" },
                { title: "Physical Touch", desc: "Physical expressions of love—holding hands, hugging, kissing, and intimate connection. Touch is your primary love language.", icon: "🤗" },
              ].map((item, i) => (
                <div key={i} className="p-3 md:p-5 rounded-2xl md:rounded-3xl bg-pink-500/5 border border-pink-500/10">
                  <span className="text-xl md:text-2xl block mb-2 md:mb-3">{item.icon}</span>
                  <h4 className="text-xs md:text-sm font-bold text-white/80 mb-1 md:mb-2">{item.title}</h4>
                  <p className="text-[10px] md:text-xs text-white/40 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────── CTA ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[48px] bg-gradient-to-br from-pink-900/40 via-rose-900/30 to-pink-900/40 border border-pink-500/10 p-8 md:p-16 lg:p-20 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-pink-500/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-rose-500/5 blur-[120px] rounded-full" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="mb-4 md:mb-8 flex justify-center">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <BookHeart className="w-6 h-6 md:w-10 md:h-10 text-pink-400" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-6">
              Discover Your Love Language Today
            </h2>
            <p className="text-white/50 text-xs md:text-sm leading-relaxed font-medium mb-6 md:mb-10 max-w-7xl mx-auto px-2 md:px-0">
              Take our free Love Language Quiz and discover how you and your partner best express and receive love. Transform your relationship starting today.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
              <Link
                href="/love-tools/love-language-quiz"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(236,72,153,0.3)]"
              >
                Start Love Language Quiz <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </Link>
              <Link
                href="/love-tools"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white hover:scale-105"
              >
                Explore All Tools <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── INTERNAL LINKS ─────── */}
      <section className="border-t border-white/5 max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">Explore More LoveVerse</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {[
            { href: "/love-tools", title: "All Love Tools", desc: "Browse all relationship tests", icon: Heart },
            { href: "/love-games/couple-quiz", title: "Couple Quiz", desc: "Test how well you know your partner", icon: Heart },
            { href: "/love-games/love-calculator", title: "Love Calculator", desc: "Calculate your love percentage", icon: Sparkles },
            { href: "/love-tools/categories/compatibility-tests", title: "Compatibility Tests", desc: "Deep-dive compatibility assessments", icon: Sparkles },
            { href: "/love-tools/categories/relationship-health", title: "Relationship Health", desc: "Assess your relationship strength", icon: Shield },
            { href: "/love-tools/categories/compatibility-calculators", title: "Compatibility Calculators", desc: "Playful calculators for connection", icon: Compass },
          ].map((link, i) => {
            const IconComponent = link.icon;
            return (
              <Link
                key={i}
                href={link.href}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-500 hover:border-pink-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="mb-2 md:mb-3"><IconComponent className="w-5 h-5 md:w-8 md:h-8 text-pink-400/60 group-hover:text-pink-400 transition-colors" strokeWidth={1.5} /></div>
                <h3 className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{link.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-snug">{link.desc}</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-pink-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
                  Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

    </main>
  );
}