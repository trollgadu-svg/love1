import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import {
  ArrowRight,
  Heart,
  Sparkles,
  Clock,
  TrendingUp,
  BarChart3,
  Shield,
  BookHeart,
  MessageCircle,
  CheckCircle,
  Users,
  Award,
  Brain,
  Compass,
  Zap,
  Lock,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { loveTools } from "@/data/loveTools";
import {
  collectionPageSchema,
  faqPageSchema,
  breadcrumbSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema-utils";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "Free Relationship Compatibility Test | Couple Quiz | LoveVerse",
  description: "Take free relationship health tests including Red Flag Test, Green Flag Test, Toxic Relationship Test, and Love Bombing Test. Assess communication, trust, emotional safety, and overall relationship wellbeing. Free, instant, and private.",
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
    title: "Relationship Health Tests | Free Healthy Relationship Quizzes | LoveVerse",
    description: "Take free relationship health tests including Red Flag Test, Green Flag Test, Toxic Relationship Test, and Love Bombing Test. Assess communication, trust, emotional safety, and overall relationship wellbeing.",
    url: "https://www.myloveverse.com/love-tools/categories/relationship-health",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "https://www.myloveverse.com/og/love-tools.jpg",
        width: 1200,
        height: 630,
        alt: "LoveVerse Relationship Health Tests — Free healthy relationship quizzes and assessments",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Relationship Compatibility Test | Couple Quiz | LoveVerse",
    description: "Take free relationship health tests. Assess communication, trust, emotional safety, and overall relationship wellbeing.",
    images: ["https://www.myloveverse.com/og/love-tools.jpg"],
  },
  alternates: {
    canonical: "https://www.myloveverse.com/love-tools/categories/relationship-health",
  },
};

const faqItems = [
  {
    question: "What is a relationship health test?",
    answer: "A relationship health test is a structured assessment designed to evaluate the overall well-being of your partnership across multiple dimensions including communication, trust, emotional safety, respect, boundaries, and control dynamics. Unlike casual quizzes, these tests provide personalized insights to help you understand your relationship patterns."
  },
  {
    question: "Are these tests accurate?",
    answer: "LoveVerse relationship health tests are designed using established relationship psychology frameworks and reviewed by our editorial team. They provide valuable self-reflection and awareness, but are not clinical diagnostic tools. Use them as conversation starters and growth guides, not definitive judgments."
  },
  {
    question: "Can married couples take them?",
    answer: "Absolutely. Our relationship health tests are designed for couples at any stage — dating, engaged, married, or in long-term partnerships. Married couples often find the assessments especially valuable for checking in on the health of their relationship beyond daily routines."
  },
  {
    question: "Are they free?",
    answer: "Yes, all LoveVerse relationship health tests are completely free with no hidden charges, subscriptions, or sign-ups required. Simply visit and start any test instantly."
  },
  {
    question: "Do you save my answers?",
    answer: "Your privacy matters. All test results are processed locally in your browser and are not stored on our servers. Your answers remain private and are never shared with third parties."
  },
  {
    question: "Which test should I take first?",
    answer: "Start with the Red Flag Test for a broad assessment of warning signs across 7 essential categories. Then explore the Green Flag Test to celebrate healthy patterns, the Toxic Relationship Test for deeper evaluation, and the Love Bombing Test to distinguish genuine romance from manipulation."
  },
];

const relatedArticles = [
  { title: "Signs of a Healthy Relationship", href: "/relationship-advice/signs-of-a-healthy-relationship" },
  { title: "How to Build Trust in a Relationship", href: "/relationship-advice/trust" },
  { title: "Relationship Red Flags You Shouldn't Ignore", href: "/relationship-advice/relationship-red-flags" },
  { title: "Healthy Communication in Relationships", href: "/relationship-advice/communication" },
  { title: "Love Bombing Explained — What to Watch For", href: "/relationship-advice/love-bombing-explained" },
];

export default function RelationshipHealthPage() {
  const catTools = loveTools.filter((t) => t.category === "relationship-health");
  const SITE_URL = "https://www.myloveverse.com";

  const relationshipToolItems = [
    { name: "Green Flag Test", url: "/love-tools/green-flag-test", description: "Celebrates healthy relationship patterns — trust, respect, emotional support, and growth mindset." },
    { name: "Red Flag Test", url: "/love-tools/red-flag-test", description: "Identifies warning signs including control, dishonesty, disrespect, and emotional manipulation across 7 categories." },
    { name: "Toxic Relationship Test", url: "/love-tools/toxic-relationship-test", description: "Evaluates 8 critical dimensions including manipulation, control, verbal abuse, gaslighting, and codependency." },
    { name: "Love Bombing Test", url: "/love-tools/love-bombing-test", description: "Distinguishes genuine romance from manipulation by identifying intensity, speed, isolation, and control patterns." },
    { name: "Attachment Style Test", url: "/attachment-style-test", description: "Understand how your attachment style shapes your relationship patterns and emotional connections." },
    { name: "Relationship Readiness Test", url: "/love-tools/relationship-readiness-test", description: "Assess whether you are emotionally prepared for a committed, healthy relationship." },
  ];

  const schemaData = [
    organizationSchema(),
    websiteSchema(),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Relationship Health Tests | Free Healthy Relationship Quizzes",
      description: "Take free relationship health tests including Red Flag Test, Green Flag Test, Toxic Relationship Test, and Love Bombing Test. Assess communication, trust, emotional safety, and overall relationship wellbeing.",
      url: `${SITE_URL}/love-tools/categories/relationship-health`,
      datePublished: "2026-01-15",
      dateModified: "2026-07-13",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".speakable-content"],
      },
    },
    collectionPageSchema({
      name: "Relationship Health Tests",
      description: "Free relationship health assessments, tests, and quizzes to evaluate communication, trust, emotional safety, and overall relationship wellbeing.",
      url: "/love-tools/categories/relationship-health",
    }),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Relationship Health Tests Collection",
      description: "Free relationship health tests and assessments for couples.",
      url: `${SITE_URL}/love-tools/categories/relationship-health`,
      numberOfItems: relationshipToolItems.length,
      itemListOrder: "http://schema.org/ItemListOrderAscending",
      itemListElement: relationshipToolItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        description: item.description,
        url: `${SITE_URL}${item.url}`,
      })),
    },
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Love Tools", url: "/love-tools" },
      { name: "Relationship Health", url: "/love-tools/categories/relationship-health" },
    ]),
    faqPageSchema(faqItems.map((f) => ({ question: f.question, answer: f.answer }))),
  ];

  return (
    <main className="bg-[#0a0a0f] text-white overflow-x-hidden">

      {/* ─────── SCHEMA ─────── */}
      {schemaData.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* ─────── VISIBLE BREADCRUMBS ─────── */}
      <nav className="max-w-6xl mx-auto px-5 pt-4 md:pt-6" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-[10px] md:text-xs text-white/40 font-medium">
          <li>
            <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
          </li>
          <li className="text-white/20"><ChevronRight className="w-3 h-3" strokeWidth={2} /></li>
          <li>
            <Link href="/love-tools" className="hover:text-emerald-400 transition-colors">Love Tools</Link>
          </li>
          <li className="text-white/20"><ChevronRight className="w-3 h-3" strokeWidth={2} /></li>
          <li className="text-white/60" aria-current="page">Relationship Health</li>
        </ol>
      </nav>

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" aria-label="Relationship Health Tests Hero">
        <div className="absolute inset-0">
          <Image
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807068/joel-overbeck-fGPGd9PFd3w-unsplash_zooupa.jpg"
            alt="Relationship Health Tests — Free relationship assessments for couples"
            fill
            className="object-cover scale-105"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.08),transparent_60%)]" />

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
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

          <p className="speakable-content max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-4 md:mb-6">
            Free relationship evaluation tools to check your partnership's wellbeing and gain clarity on what's working.
          </p>

          {/* Trust badges — mentioned once near top */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-5 mb-6 md:mb-8">
            {[
              { icon: CheckCircle, label: "Free Forever" },
              { icon: Zap, label: "Instant Results" },
              { icon: Lock, label: "No Signup Required" },
              { icon: Award, label: "Expert Designed" },
            ].map((badge) => {
              const Icon = badge.icon;
              return (
                <div key={badge.label} className="flex items-center gap-1.5 text-[10px] md:text-xs text-emerald-400/80 font-semibold uppercase tracking-wider">
                  <Icon className="w-3 h-3 md:w-3.5 md:h-3.5" strokeWidth={2.5} />
                  {badge.label}
                </div>
              );
            })}
          </div>

          {/* Hero CTA (#1 of 3) */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]"
              aria-label="Explore all relationship health assessments"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
              Explore Assessments
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#why"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
              aria-label="Learn why relationship health checks matter"
            >
              Why It Matters
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
            {[
              { icon: CheckCircle, count: `${catTools.length}`, label: "Health Tests" },
              { icon: Clock, count: "3-8 min", label: "Average Completion" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 mb-2 mx-auto">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm md:text-base font-bold text-white/90">{stat.count}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-0.5 font-semibold">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Scroll indicator */}
          <div className="mt-10 md:mt-20 flex flex-col items-center animate-bounce" aria-hidden="true">
            <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-emerald-400/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ─────── WHAT YOU'LL DISCOVER ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-12" aria-label="What you'll discover with relationship health tests">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">What You'll Discover</p>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight mb-3">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
              Understand Your Relationship Better
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Our couple assessments help partners at any stage gain clarity on what's working and what needs attention.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-3 md:gap-4">
          {[
            { icon: Heart, title: "Your Strengths & Warning Signs", desc: "Identify healthy patterns to celebrate and red flags to address before they escalate." },
            { icon: Clock, title: "Quick, Actionable Insights", desc: "Most tests take 3–8 minutes with instant results and a clear roadmap for your partnership." },
            { icon: Users, title: "Deeper Understanding", desc: "Gain clarity on communication, trust, boundaries, and emotional dynamics in your relationship." },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 text-center hover:border-emerald-500/20 transition-all duration-500">
                <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 mb-3">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm md:text-base font-bold text-white/90 mb-1">{item.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Compact tool listing */}
        <div className="rounded-2xl md:rounded-3xl border border-emerald-500/10 bg-emerald-500/[0.02] p-4 md:p-6 mt-4 md:mt-6">
          <h3 className="text-sm md:text-lg font-bold text-white/80 mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-5 text-emerald-400" strokeWidth={2.5} />
            Available Assessments
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {relationshipToolItems.map((item, i) => (
              <Link
                key={i}
                href={item.url}
                className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 md:p-3 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04] group"
              >
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2.5} />
                <span className="text-[10px] md:text-xs text-white/60 group-hover:text-white/80 font-medium transition-colors">{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── COMPREHENSIVE HEALTH ASSESSMENTS — single tool grid ─────── */}
      <section id="collection" className="max-w-6xl mx-auto px-5 pb-8 md:pb-20" aria-label="Popular relationship tests and health assessments">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">Popular Relationship Tests</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
              Comprehensive Health Assessments
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Professionally designed to evaluate specific aspects of your relationship and provide meaningful guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {catTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-emerald-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
              aria-label={`Take the ${tool.title} — ${tool.tag}`}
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

                <h3 className="text-sm md:text-xl lg:text-2xl font-bold text-white/90 mb-1.5 md:mb-2 group-hover:text-white transition-colors">{tool.title}</h3>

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

                {/* CTA (#2 of 3 — after tools) */}
                <div className="inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Start Assessment <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── WHY RELATIONSHIP HEALTH MATTERS + Key Dimensions ─────── */}
      <section id="why" className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Why relationship health checks matter">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">Deep Dive</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">Why Relationship Health Matters</span>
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
              <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight text-white mb-4 md:mb-6">Regular relationship checkups strengthen your bond</h3>
              <div className="space-y-3 md:space-y-4 text-xs md:text-sm leading-relaxed text-white/50">
                <p>Regular relationship evaluations help you recognize patterns, celebrate strengths, and address concerns before they become serious issues. Our assessments cover warning signs, positive indicators, toxic patterns, and manipulation tactics — giving you a comprehensive picture of your partnership dynamics.</p>
              </div>
              <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { icon: MessageCircle, label: "Better Communication" },
                  { icon: Heart, label: "Deeper Connection" },
                  { icon: Shield, label: "Stronger Trust" },
                  { icon: TrendingUp, label: "Relationship Growth" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-emerald-400 mx-auto mb-1" strokeWidth={1.5} />
                      <p className="text-[10px] md:text-xs text-white/40 font-semibold">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Key Dimensions — kept once, with non-tool internal links instead of duplicate tool links */}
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

            {/* Non-tool internal links — relationship advice instead of duplicate tool links */}
            <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-6">
              <h4 className="text-xs md:text-sm font-bold text-white/80 mb-3 flex items-center gap-2">
                <BookHeart className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                Relationship Guidance
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/relationship-advice/communication", title: "Communication Tips" },
                  { href: "/relationship-advice/trust", title: "Building Trust" },
                  { href: "/relationship-advice/relationship-red-flags", title: "Red Flags Guide" },
                  { href: "/relationship-advice/signs-of-a-healthy-relationship", title: "Green Flags" },
                  { href: "/date-ideas", title: "Date Ideas" },
                  { href: "/relationship-advice", title: "All Advice" },
                ].map((link, i) => (
                  <Link
                    key={i}
                    href={link.href}
                    className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5 transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.04] group"
                  >
                    <ArrowRight className="w-2.5 h-2.5 text-emerald-400 shrink-0" strokeWidth={2.5} />
                    <span className="text-[10px] md:text-xs text-white/60 group-hover:text-white/80 font-medium transition-colors">{link.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── COMPLETE GUIDE — scoring, interpretation, psychology ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16 speakable-content" aria-label="Complete guide to relationship health tests">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-16">
          <h2 className="text-xl md:text-4xl lg:text-5xl font-black tracking-tight mb-4 md:mb-8">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">The Complete Guide to Relationship Health Assessments</span>
          </h2>
          <div className="space-y-4 md:space-y-6 text-xs md:text-sm leading-relaxed text-white/50">

            <p className="text-sm md:text-base font-semibold text-white/80">How Relationship Health Assessments Work</p>
            <p>
              Each <strong className="text-white/80">relationship evaluation</strong> presents a series of carefully crafted statements and scenarios. You respond based on your own experiences, and our system analyzes your answers against established psychological frameworks. The result is a personalized analysis that highlights strengths, flags potential concerns, and offers specific guidance tailored to your situation.
            </p>

            <p className="text-sm md:text-base font-semibold text-white/80">Scoring and Interpretation</p>
            <p>
              Results are scored on a continuum, not a simple pass/fail. For example, the Red Flag Test scores across 7 categories — each category receives a severity rating from minimal to high concern. Your overall report groups these findings so you can see at a glance which areas need attention and which are healthy. The Green Flag Test uses a similar approach but focuses on positive indicators like trust, respect, and emotional support.
            </p>

            <p className="text-sm md:text-base font-semibold text-white/80">When to Retake an Assessment</p>
            <p>
              Relationship dynamics change over time. We recommend retaking any assessment every 3–6 months, after major life events (moving in together, marriage, having children), or whenever you sense a shift in your partnership. Tracking your scores over time can reveal growth patterns and emerging concerns you might otherwise miss.
            </p>

            <p className="text-sm md:text-base font-semibold text-white/80">The Psychology Behind the Questions</p>
            <p>
              Our assessments draw from established relationship psychology research, including attachment theory, the Gottman method, and conflict resolution frameworks. Each question is designed to surface patterns that research has shown predict relationship satisfaction and longevity. This research-informed approach ensures you're not just answering random questions — you're engaging with validated indicators of relationship health.
            </p>

            <p className="text-sm md:text-base font-semibold text-white/80">Limitations and Important Caveats</p>
            <p>
              While these tools provide valuable insights, they are not clinical diagnostic instruments. They cannot replace professional counseling or therapy. Results are based on your self-reported perceptions and should be used as conversation starters, not definitive judgments. If you're experiencing significant distress, abuse, or serious relationship challenges, please seek support from a qualified relationship professional.
            </p>

          </div>
        </div>
      </section>

      {/* ─────── FAQ ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Frequently asked questions about relationship health tests">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">FAQ</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Everything you need to know about relationship health tests and how they can help your relationship.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-2 md:space-y-3">
          {faqItems.map((faq, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden transition-all duration-300 open:border-emerald-500/20 open:bg-emerald-500/[0.02]"
            >
              <summary className="flex items-center justify-between p-4 md:p-5 cursor-pointer list-none text-xs md:text-sm font-bold text-white/70 hover:text-white transition-colors">
                {faq.question}
                <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400/60 shrink-0 ml-2 transition-transform duration-300 group-open:rotate-180" strokeWidth={2.5} />
              </summary>
              <div className="px-4 md:px-5 pb-4 md:pb-5 text-[10px] md:text-xs text-white/40 leading-relaxed border-t border-white/5 pt-3 md:pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ─────── EEAT + ABOUT — unchanged as per feedback ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="About LoveVerse relationship health tests">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-16">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            <div>
              <h2 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight mb-4">
                <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">About LoveVerse</span>
              </h2>
              <div className="space-y-3 text-xs md:text-sm text-white/50 leading-relaxed">
                <p>LoveVerse is a trusted platform helping couples build stronger relationships through research-informed tools and expert guidance.</p>
                <p>Our relationship health tests are designed using relationship psychology principles and reviewed by our editorial team to ensure accuracy, relevance, and helpfulness.</p>
                <p>We believe every couple deserves access to quality relationship resources that empower them to understand each other better and grow together.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 md:p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                <h4 className="text-xs md:text-sm font-bold text-white/80 mb-2">Editorial Review</h4>
                <p className="text-[10px] md:text-xs text-white/40">Reviewed by LoveVerse Editorial Team. Updated July 2026.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                <h4 className="text-xs md:text-sm font-bold text-white/80 mb-2">Educational Disclaimer</h4>
                <p className="text-[10px] md:text-xs text-white/40">These tools are for educational and self-reflection purposes only. They are not a substitute for professional relationship counseling or therapy.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                <h4 className="text-xs md:text-sm font-bold text-white/80 mb-2">Relationship Guidance Disclaimer</h4>
                <p className="text-[10px] md:text-xs text-white/40">Results and suggestions are based on self-reported information and general relationship research. Individual experiences may vary.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── RELATED ARTICLES ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Related articles about relationship health">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-3">Further Reading</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">
              Related Articles
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Deepen your understanding of relationship health with our expert-written guides.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {relatedArticles.map((article, i) => (
            <Link
              key={i}
              href={article.href}
              className="group rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-500 hover:border-emerald-500/20 hover:bg-white/[0.06] hover:-translate-y-1"
            >
              <div className="mb-2 md:mb-3">
                <BookHeart className="w-5 h-5 md:w-7 md:h-7 text-emerald-400/60 group-hover:text-emerald-400 transition-colors" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{article.title}</h3>
              <div className="inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300 mt-2">
                Read Article <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── FINAL CTA (#3 of 3) ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Start your relationship health assessment">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[48px] bg-gradient-to-br from-emerald-900/40 via-teal-900/30 to-emerald-900/40 border border-emerald-500/10 p-8 md:p-16 lg:p-20 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-emerald-500/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-teal-500/5 blur-[120px] rounded-full" />
          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="mb-4 md:mb-8 flex justify-center">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Shield className="w-6 h-6 md:w-10 md:h-10 text-emerald-400" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-6">
              Check Your Relationship Health Today
            </h2>
            <p className="text-white/50 text-xs md:text-sm leading-relaxed font-medium mb-6 md:mb-10 max-w-2xl mx-auto px-2 md:px-0">
              Free, private, and designed by relationship experts. Discover the true state of your partnership.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
              <Link
                href="/love-tools/red-flag-test"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.3)]"
                aria-label="Start your relationship health assessment"
              >
                Start Your Assessment <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
              </Link>
              <Link
                href="/love-tools"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white hover:scale-105"
                aria-label="Explore all love tools"
              >
                Explore All Tools <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── EXPLORE MORE LOVERSE — no tool duplicates ─────── */}
      <section className="border-t border-white/5 max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Explore more LoveVerse">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent">Explore More LoveVerse</span>
          </h2>
        </div>

        <div>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-emerald-500/80 font-medium mb-4 text-center">More LoveVerse</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
            {[
              { href: "/love-tools", title: "All Love Tools", icon: Heart },
              { href: "/love-tools/categories/compatibility-tests", title: "Compatibility Tests", icon: Sparkles },
              { href: "/love-tools/categories/quizzes", title: "Love Quizzes", icon: CheckCircle },
              { href: "/love-tools/categories/compatibility-calculators", title: "Compatibility Calculators", icon: Compass },
              { href: "/relationship-advice", title: "Relationship Advice", icon: BookHeart },
              { href: "/love-games/couple-quiz", title: "Couple Quiz", icon: Heart },
              { href: "/love-games/love-calculator", title: "Love Calculator", icon: Sparkles },
              { href: "/date-ideas", title: "Date Ideas", icon: Heart },
            ].map((link, i) => {
              const IconComponent = link.icon;
              return (
                <Link
                  key={i}
                  href={link.href}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-500 hover:border-emerald-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
                  aria-label={`Explore ${link.title}`}
                >
                  <div className="mb-2 md:mb-3"><IconComponent className="w-5 h-5 md:w-8 md:h-8 text-emerald-400/60 group-hover:text-emerald-400 transition-colors" strokeWidth={1.5} /></div>
                  <h3 className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{link.title}</h3>
                  <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-emerald-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
                    Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}