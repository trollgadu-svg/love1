"use client";

import { useState, useRef, useEffect, useCallback, useMemo, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  PenLine,
  ShieldCheck,
  TrendingUp,
  Gem,
  Infinity,
  ArrowRight,
  Users,
  BookOpen,
  MessageCircle,
  Globe,
  Wrench,
  Award,
  Lightbulb,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ============================================================
   CALCULATION LOGIC (UNCHANGED)
   ============================================================ */
const calculateLovePercentage = (yourName: string, partnerName: string) => {
  const combined =
    yourName.trim().toLowerCase() + partnerName.trim().toLowerCase();
  let total = 0;
  for (let i = 0; i < combined.length; i++) {
    total += combined.charCodeAt(i);
  }
  return (total % 41) + 60;
};

const getLoveMessage = (percentage: number) => {
  if (percentage >= 95)
    return "A rare soulmate connection filled with passion, trust and lifelong romance.";
  if (percentage >= 90)
    return "An extraordinary romantic match with beautiful emotional chemistry.";
  if (percentage >= 80)
    return "A strong relationship built on affection, understanding and attraction.";
  if (percentage >= 70)
    return "A lovely connection with exciting potential and growing compatibility.";
  return "Every love story is unique. The journey together matters most.";
};

const getCategory = (pct: number) => {
  if (pct >= 90) return "Soulmate Match";
  if (pct >= 80) return "Perfect Couple";
  if (pct >= 70) return "Great Chemistry";
  return "Sweet Connection";
};

const getCategoryScores = (base: number) => ({
  romantic: Math.min(99, base + Math.floor(Math.random() * 8) - 2),
  emotional: Math.min(99, base + Math.floor(Math.random() * 10) - 4),
  trust: Math.min(99, base + Math.floor(Math.random() * 6) - 1),
  communication: Math.min(99, base + Math.floor(Math.random() * 12) - 5),
});

/* ============================================================
   CONSTANT DATA (EXTRACTED FOR PERFORMANCE)
   ============================================================ */
const NAV_LINKS = [
  { id: "calculator", label: "Calculator" },
  { id: "how-it-works", label: "How It Works" },
  { id: "compatibility-factors", label: "Factors" },
  { id: "love-psychology", label: "Love Psychology" },
  { id: "score-explained", label: "Score Explained" },
  { id: "faq", label: "FAQ" },
  { id: "related-tools", label: "More Tools" },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: <PenLine className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-3 sm:mb-4" />,
    title: "Enter Names",
    desc: "Type your name and your partner's name to begin the calculation.",
  },
  {
    step: "02",
    icon: <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 fill-fuchsia-400/50 mx-auto mb-3 sm:mb-4" />,
    title: "Calculate Love",
    desc: "Our algorithm analyzes name energy and calculates your unique affection score.",
  },
  {
    step: "03",
    icon: <Share2 className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-3 sm:mb-4" />,
    title: "Share Results",
    desc: "Share your beautiful love score card with your partner and friends on social media.",
  },
] as const;

const COMPATIBILITY_FACTORS = [
  {
    icon: <Heart className="w-6 h-6 sm:w-9 sm:h-9 text-fuchsia-400 fill-fuchsia-400/40" />,
    title: "Romantic Chemistry",
    desc: "The natural spark and romantic attraction between two individuals based on name energy alignment.",
  },
  {
    icon: <Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-pink-400" />,
    title: "Emotional Connection",
    desc: "Depth of emotional understanding, empathy and the ability to connect on a soul level.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 sm:w-9 sm:h-9 text-fuchsia-400" />,
    title: "Trust Level",
    desc: "Foundation of mutual trust, reliability and the sense of security in your partnership.",
  },
  {
    icon: <TrendingUp className="w-6 h-6 sm:w-9 sm:h-9 text-amber-400" />,
    title: "Communication Match",
    desc: "How well you express yourselves and understand each other on a daily basis.",
  },
] as const;

const SCORE_CATEGORIES = [
  { label: "Romantic Chemistry", icon: <Heart className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-fuchsia-300 fill-fuchsia-300/40" /> },
  { label: "Emotional Connection", icon: <Sparkles className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-pink-300" /> },
  { label: "Trust Level", icon: <ShieldCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-fuchsia-300" /> },
  { label: "Communication Match", icon: <TrendingUp className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-amber-300" /> },
] as const;

const RELATIVE_TOOLS = [
  { href: "/love-games/couple-quiz", label: "Couple Quiz", desc: "Test how well you know each other", icon: <Users className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/first-kiss-calculator", label: "Kiss Calculator", desc: "Discover your kiss compatibility", icon: <Heart className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/crush-compatibility-test", label: "Crush Compatibility", desc: "Check your crush connection", icon: <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/green-flag-test", label: "Green Flag Test", desc: "Spot healthy relationship traits", icon: <CheckCircle2 className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/relationship-readiness-test", label: "Relationship Readiness", desc: "Are you ready for love?", icon: <Award className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/relationship-compatibility-test", label: "Compatibility Test", desc: "Measure your partner connection", icon: <Heart className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/love-language-quiz", label: "Love Language Quiz", desc: "Understand how you give love", icon: <BookOpen className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-games", label: "All Love Games", desc: "Play together as a couple", icon: <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", desc: "Explore your cosmic connection", icon: <Star className="w-5 h-5 sm:w-7 sm:h-7" /> },
  { href: "/relationship-advisor", label: "AI Relationship Advisor", desc: "Get personalized relationship insights", icon: <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" /> },
] as const;

const EXPLORE_LINKS = [
  { href: "/love-tools", label: "All Love Tools", icon: <Wrench className="w-4 h-4 sm:w-5 sm:h-5" /> },
  { href: "/quotes", label: "Love Quotes", icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" /> },
  { href: "/proposal-ideas", label: "Proposal Ideas", icon: <Gem className="w-4 h-4 sm:w-5 sm:h-5" /> },
  { href: "/love-stories", label: "Love Stories", icon: <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" /> },
] as const;

const RELATED_CALCULATORS = [
  { href: "/love-tools/kiss-calculator", label: "Kiss Calculator", icon: <Heart className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", icon: <Star className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/relationship-compatibility-test", label: "Compatibility Test", icon: <ShieldCheck className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/crush-compatibility-test", label: "Crush Calculator", icon: <Sparkles className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/love-language-quiz", label: "Love Language Quiz", icon: <BookOpen className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/green-flag-test", label: "Green Flag Test", icon: <CheckCircle2 className="w-4 h-4 text-fuchsia-300" /> },
] as const;

const FAQ_DATA = [
  {
    q: "How accurate is a love calculator?",
    a: "Love calculators are entertainment tools that use name-based algorithms to generate scores. They are not scientific assessments of relationship potential but rather a lighthearted way to celebrate your connection and spark conversation with your partner.",
  },
  {
    q: "How does a love calculator work?",
    a: "A love calculator analyzes the letters in both names using a deterministic algorithm that assigns numerical values to each character. These values are combined and used to generate a compatibility percentage. The result is for entertainment — real relationships thrive on communication, trust, and mutual respect.",
  },
  {
    q: "Can I calculate love by name?",
    a: "Yes. Our love calculator uses name-based analysis to generate a fun compatibility score. Simply enter both names, and the algorithm instantly produces a percentage. It's a playful way to bond with your partner.",
  },
  {
    q: "Is the love calculator random?",
    a: "No. The score is generated by a deterministic algorithm that processes the characters in both names. While it may feel random, the same names always produce the same result. The outcome is mathematically consistent.",
  },
  {
    q: "What does a 100% love score mean?",
    a: "A 100% score indicates perfect name-level alignment according to our algorithm's character analysis. The letters in both names harmonize — a fun result worth celebrating, though true relationship depth depends on communication and trust.",
  },
  {
    q: "Is the love calculator free?",
    a: "Yes. The LoveVerse Love Calculator is completely free with no usage limits. Run unlimited calculations, try different name combinations, and share every result at no cost.",
  },
  {
    q: "Does the love calculator store my data?",
    a: "No. Every calculation runs locally in your browser using client-side JavaScript. We never store, transmit, or log any names or percentage results. Your privacy is fully protected.",
  },
  {
    q: "Can friends use the love calculator?",
    a: "Absolutely! Friends can use it for fun by entering their names to see their friendship compatibility score. It's a great conversation starter and party game.",
  },
  {
    q: "Does the love calculator work for married couples?",
    a: "Yes. Married couples can use the love calculator to see their name compatibility score. It's a lighthearted way to celebrate your bond and have fun together.",
  },
  {
    q: "Can I use different spellings?",
    a: "Yes. You can try different name variations or nicknames to see how the score changes. Each spelling produces a unique result since the algorithm processes every character.",
  },
  {
    q: "Can I use it on mobile?",
    a: "Yes. The LoveVerse Love Calculator is fully responsive across smartphones, tablets, and desktops. The glassmorphism UI, love meter animation, and share cards adapt seamlessly to any screen size.",
  },
  {
    q: "What makes LoveVerse different from other love calculators?",
    a: "LoveVerse combines premium glassmorphism design, animated circular love meters, breakdowns across four dimensions (romantic chemistry, emotional connection, trust level, communication match), and privacy-first local processing — all free.",
  },
  {
    q: "Does the love calculator work for same-sex couples?",
    a: "Absolutely. Our love calculator works for all couples of any gender identity. Enter both names and receive your score instantly. Love is love.",
  },
] as const;

const LOVE_QUOTES = [
  "Love is not about how many days, months, or years you've been together. Love is about how much you love each other every single day.",
  "A soulmate is not found. A soulmate is recognized. When you meet your soulmate, you'll know.",
  "The best thing to hold onto in life is each other. Love is the bridge between two hearts.",
] as const;

/* ============================================================
   FLOATING ELEMENT (UNCHANGED)
   ============================================================ */
const FloatingElement = ({
  icon,
  className,
}: {
  icon: ReactNode;
  className: string;
}) => (
  <div
    className={`absolute pointer-events-none select-none animate-float ${className}`}
  >
    {icon}
  </div>
);

/* ============================================================
   FLOATING DECORATIONS (MEMOIZED)
   ============================================================ */
const FLOATING_DECORATIONS = [
  { icon: <Star className="w-4 h-4 text-white/10 fill-white/10" />, className: "top-[5%] left-[3%] animate-float-slow" },
  { icon: <Sparkles className="w-5 h-5 text-white/10" />, className: "top-[10%] right-[6%] animate-float-slow-delay" },
  { icon: <Heart className="w-4 h-4 text-white/10 fill-white/10" />, className: "top-[25%] left-[12%] animate-float-slow" },
  { icon: <Gem className="w-4 h-4 text-white/10" />, className: "top-[35%] right-[3%] animate-float-slow-delay" },
  { icon: <Star className="w-5 h-5 text-white/10 fill-white/10" />, className: "top-[50%] left-[2%] animate-float-slow" },
  { icon: <Sparkles className="w-4 h-4 text-white/10" />, className: "top-[55%] right-[10%] animate-float-slow-delay" },
  { icon: <Heart className="w-5 h-5 text-white/10 fill-white/10" />, className: "top-[70%] left-[8%] animate-float-slow" },
  { icon: <Gem className="w-4 h-4 text-white/10" />, className: "top-[80%] right-[4%] animate-float-slow-delay" },
];

/* ============================================================
   LOVE METER SVG (UNCHANGED)
   ============================================================ */
interface LoveMeterProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}
function LoveMeter({
  percentage,
  size = 200,
  strokeWidth = 12,
}: LoveMeterProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedOffset(offset), 300);
    return () => clearTimeout(timer);
  }, [offset]);

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        className="transform -rotate-90 drop-shadow-[0_0_30px_rgba(255,105,180,0.3)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="loveMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#loveMeterGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-300 fill-fuchsia-300 mb-1 animate-pulse" aria-hidden="true" />
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.3)]">
          {percentage}%
        </span>
      </div>
    </div>
  );
}

/* ============================================================
   GLASS CARD WRAPPER (UNCHANGED)
   ============================================================ */
function GlassCard({
  children,
  className = "",
  glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent",
  id,
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}
    >
      {/* Gradient border overlay */}
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      {/* Inner content */}
      <div className="relative z-[1]">{children}</div>
      {/* Glow */}
      <div
        className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`}
      />
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function LoveCalculatorPage() {
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [result, setResult] = useState<{
    percentage: number;
    message: string;
    yourName: string;
    partnerName: string;
    category: string;
    scores: {
      romantic: number;
      emotional: number;
      trust: number;
      communication: number;
    };
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeNav, setActiveNav] = useState("calculator");
  const [showConfetti, setShowConfetti] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);

  const calculateLove = useCallback(() => {
    if (!yourName.trim() || !partnerName.trim()) return;
    const percentage = calculateLovePercentage(yourName, partnerName);
    const newResult = {
      percentage,
      message: getLoveMessage(percentage),
      yourName: yourName.trim(),
      partnerName: partnerName.trim(),
      category: getCategory(percentage),
      scores: getCategoryScores(percentage),
    };
    setResult(newResult);
    if (percentage >= 90) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [yourName, partnerName]);

  const resetCalculator = useCallback(() => {
    setYourName("");
    setPartnerName("");
    setResult(null);
    setShowConfetti(false);
    calculatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const shareResult = useCallback(async () => {
    if (!result) return;
    const text = `❤️ LOVEVERSE ❤️\n\n${result.yourName} ❤️ ${result.partnerName}\n${result.percentage}%\n${result.category}\n\nmyloveverse.com/love-games/love-calculator`;
    try {
      await navigator.share({
        title: "LoveVerse Love Calculator",
        text,
        url: "https://myloveverse.com/love-games/love-calculator",
      });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  }, [result]);

  // Track active section for TOC highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scoreCategoryItems = useMemo(
    () =>
      result
        ? [
            { ...SCORE_CATEGORIES[0], value: result.scores.romantic },
            { ...SCORE_CATEGORIES[1], value: result.scores.emotional },
            { ...SCORE_CATEGORIES[2], value: result.scores.trust },
            { ...SCORE_CATEGORIES[3], value: result.scores.communication },
          ]
        : [],
    [result]
  );

  /* Structured Data */
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://myloveverse.com",
    logo: "https://myloveverse.com/logo.png",
    description: "LoveVerse offers love calculators, relationship compatibility tests, couple quizzes, and romantic tools for couples worldwide.",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    url: "https://myloveverse.com",
    description: "Love and relationship tools, love calculators, compatibility tests, couple quizzes, and romantic resources.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://myloveverse.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Love Calculator by Name - Free Love Percentage Calculator",
    description:
      "Calculate love percentage, romantic compatibility, and soulmate match instantly with the LoveVerse Love Calculator. Free online love test for couples.",
    url: "https://myloveverse.com/love-games/love-calculator",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
        { "@type": "ListItem", position: 2, name: "Love Games", item: "https://myloveverse.com/love-games" },
        { "@type": "ListItem", position: 3, name: "Love Calculator", item: "https://myloveverse.com/love-games/love-calculator" },
      ],
    },
    about: {
      "@type": "Thing",
      name: "Love Compatibility Calculator",
      description: "A free online love calculator that estimates romantic compatibility between two people based on their names.",
    },
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Love Calculator - Love Percentage & Compatibility Test",
    applicationCategory: "EntertainmentApplication",
    operatingSystem: "Web",
    description:
      "Calculate love percentage, romantic compatibility, and soulmate match instantly with the LoveVerse Love Calculator. Free online love test for couples.",
    url: "https://myloveverse.com/love-games/love-calculator",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://myloveverse.com",
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Use the Love Calculator",
    description: "Calculate your love compatibility percentage in three simple steps.",
    totalTime: "PT1M",
    tool: {
      "@type": "HowToTool",
      name: "LoveVerse Love Calculator",
    },
    step: [
      { "@type": "HowToStep", position: 1, name: "Enter Your Name", text: "Type your name in the first input field." },
      { "@type": "HowToStep", position: 2, name: "Enter Partner's Name", text: "Type your partner's name in the second input field." },
      { "@type": "HowToStep", position: 3, name: "Calculate Love Score", text: "Click the Calculate Love button to see your compatibility percentage and love score." },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_DATA.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_35%,#020617_100%)]">

        {/* ---------- FLOATING DECORATIONS ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {FLOATING_DECORATIONS.map((item, i) => (
            <FloatingElement key={i} icon={item.icon} className={item.className} />
          ))}
        </div>

        {/* Gradient blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />

        {/* ========== STICKY NAV BAR (Table of Contents) ========== */}
        <nav
          className="sticky top-0 z-50 w-full bg-[#020617]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
          aria-label="Page navigation"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-1 sm:gap-0 overflow-x-auto scrollbar-none py-2 sm:py-0 sm:h-12">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`whitespace-nowrap px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-[13px] font-bold tracking-wide transition-all duration-300 ${
                    activeNav === link.id
                      ? "bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20 text-fuchsia-200 border border-fuchsia-500/30"
                      : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* ========== COMPACT HERO ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-6 sm:pt-12 lg:pt-16 pb-4" aria-labelledby="love-calculator-title">
          <div className="max-w-7xl mx-auto text-center">
            {/* Badge */}
            <div className="mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.16em] uppercase">
                <Heart className="w-3 h-3 fill-fuchsia-300/50" aria-hidden="true" />
                <span>Viral Romantic Game</span>
              </div>
            </div>

            {/* Title */}
            <h1 id="love-calculator-title" className="text-[32px] sm:text-[64px] lg:text-[80px] xl:text-[96px] font-black tracking-[-0.06em] leading-[0.9] mb-2 sm:mb-4">
              Love
              <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-1 sm:mt-2">
                Calculator
              </span>
            </h1>

            <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-3xl mx-auto font-medium px-2">
              Check your love percentage by entering two names. Discover your compatibility score instantly with our free Love Calculator.
            </p>
          </div>
        </section>

        {/* ========== CALCULATOR SECTION (ABOVE THE FOLD) ========== */}
        <section id="calculator" ref={calculatorRef} className="relative px-4 sm:px-6 lg:px-10 pb-8 sm:pb-16 scroll-mt-20" aria-label="Love Calculator tool">
          <div className="max-w-5xl mx-auto">
            <GlassCard className="p-5 sm:p-8 lg:p-10" glowColor="from-fuchsia-500/15 via-pink-500/8 to-transparent">
              <div className="relative">
                {/* Inputs */}
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-5 mb-5 sm:mb-7">
                  <div>
                    <label htmlFor="yourName" className="block mb-1.5 sm:mb-2 text-[11px] sm:text-sm font-bold text-white/50 uppercase tracking-[0.1em]">
                      Your Name
                    </label>
                    <input
                      id="yourName"
                      type="text"
                      placeholder="Enter your name"
                      value={yourName}
                      onChange={(e) => setYourName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && calculateLove()}
                      className="w-full h-12 sm:h-[68px] rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-sm sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                      autoComplete="off"
                      aria-required="true"
                    />
                  </div>
                  <div>
                    <label htmlFor="partnerName" className="block mb-1.5 sm:mb-2 text-[11px] sm:text-sm font-bold text-white/50 uppercase tracking-[0.1em]">
                      Partner&#39;s Name
                    </label>
                    <input
                      id="partnerName"
                      type="text"
                      placeholder="Enter partner's name"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && calculateLove()}
                      className="w-full h-12 sm:h-[68px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-sm sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                      autoComplete="off"
                      aria-required="true"
                    />
                  </div>
                </div>

                {/* Calculate Button */}
                <button
                  onClick={calculateLove}
                  disabled={!yourName.trim() || !partnerName.trim()}
                  className="group relative w-full h-12 sm:h-[72px] rounded-full overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[13px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                  aria-label="Calculate love compatibility percentage"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white" aria-hidden="true" />
                    <span>Check Your Match</span>
                  </div>
                </button>
              </div>
            </GlassCard>

            {/* ========== RELATED CALCULATORS ========== */}
            <div className="mt-4 sm:mt-6">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <span className="text-[10px] sm:text-xs text-white/30 font-bold uppercase tracking-wider">Related:</span>
                {RELATED_CALCULATORS.map((calc) => (
                  <a
                    key={calc.href}
                    href={calc.href}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/50 hover:text-fuchsia-300 hover:border-fuchsia-500/30 text-[10px] sm:text-xs font-bold transition-all duration-300"
                  >
                    {calc.icon}
                    {calc.label}
                  </a>
                ))}
              </div>
            </div>

            {/* ---------- RESULT SECTION ---------- */}
            {result && (
              <div ref={resultRef} className="mt-6 sm:mt-8 space-y-6 sm:space-y-8" role="region" aria-live="polite" aria-label="Love calculator results">

                {/* Confetti overlay for high scores */}
                {showConfetti && (
                  <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          backgroundColor: ["#d946ef", "#ec4899", "#fbbf24", "#34d399", "#60a5fa"][Math.floor(Math.random() * 5)],
                          animation: `confetti-fall ${1.5 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s forwards`,
                          transform: `rotate(${Math.random() * 360}deg)`,
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* LOVE METER */}
                <GlassCard className="p-6 sm:p-10 lg:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/8 to-transparent">
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] mb-6 sm:mb-8">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                      <span>Your Result</span>
                    </div>

                    <div className="flex justify-center mb-5 sm:mb-6">
                      <LoveMeter percentage={result.percentage} />
                    </div>

                    {/* Category Badge */}
                    <div className="mb-5 sm:mb-6">
                      <span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-pink-500/20 to-amber-500/20 border border-fuchsia-500/30 text-fuchsia-200 text-xs sm:text-base font-bold tracking-wider">
                        {result.category}
                      </span>
                    </div>

                    {/* Names */}
                    <h2 className="text-[22px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3 sm:mb-4 break-words">
                      {result.yourName}{" "}
                      <Heart className="inline-block w-4 h-4 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" />{" "}
                      {result.partnerName}
                    </h2>

                    {/* Message */}
                    <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8 font-medium">
                      {result.message}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                      <button
                        onClick={shareResult}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black text-[11px] sm:text-[13px] tracking-[0.06em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                        aria-label="Share your love calculator result"
                      >
                        <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                        <span>Share Result</span>
                      </button>
                      <button
                        onClick={resetCalculator}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black text-[11px] sm:text-[13px] tracking-[0.06em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                        aria-label="Try another name match"
                      >
                        <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                        <span>Try Another Match</span>
                      </button>
                    </div>
                  </div>
                </GlassCard>

                {/* BREAKDOWN SCORES */}
                <GlassCard className="p-6 sm:p-10 lg:p-12" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                  <div className="relative text-center">
                    <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5 sm:mb-7">
                      <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] bg-gradient-to-r from-transparent to-fuchsia-500/30" />
                      <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 fill-fuchsia-400/30" aria-hidden="true" />
                      <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] bg-gradient-to-l from-transparent to-fuchsia-500/30" />
                    </div>

                    <h3 className="text-[20px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-transparent bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text mb-2 sm:mb-3 break-words">
                      {result.yourName}{" "}
                      <Heart className="inline-block w-4 h-4 sm:w-8 sm:h-8 text-fuchsia-400 fill-fuchsia-400/50" aria-hidden="true" />{" "}
                      {result.partnerName}
                    </h3>

                    <p className="text-white/40 text-[11px] sm:text-sm font-medium tracking-[0.12em] uppercase mb-3 sm:mb-4">
                      {result.category}
                    </p>

                    <p className="text-[40px] sm:text-[72px] lg:text-[80px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-5 sm:mb-7">
                      {result.percentage}%
                    </p>

                    {/* 4 Score Categories */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-4 max-w-lg mx-auto">
                      {scoreCategoryItems.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2.5 sm:p-4 text-center hover:bg-white/[0.05] transition-all duration-300"
                        >
                          <div className="flex items-center justify-center gap-1 mb-1 sm:mb-2">
                            {item.icon}
                            <p className="text-white/40 text-[8px] sm:text-xs font-bold tracking-wider uppercase">{item.label}</p>
                          </div>
                          <p className="text-base sm:text-2xl font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                            {item.value}%
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>

                {/* SHARE CARD */}
                <GlassCard className="p-6 sm:p-10 lg:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/10 to-amber-500/5">
                  <div className="relative">
                    <p className="text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.2em] uppercase mb-4 sm:mb-6">
                      <Heart className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-fuchsia-300 mr-1" aria-hidden="true" />
                      LOVEVERSE
                      <Heart className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-fuchsia-300 ml-1" aria-hidden="true" />
                    </p>

                    <h3 className="text-[20px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3 sm:mb-4 break-words">
                      {result.yourName}{" "}
                      <Heart className="inline-block w-4 h-4 sm:w-6 sm:h-6 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" />{" "}
                      {result.partnerName}
                    </h3>

                    <p className="text-[40px] sm:text-[64px] lg:text-[80px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-3 sm:mb-4">
                      {result.percentage}%
                    </p>

                    <p className="text-white/60 text-xs sm:text-lg font-bold tracking-wider mb-5 sm:mb-8">
                      {result.category}
                    </p>

                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] uppercase">
                      myloveverse.com
                    </p>
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        </section>

        {/* ========== HOW IT WORKS ========== */}
        <section id="how-it-works" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="how-it-works-heading">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-14">
              <h2 id="how-it-works-heading" className="text-[28px] sm:text-[44px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                How It{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Works
                </span>
              </h2>
              <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto font-medium">
                Three simple steps to check your couple match and affection score.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-5 sm:p-8 text-center hover:bg-white/[0.04] transition-all duration-500"
                >
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/10 to-transparent" />
                  </div>
                  <div className="relative z-[1]">
                    {item.icon}
                    <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black tracking-wider mb-2 sm:mb-3">
                      Step {item.step}
                    </span>
                    <h3 className="text-base sm:text-xl font-black mb-1 sm:mb-2">{item.title}</h3>
                    <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== COMPATIBILITY FACTORS ========== */}
        <section id="compatibility-factors" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="factors-heading">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
              <div className="text-center mb-8 sm:mb-10">
                <h2 id="factors-heading" className="text-[24px] sm:text-[38px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Compatibility{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Factors
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto font-medium">
                  This romance calculator evaluates four key dimensions of your couple connection through name analysis.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 sm:gap-6">
                {COMPATIBILITY_FACTORS.map((factor) => (
                  <div key={factor.title} className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 sm:p-7 hover:bg-white/[0.05] transition-all duration-500">
                    <div className="mb-2 sm:mb-3">{factor.icon}</div>
                    <h3 className="text-sm sm:text-lg font-black mb-1 sm:mb-2">{factor.title}</h3>
                    <p className="text-white/45 text-xs sm:text-sm leading-relaxed">{factor.desc}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== HOW THE SCORE IS GENERATED (Priority 3) ========== */}
        <section id="score-explained" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="score-explained-heading">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="score-explained-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                  How Is the Love Calculator{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Score Generated?
                  </span>
                </h2>

                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] space-y-3 sm:space-y-4">
                  <p>
                    The Love Calculator uses a <strong className="text-white/60">deterministic algorithm</strong> that
                    analyzes the individual characters in both names. Each letter is assigned a numerical value based on
                    its position in the alphabet, and these values are combined using a formula that produces a consistent
                    percentage between 60% and 100%.
                  </p>

                  <p>
                    Because the algorithm is deterministic, entering the same names always produces the same result. This
                    means the score isn't random — it's a mathematically derived number based on how the letters
                    in both names interact within the formula.
                  </p>

                  <div className="my-4 sm:my-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/8 via-pink-500/8 to-amber-500/8 border border-white/[0.06]">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Lightbulb className="w-5 h-5 sm:w-7 sm:h-7 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/70 text-[12px] sm:text-[15px] font-bold mb-1">Important Note</p>
                        <p className="text-white/40 text-[11px] sm:text-[14px] leading-relaxed">
                          Results are for <strong className="text-white/50">entertainment purposes only</strong>. A real,
                          lasting relationship depends on <strong className="text-white/50">communication</strong> and{" "}
                          <strong className="text-white/50">trust</strong> — qualities no algorithm can measure. Use this
                          tool as a fun way to connect with your partner, not as a scientific assessment.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== LOVE PSYCHOLOGY & EDUCATIONAL CONTENT ========== */}
        <section id="love-psychology" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="psychology-heading">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="psychology-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                  Understanding Love,{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility & Relationship Chemistry
                  </span>
                </h2>

                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] space-y-3 sm:space-y-4">
                  <p>
                    <strong className="text-white/70">What is a romance calculator?</strong> A fun name match tool that estimates couple chemistry using character-level analysis. It assigns a percentage score based on letter patterns — a format that has gone viral across social media. While not a validated psychological instrument, this playful affection calculator helps couples explore their <strong className="text-white/60">romantic compatibility</strong> and share results with friends. For a deeper dive, try the <a href="/love-tools/relationship-compatibility-test" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Relationship Compatibility Test</a>.
                  </p>

                  <p>
                    <strong className="text-white/70">The psychology of romantic chemistry.</strong> Real <strong className="text-white/60">relationship compatibility</strong> extends beyond name calculations. Psychologists emphasize <strong className="text-white/60">shared values</strong>, <strong className="text-white/60">communication styles</strong>, <strong className="text-white/60">emotional intelligence</strong>, and <strong className="text-white/60">attachment patterns</strong> as key predictors of a lasting <strong className="text-white/60">soulmate connection</strong>.
                  </p>

                  <p>
                    <strong className="text-white/70">Emotional compatibility in relationships.</strong> Dr. Gary Chapman&#39;s Five Love Languages framework shows that partners express affection through words of affirmation, quality time, acts of service, physical touch, and gifts. Understanding your partner&#39;s primary love language can dramatically improve <strong className="text-white/60">emotional compatibility</strong>. Take the <a href="/love-tools/love-language-quiz" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Love Language Quiz</a> to learn yours.
                  </p>

                  <p>
                    Dr. John Gottman&#39;s research on relationship psychology identifies contempt, criticism, defensiveness, and stonewalling as predictors of relationship distress. Couples who instead practice active listening, express regular appreciation, and maintain healthy boundaries report substantially higher satisfaction. These practices build <strong className="text-white/60">trust</strong> and deepen <strong className="text-white/60">attraction</strong> over time.
                  </p>

                  <p>
                    <strong className="text-white/70">Signs of genuine couple chemistry.</strong> Beyond name match scores, real connection manifests through <strong className="text-white/60">natural conversation flow</strong>, <strong className="text-white/60">shared core values</strong> around family and life goals, <strong className="text-white/60">emotional attunement</strong> where partners sense each other&#39;s feelings, and <strong className="text-white/60">mutual growth</strong> where both encourage personal development. The <a href="/love-games/couple-quiz" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Couple Quiz</a> can help assess how well you truly know your partner.
                  </p>

                  <p>
                    <strong className="text-white/70">Building a stronger bond.</strong> Whether your affection score is 60% or 100%, every relationship can deepen. Couples who create <strong className="text-white/60">shared rituals</strong>, practice <strong className="text-white/60">vulnerability</strong>, and prioritize <strong className="text-white/60">quality time</strong> experience deeper intimacy and lasting satisfaction. Use this name match tool as a conversation starter — then invest in nurturing <strong className="text-white/60">trust</strong>, <strong className="text-white/60">attraction</strong>, and emotional closeness. Explore <a href="/relationship-advisor" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">AI Relationship Advice</a> for personalized guidance.
                  </p>

                  <div className="my-4 sm:my-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/8 via-pink-500/8 to-amber-500/8 border border-white/[0.06]">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Lightbulb className="w-5 h-5 sm:w-7 sm:h-7 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/70 text-[12px] sm:text-[15px] font-bold mb-1">A Note on Love Calculators</p>
                        <p className="text-white/40 text-[11px] sm:text-[14px] leading-relaxed">
                          This tool is designed for entertainment, not clinical relationship assessment. Lasting partnerships depend on trust, mutual respect, and effective communication. Use it as a fun way to bond — not as a scientific evaluation of your relationship&#39;s future. For a broader view, the <a href="/love-tools/soulmate-calculator" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Soulmate Calculator</a> offers additional couple insights.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Trust & Disclaimers */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/[0.06]">
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-6">
                    <div className="flex items-start gap-3">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/60 text-[11px] sm:text-sm font-bold">Educational Purpose Only</p>
                        <p className="text-white/35 text-[10px] sm:text-xs leading-relaxed mt-0.5">
                          This love compatibility calculator is for entertainment and educational purposes. Love is a complex human experience that no numerical score can quantify.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/60 text-[11px] sm:text-sm font-bold">Your Privacy Matters</p>
                        <p className="text-white/35 text-[10px] sm:text-xs leading-relaxed mt-0.5">
                          All calculations run locally in your browser. We never store, track, or share any names or results. Your data never leaves your device.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Love Quotes */}
                <div className="mt-6 sm:mt-10 pt-5 sm:pt-8 border-t border-white/[0.06]">
                  <h3 className="text-[16px] sm:text-[26px] font-black tracking-[-0.3px] sm:tracking-[-0.5px] mb-4 sm:mb-6 text-center">
                    Love{" "}
                    <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                      Quotes
                    </span>
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-5">
                    {LOVE_QUOTES.map((quote, i) => (
                      <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-7">
                        <p className="text-white/60 text-xs sm:text-base leading-relaxed italic">
                          &ldquo;{quote}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section id="faq" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="faq-heading">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 id="faq-heading" className="text-[24px] sm:text-[38px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto font-medium">
                  Quick answers about using the LoveVerse compatibility tool.
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-3.5 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-xs sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {openFaq === i && (
                      <div id={`faq-answer-${i}`} className="px-3.5 sm:px-6 pb-3.5 sm:pb-6">
                        <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATED LOVEVERSE TOOLS ========== */}
        <section id="related-tools" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="tools-heading">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-6 sm:mb-10">
              <h2 id="tools-heading" className="text-[24px] sm:text-[38px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                Explore More{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  LoveVerse Tools
                </span>
              </h2>
              <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto font-medium">
                More ways to explore your relationship and deepen your connection.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {RELATIVE_TOOLS.map((tool) => (
                <a
                  key={tool.href}
                  href={tool.href}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-3 sm:p-5 text-center hover:bg-white/[0.04] transition-all duration-500 hover:-translate-y-0.5 sm:hover:-translate-y-1"
                >
                  <div className="flex justify-center mb-1.5 sm:mb-3 text-fuchsia-400/70 group-hover:text-fuchsia-300 transition-colors duration-300">
                    {tool.icon}
                  </div>
                  <h3 className="text-[11px] sm:text-sm font-black text-white/80 group-hover:text-white transition-colors duration-300 mb-0.5 sm:mb-1">
                    {tool.label}
                  </h3>
                  <p className="text-[9px] sm:text-[11px] text-white/40 leading-snug hidden sm:block">{tool.desc}</p>
                </a>
              ))}
            </div>

            {/* Explore More Links */}
            <div className="mt-6 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
              {EXPLORE_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 sm:p-5 flex items-center gap-2 sm:gap-3 hover:bg-white/[0.05] transition-all duration-500"
                >
                  <span className="text-fuchsia-400/70 group-hover:text-fuchsia-300 transition-colors duration-300 shrink-0">
                    {link.icon}
                  </span>
                  <div>
                    <span className="text-[11px] sm:text-sm font-black text-white/80 group-hover:text-white transition-colors duration-300">
                      {link.label}
                    </span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-white/20 group-hover:text-fuchsia-400 group-hover:translate-x-0.5 transition-all duration-300 ml-auto shrink-0" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ========== CTA BANNER ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20" aria-labelledby="cta-heading">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-6 sm:p-14 lg:p-16 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-amber-500/5" />
              <div className="relative z-[1]">
                <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-5 h-5 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
                </div>
                <h2 id="cta-heading" className="text-[24px] sm:text-[44px] leading-[1.1] tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-6">
                  Ready to Test Your{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Love Compatibility
                  </span>
                  ?
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto mb-5 sm:mb-10 font-medium">
                  Check your couple match by name, share your result, and explore more relationship tools to strengthen your connection with LoveVerse.
                </p>
                <a
                  href="#calculator"
                  onClick={(e) => {
                    e.preventDefault();
                    calculatorRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[50px] sm:h-[68px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[12px] sm:text-[17px] tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white" aria-hidden="true" />
                  <span>See Your Result</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />
      </main>

      {/* ---------- GLOBAL STYLES ---------- */}
      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-12px) rotate(3deg); }
          50% { transform: translateY(-20px) rotate(0deg); }
          75% { transform: translateY(-8px) rotate(-3deg); }
        }
        @keyframes float-slow-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-16px) rotate(-4deg); }
          50% { transform: translateY(-24px) rotate(0deg); }
          75% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        @keyframes pulse-slow-delay {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        @keyframes confetti-fall {
          0% { opacity: 1; transform: translateY(-10px) rotate(0deg) scale(1); }
          100% { opacity: 0; transform: translateY(100vh) rotate(720deg) scale(0.3); }
        }
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
      `}</style>
    </>
  );
}