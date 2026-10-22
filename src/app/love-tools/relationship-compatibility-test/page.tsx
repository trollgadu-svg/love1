"use client";

import { useState, useRef, useEffect, type ReactNode, useMemo, useCallback } from "react";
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
  Eye,
  Lock,
  RefreshCw as RefreshIcon,
  BookOpen,
  Lightbulb,
  BarChart3,
  GraduationCap,
  Search,
  Link2,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ====================================================================
   QUESTION BANK – 23 questions across 10 categories
   ==================================================================== */
interface Question {
  id: number;
  category: string;
  text: string;
  options: { value: number; label: string; desc: string }[];
}

const AGREE_OPTIONS = [
  { value: 4, label: "Strongly Agree", desc: "This describes us perfectly" },
  { value: 3, label: "Agree", desc: "This is mostly true for us" },
  { value: 2, label: "Disagree", desc: "This is somewhat true" },
  { value: 1, label: "Strongly Disagree", desc: "This doesn't describe us" },
];

const FREQUENCY_OPTIONS = [
  { value: 4, label: "Always", desc: "This happens all the time" },
  { value: 3, label: "Often", desc: "This happens regularly" },
  { value: 2, label: "Sometimes", desc: "This happens occasionally" },
  { value: 1, label: "Rarely", desc: "This rarely or never happens" },
];

const QUALITY_OPTIONS = [
  { value: 4, label: "Excellent", desc: "This is a major strength for us" },
  { value: 3, label: "Good", desc: "This is solid between us" },
  { value: 2, label: "Fair", desc: "There's room for improvement" },
  { value: 1, label: "Needs Work", desc: "This is challenging for us" },
];

const COMFORT_OPTIONS = [
  { value: 4, label: "Very Comfortable", desc: "We handle this naturally" },
  { value: 3, label: "Comfortable", desc: "We manage this well" },
  { value: 2, label: "Somewhat Uncomfortable", desc: "This can be awkward" },
  { value: 1, label: "Uncomfortable", desc: "We struggle with this" },
];

const SATISFACTION_OPTIONS = [
  { value: 4, label: "Very Satisfied", desc: "This area feels great to us" },
  { value: 3, label: "Satisfied", desc: "This area is generally good" },
  { value: 2, label: "Neutral", desc: "This could be better" },
  { value: 1, label: "Dissatisfied", desc: "This area needs attention" },
];

const QUESTION_BANK: Question[] = [
  // Communication (Q1–Q3)
  { id: 1, category: "Communication", text: "How openly do you and your partner share your true feelings with each other?", options: FREQUENCY_OPTIONS },
  { id: 2, category: "Communication", text: "How well does your partner listen and understand your perspective?", options: QUALITY_OPTIONS },
  { id: 3, category: "Communication", text: "How comfortable are you discussing difficult or sensitive topics together?", options: COMFORT_OPTIONS },

  // Trust (Q4–Q6)
  { id: 4, category: "Trust", text: "How much do you trust your partner to be faithful and honest?", options: AGREE_OPTIONS },
  { id: 5, category: "Trust", text: "How secure do you feel in your relationship?", options: AGREE_OPTIONS },
  { id: 6, category: "Trust", text: "How confident are you that your partner has your best interests at heart?", options: AGREE_OPTIONS },

  // Conflict Resolution (Q7–Q9)
  { id: 7, category: "Conflict Resolution", text: "How constructively do you handle disagreements?", options: QUALITY_OPTIONS },
  { id: 8, category: "Conflict Resolution", text: "After a conflict, how quickly do you reconnect and move forward?", options: FREQUENCY_OPTIONS },
  { id: 9, category: "Conflict Resolution", text: "How fair and respectful are your arguments?", options: QUALITY_OPTIONS },

  // Emotional Intimacy (Q10–Q11)
  { id: 10, category: "Emotional Intimacy", text: "How emotionally connected do you feel to your partner?", options: QUALITY_OPTIONS },
  { id: 11, category: "Emotional Intimacy", text: "How comfortable are you being vulnerable and sharing your deepest thoughts?", options: COMFORT_OPTIONS },

  // Shared Values (Q12–Q13)
  { id: 12, category: "Shared Values", text: "How aligned are your core values and beliefs about life?", options: AGREE_OPTIONS },
  { id: 13, category: "Shared Values", text: "How similar are your priorities when it comes to what matters most?", options: AGREE_OPTIONS },

  // Finances (Q14–Q15)
  { id: 14, category: "Finances", text: "How aligned are your financial habits and spending styles?", options: AGREE_OPTIONS },
  { id: 15, category: "Finances", text: "How comfortable are you discussing money and financial decisions together?", options: COMFORT_OPTIONS },

  // Family Goals (Q16–Q17)
  { id: 16, category: "Family Goals", text: "How aligned are your views on having children and raising a family (if applicable)?", options: AGREE_OPTIONS },
  { id: 17, category: "Family Goals", text: "How well do you integrate with each other's extended family and traditions?", options: QUALITY_OPTIONS },

  // Physical Affection (Q18–Q19)
  { id: 18, category: "Physical Affection", text: "How satisfied are you with the level of physical intimacy in your relationship?", options: SATISFACTION_OPTIONS },
  { id: 19, category: "Physical Affection", text: "How often do you express affection through touch, hugs, or small gestures?", options: FREQUENCY_OPTIONS },

  // Personal Growth (Q20–Q21)
  { id: 20, category: "Personal Growth", text: "How much does your partner support your personal growth and ambitions?", options: AGREE_OPTIONS },
  { id: 21, category: "Personal Growth", text: "How much do you feel you grow and evolve together as a couple?", options: AGREE_OPTIONS },

  // Respect (Q22–Q23)
  { id: 22, category: "Respect", text: "How respected and valued do you feel by your partner?", options: AGREE_OPTIONS },
  { id: 23, category: "Respect", text: "How well do you respect each other's differences and boundaries?", options: AGREE_OPTIONS },
];

/* ---------- QUIZ STEPS (group questions by category) ---------- */
const QUIZ_STEPS: { id: number; label: string; questions: number[] }[] = [
  { id: 1, label: "Your Names", questions: [] },
  { id: 2, label: "Communication", questions: [1, 2, 3] },
  { id: 3, label: "Trust & Respect", questions: [4, 5, 6, 22, 23] },
  { id: 4, label: "Conflict Resolution", questions: [7, 8, 9] },
  { id: 5, label: "Emotional Intimacy", questions: [10, 11] },
  { id: 6, label: "Physical Affection", questions: [18, 19] },
  { id: 7, label: "Values & Finances", questions: [12, 13, 14, 15] },
  { id: 8, label: "Family & Growth", questions: [16, 17, 20, 21] },
];

const TOTAL_STEPS = QUIZ_STEPS.length;

/* ---------- RELATIONSHIP TYPES – practical, descriptive labels ---------- */
const RELATIONSHIP_TYPES = [
  { min: 96, label: "Exceptional Compatibility", sub: "An extraordinary connection across all dimensions" },
  { min: 90, label: "Strong Long-Term Match", sub: "Excellent foundation for a lasting relationship" },
  { min: 82, label: "Healthy Relationship", sub: "Solid partnership with room to grow further" },
  { min: 74, label: "Growing Connection", sub: "Good bond that deepens with intention" },
  { min: 64, label: "Promising Partnership", sub: "Potential to strengthen with communication and effort" },
  { min: 0, label: "Needs Improvement", sub: "Opportunity to build stronger foundations together" },
];

const getMatchLevel = (pct: number) => {
  for (const type of RELATIONSHIP_TYPES) {
    if (pct >= type.min) return type;
  }
  return RELATIONSHIP_TYPES[RELATIONSHIP_TYPES.length - 1];
};

/* ---------- DETERMINISTIC HASH ---------- */
function hashNames(name1: string, name2: string) {
  const combined = name1.trim().toLowerCase() + name2.trim().toLowerCase();
  let h = 0;
  for (let i = 0; i < combined.length; i++) {
    h = ((h << 5) - h + combined.charCodeAt(i)) | 0;
  }
  const seed = Math.abs(h) % 100;
  return ((seed % 51) + 50) / 100;
}

/* ---------- COMPUTE CATEGORY SCORE FROM ANSWERS ---------- */
function computeCategoryScore(
  answers: Record<number, number>,
  questionIds: number[]
): number {
  const answered = questionIds.filter((id) => answers[id] !== undefined);
  if (answered.length === 0) return 2.5; // neutral default
  const sum = answered.reduce((acc, id) => acc + answers[id], 0);
  return sum / answered.length;
}

/* ---------- CALCULATION ---------- */
function calculateCompatibility(
  name1: string,
  name2: string,
  answers: Record<number, number>
) {
  const nameScore = hashNames(name1, name2);

  // Map question categories to score dimensions
  const communicationScore = computeCategoryScore(answers, [1, 2, 3]);
  const trustScore = computeCategoryScore(answers, [4, 5, 6, 22, 23]);
  const conflictScore = computeCategoryScore(answers, [7, 8, 9]);
  const emotionalScore = computeCategoryScore(answers, [10, 11]);
  const physicalScore = computeCategoryScore(answers, [18, 19]);
  const valuesScore = computeCategoryScore(answers, [12, 13]);
  const financeScore = computeCategoryScore(answers, [14, 15]);
  const familyScore = computeCategoryScore(answers, [16, 17]);
  const growthScore = computeCategoryScore(answers, [20, 21]);

  // Aggregate into 5 key dimensions (matching original interface)
  const romanceScore = (emotionalScore + physicalScore) / 2;
  const futureScore = (valuesScore + financeScore + familyScore + growthScore) / 4;

  const quizTotal = communicationScore + trustScore + conflictScore + futureScore + romanceScore;
  const quizMax = 20;
  const quizScore = quizTotal / quizMax;

  const overall = Math.round((nameScore * 0.3 + quizScore * 0.7) * 100);
  const finalScore = Math.min(100, Math.max(30, overall));

  const emotional = Math.min(99, Math.round(finalScore * 0.4 + communicationScore * 15));
  const trust = Math.min(99, Math.round(finalScore * 0.3 + trustScore * 17));
  const communication = Math.min(99, Math.round(finalScore * 0.3 + communicationScore * 18));
  const romance = Math.min(99, Math.round(finalScore * 0.3 + romanceScore * 18));
  const futureAlign = Math.min(99, Math.round(finalScore * 0.3 + futureScore * 18));

  return {
    percentage: finalScore,
    breakdown: { emotional, trust, communication, romance, futureAlign },
  };
}

const ALL_STRENGTHS = [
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

const ALL_IMPROVEMENTS = [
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

function pickItemsByHash(items: string[], count: number, seed: number) {
  const selected: string[] = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 9301 + 49297) % 1000003;
    const idx = Math.abs(s) % items.length;
    selected.push(items[idx]);
  }
  return selected;
}

const getStrengths = (pct: number, seed: number) => {
  const count = pct >= 85 ? 5 : pct >= 70 ? 4 : 3;
  return pickItemsByHash(ALL_STRENGTHS, count, seed);
};

const getImprovements = (pct: number, seed: number) => {
  const count = pct >= 85 ? 3 : pct >= 70 ? 4 : 5;
  return pickItemsByHash(ALL_IMPROVEMENTS, count, seed);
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
    return "Your relationship demonstrates exceptional emotional understanding and healthy communication patterns. You share similar values and possess a strong foundation for lasting love. This connection is rare—nurture it with gratitude and presence.";
  }
  if (pct >= 80) {
    return "Your relationship shows promising emotional alignment and good communication. With continued effort, you have the potential to build an extraordinary partnership that stands the test of time.";
  }
  if (pct >= 65) {
    return "Your relationship has a solid foundation with areas that can be strengthened. Focus on communication, quality time, and emotional openness to deepen your bond and grow together.";
  }
  return "Every relationship is a journey of growth. Focus on building trust, improving communication, and creating shared experiences. With commitment, your connection can flourish and deepen over time.";
};

/* ---------- FLOATING ELEMENT ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div
    className={`absolute pointer-events-none select-none animate-float ${className}`}
    aria-hidden="true"
  >
    {icon}
  </div>
);

/* ---------- CIRCULAR METER ---------- */
interface CircularMeterProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  'aria-label'?: string;
}
function CircularMeter({ percentage, size = 160, strokeWidth = 14, 'aria-label': ariaLabel }: CircularMeterProps) {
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
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel || `Compatibility score: ${percentage}%`}
    >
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
          aria-hidden="true"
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
          aria-hidden="true"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Heart className="w-4 h-4 sm:w-8 sm:h-8 text-fuchsia-300 fill-fuchsia-300 mb-0.5 sm:mb-1 animate-pulse" aria-hidden="true" />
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
        aria-hidden="true"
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
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label}: ${value}%`}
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
    <div
      className="rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.06] p-5 sm:p-6 text-center hover:border-white/[0.12] hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1"
      role="article"
      aria-label={`${label}: ${value}%`}
    >
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
        style={{ background: `${color}20`, color }}
        aria-hidden="true"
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
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${label}: ${value}%`}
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
  const [answers, setAnswers] = useState<Record<number, number>>({});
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
    seed: number;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formError, setFormError] = useState<string>("");

  const resultRef = useRef<HTMLDivElement>(null);

  // Determine if current step's questions are all answered
  const currentStepQuestions = QUIZ_STEPS[step - 1]?.questions || [];
  const canProceed = useMemo(() => {
    if (step === 1) return yourName.trim().length > 0 && partnerName.trim().length > 0;
    return currentStepQuestions.every((qId) => answers[qId] !== undefined);
  }, [step, yourName, partnerName, answers, currentStepQuestions]);

  const handleNext = useCallback(() => {
    if (step < TOTAL_STEPS && canProceed) setStep(step + 1);
  }, [step, canProceed]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep(step - 1);
  }, [step]);

  const calculateResult = useCallback(() => {
    if (!yourName.trim() || !partnerName.trim()) {
      setFormError("Please enter both names to continue");
      return;
    }
    // Ensure all questions are answered
    const unanswered = QUESTION_BANK.filter((q) => answers[q.id] === undefined);
    if (unanswered.length > 0) {
      setFormError("Please answer all questions before viewing your results");
      return;
    }
    setFormError("");
    const compatibility = calculateCompatibility(yourName, partnerName, answers);
    const seed = Math.abs((yourName.trim() + partnerName.trim()).split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 0));
    setResult({
      percentage: compatibility.percentage,
      name1: yourName.trim(),
      name2: partnerName.trim(),
      matchLevel: getMatchLevel(compatibility.percentage),
      breakdown: compatibility.breakdown,
      strengths: getStrengths(compatibility.percentage, seed),
      improvements: getImprovements(compatibility.percentage, seed),
      advice: getAdvice(compatibility.percentage),
      insight: getInsight(compatibility.percentage),
      seed,
    });
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [yourName, partnerName, answers]);

  const resetQuiz = useCallback(() => {
    setStep(1);
    setYourName("");
    setPartnerName("");
    setAnswers({});
    setResult(null);
    setFormError("");
  }, []);

  const shareResult = useCallback(async () => {
    if (!result) return;
    const text = `💎 LOVEVERSE 💎\n\nRelationship Compatibility\n${result.name1} ❤️ ${result.name2}\n${result.percentage}%\n${result.matchLevel.label}\n\nwww.myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Relationship Compatibility Test",
        text,
        url: "https://www.myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  }, [result]);

  /* ---------- RENDER QUESTIONS FOR A GIVEN STEP ---------- */
  const renderQuestions = (questionIds: number[]) => {
    return questionIds.map((qId) => {
      const q = QUESTION_BANK.find((qb) => qb.id === qId);
      if (!q) return null;
      return (
        <div key={q.id} className="space-y-3 mb-6">
          <p className="text-white/50 text-sm font-medium mb-3">{q.text}</p>
          <div className="space-y-2">
            {q.options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.value }))}
                className={`w-full text-left p-3 sm:p-4 rounded-2xl border transition-all duration-300 ${
                  answers[q.id] === opt.value
                    ? "bg-fuchsia-500/15 border-fuchsia-400/40 shadow-[0_0_20px_rgba(217,70,239,0.1)]"
                    : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                }`}
                aria-pressed={answers[q.id] === opt.value}
              >
                <span className="block text-sm sm:text-base font-bold text-white">{opt.label}</span>
                <span className="block text-xs sm:text-sm text-white/40 mt-0.5">{opt.desc}</span>
              </button>
            ))}
          </div>
        </div>
      );
    });
  };

  const renderStep = () => {
    if (step === 1) {
      return (
        <div className="space-y-6">
          <div>
            <label htmlFor="yourName" className="block mb-3 text-sm font-bold text-white/70 uppercase tracking-wider">
              Your Name
            </label>
            <input
              id="yourName"
              type="text"
              placeholder="Enter your name"
              value={yourName}
              onChange={(e) => setYourName(e.target.value)}
              className="w-full h-14 sm:h-[68px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-5 sm:px-7 text-base sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_25px_rgba(217,70,239,0.12)] transition-all duration-300 font-medium"
              aria-required="true"
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="partnerName" className="block mb-3 text-sm font-bold text-white/70 uppercase tracking-wider">
              Partner Name
            </label>
            <input
              id="partnerName"
              type="text"
              placeholder="Enter partner's name"
              value={partnerName}
              onChange={(e) => setPartnerName(e.target.value)}
              className="w-full h-14 sm:h-[68px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-5 sm:px-7 text-base sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_25px_rgba(217,70,239,0.12)] transition-all duration-300 font-medium"
              aria-required="true"
              autoComplete="off"
            />
          </div>
          {formError && (
            <p className="text-red-400 text-sm font-medium text-center" role="alert" aria-live="polite">
              {formError}
            </p>
          )}
        </div>
      );
    }

    return renderQuestions(currentStepQuestions);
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
            applicationCategory: "LifestyleApplication",
            operatingSystem: "Web",
            description:
              "Take a comprehensive relationship compatibility test with 23 questions across 10 dimensions: communication, trust, conflict resolution, emotional intimacy, shared values, finances, family goals, physical affection, personal growth, and respect.",
            url: "https://www.myloveverse.com/love-tools/relationship-compatibility-test",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            featureList: [
              "23 reflection questions",
              "10 relationship dimensions",
              "Personalized compatibility score",
              "Detailed breakdown analysis",
              "Relationship strength insights",
              "Actionable improvement advice",
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Free Relationship Compatibility Test - LoveVerse",
            description:
              "Take our free relationship compatibility test with 23 questions across 10 dimensions. Discover your communication, trust, emotional intimacy, and shared values alignment.",
            url: "https://www.myloveverse.com/love-tools/relationship-compatibility-test",
            about: {
              "@type": "Thing",
              name: "Relationship Compatibility",
            },
            audience: {
              "@type": "Audience",
              audienceType: "Couples",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "LoveVerse",
            url: "https://www.myloveverse.com",
            description:
              "LoveVerse helps couples explore their relationships through free compatibility tests, love calculators, quizzes, and relationship tools.",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Take the Free Relationship Compatibility Test",
            description:
              "Take our comprehensive relationship compatibility test in just a few minutes. Answer 23 questions across 10 key dimensions to discover your relationship strength.",
            totalTime: "PT5M",
            tool: {
              "@type": "HowToTool",
              name: "Web browser",
            },
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Enter Your Names",
                text: "Enter your name and your partner's name to personalize your results.",
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Answer 23 Questions",
                text: "Rate your relationship across 8 steps covering communication, trust, conflict resolution, emotional intimacy, physical affection, values, finances, family goals, and personal growth.",
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Get Your Score",
                text: "Receive your personalized compatibility score with a detailed breakdown across 5 key dimensions.",
              },
              {
                "@type": "HowToStep",
                position: 4,
                name: "Review Insights",
                text: "Explore your relationship strengths, areas for improvement, and actionable advice tailored to your results.",
              },
            ],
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
              { "@type": "ListItem", position: 3, name: "Relationship Compatibility Test", item: "https://www.myloveverse.com/love-tools/relationship-compatibility-test" },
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
                acceptedAnswer: { "@type": "Answer", text: "Taking the LoveVerse love compatibility test is simple. Enter you and your partner's names, then answer 23 questions across 10 relationship dimensions about your communication, trust, conflict resolution, emotional intimacy, shared values, finances, family goals, physical affection, personal growth, and respect. Your answers generate a personalized compatibility score with detailed breakdowns, relationship insights, and tailored advice." },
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
                acceptedAnswer: { "@type": "Answer", text: "The LoveVerse couple relationship quiz evaluates your relationship across 10 key dimensions with 23 targeted questions. Each question has four response options reflecting different levels of strength. Your combined answers, along with name-based energy analysis, generate a comprehensive compatibility score, relationship type label, and personalized insights." },
              },
              {
                "@type": "Question",
                name: "What are the key dimensions of relationship compatibility?",
                acceptedAnswer: { "@type": "Answer", text: "The key dimensions of relationship compatibility include communication quality, trust levels, conflict resolution patterns, emotional intimacy, shared values, financial alignment, family goals, physical affection, personal growth support, and mutual respect. Each dimension contributes uniquely to the overall health and potential of a relationship." },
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
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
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
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-fuchsia-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-pink-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-6xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-amber-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-300/50" aria-hidden="true" />
                23-Question Relationship Compatibility Test
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[28px] xs:text-[28px] sm:text-[60px] lg:text-[80px] xl:text-[90px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Relationship{" "}
                <span className="block bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Compatibility Test
                </span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-6xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Answer 23 questions across 10 relationship dimensions to discover your compatibility score, communication strengths, trust level, emotional connection, and personalized relationship insights in just 5 minutes.
              </p>
            </div>

            {/* HERO CARD */}
            <div className="max-w-[1400px] xs:max-w-[1400px] sm:max-w-sm mx-auto mb-6 sm:mb-12">
              <GlassCard className="p-4 sm:p-8 text-center" glowColor="from-fuchsia-500/15 via-pink-500/10 to-amber-500/5">
                <div className="relative z-[2] space-y-4">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>
                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    Try the test
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 text-white/60">
                    <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-bold">23 Questions</span>
                    <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-bold">5-Minute Quiz</span>
                    <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-bold">Private</span>
                    <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-bold">Instant Results</span>
                  </div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Compatibility quiz">
          <div className="max-w-6xl mx-auto">
            {/* STEP INDICATOR */}
            {!result && (
              <nav className="flex items-center justify-center gap-2 mb-8" aria-label="Quiz progress">
                {QUIZ_STEPS.map((s, i) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs font-black transition-all duration-500 ${
                        step === s.id
                          ? "bg-gradient-to-br from-fuchsia-500 to-amber-400 text-white shadow-[0_0_20px_rgba(217,70,239,0.3)] scale-110"
                          : step > s.id
                          ? "bg-emerald-500/30 text-emerald-300 border border-emerald-500/30"
                          : "bg-white/[0.04] text-white/30 border border-white/[0.06]"
                      }`}
                      aria-current={step === s.id ? "step" : undefined}
                    >
                      {step > s.id ? "✓" : s.id}
                    </div>
                    {i < QUIZ_STEPS.length - 1 && (
                      <div
                        className={`w-8 sm:w-12 h-px transition-all duration-500 ${
                          step > s.id ? "bg-emerald-500/50" : "bg-white/[0.06]"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </nav>
            )}

            {/* QUIZ CARD */}
            <GlassCard className="p-4 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
              {result ? (
                /* ---------- RESULT ---------- */
                <div ref={resultRef} className="space-y-8">
                  {/* CIRCULAR METER */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      Your Compatibility Score
                    </div>
                    <div className="flex justify-center mb-4">
                      <CircularMeter percentage={result.percentage} aria-label="Compatibility score" />
                    </div>
                    <div className="mb-4">
                      <span className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-amber-500/20 via-pink-500/20 to-fuchsia-500/20 border border-amber-500/30 text-amber-200 text-base sm:text-lg font-black tracking-wider">
                        {result.matchLevel.label}
                      </span>
                      <p className="text-white/40 text-sm mt-2 font-medium">{result.matchLevel.sub}</p>
                    </div>
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-1px] font-black mb-6 break-words">
                      {result.name1}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" />{" "}
                      {result.name2}
                    </h3>
                  </div>

                  {/* BREAKDOWN CARDS */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <TrendingUp className="w-4 h-4" aria-hidden="true" />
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

                  {/* RELATIONSHIP TIMELINE */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/8 via-pink-500/5 to-amber-500/5">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]">
                        <TrendingUp className="w-4 h-4" aria-hidden="true" />
                        Relationship Timeline
                      </div>
                    </div>
                    <div className="space-y-4 max-w-6xl mx-auto">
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
                        <BookHeart className="w-4 h-4" aria-hidden="true" />
                        Relationship Insights
                      </div>
                    </div>
                    <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-6xl mx-auto text-center mb-8">
                      {result.insight}
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 mb-6">
                      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:border-emerald-500/30 transition-all duration-300">
                        <h4 className="text-base font-black mb-4 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                          Relationship Strengths
                        </h4>
                        <ul className="space-y-3" role="list">
                          {result.strengths.map((s, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                              <span className="text-emerald-400 mt-0.5 font-bold" aria-hidden="true">✓</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:border-amber-500/30 transition-all duration-300">
                        <h4 className="text-base font-black mb-4 flex items-center gap-2">
                          <AlertCircle className="w-5 h-5 text-amber-400" aria-hidden="true" />
                          Areas To Improve
                        </h4>
                        <ul className="space-y-3" role="list">
                          {result.improvements.map((s, i) => (
                            <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                              <span className="text-amber-400 mt-0.5 font-bold" aria-hidden="true">•</span>
                              <span>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {/* Personalized Advice */}
                    <div className="rounded-2xl bg-gradient-to-b from-amber-500/10 via-pink-500/5 to-transparent border border-amber-500/20 p-6 sm:p-8">
                      <Crown className="w-8 h-8 text-amber-400 mx-auto mb-3" aria-hidden="true" />
                      <h4 className="text-base sm:text-lg font-black text-center mb-4">Personalized LoveVerse Advice</h4>
                      <ul className="space-y-3 max-w-6xl mx-auto" role="list">
                        {result.advice.map((a, i) => (
                          <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </GlassCard>

                  {/* DISCLAIMER */}
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 sm:p-6 text-center">
                    <p className="text-white/40 text-xs sm:text-sm leading-relaxed">
                      <AlertCircle className="inline-block w-3.5 h-3.5 text-amber-400 mr-1 -mt-0.5" aria-hidden="true" />
                      This compatibility test is designed for <strong className="text-white/60">entertainment and self-reflection</strong>. It is not a scientific or psychological assessment. Use it as a starting point for meaningful conversations with your partner.
                    </p>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={shareResult}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)] hover:shadow-[0_15px_40px_rgba(217,70,239,0.35)]"
                    >
                      <Share2 className="w-4 h-4" aria-hidden="true" />
                      Share Result
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                    >
                      <RefreshCw className="w-4 h-4" aria-hidden="true" />
                      Take Test Again
                    </button>
                  </div>

                  {/* RELATED TESTS */}
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 sm:p-8">
                    <h3 className="text-base font-black text-white mb-4 text-center">Related Tests</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      {[
                        { href: "/love-tools/marriage-compatibility-test", label: "Marriage Compatibility" },
                        { href: "/love-tools/love-language-quiz", label: "Love Language Quiz" },
                        { href: "/attachment-style-test", label: "Attachment Style" },
                        { href: "/love-tools/green-flag-test", label: "Green Flag Test" },
                        { href: "/love-tools/red-flag-test", label: "Red Flag Test" },
                        { href: "/love-games/love-calculator", label: "Love Calculator" },
                      ].map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/80 text-xs font-bold text-center hover:bg-white/[0.08] hover:text-white hover:border-white/[0.15] transition-all duration-300"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* ---------- SHARE CARD ---------- */}
                  <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/15 via-pink-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 mr-1" aria-hidden="true" />
                      LOVEVERSE
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 ml-1" aria-hidden="true" />
                    </p>
                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">
                      Relationship Compatibility
                    </p>
                    <h3 className="text-[24px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
                      {result.name1}{" "}
                      <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" />{" "}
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
                      www.myloveverse.com
                    </p>
                  </GlassCard>
                </div>
              ) : (
                /* ---------- QUIZ ---------- */
                <div>
                  {/* STEP TITLE */}
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-black uppercase tracking-[0.18em] mb-4">
                      Step {step} of {TOTAL_STEPS}
                    </div>
                    <h3 className="text-[20px] sm:text-[28px] font-black">{QUIZ_STEPS[step - 1].label}</h3>
                    {step > 1 && (
                      <p className="text-white/40 text-xs sm:text-sm mt-2 font-medium">
                        {currentStepQuestions.length} question{currentStepQuestions.length !== 1 ? "s" : ""}
                      </p>
                    )}
                  </div>

                  {renderStep()}

                  {formError && (
                    <p className="text-red-400 text-sm font-medium text-center mt-4" role="alert" aria-live="polite">
                      {formError}
                    </p>
                  )}

                  {/* NAVIGATION */}
                  <div className="flex items-center justify-between mt-8 sm:mt-10">
                    <button
                      onClick={handleBack}
                      disabled={step === 1}
                      className="px-6 h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                    >
                      Back
                    </button>
                    {step < TOTAL_STEPS ? (
                      <button
                        onClick={handleNext}
                        disabled={!canProceed}
                        className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white font-black uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.15)] hover:shadow-[0_15px_40px_rgba(217,70,239,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                      >
                        Next
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        onClick={calculateResult}
                        className="inline-flex items-center gap-2 px-8 h-[52px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black uppercase tracking-[0.08em] text-xs hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)] hover:shadow-[0_15px_40px_rgba(217,70,239,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                      >
                        <Zap className="w-4 h-4" aria-hidden="true" />
                        Reveal Compatibility Score
                      </button>
                    )}
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- WHAT IS RELATIONSHIP COMPATIBILITY ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="what-is-compatibility">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 id="what-is-compatibility" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                What Is Relationship Compatibility?
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Relationship compatibility measures harmonic alignment across values, communication styles, emotional needs, and life aspirations—not sameness, but how well unique personalities create fulfilling partnership together. For a quick gauge of your connection, you can also try our <a href="/love-games/love-calculator" className="text-amber-300 underline hover:text-amber-200 transition-colors">Love Calculator</a> or explore your <a href="/love-tools/love-language-quiz" className="text-amber-300 underline hover:text-amber-200 transition-colors">Love Language</a> preferences.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300">
                <Heart className="w-8 h-8 text-fuchsia-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Emotional Connection</h3>
                <p className="text-white/60 text-sm leading-relaxed">Understanding and responding to each other's feelings with empathy and attunement.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300">
                <MessageCircle className="w-8 h-8 text-blue-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Communication Style</h3>
                <p className="text-white/60 text-sm leading-relaxed">Expressing needs clearly while listening actively without defensiveness or blame.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300">
                <ShieldCheck className="w-8 h-8 text-emerald-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Trust Foundation</h3>
                <p className="text-white/60 text-sm leading-relaxed">Building security through consistent honesty, reliability, and emotional safety.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300">
                <Target className="w-8 h-8 text-amber-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Shared Vision</h3>
                <p className="text-white/60 text-sm leading-relaxed">Alignment on family, career, finances, and lifestyle creating unified direction.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300">
                <Flame className="w-8 h-8 text-rose-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Romantic Chemistry</h3>
                <p className="text-white/60 text-sm leading-relaxed">Physical attraction, passion, and intimate connection that sustains long-term bonding.</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-amber-500/5 border border-fuchsia-500/20 p-5 hover:border-fuchsia-500/30 transition-all duration-300">
                <Sparkles className="w-8 h-8 text-fuchsia-300 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Dynamic Growth</h3>
                <p className="text-white/60 text-sm leading-relaxed">Evolving together through life changes while maintaining individual identities.</p>
              </div>
            </div>

            {/* Callout Box */}
            <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 via-pink-500/5 to-fuchsia-500/5 border border-amber-500/20 p-6 sm:p-8 text-center">
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Compatibility exists on a spectrum and deepens with intention. <strong className="text-white">Take our comprehensive relationship compatibility test</strong> to map your unique connection across these dimensions and discover actionable insights for strengthening your bond.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- IMAGE PLACEHOLDER ---------- */}
        <div className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" aria-hidden="true">
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.3)] h-[280px] sm:h-[400px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <Heart className="w-16 h-16 sm:w-24 sm:h-24 text-fuchsia-400/30 mx-auto animate-pulse" />
              <p className="text-white/30 text-xs sm:text-sm font-medium">Communication & Connection</p>
            </div>
          </div>
        </div>

        {/* ---------- WHY COMPATIBILITY MATTERS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="why-compatibility-matters">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 id="why-compatibility-matters" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                Why Compatibility Matters
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                While love brings couples together, compatibility determines whether partnerships thrive under pressure or erode over time. Understanding alignment across key dimensions transforms relationships from fragile to resilient. Our <a href="/love-tools/green-flag-test" className="text-amber-300 underline hover:text-amber-200 transition-colors">Green Flag Test</a> and <a href="/love-tools/red-flag-test" className="text-amber-300 underline hover:text-amber-200 transition-colors">Red Flag Test</a> can help you identify healthy and unhealthy patterns.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="rounded-2xl bg-gradient-to-b from-blue-500/10 to-transparent border border-blue-500/20 p-6 text-center hover:scale-[1.02] transition-all duration-300">
                <MessageCircle className="w-10 h-10 text-blue-400 mx-auto mb-3" aria-hidden="true" />
                <div className="text-2xl sm:text-3xl font-black text-blue-300 mb-1">Communication</div>
                <p className="text-white/60 text-xs sm:text-sm">Foundation for resolving conflicts constructively</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-b from-emerald-500/10 to-transparent border border-emerald-500/20 p-6 text-center hover:scale-[1.02] transition-all duration-300">
                <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
                <div className="text-2xl sm:text-3xl font-black text-emerald-300 mb-1">Trust</div>
                <p className="text-white/60 text-xs sm:text-sm">Creates safety, vulnerability, and security</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/20 p-6 text-center hover:scale-[1.02] transition-all duration-300">
                <TrendingUp className="w-10 h-10 text-amber-400 mx-auto mb-3" aria-hidden="true" />
                <div className="text-2xl sm:text-3xl font-black text-amber-300 mb-1">Growth</div>
                <p className="text-white/60 text-xs sm:text-sm">Mutual support amplifies individual development</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-b from-fuchsia-500/10 to-transparent border border-fuchsia-500/20 p-6 text-center hover:scale-[1.02] transition-all duration-300">
                <Users className="w-10 h-10 text-fuchsia-400 mx-auto mb-3" aria-hidden="true" />
                <div className="text-2xl sm:text-3xl font-black text-fuchsia-300 mb-1">Resilience</div>
                <p className="text-white/60 text-xs sm:text-sm">Shared values strengthen bonds under pressure</p>
              </div>
            </div>

            {/* Checklist */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 sm:p-8">
              <h3 className="text-base font-black text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                High Compatibility Couples Demonstrate:
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3 text-white/70 text-sm space-y-0">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                  <span>Navigate disagreements without contempt or criticism</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                  <span>Make major decisions collaboratively without constant conflict</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                  <span>Support each other's personal evolution enthusiastically</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                  <span>Maintain intimacy through daily attention and gestures</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- IMAGE PLACEHOLDER ---------- */}
        <div className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" aria-hidden="true">
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.3)] h-[280px] sm:h-[400px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <ShieldCheck className="w-16 h-16 sm:w-24 sm:h-24 text-emerald-400/30 mx-auto animate-pulse" />
              <p className="text-white/30 text-xs sm:text-sm font-medium">Trust & Security</p>
            </div>
          </div>
        </div>

        {/* ---------- KEY SIGNS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="key-signs">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 id="key-signs" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                Key Signs of a Healthy Relationship
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Universal markers reveal whether a partnership thrives or needs attention. These indicators reflect emotional safety and mutual respect.
              </p>
            </div>

            {/* Mini Feature Grid */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 flex gap-4 hover:border-emerald-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-black text-white mb-1">Trust & Security</h3>
                  <p className="text-white/60 text-sm leading-relaxed">You feel secure without surveillance. Partners maintain independence while feeling deeply connected and safe being vulnerable.</p>
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 flex gap-4 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <MessageCircle className="w-6 h-6 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-black text-white mb-1">Open Communication</h3>
                  <p className="text-white/60 text-sm leading-relaxed">Needs expressed clearly, active listening practiced, conflicts addressed without blame. Difficult conversations feel safe.</p>
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 flex gap-4 hover:border-fuchsia-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <Users className="w-6 h-6 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-black text-white mb-1">Mutual Respect</h3>
                  <p className="text-white/60 text-sm leading-relaxed">Boundaries honored, opinions valued, individuality celebrated. Differences strengthen rather than criticize.</p>
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 flex gap-4 hover:border-amber-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <Target className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-black text-white mb-1">Shared Vision</h3>
                  <p className="text-white/60 text-sm leading-relaxed">Life goals align—career, family, finances, lifestyle. You move in the same direction as true partners.</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-white/60 text-sm leading-relaxed max-w-3xl mx-auto">
                Emotional safety means being completely yourself without judgment. <strong className="text-white">Take our healthy relationship test</strong> to evaluate these markers in your partnership.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- IMAGE PLACEHOLDER ---------- */}
        <div className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" aria-hidden="true">
          <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.3)] h-[280px] sm:h-[400px] flex items-center justify-center">
            <div className="text-center space-y-4">
              <Heart className="w-16 h-16 sm:w-24 sm:h-24 text-amber-400/30 mx-auto animate-pulse" />
              <p className="text-white/30 text-xs sm:text-sm font-medium">Healthy Relationship Dynamics</p>
            </div>
          </div>
        </div>

        {/* ---------- EMOTIONAL COMPATIBILITY ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="emotional-compat">
          <div className="max-w-6xl mx-auto">
            <h2 id="emotional-compat" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-6 text-center">
              Emotional Compatibility
            </h2>

            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6">
                <p className="text-white/60 text-sm sm:text-base leading-relaxed">
                  Emotional compatibility determines how well partners understand, respect, and respond to each other's feelings. It's the ability to tune into emotions, provide comfort during distress, and celebrate joy together. This dimension defines how safe, understood, and valued both partners feel. For a deeper dive, take our <a href="/love-tools/relationship-readiness-test" className="text-amber-300 underline hover:text-amber-200 transition-colors">Relationship Readiness Test</a>.
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-pink-500/5 border border-fuchsia-500/20 p-6">
                <h3 className="text-base font-black text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-300" aria-hidden="true" />
                  Building Emotional Compatibility
                </h3>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">•</span>
                    <span>Practice active listening without planning your response</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">•</span>
                    <span>Validate feelings even when you disagree</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">•</span>
                    <span>Show up during difficult moments consistently</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">•</span>
                    <span>Respect different emotional expression styles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-fuchsia-400 mt-0.5">•</span>
                    <span>Be vulnerable and encourage reciprocation</span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="text-white/60 text-sm sm:text-base text-center max-w-3xl mx-auto">
              Emotional compatibility grows through intentional effort. Each time you support your partner through challenges, you strengthen your bond. Take our <strong className="text-white">emotional compatibility test</strong> to assess this crucial dimension.
            </p>
          </div>
        </section>

        {/* ---------- HOW WE CREATED THIS TEST (EEAT) ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20 bg-gradient-to-b from-white/[0.01] to-transparent" aria-labelledby="how-we-created">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] font-black uppercase tracking-[0.18em] mb-4">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                EEAT
              </div>
              <h2 id="how-we-created" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                How We Created This Compatibility Test
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                The LoveVerse Relationship Compatibility Test was designed to help couples reflect on the key dimensions that research identifies as important for healthy relationships.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-fuchsia-500/30 transition-all duration-300">
                <BookOpen className="w-8 h-8 text-fuchsia-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Research-Informed Framework</h3>
                <p className="text-white/60 text-sm leading-relaxed">Our questions are based on established relationship psychology research, drawing from Gottman Method, attachment theory, and decades of clinical studies on what makes relationships thrive.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-pink-500/30 transition-all duration-300">
                <BarChart3 className="w-8 h-8 text-pink-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Multi-Dimensional Assessment</h3>
                <p className="text-white/60 text-sm leading-relaxed">The test evaluates <strong>communication</strong>, <strong>trust</strong>, <strong>conflict resolution</strong>, <strong>emotional intimacy</strong>, <strong>shared values</strong>, <strong>financial alignment</strong>, <strong>family goals</strong>, <strong>physical affection</strong>, <strong>personal growth</strong>, and <strong>respect</strong>—giving you a complete picture of your relationship dynamics.</p>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-amber-500/30 transition-all duration-300">
                <Heart className="w-8 h-8 text-amber-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">For Entertainment & Self-Reflection</h3>
                <p className="text-white/60 text-sm leading-relaxed">This test is designed for <strong>entertainment and self-reflection purposes</strong>. It is not a scientific diagnostic tool and should not replace professional relationship counseling or therapy. Use it as a starting point for meaningful conversations with your partner.</p>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/8 via-pink-500/5 to-amber-500/5 border border-fuchsia-500/20 p-6 sm:p-8 text-center">
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-4xl mx-auto">
                <strong className="text-white">Our Commitment:</strong> Every question, insight, and recommendation on LoveVerse is crafted with care and reviewed for quality. We regularly update our content to reflect current relationship research. If you have concerns about your relationship, we encourage you to seek support from a licensed therapist or counselor.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- RESEARCH BEHIND HEALTHY RELATIONSHIPS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="research-section">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] font-black uppercase tracking-[0.18em] mb-4">
                <Search className="w-4 h-4" aria-hidden="true" />
                Research
              </div>
              <h2 id="research-section" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                Research Behind Healthy Relationships
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Decades of relationship science have identified key factors that distinguish thriving partnerships from those that struggle. Here's what the research says.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 p-5 hover:border-blue-500/30 transition-all duration-300">
                <MessageCircle className="w-8 h-8 text-blue-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Communication</h3>
                <p className="text-white/60 text-sm leading-relaxed">Dr. John Gottman's research shows that the way couples communicate during conflict predicts relationship stability with over 90% accuracy. The <strong>5:1 ratio</strong> of positive to negative interactions is a key indicator of healthy communication. Couples who use "soft start-ups" and avoid criticism and contempt build stronger bonds.</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 p-5 hover:border-emerald-500/30 transition-all duration-300">
                <ShieldCheck className="w-8 h-8 text-emerald-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Trust</h3>
                <p className="text-white/60 text-sm leading-relaxed">Trust is built through consistent small actions over time, not grand gestures. Research on attachment theory shows that secure attachment—feeling safe that your partner will be there for you—is fundamental to relationship satisfaction. Trust forms the bedrock of emotional safety, vulnerability, and intimacy.</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-transparent border border-fuchsia-500/20 p-5 hover:border-fuchsia-500/30 transition-all duration-300">
                <Heart className="w-8 h-8 text-fuchsia-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Emotional Intimacy</h3>
                <p className="text-white/60 text-sm leading-relaxed">Dr. Sue Johnson's Emotionally Focused Therapy (EFT) research demonstrates that emotional responsiveness—being attuned and accessible to your partner—is the strongest predictor of relationship satisfaction. Couples who can share vulnerable emotions and respond with empathy create deep, lasting bonds.</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 p-5 hover:border-amber-500/30 transition-all duration-300">
                <Target className="w-8 h-8 text-amber-400 mb-3" aria-hidden="true" />
                <h3 className="text-sm font-black text-white mb-2">Conflict Management</h3>
                <p className="text-white/60 text-sm leading-relaxed">Research shows that 69% of relationship conflicts are unsolvable—they stem from personality differences or values. Happy couples don't resolve all conflicts; they learn to manage them with mutual respect and humor. The key is to repair effectively after disagreements, which strengthens trust over time.</p>
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 sm:p-8">
              <h3 className="text-base font-black text-white mb-4 flex items-center gap-2">
                <BookHeart className="w-5 h-5 text-amber-400" aria-hidden="true" />
                Summary of Key Findings
              </h3>
              <ul className="space-y-3 text-white/70 text-sm">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">1</span>
                  <span><strong className="text-white">Communication quality</strong> is the single best predictor of relationship satisfaction and longevity. How you talk matters more than what you talk about.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">2</span>
                  <span><strong className="text-white">Trust</strong> is built through reliability and emotional attunement—showing up consistently and responding to your partner's bids for connection.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">3</span>
                  <span><strong className="text-white">Emotional intimacy</strong> requires vulnerability and safe emotional expression. Partners who can share fears without judgment build the deepest connections.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">4</span>
                  <span><strong className="text-white">Conflict management</strong>—not conflict avoidance—characterizes healthy relationships. Learning to repair after disagreements is more important than never fighting.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- HOW TO IMPROVE COMPATIBILITY ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="improve-compat">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 id="improve-compat" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                How To Improve Compatibility
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Growth happens through awareness and consistent action. These strategies strengthen bonds across all dimensions without requiring personality changes.
              </p>
            </div>

            {/* Feature Rows */}
            <div className="space-y-4 mb-8">
              <div className="rounded-2xl bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20 p-5 sm:p-6 hover:border-blue-500/30 transition-all duration-300">
                <h3 className="text-base font-black text-blue-300 mb-3 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  Enhance Communication
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2 text-white/60 text-sm">
                  <li>• Daily check-ins without distractions</li>
                  <li>• "I feel" statements instead of blame</li>
                  <li>• Reflect back before responding</li>
                  <li>• Strategic breaks during heated moments</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 p-5 sm:p-6 hover:border-emerald-500/30 transition-all duration-300">
                <h3 className="text-base font-black text-emerald-300 mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  Build Unshakable Trust
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2 text-white/60 text-sm">
                  <li>• Keep promises, regardless of size</li>
                  <li>• Be transparent about feelings and schedule</li>
                  <li>• Show up during difficult moments</li>
                  <li>• Rebuild slowly with consistent honesty</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 p-5 sm:p-6 hover:border-amber-500/30 transition-all duration-300">
                <h3 className="text-base font-black text-amber-300 mb-3 flex items-center gap-2">
                  <Target className="w-5 h-5" aria-hidden="true" />
                  Align Future Goals
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2 text-white/60 text-sm">
                  <li>• Regular conversations about future plans</li>
                  <li>• Discuss career, family, finances openly</li>
                  <li>• Create shared vision boards together</li>
                  <li>• Revisit and update goals periodically</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-pink-500/10 to-transparent border border-pink-500/20 p-5 sm:p-6 hover:border-pink-500/30 transition-all duration-300">
                <h3 className="text-base font-black text-pink-300 mb-3 flex items-center gap-2">
                  <Heart className="w-5 h-5" aria-hidden="true" />
                  Deepen Intimacy
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2 text-white/60 text-sm">
                  <li>• Weekly date nights without phones</li>
                  <li>• Physical affection and touch</li>
                  <li>• Share fears and dreams vulnerably</li>
                  <li>• Express gratitude and appreciation</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto">
                Romance thrives on intention. <strong className="text-white">Take our relationship compatibility test</strong> to identify your unique strengths and growth opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- FACTORS RANKED ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="factors-ranked">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 id="factors-ranked" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                Compatibility{" "}
                <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Ranked
                </span>
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Understanding which dimensions matter most helps couples prioritize their growth efforts effectively.
              </p>
            </div>

            {/* Comparison Table */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { factor: "Communication", importance: "Critical", color: "fuchsia", desc: "Foundation for understanding and conflict resolution" },
                { factor: "Trust", importance: "Critical", color: "emerald", desc: "Creates safety, security, and vulnerability" },
                { factor: "Shared Goals", importance: "High", color: "amber", desc: "Ensures partners move in the same direction" },
                { factor: "Romance", importance: "High", color: "pink", desc: "Maintains passion and emotional bonding" },
                { factor: "Lifestyle Match", importance: "Medium", color: "blue", desc: "Daily habits affect quality of shared life" },
                { factor: "Growth Mindset", importance: "High", color: "purple", desc: "Ability to evolve together through life changes" },
              ].map((row, i) => (
                <div key={i} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:border-white/[0.12] hover:bg-white/[0.05] hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-base font-black text-white">{row.factor}</h4>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black ${
                      row.importance === "Critical" ? "bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30" :
                      row.importance === "High" ? "bg-amber-500/20 text-amber-300 border border-amber-500/30" :
                      "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                    }`}>
                      {row.importance}
                    </span>
                  </div>
                  <p className="text-white/60 text-sm">{row.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- PREMIUM TRUST SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="trust-section">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 mb-4">
                <Crown className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400" aria-hidden="true" />
              </div>
              <h2 id="trust-section" className="text-[22px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3">
                The LoveVerse Standard
              </h2>
              <p className="text-white/60 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
                Premium quality you can trust, crafted with care for your relationship journey.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:border-amber-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <Eye className="w-10 h-10 text-blue-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-black text-white mb-2">Editorial Review</h3>
                <p className="text-white/60 text-sm leading-relaxed">These prompts are created by the LoveVerse Editorial Team for reflection and conversation; they are not a professional assessment.</p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:border-emerald-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <BookOpen className="w-10 h-10 text-emerald-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-black text-white mb-2">Research Inspired</h3>
                <p className="text-white/60 text-sm leading-relaxed">Explore communication, expectations, and everyday habits together. Scores do not measure clinical compatibility or predict relationship outcomes.</p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:border-fuchsia-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <RefreshIcon className="w-10 h-10 text-fuchsia-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-black text-white mb-2">Regular Updates</h3>
                <p className="text-white/60 text-sm leading-relaxed">Content refreshed quarterly with latest research findings and relationship insights.</p>
              </div>

              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 hover:border-amber-500/30 hover:bg-white/[0.05] transition-all duration-300">
                <ShieldCheck className="w-10 h-10 text-amber-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-black text-white mb-2">Privacy First</h3>
                <p className="text-white/60 text-sm leading-relaxed">All calculations happen locally. We never store, save, or share your personal data or results.</p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-fuchsia-500/10 to-pink-500/5 border border-fuchsia-500/20 p-6 hover:border-fuchsia-500/30 transition-all duration-300">
                <Heart className="w-10 h-10 text-rose-400 mb-3" aria-hidden="true" />
                <h3 className="text-base font-black text-white mb-2">Educational Purpose</h3>
                <p className="text-white/60 text-sm leading-relaxed">Designed for entertainment and relationship awareness, not clinical diagnosis or therapy replacement.</p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-pink-500/5 border border-amber-500/20 p-6 hover:border-amber-500/30 transition-all duration-300">
                <Gem className="w-10 h-10 text-amber-300 mb-3" aria-hidden="true" />
                <h3 className="text-base font-black text-white mb-2">Premium Quality</h3>
                <p className="text-white/60 text-sm leading-relaxed">Luxury design meets rigorous standards. Every interaction feels polished, premium, and intentional.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-12 sm:py-20" aria-labelledby="faq">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-14">
              <h2 id="faq" className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                Frequently Asked{" "}
                <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Questions
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { q: "How accurate is the test?", a: "Not scientifically precise, but provides meaningful insights across communication, trust, conflict resolution, future goals, and romantic chemistry based on your answers." },
                { q: "Can compatibility predict success?", a: "It's one important factor. Success also requires commitment, communication skills, mutual respect, shared values, and growth willingness. Tests highlight strengths and growth areas." },
                { q: "What makes couples compatible?", a: "Shared core values, communication styles, life goals, emotional needs, complementary personalities, mutual respect, and constructive conflict resolution abilities." },
                { q: "Can opposites attract?", a: "Yes. Differences in personality can complement, but fundamental gaps in values, goals, or communication styles require conscious effort to navigate long-term." },
                { q: "How important is communication?", a: "Most critical factor. It enables need expression, conflict resolution, emotional sharing, and intimacy. Involves active listening, honesty, empathy, and blame-free discussions." },
                { q: "Can compatibility improve?", a: "Absolutely. It grows as couples communicate better, understand needs, and build shared experiences. Intentional investment deepens compatibility over time significantly." },
                { q: "How many questions are in the test?", a: "The LoveVerse test includes 23 questions across 10 relationship dimensions: communication, trust, conflict resolution, emotional intimacy, shared values, finances, family goals, physical affection, personal growth, and respect." },
                { q: "How do I take the test?", a: "Enter both names, then answer 23 questions across 8 steps about your relationship. Get a personalized score with detailed breakdowns and advice instantly." },
                { q: "What does 100% mean?", a: "Optimal alignment across all dimensions. Indicates exceptionally strong relationship potential for long-term success and fulfillment." },
                { q: "Is compatibility same as love?", a: "No. Love is emotional attachment; compatibility is how well personalities and values align. Strongest relationships have both, but you can have one without the other." },
                { q: "Can low scores succeed?", a: "Yes. Scores reflect current dynamics, not future potential. Many couples build extraordinary relationships through effort, communication, and mutual commitment regardless of initial scores." },
              ].map((faq, i) => (
                <div
                  key={i}
                  className={`rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300 ${openFaq === i ? 'border-fuchsia-500/30' : ''}`}
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === i ? null : i)
                    }
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-white/[0.02] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                  >
                    <span className="text-sm font-bold pr-3 text-white/90">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-amber-400 shrink-0 transition-transform duration-300 ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-answer-${i}`}
                    className={`px-4 sm:px-5 overflow-hidden transition-all duration-300 ${openFaq === i ? 'pb-4 sm:pb-5' : 'max-h-0'}`}
                  >
                    <p className="text-white/60 text-sm leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- BOTTOM CTA ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" aria-labelledby="bottom-cta">
          <div className="max-w-4xl mx-auto text-center">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-fuchsia-500/5" aria-hidden="true" />
              <div className="relative z-[1]">
                <h2 id="bottom-cta" className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Ready to discover your{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    relationship?
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-6xl mx-auto mb-8 font-medium">
                  Start your free test in seconds. 23 questions. 5 minutes. Instant results. No signup.
                </p>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                >
                  <Sparkles className="w-5 h-5" aria-hidden="true" />
                  Start Free Test
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- RELATED TOOLS ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" aria-labelledby="related-tools">
          <div className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-fuchsia-500/5" aria-hidden="true" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
                </div>
                <h2 id="related-tools" className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-6xl mx-auto mb-8 font-medium">
                  Discover more romantic tools to explore your relationships, check compatibility, and celebrate your unique love story.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/love-games/love-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                  >
                    <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
                    Love Calculator
                  </a>
                  <a
                    href="/love-tools/soulmate-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                  >
                    <Star className="w-4 h-4" aria-hidden="true" />
                    Soulmate Calculator
                  </a>
                  <a
                    href="/love-tools/zodiac-compatibility-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                  >
                    <Gem className="w-4 h-4" aria-hidden="true" />
                    Zodiac Compatibility
                  </a>
                  <a
                    href="/love-tools/love-language-quiz"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    Love Language Quiz
                  </a>
                  <a
                    href="/proposal-ideas"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                  >
                    <Diamond className="w-4 h-4" aria-hidden="true" />
                    Marriage Compatibility
                  </a>
                  <a
                    href="/quotes/soulmate-quotes"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                  >
                    <BookHeart className="w-4 h-4" aria-hidden="true" />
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