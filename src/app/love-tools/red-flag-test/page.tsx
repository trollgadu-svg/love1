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
  ShieldAlert,
  Ban,
  Flag,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- CATEGORIES ---------- */
const CATEGORIES = [
  { id: "communication", label: "Communication", color: "#60a5fa", icon: "💬" },
  { id: "trust", label: "Trust", color: "#34d399", icon: "🔒" },
  { id: "respect", label: "Respect", color: "#d946ef", icon: "✨" },
  { id: "emotionalHealth", label: "Emotional Health", color: "#f472b6", icon: "💖" },
  { id: "control", label: "Control", color: "#f87171", icon: "⚠️" },
  { id: "independence", label: "Independence", color: "#fbbf24", icon: "🌟" },
  { id: "conflictResolution", label: "Conflict Resolution", color: "#a78bfa", icon: "🤝" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isRedFlag: boolean; // true = higher score = more concern
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  // Category 1: Communication (Q1-Q4)
  {
    id: 1,
    category: "communication",
    text: "Can you openly discuss concerns without fear?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 2,
    category: "communication",
    text: "Does your partner listen when you express feelings?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 3,
    category: "communication",
    text: "Do you feel heard and understood in conversations?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 4,
    category: "communication",
    text: "Does your partner dismiss or invalidate your feelings?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  // Category 2: Trust (Q5-Q8)
  {
    id: 5,
    category: "trust",
    text: "Do you trust your partner completely?",
    isRedFlag: false,
    options: [
      { text: "Completely", score: 5 },
      { text: "Mostly", score: 4 },
      { text: "Somewhat", score: 3 },
      { text: "Barely", score: 2 },
      { text: "Not at all", score: 1 },
    ],
  },
  {
    id: 6,
    category: "trust",
    text: "Do you feel the need to constantly check on them?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 7,
    category: "trust",
    text: "Has your partner been honest about their past?",
    isRedFlag: false,
    options: [
      { text: "Completely honest", score: 5 },
      { text: "Mostly honest", score: 4 },
      { text: "Somewhat honest", score: 3 },
      { text: "Not very honest", score: 2 },
      { text: "Deceitful", score: 1 },
    ],
  },
  {
    id: 8,
    category: "trust",
    text: "Do you suspect your partner hides things from you?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  // Category 3: Respect (Q9-Q12)
  {
    id: 9,
    category: "respect",
    text: "Does your partner respect your boundaries?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 10,
    category: "respect",
    text: "Does your partner belittle or mock you?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 11,
    category: "respect",
    text: "Do you feel valued and appreciated by your partner?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 12,
    category: "respect",
    text: "Does your partner respect your opinions and decisions?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 4: Emotional Health (Q13-Q16)
  {
    id: 13,
    category: "emotionalHealth",
    text: "Do you feel emotionally safe in your relationship?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 14,
    category: "emotionalHealth",
    text: "Are your feelings dismissed or minimized?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 15,
    category: "emotionalHealth",
    text: "Do you feel anxious or drained after interacting with your partner?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 16,
    category: "emotionalHealth",
    text: "Does your partner support your emotional well-being?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 5: Control (Q17-Q20)
  {
    id: 17,
    category: "control",
    text: "Does your partner try to control who you talk to?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 18,
    category: "control",
    text: "Does your partner monitor your phone or social media?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 19,
    category: "control",
    text: "Do you feel free to make your own decisions?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 20,
    category: "control",
    text: "Does your partner guilt-trip you for spending time with others?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  // Category 6: Independence (Q21-Q23)
  {
    id: 21,
    category: "independence",
    text: "Can you maintain friendships outside the relationship?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 22,
    category: "independence",
    text: "Do you feel guilty spending time away from your partner?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 23,
    category: "independence",
    text: "Does your partner encourage your personal growth and hobbies?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 7: Conflict Resolution (Q24-Q25)
  {
    id: 24,
    category: "conflictResolution",
    text: "How are disagreements typically handled?",
    isRedFlag: false,
    options: [
      { text: "Calm discussion", score: 5 },
      { text: "Need time to cool off", score: 4 },
      { text: "Frequent arguments", score: 3 },
      { text: "Silent treatment", score: 2 },
      { text: "Aggressive behavior", score: 1 },
    ],
  },
  {
    id: 25,
    category: "conflictResolution",
    text: "Can you resolve conflicts without feeling hurt or resentful?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
];

/* ---------- SCORING ---------- */
interface CategoryScores {
  communication: number;
  trust: number;
  respect: number;
  emotionalHealth: number;
  control: number;
  independence: number;
  conflictResolution: number;
}

interface Results {
  totalScore: number;
  percentage: number;
  categoryScores: CategoryScores;
  categoryPercentages: CategoryScores;
  riskLevel: "healthy" | "mostlyHealthy" | "moderate" | "highConcern" | "seriousConcern";
  greenFlags: string[];
  redFlags: string[];
  advice: string[];
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = {
    communication: 0,
    trust: 0,
    respect: 0,
    emotionalHealth: 0,
    control: 0,
    independence: 0,
    conflictResolution: 0,
  };
  const categoryMax: CategoryScores = {
    communication: 0,
    trust: 0,
    respect: 0,
    emotionalHealth: 0,
    control: 0,
    independence: 0,
    conflictResolution: 0,
  };

  QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    if (answer !== undefined) {
      categoryScores[q.category] += answer;
      categoryMax[q.category] += 5; // max score per question
    }
  });

  const categoryPercentages = {} as CategoryScores;
  let totalScore = 0;
  let totalMax = 0;
  for (const cat of Object.keys(categoryScores) as CategoryId[]) {
    const max = categoryMax[cat];
    categoryPercentages[cat] = max > 0 ? Math.round((categoryScores[cat] / max) * 100) : 0;
    totalScore += categoryScores[cat];
    totalMax += max;
  }

  const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  let riskLevel: Results["riskLevel"] = "healthy";
  if (percentage >= 90) riskLevel = "healthy";
  else if (percentage >= 75) riskLevel = "mostlyHealthy";
  else if (percentage >= 60) riskLevel = "moderate";
  else if (percentage >= 40) riskLevel = "highConcern";
  else riskLevel = "seriousConcern";

  // Green flags (categories with high scores)
  const greenFlags: string[] = [];
  if (categoryPercentages.communication >= 80) greenFlags.push("Healthy communication");
  if (categoryPercentages.trust >= 80) greenFlags.push("Strong trust");
  if (categoryPercentages.respect >= 80) greenFlags.push("Mutual respect");
  if (categoryPercentages.emotionalHealth >= 80) greenFlags.push("Emotional support");
  if (categoryPercentages.control >= 80) greenFlags.push("Healthy boundaries");
  if (categoryPercentages.independence >= 80) greenFlags.push("Personal independence");
  if (categoryPercentages.conflictResolution >= 80) greenFlags.push("Healthy conflict resolution");

  if (greenFlags.length === 0) {
    // Check for moderately good categories
    if (categoryPercentages.communication >= 60) greenFlags.push("Willingness to communicate");
    if (categoryPercentages.trust >= 60) greenFlags.push("Some trust present");
    if (categoryPercentages.respect >= 60) greenFlags.push("Basic respect");
  }

  // Red flags (categories with low scores)
  const redFlags: string[] = [];
  if (categoryPercentages.communication < 60) redFlags.push("⚠ Poor communication patterns");
  if (categoryPercentages.trust < 60) redFlags.push("⚠ Trust issues");
  if (categoryPercentages.respect < 60) redFlags.push("⚠ Lack of mutual respect");
  if (categoryPercentages.emotionalHealth < 60) redFlags.push("⚠ Emotional safety concerns");
  if (categoryPercentages.control < 60) redFlags.push("⚠ Controlling behaviors");
  if (categoryPercentages.independence < 60) redFlags.push("⚠ Lack of independence");
  if (categoryPercentages.conflictResolution < 60) redFlags.push("⚠ Unhealthy conflict patterns");

  // Personalized advice
  const advice: string[] = [];
  if (categoryPercentages.communication < 75) advice.push("Practice weekly check-ins to improve communication.");
  if (categoryPercentages.trust < 75) advice.push("Address trust concerns early and openly.");
  if (categoryPercentages.respect < 75) advice.push("Establish and respect each other's boundaries.");
  if (categoryPercentages.emotionalHealth < 75) advice.push("Prioritize emotional safety and support.");
  if (categoryPercentages.control < 75) advice.push("Ensure both partners have space and autonomy.");
  if (categoryPercentages.independence < 75) advice.push("Encourage each other's personal growth and friendships.");
  if (categoryPercentages.conflictResolution < 75) advice.push("Develop healthier ways to resolve disagreements.");
  if (advice.length === 0) advice.push("Continue nurturing your healthy relationship dynamics.");
  if (redFlags.length > 2) advice.push("Consider seeking professional relationship counseling.");
  if (riskLevel === "seriousConcern" || riskLevel === "highConcern") {
    advice.push("Your safety and well-being come first. Reach out to trusted friends, family, or professionals.");
  }

  return {
    totalScore,
    percentage,
    categoryScores,
    categoryPercentages,
    riskLevel,
    greenFlags,
    redFlags,
    advice,
  };
}

const RISK_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  healthy: { label: "Strong Healthy Relationship", description: "Your relationship shows positive patterns across all areas. Keep nurturing your connection.", subtitle: "Low Risk" },
  mostlyHealthy: { label: "Minor Areas For Growth", description: "Your relationship is generally healthy with some areas that could benefit from attention.", subtitle: "Low Risk" },
  moderate: { label: "Important Relationship Challenges", description: "There are notable concerns that need attention. Consider addressing these patterns together.", subtitle: "Moderate Risk" },
  highConcern: { label: "Multiple Red Flags Present", description: "Several warning signs indicate unhealthy patterns. Professional support may be beneficial.", subtitle: "High Risk" },
  seriousConcern: { label: "Potentially Unhealthy Relationship", description: "Significant red flags are present. Your safety and well-being should be the top priority.", subtitle: "Serious Risk" },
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
  color?: string;
  size?: number;
  strokeWidth?: number;
  label?: string;
}
function CircularMeter({ percentage, color = "#f87171", size = 200, strokeWidth = 12, label }: CircularMeterProps) {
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

  const meterColor = percentage >= 75 ? "#34d399" : percentage >= 60 ? "#fbbf24" : percentage >= 40 ? "#f97316" : "#f87171";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`rfMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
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
          stroke={`url(#rfMeterGrad-${color.replace("#", "")})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-pink-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          {displayPct}%
        </span>
        {label && (
          <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider mt-1">{label}</span>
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
function AnimatedBar({ label, value, color, icon }: { label: string; value: number; color: string; icon: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [value]);

  const barColor = value >= 75 ? "#34d399" : value >= 60 ? "#fbbf24" : value >= 40 ? "#f97316" : "#f87171";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <span className="text-white/60 text-sm font-medium">{label}</span>
        </div>
        <span className="text-white font-black text-sm">{value}%</span>
      </div>
      <div className="w-full h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-[1500ms] ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${barColor}, ${value >= 60 ? "#34d399" : "#fbbf24"})`,
            boxShadow: `0 0 20px ${barColor}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function RedFlagTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);

  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = (score: number) => {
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
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      const newAnswers = { ...answers };
      delete newAnswers[currentQuestion + 1];
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
    setShowIntro(true);
  };

  const shareResult = async () => {
    if (!results) return;
    const riskInfo = RISK_LABELS[results.riskLevel];
    const text = `💎 LOVEVERSE 💎\n\nRelationship Red Flag Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\nRisk: ${riskInfo.subtitle}\n\nCheck your relationship health at myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Red Flag Test",
        text,
        url: "https://myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const getQuestionsAnswered = () => Object.keys(answers).length;

  // Category info for current question
  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  // FAQ Data for inline display and structured data
  const FAQ_DATA = [
    { q: "What are red flags in a relationship?", a: "Red flags in a relationship are warning signs that indicate unhealthy patterns, potential toxicity, or abuse. These can include controlling behavior, lack of respect, dishonesty, emotional manipulation, poor communication, jealousy, gaslighting, and disregard for boundaries. Recognizing red flags early can help you make informed decisions about your relationship's health and future." },
    { q: "How accurate is a red flag test?", a: "The LoveVerse Red Flag Test uses 25 carefully designed questions across 7 essential relationship categories—Communication, Trust, Respect, Emotional Health, Control, Independence, and Conflict Resolution. While no online test can replace professional assessment, this quiz provides a meaningful indicator of relationship health patterns. Always trust your instincts alongside test results." },
    { q: "What is gaslighting?", a: "Gaslighting is a form of emotional manipulation where someone makes you question your own reality, memory, or perceptions. A gaslighter might deny things they said or did, trivialize your feelings, or insist events happened differently than you remember. This tactic erodes your confidence and makes you dependent on the abuser's version of reality. It is a serious red flag in any relationship." },
    { q: "Can red flags be fixed?", a: "Some red flags can be addressed if both partners are willing to acknowledge the issues, seek help, and make genuine changes. Communication problems, minor trust issues, and certain behavioral patterns can improve with effort and sometimes professional counseling. However, serious red flags like abuse, manipulation, or repeated dishonesty often indicate deeper problems that may not change." },
    { q: "What are healthy relationship signs?", a: "Healthy relationship signs include open communication, mutual respect, trust, emotional support, healthy boundaries, independence, effective conflict resolution, shared values, quality time together, appreciation, physical affection, and feeling safe to express your true self. Both partners should feel valued, heard, and supported in a healthy relationship." },
    { q: "What is emotional manipulation?", a: "Emotional manipulation is a pattern of behavior where one person uses tactics to control, influence, or exploit another's emotions for personal gain. Common tactics include guilt-tripping, playing the victim, love bombing, silent treatment, gaslighting, emotional blackmail, and using fear or obligation. Emotional manipulation is a significant red flag that can erode self-esteem and mental health." },
    { q: "What is a toxic relationship?", a: "A toxic relationship is characterized by persistent unhealthy patterns that cause emotional distress, reduce self-esteem, and create an imbalance of power. Signs include constant criticism, control, manipulation, lack of support, dishonesty, disrespect, jealousy, and feeling drained or anxious. Toxic relationships differ from occasional conflicts in that the negative patterns are consistent and damaging." },
    { q: "Can trust be rebuilt?", a: "Trust can be rebuilt in some cases if both partners are committed to the process. Rebuilding trust requires the person who broke it to take full responsibility, demonstrate consistent honesty, be transparent, show genuine remorse, and give the other person time to heal. The betrayed partner needs to be willing to gradually extend trust again. Professional counseling often helps this process." },
    { q: "How do I set boundaries?", a: "Setting boundaries involves clearly communicating your needs, limits, and expectations in a relationship. Start by identifying what makes you uncomfortable, then express your boundaries directly and calmly using 'I' statements. Be consistent in enforcing boundaries and prepare for pushback if your partner isn't used to them. Healthy partners respect boundaries; those who don't may be showing red flags." },
    { q: "When should I leave a relationship?", a: "You should consider leaving a relationship if there is physical or emotional abuse, consistent disrespect, broken trust that cannot be repaired, controlling behavior, constant unhappiness, or if your core values and life goals are incompatible. If you feel unsafe, drained, or have lost your sense of self, these are strong indicators that leaving may be the healthiest choice." },
    { q: "What are green flags in a relationship?", a: "Green flags are positive indicators of a healthy relationship. They include active listening, respect for boundaries, emotional support, effective communication, trust, independence, shared values, willingness to compromise, accountability, appreciation, consistency, and making you feel safe and valued. Green flags are the building blocks of a strong, lasting partnership." },
    { q: "How can I improve communication in my relationship?", a: "Improving communication involves practicing active listening, using 'I' statements instead of blame, setting aside dedicated time for conversations, avoiding interrupting, validating each other's feelings, being open to feedback, and addressing issues early before they escalate. Regular check-ins and couples counseling can also strengthen communication patterns." },
    { q: "What is the silent treatment?", a: "The silent treatment is a form of emotional punishment where one partner intentionally ignores or refuses to communicate with the other. While sometimes people need space to cool off, using silence as a weapon to control or punish is unhealthy. Healthy relationships involve taking breaks when needed but committing to resolve issues through communication, not withdrawal." },
    { q: "What is love bombing?", a: "Love bombing is an intense, overwhelming display of affection, attention, and gifts early in a relationship, often used to manipulate and create dependency. While genuine affection is healthy, love bombing is typically excessive and feels too good to be true. It is often followed by devaluation and control. It's a common tactic in narcissistic abuse cycles." },
    { q: "How do I know if I'm being controlled?", a: "Signs of control include your partner dictating who you can see, what you can wear, how you spend money, or requiring constant check-ins. They may monitor your phone, social media, or location. Controlling partners often disguise their behavior as 'concern' or 'love.' If you feel like you're walking on eggshells or losing your autonomy, these are clear control red flags." },
    { q: "What is emotional abuse?", a: "Emotional abuse is a pattern of behavior that attacks a person's emotional well-being and self-worth. It includes verbal attacks, humiliation, intimidation, gaslighting, isolation from loved ones, extreme jealousy, possessiveness, constant criticism, and financial control. Emotional abuse can be as damaging as physical abuse and often escalates over time." },
    { q: "Can a toxic relationship become healthy?", a: "A toxic relationship can become healthy only if both partners recognize the problems, take genuine responsibility, commit to change, and often seek professional help. The toxic patterns must be fully acknowledged and actively addressed. However, if abuse is present, leaving is usually the safest option. Change requires consistent effort over time, not just promises." },
    { q: "How important is trust in a relationship?", a: "Trust is the foundation of every healthy relationship. Without trust, there is no true intimacy, security, or peace. Trust allows partners to be vulnerable, rely on each other, and feel safe. When trust is broken, it affects every aspect of the relationship—communication, emotional connection, and even physical intimacy. Rebuilding trust is possible but requires significant effort from both partners." },
    { q: "What are common relationship warning signs?", a: "Common relationship warning signs include constant criticism, defensiveness, stonewalling, contempt, lack of appreciation, frequent lying, broken promises, disrespect, jealousy, controlling behavior, dismissive attitudes, lack of support, poor conflict resolution, feeling drained, and losing your sense of self. If multiple warning signs are present, it's important to assess the health of your relationship." },
    { q: "How do red flags differ from annoyances?", a: "Red flags are fundamental issues that indicate unhealthy relationship patterns, such as disrespect, dishonesty, or control. Annoyances are minor irritations that don't threaten the relationship's health, like leaving dishes in the sink. Red flags are about core values and respect; annoyances are about habits and preferences. Red flags should be addressed seriously, while annoyances can often be accepted or negotiated." },
    { q: "What should I do if I see red flags?", a: "If you notice red flags, first trust your instincts. Don't dismiss concerns or make excuses. Have an honest conversation with your partner about your observations. Pay attention to how they respond—defensiveness or dismissal is itself a red flag. Seek advice from trusted friends, family, or a therapist. Set clear boundaries and be prepared to leave if the pattern continues or escalates." },
    { q: "Is jealousy a red flag?", a: "Mild jealousy can be normal, but excessive jealousy is a significant red flag. Healthy jealousy is occasional and discussed openly. Unhealthy jealousy involves possessiveness, accusations, monitoring behavior, isolating you from others, and anger when you interact with other people. Extreme jealousy often masks insecurity and control issues and can escalate into emotional or physical abuse." },
    { q: "How does lack of respect show in a relationship?", a: "Lack of respect shows through belittling, mocking, name-calling, dismissing your opinions, ignoring your boundaries, making important decisions without you, putting you down in public or private, disregarding your feelings, and treating you as inferior. Respect is non-negotiable in a healthy relationship. Without it, love and trust cannot truly exist." },
    { q: "Can I take this test for my partner?", a: "While you can take the test thinking about your partner's behaviors, the most accurate results come from answering honestly about your own experiences and feelings. If you're concerned about your partner's behavior, consider asking them to take the test themselves. Alternatively, take it for yourself to gain clarity about how their behaviors affect you." },
    { q: "How often should I take a relationship health check?", a: "It's beneficial to assess your relationship health periodically—perhaps every 3-6 months, after major life changes, or whenever you notice concerning patterns. Regular check-ins help catch issues early before they become serious problems. Many couples benefit from using relationship health tests as conversation starters for deeper discussions about their connection." },
  ];

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Red Flag Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take the LoveVerse Red Flag Test to identify relationship warning signs, unhealthy patterns, communication issues, trust problems, and emotional compatibility challenges.",
            url: "https://myloveverse.com/love-tools/red-flag-test",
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
              { "@type": "ListItem", position: 3, name: "Red Flag Test", item: "https://myloveverse.com/love-tools/red-flag-test" },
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
            name: "How to Take the Red Flag Test",
            description: "Follow these steps to assess your relationship health and identify potential red flags.",
            step: [
              { "@type": "HowToStep", position: 1, name: "Answer 25 Questions", text: "Answer 25 questions across 7 categories about your relationship patterns." },
              { "@type": "HowToStep", position: 2, name: "Get Your Score", text: "Receive your relationship health score with category breakdowns." },
              { "@type": "HowToStep", position: 3, name: "Review Results", text: "Review your green flags, red flags, and personalized advice." },
              { "@type": "HowToStep", position: 4, name: "Take Action", text: "Use the insights to strengthen your relationship or address concerns." },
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
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#0a1628_0%,#111827_35%,#020617_100%)]">
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-4 h-4 text-amber-300/20 fill-amber-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Crown className="w-4 h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<AlertTriangle className="w-4 h-4 text-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-5 h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-rose-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Diamond className="w-3 h-3 fill-rose-300/50" />
                Relationship Health Assessment
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[42px] sm:text-[80px] lg:text-[100px] xl:text-[130px] font-black tracking-[-0.08em] leading-[0.9]">
                Relationship
                <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Red Flag Test
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Identify unhealthy relationship patterns,
                communication issues, trust concerns,
                and discover ways to build a stronger connection.
              </p>
            </div>

            {/* PREMIUM HERO CARD - GLASSMORPHISM */}
            <div className="max-w-sm mx-auto mb-8 sm:mb-12">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                </div>
                {/* Pink Glow */}
                <div className="absolute top-[-40%] left-[-20%] w-[200px] h-[200px] bg-rose-500/20 blur-[80px] rounded-full pointer-events-none" />
                {/* Gold Glow */}
                <div className="absolute bottom-[-30%] right-[-20%] w-[180px] h-[180px] bg-amber-500/15 blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase mb-6">
                    ━━━━━━━━━━━━━━━━━━━
                  </p>

                  <div className="text-amber-300/60 text-[10px] font-black tracking-[0.3em] uppercase mb-3">
                    Relationship Health
                  </div>

                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    82%
                  </p>

                  <p className="text-lg leading-none font-black text-emerald-400 mt-3 mb-2">
                    Mostly Healthy
                  </p>

                  <p className="text-white/40 text-sm font-medium mb-6">
                    Low Risk
                  </p>

                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase">
                    ━━━━━━━━━━━━━━━━━━━
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-3xl mx-auto">
            <GlassCard className="p-6 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                /* ---------- RESULTS ---------- */
                <div ref={resultRef} className="space-y-10">
                  {/* MAIN SCORE */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Heart className="w-4 h-4" />
                      Your Relationship Health Score
                    </div>
                    <div className="mb-4">
                      <CircularMeter
                        percentage={results.percentage}
                        color="#f87171"
                        size={200}
                      />
                    </div>
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-4">
                      <h3 className="text-[24px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                        {riskInfo?.label}
                      </h3>
                    </div>
                    <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm mb-4"
                      style={{
                        backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                        border: `1px solid ${results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`,
                        color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171",
                      }}
                    >
                      {results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <AlertTriangle className="w-4 h-4" />
                      )}
                      {riskInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto font-medium mt-2">
                      {riskInfo?.description}
                    </p>
                  </div>

                  {/* CATEGORY BREAKDOWN */}
                  <div>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]">
                        <Target className="w-4 h-4" />
                        Category Breakdown
                      </div>
                    </div>
                    <div className="space-y-4">
                      {CATEGORIES.map((cat) => (
                        <AnimatedBar
                          key={cat.id}
                          label={cat.label}
                          value={results.categoryPercentages[cat.id]}
                          color={cat.color}
                          icon={cat.icon}
                        />
                      ))}
                    </div>
                  </div>

                  {/* GREEN FLAGS */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em]">
                        <CheckCircle className="w-4 h-4" />
                        Identified Green Flags
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {results.greenFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                          <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          </span>
                          <span className="text-white/70 text-sm font-medium">{flag}</span>
                        </div>
                      ))}
                      {results.greenFlags.length === 0 && (
                        <p className="text-white/40 text-sm col-span-2 text-center py-4">
                          No significant green flags identified. Consider focusing on building positive patterns.
                        </p>
                      )}
                    </div>
                  </GlassCard>

                  {/* RED FLAGS */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]">
                        <AlertTriangle className="w-4 h-4" />
                        Identified Red Flags
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {results.redFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/5 border border-rose-500/10">
                          <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                          </span>
                          <span className="text-white/70 text-sm font-medium">{flag}</span>
                        </div>
                      ))}
                      {results.redFlags.length === 0 && (
                        <p className="text-white/40 text-sm col-span-2 text-center py-4">
                          No significant red flags detected. Your relationship shows positive patterns.
                        </p>
                      )}
                    </div>
                  </GlassCard>

                  {/* PERSONALIZED ADVICE */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]">
                        <BookHeart className="w-4 h-4" />
                        Personalized Advice
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {results.advice.map((tip, i) => (
                        <div key={i} className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-xs text-white font-black shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-white/60 text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={shareResult}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                    >
                      {copied ? (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4" />
                          Share Result
                        </>
                      )}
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
                  <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/15 via-rose-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 ml-1" />
                    </p>
                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">
                      Relationship Health Check
                    </p>
                    <p className="text-[48px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mb-4">
                      {results.percentage}%
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border font-bold text-sm mb-4"
                      style={{
                        backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                        borderColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)",
                        color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171",
                      }}
                    >
                      {riskInfo?.subtitle || ""}
                    </div>
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      myloveverse.com
                    </p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ---------- INTRO ---------- */
                <div className="text-center space-y-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                    <AlertTriangle className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[24px] sm:text-[32px] font-black mb-4">
                      Relationship{" "}
                      <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                        Red Flag Test
                      </span>
                    </h2>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
                      Answer 25 questions across 7 categories to assess your
                      relationship health. Identify warning signs, green flags,
                      and get personalized advice for building a stronger connection.
                    </p>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-3 max-w-lg mx-auto">
                    {CATEGORIES.map((cat) => (
                      <div
                        key={cat.id}
                        className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 text-center hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <span className="text-2xl block mb-1">{cat.icon}</span>
                        <span className="text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">
                          {cat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-xs font-medium">
                    25 questions · 7 categories · 5-7 minutes
                  </div>
                  <button
                    onClick={() => setShowIntro(false)}
                    className="inline-flex items-center justify-center gap-3 px-10 h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.08em] uppercase text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"
                  >
                    <Zap className="w-5 h-5" />
                    Start The Test
                  </button>
                </div>
              ) : (
                /* ---------- QUESTIONS ---------- */
                <div>
                  {/* PROGRESS */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/40 text-xs font-bold uppercase tracking-wider">
                        Question {currentQuestion + 1} of {QUESTIONS.length}
                      </span>
                      <span className="text-white/40 text-xs font-bold">
                        {getQuestionsAnswered()}/{QUESTIONS.length}
                      </span>
                    </div>
                    {/* Category indicator */}
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">{currentCategory?.icon}</span>
                      <span className="text-white/30 text-xs font-bold uppercase tracking-wider">
                        {currentCategory?.label}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* QUESTION */}
                  <div className="mb-6">
                    <h3 className="text-[18px] sm:text-[22px] font-black leading-tight text-center">
                      {QUESTIONS[currentQuestion].text}
                    </h3>
                    {QUESTIONS[currentQuestion].isRedFlag && (
                      <div className="flex items-center justify-center gap-1.5 mt-3">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400/60" />
                        <span className="text-rose-400/60 text-xs font-bold uppercase tracking-wider">
                          Warning sign indicator
                        </span>
                      </div>
                    )}
                  </div>

                  {/* OPTIONS */}
                  <div className="space-y-3">
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(opt.score)}
                        className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-rose-400/30 group-hover:bg-rose-500/10 transition-all duration-300">
                            <span className="text-sm font-bold text-white/40 group-hover:text-rose-300 transition-colors duration-300">
                              {idx + 1}
                            </span>
                          </div>
                          <div>
                            <span className="block text-base sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">
                              {opt.text}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* NAVIGATION */}
                  <div className="flex items-center justify-between mt-8 sm:mt-10">
                    <button
                      onClick={handleBack}
                      disabled={currentQuestion === 0}
                      className="px-6 h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300"
                    >
                      Back
                    </button>
                    <span className="text-white/20 text-xs font-medium">
                      {currentQuestion + 1} / {QUESTIONS.length}
                    </span>
                    <div className="w-[88px]" /> {/* Spacer for alignment */}
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Are Relationship Red Flags ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Are Relationship Red Flags?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Relationship red flags are warning signs that indicate unhealthy patterns, potential toxicity, or abuse in a romantic partnership. These are behaviors, attitudes, or dynamics that signal something is wrong and should not be ignored. While every relationship has challenges, red flags are different from ordinary disagreements or annoyances—they represent fundamental issues that threaten the health, safety, and longevity of the relationship. Recognizing these warning signs early is crucial for making informed decisions about your relationship's future.
                </p>
                <p>
                  Red flags can manifest in many forms: controlling behavior, lack of respect, dishonesty, emotional manipulation, poor communication, extreme jealousy, gaslighting, and disregard for boundaries. They can be subtle at first—a partner who "cares so much" they want to know where you are at all times, or who "loves you so much" they don't want you to spend time with friends. Over time, these patterns often escalate. What starts as seemingly caring behavior can develop into full-blown control and emotional abuse.
                </p>
                <p>
                  The Red Flag Test from LoveVerse helps you identify these warning signs across 7 essential categories: Communication, Trust, Respect, Emotional Health, Control, Independence, and Conflict Resolution. By evaluating your relationship through these lenses, you can gain clarity about its overall health and identify specific areas that may need attention. The test is designed to be a starting point for reflection and conversation, not a definitive diagnosis—but the insights it provides can be invaluable for understanding your relationship dynamics.
                </p>
                <p>
                  Understanding red flags is not about finding perfection in a partner—no relationship is perfect, and all couples face challenges. Instead, it's about distinguishing between normal relationship struggles and patterns that are genuinely harmful. Healthy relationships are built on mutual respect, trust, and communication. When these foundations are compromised, it's essential to recognize the signs and take appropriate action, whether that means addressing the issues together, seeking professional help, or making the difficult decision to leave.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Common Red Flags In Relationships ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Common Red Flags In Relationships
              </h2>

              {[
                { title: "Control", desc: "Controlling behavior is one of the most serious red flags in any relationship. This can include dictating who you spend time with, what you wear, how you spend money, or requiring constant check-ins. Controlling partners may monitor your phone, social media accounts, or location. They often disguise controlling behavior as 'concern' or 'caring,' making it difficult to recognize. Over time, control erodes your autonomy, confidence, and sense of self. If you feel like you're walking on eggshells or need permission to make decisions, this is a significant red flag that should not be ignored." },
                { title: "Manipulation", desc: "Emotional manipulation is a pattern of behavior designed to control or influence you through deceptive or exploitative means. Common manipulation tactics include guilt-tripping, playing the victim, love bombing (overwhelming affection early on), silent treatment, emotional blackmail, and using fear or obligation to get what they want. Manipulators often make you question your own judgment and feel responsible for their feelings. Recognizing manipulation is the first step toward protecting yourself and establishing healthier relationship dynamics." },
                { title: "Dishonesty", desc: "Dishonesty erodes the foundation of trust that every healthy relationship requires. This includes not just outright lies, but also omissions, half-truths, broken promises, and deception. A partner who consistently lies about small things will likely lie about bigger things. Dishonesty can manifest as hiding finances, concealing friendships or interactions, lying about whereabouts, or being untruthful about feelings and intentions. Once trust is broken, it requires significant effort to rebuild, and some relationships never fully recover from persistent dishonesty." },
                { title: "Jealousy", desc: "While mild jealousy can be normal, excessive jealousy is a significant red flag. Unhealthy jealousy involves possessiveness, unfounded accusations, anger when you interact with others, and attempts to isolate you from friends and family. A jealous partner may accuse you of flirting or cheating without evidence, demand access to your communications, or become angry when you spend time away from them. Extreme jealousy often stems from deep insecurity and control issues, and it can escalate into emotional or physical abuse over time." },
                { title: "Gaslighting", desc: "Gaslighting is a particularly insidious form of emotional manipulation where a person makes you question your own reality, memory, or perceptions. A gaslighter might deny things they clearly said or did, trivialize your feelings by saying you're 'too sensitive,' or insist events happened differently than you remember. They may claim you're 'crazy' or 'imagining things' when you express concerns. Gaslighting erodes your confidence in your own judgment and makes you dependent on the abuser's version of reality. This is a serious red flag that often indicates deeper abusive patterns." },
                { title: "Lack Of Respect", desc: "Respect is non-negotiable in any healthy relationship. A lack of respect shows through belittling, mocking, name-calling, dismissing your opinions, ignoring your boundaries, making important decisions without consulting you, putting you down in public or private, and treating you as inferior. Disrespect can be subtle—a dismissive tone, an eye roll, a sarcastic comment that 'was just a joke.' But consistent disrespect erodes your self-esteem and signals that your partner doesn't value you as an equal. Without respect, love cannot truly flourish." },
                { title: "Poor Communication", desc: "Communication is the lifeblood of any relationship, and poor communication is a fundamental red flag. This includes avoiding difficult conversations, stonewalling (refusing to engage), defensiveness, contempt, criticism, and inability to listen. When partners cannot communicate effectively, small issues escalate into major conflicts, needs go unexpressed, and emotional distance grows. Healthy communication involves active listening, expressing feelings without blame, and working together to solve problems. If conversations consistently leave you feeling unheard, attacked, or frustrated, this is a significant area of concern." },
              ].map((item, i) => (
                <div key={i} className="mb-8 last:mb-0">
                  <h3 className="text-[18px] sm:text-[22px] leading-tight tracking-[-0.5px] font-black mb-3 flex items-center gap-3">
                    <span className="text-2xl text-rose-400">⚠</span>
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Green Flags vs Red Flags ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Green Flags vs Red Flags
              </h2>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mb-8">
                Understanding the difference between green flags (positive indicators) and red flags (warning signs) is essential for evaluating relationship health. Below is a comprehensive comparison to help you distinguish between healthy and unhealthy relationship patterns.
              </p>

              {/* Comparison Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="p-4 sm:p-5 font-black text-emerald-300 bg-emerald-500/5">Green Flags ✅</th>
                      <th className="p-4 sm:p-5 font-black text-rose-300 bg-rose-500/5">Red Flags ⚠️</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { green: "Open and honest communication", red: "Avoidance, stonewalling, or lying" },
                      { green: "Mutual respect for boundaries", red: "Pushing or ignoring boundaries" },
                      { green: "Trust and transparency", red: "Jealousy, suspicion, and secrecy" },
                      { green: "Emotional support and validation", red: "Dismissive or minimizing feelings" },
                      { green: "Healthy independence and autonomy", red: "Control and possessiveness" },
                      { green: "Constructive conflict resolution", red: "Aggression, silent treatment, or blame" },
                      { green: "Encourages personal growth", red: "Undermines confidence and ambitions" },
                      { green: "Takes responsibility for actions", red: "Blames others and plays the victim" },
                      { green: "Consistent and reliable behavior", red: "Unpredictable mood swings and hot-cold behavior" },
                      { green: "Celebrates your successes", red: "Competes with or diminishes your achievements" },
                      { green: "Respects your friendships and family", red: "Isolates you from loved ones" },
                      { green: "Apologizes sincerely when wrong", red: "Defensiveness and refusal to apologize" },
                      { green: "Makes you feel safe and secure", red: "Makes you feel anxious or afraid" },
                      { green: "Shares values and life goals", red: "Fundamental value misalignment" },
                      { green: "Shows appreciation and gratitude", red: "Takes you for granted or feels entitled" },
                    ].map((row, i) => (
                      <tr key={i} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                        <td className="p-4 sm:p-5 text-emerald-300/80 font-medium">{row.green}</td>
                        <td className="p-4 sm:p-5 text-rose-400/80 font-medium">{row.red}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Build A Healthy Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How To Build A Healthy Relationship
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Building and maintaining a healthy relationship requires intentional effort, self-awareness, and commitment from both partners. While every relationship is unique, there are fundamental principles that form the foundation of strong, lasting partnerships. Whether you're starting a new relationship or working to improve an existing one, these key areas are essential for creating a connection that is fulfilling, supportive, and resilient.
                </p>
                <p>
                  <strong>Trust.</strong> Trust is the bedrock of every healthy relationship. It means believing in your partner's reliability, honesty, and good intentions. Building trust requires consistency—doing what you say you'll do, being transparent about your thoughts and feelings, and demonstrating reliability over time. Trust can take years to build and moments to break. In healthy relationships, partners earn each other's trust through consistent actions, not just words. They give each other the benefit of the doubt and communicate openly when concerns arise.
                </p>
                <p>
                  <strong>Communication.</strong> Effective communication is the lifeblood of a healthy relationship. This means more than just talking—it's about truly listening, understanding, and being understood. Healthy communication involves expressing your needs and feelings clearly without blame or criticism, using "I" statements to own your experience, and being open to hearing your partner's perspective even when it's difficult. It also means creating a safe space where both partners can be vulnerable without fear of judgment or retaliation. Regular check-ins, where you discuss how the relationship is going, can prevent small issues from becoming major problems.
                </p>
                <p>
                  <strong>Respect.</strong> Mutual respect means valuing each other as equal partners with different perspectives, needs, and boundaries. Respect shows in how you speak to each other, how you handle disagreements, and how you consider each other's feelings and autonomy. In a respectful relationship, partners don't belittle, mock, or dismiss each other. They honor boundaries, consult each other on important decisions, and treat each other with kindness even during conflicts. Respect is non-negotiable—without it, love cannot thrive.
                </p>
                <p>
                  <strong>Boundaries.</strong> Healthy boundaries are essential for maintaining individual identity and preventing resentment in a relationship. Boundaries are the limits you set around your time, energy, emotions, and physical space. They communicate what you're comfortable with and what you need to feel safe and respected. In a healthy relationship, partners communicate their boundaries clearly, respect each other's limits, and don't take boundary-setting as a personal attack. Boundaries are not walls—they're guidelines that help the relationship function smoothly and respectfully.
                </p>
                <p>
                  <strong>Emotional Support.</strong> A healthy relationship provides a foundation of emotional support where both partners feel safe to express their feelings, share their struggles, and ask for help. Emotional support means being present for your partner during difficult times, validating their feelings even when you don't fully understand them, and celebrating their successes without jealousy. It means being a source of comfort, encouragement, and stability. When both partners feel emotionally supported, the relationship becomes a sanctuary from life's challenges rather than an additional source of stress.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Signs Of A Healthy Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Signs Of A Healthy Relationship
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  A healthy relationship is not about perfection—it's about how partners treat each other, communicate, and work through challenges together. Recognizing the signs of a healthy relationship can help you celebrate what's working and identify areas for growth. These signs apply across all types of romantic partnerships, whether you're dating, engaged, married, or in a long-term committed relationship.
                </p>
                <p>
                  <strong>You feel safe being yourself.</strong> In a healthy relationship, you don't have to pretend, hide parts of yourself, or walk on eggshells. You can express your true thoughts, feelings, and opinions without fear of punishment, ridicule, or rejection. Your partner accepts you for who you are—flaws and all—and encourages you to be authentic. This psychological safety is the foundation of genuine intimacy and connection.
                </p>
                <p>
                  <strong>Conflicts are resolved constructively.</strong> Disagreements are natural in any relationship, but healthy couples handle them differently. Instead of attacking each other, they address the issue at hand. They listen to understand, not just to respond. They take responsibility for their part, apologize sincerely, and work toward solutions together. Arguments don't spiral into personal attacks, and the goal is resolution, not winning. After a conflict, the relationship feels stronger, not damaged.
                </p>
                <p>
                  <strong>You maintain your independence.</strong> Healthy relationships don't require you to give up your identity, friendships, hobbies, or goals. Both partners maintain their independence while building a life together. You have your own friends, interests, and time apart, and your partner supports your individuality rather than resenting it. This independence actually strengthens the relationship by preventing codependency and ensuring both partners continue to grow as individuals.
                </p>
                <p>
                  <strong>Trust comes naturally.</strong> In a healthy relationship, trust is the default. You don't feel the need to check your partner's phone, monitor their whereabouts, or question their loyalty. Trust is built through consistent honesty, reliability, and transparency over time. Both partners feel secure in the relationship and confident in each other's commitment. This security allows the relationship to thrive without the drain of constant suspicion or insecurity.
                </p>
                <p>
                  <strong>You share core values.</strong> While opposites can attract, sharing core values is essential for long-term relationship success. These values might include honesty, family, financial responsibility, spirituality, communication style, and life goals. When partners share fundamental values, they face life's decisions and challenges from a place of alignment rather than constant conflict. This doesn't mean agreeing on everything—it means sharing the principles that guide your most important life choices.
                </p>
                <p>
                  <strong>You support each other's growth.</strong> Healthy relationships are partnerships where both people grow—individually and together. Your partner celebrates your achievements, encourages your ambitions, and supports your personal development. They want to see you succeed and become the best version of yourself, even when your growth requires change or challenges them. Mutual growth creates a dynamic, evolving relationship that doesn't get stuck in stagnant patterns.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Relationship Warning Signs You Should Never Ignore ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-rose-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Relationship Warning Signs You Should Never Ignore
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  While every relationship has ups and downs, certain warning signs should never be dismissed or explained away. These are indicators of potentially serious problems that, if left unaddressed, can lead to emotional damage, trauma, or unsafe situations. Trust your instincts—if something feels wrong, it deserves your attention.
                </p>
                <p>
                  <strong>Physical or verbal abuse.</strong> Any form of physical violence, including hitting, pushing, slapping, or throwing objects, is an immediate red flag that requires urgent action. Verbal abuse—including yelling, name-calling, insults, and threats—is equally damaging and often escalates over time. Abuse is never acceptable, regardless of circumstances or apologies afterward. If you are experiencing abuse, reach out to trusted friends, family, or professional support services. Your safety is the top priority.
                </p>
                <p>
                  <strong>Consistent dishonesty.</strong> A pattern of lying, hiding information, or breaking promises indicates a fundamental lack of respect and integrity. When you catch your partner in lies—even about small things—it damages trust and suggests they prioritize their convenience over honesty. Pay attention to whether they take responsibility for dishonesty or deflect blame. A partner who lies about small things will almost certainly lie about bigger things.
                </p>
                <p>
                  <strong>Controlling behavior.</strong> If your partner tries to control who you see, what you wear, how you spend money, or where you go, this is a serious red flag. Controlling behavior often escalates over time, starting with seemingly caring requests and developing into demands and ultimatums. Partners who monitor your phone, require constant check-ins, or isolate you from friends and family are demonstrating dangerous patterns of control that can lead to abuse.
                </p>
                <p>
                  <strong>Complete disregard for boundaries.</strong> When you set a boundary and your partner repeatedly ignores, pushes, or violates it, they are showing that your needs don't matter to them. This applies to physical boundaries, emotional boundaries, time boundaries, and privacy boundaries. A partner who cannot respect boundaries will not be able to maintain a healthy relationship. Consistent boundary violations are a sign of disrespect and potential abuse.
                </p>
                <p>
                  <strong>You feel constantly drained or anxious.</strong> Your emotional state is a powerful indicator of relationship health. If you consistently feel anxious, drained, depressed, or on edge in your relationship, this is a significant warning sign. A healthy relationship should be a source of support and energy, not chronic stress and anxiety. Pay attention to how you feel before, during, and after interacting with your partner—your emotions are telling you something important.
                </p>
                <p>
                  <strong>Gaslighting and manipulation.</strong> If your partner makes you question your own reality, memory, or sanity, this is a serious red flag. Gaslighting is a form of psychological abuse that erodes your confidence and self-trust. If you frequently find yourself apologizing, doubting your perceptions, or feeling confused after conversations, you may be experiencing gaslighting. This pattern is deeply damaging and often indicates a toxic or abusive dynamic that requires professional intervention.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {FAQ_DATA.map((faq, i) => (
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
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-rose-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto mb-8 font-medium">
                  Discover more romantic tools to explore your relationships, check compatibility, and celebrate your unique love story.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/love-tools/love-language-quiz"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    Love Language Quiz
                  </a>
                  <a
                    href="/love-games/love-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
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
                    href="/love-tools/relationship-compatibility-test"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" />
                    Relationship Compatibility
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
                    <Heart className="w-4 h-4" />
                    Couple Quiz
                  </a>
                  <a
                    href="/quotes/relationship-quotes"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <BookHeart className="w-4 h-4" />
                    Relationship Quotes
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