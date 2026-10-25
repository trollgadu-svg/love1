"use client";

import Link from "next/link";
import {
  Heart,
  Sparkles,
  ArrowRight,
  Star,
  Shield,
  CheckCircle2,
  Smartphone,
  Target,
  AlertTriangle,
  Brain,
  MessageCircle,
} from "lucide-react";

const featuredTools = [
  {
    icon: Heart,
    title: "Love Calculator",
    description:
      "Discover your romantic compatibility score instantly and generate beautiful shareable results.",
    href: "/love-games/love-calculator",
    tag: "Most Popular",
    tagColor: "from-pink-500 to-rose-500",
    gradient: "from-pink-500/20 via-rose-500/10 to-transparent",
  },
  {
    icon: Sparkles,
    title: "Zodiac Compatibility",
    description:
      "Analyze zodiac signs, birth dates and relationship chemistry with detailed compatibility insights.",
    href: "/love-tools/zodiac-compatibility-calculator",
    tag: "Astrology Based",
    tagColor: "from-violet-500 to-fuchsia-500",
    gradient: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
  },
];

const toolCards = [
  {
    icon: Star,
    title: "Soulmate Calculator",
    description:
      "Find your soulmate connection score and explore deeper compatibility insights.",
    href: "/love-tools/soulmate-calculator",
  },
  {
    icon: Target,
    title: "Relationship Compatibility Test",
    description:
      "Measure communication, trust, values and emotional connection.",
    href: "/love-tools/relationship-compatibility-test",
  },
  {
    icon: MessageCircle,
    title: "Love Language Quiz",
    description:
      "Discover how you and your partner express and receive love.",
    href: "/love-tools/love-language-quiz",
  },
  {
    icon: CheckCircle2,
    title: "Green Flag Test",
    description:
      "Identify healthy relationship patterns and positive emotional signals.",
    href: "/love-tools/green-flag-test",
  },
  {
    icon: AlertTriangle,
    title: "Red Flag Test",
    description:
      "Spot warning signs and relationship risks before they become problems.",
    href: "/love-tools/red-flag-test",
  },
  {
    icon: Brain,
    title: "Love Bombing Test",
    description:
      "Recognize manipulation patterns and understand emotional attachment behaviors.",
    href: "/love-tools/love-bombing-test",
  },
];

const stats = [
  { value: "20+", label: "Relationship Topics" },
  { value: "43", label: "Message Collections" },
  { value: "22", label: "Quote Collections" },
  { value: "18", label: "Love Letter Collections" },
];

const trustReasons = [
  {
    icon: Heart,
    title: "Instant Results",
    description: "Get your compatibility insights in seconds, not minutes.",
  },
  {
    icon: Shield,
    title: "Scientific Assessments",
    description: "Based on relationship psychology and compatibility research.",
  },
  {
    icon: Star,
    title: "Beautiful Shareable Reports",
    description: "Share your results with stunning visual layouts.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly Experience",
    description: "Optimized for every device, anywhere you go.",
  },
];

export default function RelationshipToolsSection() {
  return (
    <section className="relative overflow-hidden bg-[#070B14] py-10 sm:py-14 lg:py-16">
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-pink-500/20 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== HEADER ===== */}
        <div className="text-center mb-10 md:mb-24">
          {/* BADGE */}
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 md:px-5 md:py-2 rounded-full bg-pink-500/10 border border-pink-500/20 backdrop-blur-xl">
              <Heart className="w-3 h-3 md:w-3.5 md:h-3.5 text-pink-400 fill-pink-400" />
              <span className="text-[10px] md:text-xs font-black tracking-[0.2em] uppercase text-pink-300">
                Premium Relationship Tools
              </span>
            </div>
          </div>

          {/* GRADIENT HEADING - compact on mobile */}
          <h2 className="text-[32px] sm:text-[50px] lg:text-[70px] xl:text-[86px] leading-[1.0] sm:leading-[0.88] tracking-[-2px] sm:tracking-[-4px] lg:tracking-[-6px] font-black mb-5 md:mb-8">
            <span className="text-white">Relationship Tools</span>
            <span className="block bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
              Built For Modern Love
            </span>
          </h2>

          {/* SUBTITLE - shorter on mobile */}
          <p className="text-white/60 text-[13px] sm:text-[18px] lg:text-[20px] leading-[1.6] sm:leading-[1.9] max-w-6xl mx-auto font-medium px-2 sm:px-0">
            Discover compatibility insights, relationship assessments,
            and romantic connection tools trusted by couples.
          </p>
          <div className="mt-4">
            <Link href="/love-tools" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 hover:bg-white/10 transition">
              Explore Tools
            </Link>
          </div>
        </div>

        {/* ===== FEATURED TOOLS (2 COLUMN HERO CARDS) - compact on mobile ===== */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
          {featuredTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <Link
                key={index}
                href={tool.href}
                className="group relative overflow-hidden rounded-[24px] md:rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-2xl p-5 sm:p-8 md:p-10 transition-all duration-500 hover:-translate-y-2 hover:border-pink-400/40 hover:shadow-[0_20px_60px_rgba(255,105,180,0.15)]"
              >
                {/* GRADIENT OVERLAY */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tool.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />

                <div className="relative z-10">
                  {/* ICON - smaller on mobile */}
                  <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-3 md:mb-6">
                    <Icon className="w-5 h-5 md:w-8 md:h-8 text-pink-300" />
                  </div>

                  {/* TAG */}
                  <div
                    className={`inline-flex items-center px-2.5 py-0.5 md:px-3 md:py-1 rounded-full bg-gradient-to-r ${tool.tagColor} text-white text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] mb-2 md:mb-4`}
                  >
                    {tool.tag}
                  </div>

                  {/* TITLE - compact */}
                  <h3 className="text-white text-[18px] sm:text-[26px] md:text-[30px] font-extrabold leading-tight mb-1.5 md:mb-3">
                    {tool.title}
                  </h3>

                  {/* DESCRIPTION - shorter on mobile */}
                  <p className="text-white/60 text-[12px] md:text-[14px] leading-[1.5] md:leading-[1.8] mb-3 md:mb-6 max-w-md line-clamp-2 md:line-clamp-none">
                    {tool.description}
                  </p>

                  {/* CTA */}
                  <div className="inline-flex items-center gap-1.5 md:gap-2 text-pink-400 font-semibold text-xs md:text-sm group/link">
                    Calculate Love →
                    <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover/link:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ===== TOOL GRID (6 CARDS) - compact on mobile ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 mb-12 md:mb-28">
          {toolCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Link
                key={index}
                href={card.href}
                className="group relative overflow-hidden rounded-[20px] md:rounded-[32px] border border-white/10 bg-white/[0.05] backdrop-blur-2xl p-4 sm:p-6 md:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-pink-400/40 hover:shadow-[0_20px_60px_rgba(255,105,180,0.15)]"
              >
                {/* ICON - smaller */}
                <div className="w-9 h-9 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-3 md:mb-5">
                  <Icon className="w-4 h-4 md:w-6 md:h-6 text-pink-300" />
                </div>

                {/* TITLE */}
                <h3 className="text-white text-[14px] md:text-[20px] font-extrabold leading-tight mb-1.5 md:mb-3">
                  {card.title}
                </h3>

                {/* DESCRIPTION - concise on mobile */}
                <p className="text-white/50 text-[11px] md:text-[13px] leading-[1.4] md:leading-[1.8] mb-3 md:mb-5 line-clamp-2 md:line-clamp-none">
                  {card.description}
                </p>

                {/* CTA */}
                <div className="inline-flex items-center gap-1.5 md:gap-2 text-pink-400/80 font-semibold text-[10px] md:text-xs group/link">
                  Learn More
                  <ArrowRight className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* ===== STATS STRIP - compact on mobile ===== */}
        <div className="mb-12 md:mb-28">
          <div className="rounded-[20px] md:rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl px-4 py-5 md:px-6 md:py-10">
            <div className="grid grid-cols-4 md:grid-cols-4 gap-2 md:gap-6 text-center">
              {stats.map((item, index) => (
                <div key={index}>
                  <h3 className="text-[16px] sm:text-[22px] md:text-[36px] leading-none font-black bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-0.5 md:mb-2">
                    {item.value}
                  </h3>
                  <p className="text-white/50 text-[9px] sm:text-[11px] md:text-sm font-medium leading-tight">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===== TRUST SECTION - compact on mobile ===== */}
        <div className="text-center mb-14 md:mb-28">
          {/* TITLE */}
          <h3 className="text-[22px] sm:text-[40px] lg:text-[52px] leading-[1.1] md:leading-[1.05] tracking-[-1px] md:tracking-[-2px] font-black text-white mb-8 md:mb-16">
            Why Couples Love{" "}
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              LoveVerse
            </span>
          </h3>

          {/* TRUST CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {trustReasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  className="rounded-[16px] md:rounded-[24px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-4 sm:p-5 md:p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-pink-400/30"
                >
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3 md:mb-5">
                    <Icon className="w-5 h-5 md:w-7 md:h-7 text-pink-300" />
                  </div>
                  <h4 className="text-white text-[12px] sm:text-[14px] md:text-[17px] font-extrabold mb-1 md:mb-2">
                    {reason.title}
                  </h4>
                  <p className="text-white/50 text-[10px] sm:text-[11px] md:text-[13px] leading-[1.4] md:leading-[1.8]">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== SEO CONTENT BLOCK - compact on mobile ===== */}
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-14">
          {/* BLOCK 1 */}
          <div className="text-center">
            <h2 className="text-[16px] sm:text-[22px] md:text-[28px] lg:text-[36px] font-black text-white leading-[1.2] tracking-[-0.5px] md:tracking-[-1px] mb-3 md:mb-6">
              Best Online Love & Relationship Tools
            </h2>
            <p className="text-white/50 text-[11px] sm:text-[13px] md:text-[15px] lg:text-[16px] leading-[1.5] md:leading-[1.9] max-w-6xl mx-auto">
              LoveVerse offers one of the largest collections of online relationship tools including{" "}
              <Link href="/love-games/love-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                compatibility calculators
              </Link>
              ,{" "}
              <Link href="/love-tools/soulmate-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                soulmate tests
              </Link>
              ,{" "}
              <Link href="/love-tools/love-language-quiz" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                love language assessments
              </Link>
              ,{" "}
              <Link href="/love-tools/zodiac-compatibility-calculator" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                zodiac matching tools
              </Link>{" "}
              and{" "}
              <Link href="/love-tools/relationship-compatibility-test" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                relationship health evaluations
              </Link>
              . Whether you're exploring a new relationship or strengthening a long-term connection, our tools provide engaging and insightful experiences designed for modern couples.
            </p>
          </div>

          {/* BLOCK 2 */}
          <div className="text-center">
            <h2 className="text-[16px] sm:text-[22px] md:text-[28px] lg:text-[36px] font-black text-white leading-[1.2] tracking-[-0.5px] md:tracking-[-1px] mb-3 md:mb-6">
              Popular Relationship Compatibility Tests
            </h2>
            <p className="text-white/50 text-[11px] sm:text-[13px] md:text-[15px] lg:text-[16px] leading-[1.5] md:leading-[1.9] max-w-6xl mx-auto">
              Our compatibility tools analyze communication styles, emotional connection, trust levels, romantic preferences and relationship patterns. Millions of users use LoveVerse to better understand their relationships and discover meaningful insights. Explore our{" "}
              <Link href="/love-tools/green-flag-test" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                Green Flag Test
              </Link>
              ,{" "}
              <Link href="/love-tools/red-flag-test" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                Red Flag Test
              </Link>
              , and{" "}
              <Link href="/love-tools/love-bombing-test" className="text-pink-400 hover:text-pink-300 underline underline-offset-2">
                Love Bombing Test
              </Link>{" "}
              to gain deeper insights into your relationship dynamics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}