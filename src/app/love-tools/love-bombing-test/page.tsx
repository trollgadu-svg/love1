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
  Gift,
  Clock,
  Smartphone,
  Globe,
  Flag,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- CATEGORIES ---------- */
const CATEGORIES = [
  { id: "relationshipSpeed", label: "Relationship Speed", color: "#f472b6", icon: "🚀" },
  { id: "excessiveAttention", label: "Excessive Attention", color: "#60a5fa", icon: "📱" },
  { id: "giftsGestures", label: "Gifts & Gestures", color: "#fbbf24", icon: "🎁" },
  { id: "dependency", label: "Dependency", color: "#f87171", icon: "🔗" },
  { id: "emotionalPressure", label: "Emotional Pressure", color: "#a78bfa", icon: "💜" },
  { id: "boundaries", label: "Boundaries", color: "#34d399", icon: "🛡️" },
  { id: "control", label: "Control", color: "#fb923c", icon: "⚙️" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isRedFlag: boolean; // true = higher score = more love bombing concern
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  // Category 1: Relationship Speed (Q1-Q4)
  {
    id: 1,
    category: "relationshipSpeed",
    text: "Did your partner express strong romantic feelings within the first few weeks?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 2,
    category: "relationshipSpeed",
    text: "Did they discuss marriage or forever plans very early in the relationship?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 3,
    category: "relationshipSpeed",
    text: "Did the relationship progress from meeting to serious commitment unusually fast?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 4,
    category: "relationshipSpeed",
    text: "Did they say 'I love you' very quickly without knowing you well?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  // Category 2: Excessive Attention (Q5-Q8)
  {
    id: 5,
    category: "excessiveAttention",
    text: "Do they constantly text or call throughout the day?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 6,
    category: "excessiveAttention",
    text: "Do they become upset when you don't respond quickly?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 7,
    category: "excessiveAttention",
    text: "Do they shower you with compliments and praise constantly?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 8,
    category: "excessiveAttention",
    text: "Do they expect you to be available for them at all times?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  // Category 3: Gifts & Grand Gestures (Q9-Q11)
  {
    id: 9,
    category: "giftsGestures",
    text: "Do they overwhelm you with gifts, surprises, or expensive gestures?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 10,
    category: "giftsGestures",
    text: "Do the gifts make you feel pressured or obligated?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 11,
    category: "giftsGestures",
    text: "Do they use grand romantic gestures to apologize or avoid conflict?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  // Category 4: Dependency (Q12-Q14)
  {
    id: 12,
    category: "dependency",
    text: "Do they encourage you to spend less time with friends or family?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 13,
    category: "dependency",
    text: "Do they make you feel guilty for wanting space or time alone?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 14,
    category: "dependency",
    text: "Do they act like they cannot function or be happy without you?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  // Category 5: Emotional Pressure (Q15-Q18)
  {
    id: 15,
    category: "emotionalPressure",
    text: "Do they say things like 'You're all I need' or 'I can't live without you' very early?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 16,
    category: "emotionalPressure",
    text: "Do they say 'We're meant to be' or 'We're soulmates' very early in the relationship?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 17,
    category: "emotionalPressure",
    text: "Do they use emotional pleas or guilt to get what they want?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 18,
    category: "emotionalPressure",
    text: "Do they make you feel responsible for their emotional state?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  // Category 6: Boundaries (Q19-Q21) - REVERSE SCORED
  {
    id: 19,
    category: "boundaries",
    text: "Do they respect your personal boundaries?",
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
    category: "boundaries",
    text: "Can you comfortably say no to them without fear of backlash?",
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
    id: 21,
    category: "boundaries",
    text: "Do they accept when you need personal time or space?",
    isRedFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 7: Control (Q22-Q25)
  {
    id: 22,
    category: "control",
    text: "Do they get jealous when you spend time with other people?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 23,
    category: "control",
    text: "Do they monitor your social media activity or phone usage?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 24,
    category: "control",
    text: "Do they try to influence what you wear or how you look?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
  {
    id: 25,
    category: "control",
    text: "Do they expect you to check in or report your whereabouts regularly?",
    isRedFlag: true,
    options: [
      { text: "Never", score: 1 },
      { text: "Rarely", score: 2 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 4 },
      { text: "Very Often", score: 5 },
    ],
  },
];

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
  greenFlags: string[];
  redFlags: string[];
  advice: string[];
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
  const categoryMax: CategoryScores = {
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
  if (percentage >= 76) riskLevel = "strongIndicators";
  else if (percentage >= 51) riskLevel = "potentialLoveBombing";
  else if (percentage >= 26) riskLevel = "mostlyHealthy";
  else riskLevel = "healthy";

  // Green flags (categories with low concern = high scores for boundaries, low for others)
  const greenFlags: string[] = [];
  if (categoryPercentages.boundaries >= 80) greenFlags.push("✓ Strong personal boundaries");
  if (categoryPercentages.boundaries >= 60) greenFlags.push("✓ Able to say no comfortably");
  if (categoryPercentages.relationshipSpeed < 30) greenFlags.push("✓ Healthy relationship pacing");
  if (categoryPercentages.excessiveAttention < 30) greenFlags.push("✓ Balanced communication patterns");
  if (categoryPercentages.control < 30) greenFlags.push("✓ Respect for personal autonomy");
  if (categoryPercentages.dependency < 30) greenFlags.push("✓ Healthy independence maintained");
  if (greenFlags.length === 0) {
    if (categoryPercentages.boundaries >= 50) greenFlags.push("✓ Some boundaries present");
    if (categoryPercentages.control < 50) greenFlags.push("✓ Limited controlling behaviors");
  }
  if (greenFlags.length === 0) {
    greenFlags.push("✓ Open communication valued");
    greenFlags.push("✓ Positive affection present");
  }

  // Red flags / warning signs
  const redFlags: string[] = [];
  if (categoryPercentages.relationshipSpeed >= 60) redFlags.push("⚠ Fast emotional attachment");
  if (categoryPercentages.dependency >= 60) redFlags.push("⚠ Excessive dependence");
  if (categoryPercentages.boundaries < 60) redFlags.push("⚠ Boundary challenges");
  if (categoryPercentages.emotionalPressure >= 60) redFlags.push("⚠ Relationship pressure");
  if (categoryPercentages.control >= 60) redFlags.push("⚠ Controlling tendencies");
  if (categoryPercentages.excessiveAttention >= 60) redFlags.push("⚠ Overwhelming attention patterns");
  if (categoryPercentages.giftsGestures >= 60) redFlags.push("⚠ Obligatory gift-giving patterns");
  if (redFlags.length === 0 && percentage > 30) {
    redFlags.push("⚠ Some early intensity present");
  }

  // Personalized advice
  const advice: string[] = [];
  advice.push("Slow down major decisions and allow the relationship to develop naturally.");
  if (categoryPercentages.relationshipSpeed >= 50) advice.push("Take a step back to evaluate the pace of your relationship.");
  if (categoryPercentages.boundaries < 70) advice.push("Establish and communicate clear personal boundaries.");
  if (categoryPercentages.dependency >= 50) advice.push("Maintain friendships and interests outside the relationship.");
  if (categoryPercentages.control >= 50) advice.push("Pay attention to patterns of control and address them early.");
  if (categoryPercentages.emotionalPressure >= 50) advice.push("Focus on healthy communication rather than emotional intensity.");
  if (categoryPercentages.excessiveAttention >= 50) advice.push("Encourage balanced communication that respects personal space.");
  if (categoryPercentages.giftsGestures >= 50) advice.push("Look beyond grand gestures and evaluate consistency of behavior.");
  if (advice.length < 3) advice.push("Continue nurturing your healthy relationship dynamics.");
  if (redFlags.length > 2) advice.push("Consider speaking with a relationship counselor or trusted mentor.");
  if (riskLevel === "strongIndicators") {
    advice.push("Your well-being comes first. Reach out to trusted friends, family, or a professional for support.");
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
  healthy: { label: "Healthy Affection", description: "Your relationship shows healthy patterns of affection with balanced pace, respect for boundaries, and genuine connection.", subtitle: "Low Concern" },
  mostlyHealthy: { label: "Mostly Healthy", description: "Your relationship is generally healthy with some areas that may benefit from awareness and attention.", subtitle: "Moderate Risk" },
  potentialLoveBombing: { label: "Potential Love Bombing Patterns", description: "Your results indicate some patterns that may resemble love bombing. Consider evaluating relationship dynamics more closely.", subtitle: "High Risk" },
  strongIndicators: { label: "Strong Love Bombing Indicators", description: "Several patterns consistent with love bombing are present. It's important to prioritize your emotional well-being and seek support.", subtitle: "High Concern" },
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
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`lbMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor={percentage > 50 ? "#f87171" : "#34d399"} />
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
          stroke={`url(#lbMeterGrad-${color.replace("#", "")})`}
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

  const barColor = value <= 25 ? "#34d399" : value <= 50 ? "#fbbf24" : value <= 75 ? "#f97316" : "#f87171";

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
            background: `linear-gradient(90deg, ${barColor}, ${value > 50 ? "#f87171" : "#34d399"})`,
            boxShadow: `0 0 20px ${barColor}40`,
          }}
        />
      </div>
    </div>
  );
}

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
    const text = `💎 LOVEVERSE 💎\n\nLove Bombing Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\nRisk: ${riskInfo.subtitle}\n\nDiscover your relationship patterns at myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Love Bombing Test",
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
    { q: "What is love bombing?", a: "Love bombing is a pattern of excessive attention, affection, gifts, and emotional intensity designed to create rapid attachment and dependency. It is often used as a manipulation tactic, particularly in the early stages of a relationship. While not all intense romance is unhealthy, love bombing typically involves overwhelming displays of affection that feel 'too good to be true' and are followed by devaluation or control. Recognizing love bombing early can help protect your emotional well-being and establish healthier relationship patterns." },
    { q: "How do I know if I'm being love bombed?", a: "Signs of being love bombed include receiving excessive compliments, gifts, and attention very early in the relationship; rapid progression toward commitment; constant communication and demands for your time; feeling pressured to reciprocate intense feelings; isolation from friends and family; and dramatic mood shifts from extreme affection to withdrawal. If a relationship feels like it's moving too fast or the intensity feels overwhelming, these may be signs of love bombing. Trust your instincts." },
    { q: "Can love bombing be accidental?", a: "Yes, love bombing can sometimes be unintentional. Some people naturally express affection intensely due to their personality, attachment style, or lack of relationship experience. However, intentional love bombing is a calculated manipulation tactic used to gain control. Unintentional love bombing can still be harmful, as the pattern creates unrealistic expectations and unhealthy dependency. Whether intentional or not, slowing down and maintaining boundaries is important for relationship health." },
    { q: "Is love bombing emotional abuse?", a: "Love bombing can be a form of emotional abuse when it is used as a manipulation tactic to gain control over another person. It is often the first phase in a cycle of abuse that includes idealization, devaluation, and discard. The excessive affection creates emotional dependency, making it harder for the recipient to recognize or leave unhealthy patterns. When love bombing is part of a larger pattern of control, isolation, and emotional manipulation, it qualifies as emotional abuse." },
    { q: "What happens after love bombing?", a: "After the love bombing phase, the dynamic often shifts dramatically. The intense affection typically fades and is replaced by devaluation—criticism, withdrawal, control, and emotional manipulation. This cycle creates confusion and emotional dependency, as the recipient longs for the return of the initial intensity. In some cases, the pattern repeats with intermittent affection and withdrawal, creating a trauma bond. Understanding this cycle is crucial for recognizing and breaking free from love bombing dynamics." },
    { q: "How long does love bombing last?", a: "Love bombing can last anywhere from a few weeks to several months, depending on the individual and the dynamics of the relationship. The duration often correlates with how quickly the love bomber feels they have secured emotional control or commitment from their partner. Once the partner is emotionally invested, the love bombing typically decreases and may be replaced by more controlling or devaluing behaviors. The timeline varies, but the pattern of intensity followed by withdrawal is consistent." },
    { q: "Can love bombing turn into a healthy relationship?", a: "It is rare for a relationship that begins with love bombing to develop into a truly healthy partnership. The foundation is built on manipulation and intensity rather than genuine connection and mutual respect. For a relationship to become healthy, both partners must recognize the pattern, take responsibility, and commit to fundamental change—often with professional help. However, if love bombing was unintentional and both partners are willing to slow down and rebuild on a healthier foundation, there is potential for growth." },
    { q: "How is love bombing different from real love?", a: "Real love develops gradually, with mutual respect, trust, and genuine connection. It allows for space, respects boundaries, and grows stronger over time. Love bombing, by contrast, is intense and immediate, often feeling overwhelming or 'too good to be true.' Real love encourages independence and supports your relationships with others, while love bombing seeks to isolate and create dependency. Real love is consistent and stable; love bombing involves dramatic highs and lows." },
    { q: "Can women love bomb?", a: "Yes, anyone can engage in love bombing regardless of gender. While the stereotype often associates love bombing with narcissistic men, women can also use excessive affection, gifts, and emotional intensity as manipulation tactics. Love bombing is about control, not gender. The patterns of idealization, rapid attachment, and subsequent devaluation can be employed by anyone seeking to create emotional dependency in a partner." },
    { q: "Can men be love bombed?", a: "Absolutely. Men can be and often are targets of love bombing. While societal stereotypes may suggest that men are less susceptible to emotional manipulation, love bombing affects people of all genders. Men may be particularly vulnerable when they are not familiar with relationship manipulation tactics or when societal expectations discourage them from recognizing or discussing emotional abuse. Anyone can be love bombed regardless of gender, age, or background." },
    { q: "Is love bombing narcissism?", a: "Love bombing is strongly associated with narcissistic behavior, particularly in individuals with narcissistic personality disorder (NPD). Narcissists often use love bombing as a tactic to quickly secure admiration, control, and emotional supply from a new partner. However, not everyone who love bombs has NPD. Love bombing can also be employed by individuals with attachment disorders, insecurity, or learned manipulative behaviors. The pattern is narcissistic in nature, but the underlying causes may vary." },
    { q: "What should I do if I'm being love bombed?", a: "If you suspect you are being love bombed, take these steps: 1) Slow down the relationship intentionally—resist pressure for rapid commitment. 2) Set and maintain clear boundaries. 3) Maintain your friendships, hobbies, and independence. 4) Communicate your concerns and observe how your partner responds. 5) Trust your instincts—if something feels off, it deserves attention. 6) Seek perspective from trusted friends, family, or a therapist. 7) Be prepared to distance yourself if the pattern continues." },
    { q: "What are the warning signs of love bombing?", a: "Warning signs include: overwhelming compliments and affection very early; constant communication and demands for your attention; rapid declarations of love and future plans; expensive gifts that create a sense of obligation; pressure to commit quickly; isolation from friends and family; jealousy and possessiveness; dramatic mood swings; and making you feel responsible for their emotional state. If multiple warning signs are present, it's important to evaluate the relationship carefully." },
    { q: "How do love bombers choose their targets?", a: "Love bombers often target individuals who are empathetic, caring, and have strong relationship values. They may seek people who are vulnerable—those going through a difficult time, recent breakups, or who have a history of people-pleasing. Individuals with strong boundaries and self-esteem may be less susceptible, though love bombers can be highly skilled at identifying and exploiting emotional needs. Understanding your vulnerabilities can help you recognize and resist love bombing tactics." },
    { q: "What is the trauma bond in love bombing?", a: "A trauma bond is a powerful emotional attachment that forms as a result of intermittent reinforcement—alternating between intense affection and withdrawal or mistreatment. In love bombing, the cycle of idealization followed by devaluation creates a biochemical addiction similar to substance dependency. The recipient becomes addicted to the 'high' of the affection and tolerates the 'low' of the devaluation in hopes of returning to the intensity. Breaking a trauma bond often requires professional support." },
    { q: "Can love bombing happen in long-term relationships?", a: "While love bombing typically occurs at the beginning of a relationship, it can reappear in established relationships as a tactic to re-establish control after conflict, betrayal, or when the partner shows signs of independence. A partner may suddenly become excessively affectionate, shower you with gifts, or make grand promises to prevent you from leaving or to regain control. This pattern of intermittent reinforcement can be particularly confusing in long-term relationships." },
    { q: "How does love bombing relate to gaslighting?", a: "Love bombing and gaslighting are both manipulation tactics often used by the same individuals. Love bombing creates emotional dependency through intense affection, while gaslighting erodes your trust in your own perceptions and reality. They can work together: a love bomber may later gaslight you by denying their earlier intensity or claiming you misinterpreted their actions. Both tactics serve to maintain control and create confusion, making it difficult to recognize or leave unhealthy patterns." },
    { q: "Is love bombing always intentional?", a: "Love bombing can be both intentional and unintentional. Some individuals consciously use excessive affection as a manipulation tactic to gain control. Others may engage in love bombing behaviors unconsciously due to attachment issues, insecurity, or learned relationship patterns from past experiences. Regardless of intent, the impact on the recipient can be equally damaging. Understanding the pattern is more important than determining intent, as the effects on your emotional well-being are the same." },
    { q: "How do I maintain boundaries with a love bomber?", a: "Maintaining boundaries with a love bomber requires clarity, consistency, and strength. Clearly communicate your limits regarding communication frequency, personal space, and relationship pace. Be prepared for pushback—love bombers often test boundaries and may react with guilt, anger, or increased affection. Stay firm in your boundaries and don't let intense reactions sway you. Seek support from trusted people outside the relationship. If boundaries are consistently violated, consider distancing yourself." },
    { q: "What is the difference between love bombing and genuine romantic interest?", a: "Genuine romantic interest develops gradually with mutual respect for boundaries and personal space. It allows relationships to unfold naturally without pressure. Love bombing is characterized by overwhelming intensity, rapid progression, and demands for reciprocation. Genuine interest respects your 'no' and your need for time; love bombing pushes past boundaries. Genuine interest encourages your independence; love bombing isolates. Real love feels safe and steady; love bombing feels intense and destabilizing." },
    { q: "How does social media enable love bombing?", a: "Social media amplifies love bombing behaviors by providing constant access to a partner. Love bombers may monitor your social media activity, expect immediate responses to messages, post excessive public declarations of love, or use social media to track your whereabouts and interactions. The digital environment creates new opportunities for control and surveillance. Setting digital boundaries—such as limiting response expectations and maintaining privacy—is important for protecting yourself from love bombing." },
    { q: "Can therapy help after love bombing?", a: "Yes, therapy can be very helpful for recovering from love bombing. A qualified therapist can help you understand the dynamics of manipulation, rebuild self-trust, heal from emotional trauma, and develop healthier relationship patterns. Therapy can also address underlying vulnerabilities that may have made you susceptible to love bombing, such as people-pleasing tendencies, low self-esteem, or attachment wounds. Support groups and educational resources can also be valuable parts of the recovery process." },
    { q: "How do I rebuild trust after love bombing?", a: "Rebuilding trust after love bombing requires time, self-compassion, and intentional effort. Start by reconnecting with your own judgment and intuition—practice listening to your gut feelings. Educate yourself about manipulation tactics to recognize them in the future. Give yourself permission to take relationships slowly and set firm boundaries. Work with a therapist if needed. Trust yourself again by making small decisions and honoring your own needs. Remember that your vulnerability is not weakness—it's a strength that was exploited." },
    { q: "What is the role of idealization in love bombing?", a: "Idealization is a core component of love bombing. The love bomber places their partner on a pedestal, describing them as perfect, their soulmate, or the best thing that ever happened to them. This idealization feels wonderful but is unsustainable—no one can maintain perfect behavior. Once the partner is emotionally invested, the idealization typically shifts to devaluation, where the same qualities that were once praised become sources of criticism. This cycle is disorienting and creates emotional dependency." },
    { q: "Are some people more vulnerable to love bombing?", a: "Yes, certain factors can increase vulnerability to love bombing. These include: recent breakups or losses, low self-esteem, people-pleasing tendencies, a history of unstable relationships, strong romantic idealization beliefs, lack of relationship experience, high empathy, and financial or emotional dependence. Recognizing these vulnerabilities is not about blame—it's about understanding how love bombers exploit universal human needs for love, validation, and connection. Awareness is the first step toward protection." },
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
            name: "Love Bombing Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take the LoveVerse Love Bombing Test to identify signs of excessive affection, emotional manipulation, unhealthy attachment, and relationship warning signals.",
            url: "https://myloveverse.com/love-tools/love-bombing-test",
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
              { "@type": "ListItem", position: 3, name: "Love Bombing Test", item: "https://myloveverse.com/love-tools/love-bombing-test" },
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
            name: "How to Take the Love Bombing Test",
            description: "Follow these steps to assess your relationship patterns and identify potential love bombing behaviors.",
            step: [
              { "@type": "HowToStep", position: 1, name: "Answer 25 Questions", text: "Answer 25 questions across 7 categories about your relationship experiences." },
              { "@type": "HowToStep", position: 2, name: "Get Your Score", text: "Receive your love bombing risk score with category breakdowns." },
              { "@type": "HowToStep", position: 3, name: "Review Results", text: "Review your green flags, warning signs, and personalized advice." },
              { "@type": "HowToStep", position: 4, name: "Take Action", text: "Use the insights to protect your emotional well-being and build healthier relationships." },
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
                Relationship Psychology Assessment
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[42px] sm:text-[80px] lg:text-[100px] xl:text-[130px] font-black tracking-[-0.08em] leading-[0.9]">
                Are You Being
                <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Love Bombed?
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Discover whether intense affection,
                rapid relationship progression,
                or emotional pressure may indicate
                love bombing behavior.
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
                    Love Bombing Risk
                  </div>

                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    82%
                  </p>

                  <p className="text-lg leading-none font-black text-orange-400 mt-3 mb-2">
                    Moderate Risk
                  </p>

                  <p className="text-white/40 text-sm font-medium mb-6">
                    Potential Love Bombing Patterns
                  </p>

                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase">
                    ━━━━━━━━━━━━━━━━━━━
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- INTRO CARD: What Is Love Bombing ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="max-w-7xl mx-auto text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-pink-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-6">
                  What Is{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Bombing?
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] leading-relaxed max-w-7xl mx-auto font-medium mb-4">
                  Love bombing is a pattern of excessive attention,
                  affection, gifts, and emotional intensity designed
                  to create rapid attachment and dependency.
                </p>
                <p className="text-white/40 text-[14px] sm:text-[15px] leading-relaxed max-w-7xl mx-auto font-medium">
                  Not all intense romance is unhealthy.
                  This assessment helps identify potential warning signs.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-white/40 text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-2"><span className="text-rose-300">◇</span> 25 Questions</span>
                  <span className="inline-flex items-center gap-2"><span className="text-amber-300">◇</span> 7 Categories</span>
                  <span className="inline-flex items-center gap-2"><span className="text-fuchsia-300">◇</span> 3 Minutes</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                /* ---------- RESULTS ---------- */
                <div ref={resultRef} className="space-y-10">
                  {/* MAIN SCORE */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Heart className="w-4 h-4" />
                      Your Love Bombing Risk Score
                    </div>
                    <div className="mb-4">
                      <CircularMeter
                        percentage={results.percentage}
                        color="#f472b6"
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

                  {/* RELATIONSHIP HEALTH SUMMARY */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]">
                        <BookHeart className="w-4 h-4" />
                        Relationship Health Summary
                      </div>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed max-w-lg mx-auto text-center font-medium">
                      Your results suggest that some relationship
                      patterns may be progressing unusually quickly.
                      {results.percentage >= 50 && (
                        <> Certain behaviors indicate emotional pressure,
                        dependency, or accelerated attachment.</>
                      )}
                      {results.percentage < 50 && (
                        <> While affection is healthy,
                        maintaining boundaries and independence
                        remains important.</>
                      )}
                    </p>
                  </GlassCard>

                  {/* BREAKDOWN CARDS */}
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
                        Green Flags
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
                          No significant green flags identified. Consider focusing on building healthy patterns.
                        </p>
                      )}
                    </div>
                  </GlassCard>

                  {/* POTENTIAL WARNING SIGNS */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]">
                        <AlertTriangle className="w-4 h-4" />
                        Potential Warning Signs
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
                          No significant warning signs detected. Your relationship shows healthy patterns.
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

                  {/* ---------- LOVE BOMBING VS GENUINE LOVE ---------- */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-amber-500/10 via-rose-500/5 to-transparent">
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]">
                        <Heart className="w-4 h-4" />
                        Love Bombing vs Genuine Love
                      </div>
                    </div>
                    <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-white/[0.06]">
                            <th className="p-4 sm:p-5 font-black text-rose-300 bg-rose-500/5">Love Bombing ⚠️</th>
                            <th className="p-4 sm:p-5 font-black text-emerald-300 bg-emerald-500/5">Genuine Love ✅</th>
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
                              <td className="p-4 sm:p-5 text-rose-400/80 font-medium">{row.bomb}</td>
                              <td className="p-4 sm:p-5 text-emerald-300/80 font-medium">{row.love}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </GlassCard>

                  {/* ---------- RELATIONSHIP HEALTH METER ---------- */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-rose-500/8 via-amber-500/5 to-transparent">
                    <div className="text-center mb-8">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]">
                        <Shield className="w-4 h-4" />
                        Relationship Health Meter
                      </div>
                    </div>
                    <div className="space-y-5">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-xs font-bold uppercase tracking-wider">Relationship Pace</span>
                          <span className="text-white font-black text-xs">{results.categoryPercentages.relationshipSpeed}%</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${results.categoryPercentages.relationshipSpeed}%`,
                            background: `linear-gradient(90deg, ${results.categoryPercentages.relationshipSpeed <= 25 ? "#34d399" : results.categoryPercentages.relationshipSpeed <= 50 ? "#fbbf24" : "#f87171"}, ${results.categoryPercentages.relationshipSpeed <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${results.categoryPercentages.relationshipSpeed <= 25 ? "rgba(52,211,153,0.3)" : results.categoryPercentages.relationshipSpeed <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-xs font-bold uppercase tracking-wider">Boundaries</span>
                          <span className="text-white font-black text-xs">{results.categoryPercentages.boundaries}%</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${100 - results.categoryPercentages.boundaries}%`,
                            background: `linear-gradient(90deg, ${(100 - results.categoryPercentages.boundaries) <= 25 ? "#34d399" : (100 - results.categoryPercentages.boundaries) <= 50 ? "#fbbf24" : "#f87171"}, ${(100 - results.categoryPercentages.boundaries) <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${(100 - results.categoryPercentages.boundaries) <= 25 ? "rgba(52,211,153,0.3)" : (100 - results.categoryPercentages.boundaries) <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-xs font-bold uppercase tracking-wider">Trust</span>
                          <span className="text-white font-black text-xs">{100 - Math.min(results.categoryPercentages.control, 100)}%</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${100 - Math.min(results.categoryPercentages.control, 100)}%`,
                            background: `linear-gradient(90deg, ${(100 - results.categoryPercentages.control) <= 25 ? "#34d399" : (100 - results.categoryPercentages.control) <= 50 ? "#fbbf24" : "#f87171"}, ${(100 - results.categoryPercentages.control) <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${(100 - results.categoryPercentages.control) <= 25 ? "rgba(52,211,153,0.3)" : (100 - results.categoryPercentages.control) <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-xs font-bold uppercase tracking-wider">Independence</span>
                          <span className="text-white font-black text-xs">{100 - Math.min(results.categoryPercentages.dependency, 100)}%</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${100 - Math.min(results.categoryPercentages.dependency, 100)}%`,
                            background: `linear-gradient(90deg, ${(100 - results.categoryPercentages.dependency) <= 25 ? "#34d399" : (100 - results.categoryPercentages.dependency) <= 50 ? "#fbbf24" : "#f87171"}, ${(100 - results.categoryPercentages.dependency) <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${(100 - results.categoryPercentages.dependency) <= 25 ? "rgba(52,211,153,0.3)" : (100 - results.categoryPercentages.dependency) <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-xs font-bold uppercase tracking-wider">Respect</span>
                          <span className="text-white font-black text-xs">{results.categoryPercentages.boundaries}%</span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${results.categoryPercentages.boundaries}%`,
                            background: `linear-gradient(90deg, ${results.categoryPercentages.boundaries >= 60 ? "#34d399" : results.categoryPercentages.boundaries >= 40 ? "#fbbf24" : "#f87171"}, ${results.categoryPercentages.boundaries >= 40 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${results.categoryPercentages.boundaries >= 60 ? "rgba(52,211,153,0.3)" : results.categoryPercentages.boundaries >= 40 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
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
                      Love Bombing Test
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
                      Relationship Psychology Assessment
                    </p>
                    <p className="text-white/20 text-xs font-mono tracking-[0.2em] uppercase mt-1">
                      myloveverse.com
                    </p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ---------- INTRO ---------- */
                <div className="text-center space-y-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                    <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[24px] sm:text-[32px] font-black mb-4">
                      Love{" "}
                      <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                        Bombing Test
                      </span>
                    </h2>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
                      Answer 25 questions across 7 categories to assess
                      your relationship patterns. Identify potential
                      love bombing behaviors and get personalized insights.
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
                    25 questions · 7 categories · 3 minutes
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
                          Love bombing indicator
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

        {/* ---------- SEO: What Is Love Bombing (long) ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Is Love Bombing?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Love bombing is a psychological manipulation tactic characterized by the excessive and overwhelming display of affection, attention, gifts, and emotional intensity, typically in the early stages of a romantic relationship. The term was popularized by clinical psychologist Dr. Dale Archer, who described it as a pattern of "intense attention, praise, and flattery" designed to create rapid emotional attachment and dependency in the recipient. While the behaviors associated with love bombing may initially feel flattering and romantic, they often serve as a gateway to more controlling and manipulative behaviors.
                </p>
                <p>
                  <strong>Origins and Psychology.</strong> The concept of love bombing has roots in attachment theory and the study of narcissistic personality disorder. Psychologists have observed that individuals with narcissistic tendencies often employ love bombing as a strategy to quickly secure admiration, control, and emotional supply from a new partner. The tactic exploits the human brain's reward system—the intense affection triggers the release of dopamine, oxytocin, and other feel-good neurotransmitters, creating a powerful emotional bond that can be difficult to break. This biochemical reaction is similar to addiction, making love bombing particularly effective at creating dependency.
                </p>
                <p>
                  <strong>Love Bombing in Modern Dating.</strong> In the age of dating apps and social media, love bombing has become increasingly prevalent and easier to execute. The digital landscape allows partners to flood each other with constant messages, compliments, and declarations of love from the very beginning of a relationship. Social media provides opportunities for public displays of affection that can accelerate attachment. The speed and intensity of modern dating, combined with the anonymity and reduced accountability of online interactions, create fertile ground for love bombing behaviors to flourish. Recognizing these patterns in digital dating contexts is essential for protecting yourself from emotional manipulation.
                </p>
                <p>
                  <strong>Key Characteristics.</strong> Love bombing typically involves several key characteristics: rapid progression of the relationship (moving from casual dating to serious commitment in weeks or even days); excessive compliments and idealization (being told you're "perfect," "the one," or their "soulmate" very early); constant and overwhelming communication (texting, calling, wanting to spend every moment together); lavish gifts and grand gestures that create a sense of obligation; pressure for exclusivity and commitment before truly knowing each other; isolation from friends and family as the partner demands more and more of your time and attention; and intense emotional swings that leave you feeling both exhilarated and confused.
                </p>
                <p>
                  <strong>Narcissistic Love Bombing.</strong> Love bombing is strongly associated with narcissistic personality disorder (NPD), though not everyone who engages in love bombing has NPD. In narcissistic love bombing, the excessive affection is not about genuine love but about securing a source of "narcissistic supply"—admiration, validation, and control. The narcissist idealizes their partner in the beginning, projecting onto them an image of perfection. Once the partner is emotionally invested, the idealization typically shifts to devaluation, where the narcissist begins to criticize, control, and devalue the same person they once placed on a pedestal. Understanding this cycle is crucial for recognizing narcissistic abuse patterns.
                </p>
                <p>
                  <strong>The Love Bombing Cycle.</strong> Love bombing is often the first phase of a predictable cycle in manipulative relationships. The cycle begins with idealization—intense affection, admiration, and attention. This is followed by devaluation—criticism, withdrawal, control, and emotional manipulation. The final phase is discard or intermittent reinforcement, where the manipulator alternates between affection and withdrawal to maintain control and confusion. This cycle creates a trauma bond, a powerful emotional attachment that forms as a result of intermittent reinforcement. Breaking free from this cycle requires awareness, support, and often professional help.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Signs Of Love Bombing ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Signs Of Love Bombing
              </h2>

              {[
                { title: "Excessive Texting and Communication", desc: "One of the most common signs of love bombing is constant, overwhelming communication. Your partner texts or calls you throughout the day, expects immediate responses, and becomes anxious or upset if you don't reply quickly. They want to know what you're doing, who you're with, and what you're thinking at all times. While regular communication is healthy in relationships, the volume and intensity associated with love bombing are designed to occupy your attention and create a sense of constant connection that can quickly become suffocating." },
                { title: "Grandiose Romantic Gestures", desc: "Love bombers often deploy extravagant romantic gestures very early in the relationship—surprise gifts, expensive dinners, elaborate dates, unexpected trips, or public declarations of love. These gestures feel wonderful but carry an implicit expectation of reciprocation. The overwhelming nature of these gifts can create a sense of obligation and indebtedness, making it harder for you to set boundaries or express concerns. If gifts feel more like obligations than genuine expressions of care, this may be a sign of love bombing." },
                { title: "Rapid Commitment and Future Planning", desc: "A love bomber often rushes commitment at an alarming pace. They may talk about marriage, moving in together, or building a future together within weeks of meeting. They introduce you as their partner to family and friends almost immediately, creating social pressure to define the relationship prematurely. This rapid progression is designed to lock you into the relationship before you have time to evaluate whether it's truly healthy or compatible. Healthy relationships build commitment gradually, allowing trust to develop naturally." },
                { title: "Intense Jealousy and Possessiveness", desc: "Love bombers often display intense jealousy and possessiveness that they frame as 'caring' or 'love.' They may become upset when you spend time with friends, family, or coworkers, accusing you of prioritizing others over them. They may monitor your social media interactions, question your relationships with others, and gradually isolate you from your support network. This possessiveness is not about love—it's about control. A partner who genuinely loves you wants you to have healthy relationships with others, not cut you off from them." },
                { title: "Isolation From Friends and Family", desc: "Isolation is a hallmark of love bombing and emotional manipulation. The love bomber gradually distances you from your support network by monopolizing your time, criticizing your friends and family, creating conflicts around your relationships with others, or making you feel guilty for wanting to spend time away from them. Over time, you may find yourself increasingly alone, dependent solely on your partner for emotional support. This isolation makes it harder to recognize unhealthy patterns and easier for the love bomber to maintain control." },
                { title: "Emotional Dependency", desc: "Love bombers work quickly to create emotional dependency in their partners. They may claim they 'can't live without you,' that you're the only person who understands them, or that their happiness depends entirely on you. These statements create a heavy burden of responsibility for your partner's emotional wellbeing. You may find yourself walking on eggshells, managing their feelings, and sacrificing your own needs to keep them happy. Healthy love supports emotional independence—it doesn't demand that you be responsible for your partner's entire emotional world." },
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

        {/* ---------- SEO: Love Bombing vs Genuine Love ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Love Bombing vs Genuine Love
              </h2>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mb-8">
                Understanding the difference between love bombing and genuine romantic love is essential for protecting your emotional health. While both can involve strong feelings and romantic gestures, the underlying intentions, patterns, and outcomes are fundamentally different. Below is a comprehensive comparison to help you distinguish between the two.
              </p>

              <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="p-4 sm:p-5 font-black text-rose-300 bg-rose-500/5">Love Bombing ⚠️</th>
                      <th className="p-4 sm:p-5 font-black text-emerald-300 bg-emerald-500/5">Genuine Love ✅</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { bomb: "Extremely fast — intense from the start", love: "Natural pace — builds gradually over time" },
                      { bomb: "Pressure to commit and reciprocate", love: "Respects your timing and boundaries" },
                      { bomb: "Creates dependency and loss of self", love: "Encourages independence and personal growth" },
                      { bomb: "Control disguised as caring", love: "Trust that allows freedom" },
                      { bomb: "Emotional intensity that feels destabilizing", love: "Emotional stability that feels safe" },
                      { bomb: "Idealizes you as 'perfect' — unsustainable expectations", love: "Loves you as a complete person, flaws included" },
                      { bomb: "Isolates you from friends and family", love: "Supports and encourages your other relationships" },
                      { bomb: "Conditional affection based on compliance", love: "Unconditional support through challenges" },
                      { bomb: "Feels overwhelming and confusing", love: "Feels secure and clarifying" },
                      { bomb: "Attention comes with strings attached", love: "Affection is freely given without expectation" },
                      { bomb: "Makes you question your own judgment", love: "Helps you trust your instincts" },
                      { bomb: "Pattern of idealization, devaluation, discard", love: "Consistent, reliable, and predictable" },
                      { bomb: "Designed to fill their emotional needs", love: "Shared mutual care and respect" },
                    ].map((row, i) => (
                      <tr key={i} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}>
                        <td className="p-4 sm:p-5 text-rose-400/80 font-medium">{row.bomb}</td>
                        <td className="p-4 sm:p-5 text-emerald-300/80 font-medium">{row.love}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Why People Love Bomb ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Why People Love Bomb
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  <strong>Insecurity and Low Self-Esteem.</strong> Some individuals use love bombing as a way to secure validation and boost their own self-worth. By overwhelming a partner with affection and attention, they seek constant reassurance that they are loved, valued, and wanted. The partner's positive response temporarily alleviates their deep-seated insecurity. However, this external validation is unsustainable—the love bomber needs increasing amounts of attention and affirmation to maintain their self-esteem, leading to escalating demands on their partner. When the partner inevitably cannot meet these unrealistic needs, the love bomber may become resentful, withdrawn, or controlling.
                </p>
                <p>
                  <strong>Attachment Styles.</strong> Attachment theory provides valuable insight into why people engage in love bombing. Individuals with anxious attachment styles may use intense affection as a strategy to quickly secure commitment and prevent abandonment. Their fear of being alone or rejected drives them to accelerate relationship progression. On the other end, individuals with avoidant attachment may use love bombing to rapidly hook a partner, then withdraw when the relationship becomes too close—creating the push-pull dynamic characteristic of love bombing cycles. Understanding your own and your partner's attachment styles can help you recognize and address these patterns.
                </p>
                <p>
                  <strong>Manipulation and Control.</strong> For some, love bombing is a deliberate manipulation tactic used to gain control over another person. This is particularly common in individuals with narcissistic, antisocial, or borderline personality traits. The love bomber intentionally creates emotional dependency so that their partner becomes easier to control, isolate, and exploit. These individuals often lack genuine empathy and view relationships as power dynamics rather than partnerships. Their love bombing is calculated—a means to an end. Recognizing the intentional nature of this manipulation is crucial for breaking free from it.
                </p>
                <p>
                  <strong>Need for Validation.</strong> Some people love bomb because they have an insatiable need for external validation. The intensity of the pursuit and the partner's positive response provides a temporary sense of worth and significance. However, this validation is addictive and short-lived. Once the partner is secured, the high fades, and the love bomber may begin seeking new sources of validation—leading to the devaluation phase. This pattern is common in narcissistic individuals who require constant admiration to maintain their self-image. The partner is valued not as a person, but as a source of narcissistic supply.
                </p>
                <p>
                  <strong>Learned Behavior.</strong> Love bombing can also be a learned behavior from past relationships or family dynamics. Someone who grew up in an environment where love was conditional, intense, or chaotic may replicate these patterns in their adult relationships. They may genuinely believe that extreme displays of affection are normal or necessary for love. They may not be consciously trying to manipulate—they may simply lack the skills for healthy, gradual relationship-building. In these cases, education, self-awareness, and therapy can help individuals learn healthier relationship patterns.
                </p>
                <p>
                  <strong>Unresolved Trauma.</strong> Unresolved trauma can drive love bombing behaviors. Individuals who have experienced abandonment, betrayal, or emotional neglect may use intense affection to prevent perceived threats of abandonment. Their love bombing is driven by fear rather than genuine love. The rapid attachment serves as a protective mechanism—by securing commitment quickly, they attempt to prevent the pain of potential loss. However, this strategy backfires, as the intense pressure often drives partners away or creates the very abandonment they fear. Healing from trauma is essential for developing secure, healthy relationship patterns.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Can Love Bombing Be Unintentional ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Can Love Bombing Be Unintentional?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Yes, love bombing can be unintentional in certain circumstances. While the term is often associated with deliberate manipulation, some individuals engage in love bombing behaviors without conscious intent to control or exploit. Understanding the distinction between intentional and unintentional love bombing is important for evaluating relationship dynamics and determining appropriate responses.
                </p>
                <p>
                  <strong>Personality and Temperament.</strong> Some people are naturally effusive, enthusiastic, and intense in their emotional expressions. They may shower a new partner with affection because that is simply how they express interest and excitement. These individuals may not be trying to manipulate—they may genuinely feel overwhelming emotions that they express openly. However, even unintentional love bombing can create problems in a relationship. The intensity can overwhelm a partner, create unrealistic expectations, and establish patterns that are difficult to maintain long-term. The key is to recognize the impact of these behaviors, regardless of intent.
                </p>
                <p>
                  <strong>Lack of Relationship Experience.</strong> People with limited relationship experience may not understand healthy relationship pacing. They may believe that intense, immediate affection is how love is supposed to begin—influenced by romantic movies, social media, or cultural narratives about "love at first sight." Without experience to guide them, they may unknowingly replicate love bombing patterns. In these cases, honest communication and education about healthy relationships can help both partners establish more balanced dynamics. A partner who is open to feedback and willing to adjust their behavior is unlikely to have malicious intent.
                </p>
                <p>
                  <strong>Cultural and Family Influences.</strong> Cultural background and family dynamics can shape what people consider normal in romantic relationships. In some cultures, rapid commitment, intense public displays of affection, and family involvement from the very beginning are accepted norms. What appears as love bombing in one cultural context may be considered normal courtship in another. Understanding cultural context is important when evaluating relationship behaviors. However, even culturally influenced behaviors can become problematic if they don't align with both partners' needs and boundaries.
                </p>
                <p>
                  <strong>Intent vs. Impact.</strong> Whether love bombing is intentional or unintentional, the impact on the recipient can be similar. Unintentional love bombing can still create pressure, overwhelm, and difficulty maintaining boundaries. The recipient may feel guilty for not matching the intensity, confused by the rapid pace, or worried about hurting their partner's feelings by asking for space. Recognizing the impact of these behaviors—regardless of intent—is crucial for maintaining your emotional well-being. Communication about your needs and boundaries is important in both intentional and unintentional cases.
                </p>
                <p>
                  <strong>How to Respond to Unintentional Love Bombing.</strong> If you believe your partner's love bombing is unintentional, honest and compassionate communication is key. Express appreciation for their affection while explaining your need for a slower pace and more balanced connection. Pay attention to how they respond—a partner who respects your boundaries and adjusts their behavior is demonstrating genuine care. A partner who becomes defensive, dismissive, or escalates the intensity may have less innocent intentions. Trust your instincts and observe actions over words.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Happens After Love Bombing ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-rose-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Happens After Love Bombing?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  The aftermath of love bombing is often confusing, painful, and destabilizing. Understanding what typically happens after the love bombing phase is essential for recognizing patterns and protecting yourself from further harm. While experiences vary, there are common trajectories that love bombing relationships follow.
                </p>
                <p>
                  <strong>Devaluation.</strong> The most common phase following love bombing is devaluation. The intense affection that characterized the beginning of the relationship gradually or suddenly shifts to criticism, withdrawal, and emotional distance. The same qualities that were once praised—your independence, your friendships, your personality—may become targets of criticism. You may feel like you're walking on eggshells, trying to recapture the initial romance. This devaluation is deeply confusing because you remember how wonderful things were. The contrast between the idealization and devaluation phases creates cognitive dissonance that makes it hard to trust your own judgment.
                </p>
                <p>
                  <strong>Emotional Withdrawal and Abandonment.</strong> After establishing emotional dependency, the love bomber may withdraw affection as a form of control. They become distant, cold, or unavailable, leaving you confused and desperate to restore the connection. This withdrawal can manifest as the silent treatment, reduced communication, canceled plans, or emotional unavailability. The withdrawal triggers anxiety and insecurity because you've become accustomed to constant attention and validation. You may find yourself chasing their approval, sacrificing your own needs in an attempt to return to the initial intensity.
                </p>
                <p>
                  <strong>Emotional Confusion and Self-Doubt.</strong> One of the most damaging effects of love bombing is the deep emotional confusion it creates. You may find yourself questioning your own perceptions, judgment, and reality. You wonder: "Was it all a lie?" "Did I do something wrong?" "Am I too sensitive?" This confusion is a natural response to the dramatic shift from idealization to devaluation. The love bomber may gaslight you by denying the intensity of the early stage or claiming you misread their intentions. This erodes your trust in yourself and makes you more dependent on your partner's version of reality.
                </p>
                <p>
                  <strong>Relationship Imbalance.</strong> After love bombing, relationships often settle into a fundamentally imbalanced dynamic. One partner has significantly more power, while the other is emotionally invested and desperate for approval. The love bomber may set the terms of the relationship—when you see each other, how you communicate, what you can and cannot do. Your needs, boundaries, and preferences become secondary to their demands. This imbalance is not a healthy partnership; it's a power dynamic that benefits one person at the expense of the other's emotional well-being.
                </p>
                <p>
                  <strong>The Cycle of Intermittent Reinforcement.</strong> In some cases, the love bombing doesn't completely end—it reappears intermittently. The love bomber may alternate between affection and withdrawal, creating a cycle of intermittent reinforcement. This pattern is particularly damaging because it creates a trauma bond—a powerful emotional attachment formed through cycles of reward and punishment. The intermittent affection gives you hope that the early magic can return, keeping you invested in the relationship even when it's mostly painful. Breaking this cycle requires recognizing the pattern and making a conscious decision to prioritize your well-being.
                </p>
                <p>
                  <strong>Healing and Recovery.</strong> Recovery from love bombing is possible, but it takes time and intentional effort. The first step is recognizing what happened and understanding that it was not your fault. The love bombing was about the other person's need for control, not about your worth or lovability. Rebuilding self-trust, reconnecting with your own judgment, and re-establishing relationships with friends and family are important parts of the healing process. Professional support from a therapist who understands manipulation and trauma can be invaluable. With time and support, you can heal, learn to trust yourself again, and build healthier relationships in the future.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Respond To Love Bombing ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How To Respond To Love Bombing
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  If you recognize signs of love bombing in your relationship, taking action is important for protecting your emotional well-being. Here are practical steps you can take to respond to love bombing, whether it's happening now or you're recovering from a past experience.
                </p>
                <p>
                  <strong>1. Slow Down the Relationship.</strong> Take a deliberate step back from the intensity of the relationship. Resist pressure for rapid commitment, daily communication, or constant togetherness. Give yourself time and space to evaluate the relationship objectively. A healthy partner will respect your need for a slower pace. A love bomber may react with increased intensity, guilt-tripping, or withdrawal—pay close attention to their response. Your willingness to slow down is a powerful test of the relationship's foundation.
                </p>
                <p>
                  <strong>2. Set and Maintain Clear Boundaries.</strong> Boundaries are essential for protecting yourself from love bombing. Communicate your limits clearly—how often you're available to communicate, what kind of gifts you're comfortable accepting, how quickly you want the relationship to progress. Be prepared to enforce these boundaries consistently. A partner who respects your boundaries is showing genuine care. A partner who pushes against them is demonstrating control tendencies. Your boundaries are not negotiable.
                </p>
                <p>
                  <strong>3. Maintain Your Support Network.</strong> Love bombing often involves isolation from friends and family. Actively maintain and strengthen your relationships outside of the romantic partnership. Spend time with friends, stay connected with family, and nurture your independent interests. A healthy partner will support these connections. Isolation is a red flag that should never be ignored. Your support network provides perspective, validation, and protection against manipulation.
                </p>
                <p>
                  <strong>4. Trust Your Instincts.</strong> If something feels off, trust that feeling. Your intuition is a powerful guide in evaluating relationship health. Pay attention to how you feel after interacting with your partner—do you feel energized, peaceful, and secure, or anxious, confused, and drained? Your emotional state is valuable data. Don't dismiss your concerns as overreacting or being too sensitive. Your feelings are valid and deserve attention.
                </p>
                <p>
                  <strong>5. Seek Outside Perspective.</strong> Talk to trusted friends, family members, or a therapist about your concerns. People who care about you and are not emotionally invested in the relationship can often see patterns you might miss. External perspective is invaluable for recognizing manipulation and making informed decisions. A therapist who specializes in relationship dynamics or emotional abuse can provide professional guidance and support. You don't have to navigate this alone.
                </p>
                <p>
                  <strong>6. Be Prepared to Walk Away.</strong> The most important response to love bombing is willingness to leave if the pattern continues or escalates. Your safety, well-being, and emotional health must come first. No intensity of affection, no amount of gifts, and no promises of future happiness justify staying in a relationship that is harmful. If your partner cannot respect your boundaries, slow down, and build a healthy relationship, you have every right to leave. Leaving is not failure—it's self-protection.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Healthy Relationship Signs ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Healthy Relationship Signs
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Recognizing the signs of a healthy relationship is just as important as recognizing warning signs. Healthy relationships provide a foundation of safety, respect, trust, and mutual growth. While no relationship is perfect, these signs indicate a strong foundation that can weather challenges and grow stronger over time.
                </p>
                <p>
                  <strong>Balanced and Natural Pace.</strong> Healthy relationships develop at a natural, mutually comfortable pace. Both partners feel good about the speed of progression. There's no pressure to commit, move in together, get married, or define the relationship before both partners are ready. The relationship deepens gradually as trust builds and genuine connection develops. You have time to really get to know each other—flaws, quirks, and all—before making significant commitments. This natural pace allows the relationship to build on a solid foundation of genuine understanding rather than intense chemistry alone.
                </p>
                <p>
                  <strong>Respect for Boundaries.</strong> In a healthy relationship, boundaries are respected without question. You can say no to anything—a date, a request, physical intimacy, or sharing personal information—without fear of punishment, guilt, or withdrawal. Your partner listens when you express your limits and adjusts their behavior accordingly. They don't push, manipulate, or test your boundaries. They understand that boundaries are not rejection but essential guidelines for a respectful partnership. Boundary respect is a non-negotiable foundation of healthy love.
                </p>
                <p>
                  <strong>Trust and Security.</strong> Trust is the default in a healthy relationship. You don't feel the need to check your partner's phone, monitor their social media, or question their whereabouts. Your partner is consistent, reliable, and transparent. They tell you the truth even when it's difficult. You feel secure in the relationship, confident in your partner's commitment, and free from constant anxiety about the relationship's status. Trust creates the safety that allows true intimacy to flourish.
                </p>
                <p>
                  <strong>Emotional Safety.</strong> Healthy relationships provide emotional safety—you can express your true feelings, thoughts, and concerns without fear of ridicule, dismissal, or punishment. Your partner listens to understand, not to judge or counter. They validate your emotions even when they don't fully understand them. You don't have to walk on eggshells or carefully curate what you share. Emotional safety allows both partners to be fully themselves, creating the conditions for genuine intimacy and connection.
                </p>
                <p>
                  <strong>Independence and Interdependence.</strong> Healthy relationships balance independence and connection. Both partners maintain their own identities, friendships, hobbies, and goals while building a life together. You have time apart without guilt, separate interests that you pursue, and friends who are yours alone. Your partner celebrates your independence rather than resenting it. At the same time, you genuinely enjoy each other's company and build shared experiences. This balance of independence and togetherness is the hallmark of secure, mature love.
                </p>
                <p>
                  <strong>Consistent and Stable Affection.</strong> In healthy relationships, affection is consistent and stable—not intense one day and cold the next. Your partner's love doesn't fluctuate based on your compliance or their mood. You can count on them to be warm, caring, and present. Affection is freely given without strings attached. You don't have to earn love through specific behaviors or worry about it being withdrawn. This consistency creates a secure foundation that allows both partners to relax into the relationship and grow together.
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
                  Discover more relationship tools to assess your connection, identify patterns, and build healthier partnerships.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/love-tools/red-flag-test"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Red Flag Test
                  </a>
                  <a
                    href="/love-tools/love-language-quiz"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
                    Love Language Quiz
                  </a>
                  <a
                    href="/love-tools/relationship-compatibility-test"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" />
                    Relationship Compatibility
                  </a>
                  <a
                    href="/love-tools/soulmate-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Star className="w-4 h-4" />
                    Soulmate Calculator
                  </a>
                  <a
                    href="/love-games/love-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
                    Love Calculator
                  </a>
                  <a
                    href="/love-games/couple-quiz"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
                    Couple Quiz
                  </a>
                  <a
                    href="/love-tools/zodiac-compatibility-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Gem className="w-4 h-4" />
                    Zodiac Compatibility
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