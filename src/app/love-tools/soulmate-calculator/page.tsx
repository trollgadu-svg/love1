"use client";



import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  ShieldCheck,
  TrendingUp,
  Gem,
  Infinity,
  CalendarHeart,
  Crown,
  Diamond,
  CheckCircle2,
  AlertCircle,
  BookHeart,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- ZODIAC DATA ---------- */
const ZODIAC_SIGNS = {
  ARIES: { symbol: "♈", name: "Aries", element: "Fire", dates: "Mar 21 – Apr 19", color: "#FF4D4D" },
  TAURUS: { symbol: "♉", name: "Taurus", element: "Earth", dates: "Apr 20 – May 20", color: "#5C8A5C" },
  GEMINI: { symbol: "♊", name: "Gemini", element: "Air", dates: "May 21 – Jun 20", color: "#FFCC00" },
  CANCER: { symbol: "♋", name: "Cancer", element: "Water", dates: "Jun 21 – Jul 22", color: "#4DC4C4" },
  LEO: { symbol: "♌", name: "Leo", element: "Fire", dates: "Jul 23 – Aug 22", color: "#FF8C00" },
  VIRGO: { symbol: "♍", name: "Virgo", element: "Earth", dates: "Aug 23 – Sep 22", color: "#8B7355" },
  LIBRA: { symbol: "♎", name: "Libra", element: "Air", dates: "Sep 23 – Oct 22", color: "#FF69B4" },
  SCORPIO: { symbol: "♏", name: "Scorpio", element: "Water", dates: "Oct 23 – Nov 21", color: "#8B0000" },
  SAGITTARIUS: { symbol: "♐", name: "Sagittarius", element: "Fire", dates: "Nov 22 – Dec 21", color: "#9B59B6" },
  CAPRICORN: { symbol: "♑", name: "Capricorn", element: "Earth", dates: "Dec 22 – Jan 19", color: "#2C3E50" },
  AQUARIUS: { symbol: "♒", name: "Aquarius", element: "Air", dates: "Jan 20 – Feb 18", color: "#00CED1" },
  PISCES: { symbol: "♓", name: "Pisces", element: "Water", dates: "Feb 19 – Mar 20", color: "#4169E1" },
} as const;

type ZodiacKey = keyof typeof ZODIAC_SIGNS;

function getSunSign(month: number, day: number): ZodiacKey {
  const m = month;
  const d = day;
  if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return "ARIES";
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return "TAURUS";
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return "GEMINI";
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return "CANCER";
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return "LEO";
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return "VIRGO";
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return "LIBRA";
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return "SCORPIO";
  if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return "SAGITTARIUS";
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return "CAPRICORN";
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return "AQUARIUS";
  return "PISCES";
}

/* ---------- SOULMATE CALCULATION ---------- */
function calculateSoulmateScore(
  name1: string,
  bday1: { month: number; day: number },
  name2: string,
  bday2: { month: number; day: number }
) {
  // Name-based component (like love calculator)
  const combined = name1.trim().toLowerCase() + name2.trim().toLowerCase();
  let nameTotal = 0;
  for (let i = 0; i < combined.length; i++) {
    nameTotal += combined.charCodeAt(i);
  }
  const nameScore = (nameTotal % 41) + 60;

  // Zodiac-based component
  const z1 = getSunSign(bday1.month, bday1.day);
  const z2 = getSunSign(bday2.month, bday2.day);
  const z1Info = ZODIAC_SIGNS[z1];
  const z2Info = ZODIAC_SIGNS[z2];

  let zodiacScore = 75;
  if (z1Info.element === z2Info.element) zodiacScore += 15;
  else if (
    (z1Info.element === "Fire" && z2Info.element === "Air") ||
    (z1Info.element === "Air" && z2Info.element === "Fire") ||
    (z1Info.element === "Earth" && z2Info.element === "Water") ||
    (z1Info.element === "Water" && z2Info.element === "Earth")
  ) zodiacScore += 10;
  else zodiacScore += 5;

  // Combined score (weighted: 40% name, 50% zodiac, 10% random)
  const randomFactor = Math.floor(Math.random() * 9) + 1;
  const overall = Math.round(nameScore * 0.4 + zodiacScore * 0.5 + randomFactor);
  const finalScore = Math.min(99, Math.max(60, overall));

  return {
    percentage: finalScore,
    zodiac1: z1,
    zodiac2: z2,
    element1: z1Info.element,
    element2: z2Info.element,
    symbol1: z1Info.symbol,
    symbol2: z2Info.symbol,
    signName1: z1Info.name,
    signName2: z2Info.name,
  };
}

const getMatchLevel = (pct: number) => {
  if (pct >= 96) return { label: "Twin Flame Energy", sub: "Cosmic soulmate connection" };
  if (pct >= 90) return { label: "Soulmate Connection", sub: "Deep spiritual bond" };
  if (pct >= 80) return { label: "Deep Soul Bond", sub: "Strong emotional alignment" };
  if (pct >= 70) return { label: "Promising Match", sub: "Growing spiritual connection" };
  return { label: "Kindred Spirits", sub: "Beautiful connection forming" };
};

const getBreakdownScores = (base: number) => ({
  emotional: Math.min(99, base + Math.floor(Math.random() * 8) - 2),
  romantic: Math.min(99, base + Math.floor(Math.random() * 10) - 4),
  trust: Math.min(99, base + Math.floor(Math.random() * 6) - 1),
  future: Math.min(99, base + Math.floor(Math.random() * 12) - 5),
});

const getStrengths = () => {
  const all = [
    "Strong emotional connection",
    "Natural attraction",
    "Similar life goals",
    "High relationship stability",
    "Deep mutual respect",
    "Excellent communication",
    "Shared spiritual values",
    "Unwavering loyalty",
    "Complementary personalities",
    "Powerful chemistry",
  ];
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4);
};

const getChallenges = () => {
  const all = [
    "Different communication styles",
    "Occasional emotional sensitivity",
    "Varying social preferences",
    "Different approaches to conflict",
    "Independent streaks",
    "Contrasting love languages",
  ];
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 2);
};

const getAdvice = (pct: number) => {
  if (pct >= 95) return "Focus on honest communication and shared experiences to strengthen your soulmate bond. Your cosmic connection is rare—nurture it with gratitude and presence.";
  if (pct >= 90) return "Deepen your emotional intimacy through open conversations and shared adventures. Your soulmate connection has incredible potential for lifelong growth.";
  if (pct >= 85) return "Keep building trust through consistency and vulnerability. Your bond grows stronger with each moment of authentic connection and mutual understanding.";
  if (pct >= 75) return "Focus on understanding each other's emotional needs. Every soulmate journey requires patience, compassion, and willingness to grow together.";
  return "Love is a journey of discovery. Focus on building trust, sharing experiences, and communicating openly to deepen your connection.";
};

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
          <linearGradient id="soulMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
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
          stroke="url(#soulMeterGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Diamond className="w-6 h-6 sm:w-8 sm:h-8 text-amber-300 fill-amber-300 mb-1 animate-pulse" />
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.3)]">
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
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      <div className="relative z-[1]">{children}</div>
      <div
        className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`}
      />
    </div>
  );
}

/* ---------- ANIMATED BAR ---------- */
function AnimatedBar({ label, value, color }: { label: string; value: number; icon: ReactNode; color: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-white/60 text-sm font-medium">{label}</span>
        <span className="text-white font-black text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-[1500ms] ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, #fbbf24)`,
            boxShadow: `0 0 20px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function SoulmateCalculatorPage() {
  const [person1Name, setPerson1Name] = useState("");
  const [person1Birthday, setPerson1Birthday] = useState("");
  const [person2Name, setPerson2Name] = useState("");
  const [person2Birthday, setPerson2Birthday] = useState("");
  const [result, setResult] = useState<{
    percentage: number;
    name1: string;
    name2: string;
    matchLevel: { label: string; sub: string };
    scores: { emotional: number; romantic: number; trust: number; future: number };
    strengths: string[];
    challenges: string[];
    advice: string;
    zodiac1: ZodiacKey;
    zodiac2: ZodiacKey;
    symbol1: string;
    symbol2: string;
    signName1: string;
    signName2: string;
    element1: string;
    element2: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  const parseBirthday = (dateStr: string) => {
    const parts = dateStr.split("-");
    if (parts.length !== 3) return null;
    return { month: parseInt(parts[1], 10), day: parseInt(parts[2], 10) };
  };

  const calculateSoulmate = () => {
    if (!person1Name.trim() || !person2Name.trim() || !person1Birthday || !person2Birthday) return;

    const bday1 = parseBirthday(person1Birthday);
    const bday2 = parseBirthday(person2Birthday);
    if (!bday1 || !bday2) return;

    const { percentage, zodiac1, zodiac2, symbol1, symbol2, signName1, signName2, element1, element2 } =
      calculateSoulmateScore(person1Name.trim(), bday1, person2Name.trim(), bday2);

    setResult({
      percentage,
      name1: person1Name.trim(),
      name2: person2Name.trim(),
      matchLevel: getMatchLevel(percentage),
      scores: getBreakdownScores(percentage),
      strengths: getStrengths(),
      challenges: getChallenges(),
      advice: getAdvice(percentage),
      zodiac1,
      zodiac2,
      symbol1,
      symbol2,
      signName1,
      signName2,
      element1,
      element2,
    });
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const resetCalculator = () => {
    setPerson1Name("");
    setPerson1Birthday("");
    setPerson2Name("");
    setPerson2Birthday("");
    setResult(null);
  };

  const shareResult = async () => {
    if (!result) return;
    const text = `💎 LOVEVERSE 💎\n\nSoulmate Match\n${result.name1} ❤️ ${result.name2}\n${result.percentage}%\n${result.matchLevel.label}\n\nwww.myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Soulmate Calculator",
        text,
        url: "https://www.myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Soulmate Calculator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Calculate soulmate compatibility, emotional connection, and relationship potential online.",
            url: "https://www.myloveverse.com/love-tools/soulmate-calculator",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
              { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" },
              { "@type": "ListItem", position: 3, name: "Soulmate Calculator", item: "https://www.myloveverse.com/love-tools/soulmate-calculator" },
            ],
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
                name: "What is a soulmate?",
                acceptedAnswer: { "@type": "Answer", text: "A soulmate is a person with whom you have a deep, natural affinity. It involves mutual love, respect, understanding, and a connection that transcends physical attraction. Soulmates often feel like they have known each other for lifetimes." },
              },
              {
                "@type": "Question",
                name: "How do soulmate calculators work?",
                acceptedAnswer: { "@type": "Answer", text: "Soulmate calculators use algorithms that analyze names and birth dates to determine compatibility. They combine name numerology with zodiac sign compatibility to generate a percentage score representing soulmate potential." },
              },
              {
                "@type": "Question",
                name: "Can a soulmate calculator predict relationships?",
                acceptedAnswer: { "@type": "Answer", text: "Soulmate calculators are designed for entertainment and self-reflection. While they provide fun insights into compatibility, true relationship success depends on communication, trust, shared values, and mutual effort." },
              },
              {
                "@type": "Question",
                name: "What is the difference between a soulmate and twin flame?",
                acceptedAnswer: { "@type": "Answer", text: "A soulmate is a harmonious match who complements you, while a twin flame is believed to be your mirror soul—an intense, often challenging connection that pushes you to grow. Twin flames are rarer and more intense than soulmate connections." },
              },
              {
                "@type": "Question",
                name: "Can soulmates have different zodiac signs?",
                acceptedAnswer: { "@type": "Answer", text: "Absolutely. While some zodiac pairings are naturally more compatible, soulmate connections can and do exist between any two signs. Love and spiritual connection transcend astrological boundaries." },
              },
              {
                "@type": "Question",
                name: "Can soulmates break up?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, even soulmates can experience challenges and separations. A soulmate connection doesn't guarantee a perfect relationship—it signifies a deep spiritual bond that often leads to growth, whether together or apart." },
              },
              {
                "@type": "Question",
                name: "How accurate are soulmate calculators?",
                acceptedAnswer: { "@type": "Answer", text: "Soulmate calculators are fun tools for entertainment. While they use meaningful algorithms combining name energy and zodiac compatibility, the results should be enjoyed as a lighthearted way to explore your connection." },
              },
              {
                "@type": "Question",
                name: "Do I need a birthday for soulmate calculation?",
                acceptedAnswer: { "@type": "Answer", text: "The LoveVerse Soulmate Calculator uses both names and birthdays for a comprehensive analysis. Names provide energy alignment while birthdays determine zodiac compatibility for a complete soulmate reading." },
              },
              {
                "@type": "Question",
                name: "What does a 100% soulmate score mean?",
                acceptedAnswer: { "@type": "Answer", text: "A 100% soulmate score indicates perfect name and zodiac alignment according to our algorithm. It suggests an exceptionally strong spiritual and romantic connection between two people." },
              },
              {
                "@type": "Question",
                name: "Can soulmates be just friends?",
                acceptedAnswer: { "@type": "Answer", text: "Yes. Soulmate connections can exist in friendships too. A platonic soulmate is someone who understands you deeply, shares your values, and supports your growth—without romantic involvement." },
              },
              {
                "@type": "Question",
                name: "Is there only one soulmate for everyone?",
                acceptedAnswer: { "@type": "Answer", text: "Many spiritual traditions suggest there are multiple soulmates for each person. Soulmates can appear as romantic partners, friends, family members, or mentors who help you grow and evolve." },
              },
              {
                "@type": "Question",
                name: "How do I know if I found my soulmate?",
                acceptedAnswer: { "@type": "Answer", text: "Signs you found your soulmate include feeling an instant connection, deep comfort being yourself, effortless communication, shared values, mutual growth, and a sense of coming home when you are with them." },
              },
              {
                "@type": "Question",
                name: "What is the best zodiac match for soulmates?",
                acceptedAnswer: { "@type": "Answer", text: "While every pairing is unique, water signs (Cancer, Scorpio, Pisces) and earth signs (Taurus, Virgo, Capricorn) often create deep soulmate bonds. Fire and air signs also generate passionate soulmate connections." },
              },
              {
                "@type": "Question",
                name: "Can a soulmate relationship be toxic?",
                acceptedAnswer: { "@type": "Answer", text: "Even deep connections can face challenges. A soulmate bond should uplift and support you. If a relationship causes more pain than growth, it may be a karmic lesson rather than a healthy soulmate connection." },
              },
              {
                "@type": "Question",
                name: "Does the soulmate calculator store my data?",
                acceptedAnswer: { "@type": "Answer", text: "No. All calculations happen locally in your browser. We do not store, save, or share any names, birthdays, or results. Your privacy is fully protected." },
              },
              {
                "@type": "Question",
                name: "Why use LoveVerse soulmate calculator?",
                acceptedAnswer: { "@type": "Answer", text: "LoveVerse offers a premium soulmate calculator with zodiac integration, animated compatibility meters, glassmorphism design, luxury share cards, detailed breakdown scores, and personalized relationship insights." },
              },
            ],
          }),
        }}
      />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#1e1b4b_0%,#111827_35%,#020617_100%)]">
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
            icon={<Diamond className="w-4 h-4 text-amber-300/20 fill-amber-300/20" />}
            className="top-[18%] left-[15%] animate-float-slow"
          />
          <FloatingElement
            icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />}
            className="top-[25%] left-[12%] animate-float-slow"
          />
          <FloatingElement
            icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />}
            className="top-[35%] right-[3%] animate-float-slow-delay"
          />
          <FloatingElement
            icon={<Crown className="w-4 h-4 text-amber-300/20" />}
            className="top-[42%] left-[5%] animate-float-slow"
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
            icon={<Diamond className="w-5 h-5 text-amber-300/20 fill-amber-300/20" />}
            className="top-[65%] left-[20%] animate-float-slow"
          />
          <FloatingElement
            icon={<Heart className="w-5 h-5 text-white/10 fill-white/10" />}
            className="top-[70%] left-[8%] animate-float-slow"
          />
          <FloatingElement
            icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />}
            className="top-[80%] right-[4%] animate-float-slow-delay"
          />
          <FloatingElement
            icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />}
            className="top-[90%] left-[15%] animate-float-slow"
          />
          <FloatingElement
            icon={<Infinity className="w-5 h-5 text-amber-300/20" />}
            className="top-[45%] left-[20%] animate-float-slow-delay"
          />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-amber-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Diamond className="w-3 h-3 fill-amber-300/50" />
                Cosmic Soulmate Discovery
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[32px] sm:text-[40px] lg:text-[70px] xl:text-[90px] font-black tracking-[-0.08em] leading-[0.9]">
                Soulmate
                <span className="block bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Calculator
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Calculate your soulmate compatibility,
                emotional connection, romantic chemistry,
                and relationship potential instantly.
              </p>
            </div>

            {/* PREMIUM HERO MOCKUP */}
            <div className="max-w-7xl mx-auto mb-8 sm:mb-12">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
                </div>
                <div className="relative z-[1]">
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-black tracking-wider uppercase mb-4">
                    <Sparkles className="w-3 h-3" />
                    Live Preview
                  </div>
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-fuchsia-600 to-amber-400 flex items-center justify-center shadow-[0_0_30px_rgba(217,70,239,0.3)]">
                      <Diamond className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-[28px] sm:text-[34px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                        96%
                      </p>
                      <p className="text-white/50 text-[11px] font-bold tracking-wider uppercase">
                        Soulmate Connection
                      </p>
                    </div>
                  </div>
                  <p className="text-white/60 text-sm font-bold tracking-wide">
                    Raj <Heart className="inline-block w-3 h-3 text-fuchsia-300 fill-fuchsia-300 mx-1" /> Deepika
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
            <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
              <div className="relative">
                {/* INPUTS */}
                <div className="mb-8">
                  <h3 className="text-lg sm:text-xl font-black mb-2 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-xs font-black">1</span>
                    Person 1
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="p1Name" className="block mb-2 text-sm font-medium text-white/60">Your Name</label>
                      <input
                        id="p1Name"
                        type="text"
                        placeholder="Enter your name"
                        value={person1Name}
                        onChange={(e) => setPerson1Name(e.target.value)}
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/30 outline-none focus:border-amber-400/50 focus:shadow-[0_0_20px_rgba(251,191,36,0.1)] transition-all duration-300 font-medium"
                      />
                    </div>
                    <div>
                      <label htmlFor="p1Bday" className="block mb-2 text-sm font-medium text-white/60">Birthday</label>
                      <input
                        id="p1Bday"
                        type="date"
                        value={person1Birthday}
                        onChange={(e) => setPerson1Birthday(e.target.value)}
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white outline-none focus:border-amber-400/50 focus:shadow-[0_0_20px_rgba(251,191,36,0.1)] transition-all duration-300 font-medium [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg sm:text-xl font-black mb-2 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-xs font-black">2</span>
                    Person 2
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="p2Name" className="block mb-2 text-sm font-medium text-white/60">Partner Name</label>
                      <input
                        id="p2Name"
                        type="text"
                        placeholder="Enter partner's name"
                        value={person2Name}
                        onChange={(e) => setPerson2Name(e.target.value)}
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white placeholder:text-white/30 outline-none focus:border-amber-400/50 focus:shadow-[0_0_20px_rgba(251,191,36,0.1)] transition-all duration-300 font-medium"
                      />
                    </div>
                    <div>
                      <label htmlFor="p2Bday" className="block mb-2 text-sm font-medium text-white/60">Birthday</label>
                      <input
                        id="p2Bday"
                        type="date"
                        value={person2Birthday}
                        onChange={(e) => setPerson2Birthday(e.target.value)}
                        className="w-full h-14 sm:h-[72px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-base sm:text-lg text-white outline-none focus:border-amber-400/50 focus:shadow-[0_0_20px_rgba(251,191,36,0.1)] transition-all duration-300 font-medium [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </div>

                {/* BUTTON */}
                <button
                  onClick={calculateSoulmate}
                  className="group relative w-full h-14 sm:h-[78px] rounded-full overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[15px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center justify-center gap-3">
                    <Diamond className="w-5 h-5 fill-white" />
                    Discover Soulmate Match
                  </div>
                </button>
              </div>
            </GlassCard>

            {/* ---------- RESULT ---------- */}
            {result && (
              <div ref={resultRef} className="mt-8 sm:mt-10 space-y-8">
                {/* LOVE METER */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/10 via-pink-500/5 to-fuchsia-500/5">
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-8">
                      <Sparkles className="w-4 h-4" />
                      Soulmate Score
                    </div>

                    <div className="flex justify-center mb-6">
                      <LoveMeter percentage={result.percentage} />
                    </div>

                    {/* Match Level */}
                    <div className="mb-6">
                      <span className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-fuchsia-500/20 border border-amber-500/30 text-amber-200 text-base sm:text-lg font-black tracking-wider">
                        {result.matchLevel.label}
                      </span>
                      <p className="text-white/40 text-sm mt-2 font-medium">{result.matchLevel.sub}</p>
                    </div>

                    {/* NAMES */}
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.name1}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.name2}
                    </h3>

                    {/* Zodiac Info */}
                    <div className="flex items-center justify-center gap-4 mb-8">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.06]">
                        <span className="text-2xl">{result.symbol1}</span>
                        <span className="text-white/60 text-sm font-medium">{result.signName1}</span>
                      </div>
                      <span className="text-white/30 text-sm">+</span>
                      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.06]">
                        <span className="text-2xl">{result.symbol2}</span>
                        <span className="text-white/60 text-sm font-medium">{result.signName2}</span>
                      </div>
                    </div>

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

                {/* ---------- COUPLE CARD ---------- */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/8 via-pink-500/5 to-fuchsia-500/5">
                  <div className="relative">
                    <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                      <div className="h-px flex-1 max-w-[1400px] bg-gradient-to-r from-transparent to-amber-500/30" />
                      <Diamond className="w-5 h-5 text-amber-400 fill-amber-400/30" />
                      <div className="h-px flex-1 max-w-[1400px] bg-gradient-to-l from-transparent to-amber-500/30" />
                    </div>

                    <h3 className="text-[24px] sm:text-[48px] leading-tight tracking-[-2px] font-black text-transparent bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text mb-3 break-words">
                      {result.name1}{" "}
                      <Heart className="inline-block w-6 h-6 sm:w-10 sm:h-10 text-fuchsia-400 fill-fuchsia-400/50" />{" "}
                      {result.name2}
                    </h3>

                    <p className="text-white/40 text-sm sm:text-base font-medium tracking-[0.15em] uppercase mb-4">
                      Soulmate Compatibility
                    </p>

                    <p className="text-[56px] sm:text-[80px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mb-6 sm:mb-8">
                      {result.percentage}%
                    </p>

                    {/* Zodiac element badges */}
                    <div className="flex items-center justify-center gap-3 mb-8">
                      <span className="px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-white/50 text-xs font-medium">
                        {result.symbol1} {result.element1}
                      </span>
                      <Heart className="w-3 h-3 text-fuchsia-400 fill-fuchsia-400/50" />
                      <span className="px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-white/50 text-xs font-medium">
                        {result.element2} {result.symbol2}
                      </span>
                    </div>

                    {/* Compatibility Breakdown */}
                    <div className="max-w-7xl mx-auto space-y-4 mb-8">
                      <AnimatedBar
                        label="Emotional Bond"
                        value={result.scores.emotional}
                        icon={<Heart className="w-4 h-4" />}
                        color="#d946ef"
                      />
                      <AnimatedBar
                        label="Romantic Chemistry"
                        value={result.scores.romantic}
                        icon={<Sparkles className="w-4 h-4" />}
                        color="#ec4899"
                      />
                      <AnimatedBar
                        label="Trust Potential"
                        value={result.scores.trust}
                        icon={<ShieldCheck className="w-4 h-4" />}
                        color="#f59e0b"
                      />
                      <AnimatedBar
                        label="Future Together"
                        value={result.scores.future}
                        icon={<Star className="w-4 h-4" />}
                        color="#fbbf24"
                      />
                    </div>

                    <div className="flex items-center justify-center gap-4 mt-6 sm:mt-8">
                      <div className="h-px flex-1 max-w-[1400px] bg-gradient-to-r from-transparent to-amber-500/30" />
                      <Diamond className="w-5 h-5 text-amber-400 fill-amber-400/30" />
                      <div className="h-px flex-1 max-w-[1400px] bg-gradient-to-l from-transparent to-amber-500/30" />
                    </div>
                  </div>
                </GlassCard>

                {/* ---------- SOULMATE INSIGHTS ---------- */}
                <GlassCard className="p-8 sm:p-12" glowColor="from-fuchsia-500/8 via-pink-500/5 to-amber-500/5">
                  <div className="relative">
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-4">
                        <BookHeart className="w-4 h-4" />
                        Soulmate Insights
                      </div>
                      <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-7xl mx-auto">
                        Your relationship shows deep emotional alignment, strong communication, and long-term compatibility.
                      </p>
                    </div>

                    {/* Strengths & Challenges */}
                    <div className="grid sm:grid-cols-2 gap-6 mb-8">
                      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
                        <h4 className="text-base font-black mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          Strengths
                        </h4>
                        <ul className="space-y-3">
                          {result.strengths.map((s, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                              <span className="text-emerald-400 mt-0.5">✓</span>
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
                        <h4 className="text-base font-black mb-4 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-400" />
                          Challenges
                        </h4>
                        <ul className="space-y-3">
                          {result.challenges.map((c, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                              <span className="text-amber-400 mt-0.5">•</span>
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Relationship Advice */}
                    <div className="rounded-2xl bg-gradient-to-b from-amber-500/10 via-pink-500/5 to-transparent border border-amber-500/20 p-6 sm:p-8 text-center">
                      <Crown className="w-8 h-8 text-amber-400 mx-auto mb-3" />
                      <h4 className="text-base sm:text-lg font-black mb-3">Soulmate Advice</h4>
                      <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-7xl mx-auto">
                        {result.advice}
                      </p>
                    </div>
                  </div>
                </GlassCard>

                {/* ---------- SHARE CARD ---------- */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/15 via-pink-500/10 to-fuchsia-500/5">
                  <div className="relative">
                    <p className="text-amber-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 ml-1" />
                    </p>

                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">
                      Soulmate Match
                    </p>

                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.name1}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.name2}
                    </h3>

                    <p className="text-[56px] sm:text-[72px] lg:text-[96px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mb-4">
                      {result.percentage}%
                    </p>

                    <p className="text-white/60 text-sm sm:text-lg font-bold tracking-wider mb-2">
                      {result.matchLevel.label}
                    </p>
                    <p className="text-white/30 text-xs font-medium tracking-widest uppercase mb-8">
                      Written In The Stars
                    </p>

                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      www.myloveverse.com
                    </p>
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        </section>

        {/* ---------- SEO CONTENT: What Is A Soulmate ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Is A Soulmate?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  A soulmate is often described as a person with whom you have a deep and natural affinity. The concept transcends mere romantic attraction—it involves a profound connection that feels destined, as if the universe brought you together. Soulmates share an intuitive understanding of each other, often finishing each other's sentences, feeling each other's emotions, and experiencing an undeniable sense of familiarity from the moment they meet.
                </p>
                <p>
                  The idea of soulmates has existed for centuries across cultures and spiritual traditions. Ancient Greek philosophy spoke of soulmates as two halves of a whole, separated at birth and destined to find each other. In Eastern traditions, soulmates are connected by karmic threads woven across multiple lifetimes. Modern interpretations describe soulmates as partners who challenge, support, and elevate each other to become the best versions of themselves.
                </p>
                <p>
                  A soulmate connection goes beyond physical attraction or shared interests. It is characterized by emotional safety, spiritual alignment, and an unspoken bond that makes both individuals feel completely understood. When you meet your soulmate, there is often an instant recognition—a feeling of coming home to someone you have always known.
                </p>
                <p>
                  Soulmates are not limited to romantic partnerships. Some people find soulmate connections in friendships, family relationships, or even mentorship bonds. What defines a soulmate is the depth of the connection, the mutual growth it inspires, and the sense that the relationship was meant to be. The LoveVerse Soulmate Calculator helps you explore this cosmic connection by analyzing name energy and zodiac compatibility to reveal your soulmate potential.
                </p>
                <p>
                  While the concept of soulmates is deeply romantic, it is important to understand that soulmate relationships require effort, communication, and commitment. A soulmate connection provides a strong foundation, but building a lasting relationship requires both partners to nurture their bond with love, respect, and understanding. Our soulmate compatibility calculator offers a beautiful starting point for exploring the depth of your connection.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: How Soulmate Compatibility Works ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How Soulmate Compatibility Works
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Soulmate compatibility is a beautiful blend of spiritual alignment, emotional resonance, and cosmic connection. The LoveVerse Soulmate Calculator combines two powerful methods to assess soulmate potential: name energy analysis and zodiac sign compatibility. Together, these approaches provide a comprehensive view of the spiritual and romantic bond between two individuals.
                </p>
                <p>
                  Name energy analysis is based on the principle that every name carries a unique vibrational frequency. The letters in a name, their sequence, and their numerical values all contribute to a person's energetic signature. When two names are combined, their energies interact in specific ways that can indicate harmony, attraction, and long-term compatibility. Our soulmate test algorithm processes these patterns to generate a meaningful compatibility percentage.
                </p>
                <p>
                  Zodiac sign compatibility adds another dimension to soulmate calculation. The positions of the sun at the time of birth influence personality traits, emotional tendencies, and relationship patterns. Some zodiac pairings naturally create deeper soulmate connections due to element compatibility—water signs connect profoundly with earth signs, while fire and air signs generate passionate and dynamic partnerships. Our soulmate compatibility calculator considers these astrological factors to provide a richer, more accurate reading.
                </p>
                <p>
                  The combination of name analysis and zodiac compatibility creates a powerful tool for exploring soulmate connections. Your name represents your chosen identity in this lifetime, while your birth chart reflects the cosmic energies that shape your soul. When both align harmoniously with another person, the result indicates a strong soulmate potential. Our relationship soulmate calculator uses a weighted algorithm that gives 50% weight to zodiac compatibility and 40% to name energy, with the remaining 10% accounting for the unique magic of every connection.
                </p>
                <p>
                  It is important to remember that soulmate compatibility is about more than a numerical score. True soulmate connections are built on trust, communication, shared values, and mutual growth. Our soulmate match calculator provides a fun and insightful way to explore your spiritual alignment, but the real beauty of a soulmate relationship unfolds through everyday moments of love, understanding, and shared experiences.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: Signs You Found Your Soulmate ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Signs You Found Your Soulmate
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Recognizing your soulmate is a profound experience that combines intuition, emotion, and spiritual awareness. While a soulmate compatibility test can provide fun insights, there are real-world signs that indicate you have found a deep soul connection. These signs go beyond physical attraction and reveal the spiritual bond that defines a true soulmate relationship.
                </p>
                <p>
                  <strong>Emotional Comfort.</strong> One of the strongest signs of a soulmate connection is the ability to be completely yourself around the other person. You feel safe expressing your fears, dreams, and vulnerabilities without judgment. There is no need to wear masks or pretend to be someone you are not. Your soulmate accepts you fully, including your imperfections, and this acceptance creates a profound sense of emotional safety that allows both partners to grow.
                </p>
                <p>
                  <strong>Trust.</strong> Soulmate relationships are built on an unshakable foundation of trust. You instinctively know that your partner has your best interests at heart. Jealousy, insecurity, and doubt rarely enter the relationship because the connection is rooted in mutual respect and confidence. This deep trust allows both partners to maintain their individuality while building a life together.
                </p>
                <p>
                  <strong>Communication.</strong> Soulmates share an almost telepathic level of communication. You can often sense what your partner is thinking or feeling without words. Conversations flow naturally, and even silences feel comfortable and meaningful. When conflicts arise—and they will—soulmates approach them with empathy and a genuine desire to understand rather than win. This soulmate communication style strengthens the bond rather than weakening it.
                </p>
                <p>
                  <strong>Mutual Growth.</strong> A soulmate relationship inspires both partners to become better versions of themselves. Your soulmate challenges you to grow, supports your ambitions, and celebrates your successes. The relationship creates a safe space for personal development while fostering a shared vision for the future. Soulmates grow together, not apart, and their individual journeys enrich their collective bond.
                </p>
                <p>
                  <strong>Shared Values.</strong> While opposites can attract, soulmates share core values that create alignment in the most important areas of life. Whether it is family, spirituality, career ambitions, or personal ethics, having aligned values ensures that both partners are moving in the same direction. This doesn't mean agreeing on everything—but it does mean sharing a fundamental understanding of what matters most.
                </p>
                <p>
                  <strong>Natural Chemistry.</strong> Soulmate chemistry is effortless and magnetic. From the first meeting, there is an undeniable spark—a feeling of recognition that goes beyond physical attraction. Time together feels meaningful, and even ordinary moments become special. This natural chemistry creates a bond that withstands challenges and grows stronger with time.
                </p>
                <p>
                  When you experience these signs together, you may have found your soulmate. Use the LoveVerse soulmate compatibility calculator as a fun way to explore your connection, but trust your heart to recognize the real thing. The most accurate soulmate test is the love you feel, the peace you find, and the growth you experience together.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: Soulmate vs Twin Flame ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Soulmate vs Twin Flame
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  The terms "soulmate" and "twin flame" are often used interchangeably, but they describe very different types of spiritual connections. Understanding the distinction between a soulmate vs twin flame can help you identify the nature of your most profound relationships. Both connections are powerful, but they serve different purposes in your spiritual journey.
                </p>
                <p>
                  <strong>What Is A Soulmate?</strong> A soulmate is a harmonious match—a kindred spirit with whom you share natural compatibility, emotional understanding, and mutual respect. Soulmate relationships feel comfortable, supportive, and nurturing. They are partnerships of equals who complement each other beautifully. Soulmates bring peace, stability, and joy into your life. They feel like home.
                </p>
                <p>
                  <strong>Characteristics of Soulmate Connections:</strong> Soulmate relationships are characterized by ease and flow. Communication comes naturally, conflicts are resolved with empathy, and both partners feel seen and appreciated. Soulmates share similar values, life goals, and approaches to relationships. The connection deepens over time, creating a bond of trust and intimacy that grows stronger with each passing year. Soulmate love is steady, reliable, and deeply fulfilling.
                </p>
                <p>
                  <strong>What Is A Twin Flame?</strong> A twin flame is believed to be your mirror soul—the other half of your spiritual essence. Unlike the harmonious nature of a soulmate, a twin flame connection is often intense, challenging, and transformative. Twin flames push each other to confront their deepest fears, heal old wounds, and evolve spiritually. The twin flame journey is not about comfort—it is about growth.
                </p>
                <p>
                  <strong>Characteristics of Twin Flame Relationships:</strong> Twin flame connections are marked by intense magnetism, powerful chemistry, and frequent challenges. Twin flames often experience periods of separation and reunion as they work through their individual healing journeys. The relationship can feel chaotic at times, but it serves a higher purpose of spiritual awakening and personal transformation. Twin flames mirror each other's strengths and weaknesses, forcing both partners to confront aspects of themselves they might otherwise avoid.
                </p>
                <p>
                  <strong>Key Differences Between Soulmate and Twin Flame:</strong> The soulmate connection is about harmony and partnership, while the twin flame connection is about growth and transformation. Soulmate relationships tend to be stable and enduring from the start, while twin flame relationships often involve a roller coaster of intense highs and challenging lows. Soulmates complement each other; twin flames reflect each other. With a soulmate, you feel at peace. With a twin flame, you feel alive—even when it's uncomfortable.
                </p>
                <p>
                  <strong>Can You Have Both?</strong> Yes. Many people experience both soulmate and twin flame connections at different points in their lives. A twin flame may appear during a period of spiritual awakening, while a soulmate may be a life partner who provides stability and love. Some twin flame relationships eventually evolve into soulmate-like bonds after both partners have done their healing work. The most important thing is to honor each connection for what it teaches you and how it helps you grow.
                </p>
                <p>
                  <strong>Which One Is Better?</strong> Neither is "better"—they serve different purposes. If you are looking for a stable, loving partnership that brings joy and comfort, a soulmate relationship may be ideal. If you are on a path of spiritual growth and transformation, a twin flame connection may be what you need. Many people find that soulmate relationships are more sustainable for long-term partnership, while twin flame connections are more focused on individual evolution.
                </p>
                <p>
                  Whether you are seeking a soulmate or navigating a twin flame journey, the LoveVerse Soulmate Calculator can help you explore your connection. Use it as a tool for reflection, insight, and celebration of the beautiful bonds that shape your life.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO CONTENT: Can A Soulmate Calculator Predict Love ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Can A Soulmate Calculator Predict Love?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  The question of whether a soulmate calculator can predict love is one that combines curiosity with a touch of skepticism. The honest answer is that while soulmate calculators provide entertaining and insightful perspectives on compatibility, they cannot scientifically predict the success or failure of a relationship. Love is a complex, multifaceted emotion that cannot be reduced to a percentage score.
                </p>
                <p>
                  However, the true value of a soulmate compatibility calculator lies not in prediction but in reflection. When couples explore their soulmate score together, they often engage in meaningful conversations about their relationship. They discuss their strengths, acknowledge their challenges, and celebrate their connection. The calculator becomes a catalyst for romance, a conversation starter, and a tool for expressing love in a fun and creative way.
                </p>
                <p>
                  The LoveVerse Soulmate Calculator uses a thoughtful algorithm that combines name energy analysis with zodiac compatibility to generate scores that feel personal and relevant. While the results are intended for entertainment, many users find that their scores surprisingly reflect the true nature of their relationship. This is because the algorithm captures certain universal principles of compatibility—like how similar elements in zodiac signs tend to harmonize, or how certain name patterns indicate alignment.
                </p>
                <p>
                  It is also important to consider that love and relationships are dynamic. A soulmate test captures a snapshot of compatibility at a given moment, but real relationships evolve. Two people with a modest compatibility score can build an extraordinary relationship through effort, communication, and commitment. Conversely, a high-scoring pair still needs to nurture their bond to make it last. Our soulmate match calculator is a starting point, not a final verdict.
                </p>
                <p>
                  What makes the LoveVerse soulmate compatibility test special is the experience it delivers. The beautiful animations, luxury glassmorphism design, personalized insights, and shareable cards create a memorable moment for couples. The joy of seeing your names together with a high compatibility score, the excitement of sharing the result with your partner, and the romance of celebrating your unique connection—these are the real treasures of using a soulmate calculator.
                </p>
                <p>
                  So while our soulmate calculator cannot predict love with scientific accuracy, it can predict something equally valuable: a moment of joy, a spark of romance, and an opportunity to celebrate the beautiful bond you share with your partner. Try the LoveVerse Soulmate Calculator today and discover the magic of your cosmic connection.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/8 via-pink-500/5 to-fuchsia-500/5">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  { q: "What is a soulmate?", a: "A soulmate is a person with whom you have a deep, natural affinity. It involves mutual love, respect, understanding, and a connection that transcends physical attraction. Soulmates often feel like they have known each other for lifetimes." },
                  { q: "How do soulmate calculators work?", a: "Soulmate calculators use algorithms that analyze names and birth dates to determine compatibility. They combine name numerology with zodiac sign compatibility to generate a percentage score representing soulmate potential." },
                  { q: "Can a soulmate calculator predict relationships?", a: "Soulmate calculators are designed for entertainment and self-reflection. While they provide fun insights into compatibility, true relationship success depends on communication, trust, shared values, and mutual effort." },
                  { q: "What is the difference between a soulmate and twin flame?", a: "A soulmate is a harmonious match who complements you, while a twin flame is believed to be your mirror soul—an intense, often challenging connection that pushes you to grow. Twin flames are rarer and more intense than soulmate connections." },
                  { q: "Can soulmates have different zodiac signs?", a: "Absolutely. While some zodiac pairings are naturally more compatible, soulmate connections can and do exist between any two signs. Love and spiritual connection transcend astrological boundaries." },
                  { q: "Can soulmates break up?", a: "Yes, even soulmates can experience challenges and separations. A soulmate connection doesn't guarantee a perfect relationship—it signifies a deep spiritual bond that often leads to growth, whether together or apart." },
                  { q: "How accurate are soulmate calculators?", a: "Soulmate calculators are fun tools for entertainment. While they use meaningful algorithms combining name energy and zodiac compatibility, the results should be enjoyed as a lighthearted way to explore your connection." },
                  { q: "Do I need a birthday for soulmate calculation?", a: "The LoveVerse Soulmate Calculator uses both names and birthdays for a comprehensive analysis. Names provide energy alignment while birthdays determine zodiac compatibility for a complete soulmate reading." },
                  { q: "What does a 100% soulmate score mean?", a: "A 100% soulmate score indicates perfect name and zodiac alignment according to our algorithm. It suggests an exceptionally strong spiritual and romantic connection between two people." },
                  { q: "Can soulmates be just friends?", a: "Yes. Soulmate connections can exist in friendships too. A platonic soulmate is someone who understands you deeply, shares your values, and supports your growth—without romantic involvement." },
                  { q: "Is there only one soulmate for everyone?", a: "Many spiritual traditions suggest there are multiple soulmates for each person. Soulmates can appear as romantic partners, friends, family members, or mentors who help you grow and evolve." },
                  { q: "How do I know if I found my soulmate?", a: "Signs you found your soulmate include feeling an instant connection, deep comfort being yourself, effortless communication, shared values, mutual growth, and a sense of coming home when you are with them." },
                  { q: "What is the best zodiac match for soulmates?", a: "While every pairing is unique, water signs (Cancer, Scorpio, Pisces) and earth signs (Taurus, Virgo, Capricorn) often create deep soulmate bonds. Fire and air signs also generate passionate soulmate connections." },
                  { q: "Can a soulmate relationship be toxic?", a: "Even deep connections can face challenges. A soulmate bond should uplift and support you. If a relationship causes more pain than growth, it may be a karmic lesson rather than a healthy soulmate connection." },
                  { q: "Does the soulmate calculator store my data?", a: "No. All calculations happen locally in your browser. We do not store, save, or share any names, birthdays, or results. Your privacy is fully protected." },
                  { q: "Why use LoveVerse soulmate calculator?", a: "LoveVerse offers a premium soulmate calculator with zodiac integration, animated compatibility meters, glassmorphism design, luxury share cards, detailed breakdown scores, and personalized relationship insights." },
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
                        className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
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

        {/* ---------- RELATED TOOLS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-fuchsia-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto mb-8 font-medium">
                  Discover more romantic tools to explore your relationships, check zodiac compatibility, and celebrate your unique love story.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/love-games/love-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    Love Calculator
                  </a>
                  <a
                    href="/love-tools/zodiac-compatibility-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Star className="w-4 h-4" />
                    Zodiac Compatibility
                  </a>
                  <a
                    href="/proposal-ideas"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Diamond className="w-4 h-4" />
                    Proposal Ideas
                  </a>
                  <a
                    href="/quotes/romantic-love-quotes"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" />
                    Romantic Quotes
                  </a>
                  <a
                    href="/love-stories"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <BookHeart className="w-4 h-4" />
                    Love Stories
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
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