"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  Gem,
  Crown,
  Diamond,
  BookHeart,
  MessageCircle,
  Shield,
  Eye,
  Users,
  ArrowRight,
  Zap,
  Target,
  AlertTriangle,
  CheckCircle,
  Gift,
  Clock,
  Smartphone,
  Globe,
  Flag,
  Copy,
  Facebook,
  Twitter,
  Send,
  Link,
  BarChart3,
  Brain,
  HandHeart,
  Infinity,
  Compass,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- COMPATIBILITY ALGORITHM ---------- */
function calculateLoveScore(name1: string, name2: string): number {
  const n1 = name1.trim().toLowerCase();
  const n2 = name2.trim().toLowerCase();

  if (!n1 || !n2) return 0;

  // Combined string for analysis
  const combined = n1 + n2;
  const uniqueChars = new Set(combined.split(""));
  const totalChars = combined.length;

  // Factor 1: Character overlap (how many unique chars appear in both names)
  const set1 = new Set(n1.split(""));
  const set2 = new Set(n2.split(""));
  let commonChars = 0;
  set1.forEach((c) => {
    if (set2.has(c)) commonChars++;
  });
  const overlapScore = Math.min(
    100,
    Math.round((commonChars / Math.max(set1.size, set2.size)) * 100)
  );

  // Factor 2: Length harmony (similar name lengths)
  const lenDiff = Math.abs(n1.length - n2.length);
  const lengthScore = Math.max(0, 100 - lenDiff * 15);

  // Factor 3: Vowel-consonant balance
  const vowels = "aeiou";
  const vowelCount1 = n1.split("").filter((c) => vowels.includes(c)).length;
  const vowelCount2 = n2.split("").filter((c) => vowels.includes(c)).length;
  const vowelHarmony = Math.max(
    0,
    100 - Math.abs(vowelCount1 - vowelCount2) * 20
  );

  // Factor 4: Letter position matching
  let positionScore = 0;
  const maxLen = Math.max(n1.length, n2.length);
  for (let i = 0; i < Math.min(n1.length, n2.length); i++) {
    if (n1[i] === n2[i]) positionScore += 20;
  }
  positionScore = Math.min(100, positionScore);

  // Factor 5: Name energy (based on first letter)
  const firstLetterScore = n1[0] === n2[0] ? 90 : 60 + Math.abs(n1.charCodeAt(0) - n2.charCodeAt(0)) % 30;

  // Weighted calculation with some randomness for fun
  const baseScore = Math.round(
    overlapScore * 0.25 +
    lengthScore * 0.15 +
    vowelHarmony * 0.15 +
    positionScore * 0.25 +
    firstLetterScore * 0.2
  );

  // Add a small deterministic "magic" factor based on combined length
  const magicFactor = (totalChars * 7 + combined.charCodeAt(0) + combined.charCodeAt(combined.length - 1)) % 11;
  const finalScore = Math.min(100, Math.max(1, baseScore + magicFactor - 5));

  return finalScore;
}

/* ---------- COMPATIBILITY LEVELS ---------- */
const COMPATIBILITY_LEVELS = [
  { min: 90, max: 100, label: "Soulmate Match", emoji: "💖", color: "#f472b6", description: "You and your partner share exceptional emotional compatibility and strong relationship potential. Your personalities complement each other naturally." },
  { min: 75, max: 89, label: "Excellent Compatibility", emoji: "💕", color: "#60a5fa", description: "A healthy and promising relationship with strong communication and affection. You have a solid foundation for a lasting connection." },
  { min: 60, max: 74, label: "Strong Connection", emoji: "💗", color: "#34d399", description: "There is potential for a lasting relationship with mutual effort and understanding. Your bond can grow stronger over time." },
  { min: 40, max: 59, label: "Growing Relationship", emoji: "💛", color: "#fbbf24", description: "Focus on communication and emotional support to strengthen your bond. With effort, your connection can deepen significantly." },
  { min: 0, max: 39, label: "Opposites Attract", emoji: "💜", color: "#a78bfa", description: "Differences may create challenges but can also lead to exciting growth and learning. Your unique dynamic keeps things interesting." },
];

function getCompatibilityLevel(score: number) {
  return COMPATIBILITY_LEVELS.find((l) => score >= l.min && score <= l.max) || COMPATIBILITY_LEVELS[COMPATIBILITY_LEVELS.length - 1];
}

/* ---------- BREAKDOWN FACTORS ---------- */
interface BreakdownFactor {
  label: string;
  icon: string;
  color: string;
  getValue: (name1: string, name2: string) => number;
}

const BREAKDOWN_FACTORS: BreakdownFactor[] = [
  {
    label: "Emotional Connection",
    icon: "💖",
    color: "#f472b6",
    getValue: (n1, n2) => {
      const combined = n1 + n2;
      const emotionalLetters = "aeiou".split("").reduce((sum, v) => sum + (combined.split(v).length - 1), 0);
      return Math.min(100, Math.round((emotionalLetters / combined.length) * 200));
    },
  },
  {
    label: "Communication",
    icon: "💬",
    color: "#60a5fa",
    getValue: (n1, n2) => {
      const consonants1 = n1.split("").filter((c) => !"aeiou".includes(c)).length;
      const consonants2 = n2.split("").filter((c) => !"aeiou".includes(c)).length;
      const harmony = Math.max(0, 100 - Math.abs(consonants1 - consonants2) * 12);
      return harmony;
    },
  },
  {
    label: "Trust",
    icon: "🛡️",
    color: "#34d399",
    getValue: (n1, n2) => {
      const common = n1.split("").filter((c) => n2.includes(c)).length;
      return Math.min(100, Math.round((common / Math.max(n1.length, 1)) * 100) + 20);
    },
  },
  {
    label: "Romance",
    icon: "🌹",
    color: "#f97316",
    getValue: (n1, n2) => {
      const romanceLetters = "aeiou".split("").reduce((sum, v) => sum + (n1.split(v).length - 1) + (n2.split(v).length - 1), 0);
      return Math.min(100, Math.round(romanceLetters * 12 + 20));
    },
  },
  {
    label: "Long-Term Potential",
    icon: "🌟",
    color: "#a78bfa",
    getValue: (n1, n2) => {
      const totalLen = n1.length + n2.length;
      const balance = Math.max(0, 100 - Math.abs(n1.length - n2.length) * 10);
      const lenBonus = Math.min(20, totalLen * 2);
      return Math.min(100, balance + lenBonus);
    },
  },
];

/* ---------- COMPATIBILITY FACTORS (SEO Content) ---------- */
const COMPATIBILITY_FACTORS_DATA = [
  {
    icon: <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Communication",
    description: "Healthy communication is the foundation of every successful relationship.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Trust",
    description: "Trust helps couples build emotional security and deepen their connection over time.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <Star className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Shared Values",
    description: "Common goals and values strengthen long-term compatibility and mutual understanding.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Emotional Support",
    description: "Strong relationships thrive on understanding, empathy, and emotional availability.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <Sparkles className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Romance",
    description: "Affection and intimacy deepen the emotional bond between partners.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <Infinity className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Commitment",
    description: "Long-term success requires mutual dedication and a shared vision for the future.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

/* ---------- RELATED TOOLS ---------- */
const RELATED_TOOLS = [
  { name: "Relationship Compatibility Quiz", href: "/love-tools/relationship-compatibility-test", icon: "💑", color: "from-rose-500 to-pink-500" },
  { name: "Soulmate Quiz", href: "/love-tools/soulmate-calculator", icon: "💖", color: "from-fuchsia-500 to-purple-500" },
  { name: "Love Language Quiz", href: "/love-tools/love-language-quiz", icon: "💬", color: "from-blue-500 to-cyan-500" },
  { name: "Anniversary Calculator", href: "/love-tools/anniversary-calculator", icon: "🎂", color: "from-amber-500 to-orange-500" },
  { name: "Red Flag Test", href: "/love-tools/red-flag-test", icon: "🚩", color: "from-red-500 to-rose-500" },
  { name: "Green Flag Test", href: "/love-tools/green-flag-test", icon: "✅", color: "from-emerald-500 to-green-500" },
  { name: "Attachment Style Test", href: "/love-tools/attachment-style-test", icon: "🔗", color: "from-violet-500 to-indigo-500" },
];

/* ---------- FAQ DATA ---------- */
const FAQ_DATA = [
  { q: "How accurate is the Love Percentage Calculator?", a: "Our Love Percentage Calculator uses a fun compatibility algorithm that analyzes name patterns, character similarities, and relationship matching logic to generate an entertaining compatibility result. While the calculation is based on creative pattern matching rather than scientific relationship assessment, many users find the results surprisingly insightful and enjoy sharing them with partners. The calculator is designed for entertainment and engagement purposes." },
  { q: "Is the calculator free to use?", a: "Yes! The Love Percentage Calculator is completely free to use. There are no hidden charges, subscription fees, or limits on how many times you can check your compatibility. Simply enter your name and your partner's name to get your love score instantly. Share your results with friends and family for fun conversations about relationship compatibility." },
  { q: "Can I calculate compatibility with anyone?", a: "Absolutely! You can calculate your love percentage with anyone—your partner, crush, friend, celebrity crush, or even fictional characters. The calculator works with any two names and provides a fun compatibility score. It's a great way to start conversations, break the ice, or simply have fun exploring different name combinations." },
  { q: "How is the score generated?", a: "The love percentage is generated using a multi-factor algorithm that analyzes character overlap, name length harmony, vowel-consonant balance, letter position matching, and name energy patterns. Each factor contributes to the final score, creating a unique and personalized result for every name pair. The algorithm adds a touch of 'magic' to make each calculation feel special and unique." },
  { q: "Can a low score still mean a successful relationship?", a: "Absolutely! A low love percentage score doesn't predict relationship success or failure. Real relationships are built on communication, trust, shared values, and mutual effort—qualities that no calculator can measure. The Love Percentage Calculator is designed for entertainment, and many couples with 'opposites attract' scores have beautiful, lasting relationships. Use the result as a fun conversation starter, not a relationship assessment." },
  { q: "What makes a relationship compatible?", a: "Relationship compatibility is influenced by many factors including communication styles, shared values and life goals, emotional intelligence, trust and security, conflict resolution skills, mutual respect, physical and emotional intimacy, and willingness to grow together. While name-based calculators are fun, real compatibility develops through shared experiences, open communication, and intentional effort from both partners." },
  { q: "Is this calculator scientifically proven?", a: "No, the Love Percentage Calculator is designed for entertainment purposes only and is not scientifically validated. It uses a creative algorithm based on name patterns rather than established psychological or relationship science. For genuine relationship insights, we recommend exploring our other tools like the Relationship Compatibility Quiz, Love Language Quiz, and Attachment Style Test, which are based on established relationship psychology frameworks." },
];

/* ---------- FLOATING ELEMENT ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>
    {icon}
  </div>
);

/* ---------- CIRCULAR METER ---------- */
interface CircularMeterProps {
  percentage: number;
  color?: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
}
function CircularMeter({ percentage, color = "#f472b6", size = 200, strokeWidth = 12, label }: CircularMeterProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedOffset(offset), 400);
    return () => clearTimeout(timer);
  }, [offset]);

  const [displayPct, setDisplayPct] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = percentage;
    const duration = 1500;
    const step = Math.max(1, Math.ceil(end / 60));
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setDisplayPct(start);
    }, duration / (end / step));
    return () => clearInterval(interval);
  }, [percentage]);

  const meterColor = percentage >= 90 ? "#f472b6" : percentage >= 75 ? "#60a5fa" : percentage >= 60 ? "#34d399" : percentage >= 40 ? "#fbbf24" : "#a78bfa";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`meterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor={percentage >= 60 ? "#f472b6" : "#a78bfa"} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#meterGrad-${color.replace("#", "")})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-pink-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          {displayPct}%
        </span>
        {label && (
          <span className="text-white/60 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider mt-0.5 sm:mt-1">{label}</span>
        )}
      </div>
    </div>
  );
}

/* ---------- GLASS CARD ---------- */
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
      className={`relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}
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
function AnimatedBar({ label, value, color, icon }: { label: string; value: number; color: string; icon: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);

  const barColor = value >= 90 ? "#f472b6" : value >= 75 ? "#60a5fa" : value >= 60 ? "#34d399" : value >= 40 ? "#fbbf24" : "#a78bfa";

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-base sm:text-lg">{icon}</span>
          <span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span>
        </div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-[1500ms] ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${barColor}, ${value >= 60 ? "#f472b6" : "#a78bfa"})`,
            boxShadow: `0 0 20px ${barColor}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function LovePercentageCalculatorPage() {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  const resultRef = useRef<HTMLDivElement>(null);

  const loadingMessages = [
    "Analyzing Compatibility...",
    "Finding Romantic Energy...",
    "Calculating Match Score...",
  ];

  const handleCalculate = () => {
    if (!name1.trim() || !name2.trim()) return;

    setIsCalculating(true);
    setShowResult(false);
    setScore(null);

    let msgIndex = 0;
    setLoadingText(loadingMessages[0]);
    const msgInterval = setInterval(() => {
      msgIndex = (msgIndex + 1) % loadingMessages.length;
      setLoadingText(loadingMessages[msgIndex]);
    }, 1000);

    // 3-second animation
    setTimeout(() => {
      clearInterval(msgInterval);
      const result = calculateLoveScore(name1, name2);
      setScore(result);
      setIsCalculating(false);
      setShowResult(true);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 3000);
  };

  const resetCalculator = () => {
    setName1("");
    setName2("");
    setScore(null);
    setIsCalculating(false);
    setShowResult(false);
  };

  const shareResult = async (platform?: string) => {
    if (score === null) return;
    const level = getCompatibilityLevel(score);
    const shareText = `💖 LOVEVERSE 💖\n\nLove Percentage Calculator\n${name1.trim()} ❤️ ${name2.trim()}\nScore: ${score}%\nStatus: ${level.label}\n\nCalculate your love score at myloveverse.com`;

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}&u=https://myloveverse.com/love-tools/love-percentage-calculator`, "_blank");
    } else if (platform === "twitter" || platform === "x") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, "_blank");
    } else {
      try {
        await navigator.clipboard.writeText(shareText + "\n\nhttps://myloveverse.com/love-tools/love-percentage-calculator");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const level = score !== null ? getCompatibilityLevel(score) : null;

  // Calculate breakdown values
  const breakdownValues = score !== null ? BREAKDOWN_FACTORS.map((f) => ({
    ...f,
    value: f.getValue(name1.trim().toLowerCase(), name2.trim().toLowerCase()),
  })) : [];

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Love Percentage Calculator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Calculate your love compatibility score instantly with LoveVerse's free Love Percentage Calculator. Discover relationship insights, romantic match percentages and fun compatibility results.",
            url: "https://myloveverse.com/love-tools/love-percentage-calculator",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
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
              { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
              { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://myloveverse.com/love-tools" },
              { "@type": "ListItem", position: 3, name: "Love Percentage Calculator", item: "https://myloveverse.com/love-tools/love-percentage-calculator" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Use the Love Percentage Calculator",
            description: "Follow these simple steps to calculate your love compatibility score.",
            step: [
              { "@type": "HowToStep", position: 1, name: "Enter Your Name", text: "Type your name into the first input field." },
              { "@type": "HowToStep", position: 2, name: "Enter Partner's Name", text: "Type your partner's name into the second input field." },
              { "@type": "HowToStep", position: 3, name: "Calculate Love Score", text: "Click the Calculate Love Score button and wait 3 seconds for your result." },
              { "@type": "HowToStep", position: 4, name: "Share Your Result", text: "Share your love percentage on WhatsApp, Facebook, X, or copy the link." },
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
            mainEntity: FAQ_DATA.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />
      <main className="relative overflow-hidden min-h-screen text-white" style={{ background: "radial-gradient(circle at top,#0a1628 0%,#111827 35%,#020617 100%)" }}>
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20 fill-amber-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Crown className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow hidden sm:block" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ========== HERO SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center">
              {/* LEFT - Text Content */}
              <div className="text-center lg:text-left">
                {/* BADGE */}
                <div className="mb-4 sm:mb-8 inline-flex">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                    <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />
                    Free Love Compatibility Test
                  </div>
                </div>

                {/* H1 */}
                <h1 className="text-[32px] xs:text-[36px] sm:text-[60px] lg:text-[72px] xl:text-[80px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9] mb-4 sm:mb-6">
                  Love Percentage
                  <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-1 sm:mt-2">
                    Calculator ❤️
                  </span>
                </h1>

                {/* DESCRIPTION */}
                <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-xl font-medium mb-6 sm:mb-8">
                  Discover your love compatibility score instantly. Enter your name and your partner's name to reveal your romantic match percentage and relationship insights.
                </p>

                {/* TRUST INDICATORS */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                    Free to Use
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                    Instant Results
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-rose-400" />
                    100% Fun
                  </span>
                </div>
              </div>

              {/* RIGHT - Floating Calculator Card */}
              <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-5 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                  </div>
                  {/* Pink Glow */}
                  <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                  {/* Gold Glow */}
                  <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                  <div className="relative z-[2]">
                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>

                    <div className="text-amber-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      Calculate Your Love Score
                    </div>

                    {/* INPUTS */}
                    <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                      <div>
                        <label className="block text-left text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          value={name1}
                          onChange={(e) => setName1(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full px-4 sm:px-5 h-[44px] sm:h-[52px] rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white text-sm sm:text-base font-medium placeholder:text-white/20 focus:outline-none focus:border-rose-400/40 focus:bg-white/[0.06] transition-all duration-300"
                          disabled={isCalculating}
                        />
                      </div>
                      <div>
                        <label className="block text-left text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">
                          Partner's Name
                        </label>
                        <input
                          type="text"
                          value={name2}
                          onChange={(e) => setName2(e.target.value)}
                          placeholder="Enter partner's name"
                          className="w-full px-4 sm:px-5 h-[44px] sm:h-[52px] rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white text-sm sm:text-base font-medium placeholder:text-white/20 focus:outline-none focus:border-rose-400/40 focus:bg-white/[0.06] transition-all duration-300"
                          disabled={isCalculating}
                        />
                      </div>
                    </div>

                    {/* CALCULATE BUTTON */}
                    <button
                      onClick={handleCalculate}
                      disabled={isCalculating || !name1.trim() || !name2.trim()}
                      className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {isCalculating ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {loadingText}
                        </>
                      ) : (
                        <>
                          <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                          Calculate Love Score
                        </>
                      )}
                    </button>

                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mt-4 sm:mt-6">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== RESULTS SECTION ========== */}
        {showResult && score !== null && (
          <section ref={resultRef} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="text-center mb-6 sm:mb-10">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                    Your Love Compatibility Score
                  </div>

                  {/* Large Animated Circle */}
                  <div className="mb-4 sm:mb-6 scale-[0.85] sm:scale-100 origin-center">
                    <CircularMeter
                      percentage={score}
                      color={level?.color || "#f472b6"}
                      size={200}
                    />
                  </div>

                  {/* Names */}
                  <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                    <span className="text-lg sm:text-2xl font-black text-white/80">{name1.trim()}</span>
                    <Heart className="w-4 h-4 sm:w-6 sm:h-6 text-rose-400 fill-rose-400/50" />
                    <span className="text-lg sm:text-2xl font-black text-white/80">{name2.trim()}</span>
                  </div>

                  {/* Level Badge */}
                  <div className="inline-flex items-center gap-2 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                    <span className="text-xl sm:text-3xl">{level?.emoji}</span>
                    <h3 className="text-[18px] sm:text-[28px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                      {level?.label}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-3 px-2 sm:px-0">
                    {level?.description}
                  </p>
                </div>

                {/* COMPATIBILITY LEVELS TABLE */}
                <div className="mb-6 sm:mb-10">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />
                      Compatibility Levels
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/[0.06]">
                    <table className="w-full text-left text-[11px] sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.06]">
                          <th className="p-2 sm:p-4 font-black text-white/60">Score Range</th>
                          <th className="p-2 sm:p-4 font-black text-white/60">Result</th>
                        </tr>
                      </thead>
                      <tbody>
                        {COMPATIBILITY_LEVELS.map((lvl, i) => (
                          <tr
                            key={i}
                            className={`border-b border-white/[0.04] transition-all duration-300 ${
                              score >= lvl.min && score <= lvl.max
                                ? "bg-rose-500/10 border-rose-500/20"
                                : i % 2 === 0 ? "bg-white/[0.02]" : ""
                            }`}
                          >
                            <td className="p-2 sm:p-4 font-bold whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 sm:gap-2 ${
                                score >= lvl.min && score <= lvl.max ? "text-rose-300" : "text-white/50"
                              }`}>
                                {score >= lvl.min && score <= lvl.max && (
                                  <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-rose-300/50" />
                                )}
                                {lvl.min === 90 ? "90-100%" : lvl.min === 0 ? "Below 40%" : `${lvl.min}-${lvl.max}%`}
                              </span>
                            </td>
                            <td className={`p-2 sm:p-4 font-medium ${
                              score >= lvl.min && score <= lvl.max ? "text-rose-300" : "text-white/50"
                            }`}>
                              {lvl.emoji} {lvl.label}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* COMPATIBILITY BREAKDOWN */}
                <div className="mb-6 sm:mb-10">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                      Compatibility Breakdown
                    </div>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {breakdownValues.map((factor, i) => (
                      <AnimatedBar
                        key={i}
                        label={factor.label}
                        value={factor.value}
                        color={factor.color}
                        icon={factor.icon}
                      />
                    ))}
                  </div>
                </div>

                {/* SHARE SECTION */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                    Share Your Result
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <button
                      onClick={() => shareResult("whatsapp")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs sm:text-sm hover:bg-emerald-500/30 transition-all duration-300"
                    >
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      WhatsApp
                    </button>
                    <button
                      onClick={() => shareResult("facebook")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 font-bold text-xs sm:text-sm hover:bg-blue-500/30 transition-all duration-300"
                    >
                      <Facebook className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Facebook
                    </button>
                    <button
                      onClick={() => shareResult("x")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-slate-500/20 border border-slate-500/30 text-slate-300 font-bold text-xs sm:text-sm hover:bg-slate-500/30 transition-all duration-300"
                    >
                      <Twitter className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      X
                    </button>
                    <button
                      onClick={() => shareResult()}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs sm:text-sm hover:bg-rose-500/30 transition-all duration-300"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Link className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* RESET BUTTON */}
                <div className="flex justify-center mt-6 sm:mt-8">
                  <button
                    onClick={resetCalculator}
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Calculate Again
                  </button>
                </div>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== HOW IT WORKS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="max-w-7xl mx-auto text-center">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-pink-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Brain className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-4 sm:mb-6">
                  How Does the{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Percentage Calculator
                  </span>{" "}
                  Work?
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-7xl mx-auto font-medium mb-3 sm:mb-4 px-2 sm:px-0">
                  Our Love Percentage Calculator uses a fun compatibility algorithm to analyze names and generate a romantic compatibility score. The calculator considers character patterns, name similarities and relationship matching logic to create an entertaining compatibility result.
                </p>
                <p className="text-white/40 text-[12px] sm:text-[15px] leading-relaxed max-w-7xl mx-auto font-medium px-2 sm:px-0 italic">
                  This calculator is designed for entertainment purposes only and should not be considered a scientific relationship assessment.
                </p>
                <div className="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-rose-300">◇</span> Name Analysis</span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-amber-300">◇</span> Pattern Matching</span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-fuchsia-300">◇</span> Instant Results</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== LOVE SCORE MEANING ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Love Score{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Meaning
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Understand what your love percentage score means and discover insights about your relationship compatibility.
                </p>
              </div>
              <div className="space-y-3 sm:space-y-4">
                {COMPATIBILITY_LEVELS.map((lvl, i) => (
                  <div
                    key={i}
                    className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.03] transition-all duration-300"
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div
                        className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-3xl shrink-0"
                        style={{ backgroundColor: `${lvl.color}20`, border: `1px solid ${lvl.color}30` }}
                      >
                        {lvl.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                          <h3 className="text-[15px] sm:text-[22px] font-black">{lvl.label}</h3>
                          <span
                            className="px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold"
                            style={{ backgroundColor: `${lvl.color}20`, color: lvl.color }}
                          >
                            {lvl.min === 90 ? "90-100%" : lvl.min === 0 ? "Below 40%" : `${lvl.min}-${lvl.max}%`}
                          </span>
                        </div>
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">
                          {lvl.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== COMPATIBILITY FACTORS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Factors That Influence{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Relationship Compatibility
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Real relationship compatibility goes beyond name matching. Here are the key factors that contribute to a healthy, lasting partnership.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {COMPATIBILITY_FACTORS_DATA.map((factor, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${factor.color} border ${factor.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {factor.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{factor.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{factor.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== FAQ SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Love Percentage Calculator{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    FAQs
                  </span>
                </h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-3 sm:px-6 pb-3 sm:pb-6">
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATED TOOLS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Discover more relationship tools, quizzes, and calculators to deepen your understanding of love and compatibility.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {RELATED_TOOLS.map((tool, i) => (
                  <a
                    key={i}
                    href={tool.href}
                    className="group rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-lg sm:text-2xl shrink-0`}>
                        {tool.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[13px] sm:text-base font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">
                          {tool.name}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/20 group-hover:text-rose-300 transition-all duration-300 group-hover:translate-x-1" />
                    </div>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== CTA SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-5 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-rose-500/5" />
              <div className="relative z-[1]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[48px] leading-[1.1] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Discover More About{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Your Relationship
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-7xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">
                  Explore LoveVerse's collection of quizzes, compatibility tests and relationship tools to deepen your understanding of love and connection.
                </p>
                <a
                  href="/love-tools"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-12 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  Explore All Tools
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
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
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