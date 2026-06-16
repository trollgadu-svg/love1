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
  ArrowRight,
  MessageCircle,
  Users,
  Target,
  Flame,
  Zap,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- QUIZ STEPS ---------- */
const STEPS = [
  { id: 1, label: "Your Names" },
  { id: 2, label: "Communication" },
  { id: 3, label: "Trust" },
  { id: 4, label: "Conflict Resolution" },
  { id: 5, label: "Future Goals" },
  { id: 6, label: "Romantic Connection" },
];

const COMMUNICATION_OPTIONS = [
  { value: 4, label: "Always", desc: "We share everything openly" },
  { value: 3, label: "Often", desc: "Most things are discussed freely" },
  { value: 2, label: "Sometimes", desc: "Some topics are hard to discuss" },
  { value: 1, label: "Rarely", desc: "We struggle to communicate" },
];

const TRUST_OPTIONS = [
  { value: 4, label: "Completely", desc: "Unshakable trust in each other" },
  { value: 3, label: "Mostly", desc: "Trust with minor doubts" },
  { value: 2, label: "Occasionally", desc: "Trust is sometimes questioned" },
  { value: 1, label: "Not Much", desc: "Trust is a challenge" },
];

const CONFLICT_OPTIONS = [
  { value: 4, label: "Discuss Calmly", desc: "We resolve disagreements peacefully" },
  { value: 3, label: "Need Time", desc: "We take space then talk" },
  { value: 2, label: "Frequent Arguments", desc: "Disagreements escalate often" },
  { value: 1, label: "Avoid Discussion", desc: "We avoid conflict entirely" },
];

const FUTURE_OPTIONS = [
  { value: 4, label: "Strongly", desc: "Completely aligned life visions" },
  { value: 3, label: "Mostly", desc: "Similar goals with minor differences" },
  { value: 2, label: "Somewhat", desc: "Some goals differ significantly" },
  { value: 1, label: "No", desc: "Very different life paths" },
];

const ROMANCE_OPTIONS = [
  { value: 4, label: "Extremely Strong", desc: "Intense romantic chemistry" },
  { value: 3, label: "Strong", desc: "Solid romantic connection" },
  { value: 2, label: "Moderate", desc: "Room for more passion" },
  { value: 1, label: "Weak", desc: "Romance needs rekindling" },
];

/* ---------- RELATIONSHIP TYPES ---------- */
const RELATIONSHIP_TYPES = [
  { min: 96, label: "Soulmate Match", sub: "An extraordinary cosmic connection" },
  { min: 90, label: "Twin Flame Energy", sub: "Mirror souls on a spiritual journey" },
  { min: 82, label: "Power Couple", sub: "Together you can conquer anything" },
  { min: 74, label: "Romantic Dream Team", sub: "A beautiful partnership built to last" },
  { min: 64, label: "Lifelong Partners", sub: "Strong foundation for lasting love" },
  { min: 0, label: "Best Friend Lovers", sub: "A sweet bond with room to grow" },
];

const getMatchLevel = (pct: number) => {
  for (const type of RELATIONSHIP_TYPES) {
    if (pct >= type.min) return type;
  }
  return RELATIONSHIP_TYPES[RELATIONSHIP_TYPES.length - 1];
};

/* ---------- CALCULATION ---------- */
function calculateCompatibility(
  name1: string,
  name2: string,
  scores: {
    communication: number;
    trust: number;
    conflict: number;
    future: number;
    romance: number;
  }
) {
  // Name-based component
  const combined = name1.trim().toLowerCase() + name2.trim().toLowerCase();
  let nameTotal = 0;
  for (let i = 0; i < combined.length; i++) {
    nameTotal += combined.charCodeAt(i);
  }
  const nameScore = ((nameTotal % 51) + 50) / 100;

  // Quiz-based component
  const quizTotal = scores.communication + scores.trust + scores.conflict + scores.future + scores.romance;
  const quizMax = 20;
  const quizScore = quizTotal / quizMax;

  // Weighted: 30% name, 60% quiz, 10% random for magic
  const randomFactor = Math.random() * 0.1 + 0.05;
  const overall = Math.round((nameScore * 0.3 + quizScore * 0.6 + randomFactor) * 100);
  const finalScore = Math.min(100, Math.max(30, overall));

  // Breakdown
  const emotional = Math.min(99, Math.round(finalScore * 0.4 + scores.communication * 15));
  const trust = Math.min(99, Math.round(finalScore * 0.3 + scores.trust * 17));
  const communication = Math.min(99, Math.round(finalScore * 0.3 + scores.communication * 18));
  const romance = Math.min(99, Math.round(finalScore * 0.3 + scores.romance * 18));
  const futureAlign = Math.min(99, Math.round(finalScore * 0.3 + scores.future * 18));

  return {
    percentage: finalScore,
    breakdown: { emotional, trust, communication, romance, futureAlign },
  };
}

const getStrengths = (pct: number) => {
  const all = [
    "Excellent communication",
    "Strong emotional support",
    "Shared life goals",
    "High trust level",
    "Healthy conflict resolution",
    "Deep mutual respect",
    "Strong romantic chemistry",
    "Aligned future vision",
    "Emotional vulnerability",
    "Consistent affection",
    "Active listening skills",
    "Quality time together",
  ];
  const count = pct >= 85 ? 5 : pct >= 70 ? 4 : 3;
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

const getImprovements = (pct: number) => {
  const all = [
    "Spend more quality time together",
    "Discuss long-term plans more often",
    "Continue building emotional openness",
    "Practice active listening daily",
    "Schedule regular date nights",
    "Celebrate small wins together",
    "Create more shared memories",
    "Improve conflict resolution skills",
    "Express appreciation more frequently",
    "Balance independence with togetherness",
    "Deepen physical intimacy",
    "Share vulnerabilities more openly",
  ];
  const count = pct >= 85 ? 3 : pct >= 70 ? 4 : 5;
  const shuffled = [...all].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

const getAdvice = (pct: number) => {
  if (pct >= 90) {
    return [
      "Schedule a weekly date night to keep the spark alive.",
      "Practice active listening in every conversation.",
      "Celebrate small wins together to build momentum.",
      "Continue creating shared memories and adventures.",
    ];
  }
  if (pct >= 80) {
    return [
      "Prioritize quality time over quantity of time.",
      "Have open conversations about your future together.",
      "Practice daily gratitude for each other.",
      "Explore new shared hobbies and interests.",
    ];
  }
  if (pct >= 65) {
    return [
      "Focus on improving communication patterns.",
      "Schedule regular check-ins about relationship goals.",
      "Build trust through consistent small actions.",
      "Create a shared vision board for your future.",
    ];
  }
  return [
    "Start with honest conversations about your needs.",
    "Consider relationship counseling or workshops.",
    "Practice vulnerability in safe, small steps.",
    "Rebuild connection through shared experiences.",
  ];
};

const getInsight = (pct: number) => {
  if (pct >= 90) {
    return "Your relationship demonstrates strong emotional understanding, healthy communication patterns, and exceptional long-term compatibility. You both share similar values and possess a strong foundation for lasting love. Your connection is rare—nurture it with gratitude and presence.";
  }
  if (pct >= 80) {
    return "Your relationship shows promising emotional alignment and good communication. With continued effort and intentional connection, you have the potential to build an extraordinary partnership that stands the test of time.";
  }
  if (pct >= 65) {
    return "Your relationship has a solid foundation with areas that can be strengthened through intentional effort. Focus on communication, quality time, and emotional openness to deepen your bond and grow together.";
  }
  return "Every relationship is a journey of growth. Focus on building trust, improving communication, and creating shared experiences. With commitment and effort, your connection can flourish and deepen over time.";
};

/* ---------- FLOATING ELEMENT ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>
    {icon}
  </div>
);

/* ---------- CIRCULAR METER ---------- */
interface CircularMeterProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
}
function CircularMeter({ percentage, size = 160, strokeWidth = 14 }: CircularMeterProps) {
  const defaultSize = size;
  const actualSize = defaultSize;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedOffset(offset), 400);
    return () => clearTimeout(timer);
  }, [offset]);

  // Counter animation
  const [displayPct, setDisplayPct] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = percentage;
    const duration = 1500;
    const step = Math.ceil(end / 60);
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

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id="compatMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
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
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#compatMeterGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Heart className="w-4 h-4 sm:w-8 sm:h-8 text-fuchsia-300 fill-fuchsia-300 mb-0.5 sm:mb-1 animate-pulse" />
        <span className="text-[28px] sm:text-[56px] leading-none font-black bg-gradient-to-r from-fuchsia-200 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          {displayPct}%
        </span>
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
function AnimatedBar({ label, value, color }: { label: string; value: number; color: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-2 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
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

/* ---------- BREAKDOWN CARD ---------- */
function BreakdownCard({
  label,
  value,
  icon,
  color,
}: {
  label: string;
  value: number;
  icon: ReactNode;
  color: string;
}) {
  const [displayVal, setDisplayVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1200;
    const step = Math.max(1, Math.ceil(end / 40));
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setDisplayVal(start);
    }, duration / (end / step));
    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.06] p-5 sm:p-6 text-center hover:border-white/[0.12] transition-all duration-300">
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
        style={{ background: `${color}20`, color }}
      >
        {icon}
      </div>
      <p className="text-[28px] sm:text-[36px] leading-none font-black mb-1" style={{ color }}>
        {displayVal}%
      </p>
      <p className="text-white/50 text-xs sm:text-sm font-medium">{label}</p>
    </div>
  );
}

/* ---------- TIMELINE BAR ---------- */
function TimelineBar({ label, value, color }: { label: string; value: number; color: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 600);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{label}</span>
        <span className="text-white/90 text-xs font-black">{value}%</span>
      </div>
      <div className="w-full h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div
          className="h-full rounded-full flex items-center justify-end pr-2 text-[9px] font-bold text-white/80 transition-all duration-[1500ms] ease-out"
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
export default function RelationshipCompatibilityTestPage() {
  const [step, setStep] = useState(1);
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [scores, setScores] = useState({
    communication: 3,
    trust: 3,
    conflict: 3,
    future: 3,
    romance: 3,
  });
  const [result, setResult] = useState<{
    percentage: number;
    name1: string;
    name2: string;
    matchLevel: { label: string; sub: string };
    breakdown: { emotional: number; trust: number; communication: number; romance: number; futureAlign: number };
    strengths: string[];
    improvements: string[];
    advice: string[];
    insight: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const resultRef = useRef<HTMLDivElement>(null);

  const canProceed = () => {
    if (step === 1) return yourName.trim().length > 0 && partnerName.trim().length > 0;
    return true;
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const calculateResult = () => {
    const compatibility = calculateCompatibility(yourName, partnerName, scores);
    setResult({
      percentage: compatibility.percentage,
      name1: yourName.trim(),
      name2: partnerName.trim(),
      matchLevel: getMatchLevel(compatibility.percentage),
      breakdown: compatibility.breakdown,
      strengths: getStrengths(compatibility.percentage),
      improvements: getImprovements(compatibility.percentage),
      advice: getAdvice(compatibility.percentage),
      insight: getInsight(compatibility.percentage),
    });
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const resetQuiz = () => {
    setStep(1);
    setYourName("");
    setPartnerName("");
    setScores({ communication: 3, trust: 3, conflict: 3, future: 3, romance: 3 });
    setResult(null);
  };

  const shareResult = async () => {
    if (!result) return;
    const text = `💎 LOVEVERSE 💎\n\nRelationship Compatibility\n${result.name1} ❤️ ${result.name2}\n${result.percentage}%\n${result.matchLevel.label}\n\nmyloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Relationship Compatibility Test",
        text,
        url: "https://myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block mb-3 text-sm font-bold text-white/70 uppercase tracking-wider">
                Your Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                value={yourName}
                onChange={(e) => setYourName(e.target.value)}
                className="w-full h-14 sm:h-[68px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-5 sm:px-7 text-base sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_25px_rgba(217,70,239,0.12)] transition-all duration-300 font-medium"
              />
            </div>
            <div>
              <label className="block mb-3 text-sm font-bold text-white/70 uppercase tracking-wider">
                Partner Name
              </label>
              <input
                type="text"
                placeholder="Enter partner's name"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                className="w-full h-14 sm:h-[68px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-5 sm:px-7 text-base sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_25px_rgba(217,70,239,0.12)] transition-all duration-300 font-medium"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-3">
            <p className="text-white/50 text-sm font-medium mb-4 text-center max-w-7xl mx-auto">
              How often do you and your partner communicate openly about your feelings, thoughts, and daily experiences?
            </p>
            {COMMUNICATION_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setScores({ ...scores, communication: opt.value })}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                  scores.communication === opt.value
                    ? "bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                }`}
              >
                <span className="block text-base sm:text-lg font-bold text-white">{opt.label}</span>
                <span className="block text-xs sm:text-sm text-white/40 mt-0.5">{opt.desc}</span>
              </button>
            ))}
          </div>
        );

      case 3:
        return (
          <div className="space-y-3">
            <p className="text-white/50 text-sm font-medium mb-4 text-center max-w-7xl mx-auto">
              How much do you trust each other in your relationship?
            </p>
            {TRUST_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setScores({ ...scores, trust: opt.value })}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                  scores.trust === opt.value
                    ? "bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                }`}
              >
                <span className="block text-base sm:text-lg font-bold text-white">{opt.label}</span>
                <span className="block text-xs sm:text-sm text-white/40 mt-0.5">{opt.desc}</span>
              </button>
            ))}
          </div>
        );

      case 4:
        return (
          <div className="space-y-3">
            <p className="text-white/50 text-sm font-medium mb-4 text-center max-w-7xl mx-auto">
              How do you typically handle disagreements or conflicts in your relationship?
            </p>
            {CONFLICT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setScores({ ...scores, conflict: opt.value })}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                  scores.conflict === opt.value
                    ? "bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                }`}
              >
                <span className="block text-base sm:text-lg font-bold text-white">{opt.label}</span>
                <span className="block text-xs sm:text-sm text-white/40 mt-0.5">{opt.desc}</span>
              </button>
            ))}
          </div>
        );

      case 5:
        return (
          <div className="space-y-3">
            <p className="text-white/50 text-sm font-medium mb-4 text-center max-w-7xl mx-auto">
              How aligned are your future goals—career, family, lifestyle, and personal aspirations?
            </p>
            {FUTURE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setScores({ ...scores, future: opt.value })}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                  scores.future === opt.value
                    ? "bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                }`}
              >
                <span className="block text-base sm:text-lg font-bold text-white">{opt.label}</span>
                <span className="block text-xs sm:text-sm text-white/40 mt-0.5">{opt.desc}</span>
              </button>
            ))}
          </div>
        );

      case 6:
        return (
          <div className="space-y-3">
            <p className="text-white/50 text-sm font-medium mb-4 text-center max-w-7xl mx-auto">
              How strong is the romantic chemistry and physical connection in your relationship?
            </p>
            {ROMANCE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setScores({ ...scores, romance: opt.value })}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 ${
                  scores.romance === opt.value
                    ? "bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                }`}
              >
                <span className="block text-base sm:text-lg font-bold text-white">{opt.label}</span>
                <span className="block text-xs sm:text-sm text-white/40 mt-0.5">{opt.desc}</span>
              </button>
            ))}
          </div>
        );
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
            name: "Relationship Compatibility Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take a comprehensive relationship compatibility test to discover emotional connection, communication strength, trust levels, romance compatibility, and long-term potential.",
            url: "https://myloveverse.com/love-tools/relationship-compatibility-test",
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
              { "@type": "ListItem", position: 3, name: "Relationship Compatibility Test", item: "https://myloveverse.com/love-tools/relationship-compatibility-test" },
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
                name: "How accurate is a relationship compatibility test?",
                acceptedAnswer: { "@type": "Answer", text: "A relationship compatibility test provides a fun and insightful perspective on your connection based on your answers. While not scientifically precise, the LoveVerse test evaluates key relationship dimensions including communication, trust, conflict resolution, future goals, and romantic chemistry to give you a meaningful overview of your relationship's strengths and areas for growth." },
              },
              {
                "@type": "Question",
                name: "Can compatibility predict relationship success?",
                acceptedAnswer: { "@type": "Answer", text: "Compatibility is an important factor in relationship success, but it is not the only one. Successful relationships also require commitment, communication skills, mutual respect, shared values, and a willingness to grow together. A compatibility test can highlight areas of strength and potential growth, helping couples understand their dynamic better." },
              },
              {
                "@type": "Question",
                name: "What makes two people compatible?",
                acceptedAnswer: { "@type": "Answer", text: "Two people are compatible when they share core values, communication styles, life goals, and emotional needs. Compatibility also involves complementary personalities, mutual respect, shared interests, and the ability to resolve conflicts constructively. It is about how well two people's patterns, preferences, and personalities work together in a relationship." },
              },
              {
                "@type": "Question",
                name: "Can opposites attract?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, opposites can attract and sometimes create very successful relationships. While shared core values are important, differences in personality, interests, and strengths can complement each other. However, significant differences in fundamental values, life goals, or communication styles can create long-term challenges that require conscious effort to navigate." },
              },
              {
                "@type": "Question",
                name: "How important is communication in relationships?",
                acceptedAnswer: { "@type": "Answer", text: "Communication is widely considered the most important factor in healthy relationships. It enables partners to express needs, resolve conflicts, share emotions, and build intimacy. Good communication involves active listening, honest expression, empathy, and the ability to discuss difficult topics without blame or defensiveness." },
              },
              {
                "@type": "Question",
                name: "Can compatibility improve over time?",
                acceptedAnswer: { "@type": "Answer", text: "Absolutely. Compatibility is not fixed—it can grow and deepen as couples learn to communicate better, understand each other's needs, and develop shared experiences. Many couples find that their compatibility improves significantly over time as they build trust, navigate challenges together, and intentionally invest in their relationship." },
              },
              {
                "@type": "Question",
                name: "How do I know if someone is my soulmate?",
                acceptedAnswer: { "@type": "Answer", text: "Signs of a soulmate connection include feeling deeply understood, experiencing a natural ease in communication, sharing core values, feeling safe being vulnerable, and experiencing a sense of recognition or familiarity. A soulmate relationship often feels both comfortable and inspiring, encouraging both partners to grow." },
              },
              {
                "@type": "Question",
                name: "What is emotional compatibility?",
                acceptedAnswer: { "@type": "Answer", text: "Emotional compatibility refers to how well two partners understand, respect, and respond to each other's emotional needs. It involves emotional intelligence, empathy, the ability to provide comfort during difficult times, and a shared approach to expressing feelings. Emotionally compatible couples create a safe space for vulnerability." },
              },
              {
                "@type": "Question",
                name: "What is long-term relationship compatibility?",
                acceptedAnswer: { "@type": "Answer", text: "Long-term relationship compatibility refers to how well two people's lifestyles, values, and future visions align for a lasting partnership. Key factors include shared life goals, financial compatibility, family planning alignment, lifestyle preferences, and the ability to grow together through life's changes." },
              },
              {
                "@type": "Question",
                name: "Can couples with low scores succeed?",
                acceptedAnswer: { "@type": "Answer", text: "Yes! A low compatibility score does not mean a relationship is doomed. Many couples with moderate or low scores build extraordinary relationships through conscious effort, open communication, and mutual commitment. The score is a reflection of current dynamics, not a prediction of future potential. All relationships can grow and improve with intention." },
              },
              {
                "@type": "Question",
                name: "What is the best relationship compatibility test?",
                acceptedAnswer: { "@type": "Answer", text: "The best relationship compatibility test is one that evaluates multiple dimensions of your relationship, including communication, trust, conflict resolution, future goals, and romantic chemistry. The LoveVerse Relationship Compatibility Test offers a comprehensive assessment with personalized insights, strengths analysis, and actionable advice for improving your bond." },
              },
              {
                "@type": "Question",
                name: "How do I take the love compatibility test?",
                acceptedAnswer: { "@type": "Answer", text: "Taking the LoveVerse love compatibility test is simple. Enter you and your partner's names, then answer five questions about your communication, trust, conflict resolution, future goals, and romantic chemistry. Your answers generate a personalized compatibility score with detailed breakdowns, relationship insights, and tailored advice." },
              },
              {
                "@type": "Question",
                name: "What does a 100% compatibility score mean?",
                acceptedAnswer: { "@type": "Answer", text: "A 100% compatibility score indicates optimal alignment across all measured dimensions—communication, trust, conflict resolution, future goals, and romantic chemistry. It suggests an exceptionally strong and balanced relationship with excellent potential for long-term success and fulfillment." },
              },
              {
                "@type": "Question",
                name: "Is compatibility the same as love?",
                acceptedAnswer: { "@type": "Answer", text: "No, compatibility and love are different concepts. Love is a deep emotional attachment and affection for someone. Compatibility refers to how well two people's personalities, values, and lifestyles align. You can love someone deeply even if you are not highly compatible, and high compatibility can exist without romantic love. The strongest relationships have both." },
              },
              {
                "@type": "Question",
                name: "How does the relationship quiz work?",
                acceptedAnswer: { "@type": "Answer", text: "The LoveVerse couple relationship quiz evaluates your relationship across five key dimensions. Each dimension has four response options reflecting different levels of strength. Your combined answers, along with name-based energy analysis, generate a comprehensive compatibility score, relationship type label, and personalized insights." },
              },
              {
                "@type": "Question",
                name: "What are the key dimensions of relationship compatibility?",
                acceptedAnswer: { "@type": "Answer", text: "The key dimensions of relationship compatibility include communication quality, trust levels, conflict resolution patterns, future goal alignment, romantic chemistry, emotional connection, shared values, lifestyle preferences, and mutual respect. Each dimension contributes uniquely to the overall health and potential of a relationship." },
              },
              {
                "@type": "Question",
                name: "How often should couples take a compatibility test?",
                acceptedAnswer: { "@type": "Answer", text: "Couples can take a relationship compatibility test as often as they like. Taking it periodically—every few months or annually—can help track growth and identify areas that may need attention. It can also be a fun way to celebrate progress and reflect on how the relationship has evolved." },
              },
              {
                "@type": "Question",
                name: "Does the compatibility test store my data?",
                acceptedAnswer: { "@type": "Answer", text: "No. All calculations happen locally in your browser. We do not store, save, or share any names, answers, or results. Your privacy is fully protected, and you can use the test with complete confidence." },
              },
              {
                "@type": "Question",
                name: "Can compatibility tests help improve relationships?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, compatibility tests can be valuable tools for relationship improvement. They encourage couples to reflect on key aspects of their relationship, identify strengths and growth areas, and start meaningful conversations about their connection. The insights gained can guide couples toward intentional actions that strengthen their bond." },
              },
              {
                "@type": "Question",
                name: "Why use LoveVerse for a relationship test?",
                acceptedAnswer: { "@type": "Answer", text: "LoveVerse offers a premium relationship compatibility test with an intuitive quiz interface, animated circular meter, detailed breakdown scores, personalized relationship insights, strengths and improvement analysis, customized advice, and a beautiful share card. The elegant glassmorphism design and luxury UI make the experience feel special." },
              },
            ],
          }),
        }}
      />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#1e1b4b_0%,#111827_35%,#020617_100%)]">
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
          <FloatingElement icon={<Infinity className="w-3 h-3 sm:w-5 sm:h-5 text-amber-300/20" />} className="top-[45%] left-[20%] animate-float-slow-delay hidden sm:block" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-fuchsia-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-pink-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-amber-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-300/50" />
                Premium Relationship Assessment
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[28px] xs:text-[28px] sm:text-[60px] lg:text-[80px] xl:text-[90px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Relationship
                <span className="block bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Compatibility Test
                </span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Discover emotional connection, communication strength,
                trust levels, romantic chemistry, and long-term
                relationship potential with LoveVerse.
              </p>
            </div>

            {/* PREMIUM HERO CARD - GLASSMORPHISM */}
            <div className="max-w-[1400px] xs:max-w-[1400px] sm:max-w-sm mx-auto mb-6 sm:mb-12">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-4 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                </div>
                <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-fuchsia-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  {/* Divider */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  <div className="text-amber-300/60 text-[10px] font-black tracking-[0.3em] uppercase mb-3">
                    Compatibility Score
                  </div>

                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    96%
                  </p>

                  <div className="mt-3 mb-6">
                    <span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-pink-500/20 to-amber-500/20 border border-fuchsia-400/30 text-fuchsia-200 text-xs font-black tracking-wider">
                      Soulmate Level Match
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  <p className="text-white/40 text-xs font-medium">
                    Raj <Heart className="inline-block w-3 h-3 text-fuchsia-300 fill-fuchsia-300 mx-1" /> Deepika
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            {/* STEP INDICATOR */}
            {!result && (
              <div className="flex items-center justify-center gap-2 mb-8">
                {STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-black transition-all duration-500 ${
                        step === s.id
                          ? "bg-gradient-to-br from-fuchsia-500 to-amber-400 text-white shadow-[0_0_20px_rgba(217,70,239,0.3)] scale-110"
                          : step > s.id
                          ? "bg-emerald-500/30 text-emerald-300 border border-emerald-500/30"
                          : "bg-white/[0.04] text-white/30 border border-white/[0.06]"
                      }`}
                    >
                      {step > s.id ? "✓" : s.id}
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={`w-8 sm:w-12 h-px transition-all duration-500 ${
                          step > s.id ? "bg-emerald-500/50" : "bg-white/[0.06]"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* QUIZ CARD */}
            <GlassCard className="p-4 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
              {result ? (
                /* ---------- RESULT ---------- */
                <div ref={resultRef} className="space-y-8">
                  {/* CIRCULAR METER */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Sparkles className="w-4 h-4" />
                      Your Compatibility Score
                    </div>
                    <div className="flex justify-center mb-4">
                      <CircularMeter percentage={result.percentage} />
                    </div>
                    <div className="mb-4">
                      <span className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-fuchsia-500/20 border border-amber-500/30 text-amber-200 text-base sm:text-lg font-black tracking-wider">
                        {result.matchLevel.label}
                      </span>
                      <p className="text-white/40 text-sm mt-2 font-medium">{result.matchLevel.sub}</p>
                    </div>
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-1px] font-black mb-6 break-words">
                      {result.name1}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" />{" "}
                      {result.name2}
                    </h3>
                  </div>

                  {/* BREAKDOWN CARDS */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <TrendingUp className="w-4 h-4" />
                      Compatibility Breakdown
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                    <BreakdownCard
                      label="Emotional Connection"
                      value={result.breakdown.emotional}
                      icon={<Heart className="w-5 h-5" />}
                      color="#d946ef"
                    />
                    <BreakdownCard
                      label="Trust"
                      value={result.breakdown.trust}
                      icon={<ShieldCheck className="w-5 h-5" />}
                      color="#34d399"
                    />
                    <BreakdownCard
                      label="Communication"
                      value={result.breakdown.communication}
                      icon={<MessageCircle className="w-5 h-5" />}
                      color="#60a5fa"
                    />
                    <BreakdownCard
                      label="Romance"
                      value={result.breakdown.romance}
                      icon={<Flame className="w-5 h-5" />}
                      color="#f472b6"
                    />
                    <BreakdownCard
                      label="Future Alignment"
                      value={result.breakdown.futureAlign}
                      icon={<Target className="w-5 h-5" />}
                      color="#fbbf24"
                    />
                  </div>

                  {/* LUXURY TIMELINE */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/8 via-pink-500/5 to-amber-500/5">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]">
                        <TrendingUp className="w-4 h-4" />
                        Relationship Timeline
                      </div>
                    </div>
                    <div className="space-y-4 max-w-7xl mx-auto">
                      <TimelineBar label="Communication" value={result.breakdown.communication} color="#60a5fa" />
                      <TimelineBar label="Trust" value={result.breakdown.trust} color="#34d399" />
                      <TimelineBar label="Romance" value={result.breakdown.romance} color="#f472b6" />
                      <TimelineBar label="Future Potential" value={result.breakdown.futureAlign} color="#fbbf24" />
                    </div>
                  </GlassCard>

                  {/* RELATIONSHIP INSIGHTS */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-amber-500/8 via-pink-500/5 to-fuchsia-500/5">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em]">
                        <BookHeart className="w-4 h-4" />
                        Relationship Insights
                      </div>
                    </div>
                    <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-7xl mx-auto text-center mb-8">
                      {result.insight}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 mb-6">
                      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
                        <h4 className="text-base font-black mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          Relationship Strengths
                        </h4>
                        <ul className="space-y-3">
                          {result.strengths.map((s, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                              <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
                        <h4 className="text-base font-black mb-4 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-400" />
                          Areas To Improve
                        </h4>
                        <ul className="space-y-3">
                          {result.improvements.map((s, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                              <span className="text-amber-400 mt-0.5 font-bold">•</span>
                              {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {/* Personalized Advice */}
                    <div className="rounded-2xl bg-gradient-to-b from-amber-500/10 via-pink-500/5 to-transparent border border-amber-500/20 p-6 sm:p-8">
                      <Crown className="w-8 h-8 text-amber-400 mx-auto mb-3" />
                      <h4 className="text-base sm:text-lg font-black text-center mb-4">Personalized LoveVerse Advice</h4>
                      <ul className="space-y-3 max-w-7xl mx-auto">
                        {result.advice.map((a, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </GlassCard>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={shareResult}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                    >
                      <Share2 className="w-4 h-4" />
                      Share Result
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Take Test Again
                    </button>
                  </div>

                  {/* ---------- SHARE CARD ---------- */}
                  <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/15 via-pink-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 ml-1" />
                    </p>
                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">
                      Relationship Compatibility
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
                      {result.matchLevel.sub}
                    </p>
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      myloveverse.com
                    </p>
                  </GlassCard>
                </div>
              ) : (
                /* ---------- QUIZ ---------- */
                <div>
                  {/* STEP TITLE */}
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-black uppercase tracking-[0.18em] mb-4">
                      Step {step} of 6
                    </div>
                    <h3 className="text-[20px] sm:text-[28px] font-black">
                      {STEPS[step - 1].label}
                    </h3>
                  </div>

                  {renderStep()}

                  {/* NAVIGATION */}
                  <div className="flex items-center justify-between mt-8 sm:mt-10">
                    <button
                      onClick={handleBack}
                      disabled={step === 1}
                      className="px-6 h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300"
                    >
                      Back
                    </button>
                    {step < 6 ? (
                      <button
                        onClick={handleNext}
                        disabled={!canProceed()}
                        className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white font-black uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.15)]"
                      >
                        Next
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={calculateResult}
                        className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black uppercase tracking-[0.08em] text-xs hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"
                      >
                        <Zap className="w-4 h-4" />
                        Reveal Compatibility Score
                      </button>
                    )}
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Is Relationship Compatibility ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                What Is Relationship Compatibility?
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>
                  Relationship compatibility is the measure of how well two individuals align in their values, communication styles, emotional needs, life goals, and interpersonal dynamics. It is not about being identical—rather, it is about how harmoniously two people's unique personalities and patterns work together to create a fulfilling, sustainable partnership. A relationship compatibility test evaluates these dimensions to provide insight into the strength and potential of your bond.
                </p>
                <p>
                  Compatibility in romantic relationships goes far beyond shared interests or physical attraction. It encompasses deep dimensions such as emotional connection, trust, communication patterns, conflict resolution styles, future goal alignment, and romantic chemistry. These elements form the foundation upon which healthy, lasting relationships are built. When couples are highly compatible, they naturally understand each other's needs, navigate challenges with grace, and create a shared vision for their future together.
                </p>
                <p>
                  Compatibility is often misunderstood as a fixed state—either you are compatible with someone or you are not. In reality, compatibility exists on a spectrum and can evolve over time. Relationship experts identify several key domains of compatibility: intellectual compatibility (how you think and communicate), emotional compatibility (how you feel and express emotions), values compatibility (your core beliefs and priorities), lifestyle compatibility (your daily habits and preferences), and spiritual compatibility (your sense of meaning and purpose).
                </p>
                <p>
                  Understanding your relationship compatibility is valuable for both new and established couples. For new relationships, it can help you assess whether you are building on a strong foundation. For long-term couples, it can highlight areas that may need attention and renewal. A relationship test partners can take together becomes a tool for deepening intimacy, improving communication, and creating intentional growth in the relationship. The LoveVerse Relationship Compatibility Test is designed to provide this comprehensive insight with elegance and depth.
                </p>
                <p>
                  High compatibility does not guarantee a perfect relationship, nor does low compatibility predict failure. What compatibility does is provide a roadmap—showing you where your relationship naturally thrives and where it may need intentional effort. Every couple has unique strengths and growth opportunities. The most successful couples are those who understand their compatibility profile and actively work to nurture their connection. Our couple relationship quiz is designed to help you start this beautiful journey of discovery and growth together.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Why Compatibility Matters In Relationships ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Why Compatibility Matters In Relationships
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Compatibility is the bedrock of every healthy, thriving relationship. While love, attraction, and chemistry are powerful forces that bring people together, it is compatibility that sustains a relationship over the long term. Understanding why compatibility matters can transform how you approach your relationship and give you the tools to build a partnership that grows stronger with time rather than eroding under pressure.
                </p>
                <p>
                  <strong>Emotional Safety and Understanding.</strong> When couples are compatible, they create a safe emotional environment where both partners feel understood, valued, and accepted. Emotional safety allows for vulnerability—the willingness to share fears, dreams, and insecurities without fear of judgment. This safety is the foundation of deep intimacy and trust. A relationship compatibility assessment measures how well you and your partner create this emotional sanctuary for each other.
                </p>
                <p>
                  <strong>Effective Communication.</strong> Compatible couples naturally communicate more effectively. They share similar communication styles or have developed complementary ways of expressing themselves. This doesn't mean they never disagree—rather, they have the tools to navigate disagreements constructively. Communication compatibility involves active listening, empathy, and the ability to discuss difficult topics with respect and care. The healthy relationship test evaluates these patterns to help couples understand their communication dynamics.
                </p>
                <p>
                  <strong>Shared Values and Life Direction.</strong> One of the most critical aspects of long-term compatibility is alignment on core values and life direction. Couples who share fundamental beliefs about family, career, finances, spirituality, and personal growth are better equipped to make major life decisions together. When values align, couples move in the same direction rather than pulling against each other. The relationship match test helps you assess how aligned your values and future visions truly are.
                </p>
                <p>
                  <strong>Resilience During Challenges.</strong> Every relationship faces challenges—financial stress, health issues, family conflicts, career transitions, and more. Compatibility provides the resilience needed to weather these storms together. Compatible couples draw on their shared values, communication skills, and emotional understanding to navigate difficulties as a team. Their bond becomes stronger through adversity rather than being weakened by it. The long term compatibility test evaluates your relationship's capacity for resilience and growth through life's inevitable challenges.
                </p>
                <p>
                  <strong>Mutual Growth and Fulfillment.</strong> At its best, a compatible relationship is a source of mutual growth and fulfillment. Compatible partners inspire each other to become their best selves while providing unwavering support. They celebrate each other's successes, comfort each other during struggles, and create a partnership where both individuals thrive. This mutual growth creates a positive cycle—the more you grow together, the deeper your compatibility becomes. Use the romantic compatibility test to explore how your relationship supports individual and collective growth.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Key Signs Of A Healthy Relationship ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Key Signs Of A Healthy Relationship
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Recognizing the signs of a healthy relationship is essential for understanding where you stand and what areas may need attention. While every relationship is unique, certain universal markers indicate a strong, thriving partnership. Whether you are in a new romance or a decades-long marriage, these signs can help you evaluate the health of your connection and guide your journey toward deeper compatibility.
                </p>
                <p>
                  <strong>Trust.</strong> Trust is the cornerstone of every healthy relationship. It manifests as confidence in your partner's reliability, integrity, and commitment. In a trusting relationship, there is no need for constant reassurance, surveillance, or suspicion. Partners feel secure in each other's loyalty and give each other the benefit of the doubt. Trust allows both individuals to maintain their independence while feeling deeply connected. A healthy relationship test will always evaluate trust as a primary indicator of relationship health.
                </p>
                <p>
                  <strong>Communication.</strong> Healthy relationships are characterized by open, honest, and respectful communication. Partners actively listen to each other, express their needs clearly, and address conflicts without blame or criticism. They create space for difficult conversations and approach disagreements as opportunities for understanding rather than battles to win. Good communication also involves non-verbal cues, emotional attunement, and the ability to share silence comfortably together.
                </p>
                <p>
                  <strong>Respect.</strong> Mutual respect is non-negotiable in a healthy relationship. It means honoring each other's boundaries, opinions, and individuality even when they differ from your own. Respectful partners value each other's time, autonomy, and personal growth. They do not belittle, dismiss, or undermine each other. Instead, they celebrate differences and support each other's unique paths while building a shared life together.
                </p>
                <p>
                  <strong>Shared Goals.</strong> While partners do not need to agree on everything, healthy relationships have alignment on major life goals. This includes decisions about where to live, whether to have children, career ambitions, financial priorities, and lifestyle preferences. Shared goals create a sense of partnership and shared purpose. Couples who regularly discuss and align their goals tend to have stronger, more resilient relationships.
                </p>
                <p>
                  <strong>Emotional Safety.</strong> Emotional safety is the feeling that you can be completely yourself with your partner without fear of judgment, ridicule, or rejection. In emotionally safe relationships, vulnerability is welcomed, feelings are validated, and mistakes are met with understanding rather than punishment. This safety allows couples to grow closer through challenge and change rather than being driven apart by them. A compatibility quiz for couples will assess the level of emotional safety in your relationship and provide insights for deepening this essential quality.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Emotional Compatibility ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Emotional Compatibility
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Emotional compatibility refers to how well two partners understand, respect, and respond to each other's emotional worlds. It is the ability to tune into each other's feelings, provide comfort during distress, and share joy in moments of happiness. Emotional compatibility is arguably the most important dimension of relationship compatibility because it determines how safe, understood, and valued both partners feel in the relationship.
                </p>
                <p>
                  Emotionally compatible couples have a shared emotional language. They can sense when something is off with their partner, even before words are exchanged. They know how to offer support—whether that means giving space, providing comfort, or celebrating together. This emotional attunement creates a deep sense of connection that goes beyond surface-level interactions. When emotional compatibility is strong, partners feel like they are on the same team, facing life's ups and downs together.
                </p>
                <p>
                  Emotional compatibility also involves how couples handle emotional expression. Some people are naturally more expressive, while others are more reserved. Compatible partners respect these differences and find ways to meet each other's emotional needs without trying to change who they are. They create a relationship culture where both emotional expression styles are honored and valued. The relationship assessment can help you understand your emotional compatibility patterns and identify opportunities for deeper emotional connection.
                </p>
                <p>
                  Developing emotional compatibility takes intentional effort. It requires practicing active listening, validating your partner's feelings even when you don't agree, and being willing to be vulnerable yourself. Emotional compatibility grows stronger over time as couples build a shared history of emotional support. Each time you show up for your partner during a difficult moment or celebrate a joy together, you strengthen your emotional bond and deepen your compatibility.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Communication Compatibility ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Communication Compatibility
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Communication compatibility is the degree to which two partners can effectively exchange ideas, feelings, and needs with each other. It is not about having identical communication styles—rather, it is about how well each partner adapts to and understands the other's way of communicating. Communication is the vehicle through which all other aspects of relationship compatibility are expressed and nurtured. Without strong communication compatibility, even the most loving couples can struggle.
                </p>
                <p>
                  Effective communication in relationships involves several key components. Active listening means fully focusing on what your partner is saying without planning your response while they are speaking. It involves reflecting back what you heard to ensure understanding. Clear expression means stating your needs and feelings directly rather than expecting your partner to read your mind. Conflict communication means addressing disagreements with respect, focusing on the issue rather than attacking the person, and working toward solutions together.
                </p>
                <p>
                  Communication compatibility also involves understanding each other's communication triggers and patterns. Some people need time to process before discussing difficult topics, while others prefer to address issues immediately. Some express love through words of affirmation, while others communicate through acts of service or quality time. Recognizing and respecting these differences is essential for building strong communication compatibility. The couple compatibility test evaluates how well you and your partner navigate these communication dynamics.
                </p>
                <p>
                  Improving communication compatibility is one of the most impactful things couples can do for their relationship. Simple practices like daily check-ins, using "I feel" statements, scheduling regular relationship conversations, and practicing appreciation can transform how couples communicate. When communication improves, every other dimension of compatibility benefits—trust deepens, conflict becomes easier, and emotional connection grows stronger. The relationship test by LoveVerse is designed to help couples identify their communication strengths and growth areas.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Long-Term Relationship Success Factors ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Long-Term Relationship Success Factors
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  What separates couples who thrive for decades from those who drift apart? Research in relationship science has identified several key factors that consistently predict long-term relationship success. While every couple's journey is unique, these factors provide a roadmap for building a partnership that stands the test of time. Understanding and cultivating these elements can transform a good relationship into an extraordinary one.
                </p>
                <p>
                  <strong>Shared Values and Life Vision.</strong> Long-term success depends heavily on alignment in core values and life direction. Couples who share fundamental beliefs about family, finances, career, personal growth, and lifestyle are better equipped to navigate life's major transitions together. When values align, decisions about marriage, children, career changes, and retirement become collaborative rather than contentious. The long term compatibility test evaluates this crucial dimension of your relationship.
                </p>
                <p>
                  <strong>Conflict Resolution Skills.</strong> Every couple argues—what matters is how you argue. Successful couples have learned to manage conflict constructively. They avoid criticism, contempt, defensiveness, and stonewalling—what relationship expert John Gottman calls the "Four Horsemen of the Apocalypse." Instead, they use gentle startups, express their needs positively, repair ruptures quickly, and maintain respect even during heated disagreements. The ability to resolve conflict is a strong predictor of long-term relationship satisfaction and stability.
                </p>
                <p>
                  <strong>Emotional Connection and Intimacy.</strong> Long-term couples maintain emotional connection through ongoing acts of attention, affection, and appreciation. They turn toward each other's bids for connection rather than turning away. They maintain physical intimacy and find ways to keep romance alive even amidst busy schedules and life responsibilities. Emotional bank accounts are regularly replenished with small gestures of love, kindness, and thoughtfulness that accumulate into a deep reserve of goodwill.
                </p>
                <p>
                  <strong>Adaptability and Growth Mindset.</strong> Successful long-term relationships are characterized by adaptability. Couples who thrive are those who can adjust to life's inevitable changes—career shifts, health challenges, family changes, and personal evolution. They approach their relationship with a growth mindset, believing that they can continue to learn, improve, and deepen their connection over time. This adaptability allows them to grow together rather than apart as they navigate different life stages.
                </p>
                <p>
                  <strong>Shared Meaning and Rituals.</strong> The strongest couples create shared meaning through rituals, traditions, and shared experiences. These might include weekly date nights, annual vacations, holiday traditions, or simple daily rituals like morning coffee together. Shared meaning gives couples a sense of identity and purpose as a unit. It creates a story of "us" that provides continuity and connection through life's ups and downs. The relationship score calculator helps you evaluate these success factors in your own partnership.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Improve Compatibility ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How To Improve Compatibility
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Improving relationship compatibility is not about changing who you are or asking your partner to change. It is about understanding each other's needs, developing better communication, and creating intentional practices that strengthen your bond. Compatibility can absolutely grow over time—the key is awareness, intention, and consistent effort from both partners. Here are practical strategies for improving compatibility in every key dimension of your relationship.
                </p>
                <p>
                  <strong>Improve Communication.</strong> Set aside dedicated time each day for meaningful conversation without distractions. Practice active listening by fully focusing on your partner, reflecting back what you hear, and asking clarifying questions. Use "I feel" statements to express your emotions without blame. Create a safe space for difficult conversations by agreeing to stay respectful, take breaks if needed, and return to the conversation when both partners are calm. Consider reading relationship communication books together or attending a couples workshop.
                </p>
                <p>
                  <strong>Build Trust.</strong> Trust is built through consistent, reliable actions over time. Keep your promises, no matter how small. Be transparent about your feelings, schedule, and challenges. Show up for your partner during difficult moments. Avoid keeping secrets that could undermine trust. If trust has been broken, commit to the slow process of rebuilding through consistent honesty and accountability. Trust is the foundation upon which all other aspects of compatibility rest.
                </p>
                <p>
                  <strong>Align Future Goals.</strong> Schedule regular conversations about your individual and shared goals. Discuss your visions for career, family, finances, lifestyle, and personal growth. Look for areas of alignment and identify differences that need discussion. Create a shared vision board or write a relationship mission statement together. Revisit these conversations periodically as goals evolve. The more you intentionally align your paths, the stronger your long-term compatibility becomes.
                </p>
                <p>
                  <strong>Deepen Emotional Connection.</strong> Prioritize quality time together without distractions. Develop rituals of connection—a morning hug, an evening check-in, a weekly date night. Practice vulnerability by sharing your deeper feelings, fears, and dreams. Respond to your partner's bids for attention and affection with enthusiasm rather than dismissal. Celebrate each other's successes genuinely. Create a culture of appreciation by regularly expressing gratitude for the small things your partner does.
                </p>
                <p>
                  <strong>Enhance Romance.</strong> Keep romance alive through intentional effort. Plan surprise dates, write love notes, create thoughtful gestures, and maintain physical intimacy. Understand each other's love languages and make an effort to express love in ways that resonate with your partner. Romance is not just for new relationships—it requires ongoing creativity and intention to keep the spark alive. Couples who prioritize romance maintain higher levels of relationship satisfaction and compatibility.
                </p>
                <p>
                  <strong>Seek Growth Together.</strong> Take a relationship test couples can use as a starting point for conversation. Read relationship books together, attend workshops, or consider couples counseling as a proactive investment in your relationship. The most successful couples approach their relationship as a continuous journey of learning and growth. They are committed to becoming better partners and building a relationship that exceeds their expectations. The LoveVerse relationship assessment is your first step toward deeper understanding and intentional growth.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- COMPARISON TABLE ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <div className="text-center mb-8">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-4">
                  Compatibility Factor{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Comparison
                  </span>
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/[0.08]">
                      <th className="pb-4 pr-4 text-white/70 text-sm font-bold uppercase tracking-wider">Compatibility Factor</th>
                      <th className="pb-4 pr-4 text-white/70 text-sm font-bold uppercase tracking-wider">Importance</th>
                      <th className="pb-4 text-white/70 text-sm font-bold uppercase tracking-wider hidden sm:table-cell">Why It Matters</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { factor: "Communication", importance: "Very High", desc: "Foundation for understanding, conflict resolution, and emotional intimacy" },
                      { factor: "Trust", importance: "Very High", desc: "Creates safety, security, and the ability to be vulnerable" },
                      { factor: "Shared Goals", importance: "High", desc: "Ensures partners move in the same direction through life" },
                      { factor: "Romance", importance: "High", desc: "Maintains passion, attraction, and emotional bonding" },
                      { factor: "Lifestyle Match", importance: "Medium", desc: "Daily habits and preferences affect quality of shared life" },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-white/[0.04]">
                        <td className="py-4 pr-4 text-white font-bold text-sm">{row.factor}</td>
                        <td className="py-4 pr-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-black ${
                            row.importance === "Very High" ? "bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30" :
                            row.importance === "High" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                            "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                          }`}>
                            {row.importance}
                          </span>
                        </td>
                        <td className="py-4 text-white/50 text-sm hidden sm:table-cell">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
                  { q: "How accurate is a relationship compatibility test?", a: "A relationship compatibility test provides a fun and insightful perspective on your connection based on your answers. While not scientifically precise, the LoveVerse test evaluates key relationship dimensions including communication, trust, conflict resolution, future goals, and romantic chemistry to give you a meaningful overview of your relationship's strengths and areas for growth." },
                  { q: "Can compatibility predict relationship success?", a: "Compatibility is an important factor in relationship success, but it is not the only one. Successful relationships also require commitment, communication skills, mutual respect, shared values, and a willingness to grow together. A compatibility test can highlight areas of strength and potential growth, helping couples understand their dynamic better." },
                  { q: "What makes two people compatible?", a: "Two people are compatible when they share core values, communication styles, life goals, and emotional needs. Compatibility also involves complementary personalities, mutual respect, shared interests, and the ability to resolve conflicts constructively. It is about how well two people's patterns, preferences, and personalities work together in a relationship." },
                  { q: "Can opposites attract?", a: "Yes, opposites can attract and sometimes create very successful relationships. While shared core values are important, differences in personality, interests, and strengths can complement each other. However, significant differences in fundamental values, life goals, or communication styles can create long-term challenges that require conscious effort to navigate." },
                  { q: "How important is communication in relationships?", a: "Communication is widely considered the most important factor in healthy relationships. It enables partners to express needs, resolve conflicts, share emotions, and build intimacy. Good communication involves active listening, honest expression, empathy, and the ability to discuss difficult topics without blame or defensiveness." },
                  { q: "Can compatibility improve over time?", a: "Absolutely. Compatibility is not fixed—it can grow and deepen as couples learn to communicate better, understand each other's needs, and develop shared experiences. Many couples find that their compatibility improves significantly over time as they build trust, navigate challenges together, and intentionally invest in their relationship." },
                  { q: "How do I know if someone is my soulmate?", a: "Signs of a soulmate connection include feeling deeply understood, experiencing a natural ease in communication, sharing core values, feeling safe being vulnerable, and experiencing a sense of recognition or familiarity. A soulmate relationship often feels both comfortable and inspiring, encouraging both partners to grow." },
                  { q: "What is emotional compatibility?", a: "Emotional compatibility refers to how well two partners understand, respect, and respond to each other's emotional needs. It involves emotional intelligence, empathy, the ability to provide comfort during difficult times, and a shared approach to expressing feelings. Emotionally compatible couples create a safe space for vulnerability." },
                  { q: "What is long-term relationship compatibility?", a: "Long-term relationship compatibility refers to how well two people's lifestyles, values, and future visions align for a lasting partnership. Key factors include shared life goals, financial compatibility, family planning alignment, lifestyle preferences, and the ability to grow together through life's changes." },
                  { q: "Can couples with low scores succeed?", a: "Yes! A low compatibility score does not mean a relationship is doomed. Many couples with moderate or low scores build extraordinary relationships through conscious effort, open communication, and mutual commitment. The score is a reflection of current dynamics, not a prediction of future potential. All relationships can grow and improve with intention." },
                  { q: "What is the best relationship compatibility test?", a: "The best relationship compatibility test is one that evaluates multiple dimensions of your relationship, including communication, trust, conflict resolution, future goals, and romantic chemistry. The LoveVerse Relationship Compatibility Test offers a comprehensive assessment with personalized insights, strengths analysis, and actionable advice for improving your bond." },
                  { q: "How do I take the love compatibility test?", a: "Taking the LoveVerse love compatibility test is simple. Enter you and your partner's names, then answer five questions about your communication, trust, conflict resolution, future goals, and romantic chemistry. Your answers generate a personalized compatibility score with detailed breakdowns, relationship insights, and tailored advice." },
                  { q: "What does a 100% compatibility score mean?", a: "A 100% compatibility score indicates optimal alignment across all measured dimensions—communication, trust, conflict resolution, future goals, and romantic chemistry. It suggests an exceptionally strong and balanced relationship with excellent potential for long-term success and fulfillment." },
                  { q: "Is compatibility the same as love?", a: "No, compatibility and love are different concepts. Love is a deep emotional attachment and affection for someone. Compatibility refers to how well two people's personalities, values, and lifestyles align. You can love someone deeply even if you are not highly compatible, and high compatibility can exist without romantic love. The strongest relationships have both." },
                  { q: "How does the relationship quiz work?", a: "The LoveVerse couple relationship quiz evaluates your relationship across five key dimensions. Each dimension has four response options reflecting different levels of strength. Your combined answers, along with name-based energy analysis, generate a comprehensive compatibility score, relationship type label, and personalized insights." },
                  { q: "What are the key dimensions of relationship compatibility?", a: "The key dimensions of relationship compatibility include communication quality, trust levels, conflict resolution patterns, future goal alignment, romantic chemistry, emotional connection, shared values, lifestyle preferences, and mutual respect. Each dimension contributes uniquely to the overall health and potential of a relationship." },
                  { q: "How often should couples take a compatibility test?", a: "Couples can take a relationship compatibility test as often as they like. Taking it periodically—every few months or annually—can help track growth and identify areas that may need attention. It can also be a fun way to celebrate progress and reflect on how the relationship has evolved." },
                  { q: "Does the compatibility test store my data?", a: "No. All calculations happen locally in your browser. We do not store, save, or share any names, answers, or results. Your privacy is fully protected, and you can use the test with complete confidence." },
                  { q: "Can compatibility tests help improve relationships?", a: "Yes, compatibility tests can be valuable tools for relationship improvement. They encourage couples to reflect on key aspects of their relationship, identify strengths and growth areas, and start meaningful conversations about their connection. The insights gained can guide couples toward intentional actions that strengthen their bond." },
                  { q: "Why use LoveVerse for a relationship test?", a: "LoveVerse offers a premium relationship compatibility test with an intuitive quiz interface, animated circular meter, detailed breakdown scores, personalized relationship insights, strengths and improvement analysis, customized advice, and a beautiful share card. The elegant glassmorphism design and luxury UI make the experience feel special." },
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
                  Discover more romantic tools to explore your relationships, check compatibility, and celebrate your unique love story.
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
                    href="/love-tools/soulmate-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Star className="w-4 h-4" />
                    Soulmate Calculator
                  </a>
                  <a
                    href="/love-tools/zodiac-compatibility-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Gem className="w-4 h-4" />
                    Zodiac Compatibility
                  </a>
                  <a
                    href="/love-games/couple-quiz"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" />
                    Love Language Quiz
                  </a>
                  <a
                    href="/proposal-ideas"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Diamond className="w-4 h-4" />
                    Marriage Compatibility Test
                  </a>
                  <a
                    href="/quotes/soulmate-quotes"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <BookHeart className="w-4 h-4" />
                    Soulmate Quotes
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