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
  Shield,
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
  AlertTriangle,
  ShieldAlert,
  Search,
  ArrowLeft,
} from "lucide-react";
import { loveTools } from "@/data/loveTools";

export const metadata: Metadata = {
  title: "Relationship Health Tests - Free Relationship Assessments for Couples 2026 | LoveVerse",
  description: "Take free relationship health tests including Red Flag Test, Green Flag Test, Toxic Relationship Test, and Love Bombing Test. Assess your relationship strength and identify patterns. Used by 500K+ couples.",
  keywords: [
    "relationship health test",
    "red flag test",
    "green flag test",
    "toxic relationship test",
    "love bombing test",
    "relationship assessment",
    "healthy relationship test",
    "relationship evaluation",
    "couple health check",
    "relationship warning signs",
    "relationship patterns test",
    "free relationship assessment",
    "relationship strength test",
    "relationship health check",
    "healthy relationship quiz",
    "relationship red flags",
    "relationship green flags",
    "emotional health test",
    "trust assessment",
    "relationship safety test",
  ],
  openGraph: {
    title: "Relationship Health Tests - Free Relationship Assessments for Couples | LoveVerse",
    description: "Take free relationship health tests including Red Flag Test, Green Flag Test, Toxic Relationship Test, and Love Bombing Test. Assess your relationship strength.",
    url: "https://myloveverse.com/love-tools/categories/relationship-health",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "https://myloveverse.com/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Relationship Health Tests",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Relationship Health Tests - Free Relationship Assessments",
    description: "Take free relationship health tests. Assess your relationship strength and identify patterns.",
    images: ["https://myloveverse.com/og/love-tools.jpg"],
  },
};

export default function RelationshipHealthPage() {
  const catTools = loveTools.filter((t) => t.category === "relationship-health");

  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807068/joel-overbeck-fGPGd9PFd3w-unsplash_zooupa.jpg"
            alt="Relationship Health Tests"
            fill className="object-cover scale-105"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.08),transparent_60%)]" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
            <Sparkles className="w-3 h-3 text-emerald-400 md:w-4 md:h-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-emerald-300/80 md:text-xs font-medium">
              LoveVerse Collection 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white via-white to-emerald-200 bg-clip-text text-transparent">
              Relationship Health
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-300 via-teal-300 to-emerald-200 bg-clip-text text-transparent">
              Tests & Assessments
            </span>
          </h1>

          <p className="max-w-7xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-10">
            Assess the strength of your relationship, identify healthy patterns, recognize warning signs, and discover areas for growth across emotional health, trust, and communication.
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
              Explore Assessments
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#why"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
            >
              Why It Matters
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
            {[
              { value: "500K+", label: "Tests Completed" },
              { value: "350K+", label: "Couples Helped" },
              { value: "100+", label: "Countries" },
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
            <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-emerald-400/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ─────── TOOLS SECTION ─────── */}
      <section id="collection" className="max-w-7xl mx-auto px-5 pb-8 md:pb-20">
        <div className="text-center mb-8 md:mb-16">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">Curated Assessments</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
              Available Health Assessments
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Each assessment is professionally designed to evaluate specific aspects of your relationship health and provide meaningful, actionable guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {catTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-emerald-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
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
                  <span className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-2xl md:text-3xl shadow-sm group-hover:scale-110 transition-transform duration-500">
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
                <div className="inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Take Health Test <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── WHY HEALTH MATTERS ─────── */}
      <section id="why" className="max-w-7xl mx-auto px-5 py-8 md:py-16">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">Deep Dive</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">Why Health Checks Matter</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          {/* Feature block */}
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-emerald-900/40 via-teal-900/30 to-emerald-900/40 border border-emerald-500/10 p-5 md:p-10 lg:p-14">
            <div className="absolute top-0 right-0 w-40 h-40 md:w-60 md:h-60 bg-emerald-500/5 blur-[80px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 md:w-40 md:h-40 bg-teal-500/5 blur-[60px] rounded-full" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.12em] mb-4 md:mb-6">
                <Shield className="w-3 h-3 md:w-3.5 md:h-3.5" />Why It Matters
              </div>
              <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight text-white mb-4 md:mb-6">Regular health checks help you build a stronger partnership</h3>
              <div className="space-y-3 md:space-y-4 text-xs md:text-sm leading-relaxed text-white/50">
                <p>Regular relationship health assessments help you recognize patterns, celebrate strengths, and address concerns before they become serious issues.</p>
                <p>Our assessments cover warning signs, positive indicators, toxic patterns, and manipulation tactics—giving you a comprehensive picture of your relationship dynamics.</p>
              </div>
              <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { value: "4/5", label: "Couples Recommend" },
                  { value: "85%", label: "Found Clarity" },
                  { value: "72%", label: "Took Action" },
                  { value: "91%", label: "Felt Heard" },
                ].map((item, i) => (
                  <div key={i} className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                    <p className="text-xl md:text-2xl font-black text-white">{item.value}</p>
                    <p className="text-[10px] md:text-xs text-white/40 font-semibold mt-1">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Key Dimensions */}
          <div className="space-y-3 md:space-y-4">
            <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-6">
              <h4 className="text-sm md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 md:w-5 md:h-5 text-emerald-400" /> Key Dimensions Analyzed
              </h4>
              <ul className="space-y-2 md:space-y-3">
                {[
                  { title: "Communication", desc: "How openly and effectively you communicate" },
                  { title: "Trust & Security", desc: "Foundation of reliability and emotional safety" },
                  { title: "Respect & Boundaries", desc: "Mutual regard and healthy limits" },
                  { title: "Emotional Health", desc: "Safety, support, and emotional well-being" },
                  { title: "Control Dynamics", desc: "Autonomy, independence, and equality" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-2.5 h-2.5 md:w-3 md:h-3 text-emerald-400" strokeWidth={3} />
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
                className="block rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-4 transition-all duration-500 hover:border-emerald-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-xl md:text-2xl">{tool.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs md:text-sm font-bold text-white/80 truncate">{tool.title}</h4>
                    <p className="text-[10px] md:text-[11px] text-white/40 line-clamp-1">{tool.tag} · {tool.questions} · {tool.playTime}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400 shrink-0 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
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
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">The Complete Guide to Relationship Health Tests for Couples</span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-xs md:text-sm leading-relaxed text-white/50">
            <p className="text-sm md:text-base font-semibold text-white/80">What is a Relationship Health Test?</p>
            <p>
              A <strong className="text-white/80">relationship health test</strong> is a comprehensive assessment designed to evaluate the overall well-being of your partnership. Unlike simple compatibility quizzes, our <strong className="text-white/80">free relationship health assessments</strong> examine multiple dimensions of your relationship—communication, trust, respect, emotional health, control dynamics, and conflict resolution.
            </p>

            <p className="text-sm md:text-base font-semibold text-white/80">Why Regular Health Checks Matter</p>
            <ul className="space-y-2 pl-4 md:pl-6">
              {[
                "Recognize healthy patterns you can celebrate and nurture",
                "Identify potential warning signs before they escalate",
                "Validate your feelings and experiences in the relationship",
                "Gain clarity on what's working and what needs attention",
                "Receive personalized guidance for improving your partnership",
                "Track your relationship's growth over time",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid sm:grid-cols-2 gap-3 md:gap-4 mt-4 md:mt-6">
              {[
                { title: "Red Flag Test", desc: "Identifies warning signs of unhealthy patterns including control, dishonesty, disrespect, and emotional manipulation across 7 essential categories.", icon: "🚩" },
                { title: "Green Flag Test", desc: "Celebrates healthy relationship patterns. Assesses positive indicators like trust, respect, emotional support, and growth mindset.", icon: "✅" },
                { title: "Toxic Relationship Test", desc: "Evaluates 8 critical dimensions including manipulation, control, verbal abuse, gaslighting, codependency, and isolation.", icon: "⚠️" },
                { title: "Love Bombing Test", desc: "Helps distinguish genuine romance from manipulation. Identifies intensity, speed, isolation, and control patterns.", icon: "💥" },
              ].map((item, i) => (
                <div key={i} className="p-3 md:p-5 rounded-2xl md:rounded-3xl bg-emerald-500/5 border border-emerald-500/10">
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
        <div className="relative overflow-hidden rounded-3xl md:rounded-[48px] bg-gradient-to-br from-emerald-900/40 via-teal-900/30 to-emerald-900/40 border border-emerald-500/10 p-8 md:p-16 lg:p-20 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-emerald-500/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-teal-500/5 blur-[120px] rounded-full" />
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="mb-4 md:mb-8 flex justify-center">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Shield className="w-6 h-6 md:w-10 md:h-10 text-emerald-400" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-6">
              Check Your Relationship Health Today
            </h2>
            <p className="text-white/50 text-xs md:text-sm leading-relaxed font-medium mb-6 md:mb-10 max-w-7xl mx-auto px-2 md:px-0">
              Take our comprehensive relationship health assessment and discover the true state of your partnership. Free, private, and designed by relationship experts.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
              <Link
                href="/love-tools/red-flag-test"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]"
              >
                Start Red Flag Test <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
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
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">Explore More LoveVerse</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {[
            { href: "/love-tools", title: "All Love Tools", desc: "Browse all relationship tests", icon: Heart },
            { href: "/love-games/couple-quiz", title: "Couple Quiz", desc: "Test how well you know your partner", icon: Heart },
            { href: "/love-games/love-calculator", title: "Love Calculator", desc: "Calculate your love percentage", icon: Sparkles },
            { href: "/love-tools/categories/compatibility-tests", title: "Compatibility Tests", desc: "Deep-dive compatibility assessments", icon: Sparkles },
            { href: "/love-tools/categories/quizzes", title: "Love Quizzes", desc: "Fun quizzes to learn about each other", icon: Gem },
            { href: "/love-tools/categories/compatibility-calculators", title: "Compatibility Calculators", desc: "Playful calculators for connection", icon: Compass },
          ].map((link, i) => {
            const IconComponent = link.icon;
            return (
              <Link
                key={i}
                href={link.href}
                className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-500 hover:border-emerald-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
              >
                <div className="mb-2 md:mb-3"><IconComponent className="w-5 h-5 md:w-8 md:h-8 text-emerald-400/60 group-hover:text-emerald-400 transition-colors" strokeWidth={1.5} /></div>
                <h3 className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{link.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-snug">{link.desc}</p>
                <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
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