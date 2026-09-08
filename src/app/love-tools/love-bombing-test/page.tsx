"use client";

import { useState, useRef, useEffect, useCallback, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  Gem,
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
  ShieldAlert,
  Ban,
  Info,
  Award,
  ThumbsUp,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  Flag,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- CATEGORIES ---------- */
const CATEGORIES = [
  { id: "relationshipSpeed", label: "Relationship Speed", enhancedLabel: "Rapid Emotional Attachment", color: "#f472b6", icon: "🚀" },
  { id: "excessiveAttention", label: "Excessive Attention", enhancedLabel: "Overwhelming Communication", color: "#60a5fa", icon: "📱" },
  { id: "giftsGestures", label: "Gifts & Gestures", enhancedLabel: "Obligation Through Generosity", color: "#fbbf24", icon: "🎁" },
  { id: "dependency", label: "Dependency", enhancedLabel: "Isolation Patterns", color: "#f87171", icon: "🔗" },
  { id: "emotionalPressure", label: "Emotional Pressure", enhancedLabel: "Guilt-Based Influence", color: "#a78bfa", icon: "💜" },
  { id: "boundaries", label: "Boundaries", enhancedLabel: "Difficulty Respecting Limits", color: "#34d399", icon: "🛡️" },
  { id: "control", label: "Control", enhancedLabel: "Monitoring Behaviours", color: "#fb923c", icon: "⚙️" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

/* ---------- SHARED ANSWER OPTIONS ---------- */
const OPTIONS_LTF = [
  { text: "Never", score: 1 },
  { text: "Rarely", score: 2 },
  { text: "Sometimes", score: 3 },
  { text: "Often", score: 4 },
  { text: "Very Often", score: 5 },
] as const;

const OPTIONS_RTL = [
  { text: "Always", score: 5 },
  { text: "Usually", score: 4 },
  { text: "Sometimes", score: 3 },
  { text: "Rarely", score: 2 },
  { text: "Never", score: 1 },
] as const;

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isRedFlag: boolean;
  options: typeof OPTIONS_LTF | typeof OPTIONS_RTL;
}

const QUESTIONS: Question[] = [
  // Category 1: Relationship Speed (Q1-Q4)
  { id: 1, category: "relationshipSpeed", text: "Did your partner express strong romantic feelings within the first few weeks of meeting?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 2, category: "relationshipSpeed", text: "Did they discuss marriage, moving in together, or forever plans within the first month?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 3, category: "relationshipSpeed", text: "Did the relationship progress from meeting to serious commitment in less than a month?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 4, category: "relationshipSpeed", text: "Did they say 'I love you' before truly knowing you as a person?", isRedFlag: true, options: OPTIONS_LTF },
  // Category 2: Excessive Attention (Q5-Q8)
  { id: 5, category: "excessiveAttention", text: "Do they text or call you constantly throughout the day, expecting immediate replies?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 6, category: "excessiveAttention", text: "Do they become upset, anxious, or accusatory when you don't respond quickly?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 7, category: "excessiveAttention", text: "Do they overwhelm you with constant compliments, praise, or declarations of love?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 8, category: "excessiveAttention", text: "Do they expect you to be available for them at all times, day or night?", isRedFlag: true, options: OPTIONS_LTF },
  // Category 3: Gifts & Grand Gestures (Q9-Q11)
  { id: 9, category: "giftsGestures", text: "Do they shower you with gifts, surprises, or expensive gestures early in the relationship?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 10, category: "giftsGestures", text: "Do their gifts or gestures make you feel pressured, obligated, or indebted?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 11, category: "giftsGestures", text: "Do they use grand romantic gestures to apologize, avoid conflict, or manipulate outcomes?", isRedFlag: true, options: OPTIONS_LTF },
  // Category 4: Dependency (Q12-Q14)
  { id: 12, category: "dependency", text: "Do they discourage you from spending time with friends or family?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 13, category: "dependency", text: "Do they make you feel guilty for wanting personal space or time alone?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 14, category: "dependency", text: "Do they say they 'can't function' or 'can't be happy' without you?", isRedFlag: true, options: OPTIONS_LTF },
  // Category 5: Emotional Pressure (Q15-Q18)
  { id: 15, category: "emotionalPressure", text: "Do they say things like 'You're all I need' or 'I can't live without you' very early?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 16, category: "emotionalPressure", text: "Do they insist 'We're meant to be' or 'We're soulmates' before truly knowing each other?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 17, category: "emotionalPressure", text: "Do they use emotional pleas, guilt trips, or dramatic reactions to get their way?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 18, category: "emotionalPressure", text: "Do they make you feel responsible for managing their emotional state or happiness?", isRedFlag: true, options: OPTIONS_LTF },
  // Category 6: Boundaries (Q19-Q21) - REVERSE SCORED
  { id: 19, category: "boundaries", text: "Do they respect your personal boundaries and limits without question?", isRedFlag: false, options: OPTIONS_RTL },
  { id: 20, category: "boundaries", text: "Can you say no to them comfortably without fearing a negative reaction?", isRedFlag: false, options: OPTIONS_RTL },
  { id: 21, category: "boundaries", text: "Do they accept it gracefully when you need personal time or space?", isRedFlag: false, options: OPTIONS_RTL },
  // Category 7: Control (Q22-Q25)
  { id: 22, category: "control", text: "Do they get jealous or suspicious when you spend time with other people?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 23, category: "control", text: "Do they monitor your social media activity, messages, or phone usage?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 24, category: "control", text: "Do they try to influence what you wear, how you look, or who you see?", isRedFlag: true, options: OPTIONS_LTF },
  { id: 25, category: "control", text: "Do they expect you to check in or report your whereabouts constantly?", isRedFlag: true, options: OPTIONS_LTF },
];

/* ---------- CONSTANTS ---------- */
const CATEGORY_MAX: CategoryScores = {
  relationshipSpeed: 20,
  excessiveAttention: 20,
  giftsGestures: 15,
  dependency: 15,
  emotionalPressure: 20,
  boundaries: 15,
  control: 20,
};

const TOTAL_MAX = Object.values(CATEGORY_MAX).reduce((a, b) => a + b, 0);

/* ---------- SCORING ---------- */
interface CategoryScores {
  relationshipSpeed: number;
  excessiveAttention: number;
  giftsGestures: number;
  dependency: number;
  emotionalPressure: number;
  boundaries: number;
  control: number;
}

interface Results {
  totalScore: number;
  percentage: number;
  categoryScores: CategoryScores;
  categoryPercentages: CategoryScores;
  riskLevel: "healthy" | "mostlyHealthy" | "potentialLoveBombing" | "strongIndicators";
  positiveSigns: string[];
  warningSigns: string[];
  nextSteps: string[];
  professionalHelp: boolean;
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = {
    relationshipSpeed: 0,
    excessiveAttention: 0,
    giftsGestures: 0,
    dependency: 0,
    emotionalPressure: 0,
    boundaries: 0,
    control: 0,
  };

  QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    if (answer !== undefined) {
      categoryScores[q.category] += answer;
    }
  });

  const categoryPercentages = {} as CategoryScores;
  let totalScore = 0;
  for (const cat of Object.keys(categoryScores) as CategoryId[]) {
    const max = CATEGORY_MAX[cat];
    categoryPercentages[cat] = max > 0 ? Math.round((categoryScores[cat] / max) * 100) : 0;
    totalScore += categoryScores[cat];
  }

  const percentage = TOTAL_MAX > 0 ? Math.round((totalScore / TOTAL_MAX) * 100) : 0;

  let riskLevel: Results["riskLevel"] = "healthy";
  if (percentage >= 76) riskLevel = "strongIndicators";
  else if (percentage >= 51) riskLevel = "potentialLoveBombing";
  else if (percentage >= 26) riskLevel = "mostlyHealthy";

  const categoriesSorted = [...CATEGORIES].sort((a, b) => {
    const aVal = a.id === "boundaries" ? categoryPercentages[a.id] : 100 - categoryPercentages[a.id];
    const bVal = b.id === "boundaries" ? categoryPercentages[b.id] : 100 - categoryPercentages[b.id];
    return bVal - aVal;
  });

  const positiveSigns: string[] = [];
  const warningSigns: string[] = [];

  categoriesSorted.slice(0, 2).forEach((c) => {
    if (c.id === "boundaries" && categoryPercentages.boundaries >= 60) {
      positiveSigns.push(`✓ Strong boundaries — you maintain personal limits effectively`);
    } else if (categoryPercentages[c.id] < 30) {
      positiveSigns.push(`✓ Low concern in ${c.label.toLowerCase()}`);
    }
  });

  const worst = categoriesSorted[categoriesSorted.length - 1];
  if (worst.id === "boundaries" && categoryPercentages.boundaries < 50) {
    warningSigns.push(`⚠ Weakest area: Boundaries — difficulty maintaining limits`);
  } else if (categoryPercentages[worst.id] > 50) {
    warningSigns.push(`⚠ Highest risk: ${worst.label} (${categoryPercentages[worst.id]}%)`);
  }

  const secondWorst = categoriesSorted[categoriesSorted.length - 2];
  if (secondWorst && categoryPercentages[secondWorst.id] > 50 && secondWorst.id !== worst.id) {
    warningSigns.push(`⚠ Elevated concern: ${secondWorst.label}`);
  }

  if (positiveSigns.length === 0) positiveSigns.push("✓ You are taking the first step by evaluating your relationship");
  if (warningSigns.length === 0) warningSigns.push("✓ No elevated risk areas detected");

  if (categoryPercentages.boundaries >= 80) positiveSigns.push("✓ Strong personal boundaries maintained");
  if (categoryPercentages.boundaries >= 60) positiveSigns.push("✓ Able to say no comfortably");
  if (categoryPercentages.relationshipSpeed < 30) positiveSigns.push("✓ Healthy relationship pacing");
  if (categoryPercentages.excessiveAttention < 30) positiveSigns.push("✓ Balanced communication patterns");
  if (categoryPercentages.control < 30) positiveSigns.push("✓ Respect for personal autonomy");
  if (categoryPercentages.dependency < 30) positiveSigns.push("✓ Healthy independence maintained");
  if (positiveSigns.length <= 2) {
    if (categoryPercentages.boundaries >= 50) positiveSigns.push("✓ Some boundaries present");
    if (categoryPercentages.control < 50) positiveSigns.push("✓ Limited controlling behaviors");
  }
  if (positiveSigns.length <= 2) {
    positiveSigns.push("✓ Open communication valued");
    positiveSigns.push("✓ Positive affection present");
  }

  if (categoryPercentages.relationshipSpeed >= 60) warningSigns.push("⚠ Rapid emotional attachment");
  if (categoryPercentages.dependency >= 60) warningSigns.push("⚠ Excessive dependence patterns");
  if (categoryPercentages.boundaries < 60) warningSigns.push("⚠ Boundary challenges present");
  if (categoryPercentages.emotionalPressure >= 60) warningSigns.push("⚠ Emotional pressure tactics used");
  if (categoryPercentages.control >= 60) warningSigns.push("⚠ Controlling tendencies detected");
  if (categoryPercentages.excessiveAttention >= 60) warningSigns.push("⚠ Overwhelming attention patterns");
  if (categoryPercentages.giftsGestures >= 60) warningSigns.push("⚠ Obligatory gift-giving patterns");
  if (warningSigns.length === 2 && percentage > 30) {
    warningSigns.push("⚠ Some early intensity detected");
  }

  const nextSteps: string[] = [];
  nextSteps.push("Slow down major decisions and allow the relationship to develop naturally.");
  if (categoryPercentages.relationshipSpeed >= 50) nextSteps.push("Take a step back to evaluate the pace of your relationship.");
  if (categoryPercentages.boundaries < 70) nextSteps.push("Establish and communicate clear personal boundaries.");
  if (categoryPercentages.dependency >= 50) nextSteps.push("Maintain friendships and interests outside the relationship.");
  if (categoryPercentages.control >= 50) nextSteps.push("Pay attention to patterns of control and address them early.");
  if (categoryPercentages.emotionalPressure >= 50) nextSteps.push("Focus on healthy communication rather than emotional intensity.");
  if (categoryPercentages.excessiveAttention >= 50) nextSteps.push("Encourage balanced communication that respects personal space.");
  if (categoryPercentages.giftsGestures >= 50) nextSteps.push("Look beyond grand gestures and evaluate consistency of behavior.");
  if (nextSteps.length < 3) nextSteps.push("Continue nurturing your healthy relationship dynamics.");
  if (warningSigns.length > 3) nextSteps.push("Consider speaking with a relationship counselor or trusted mentor.");
  if (riskLevel === "strongIndicators") {
    nextSteps.push("Your well-being comes first. Reach out to trusted friends, family, or a professional for support.");
  }
  const finalNextSteps = nextSteps.slice(0, 5);

  const professionalHelp = warningSigns.length > 3 || riskLevel === "strongIndicators" || riskLevel === "potentialLoveBombing";

  return {
    totalScore,
    percentage,
    categoryScores,
    categoryPercentages,
    riskLevel,
    positiveSigns,
    warningSigns,
    nextSteps: finalNextSteps,
    professionalHelp,
  };
}

const RISK_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  healthy: { label: "Healthy Affection", description: "Your relationship shows healthy patterns of affection with balanced pace, respect for boundaries, and genuine connection. Maintain these positive dynamics.", subtitle: "Low Concern" },
  mostlyHealthy: { label: "Mostly Healthy", description: "Your relationship is generally healthy with some areas that may benefit from awareness and gentle attention. Awareness is your best tool.", subtitle: "Moderate Risk" },
  potentialLoveBombing: { label: "Potential Love Bombing Patterns", description: "Your results indicate some patterns that may resemble love bombing. Consider evaluating relationship dynamics more closely with trusted support.", subtitle: "High Risk" },
  strongIndicators: { label: "Strong Love Bombing Indicators", description: "Several patterns consistent with love bombing are present. Prioritize your emotional well-being and seek support from trusted people or professionals.", subtitle: "High Concern" },
};

/* ---------- FLOATING ELEMENT ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`} aria-hidden="true">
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

  const meterColor = percentage <= 25 ? "#34d399" : percentage <= 50 ? "#fbbf24" : percentage <= 75 ? "#f97316" : "#f87171";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} aria-label={`Love bombing risk score: ${percentage}%`}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`lbMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor={percentage > 50 ? "#f87171" : "#34d399"} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={`url(#lbMeterGrad-${color.replace("#", "")})`} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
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
    <div className={`relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      <div className="relative z-[1]">{children}</div>
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} />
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

  const barColor = value <= 25 ? "#34d399" : value <= 50 ? "#fbbf24" : value <= 75 ? "#f97316" : "#f87171";

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-base sm:text-lg" aria-hidden="true">{icon}</span>
          <span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span>
        </div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`${label}: ${value}%`}>
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, ${value > 50 ? "#f87171" : "#34d399"})`, boxShadow: `0 0 20px ${barColor}40` }} />
      </div>
    </div>
  );
}

/* ---------- QUICK ANSWER ---------- */
function QuickAnswer({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="mb-4 sm:mb-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.08]">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center shrink-0 mt-0.5">
          <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <div>
          <h3 className="text-[15px] sm:text-lg font-black mb-1 sm:mb-2 text-white/90">{question}</h3>
          <p className="text-white/50 text-[13px] sm:text-sm leading-relaxed">{answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- EXPERT TIP ---------- */
function ExpertTip({ tip }: { tip: string }) {
  return (
    <div className="mb-3 sm:mb-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-rose-500/5 border border-amber-500/15">
      <div className="flex items-start gap-2 sm:gap-3">
        <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed">
          <span className="text-amber-300 font-bold">Expert Tip: </span>
          {tip}
        </p>
      </div>
    </div>
  );
}

/* ---------- MYTH BUSTER ---------- */
function MythBuster({ myth, fact }: { myth: string; fact: string }) {
  return (
    <div className="mb-3 sm:mb-4 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-rose-500/10 to-transparent border border-rose-500/15">
      <div className="flex items-start gap-2 sm:gap-3">
        <Ban className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-white/50 text-[12px] sm:text-sm mb-1">
            <span className="text-rose-300 font-bold">Myth: </span>{myth}
          </p>
          <p className="text-emerald-300/70 text-[12px] sm:text-sm">
            <span className="text-emerald-300 font-bold">Fact: </span>{fact}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- FAQ DATA ---------- */
const FAQ_DATA = [
  { q: "What is love bombing?", a: "Love bombing is a pattern of excessive attention, affection, gifts, and emotional intensity designed to create rapid attachment and dependency. It is often used as a manipulation tactic in early relationship stages." },
  { q: "How do I know if I'm being love bombed?", a: "Warning signs include excessive early affection, constant communication demands, rapid commitment pressure, isolation from loved ones, and dramatic mood shifts between adoration and withdrawal." },
  { q: "Is love bombing emotional abuse?", a: "Love bombing is often the first phase in abuse cycles, creating emotional dependency that makes leaving difficult. It can occur even when unintentional, but the impact on your well-being is what matters most." },
  { q: "Can anyone be love bombed, and is it always narcissistic or unintentional?", a: "Yes, anyone can be love bombed regardless of gender, strength, or experience. While common in narcissistic personality disorder, it can also stem from anxious attachment, insecurity, or learned patterns. Some love bomb unconsciously due to attachment issues, but it still creates pressure and unhealthy dependency." },
  { q: "What happens after love bombing, and what is trauma bonding?", a: "After the initial intensity fades, devaluation typically begins—withdrawal, criticism, and control replace affection. This cycle creates confusion and trauma bonding, where alternating affection and withdrawal creates biochemical addiction similar to substance dependency." },
  { q: "How is love bombing different from real love?", a: "Real love develops gradually, respects boundaries, and encourages independence. Love bombing is intense, rapid, isolating, and creates dependency." },
  { q: "What should I do if I'm being love bombed, and how do I maintain boundaries?", a: "Slow down the relationship, set firm boundaries, maintain independence, trust your instincts, and seek outside perspective from trusted people or professionals. Communicate limits clearly and consistently, expect pushback, stay firm, seek outside support, and be prepared to distance yourself if boundaries are violated." },
  { q: "Can love bombing happen in long-term relationships?", a: "Yes, it can reappear as a control tactic after conflicts or when partners show independence—using sudden affection to regain influence." },
  { q: "Can therapy help after love bombing, and how do I rebuild trust?", a: "Yes, therapy aids recovery by helping rebuild self-trust, understand manipulation dynamics, heal emotional wounds, and develop healthier relationship patterns. Reconnect with your judgment, educate yourself on manipulation tactics, take relationships slowly, set firm boundaries, and work with a therapist if needed." },
];

/* ---------- MAIN PAGE ---------- */
export default function LoveBombingTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);

  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = useCallback((score: number) => {
    const newAnswers = { ...answers, [currentQuestion + 1]: score };
    setAnswers(newAnswers);

    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const calculated = calculateResults(newAnswers);
      setResults(calculated);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [answers, currentQuestion]);

  const handleBack = useCallback(() => {
    if (currentQuestion > 0) {
      const newAnswers = { ...answers };
      delete newAnswers[currentQuestion + 1];
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion - 1);
    }
  }, [answers, currentQuestion]);

  const resetQuiz = useCallback(() => {
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
    setShowIntro(true);
  }, []);

  const shareResult = useCallback(async () => {
    if (!results) return;
    const riskInfo = RISK_LABELS[results.riskLevel];
    const text = `💎 LOVEVERSE 💎\n\nLove Bombing Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\nRisk: ${riskInfo.subtitle}\n\nDiscover your relationship patterns at www.myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Love Bombing Test",
        text,
        url: "https://www.myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [results]);

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Love Bombing Test", applicationCategory: "EntertainmentApplication", operatingSystem: "Web", description: "Take the free LoveVerse Love Bombing Test to identify if you're experiencing love bombing. Detect manipulation patterns, unhealthy intensity, and emotional red flags early.", url: "https://www.myloveverse.com/love-tools/love-bombing-test", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Organization", name: "LoveVerse Editorial Team" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" }, { "@type": "ListItem", position: 3, name: "Love Bombing Test", item: "https://www.myloveverse.com/love-tools/love-bombing-test" }] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "HowTo", name: "How to Take the Love Bombing Test", description: "Follow these steps to assess your relationship patterns and identify potential love bombing behaviors.", step: [{ "@type": "HowToStep", position: 1, name: "Answer 25 Questions", text: "Answer 25 questions across 7 categories about your relationship experiences." }, { "@type": "HowToStep", position: 2, name: "Get Your Score", text: "Receive your love bombing risk score with category breakdowns." }, { "@type": "HowToStep", position: 3, name: "Review Results", text: "Review your positive signs, warning signs, and personalized next steps." }, { "@type": "HowToStep", position: 4, name: "Take Action", text: "Use the insights to protect your emotional well-being and build healthier relationships." }] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_DATA.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png", description: "Premium relationship tools, assessments, and advice for building healthy, lasting love." }) }} />

      <main className="relative overflow-hidden min-h-screen text-white" style={{ background: "radial-gradient(circle at top,#0a1628 0%,#111827 35%,#020617 100%)" }}>
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20 fill-amber-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />
                Relationship Psychology Assessment
              </div>
            </div>
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[28px] xs:text-[32px] sm:text-[60px] lg:text-[80px] xl:text-[100px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Are You Being
                <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-1 sm:mt-2">
                  Love Bombed?
                </span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-6xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Take our free assessment to identify love bombing patterns,
                emotional manipulation, and relationship red flags.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- INTRO CARD: What Is Love Bombing ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="max-w-6xl mx-auto text-center">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-pink-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Heart className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-4 sm:mb-6">
                  What Is{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Bombing?
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-6xl mx-auto font-medium mb-3 sm:mb-4 px-2 sm:px-0">
                  Love bombing involves excessive attention, affection, and gifts to create rapid attachment and dependency.
                  Our assessment helps identify these patterns early.
                </p>
                <div className="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-rose-300">◇</span> 25 Questions</span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-amber-300">◇</span> 7 Categories</span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-fuchsia-300">◇</span> 3 Minutes</span>
                </div>
                <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-white/[0.06]">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-white/30 text-[10px] sm:text-xs font-medium">
                    <span className="inline-flex items-center gap-1"><Info className="w-3 h-3" />Updated: July 2026</span>
                    <span className="inline-flex items-center gap-1"><Award className="w-3 h-3" />LoveVerse Editorial Team</span>
                    <span className="inline-flex items-center gap-1"><ThumbsUp className="w-3 h-3" />50,000+ Users</span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-white/20 text-[10px] sm:text-[11px] leading-relaxed max-w-3xl mx-auto">Educational assessment only. Not a psychological diagnosis or substitute for professional therapy.</p>
                </div>
                <button onClick={() => setShowIntro(false)} className="mt-6 sm:mt-8 inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]" aria-label="Start the love bombing test">
                  <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                  Start The Test
                </button>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                /* ---------- RESULTS ---------- */
                <div ref={resultRef} className="space-y-6 sm:space-y-10">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                      <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                      Your Love Bombing Risk Score
                    </div>
                    <div className="mb-3 sm:mb-4 scale-[0.85] sm:scale-100 origin-top">
                      <CircularMeter percentage={results.percentage} color="#f472b6" size={160} />
                    </div>
                    <div className="inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                      <h3 className="text-[18px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                        {riskInfo?.label}
                      </h3>
                    </div>
                    <p className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-[11px] sm:text-sm mb-2 sm:mb-4" style={{ backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)", border: `1px solid ${results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`, color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171" }} role="status">
                      {results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> : <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4" />}
                      {riskInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-md mx-auto font-medium mt-1 sm:mt-2 px-2 sm:px-0">{riskInfo?.description}</p>
                  </div>

                  <GlassCard className="p-4 sm:p-8" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />
                        Relationship Health Summary
                      </div>
                    </div>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed max-w-6xl mx-auto text-center font-medium px-2 sm:px-0">
                      {results.percentage >= 50
                        ? "Your results indicate relationship patterns that may resemble love bombing. Be aware of rapid attachment, emotional pressure, dependency, or isolation. Prioritize your well-being and seek support if needed."
                        : "Your relationship shows generally healthy patterns. Maintain balanced pacing, clear boundaries, and mutual respect. Continue nurturing healthy dynamics while staying aware of potential warning signs."}
                    </p>
                  </GlassCard>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <GlassCard className="p-4 sm:p-6" glowColor="from-emerald-500/10 via-transparent to-transparent">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                        <h3 className="text-white/80 text-xs sm:text-sm font-black uppercase tracking-wider">Positive Signs</h3>
                      </div>
                      <ul className="space-y-2">
                        {results.positiveSigns.map((s, i) => (
                          <li key={i} className="text-white/50 text-[11px] sm:text-xs leading-relaxed flex items-start gap-1.5">
                            <span className="text-emerald-400 shrink-0 mt-0.5">{s.startsWith("✓") ? "✓" : "✓"}</span>
                            {s.replace("✓ ", "")}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                    <GlassCard className="p-4 sm:p-6" glowColor="from-rose-500/10 via-transparent to-transparent">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400" />
                        <h3 className="text-white/80 text-xs sm:text-sm font-black uppercase tracking-wider">Key Warning Signs</h3>
                      </div>
                      <ul className="space-y-2">
                        {results.warningSigns.map((r, i) => (
                          <li key={i} className="text-white/50 text-[11px] sm:text-xs leading-relaxed flex items-start gap-1.5">
                            <span className="text-rose-400 shrink-0 mt-0.5">!</span>
                            {r.replace("⚠ ", "")}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </div>

                  <div>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                        Category Breakdown
                      </div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {CATEGORIES.map((cat) => (
                        <AnimatedBar key={cat.id} label={cat.enhancedLabel} value={results.categoryPercentages[cat.id]} color={cat.color} icon={cat.icon} />
                      ))}
                    </div>
                  </div>

                  <GlassCard className="p-4 sm:p-8" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                        Recommended Next Steps
                      </div>
                    </div>
                    <ol className="space-y-2 sm:space-y-3">
                      {results.nextSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{step}</span>
                        </li>
                      ))}
                    </ol>
                    {results.professionalHelp && (
                      <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                        <div className="flex items-start gap-2 sm:gap-3">
                          <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0 mt-0.5" />
                          <p className="text-rose-300/80 text-[11px] sm:text-xs font-medium leading-relaxed">
                            <strong>Professional Support May Help:</strong> Consider speaking with a licensed therapist for personalized guidance.
                          </p>
                        </div>
                      </div>
                    )}
                  </GlassCard>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]" aria-label="Share your love bombing test result">
                      {copied ? <><Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Copied!</> : <><Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto">
                      <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Take Test Again
                    </button>
                  </div>

                  <GlassCard className="p-5 sm:p-12 text-center" glowColor="from-amber-500/15 via-rose-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-[10px] sm:text-sm font-black tracking-[0.18em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-6">
                      <Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-amber-300 mr-0.5 sm:mr-1" />LOVEVERSE<Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-amber-300 ml-0.5 sm:ml-1" />
                    </p>
                    <p className="text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3">Love Bombing Test</p>
                    <p className="text-[32px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mb-2 sm:mb-4">{results.percentage}%</p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border font-bold text-[11px] sm:text-sm mb-2 sm:mb-4" style={{ backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)", borderColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)", color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171" }}>
                      {riskInfo?.subtitle || ""}
                    </div>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase">Relationship Psychology Assessment</p>
                    <p className="text-white/20 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1">www.myloveverse.com</p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ---------- INTRO ---------- */
                <div className="text-center space-y-5 sm:space-y-8">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                    <Heart className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black mb-3 sm:mb-4">
                      Love{" "}
                      <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                        Bombing Test
                      </span>
                    </h2>
                    <p className="text-white/50 text-[13px] sm:text-base leading-relaxed max-w-6xl mx-auto px-2 sm:px-0">Answer 25 questions to assess relationship patterns and identify potential warning signs.</p>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-3 max-w-6xl mx-auto">
                    {CATEGORIES.map((cat) => (
                      <div key={cat.id} className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2 sm:p-3 text-center hover:bg-white/[0.06] transition-all duration-300">
                        <span className="text-lg sm:text-2xl block mb-0.5 sm:mb-1" aria-hidden="true">{cat.icon}</span>
                        <span className="text-[6px] xs:text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">{cat.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-[11px] sm:text-xs font-medium">25 questions · 7 categories · 3 minutes</div>
                  <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]" aria-label="Start the love bombing test">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                    Start The Test
                  </button>
                </div>
              ) : (
                /* ---------- QUESTIONS ---------- */
                <div>
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                      <span className="text-sm sm:text-base" aria-hidden="true">{currentCategory?.icon}</span>
                      <span className="text-white/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">{currentCategory?.label}</span>
                    </div>
                    <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100} aria-label={`Quiz progress: ${Math.round(progressPercent)}%`}>
                      <div className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>

                  <div className="mb-4 sm:mb-6">
                    <h3 className="text-[16px] sm:text-[22px] font-black leading-tight text-center px-2 sm:px-0" tabIndex={-1}>{QUESTIONS[currentQuestion].text}</h3>
                    {QUESTIONS[currentQuestion].isRedFlag && (
                      <div className="flex items-center justify-center gap-1.5 mt-2 sm:mt-3">
                        <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400/60" aria-hidden="true" />
                        <span className="text-rose-400/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Love bombing indicator</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 sm:space-y-3" role="radiogroup" aria-label="Answer options">
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button key={idx} onClick={() => handleAnswer(opt.score)} className="w-full text-left p-3 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent" role="radio" aria-checked={false}>
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-rose-400/30 group-hover:bg-rose-500/10 transition-all duration-300">
                            <span className="text-xs sm:text-sm font-bold text-white/40 group-hover:text-rose-300 transition-colors duration-300">{idx + 1}</span>
                          </div>
                          <div>
                            <span className="block text-[14px] sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">{opt.text}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-6 sm:mt-10">
                    <button onClick={handleBack} disabled={currentQuestion === 0} className="px-4 sm:px-6 h-[42px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[10px] sm:text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400" aria-label="Go back to previous question">Back</button>
                    <div className="w-[60px] sm:w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- KEY TAKEAWAYS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-rose-500/5 to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
                Key Takeaways
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h3 className="text-rose-300 text-xs sm:text-sm font-black mb-1">Quick Definition</h3>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">Love bombing is a manipulation tactic using excessive affection, gifts, and attention to create rapid emotional dependency and control.</p>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h3 className="text-amber-300 text-xs sm:text-sm font-black mb-1">Key Warning Signs</h3>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">Rapid commitment, overwhelming attention, pressure for exclusivity, isolation from loved ones, and dramatic mood swings.</p>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h3 className="text-emerald-300 text-xs sm:text-sm font-black mb-1">Protection Steps</h3>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">Slow down, set firm boundaries, maintain independence, trust instincts, and seek perspective when needed.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- QUICK ANSWERS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">Quick Answers</h2>
              <QuickAnswer question="What is love bombing?" answer="Love bombing is a manipulation pattern involving excessive attention, affection, gifts, and emotional intensity designed to create rapid attachment and dependency." />
              <QuickAnswer question="Is love bombing abuse?" answer="Love bombing can be emotional abuse when used deliberately to gain control. It's often the first phase of cycles including idealization, devaluation, and discard." />
              <QuickAnswer question="Can love bombing be unintentional?" answer="Yes, some people love bomb unconsciously due to attachment issues, insecurity, or cultural norms. However, it still creates pressure and unhealthy dependency." />
              <QuickAnswer question="How do I stop love bombing?" answer="Slow down the relationship intentionally. Set clear boundaries about communication, personal space, and commitment pace. Maintain independence and seek therapy if needed." />
              <QuickAnswer question="What are love bombing signs?" answer="Overwhelming early affection, constant communication demands, rapid commitment talk, isolating from loved ones, excessive gifts with obligations, and dramatic emotional shifts." />
            </GlassCard>
          </div>
        </section>

        {/* ---------- EXPERT TIPS & MYTHS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-rose-500/5 to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">Expert Insights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                <ExpertTip tip="Real love builds gradually. If a relationship feels too intense too quickly, pause and give yourself space to evaluate without pressure." />
                <ExpertTip tip="Love bombing is about control, not love. True love frees; it does not imprison. Watch for patterns that create dependency." />
                <ExpertTip tip="Recovery starts with trusting your perceptions again. Your feelings are valid indicators, not overreactions." />
                <ExpertTip tip="Healthy relationships have one thing in common: both partners feel safe being themselves without fear of losing affection." />
              </div>
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">Common Myths</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <MythBuster myth="Love bombing only happens to vulnerable people." fact="Anyone can be love bombed. Manipulators exploit universal needs for love and connection, regardless of strength or intelligence." />
                <MythBuster myth="If it feels like love, it must be real." fact="Intense early affection can feel like love, but real love is proven through consistent actions, respect for boundaries, and mutual support." />
                <MythBuster myth="Only narcissists love bomb." fact="While narcissists commonly use love bombing, it can also stem from anxious attachment, insecurity, or learned relationship patterns." />
                <MythBuster myth="Love bombing only happens to women." fact="Anyone can be love bombed regardless of gender. Men are equally susceptible, especially when norms discourage recognizing emotional manipulation." />
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FREQUENTLY MISSED WARNING SIGNS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 flex items-center gap-2">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />
                Frequently Missed Warning Signs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {[
                  { sign: "Rapid Idealization", detail: "Being called 'perfect' or 'the one' before they truly know you, creating pressure to maintain impossible standards." },
                  { sign: "Love as Leverage", detail: "Withholding affection when you don't comply, using love conditionally based on your behavior." },
                  { sign: "Over-Sharing Too Fast", detail: "Sharing intense personal trauma very early to create false intimacy and obligation, fast-tracking bonding before trust is earned." },
                  { sign: "Triangulation", detail: "Comparing you to ex-partners or others to create insecurity and competition for their approval." },
                  { sign: "Future Faking", detail: "Painting elaborate shared futures early (marriage, home, travel) to secure emotional investment without follow-through." },
                  { sign: "Love Rushing After Conflict", detail: "Returning with extreme affection after arguments rather than addressing issues, avoiding accountability." },
                ].map((item, i) => (
                  <div key={i} className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <h3 className="text-rose-300 text-xs sm:text-sm font-black mb-1 flex items-center gap-1.5"><span className="text-lg">⚠</span>{item.sign}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- LOVE BOMBING VS GENUINE LOVE ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/10 via-rose-500/5 to-transparent">
              <div className="text-center mb-4 sm:mb-8">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                  <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                  Love Bombing vs Genuine Love
                </div>
              </div>
              <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/[0.06]">
                <table className="w-full text-left text-[11px] sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="p-2 sm:p-5 font-black text-rose-300 bg-rose-500/5">Love Bombing ⚠️</th>
                      <th className="p-2 sm:p-5 font-black text-emerald-300 bg-emerald-500/5">Genuine Love ✅</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { bomb: "Extremely fast", love: "Natural pace" },
                      { bomb: "Pressure", love: "Respect" },
                      { bomb: "Dependency", love: "Independence" },
                      { bomb: "Control", love: "Trust" },
                      { bomb: "Intensity", love: "Stability" },
                      { bomb: "Idealization", love: "Realistic expectations" },
                      { bomb: "Isolation", love: "Connection" },
                      { bomb: "Conditional affection", love: "Unconditional support" },
                      { bomb: "Feels overwhelming", love: "Feels safe" },
                      { bomb: "Creates confusion", love: "Creates clarity" },
                    ].map((row, i) => (
                      <tr key={i} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                        <td className="p-2 sm:p-5 text-rose-400/80 font-medium">{row.bomb}</td>
                        <td className="p-2 sm:p-5 text-emerald-300/80 font-medium">{row.love}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- WHEN TO SEEK HELP ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/8 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />
                When To Seek Professional Help
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[15px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>This assessment is for educational purposes only and is <strong>not a psychological diagnosis</strong>. Consider professional support if:</p>
                <ul className="space-y-2 ml-4 sm:ml-6">
                  <li className="flex items-start gap-2">• <span>You feel unsafe, controlled, or afraid in your relationship</span></li>
                  <li className="flex items-start gap-2">• <span>You experience physical, emotional, or sexual abuse</span></li>
                  <li className="flex items-start gap-2">• <span>You are being isolated from friends, family, or support systems</span></li>
                  <li className="flex items-start gap-2">• <span>You have repeatedly tried to leave but feel unable to</span></li>
                  <li className="flex items-start gap-2">• <span>You experience trauma bond symptoms — craving affection from someone who hurts you</span></li>
                </ul>
                <p>If in immediate danger, contact emergency services. You deserve safe, respectful relationships.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- INTERNAL LINKS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-rose-500/5 to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">Related Resources</h2>
              <p className="text-white/50 text-[13px] sm:text-sm leading-relaxed mb-4 sm:mb-6">Continue your relationship health journey with these free LoveVerse tools:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                {[
                  { href: "/love-tools/red-flag-test", label: "Red Flag Test", Icon: AlertTriangle },
                  { href: "/love-tools/toxic-relationship-test", label: "Toxic Relationship Test", Icon: Ban },
                  { href: "/relationship-advice/red-flags", label: "Relationship Red Flags", Icon: Flag },
                  { href: "/relationship-advice/green-flags", label: "Green Flags Guide", Icon: CheckCircle },
                  { href: "/relationship-advice/communication", label: "Communication Tips", Icon: MessageCircle },
                  { href: "/relationship-advice/trust", label: "Building Trust", Icon: Shield },
                  { href: "/relationship-advice/boundaries", label: "Healthy Boundaries", Icon: Users },
                  { href: "/relationship-advice/breakups", label: "Breakup Support", Icon: Heart },
                  { href: "/love-tools/love-percentage-calculator", label: "Love Calculator", Icon: Heart },
                ].map((item) => (
                  <a key={item.href} href={item.href} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                    <item.Icon className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                    <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">{item.label}</span>
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                  </a>
                ))}
              </div>
              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/[0.06]">
                <a href="/relationship-advice" className="inline-flex items-center gap-2 text-amber-300/70 text-xs sm:text-sm font-medium hover:text-amber-300 transition-colors">
                  <BookHeart className="w-4 h-4" />
                  Visit Relationship Advice Hub
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400" aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`}>
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && (
                      <div id={`faq-answer-${i}`} className="px-3 sm:px-6 pb-3 sm:pb-6" role="region" aria-labelledby={`faq-question-${i}`}>
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- RELATED TOOLS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-6xl mx-auto">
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
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-6xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">Discover more relationship tools to assess your connection and build healthier partnerships.</p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                  <a href="/love-tools/red-flag-test" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"><AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Red Flag Test</a>
                  <a href="/love-tools/love-language-quiz" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Love Language</a>
                  <a href="/love-tools/relationship-compatibility-test" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Compatibility</a>
                  <a href="/love-tools/soulmate-calculator" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Soulmate Calc</a>
                  <a href="/love-tools/zodiac-compatibility-calculator" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Zodiac</a>
                  <a href="/love-games/love-calculator" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Love Calc</a>
                  <a href="/quotes/relationship-quotes" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"><BookHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Quotes</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>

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
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}