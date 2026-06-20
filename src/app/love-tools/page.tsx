import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import {
  ArrowRight,
  Heart,
  Sparkles,
  Star,
  Clock,
  TrendingUp,
  BarChart3,
  CheckCircle,
  AlertTriangle,
  BookHeart,
  Gem,
  MessageCircle,
  Flame,
  Shield,
  Users,
  Globe,
  HeartHandshake,
  ShieldCheck,
  MoonStar,
  Flag,
  Brain,
  Gamepad2,
  Search,
  Compass,
  Crown,
  Zap,
} from "lucide-react";
import { loveTools, categories, faqData } from "@/data/loveTools";

const iconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake className="w-6 h-6 sm:w-8 sm:h-8" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8" />,
  Sparkles: <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />,
  MoonStar: <MoonStar className="w-6 h-6 sm:w-8 sm:h-8" />,
  Flag: <Flag className="w-6 h-6 sm:w-8 sm:h-8" />,
  CheckCircle: <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8" />,
  AlertTriangle: <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8" />,
  Zap: <Zap className="w-6 h-6 sm:w-8 sm:h-8" />,
  Heart: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
  Star: <Star className="w-6 h-6 sm:w-8 sm:h-8" />,
  Brain: <Brain className="w-6 h-6 sm:w-8 sm:h-8" />,
  Gamepad2: <Gamepad2 className="w-6 h-6 sm:w-8 sm:h-8" />,
};

const catIconMap: Record<string, React.ReactNode> = {
  HeartHandshake: <HeartHandshake className="w-5 h-5 sm:w-7 sm:h-7" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 sm:w-7 sm:h-7" />,
  Sparkles: <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" />,
  MoonStar: <MoonStar className="w-5 h-5 sm:w-7 sm:h-7" />,
};

export const metadata: Metadata = {
  title: "Love Tools 2026 - Free Relationship Tests, Quizzes & Compatibility Calculators",
  description: "Explore free love tools including the Red Flag Test, Compatibility Test, Love Language Quiz, Zodiac Calculator, Attachment Style Test, Would You Rather & more.",
  keywords: [
    "love tools", "relationship tests", "compatibility test for couples",
    "red flag test", "green flag test", "toxic relationship test",
    "love bombing test", "love language quiz", "attachment style test",
    "would you rather couples", "zodiac compatibility calculator",
    "soulmate calculator", "free relationship tools",
  ],
};

export default function LoveToolsPage() {
  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781812029/resized_patrick-nguyen-Q5ZHf3jOW0c-unsplash_xfr82i.webp"
            alt="Love Tools & Relationship Tests"
            fill className="object-cover scale-105"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,168,31,0.08),transparent_60%)]" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
            <Sparkles className="w-3 h-3 text-amber-400 md:w-4 md:h-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-amber-300/80 md:text-xs font-medium">
              Premium Relationship Tools
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white via-white to-amber-200 bg-clip-text text-transparent">
              The Ultimate Collection
            </span>
            <br />
            <span className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-200 bg-clip-text text-transparent">
              of Love & Relationship Tools
            </span>
          </h1>

          <p className="max-w-7xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
            Free online relationship tests, compatibility assessments, love quizzes, and calculators designed to help you understand your relationship better and build a stronger connection.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
              Explore Tools
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
            >
              Browse Categories
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
            {[
              { value: "10+", label: "Love Tools" },
              { value: "4", label: "Categories" },
              { value: "2M+", label: "Tests Taken" },
              { value: "1M+", label: "Couples Helped" },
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

      {/* ─────── CATEGORY PILLS ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-12 md:py-20">
        <div className="text-center mb-8 md:mb-14">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Browse By Category</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Explore Categories</span>
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-2 md:gap-3">
          <div className="inline-flex items-center gap-1.5 md:gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-4 py-2 md:px-6 md:py-2.5 text-[10px] md:text-sm font-bold uppercase tracking-[0.05em] text-black shadow-lg">
            All Tools
          </div>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/love-tools/categories/${cat.id}`}
              className="inline-flex items-center gap-1.5 md:gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 md:px-6 md:py-2.5 text-[10px] md:text-sm font-bold uppercase tracking-[0.05em] text-white/70 backdrop-blur-xl transition-all duration-300 hover:bg-white/10 hover:text-white hover:border-amber-500/20"
            >
              {catIconMap[cat.icon]}
              {cat.title}
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── TOOLS GRID ─────── */}
      <section id="collection" className="max-w-7xl mx-auto px-5 pb-8 md:pb-20">
        <div className="text-center mb-8 md:mb-16">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Explore Experiences</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">
              All Love Tools
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Choose from our collection of relationship tests, quizzes, calculators and games
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
          {loveTools.map((tool, i) => (
            <Link
              key={i}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
            >
              <div className="relative p-4 md:p-6">
                <div className={`absolute top-3 md:top-4 right-3 md:right-4 z-10 px-2 py-1 rounded-full bg-gradient-to-r ${tool.gradient} text-white text-[8px] md:text-[10px] font-bold tracking-[0.1em] uppercase shadow`}>
                  {tool.tag}
                </div>
                <div className="mb-3 md:mb-4 mt-6 md:mt-8 text-amber-400/80 group-hover:text-amber-400 transition-colors">
                  {iconMap[tool.icon]}
                </div>
                <h3 className="text-sm md:text-xl font-bold text-white/90 mb-1.5 md:mb-2 group-hover:text-white transition-colors">{tool.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-relaxed mb-3 md:mb-4 line-clamp-2">{tool.description}</p>
                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4 text-[9px] md:text-[10px] text-white/30 font-semibold">
                  <span className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" strokeWidth={2} />{tool.playTime}</span>
                  <span className="flex items-center gap-1"><BarChart3 className="w-2.5 h-2.5" strokeWidth={2} />{tool.questions}</span>
                  <span className="flex items-center gap-1"><TrendingUp className="w-2.5 h-2.5" strokeWidth={2} />{tool.popularity}</span>
                </div>
                <div className="inline-flex items-center gap-1 text-amber-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Take Test <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── CATEGORY SHOWCASE ─────── */}
      <section id="categories" className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-amber-500/80 font-medium mb-3">Curated For You</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Explore by Category</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {categories.map((cat) => {
            const catTools = loveTools.filter((t) => t.category === cat.id);
            return (
              <Link
                key={cat.id}
                href={`/love-tools/categories/${cat.id}`}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.03] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.06] hover:-translate-y-0.5"
              >
                <div className="text-amber-400/60 group-hover:text-amber-400 transition-colors mb-2 md:mb-3">{catIconMap[cat.icon]}</div>
                <h3 className="text-xs md:text-lg font-bold text-white/80 group-hover:text-white transition-colors mb-1">{cat.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-snug mb-2">{cat.description}</p>
                <p className="text-[10px] md:text-[11px] font-bold text-amber-400/80">{catTools.length} {catTools.length === 1 ? "Tool" : "Tools"}</p>
                <div className="mt-2 inline-flex items-center gap-1 text-amber-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all">
                  Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ─────── SEO CONTENT + FAQ ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-14">
          <h2 className="text-xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-8">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Best Free Love Tools & Relationship Tests for Couples</span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-xs md:text-sm leading-relaxed text-white/50">
            <p><strong className="text-white/80">LoveVerse</strong> offers the most comprehensive collection of <strong className="text-white/80">free love tools</strong> including compatibility tests, love language quizzes, red flag assessments, attachment style tests, zodiac compatibility calculators, and fun couple games like Would You Rather. All designed to help you understand your relationship better.</p>
            <p>Looking for a <strong className="text-white/80">free relationship compatibility test</strong>? Try our comprehensive Relationship Compatibility Test. Take the <strong className="text-white/80">Attachment Style Test</strong> to discover your relationship patterns, or play <strong className="text-white/80">Would You Rather Couples Edition</strong> for a fun date night activity.</p>
          </div>

          {/* FAQ */}
          <div className="mt-8 md:mt-14 pt-6 md:pt-10 border-t border-white/5">
            <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight mb-6 md:mb-10">
              <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Frequently Asked Questions</span>
            </h3>
            <div className="space-y-3 md:space-y-4">
              {faqData.map((faq, i) => (
                <details
                  key={i}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-300 hover:border-amber-500/10 open:bg-white/[0.04]"
                >
                  <summary className="flex cursor-pointer items-center justify-between text-xs md:text-base font-semibold text-white/70 group-open:text-white">
                    <span>{faq.question}</span>
                    <span className="ml-3 md:ml-4 text-base md:text-lg text-amber-400 transition-transform duration-300 group-open:rotate-45">+</span>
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

      {/* ─────── CTA ─────── */}
      <section className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[40px] bg-gradient-to-br from-amber-900/40 via-rose-900/30 to-amber-900/40 border border-amber-500/10 p-8 md:p-16 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-amber-500/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-rose-500/5 blur-[120px] rounded-full" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-4">Ready to Start?</h2>
            <p className="text-white/50 text-xs md:text-sm font-medium mb-6 md:mb-8 max-w-7xl mx-auto">Choose a love tool and start discovering more about your relationship today.</p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
              <Link
                href="/love-tools/relationship-compatibility-test"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 px-5 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(251,168,31,0.3)]"
              >
                Compatibility Test <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </Link>
              <Link
                href="/love-tools/love-language-quiz"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white hover:scale-105"
              >
                Love Language Quiz <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── RELATED GUIDES ─────── */}
      <section className="border-t border-white/5 max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent">Related Guides</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {[
            { href: "/love-games/couple-quiz", icon: Heart, title: "Couple Quiz", desc: "Test how well you know your partner with our fun couple quiz challenge." },
            { href: "/love-games/love-calculator", icon: Sparkles, title: "Love Calculator", desc: "Calculate your love percentage and discover romantic compatibility." },
            { href: "/date-ideas", icon: Heart, title: "Date Ideas", desc: "Explore 150+ curated romantic date ideas for every mood and budget." },
            { href: "/proposal-ideas", icon: Gem, title: "Proposal Ideas", desc: "Creative and romantic ways to pop the question and start your forever." },
            { href: "/gifts", icon: Star, title: "Gifts For Couples", desc: "Thoughtful gifts and surprise ideas for every occasion and budget." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-8 transition-all duration-300 hover:border-amber-500/10 hover:bg-white/[0.04]">
                <Icon className="w-5 h-5 md:w-8 md:h-8 text-amber-400/60 group-hover:text-amber-400 transition-colors" strokeWidth={1.5} />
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