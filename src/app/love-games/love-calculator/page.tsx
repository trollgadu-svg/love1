"use client";


import { useState, useRef, useEffect, type ReactNode } from "react";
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
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- LOCAL CALCULATION ---------- */
const calculateLovePercentage = (
  yourName: string,
  partnerName: string
) => {
  const combined =
    yourName.trim().toLowerCase() +
    partnerName.trim().toLowerCase();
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

/* ---------- FLOATING ELEMENT ---------- */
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

/* ---------- LOVE METER SVG ---------- */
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
        <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-300 fill-fuchsia-300 mb-1 animate-pulse" />
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.3)]">
          {percentage}%
        </span>
      </div>
    </div>
  );
}

/* ---------- GLASS CARD WRAPPER ---------- */
function GlassCard({
  children,
  className = "",
  glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent",
}: {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}) {
  return (
    <div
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

/* ---------- MAIN PAGE ---------- */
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

  const resultRef = useRef<HTMLDivElement>(null);

  const calculateLove = () => {
    if (!yourName.trim() || !partnerName.trim()) return;
    const percentage = calculateLovePercentage(yourName, partnerName);
    setResult({
      percentage,
      message: getLoveMessage(percentage),
      yourName: yourName.trim(),
      partnerName: partnerName.trim(),
      category: getCategory(percentage),
      scores: getCategoryScores(percentage),
    });
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const resetCalculator = () => {
    setYourName("");
    setPartnerName("");
    setResult(null);
  };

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

  {/* BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://loveverse.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Src\",\"item\":\"https://loveverse.com/src\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"App\",\"item\":\"https://loveverse.com/src/app\"},{\"@type\":\"ListItem\",\"position\":4,\"name\":\"Love Games\",\"item\":\"https://loveverse.com/src/app/love-games\"},{\"@type\":\"ListItem\",\"position\":5,\"name\":\"Love Calculator\",\"item\":\"https://loveverse.com/src/app/love-games/love-calculator\"}]}" }}
      />
return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Love Calculator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Calculate love percentage and compatibility online.",
            url: "https://myloveverse.com/love-games/love-calculator",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "How accurate is a love calculator?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Love calculators are designed for entertainment purposes. While they use fun algorithms to generate scores, the results should be taken as a lighthearted way to celebrate your relationship rather than a scientific measurement.",
                },
              },
              {
                "@type": "Question",
                name: "What does a 100% love score mean?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "A 100% love score on our calculator indicates perfect name compatibility according to our algorithm. It suggests that your names have a strong vibrational alignment.",
                },
              },
              {
                "@type": "Question",
                name: "How do compatibility calculators work?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Compatibility calculators analyze name patterns, character codes, and letter combinations to generate a score. Our algorithm processes both names together to determine romantic potential.",
                },
              },
              {
                "@type": "Question",
                name: "Is the love calculator free to use?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes! The LoveVerse Love Calculator is completely free. You can calculate your love score unlimited times and share your results with anyone.",
                },
              },
              {
                "@type": "Question",
                name: "What makes LoveVerse love calculator different?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "LoveVerse offers a premium experience with animated love meters, glassmorphism design, luxury share cards, detailed compatibility categories, and beautiful floating animations.",
                },
              },
              {
                "@type": "Question",
                name: "Does the love calculator store my data?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. All calculations happen locally in your browser. We do not store or save any names or results. Your privacy is fully protected.",
                },
              },
            ],
          }),
        }}
      />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_35%,#020617_100%)]">
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement
            icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />}
            className="top-[5%] left-[3%] animate-float-slow"
          />
          <FloatingElement
            icon={<Sparkles className="w-5 h-5 text-white/10" />}
            className="top-[10%] right-[6%] animate-float-slow-delay"
          />
          <FloatingElement
            icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />}
            className="top-[25%] left-[12%] animate-float-slow"
          />
          <FloatingElement
            icon={<Gem className="w-4 h-4 text-white/10" />}
            className="top-[35%] right-[3%] animate-float-slow-delay"
          />
          <FloatingElement
            icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />}
            className="top-[50%] left-[2%] animate-float-slow"
          />
          <FloatingElement
            icon={<Sparkles className="w-4 h-4 text-white/10" />}
            className="top-[55%] right-[10%] animate-float-slow-delay"
          />
          <FloatingElement
            icon={<Heart className="w-5 h-5 text-white/10 fill-white/10" />}
            className="top-[70%] left-[8%] animate-float-slow"
          />
          <FloatingElement
            icon={<Gem className="w-4 h-4 text-white/10" />}
            className="top-[80%] right-[4%] animate-float-slow-delay"
          />
          <FloatingElement
            icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />}
            className="top-[90%] left-[15%] animate-float-slow"
          />
          <FloatingElement
            icon={<Infinity className="w-5 h-5 text-white/10" />}
            className="top-[45%] left-[20%] animate-float-slow-delay"
          />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[40%] left-[40%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Heart className="w-3 h-3 fill-fuchsia-300/50" />
                Viral Romantic Compatibility Game
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[38px] sm:text-[70px] lg:text-[90px] xl:text-[120px] font-black tracking-[-0.08em] leading-[0.9]">
                Love
                <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-2">
                  Calculator
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Discover your soulmate percentage, romantic chemistry, emotional connection, and relationship compatibility with the LoveVerse Love Calculator.
              </p>
            </div>

            {/* PREMIUM HERO MOCKUP */}
            <div className="max-w-sm mx-auto mb-8 sm:mb-12">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
                </div>
                <div className="relative z-[1]">
                  <div className="inline-flex items-center max-w-7xl gap-1 px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] font-black tracking-wider uppercase mb-4">
                    <Sparkles className="w-3 h-3" />
                    Live Preview
                  </div>
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center shadow-[0_0_30px_rgba(217,70,239,0.3)]">
                      <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-[28px] sm:text-[34px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                        98%
                      </p>
                      <p className="text-white/50 text-[11px] font-bold tracking-wider uppercase">
                        Soulmate Match
                      </p>
                    </div>
                  </div>
                  <p className="text-white/60 max-w-7xl text-sm font-bold tracking-wide">
                    Virat <Heart className="inline-block w-3 h-3 text-fuchsia-300 fill-fuchsia-300 mx-1" /> Anuskha
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- CALCULATOR + RESULT SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            {/* CALCULATOR CARD */}
            <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
              <div className="relative">
                {/* INPUTS */}
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label
                      htmlFor="yourName"
                      className="block mb-2 text-sm font-medium text-white/60"
                    >
                      Your Name
                    </label>
                    <input
                      id="yourName"
                      type="text"
                      placeholder="Enter your name"
                      value={yourName}
                      onChange={(e) => setYourName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && calculateLove()}
                      className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="partnerName"
                      className="block mb-2 text-sm font-medium text-white/60"
                    >
                      Partner Name
                    </label>
                    <input
                      id="partnerName"
                      type="text"
                      placeholder="Enter partner's name"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && calculateLove()}
                      className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                    />
                  </div>
                </div>

                {/* BUTTON */}
                <button
                  onClick={calculateLove}
                  className="group relative w-full h-14 sm:h-[78px] rounded-full overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[15px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center justify-center gap-3">
                    <Heart className="w-5 h-5 fill-white" />
                    Calculate Love
                  </div>
                </button>
              </div>
            </GlassCard>

            {/* ---------- RESULT (directly below) ---------- */}
            {result && (
              <div ref={resultRef} className="mt-8 sm:mt-10 space-y-8">
                {/* LOVE METER (Circular Progress Ring) */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-8">
                      <Sparkles className="w-4 h-4" />
                      Compatibility Result
                    </div>

                    {/* Animated Love Meter */}
                    <div className="flex justify-center mb-6">
                      <LoveMeter percentage={result.percentage} />
                    </div>

                    {/* Category */}
                    <div className="mb-6">
                      <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-pink-500/20 to-amber-500/20 border border-fuchsia-500/30 text-fuchsia-200 text-sm sm:text-base font-bold tracking-wider">
                        {result.category}
                      </span>
                    </div>

                    {/* NAMES */}
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.yourName}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.partnerName}
                    </h3>

                    {/* MESSAGE */}
                    <p className="text-white/50 text-[15px] sm:text-[17px] leading-relaxed max-w-7xl mx-auto mb-8 font-medium">
                      {result.message}
                    </p>

                    {/* ACTION BUTTONS */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        onClick={shareResult}
                        className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                      >
                        <Share2 className="w-4 h-4" />
                        Share Result
                      </button>
                      <button
                        onClick={resetCalculator}
                        className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                      >
                        <RefreshCw className="w-4 h-4" />
                        Calculate Again
                      </button>
                    </div>
                  </div>
                </GlassCard>

                {/* ---------- COUPLE LUXURY CARD (Glassmorphism) ---------- */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
                  <div className="relative">
                    {/* Divider ornament */}
                    <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                      <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-fuchsia-500/30" />
                      <Heart className="w-5 h-5 text-fuchsia-400 fill-fuchsia-400/30" />
                      <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-fuchsia-500/30" />
                    </div>

                    {/* Names */}
                    <h3 className="text-[24px] sm:text-[48px] leading-tight tracking-[-2px] font-black text-transparent bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text mb-3 break-words">
                      {result.yourName}{" "}
                      <Heart className="inline-block w-6 h-6 sm:w-10 sm:h-10 text-fuchsia-400 fill-fuchsia-400/50" />{" "}
                      {result.partnerName}
                    </h3>

                    <p className="text-white/40 text-sm sm:text-base font-medium tracking-[0.15em] uppercase mb-4">
                      {result.category}
                    </p>

                    {/* Big percentage */}
                    <p className="text-[56px] sm:text-[80px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-6 sm:mb-8">
                      {result.percentage}%
                    </p>

                    {/* Result Categories */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto">
                      {[
                        {
                          label: "Romantic Chemistry",
                          value: result.scores.romantic,
                          icon: <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-300 fill-fuchsia-300/40" />,
                        },
                        {
                          label: "Emotional Connection",
                          value: result.scores.emotional,
                          icon: <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-pink-300" />,
                        },
                        {
                          label: "Trust Level",
                          value: result.scores.trust,
                          icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-300" />,
                        },
                        {
                          label: "Future Potential",
                          value: result.scores.future,
                          icon: <Star className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 fill-amber-300/40" />,
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 sm:p-4 text-center hover:bg-white/[0.05] transition-all duration-300"
                        >
                          <div className="flex items-center justify-center gap-1.5 mb-1 sm:mb-2">
                            {item.icon}
                            <p className="text-white/40 text-[9px] sm:text-xs font-bold tracking-wider uppercase">
                              {item.label}
                            </p>
                          </div>
                          <p className="text-lg sm:text-2xl font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                            {item.value}%
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Divider ornament */}
                    <div className="flex items-center justify-center gap-4 mt-6 sm:mt-8">
                      <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-fuchsia-500/30" />
                      <Heart className="w-5 h-5 text-fuchsia-400 fill-fuchsia-400/30" />
                      <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-fuchsia-500/30" />
                    </div>
                  </div>
                </GlassCard>

                {/* ---------- SHARE IMAGE CARD ---------- */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/10 to-amber-500/5">
                  <div className="relative">
                    {/* Brand */}
                    <p className="text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Heart className="inline-block w-4 h-4 fill-fuchsia-300 mr-1" />
                      LOVEVERSE
                      <Heart className="inline-block w-4 h-4 fill-fuchsia-300 ml-1" />
                    </p>

                    {/* Names */}
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.yourName}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.partnerName}
                    </h3>

                    {/* Percentage */}
                    <p className="text-[56px] sm:text-[72px] lg:text-[96px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-4">
                      {result.percentage}%
                    </p>

                    {/* Category */}
                    <p className="text-white/60 text-sm sm:text-lg font-bold tracking-wider mb-8">
                      {result.category}
                    </p>

                    {/* Domain */}
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      myloveverse.com
                    </p>
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        </section>

        {/* ---------- HOW IT WORKS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <h2 className="text-[32px] sm:text-[48px] leading-tight tracking-[-2px] font-black mb-4">
                How It{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Works
                </span>
              </h2>
              <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto font-medium">
                Three simple steps to discover your love compatibility.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  icon: <PenLine className="w-10 h-10 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-4" />,
                  title: "Enter Names",
                  desc: "Type your name and your partner's name to begin the compatibility calculation.",
                },
                {
                  step: "02",
                  icon: <Heart className="w-10 h-10 sm:w-12 sm:h-12 text-fuchsia-400 fill-fuchsia-400/50 mx-auto mb-4" />,
                  title: "Calculate Love",
                  desc: "Our algorithm analyzes name compatibility and generates your unique love percentage.",
                },
                {
                  step: "03",
                  icon: <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-4" />,
                  title: "Share Results",
                  desc: "Share your beautiful love score card with your partner and friends.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 sm:p-8 text-center hover:bg-white/[0.04] transition-all duration-500"
                >
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/10 to-transparent" />
                  </div>
                  <div className="relative z-[1]">
                    {item.icon}
                    <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black tracking-wider mb-3">
                      Step {item.step}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black mb-2">{item.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- COMPATIBILITY FACTORS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
              <div className="relative">
                <div className="text-center mb-10">
                  <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                    Compatibility{" "}
                    <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                      Factors
                    </span>
                  </h2>
                  <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto font-medium">
                    Our love calculator analyzes multiple dimensions of
                    relationship compatibility.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {[
                    {
                      icon: <Heart className="w-8 h-8 sm:w-9 sm:h-9 text-fuchsia-400 fill-fuchsia-400/40" />,
                      title: "Romantic Chemistry",
                      desc: "The natural spark and romantic attraction between two individuals based on name energy alignment.",
                    },
                    {
                      icon: <Heart className="w-8 h-8 sm:w-9 sm:h-9 text-pink-400 fill-pink-400/50" />,
                      title: "Emotional Connection",
                      desc: "Depth of emotional understanding, empathy and the ability to connect on a soul level.",
                    },
                    {
                      icon: <ShieldCheck className="w-8 h-8 sm:w-9 sm:h-9 text-fuchsia-400" />,
                      title: "Trust Level",
                      desc: "Foundation of mutual trust, reliability and the security within the relationship.",
                    },
                    {
                      icon: <TrendingUp className="w-8 h-8 sm:w-9 sm:h-9 text-amber-400" />,
                      title: "Future Potential",
                      desc: "Long-term compatibility outlook and the potential for a lasting, growing relationship.",
                    },
                  ].map((factor) => (
                    <div
                      key={factor.title}
                      className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 sm:p-7 hover:bg-white/[0.05] transition-all duration-500"
                    >
                      <div className="mb-3">{factor.icon}</div>
                      <h3 className="text-base sm:text-lg font-black mb-2">
                        {factor.title}
                      </h3>
                      <p className="text-white/45 text-sm leading-relaxed">
                        {factor.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- LOVE QUOTES ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                Love{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Quotes
                </span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {[
                "Love is not about how many days, months, or years you've been together. Love is about how much you love each other every single day.",
                "A soulmate is not found. A soulmate is recognized. When you meet your soulmate, you'll know.",
                "The best thing to hold onto in life is each other. Love is the bridge between two hearts.",
                "True love stories never have endings. Every love story is beautiful, but ours is my favorite.",
              ].map((quote, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-5 sm:p-7"
                >
                  <p className="text-white/60 text-sm sm:text-base leading-relaxed italic">
                    &ldquo;{quote}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- SEO CONTENT: What Is A Love Calculator ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Is A Love Calculator?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  A love calculator is a fun and romantic online tool that
                  estimates the compatibility between two people based on
                  their names. By analyzing the letters and characters in
                  both names, the love calculator generates a percentage
                  score that represents the romantic potential between two
                  individuals.
                </p>
                <p>
                  Love calculators have become a viral sensation across
                  social media platforms, with millions of couples sharing
                  their love scores online. While not scientifically proven,
                  these tools provide a delightful way for couples to
                  celebrate their relationship and share their love with
                  friends and followers.
                </p>
                <p>
                  The LoveVerse Love Calculator takes this experience to the
                  next level with a premium design, real-time calculation,
                  and beautiful shareable cards that make every love score
                  feel special and memorable.
                </p>
                <p>
                  Our love percentage calculator uses a unique algorithm
                  that considers name energy alignment to produce scores
                  ranging from 60% to 100%, ensuring every couple gets a
                  meaningful and uplifting result that celebrates their
                  unique connection.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: How Love Compatibility Works ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How Love Compatibility Works
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Love compatibility calculators work by analyzing the
                  unique characteristics of each name. Every letter carries
                  a specific energy, and when two names are combined, they
                  create a unique vibrational pattern that can indicate
                  romantic potential.
                </p>
                <p>
                  The LoveVerse name compatibility test processes both names
                  through a sophisticated algorithm that evaluates letter
                  patterns, name length, and character combinations to
                  determine how well two people match romantically.
                </p>
                <p>
                  While compatibility calculators are primarily for
                  entertainment, many people find that the results
                  surprisingly reflect the true nature of their
                  relationship. Whether you score 60% or 100%, every love
                  story is unique and beautiful in its own way.
                </p>
                <p>
                  Our relationship compatibility calculator considers
                  multiple dimensions including romantic chemistry,
                  emotional connection, trust level, and future potential to
                  provide a comprehensive view of your relationship's
                  strengths.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: Can A Love Calculator Predict Relationships ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Can A Love Calculator Predict Relationships?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Love calculators are designed for entertainment purposes
                  and cannot scientifically predict relationship outcomes.
                  However, they serve as a wonderful tool for couples to
                  engage with each other, spark conversations about their
                  relationship, and celebrate their love in a fun way.
                </p>
                <p>
                  The true value of a love compatibility test lies not in
                  the numerical score, but in the joy it brings to couples
                  who use it together. Sharing a love calculator result can
                  strengthen bonds, create memorable moments, and add a
                  touch of romance to any relationship.
                </p>
                <p>
                  What makes the LoveVerse soulmate calculator special is
                  the premium experience it delivers. From the beautiful
                  animated love meter to the luxury share cards, every
                  element is designed to make couples feel special and
                  celebrated.
                </p>
                <p>
                  Remember, the best relationships are built on trust,
                  communication, and mutual respect &mdash; not on
                  calculator scores. Use our love calculator as a fun way to
                  express your love and share it with the world.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: Love Calculator By Name ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Love Calculator By Name
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  The LoveVerse love calculator by name is one of the most popular ways to check romantic compatibility online. By simply entering two names, our love percentage calculator uses a unique algorithm that analyzes the letter patterns and character codes of each name to generate a personalized compatibility score.
                </p>
                <p>
                  Unlike generic love tests, our name-based love calculator provides a tailored experience that feels personal and meaningful. Each name combination produces a unique result, making every love score special and one-of-a-kind. Whether you are checking your compatibility with a crush, partner, or spouse, the love calculator by name offers an exciting glimpse into your romantic potential.
                </p>
                <p>
                  Many couples use our online love calculator as a fun relationship activity. Enter your names, discover your love percentage, and share the result as a beautiful love card with your partner. It is a perfect way to celebrate your unique connection and add a touch of romance to your day.
                </p>
                <p>
                  The LoveVerse name love calculator is completely free and works on any device. You can check unlimited name combinations, making it the perfect tool for couples, friends, and anyone curious about their love compatibility score.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: Signs Of Romantic Compatibility ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Signs Of Romantic Compatibility
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Romantic compatibility goes beyond just a love calculator score. While our love compatibility test provides a fun percentage, real relationship compatibility can be observed through various signs and behaviors that indicate a strong connection between two people.
                </p>
                <p>
                  One of the strongest signs of romantic compatibility is natural chemistry. When two people click effortlessly, conversations flow easily, and time spent together feels meaningful. Couples with high compatibility often finish each other's sentences, share similar values, and feel completely comfortable being themselves around each other.
                </p>
                <p>
                  Emotional connection is another crucial sign of relationship compatibility. Partners who understand each other's feelings, support each other through challenges, and celebrate each other's successes tend to have stronger, more lasting relationships. Trust, respect, and open communication are the foundations of any compatible partnership.
                </p>
                <p>
                  While our couple compatibility test gives you a fun love percentage, remember that true compatibility is built through shared experiences, mutual understanding, and genuine care for each other. Use our love calculator as a starting point for conversations about your relationship, and celebrate the unique bond you share with your partner.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: How To Improve Relationship Compatibility ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How To Improve Relationship Compatibility
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Whether your love calculator score is 60% or 100%, every relationship has room to grow and strengthen. Improving relationship compatibility is about building deeper connections, enhancing communication, and creating shared experiences that bring you closer together as a couple.
                </p>
                <p>
                  Communication is the cornerstone of any strong relationship. Partners who practice active listening, express their feelings openly, and resolve conflicts with empathy tend to have higher relationship compatibility. Make time for meaningful conversations, ask about each other's day, and show genuine interest in your partner's thoughts and feelings.
                </p>
                <p>
                  Shared activities and common interests also play a vital role in relationship compatibility. Finding hobbies you both enjoy, going on regular date nights, and creating traditions together strengthens your bond. Whether it is cooking together, watching movies, or exploring new places, shared experiences create lasting memories and deepen your connection.
                </p>
                <p>
                  Trust and respect are non-negotiable in any compatible relationship. Being reliable, keeping promises, and respecting each other's boundaries builds a strong foundation for lasting love. Use our love compatibility calculator as a fun tool to celebrate your relationship, but remember that the real work of building compatibility happens through everyday acts of love and kindness.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  {
                    q: "How accurate is a love calculator?",
                    a: "Love calculators are designed for entertainment purposes. While they use fun algorithms to generate scores, the results should be taken as a lighthearted way to celebrate your relationship rather than a scientific measurement.",
                  },
                  {
                    q: "Can true love be measured?",
                    a: "True love cannot be measured by any calculator. Love is a complex emotion that goes beyond numbers and percentages. Our love calculator is a fun tool to share with your partner.",
                  },
                  {
                    q: "What does a 100% love score mean?",
                    a: "A 100% love score on our calculator indicates perfect name compatibility according to our algorithm. It suggests that your names have a strong vibrational alignment.",
                  },
                  {
                    q: "How do compatibility calculators work?",
                    a: "Compatibility calculators analyze name patterns, character codes, and letter combinations to generate a score. Our algorithm processes both names together to determine romantic potential.",
                  },
                  {
                    q: "Can names predict relationship success?",
                    a: "Names alone cannot predict relationship success. Real relationships thrive on communication, trust, respect and shared values. Our tool is purely for entertainment.",
                  },
                  {
                    q: "Is the love calculator free to use?",
                    a: "Yes! The LoveVerse Love Calculator is completely free. You can calculate your love score unlimited times and share your results with anyone.",
                  },
                  {
                    q: "Can I share my love result on social media?",
                    a: "Absolutely! You can share your love calculator result as a beautiful image card on Instagram, WhatsApp, Facebook, Twitter, or any other platform.",
                  },
                  {
                    q: "Does the love calculator work for same-sex couples?",
                    a: "Yes! Our love calculator works for all couples regardless of gender. Simply enter both names and discover your compatibility score.",
                  },
                  {
                    q: "What is the highest love percentage possible?",
                    a: "The highest possible love percentage on our calculator is 100%. Scores range from 60% to 100%, ensuring every couple gets a positive result.",
                  },
                  {
                    q: "How many times can I use the love calculator?",
                    a: "You can use the love calculator as many times as you want. Try different name combinations, check compatibility with friends, or keep recalculating your score.",
                  },
                  {
                    q: "Does the love calculator store my data?",
                    a: "No. All calculations happen locally in your browser. We do not store or save any names or results. Your privacy is fully protected.",
                  },
                  {
                    q: "Can I use the love calculator on mobile?",
                    a: "Yes! The LoveVerse Love Calculator is fully responsive and works perfectly on all devices including smartphones, tablets, and desktop computers.",
                  },
                  {
                    q: "What makes LoveVerse love calculator different?",
                    a: "LoveVerse offers a premium experience with animated love meters, glassmorphism design, luxury share cards, detailed compatibility categories, and beautiful floating animations.",
                  },
                  {
                    q: "Is there a limit on name length?",
                    a: "No, there is no limit. You can enter any name length. However, typical first names work best for the most balanced results.",
                  },
                  {
                    q: "Why did I get a specific percentage?",
                    a: "Your percentage is calculated based on the combined character codes of both names. Different name combinations produce different energy patterns, resulting in unique scores.",
                  },
                ].map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === i ? null : i)
                      }
                      className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <span className="text-sm sm:text-base font-bold pr-4">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                        <p className="text-white/50 text-sm leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- RELATED LOVE GAMES ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-amber-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Love Games
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto mb-8 font-medium">
                  Discover romantic couple games, fun compatibility
                  challenges, relationship quizzes and unforgettable love
                  experiences only on LoveVerse.
                </p>
                <a
                  href="/love-games"
                  className="inline-flex items-center justify-center gap-3 px-10 h-[60px] sm:h-[70px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                >
                  <Star className="w-5 h-5 fill-white" />
                  Explore Love Games
                </a>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider/>
      </main>

      {/* ---------- GLOBAL STYLES ---------- */}
      <style jsx global>{`
        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-12px) rotate(3deg);
          }
          50% {
            transform: translateY(-20px) rotate(0deg);
          }
          75% {
            transform: translateY(-8px) rotate(-3deg);
          }
        }
        @keyframes float-slow-delay {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-16px) rotate(-4deg);
          }
          50% {
            transform: translateY(-24px) rotate(0deg);
          }
          75% {
            transform: translateY(-10px) rotate(4deg);
          }
        }
        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }
        @keyframes pulse-slow-delay {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.08);
          }
        }
        .animate-float {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
        .animate-float-slow-delay {
          animation: float-slow-delay 12s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        .animate-pulse-slow-delay {
          animation: pulse-slow-delay 8s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}