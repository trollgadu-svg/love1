"use client";

import { useState, useRef, useEffect, useCallback, type ReactNode } from "react";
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
  future: Math.min(99, base + Math.floor(Math.random() * 12) - 5),
});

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
   NAVIGATION ANCHOR LINKS
   ============================================================ */
const NAV_LINKS = [
  { id: "calculator", label: "Calculator" },
  { id: "how-it-works", label: "How It Works" },
  { id: "compatibility-factors", label: "Factors" },
  { id: "love-psychology", label: "Love Psychology" },
  { id: "faq", label: "FAQ" },
  { id: "related-tools", label: "More Tools" },
];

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
      future: number;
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

  const shareResult = async () => {
    if (!result) return;
    const text = `❤️ LOVEVERSE ❤️\n\n${result.yourName} ❤️ ${result.partnerName}\n${result.percentage}%\n${result.category}\n\nmyloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Love Calculator",
        text,
        url: "https://myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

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

  /* Structured Data */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Love Games", item: "https://myloveverse.com/love-games" },
      { "@type": "ListItem", position: 3, name: "Love Calculator", item: "https://myloveverse.com/love-games/love-calculator" },
    ],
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
    step: [
      { "@type": "HowToStep", position: 1, name: "Enter Your Name", text: "Type your name in the first input field." },
      { "@type": "HowToStep", position: 2, name: "Enter Partner's Name", text: "Type your partner's name in the second input field." },
      { "@type": "HowToStep", position: 3, name: "Calculate Love Score", text: "Click the Calculate Love button to see your compatibility percentage and love score." },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How accurate is a love calculator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Love calculators are designed for entertainment purposes. While they use fun algorithms to generate scores, the results should be taken as a lighthearted way to celebrate your relationship rather than a scientific measurement of love or compatibility.",
        },
      },
      {
        "@type": "Question",
        name: "What does a 100% love score mean?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A 100% love score on our calculator indicates perfect name compatibility according to our algorithm. It suggests that your names have a strong vibrational alignment, making it a fun result to share and celebrate with your partner.",
        },
      },
      {
        "@type": "Question",
        name: "Is the love calculator free to use?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! The LoveVerse Love Calculator is completely free to use with no limits. You can calculate your love score as many times as you like, try different name combinations, and share your results with anyone.",
        },
      },
      {
        "@type": "Question",
        name: "Does the love calculator work for same-sex couples?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely. Our love calculator works for all couples regardless of gender. Simply enter both names and discover your compatibility score. Love is love.",
        },
      },
      {
        "@type": "Question",
        name: "Does the love calculator store my data?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. All calculations happen locally in your browser. We do not store, save, or transmit any names or results. Your privacy is fully protected.",
        },
      },
      {
        "@type": "Question",
        name: "What is the highest love percentage possible?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The highest possible love percentage on our calculator is 100%. Scores range from 60% to 100%, ensuring every couple receives a positive, uplifting result that celebrates their unique connection.",
        },
      },
      {
        "@type": "Question",
        name: "Can I share my love result on social media?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! You can share your love calculator result as a beautiful image-style card on Instagram, WhatsApp, Facebook, Twitter, or any other platform using the Share button right on the results page.",
        },
      },
      {
        "@type": "Question",
        name: "What makes LoveVerse love calculator different from others?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "LoveVerse offers a premium experience with animated love meters, glassmorphism design, luxury share cards, detailed compatibility categories (romantic chemistry, emotional connection, trust level, future potential), and beautiful floating animations.",
        },
      },
    ],
  };

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-white/10" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Heart className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-white/10" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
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
        <section className="relative px-4 sm:px-6 lg:px-10 pt-6 sm:pt-12 lg:pt-16 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* Badge */}
            <div className="mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.16em] uppercase">
                <Heart className="w-3 h-3 fill-fuchsia-300/50" aria-hidden="true" />
                <span>Viral Romantic Game</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-[32px] sm:text-[64px] lg:text-[80px] xl:text-[96px] font-black tracking-[-0.06em] leading-[0.9] mb-2 sm:mb-4">
              Love
              <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-1 sm:mt-2">
                Calculator
              </span>
            </h1>

            <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-3xl mx-auto font-medium px-2">
              Discover your soulmate percentage, romantic chemistry, and relationship compatibility instantly. The internet&#39;s most popular love test — free and private.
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
                    <span>Calculate Love</span>
                  </div>
                </button>
              </div>
            </GlassCard>

            {/* ---------- RESULT SECTION ---------- */}
            {result && (
              <div ref={resultRef} className="mt-6 sm:mt-8 space-y-6 sm:space-y-8">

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
                      <span>Compatibility Result</span>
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
                        aria-label="Calculate again with new names"
                      >
                        <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                        <span>Calculate Again</span>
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
                      {[
                        { label: "Romantic Chemistry", value: result.scores.romantic, icon: <Heart className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-fuchsia-300 fill-fuchsia-300/40" /> },
                        { label: "Emotional Connection", value: result.scores.emotional, icon: <Sparkles className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-pink-300" /> },
                        { label: "Trust Level", value: result.scores.trust, icon: <ShieldCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-fuchsia-300" /> },
                        { label: "Future Potential", value: result.scores.future, icon: <TrendingUp className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-amber-300" /> },
                      ].map((item) => (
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
                Three simple steps to discover your love compatibility score.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
              {[
                { step: "01", icon: <PenLine className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-3 sm:mb-4" />, title: "Enter Names", desc: "Type your name and your partner's name to begin the compatibility calculation." },
                { step: "02", icon: <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 fill-fuchsia-400/50 mx-auto mb-3 sm:mb-4" />, title: "Calculate Love", desc: "Our algorithm analyzes name compatibility and generates your unique love percentage." },
                { step: "03", icon: <Share2 className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-3 sm:mb-4" />, title: "Share Results", desc: "Share your beautiful love score card with your partner and friends on social media." },
              ].map((item) => (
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
                  Our love calculator analyzes multiple dimensions of relationship compatibility.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 sm:gap-6">
                {[
                  { icon: <Heart className="w-6 h-6 sm:w-9 sm:h-9 text-fuchsia-400 fill-fuchsia-400/40" />, title: "Romantic Chemistry", desc: "The natural spark and romantic attraction between two individuals based on name energy alignment." },
                  { icon: <Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-pink-400" />, title: "Emotional Connection", desc: "Depth of emotional understanding, empathy and the ability to connect on a soul level." },
                  { icon: <ShieldCheck className="w-6 h-6 sm:w-9 sm:h-9 text-fuchsia-400" />, title: "Trust Level", desc: "Foundation of mutual trust, reliability and the security within the relationship." },
                  { icon: <TrendingUp className="w-6 h-6 sm:w-9 sm:h-9 text-amber-400" />, title: "Future Potential", desc: "Long-term compatibility outlook and the potential for a lasting, growing relationship." },
                ].map((factor) => (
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

        {/* ========== LOVE PSYCHOLOGY & EDUCATIONAL CONTENT ========== */}
        <section id="love-psychology" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="psychology-heading">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="psychology-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                  Understanding Love &{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>

                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] space-y-3 sm:space-y-4">
                  <p>
                    <strong className="text-white/70">What is a Love Calculator?</strong> A love calculator is a fun and romantic online tool that estimates compatibility between two people based on their names. By analyzing the letters and characters in both names, it generates a percentage score representing romantic potential. While not scientifically validated, love calculators have become a viral sensation with millions of couples sharing scores across social media.
                  </p>

                  <p>
                    <strong className="text-white/70">The Psychology of Romantic Compatibility.</strong> Real relationship compatibility extends far beyond name calculations. Psychologists identify <strong className="text-white/60">shared values</strong>, <strong className="text-white/60">communication styles</strong>, <strong className="text-white/60">emotional intelligence</strong>, and <strong className="text-white/60">attachment patterns</strong> as key predictors of relationship success. The <em>Love Language Theory</em> by Dr. Gary Chapman suggests that partners express love in five distinct ways — and understanding your partner&#39;s primary love language can dramatically improve relationship satisfaction.
                  </p>

                  <div className="my-4 sm:my-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/8 via-pink-500/8 to-amber-500/8 border border-white/[0.06]">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Lightbulb className="w-5 h-5 sm:w-7 sm:h-7 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/70 text-[12px] sm:text-[15px] font-bold mb-1">Expert Note on Love Calculators</p>
                        <p className="text-white/40 text-[11px] sm:text-[14px] leading-relaxed">
                          Love calculators are designed for entertainment. True relationship success depends on trust, communication, mutual respect, and emotional connection. Use this tool as a fun way to celebrate your bond — not as a scientific assessment of your relationship&#39;s potential.
                        </p>
                      </div>
                    </div>
                  </div>

                  <p>
                    <strong className="text-white/70">Signs of Romantic Compatibility.</strong> Beyond calculator scores, real compatibility shows through: <strong className="text-white/60">natural chemistry</strong> where conversations flow effortlessly, <strong className="text-white/60">shared core values</strong> about life and relationships, <strong className="text-white/60">emotional attunement</strong> where partners understand each other&#39;s feelings, and <strong className="text-white/60">mutual growth</strong> where both partners support each other&#39;s personal development. While our love calculator gives you a fun percentage, these real-world indicators matter far more for long-term relationship happiness.
                  </p>

                  <p>
                    <strong className="text-white/70">Building Stronger Relationships.</strong> Whether your love score is 60% or 100%, every relationship can grow stronger. Research in relationship psychology highlights that couples who practice <strong className="text-white/60">active listening</strong>, express <strong className="text-white/60">regular appreciation</strong>, create <strong className="text-white/60">shared rituals</strong>, and maintain <strong className="text-white/60">healthy boundaries</strong> report significantly higher relationship satisfaction. Use our love calculator as a conversation starter — then invest in the real work of building a lasting connection.
                  </p>
                </div>

                {/* Trust & Disclaimers */}
                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/[0.06]">
                  <div className="grid sm:grid-cols-2 gap-3 sm:gap-6">
                    <div className="flex items-start gap-3">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/60 text-[11px] sm:text-sm font-bold">Educational Disclaimer</p>
                        <p className="text-white/35 text-[10px] sm:text-xs leading-relaxed mt-0.5">
                          This love calculator is for entertainment and educational purposes only. Love and relationships are complex human experiences that cannot be reduced to a numerical score.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-white/60 text-[11px] sm:text-sm font-bold">Your Privacy Matters</p>
                        <p className="text-white/35 text-[10px] sm:text-xs leading-relaxed mt-0.5">
                          All calculations happen locally in your browser. We do not store, track, or share any personal information you enter. Your data never leaves your device.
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
                    {[
                      "Love is not about how many days, months, or years you've been together. Love is about how much you love each other every single day.",
                      "A soulmate is not found. A soulmate is recognized. When you meet your soulmate, you'll know.",
                      "The best thing to hold onto in life is each other. Love is the bridge between two hearts.",
                      "True love stories never have endings. Every love story is beautiful, but ours is my favorite.",
                    ].map((quote, i) => (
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
                  Everything you need to know about the LoveVerse Love Calculator.
                </p>
              </div>

              <div className="max-w-4xl mx-auto space-y-3">
                {[
                  { q: "How accurate is a love calculator?", a: "Love calculators are designed for entertainment purposes. While they use fun algorithms to generate scores, the results should be taken as a lighthearted way to celebrate your relationship rather than a scientific measurement." },
                  { q: "What does a 100% love score mean?", a: "A 100% love score on our calculator indicates perfect name compatibility according to our algorithm. It suggests strong vibrational alignment between the names, making it a fun result to celebrate with your partner." },
                  { q: "Can names predict relationship success?", a: "Names alone cannot predict relationship success. Real relationships thrive on communication, trust, respect, and shared values. Our tool is purely for entertainment." },
                  { q: "Is the love calculator free?", a: "Yes! The LoveVerse Love Calculator is completely free. You can calculate your love score unlimited times and share your results with anyone." },
                  { q: "Does the love calculator store my data?", a: "No. All calculations happen locally in your browser. We do not store, save, or transmit any names or results. Your privacy is fully protected." },
                  { q: "Can I use it on mobile?", a: "Yes! The LoveVerse Love Calculator is fully responsive and works perfectly on all devices including smartphones, tablets, and desktop computers." },
                  { q: "What makes LoveVerse different from other love calculators?", a: "LoveVerse offers a premium experience with animated love meters, glassmorphism design, luxury share cards, detailed compatibility categories, floating animations, and a privacy-first approach." },
                  { q: "Does the love calculator work for same-sex couples?", a: "Absolutely. Our love calculator works for all couples regardless of gender. Simply enter both names and discover your compatibility score." },
                ].map((faq, i) => (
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
                Discover more ways to explore your relationship and deepen your connection.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {[
                { href: "/love-games/couple-quiz", label: "Couple Quiz", desc: "How well do you know your partner?", icon: <Users className="w-5 h-5 sm:w-7 sm:h-7" /> },
                { href: "/love-tools/relationship-compatibility-test", label: "Compatibility Test", desc: "Deep relationship analysis", icon: <Heart className="w-5 h-5 sm:w-7 sm:h-7" /> },
                { href: "/love-tools/love-language-quiz", label: "Love Language Quiz", desc: "Discover your love language", icon: <BookOpen className="w-5 h-5 sm:w-7 sm:h-7" /> },
                { href: "/love-games", label: "All Love Games", desc: "More fun couple games", icon: <Sparkles className="w-5 h-5 sm:w-7 sm:h-7" /> },
                { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", desc: "Find your cosmic match", icon: <Star className="w-5 h-5 sm:w-7 sm:h-7" /> },
                { href: "/relationship-advisor", label: "AI Relationship Advisor", desc: "Get personalized advice", icon: <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" /> },
              ].map((tool) => (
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
              {[
                { href: "/love-tools", label: "All Love Tools", icon: <Wrench className="w-4 h-4 sm:w-5 sm:h-5" /> },
                { href: "/quotes", label: "Love Quotes", icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" /> },
                { href: "/proposal-ideas", label: "Proposal Ideas", icon: <Gem className="w-4 h-4 sm:w-5 sm:h-5" /> },
                { href: "/love-stories", label: "Love Stories", icon: <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" /> },
              ].map((link) => (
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
        <section className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20">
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
                <h2 className="text-[24px] sm:text-[44px] leading-[1.1] tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-6">
                  Ready to Discover Your{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Love Score
                  </span>
                  ?
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto mb-5 sm:mb-10 font-medium">
                  Calculate your love compatibility, share your result, and explore more ways to deepen your connection with LoveVerse.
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
                  <span>Calculate Your Love Score</span>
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