import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next"
import {
  ArrowRight,
  Heart,
  Sparkles,
  Star,
  Clock,
  TrendingUp,
  BarChart3,
  Diamond,
  BookHeart,
  Gem,
  MessageCircle,
  Flame,
  Shield,
  CheckCircle,
  Users,
  Globe,
  Target,
  Award,
  Brain,
  Compass,
  Zap,
  Lightbulb,
  Lock,
  Smartphone,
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

export const metadata: Metadata = {
  title: {
    absolute:
      "Browse All Compatibility Tests & Quizzes (8 Free Tools) | LoveVerse",
  },
  description:
    "Compare 8 free compatibility tests and quizzes for couples — relationship, marriage, crush, soulmate, zodiac, and more. Pick the right one and get instant results.",
  keywords: [
    "compatibility tests list",
    "compatibility quizzes for couples",
    "types of compatibility tests",
    "which compatibility test to take",
    "relationship compatibility test",
    "couple compatibility test",
    "love compatibility test",
    "compatibility quiz for couples",
    "free relationship compatibility test",
    "online compatibility test",
  ],
  openGraph: {
    title: "Browse All Compatibility Tests & Quizzes (8 Free Tools) | LoveVerse",
    description:
      "Compare 8 free compatibility tests and quizzes for couples — relationship, marriage, crush, soulmate, zodiac, and more. Pick the right one and get instant results.",
    url: "https://www.myloveverse.com/love-tools/categories/compatibility-tests",
    siteName: "LoveVerse",
    type: "website",
    images: [
      {
        url: "/og/compatibility-tests.jpg",
        width: 1200,
        height: 630,
        alt: "Browse compatibility tests and quizzes — LoveVerse",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse All Compatibility Tests & Quizzes (8 Free Tools) | LoveVerse",
    description:
      "Compare 8 free compatibility tests and quizzes for couples and pick the right one for you.",
    images: ["/og/compatibility-tests.jpg"],
  },
  alternates: {
    canonical: "https://www.myloveverse.com/love-tools/categories/compatibility-tests",
  },
  // Carried over verbatim from the metadata this block replaced in
  // layout.tsx. The root layout only sets `index`/`follow`, so dropping the
  // nested export without this would silently lose `max-image-preview: large`.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

const faqItems = [
  {
    question: "What is a compatibility test?",
    answer: "A compatibility test is a structured assessment that measures how well two partners align across key relationship dimensions including values, communication, emotional connection, lifestyle, and future goals. Unlike generic personality tests, these assessments specifically evaluate relationship dynamics to provide personalized insights for couples."
  },
  {
    question: "How do I know which compatibility test to take?",
    answer: "Start with the Relationship Compatibility Test if you want a full overview. If you're newly dating, try the Crush Compatibility Test. For couples considering marriage, the Marriage Compatibility Test digs into finances and family values. Browse all 8 tests above to find the one that matches where you are in your relationship."
  },
  {
    question: "How accurate are compatibility tests?",
    answer: "Compatibility tests provide valuable self-reflection and conversation starters, but they are not definitive predictors of relationship success. LoveVerse tests are editorial prompts for reflection, not clinically validated assessments. Use them as tools for understanding and growth, not as absolute judgments."
  },
  {
    question: "Are these compatibility tests really free?",
    answer: "Yes, all LoveVerse compatibility tests are completely free with no hidden charges, subscriptions, or sign-ups required. Simply visit and start any test instantly."
  },
  {
    question: "How long does a typical compatibility test take?",
    answer: "Most compatibility tests take between 3 to 8 minutes to complete, depending on the depth of the assessment. The Relationship Compatibility Test takes about 8 minutes for a comprehensive analysis."
  },
  {
    question: "Can long-distance couples use these tests?",
    answer: "Absolutely. Our compatibility tests are designed for all relationship types including long-distance couples. Take tests together virtually, compare results, and use insights to strengthen your connection despite physical distance."
  },
  {
    question: "What is the difference between compatibility and chemistry?",
    answer: "Chemistry is the initial spark and attraction, while compatibility is the deeper alignment of values, goals, and communication styles. Both are important for lasting relationships."
  },
  {
    question: "Do you offer marriage-specific compatibility tests?",
    answer: "Yes, our Marriage Compatibility Test evaluates communication, trust, financial alignment, family values, lifestyle compatibility, and future goals specifically for couples considering or in marriage."
  },
];

const compatibilityTypes = [
  {
    title: "Emotional Compatibility",
    desc: "How well you understand, support, and respond to each other's emotional needs. Includes empathy, vulnerability, and creating a safe space for authentic expression.",
    icon: Heart,
  },
  {
    title: "Communication Compatibility",
    desc: "How effectively you express needs, resolve conflicts, and build intimacy through conversation.",
    icon: MessageCircle,
  },
  {
    title: "Trust Compatibility",
    desc: "Foundation of reliability, honesty, and emotional safety. How you build, maintain, and repair trust.",
    icon: Shield,
  },
  {
    title: "Lifestyle Compatibility",
    desc: "Alignment in daily routines, social preferences, energy levels, health habits, and leisure activities.",
    icon: Compass,
  },
  {
    title: "Marriage Compatibility",
    desc: "Readiness and alignment for marriage across communication, trust, family values, and life vision.",
    icon: Gem,
  },
  {
    title: "Attachment Compatibility",
    desc: "How your attachment styles interact and influence relationship patterns. Understanding secure, anxious, avoidant, and fearful-avoidant dynamics.",
    icon: Brain,
  },
  {
    title: "Values & Beliefs",
    desc: "Core principles that guide your life decisions including honesty, integrity, family, spirituality, and ethics.",
    icon: Star,
  },
  {
    title: "Future Goals",
    desc: "Alignment on career aspirations, family planning, financial vision, and long-term life direction.",
    icon: Target,
  },
];

export default function CompatibilityTestsPage() {
  const catTools = loveTools.filter((t) => t.category === "compatibility-tests");
  const SITE_URL = "https://www.myloveverse.com";
  const compatibilityToolItems = [
    { name: "Relationship Compatibility Test", url: "/love-tools/relationship-compatibility-test", description: "Deep relationship analysis across values, communication, lifestyle, emotional connection, and future goals." },
    { name: "Marriage Compatibility Test", url: "/love-tools/marriage-compatibility-test", description: "Evaluate communication, trust, finances, family values, and future goals for marriage readiness." },
    { name: "Crush Compatibility Test", url: "/love-tools/crush-compatibility-test", description: "Discover if your crush feels the same way with fun and insightful compatibility assessment." },
    { name: "Soulmate Calculator", url: "/love-tools/soulmate-calculator", description: "Discover if you've found your true soulmate with romantic compatibility analysis." },
    { name: "Zodiac Compatibility Calculator", url: "/love-tools/zodiac-compatibility-calculator", description: "Explore cosmic compatibility between zodiac signs and astrological connections." },
    { name: "Love Language Quiz", url: "/love-tools/love-language-quiz", description: "Discover your primary love language from the 5 Love Languages framework." },
    { name: "Attachment Style Test", url: "/attachment-style-test", description: "Understand how your attachment style shapes your relationships." },
    { name: "Love Percentage Calculator", url: "/love-tools/love-percentage-calculator", description: "Calculate romantic potential with a fun name-based love percentage." },
  ];

  const schemaData = [
    organizationSchema(),
    websiteSchema(),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Compatibility Tests for Couples — Free Relationship & Love Compatibility Quizzes",
      description: "Free relationship compatibility tests, love quizzes, and couple assessments to understand your alignment across values, communication, lifestyle, and future goals.",
      url: `${SITE_URL}/love-tools/categories/compatibility-tests`,
      datePublished: "2026-01-15",
      dateModified: "2026-07-13",
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [".speakable-content"],
      },
    },
    collectionPageSchema({
      name: "Compatibility Tests for Couples",
      description: "Free relationship compatibility tests, love quizzes, and couple assessments to understand your alignment across values, communication, lifestyle, and future goals.",
      url: "/love-tools/categories/compatibility-tests",
    }),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Compatibility Tests Collection",
      description: "Free compatibility tests and relationship assessments for couples.",
      url: `${SITE_URL}/love-tools/categories/compatibility-tests`,
      numberOfItems: compatibilityToolItems.length,
      itemListOrder: "http://schema.org/ItemListOrderAscending",
      itemListElement: compatibilityToolItems.map((item, index) => ({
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
      { name: "Compatibility Tests", url: "/love-tools/categories/compatibility-tests" },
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
            <Link href="/" className="hover:text-violet-400 transition-colors">Home</Link>
          </li>
          <li className="text-white/20"><ChevronRight className="w-3 h-3" strokeWidth={2} /></li>
          <li>
            <Link href="/love-tools" className="hover:text-violet-400 transition-colors">Love Tools</Link>
          </li>
          <li className="text-white/20"><ChevronRight className="w-3 h-3" strokeWidth={2} /></li>
          <li className="text-white/60" aria-current="page">Compatibility Tests</li>
        </ol>
      </nav>

      {/* ─────── HERO ─────── */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden" aria-label="Compatibility Tests Hero">
        <div className="absolute inset-0">
          <Image
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781809767/resized_kalegin-0ERqZwmR68k-unsplash_d5gdzy.webp"
            alt="Couple taking a free relationship compatibility test on LoveVerse"
            fill
            className="object-cover scale-105"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12),transparent_60%)]" />

        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[140px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[160px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-white/5 px-4 py-2 backdrop-blur-xl mb-6 md:mb-8">
            <Sparkles className="w-3 h-3 text-violet-400 md:w-4 md:h-4" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-violet-300/80 md:text-xs font-medium">
              LoveVerse Collection 2026
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.03em] leading-[1.05] mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-white via-white to-violet-200 bg-clip-text text-transparent">
              Browse Compatibility Tests
            </span>
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-purple-300 to-violet-200 bg-clip-text text-transparent">
              &amp; Quizzes
            </span>
          </h1>

          <p className="speakable-content max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-white/60 leading-relaxed mb-6 md:mb-8">
            Compare <strong className="text-white/80">8 free compatibility tests and quizzes</strong> and find the right one for your relationship — covering communication, emotional connection, values, and future goals. <strong className="text-white/80">Free, instant, and designed for reflection.</strong>
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5 mb-6 md:mb-8">
            {[
              { icon: CheckCircle, label: "Free Forever" },
              { icon: Zap, label: "Instant Results" },
              { icon: Smartphone, label: "Mobile Friendly" },
              { icon: Lock, label: "No Signup Required" },
              { icon: Award, label: "Reflection Prompts" },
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

          <p className="text-xs md:text-sm text-violet-300/60 font-semibold mb-4 uppercase tracking-[0.15em]">
            Explore {catTools.length} free compatibility tests
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            <Link
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-purple-400 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
              aria-label="Explore all compatibility tests"
            >
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4" fill="currentColor" />
              Explore Tests
              <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#why"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white"
              aria-label="Learn why compatibility matters"
            >
              Why It Matters
            </Link>
          </div>

          <div className="mt-10 md:mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 md:gap-x-16">
            {[
              { icon: CheckCircle, count: "10+", label: "Compatibility Tests" },
              { icon: Zap, count: "100%", label: "Free" },
              { icon: Clock, count: "3-8 min", label: "Average Completion" },
              { icon: Lock, count: "Private", label: "Results Stay on Device" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-violet-500/20 border border-violet-500/30 mb-2 mx-auto">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-violet-400" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm md:text-base font-bold text-white/90">{stat.count}</p>
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-white/40 mt-0.5 font-semibold">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 md:mt-20 flex flex-col items-center animate-bounce" aria-hidden="true">
            <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-violet-400/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* ─────── QUICK INTRO ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-12" aria-label="What are compatibility tests">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {[
            { icon: Heart, title: "What They Are", desc: "Structured assessments measuring alignment across values, communication, lifestyle, and emotional connection." },
            { icon: Users, title: "Who They Help", desc: "Couples at any stage — dating, engaged, married, or long-distance — seeking deeper understanding and growth." },
            { icon: Clock, title: "Quick to Complete", desc: "Most tests take 3–8 minutes with instant personalized results and actionable insights." },
            { icon: Lightbulb, title: "What You Learn", desc: "Your strengths, growth areas, communication patterns, and a roadmap for a stronger relationship." },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 text-center hover:border-violet-500/20 transition-all duration-500">
                <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 mb-3">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-violet-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm md:text-base font-bold text-white/90 mb-1">{item.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────── SEO INTRO ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-4 md:py-6 speakable-content" aria-label="About compatibility tests for couples">
        <p className="text-xs md:text-sm text-white/50 leading-relaxed max-w-4xl mx-auto text-center">
          Free couple assessments measure alignment across values, communication styles, emotional connection, lifestyle preferences, and future goals. Whether you are dating, engaged, or married, these free partner compatibility tools help you identify relationship strengths and growth areas. Discover how well you and your partner truly align.
        </p>
      </section>

      {/* ─────── TOOLS GRID ─────── */}
      <section id="collection" className="max-w-6xl mx-auto px-5 pb-8 md:pb-20" aria-label="Available compatibility assessments">
        <div className="text-center mb-8 md:mb-16">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-500/80 font-medium mb-3">Curated Assessments</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">
              Available Compatibility Assessments
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Each test is professionally designed to measure specific dimensions of your relationship and provide meaningful, actionable insights.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {catTools.map((tool, index) => (
            <Link
              key={index}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl md:rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-500 hover:border-violet-500/20 hover:bg-white/[0.06] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(139,92,246,0.08)]"
              aria-label={`Take the ${tool.title} — ${tool.tag}`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tool.gradient}`} />

              <div className="relative p-4 md:p-6">
                <div className={`absolute top-3 md:top-4 right-3 md:right-4 z-10 px-2 py-1 rounded-full bg-gradient-to-r ${tool.gradient} text-white text-[8px] md:text-[10px] font-bold tracking-[0.1em] uppercase shadow`}>
                  {tool.tag}
                </div>

                <div className="mb-3 md:mb-4 mt-8 md:mt-10">
                  <span className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-2xl md:text-3xl shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    {tool.icon}
                  </span>
                </div>

                <h3 className="text-sm md:text-xl lg:text-2xl font-bold text-white/90 mb-1.5 md:mb-2 group-hover:text-white transition-colors">{tool.title}</h3>

                <p className="text-[10px] md:text-xs text-white/40 font-medium leading-relaxed mb-3 md:mb-4 line-clamp-3">{tool.description}</p>

                <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-3 md:mb-4 pb-3 md:pb-4 border-b border-white/5 text-[9px] md:text-[10px] text-white/30 font-semibold">
                  <div className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" strokeWidth={2} />{tool.playTime}</div>
                  <div className="flex items-center gap-1"><BarChart3 className="w-2.5 h-2.5" strokeWidth={2} />{tool.questions}</div>
                  <div className="flex items-center gap-1"><TrendingUp className="w-2.5 h-2.5" strokeWidth={2} />{tool.popularity}</div>
                </div>

                <div className="space-y-1.5 mb-3 md:mb-4">
                  {tool.features.slice(0, 3).map((f, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-500 mt-0.5 shrink-0" strokeWidth={2.5} />
                      <span className="text-[9px] md:text-[11px] text-white/40 font-medium">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="inline-flex items-center gap-1 text-violet-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-2 transition-all duration-300">
                  Take Compatibility Test <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─────── WHY COMPATIBILITY MATTERS ─────── */}
      <section id="why" className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Why compatibility matters">
        <div className="text-center mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-500/80 font-medium mb-3">Deep Dive</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">Why Compatibility Matters</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 md:gap-6">
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-violet-900/40 border border-violet-500/10 p-5 md:p-10 lg:p-14">
            <div className="absolute top-0 right-0 w-40 h-40 md:w-60 md:h-60 bg-violet-500/5 blur-[80px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-32 h-32 md:w-40 md:h-40 bg-purple-500/5 blur-[60px] rounded-full" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] md:text-xs font-bold uppercase tracking-[0.12em] mb-4 md:mb-6">
                <Target className="w-3 h-3 md:w-3.5 md:h-3.5" />Why It Matters
              </div>
              <h3 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight text-white mb-4 md:mb-6">Relationship compatibility is the foundation of lasting love</h3>
              <div className="space-y-3 md:space-y-4 text-xs md:text-sm leading-relaxed text-white/50">
                <p>When couples are aligned on core values, communication styles, and life goals, they experience greater satisfaction, fewer conflicts, and deeper emotional intimacy.</p>
                <p>Our compatibility tests help you identify areas of alignment and opportunities for growth, giving you a roadmap to build a stronger relationship together.</p>
              </div>
              <div className="mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
                {[
                  { icon: MessageCircle, label: "Stronger Communication" },
                  { icon: Heart, label: "Deeper Intimacy" },
                  { icon: Shield, label: "Greater Trust" },
                  { icon: TrendingUp, label: "Relationship Growth" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="p-3 md:p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <Icon className="w-5 h-5 md:w-6 md:h-6 text-violet-400 mx-auto mb-1" strokeWidth={1.5} />
                      <p className="text-[10px] md:text-xs text-white/40 font-semibold">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4">
            <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-4 md:p-6">
              <h4 className="text-sm md:text-lg font-bold text-white mb-2 md:mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 md:w-5 md:h-5 text-violet-400" /> Key Dimensions Analyzed
              </h4>
              <ul className="space-y-2 md:space-y-3">
                {[
                  { title: "Values & Beliefs", desc: "Core principles that guide your life decisions" },
                  { title: "Communication Style", desc: "How you express needs, feelings, and resolve differences" },
                  { title: "Lifestyle & Habits", desc: "Daily routines, social preferences, and energy levels" },
                  { title: "Emotional Connection", desc: "Depth of intimacy, empathy, and emotional support" },
                  { title: "Future Goals", desc: "Alignment on career, family, finances, and life vision" },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 md:gap-3">
                    <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-violet-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-2.5 h-2.5 md:w-3 md:h-3 text-violet-400" strokeWidth={3} />
                    </div>
                    <div>
                      <p className="text-xs md:text-sm font-bold text-white/80">{item.title}</p>
                      <p className="text-[10px] md:text-xs text-white/40">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {catTools.map((tool, i) => (
              <Link
                key={i}
                href={tool.href}
                className="block rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-4 transition-all duration-500 hover:border-violet-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
                aria-label={`Take ${tool.title}`}
              >
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-xl md:text-2xl">{tool.icon}</span>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs md:text-sm font-bold text-white/80 truncate">{tool.title}</h4>
                    <p className="text-[10px] md:text-[11px] text-white/40 line-clamp-1">{tool.tag} · {tool.questions} · {tool.playTime}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-violet-400 shrink-0" strokeWidth={2.5} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────── TYPES OF COMPATIBILITY ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Types of relationship compatibility">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-500/80 font-medium mb-3">Relationship Psychology</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">Types of Compatibility</span>
          </h2>
          <p className="max-w-2xl mx-auto text-xs md:text-sm text-white/40">
            Understanding the different dimensions of compatibility helps you build a more complete picture of your relationship.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {compatibilityTypes.map((type, i) => {
            const Icon = type.icon;
            return (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 hover:border-violet-500/20 hover:bg-white/[0.04] transition-all duration-500 group">
                <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 mb-3 group-hover:scale-110 transition-transform duration-500">
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-violet-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm md:text-base font-bold text-white/90 mb-1">{type.title}</h3>
                <p className="text-[10px] md:text-xs text-white/40 leading-relaxed">{type.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────── FAQ ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Frequently asked questions about compatibility tests">
        <div className="text-center mb-8 md:mb-12">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-500/80 font-medium mb-3">FAQ</p>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h2>
          <p className="max-w-xl mx-auto text-xs md:text-sm text-white/40">
            Everything you need to know about compatibility tests and how they can help your relationship.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-2 md:space-y-3">
          {faqItems.map((faq, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden transition-all duration-300 open:border-violet-500/20 open:bg-violet-500/[0.02]"
            >
              <summary className="flex items-center justify-between p-4 md:p-5 cursor-pointer list-none text-xs md:text-sm font-bold text-white/70 hover:text-white transition-colors">
                {faq.question}
                <ChevronDown className="w-3.5 h-3.5 md:w-4 md:h-4 text-violet-400/60 shrink-0 ml-2 transition-transform duration-300 group-open:rotate-180" strokeWidth={2.5} />
              </summary>
              <div className="px-4 md:px-5 pb-4 md:pb-5 text-[10px] md:text-xs text-white/40 leading-relaxed border-t border-white/5 pt-3 md:pt-4">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ─────── EEAT ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="About LoveVerse compatibility tests">
        <div className="rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-5 md:p-10 lg:p-16">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            <div>
              <h2 className="text-lg md:text-3xl lg:text-4xl font-black tracking-tight mb-4">
                <span className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">About LoveVerse</span>
              </h2>
              <div className="space-y-3 text-xs md:text-sm text-white/50 leading-relaxed">
                <p>LoveVerse is a trusted platform dedicated to helping couples build stronger, healthier relationships through reflection tools, editorial guides, and conversation prompts.</p>
                <p>Our compatibility tests are designed with relationship psychology principles and reviewed by our editorial team to ensure accuracy, relevance, and helpfulness.</p>
                <p>We believe every couple deserves access to quality relationship resources that empower them to understand each other better and grow together.</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 md:p-5 rounded-2xl bg-violet-500/5 border border-violet-500/10">
                <h4 className="text-xs md:text-sm font-bold text-white/80 mb-2">Editorial Review</h4>
                <p className="text-[10px] md:text-xs text-white/40">All content is reviewed by our editorial team for accuracy, clarity, and helpfulness. Last updated: July 2026.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-violet-500/5 border border-violet-500/10">
                <h4 className="text-xs md:text-sm font-bold text-white/80 mb-2">Educational Disclaimer</h4>
                <p className="text-[10px] md:text-xs text-white/40">These tools are for educational and self-reflection purposes only. They are not a substitute for professional relationship counseling or therapy.</p>
              </div>
              <div className="p-4 md:p-5 rounded-2xl bg-violet-500/5 border border-violet-500/10">
                <h4 className="text-xs md:text-sm font-bold text-white/80 mb-2">Relationship Guidance Disclaimer</h4>
                <p className="text-[10px] md:text-xs text-white/40">Results reflect your answers to editorial prompts. They do not diagnose a condition, verify another person&apos;s behaviour or predict relationship outcomes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── CTA ─────── */}
      <section className="max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Ready to discover your compatibility">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[48px] bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-violet-900/40 border border-violet-500/10 p-8 md:p-16 lg:p-20 text-center">
          <div className="absolute -top-20 -right-20 w-60 h-60 md:w-80 md:h-80 bg-violet-500/5 blur-[120px] rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 md:w-80 md:h-80 bg-purple-500/5 blur-[120px] rounded-full" />
          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="mb-4 md:mb-8 flex justify-center">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Heart className="w-6 h-6 md:w-10 md:h-10 text-violet-400" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 md:mb-6">
              Ready to Discover Your Compatibility?
            </h2>
            <p className="text-white/50 text-xs md:text-sm leading-relaxed font-medium mb-6 md:mb-10 max-w-2xl mx-auto px-2 md:px-0">
              Take our comprehensive compatibility test and discover how aligned you truly are with your partner. Free reflection prompts from the LoveVerse Editorial Team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
              <Link
                href="/love-tools/relationship-compatibility-test"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-purple-400 px-6 py-3 md:px-10 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
                aria-label="Start the relationship compatibility test"
              >
                Start Compatibility Test <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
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

      {/* ─────── INTERNAL LINKS ─────── */}
      <section className="border-t border-white/5 max-w-6xl mx-auto px-5 py-8 md:py-16" aria-label="Explore more LoveVerse">
        <div className="text-center mb-6 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-violet-200 bg-clip-text text-transparent">Explore More LoveVerse</span>
          </h2>
        </div>

        {/* Featured Compatibility Tools */}
        <div className="mb-6 md:mb-10">
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-500/80 font-medium mb-4 text-center">Featured Compatibility Tools</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-4">
            {[
              { href: "/love-tools/relationship-compatibility-test", title: "Relationship Compatibility Test", icon: BookHeart },
              { href: "/love-tools/marriage-compatibility-test", title: "Marriage Compatibility Test", icon: Diamond },
              { href: "/love-tools/crush-compatibility-test", title: "Crush Compatibility Test", icon: Flame },
              { href: "/love-tools/soulmate-calculator", title: "Soulmate Calculator", icon: Sparkles },
              { href: "/love-tools/zodiac-compatibility-calculator", title: "Zodiac Compatibility", icon: Star },
              { href: "/love-tools/love-language-quiz", title: "Love Language Quiz", icon: Heart },
              { href: "/love-tools/green-flag-test", title: "Green Flag Test", icon: CheckCircle },
              { href: "/love-tools/red-flag-test", title: "Red Flag Test", icon: Shield },
              { href: "/attachment-style-test", title: "Attachment Style Test", icon: Brain },
              { href: "/love-tools/love-percentage-calculator", title: "Love Percentage Calculator", icon: Heart },
            ].map((link, i) => {
              const Icon = link.icon;
              return (
                <Link
                  key={i}
                  href={link.href}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-500 hover:border-violet-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
                  aria-label={`Explore ${link.title}`}
                >
                  <div className="mb-2 md:mb-3"><Icon className="w-5 h-5 md:w-8 md:h-8 text-violet-400/60 group-hover:text-violet-400 transition-colors" strokeWidth={1.5} /></div>
                  <h3 className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{link.title}</h3>
                  <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-violet-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
                    Explore <ArrowRight className="w-2.5 h-2.5" strokeWidth={2.5} />
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/love-tools"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-400 to-purple-400 px-6 py-3 md:px-8 md:py-3 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]"
              aria-label="View all love tools"
            >
              View All Tools <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            </Link>
          </div>
        </div>

        {/* Relationship Advice Categories */}
        <div>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-violet-500/80 font-medium mb-4 text-center">Relationship Advice</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-4">
            {[
              { href: "/relationship-advice", title: "Relationship Advice Hub", icon: BookHeart },
              { href: "/relationship-advice/communication", title: "Communication Advice", icon: MessageCircle },
              { href: "/relationship-advice/trust", title: "Trust Building", icon: Shield },
              { href: "/relationship-advice/dating-tips", title: "Dating Tips", icon: Flame },
              { href: "/relationship-advice/boundaries", title: "Healthy Boundaries", icon: Shield },
              { href: "/relationship-advice/breakups", title: "Breakup Recovery", icon: Heart },
              { href: "/relationship-advice/long-distance", title: "Long Distance Love", icon: Globe },
              { href: "/love-tools/categories/relationship-health", title: "Relationship Health", icon: TrendingUp },
            ].map((link, i) => {
              const Icon = link.icon;
              return (
                <Link
                  key={i}
                  href={link.href}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-3 md:p-5 transition-all duration-500 hover:border-violet-500/20 hover:bg-white/[0.04] hover:-translate-y-0.5"
                  aria-label={`Explore ${link.title}`}
                >
                  <div className="mb-2 md:mb-3"><Icon className="w-5 h-5 md:w-8 md:h-8 text-violet-400/60 group-hover:text-violet-400 transition-colors" strokeWidth={1.5} /></div>
                  <h3 className="text-xs md:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1">{link.title}</h3>
                  <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-violet-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.15em] group-hover:gap-1.5 transition-all duration-300">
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

