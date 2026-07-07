"use client";

import { useState, useRef, useEffect, useMemo, useCallback, type ReactNode } from "react";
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
  Lightbulb,
  Info,
  HelpCircle,
  Award,
  ThumbsUp,
  ExternalLink,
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

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isRedFlag: boolean;
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  // Category 1: Relationship Speed (Q1-Q4)
  {
    id: 1,
    category: "relationshipSpeed",
    text: "Did your partner express strong romantic feelings within the first few weeks of meeting?",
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
    text: "Did they discuss marriage, moving in together, or forever plans within the first month?",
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
    text: "Did the relationship progress from meeting to serious commitment in less than a month?",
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
    text: "Did they say 'I love you' before truly knowing you as a person?",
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
    text: "Do they text or call you constantly throughout the day, expecting immediate replies?",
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
    text: "Do they become upset, anxious, or accusatory when you don't respond quickly?",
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
    text: "Do they overwhelm you with constant compliments, praise, or declarations of love?",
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
    text: "Do they expect you to be available for them at all times, day or night?",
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
    text: "Do they shower you with gifts, surprises, or expensive gestures early in the relationship?",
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
    text: "Do their gifts or gestures make you feel pressured, obligated, or indebted?",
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
    text: "Do they use grand romantic gestures to apologize, avoid conflict, or manipulate outcomes?",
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
    text: "Do they discourage you from spending time with friends or family?",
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
    text: "Do they make you feel guilty for wanting personal space or time alone?",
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
    text: "Do they say they 'can't function' or 'can't be happy' without you?",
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
    text: "Do they insist 'We're meant to be' or 'We're soulmates' before truly knowing each other?",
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
    text: "Do they use emotional pleas, guilt trips, or dramatic reactions to get their way?",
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
    text: "Do they make you feel responsible for managing their emotional state or happiness?",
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
    text: "Do they respect your personal boundaries and limits without question?",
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
    text: "Can you say no to them comfortably without fearing a negative reaction?",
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
    text: "Do they accept it gracefully when you need personal time or space?",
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
    text: "Do they get jealous or suspicious when you spend time with other people?",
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
    text: "Do they monitor your social media activity, messages, or phone usage?",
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
    text: "Do they try to influence what you wear, how you look, or who you see?",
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
    text: "Do they expect you to check in or report your whereabouts constantly?",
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
  topStrengths: string[];
  highestRisks: string[];
  immediateSteps: string[];
  healthTips: string[];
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
      categoryMax[q.category] += 5;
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

  // Identify top 2 strengths (lowest concerns)
  const categoriesSorted = [...CATEGORIES].sort((a, b) => {
    // For boundaries, lower = worse (reverse scored). For others, lower = better.
    const aVal = a.id === "boundaries" ? categoryPercentages[a.id] : 100 - categoryPercentages[a.id];
    const bVal = b.id === "boundaries" ? categoryPercentages[b.id] : 100 - categoryPercentages[b.id];
    return bVal - aVal;
  });

  const topStrengths: string[] = [];
  const highestRisks: string[] = [];
  categoriesSorted.slice(0, 2).forEach((c) => {
    if (c.id === "boundaries" && categoryPercentages.boundaries >= 60) {
      topStrengths.push(`✓ Strong boundaries — you maintain personal limits effectively`);
    } else if (categoryPercentages[c.id] < 30) {
      topStrengths.push(`✓ Low concern in ${c.label.toLowerCase()}`);
    }
  });
  categoriesSorted.slice(-2)[0] && (() => {
    const worst = categoriesSorted[categoriesSorted.length - 1];
    if (worst.id === "boundaries" && categoryPercentages.boundaries < 50) {
      highestRisks.push(`⚠ Weakest area: Boundaries — difficulty maintaining limits`);
    } else if (categoryPercentages[worst.id] > 50) {
      highestRisks.push(`⚠ Highest risk: ${worst.label} (${categoryPercentages[worst.id]}%)`);
    }
  })();
  const secondWorst = categoriesSorted[categoriesSorted.length - 2];
  if (secondWorst && categoryPercentages[secondWorst.id] > 50 && secondWorst.id !== categoriesSorted[categoriesSorted.length - 1].id) {
    highestRisks.push(`⚠ Elevated concern: ${secondWorst.label}`);
  }

  if (topStrengths.length === 0) topStrengths.push("✓ You are taking the first step by evaluating your relationship");
  if (highestRisks.length === 0) highestRisks.push("✓ No elevated risk areas detected");

  // Green flags
  const greenFlags: string[] = [];
  if (categoryPercentages.boundaries >= 80) greenFlags.push("✓ Strong personal boundaries maintained");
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

  // Red flags
  const redFlags: string[] = [];
  if (categoryPercentages.relationshipSpeed >= 60) redFlags.push("⚠ Rapid emotional attachment");
  if (categoryPercentages.dependency >= 60) redFlags.push("⚠ Excessive dependence patterns");
  if (categoryPercentages.boundaries < 60) redFlags.push("⚠ Boundary challenges present");
  if (categoryPercentages.emotionalPressure >= 60) redFlags.push("⚠ Emotional pressure tactics used");
  if (categoryPercentages.control >= 60) redFlags.push("⚠ Controlling tendencies detected");
  if (categoryPercentages.excessiveAttention >= 60) redFlags.push("⚠ Overwhelming attention patterns");
  if (categoryPercentages.giftsGestures >= 60) redFlags.push("⚠ Obligatory gift-giving patterns");
  if (redFlags.length === 0 && percentage > 30) {
    redFlags.push("⚠ Some early intensity detected");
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

  // Immediate next steps
  const immediateSteps: string[] = [];
  immediateSteps.push("Trust your instincts — if something feels off, it deserves attention");
  if (categoryPercentages.relationshipSpeed >= 40) immediateSteps.push("Intentionally slow down the relationship pace");
  if (categoryPercentages.boundaries < 70) immediateSteps.push("Write down your personal boundaries and communicate them clearly");
  if (categoryPercentages.dependency >= 40) immediateSteps.push("Reconnect with friends, hobbies, and activities outside the relationship");
  if (categoryPercentages.control >= 40) immediateSteps.push("Notice and name controlling behaviors as they arise");
  if (categoryPercentages.emotionalPressure >= 40) immediateSteps.push("Practice saying 'I need time to think' before responding to pressure");
  if (categoryPercentages.excessiveAttention >= 40) immediateSteps.push("Set clear communication expectations (response times, availability)");
  if (immediateSteps.length < 3) immediateSteps.push("Continue building healthy communication habits");
  if (immediateSteps.length < 4) immediateSteps.push("Celebrate the positive aspects of your relationship");

  // Healthy relationship tips
  const healthTips: string[] = [
    "Healthy love grows gradually — intensity is not the same as intimacy",
    "Respect for boundaries is non-negotiable in any healthy relationship",
    "You should never feel responsible for your partner's emotional state",
    "A partner who truly loves you supports your independence",
    "Trust is built through consistent actions, not grand gestures",
    "Communication should feel safe, not like walking on eggshells",
  ];

  // Professional help recommendation
  const professionalHelp = redFlags.length > 2 || riskLevel === "strongIndicators" || riskLevel === "potentialLoveBombing";

  return {
    totalScore,
    percentage,
    categoryScores,
    categoryPercentages,
    riskLevel,
    greenFlags,
    redFlags,
    advice,
    topStrengths,
    highestRisks,
    immediateSteps,
    healthTips,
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

/* ---------- QUICK ANSWER / FEATURED SNIPPET ---------- */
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

/* ---------- MAIN PAGE ---------- */
export default function LoveBombingTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);
  const questionsRef = useRef<HTMLDivElement>(null);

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
    setShowAllCategories(false);
  }, []);

  const shareResult = useCallback(async () => {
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
  }, [results]);

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const getQuestionsAnswered = useCallback(() => Object.keys(answers).length, [answers]);

  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  // Memoize results for performance
  const memoizedResults = useMemo(() => results, [results]);

  // FAQ Data for inline display and structured data
  const FAQ_DATA = useMemo(() => [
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
  ], []);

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
              "Take the free LoveVerse Love Bombing Test to identify if you're experiencing love bombing. Detect manipulation patterns, unhealthy intensity, and emotional red flags early.",
            url: "https://myloveverse.com/love-tools/love-bombing-test",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: {
              "@type": "Organization",
              name: "LoveVerse Editorial Team",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "LoveVerse",
            url: "https://myloveverse.com",
            logo: "https://myloveverse.com/logo.png",
            description: "Premium relationship tools, assessments, and advice for building healthy, lasting love.",
          }),
        }}
      />
      <main className="relative overflow-hidden min-h-screen text-white" style={{ background: "radial-gradient(circle at top,#0a1628 0%,#111827 35%,#020617 100%)" }}>
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20 fill-amber-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Crown className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow hidden sm:block" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />
                Relationship Psychology Assessment
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[28px] xs:text-[32px] sm:text-[60px] lg:text-[80px] xl:text-[100px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Are You Being
                <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-1 sm:mt-2">
                  Love Bombed?
                </span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Discover whether intense affection,
                rapid relationship progression,
                or emotional pressure may indicate
                love bombing behavior.
              </p>
            </div>

            {/* PREMIUM HERO CARD - GLASSMORPHISM */}
            <div className="max-w-[1400px] xs:max-w-[1400px] sm:max-w-sm mx-auto mb-6 sm:mb-12">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-4 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                </div>
                <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-6">
                    ━━━━━━━━━━━━━━━━━━━
                  </p>

                  <div className="text-amber-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 sm:mb-3">
                    Love Bombing Risk
                  </div>

                  <p className="text-[32px] xs:text-[40px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    82%
                  </p>

                  <p className="text-sm sm:text-lg leading-none font-black text-orange-400 mt-1.5 sm:mt-3 mb-1 sm:mb-2">
                    Moderate Risk
                  </p>

                  <p className="text-white/40 text-[10px] sm:text-sm font-medium mb-3 sm:mb-6">
                    Potential Love Bombing Patterns
                  </p>

                  <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                    ━━━━━━━━━━━━━━━━━━━
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- INTRO CARD: What Is Love Bombing ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="max-w-7xl mx-auto text-center">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-pink-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Heart className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-4 sm:mb-6">
                  What Is{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Bombing?
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-7xl mx-auto font-medium mb-3 sm:mb-4 px-2 sm:px-0">
                  Love bombing is a pattern of excessive attention,
                  affection, gifts, and emotional intensity designed
                  to create rapid attachment and dependency.
                </p>
                <p className="text-white/40 text-[13px] sm:text-[15px] leading-relaxed max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Not all intense romance is unhealthy.
                  This assessment helps identify potential warning signs.
                </p>
                <div className="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-rose-300">◇</span> 25 Questions</span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-amber-300">◇</span> 7 Categories</span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2"><span className="text-fuchsia-300">◇</span> 3 Minutes</span>
                </div>

                {/* EEAT: About This Assessment */}
                <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-white/[0.06]">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-white/30 text-[10px] sm:text-xs font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Info className="w-3 h-3" />
                      Updated: July 2026
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      LoveVerse Editorial Team
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ThumbsUp className="w-3 h-3" />
                      50,000+ Users
                    </span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-white/20 text-[10px] sm:text-[11px] leading-relaxed max-w-3xl mx-auto">
                    This assessment is for educational purposes only. It is not a psychological diagnosis, medical evaluation, or substitute for professional therapy. If you are in immediate danger, contact emergency services.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" ref={questionsRef}>
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                /* ---------- RESULTS ---------- */
                <div ref={resultRef} className="space-y-6 sm:space-y-10">
                  {/* MAIN SCORE */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                      <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                      Your Love Bombing Risk Score
                    </div>
                    <div className="mb-3 sm:mb-4 scale-[0.85] sm:scale-100 origin-top">
                      <CircularMeter
                        percentage={results.percentage}
                        color="#f472b6"
                        size={160}
                      />
                    </div>
                    <div className="inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                      <h3 className="text-[18px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                        {riskInfo?.label}
                      </h3>
                    </div>
                    <p className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-[11px] sm:text-sm mb-2 sm:mb-4"
                      style={{
                        backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                        border: `1px solid ${results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`,
                        color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171",
                      }}
                      role="status"
                    >
                      {results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? (
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                      ) : (
                        <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4" />
                      )}
                      {riskInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-md mx-auto font-medium mt-1 sm:mt-2 px-2 sm:px-0">
                      {riskInfo?.description}
                    </p>
                  </div>

                  {/* RELATIONSHIP HEALTH SUMMARY */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />
                        Relationship Health Summary
                      </div>
                    </div>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed max-w-7xl mx-auto text-center font-medium px-2 sm:px-0">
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

                  {/* TOP STRENGTHS & HIGHEST RISKS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <GlassCard className="p-4 sm:p-6" glowColor="from-emerald-500/10 via-transparent to-transparent">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                        <h3 className="text-white/80 text-xs sm:text-sm font-black uppercase tracking-wider">Top Strengths</h3>
                      </div>
                      <ul className="space-y-2">
                        {results.topStrengths.map((s, i) => (
                          <li key={i} className="text-white/50 text-[11px] sm:text-xs leading-relaxed flex items-start gap-1.5">
                            <span className="text-emerald-400 shrink-0 mt-0.5">✓</span>
                            {s.replace("✓ ", "")}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                    <GlassCard className="p-4 sm:p-6" glowColor="from-rose-500/10 via-transparent to-transparent">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400" />
                        <h3 className="text-white/80 text-xs sm:text-sm font-black uppercase tracking-wider">Highest Risk Areas</h3>
                      </div>
                      <ul className="space-y-2">
                        {results.highestRisks.map((r, i) => (
                          <li key={i} className="text-white/50 text-[11px] sm:text-xs leading-relaxed flex items-start gap-1.5">
                            <span className="text-rose-400 shrink-0 mt-0.5">!</span>
                            {r.replace("⚠ ", "")}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </div>

                  {/* BREAKDOWN CARDS */}
                  <div>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                        Category Breakdown
                      </div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {CATEGORIES.map((cat) => (
                        <AnimatedBar
                          key={cat.id}
                          label={cat.enhancedLabel}
                          value={results.categoryPercentages[cat.id]}
                          color={cat.color}
                          icon={cat.icon}
                        />
                      ))}
                    </div>
                  </div>

                  {/* GREEN FLAGS */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                        Green Flags
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.greenFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                            <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                          </span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{flag}</span>
                        </div>
                      ))}
                      {results.greenFlags.length === 0 && (
                        <p className="text-white/40 text-xs sm:text-sm col-span-1 sm:col-span-2 text-center py-3 sm:py-4">
                          No significant green flags identified. Consider focusing on building healthy patterns.
                        </p>
                      )}
                    </div>
                  </GlassCard>

                  {/* POTENTIAL WARNING SIGNS */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4" />
                        Potential Warning Signs
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.redFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-rose-500/5 border border-rose-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400" />
                          </span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{flag}</span>
                        </div>
                      ))}
                      {results.redFlags.length === 0 && (
                        <p className="text-white/40 text-xs sm:text-sm col-span-1 sm:col-span-2 text-center py-3 sm:py-4">
                          No significant warning signs detected. Your relationship shows healthy patterns.
                        </p>
                      )}
                    </div>
                  </GlassCard>

                  {/* IMMEDIATE NEXT STEPS */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                        Immediate Next Steps
                      </div>
                    </div>
                    <ol className="space-y-2 sm:space-y-3">
                      {results.immediateSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{step}</span>
                        </li>
                      ))}
                    </ol>
                    {results.professionalHelp && (
                      <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                        <div className="flex items-start gap-2 sm:gap-3">
                          <ShieldAlert className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0 mt-0.5" />
                          <p className="text-rose-300/80 text-[11px] sm:text-xs font-medium leading-relaxed">
                            <strong>Professional Support May Help:</strong> Your results suggest that speaking with a licensed therapist or counselor could provide valuable support. You deserve healthy, respectful relationships.
                          </p>
                        </div>
                      </div>
                    )}
                  </GlassCard>

                  {/* HEALTHY RELATIONSHIP TIPS */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-emerald-500/8 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                        Healthy Relationship Tips
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.healthTips.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                          <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* PERSONALIZED ADVICE */}
                  <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />
                        Personalized Advice
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                      {results.advice.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* ---------- LOVE BOMBING VS GENUINE LOVE ---------- */}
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

                  {/* ---------- RELATIONSHIP HEALTH METER ---------- */}
                  <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/8 via-amber-500/5 to-transparent">
                    <div className="text-center mb-4 sm:mb-8">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
                        Relationship Health Meter
                      </div>
                    </div>
                    <div className="space-y-4 sm:space-y-5">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Relationship Pace</span>
                          <span className="text-white font-black text-[10px] sm:text-xs">{results.categoryPercentages.relationshipSpeed}%</span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${results.categoryPercentages.relationshipSpeed}%`,
                            background: `linear-gradient(90deg, ${results.categoryPercentages.relationshipSpeed <= 25 ? "#34d399" : results.categoryPercentages.relationshipSpeed <= 50 ? "#fbbf24" : "#f87171"}, ${results.categoryPercentages.relationshipSpeed <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${results.categoryPercentages.relationshipSpeed <= 25 ? "rgba(52,211,153,0.3)" : results.categoryPercentages.relationshipSpeed <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Boundaries</span>
                          <span className="text-white font-black text-[10px] sm:text-xs">{results.categoryPercentages.boundaries}%</span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${100 - results.categoryPercentages.boundaries}%`,
                            background: `linear-gradient(90deg, ${(100 - results.categoryPercentages.boundaries) <= 25 ? "#34d399" : (100 - results.categoryPercentages.boundaries) <= 50 ? "#fbbf24" : "#f87171"}, ${(100 - results.categoryPercentages.boundaries) <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${(100 - results.categoryPercentages.boundaries) <= 25 ? "rgba(52,211,153,0.3)" : (100 - results.categoryPercentages.boundaries) <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Trust</span>
                          <span className="text-white font-black text-[10px] sm:text-xs">{100 - Math.min(results.categoryPercentages.control, 100)}%</span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${100 - Math.min(results.categoryPercentages.control, 100)}%`,
                            background: `linear-gradient(90deg, ${(100 - results.categoryPercentages.control) <= 25 ? "#34d399" : (100 - results.categoryPercentages.control) <= 50 ? "#fbbf24" : "#f87171"}, ${(100 - results.categoryPercentages.control) <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${(100 - results.categoryPercentages.control) <= 25 ? "rgba(52,211,153,0.3)" : (100 - results.categoryPercentages.control) <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Independence</span>
                          <span className="text-white font-black text-[10px] sm:text-xs">{100 - Math.min(results.categoryPercentages.dependency, 100)}%</span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                          <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{
                            width: `${100 - Math.min(results.categoryPercentages.dependency, 100)}%`,
                            background: `linear-gradient(90deg, ${(100 - results.categoryPercentages.dependency) <= 25 ? "#34d399" : (100 - results.categoryPercentages.dependency) <= 50 ? "#fbbf24" : "#f87171"}, ${(100 - results.categoryPercentages.dependency) <= 50 ? "#34d399" : "#f87171"})`,
                            boxShadow: `0 0 15px ${(100 - results.categoryPercentages.dependency) <= 25 ? "rgba(52,211,153,0.3)" : (100 - results.categoryPercentages.dependency) <= 50 ? "rgba(251,191,36,0.3)" : "rgba(248,113,113,0.3)"}`,
                          }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Respect</span>
                          <span className="text-white font-black text-[10px] sm:text-xs">{results.categoryPercentages.boundaries}%</span>
                        </div>
                        <div className="w-full h-2.5 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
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
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button
                      onClick={shareResult}
                      className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                      aria-label="Share your love bombing test result"
                    >
                      {copied ? (
                        <>
                          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Share Result
                        </>
                      )}
                    </button>
                    <button
                      onClick={resetQuiz}
                      className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                    >
                      <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Take Test Again
                    </button>
                  </div>

                  {/* ---------- SHARE CARD ---------- */}
                  <GlassCard className="p-5 sm:p-12 text-center" glowColor="from-amber-500/15 via-rose-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-[10px] sm:text-sm font-black tracking-[0.18em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-6">
                      <Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-amber-300 mr-0.5 sm:mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-amber-300 ml-0.5 sm:ml-1" />
                    </p>
                    <p className="text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3">
                      Love Bombing Test
                    </p>
                    <p className="text-[32px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mb-2 sm:mb-4">
                      {results.percentage}%
                    </p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border font-bold text-[11px] sm:text-sm mb-2 sm:mb-4"
                      style={{
                        backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                        borderColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)",
                        color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171",
                      }}
                    >
                      {riskInfo?.subtitle || ""}
                    </div>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                      Relationship Psychology Assessment
                    </p>
                    <p className="text-white/20 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 sm:mt-1">
                      myloveverse.com
                    </p>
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
                    <p className="text-white/50 text-[13px] sm:text-base leading-relaxed max-w-7xl mx-auto px-2 sm:px-0">
                      Answer 25 questions across 7 categories to assess
                      your relationship patterns. Identify potential
                      love bombing behaviors and get personalized insights.
                    </p>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-3 max-w-7xl mx-auto">
                    {CATEGORIES.map((cat) => (
                      <div
                        key={cat.id}
                        className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2 sm:p-3 text-center hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <span className="text-lg sm:text-2xl block mb-0.5 sm:mb-1" aria-hidden="true">{cat.icon}</span>
                        <span className="text-[6px] xs:text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">
                          {cat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-[11px] sm:text-xs font-medium">
                    25 questions · 7 categories · 3 minutes
                  </div>
                  <button
                    onClick={() => setShowIntro(false)}
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"
                    aria-label="Start the love bombing test"
                  >
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                    Start The Test
                  </button>
                </div>
              ) : (
                /* ---------- QUESTIONS ---------- */
                <div>
                  {/* PROGRESS */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                        Question {currentQuestion + 1} of {QUESTIONS.length}
                      </span>
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold">
                        {getQuestionsAnswered()}/{QUESTIONS.length}
                      </span>
                    </div>
                    {/* Category indicator */}
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                      <span className="text-sm sm:text-base" aria-hidden="true">{currentCategory?.icon}</span>
                      <span className="text-white/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                        {currentCategory?.label}
                      </span>
                    </div>
                    <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100} aria-label={`Quiz progress: ${Math.round(progressPercent)}%`}>
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* QUESTION */}
                  <div className="mb-4 sm:mb-6">
                    <h3 className="text-[16px] sm:text-[22px] font-black leading-tight text-center px-2 sm:px-0" tabIndex={-1}>
                      {QUESTIONS[currentQuestion].text}
                    </h3>
                    {QUESTIONS[currentQuestion].isRedFlag && (
                      <div className="flex items-center justify-center gap-1.5 mt-2 sm:mt-3">
                        <AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400/60" aria-hidden="true" />
                        <span className="text-rose-400/60 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                          Love bombing indicator
                        </span>
                      </div>
                    )}
                  </div>

                  {/* OPTIONS */}
                  <div className="space-y-2 sm:space-y-3" role="radiogroup" aria-label="Answer options">
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(opt.score)}
                        className="w-full text-left p-3 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                        role="radio"
                        aria-checked={false}
                      >
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-rose-400/30 group-hover:bg-rose-500/10 transition-all duration-300">
                            <span className="text-xs sm:text-sm font-bold text-white/40 group-hover:text-rose-300 transition-colors duration-300">
                              {idx + 1}
                            </span>
                          </div>
                          <div>
                            <span className="block text-[14px] sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">
                              {opt.text}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* NAVIGATION */}
                  <div className="flex items-center justify-between mt-6 sm:mt-10">
                    <button
                      onClick={handleBack}
                      disabled={currentQuestion === 0}
                      className="px-4 sm:px-6 h-[42px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[10px] sm:text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                      aria-label="Go back to previous question"
                    >
                      Back
                    </button>
                    <span className="text-white/20 text-[11px] sm:text-xs font-medium">
                      {currentQuestion + 1} / {QUESTIONS.length}
                    </span>
                    <div className="w-[60px] sm:w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- AI OVERVIEW: KEY TAKEAWAYS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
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
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">Rapid commitment, overwhelming attention, pressure for exclusivity, isolation from loved ones, and dramatic mood swings between adoration and withdrawal.</p>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <h3 className="text-emerald-300 text-xs sm:text-sm font-black mb-1">Protection Steps</h3>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">Slow down the relationship, set firm boundaries, maintain your independence, trust your instincts, and seek outside perspective when needed.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FEATURED SNIPPETS / QUICK ANSWERS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Quick Answers
              </h2>
              <QuickAnswer
                question="What is love bombing?"
                answer="Love bombing is a manipulation pattern involving excessive attention, affection, gifts, and emotional intensity designed to create rapid attachment and dependency. It often appears early in relationships and can precede controlling or abusive behaviors."
              />
              <QuickAnswer
                question="Is love bombing abuse?"
                answer="Love bombing can be a form of emotional abuse when used as a deliberate manipulation tactic to gain control. It's often the first phase of a cycle that includes idealization, devaluation, and discard."
              />
              <QuickAnswer
                question="Can love bombing be unintentional?"
                answer="Yes. Some people love bomb unintentionally due to attachment issues, insecurity, lack of relationship experience, or cultural norms. However, even unintentional love bombing can create pressure and unhealthy dependency."
              />
              <QuickAnswer
                question="Can love bombing become healthy?"
                answer="Rarely. Relationships built on love bombing may recover if both partners recognize the pattern and commit to rebuilding on a foundation of trust, respect, and genuine connection — often with professional help."
              />
              <QuickAnswer
                question="How do I stop love bombing?"
                answer="Slow down the relationship intentionally. Set clear boundaries about communication, personal space, and commitment pace. Maintain friendships, hobbies, and independence. Seek therapy to understand underlying patterns."
              />
              <QuickAnswer
                question="What are love bombing signs?"
                answer="Overwhelming early affection, constant communication demands, rapid commitment talk, isolating from loved ones, excessive gifts with obligations, jealousy disguised as caring, and dramatic emotional shifts."
              />
            </GlassCard>
          </div>
        </section>

        {/* ---------- EXPERT TIPS & COMMON MYTHS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-rose-500/5 to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Expert Insights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                <ExpertTip tip="Real love builds gradually. If a relationship feels too intense too quickly, pause and give yourself space to evaluate without pressure." />
                <ExpertTip tip="Love bombing is not about how much someone loves you — it's about how much they need to control you. True love frees, it does not imprison." />
                <ExpertTip tip="Recovery from love bombing starts with trusting your own perceptions again. Your feelings are valid indicators, not overreactions." />
                <ExpertTip tip="The healthiest relationships have one thing in common: both partners feel safe to be themselves without fear of losing the other's affection." />
              </div>

              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Common Myths
              </h2>
              <MythBuster
                myth="Love bombing only happens to vulnerable people."
                fact="Love bombing can happen to anyone, regardless of strength, intelligence, or experience. Manipulators are skilled at exploiting universal human needs for love and connection."
              />
              <MythBuster
                myth="If it feels like love, it must be real."
                fact="Intense early affection can feel like love, but genuine love is proven over time through consistent actions, respect for boundaries, and mutual support — not just overwhelming words and gestures."
              />
              <MythBuster
                myth="Only narcissists love bomb."
                fact="While narcissists commonly use love bombing, anyone can engage in these behaviors — including people with anxious attachment, insecurity, or learned patterns from past relationships."
              />
              <MythBuster
                myth="Love bombing only happens to women."
                fact="Anyone can be love bombed regardless of gender. Men are equally susceptible, especially when societal norms discourage them from recognizing or discussing emotional manipulation."
              />
            </GlassCard>
          </div>
        </section>

        {/* ---------- FREQUENTLY MISSED WARNING SIGNS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 flex items-center gap-2">
                <Eye className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />
                Frequently Missed Warning Signs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {[
                  { sign: "Rapid Idealization", detail: "Being called 'perfect' or 'the one' before they truly know you. This sets unrealistic expectations and creates pressure to maintain an impossible standard." },
                  { sign: "Love as a Leverage Tool", detail: "Withholding affection when you don't comply. Watch for patterns where love is given conditionally based on your behavior." },
                  { sign: "Over-Sharing Too Fast", detail: "Sharing intense personal trauma very early to create false intimacy and obligation. This can fast-track emotional bonding before trust is earned." },
                  { sign: "Triangulation", detail: "Comparing you to ex-partners or other potential partners to create insecurity and competition for their approval." },
                  { sign: "Future Faking", detail: "Painting elaborate pictures of a shared future (marriage, travel, home) very early to secure emotional investment without follow-through." },
                  { sign: "Love Rushing After Conflict", detail: "After arguments or disagreements, the love bomber returns with extreme affection rather than addressing the actual issue. This avoids accountability." },
                ].map((item, i) => (
                  <div key={i} className="p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <h3 className="text-rose-300 text-xs sm:text-sm font-black mb-1 flex items-center gap-1.5">
                      <span className="text-lg">⚠</span>
                      {item.sign}
                    </h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- LOVE BOMBING CHECKLIST ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Love Bombing Warning Signs Checklist
              </h2>
              <p className="text-white/50 text-[13px] sm:text-sm leading-relaxed mb-4 sm:mb-6">
                Check off warning signs you've noticed to help identify patterns in your relationship:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                {[
                  "Expressed strong feelings or love within days or weeks",
                  "Rushed commitment (marriage, moving in) very early",
                  "Constant texting, calling, or demands for your attention",
                  "Gets upset or anxious when you don't respond quickly",
                  "Overwhelms you with gifts, surprises, or expensive gestures",
                  "Makes you feel obligated or indebted for their generosity",
                  "Discourages time with friends or family",
                  "Makes you feel guilty for wanting personal space",
                  "Says 'I can't live without you' or similar statements",
                  "Claims you're 'soulmates' or 'meant to be' very early",
                  "Uses guilt, emotional pleas, or dramatic reactions to get their way",
                  "Makes you responsible for their emotional state or happiness",
                  "Shows jealousy or possessiveness about your other relationships",
                  "Monitors your social media, phone, or whereabouts",
                  "Tries to influence what you wear or who you see",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="w-4 h-4 sm:w-5 sm:h-5 rounded border border-white/20 flex items-center justify-center shrink-0" aria-hidden="true">
                      <span className="text-white/20 text-[10px]">□</span>
                    </div>
                    <span className="text-white/50 text-xs sm:text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Is Love Bombing (long) ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                What Is Love Bombing?
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>Love bombing is a psychological manipulation tactic characterized by excessive and overwhelming displays of affection, attention, gifts, and emotional intensity — typically in the early stages of a romantic relationship. The term was popularized by clinical psychologist Dr. Dale Archer, who described it as a pattern of intense attention, praise, and flattery designed to create rapid emotional attachment and dependency. While these behaviors may initially feel flattering, they often serve as a gateway to more controlling and manipulative behaviors.</p>
                <p><strong>Origins and Psychology.</strong> The concept of love bombing has roots in attachment theory and the study of narcissistic personality disorder. Individuals with narcissistic tendencies often employ love bombing as a strategy to quickly secure admiration, control, and emotional supply. The tactic exploits the brain's reward system — the intense affection triggers dopamine, oxytocin, and other feel-good neurotransmitters, creating a powerful emotional bond similar to addiction.</p>
                <p><strong>Narcissistic Love Bombing.</strong> Love bombing is strongly associated with narcissistic personality disorder (NPD), though not everyone who engages in it has NPD. In narcissistic love bombing, the excessive affection is not about genuine love but about securing narcissistic supply — admiration, validation, and control. The cycle involves idealization, devaluation, and discard. Understanding this cycle is crucial for recognizing narcissistic abuse patterns.</p>
                <p><strong>Love Bombing After Narcissism.</strong> Survivors of narcissistic abuse may find love bombing particularly disorienting because it mimics the early intensity they once experienced. Recognizing the pattern is essential for breaking the cycle and choosing relationships built on genuine connection rather than manipulation.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Signs Of Love Bombing ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                15 Signs Of Love Bombing
              </h2>

              {[
                { title: "Excessive Texting and Communication", desc: "One of the most common signs of love bombing is constant, overwhelming communication. Your partner texts or calls you throughout the day, expects immediate responses, and becomes anxious or upset if you don't reply quickly. They want to know what you're doing, who you're with, and what you're thinking at all times. While regular communication is healthy, the volume and intensity associated with love bombing are designed to occupy your attention and create a sense of constant connection that can quickly become suffocating." },
                { title: "Grandiose Romantic Gestures", desc: "Love bombers often deploy extravagant romantic gestures very early — surprise gifts, expensive dinners, elaborate dates, unexpected trips, or public declarations of love. These gestures feel wonderful but carry an implicit expectation of reciprocation, creating a sense of obligation and indebtedness that makes it harder for you to set boundaries." },
                { title: "Rapid Commitment and Future Planning", desc: "A love bomber often rushes commitment at an alarming pace — talking about marriage, moving in together, or building a future within weeks. This rapid progression is designed to lock you into the relationship before you can evaluate whether it's truly healthy." },
                { title: "Intense Jealousy and Possessiveness", desc: "Love bombers often display intense jealousy framed as 'caring.' They may monitor your social media, question your other relationships, and gradually isolate you from your support network. This is not about love — it's about control." },
                { title: "Isolation From Friends and Family", desc: "Isolation is a hallmark of love bombing and emotional manipulation. The love bomber gradually distances you from your support network by monopolizing your time, criticizing your loved ones, or creating conflicts around your relationships with others." },
                { title: "Emotional Dependency and 'You're My Everything'", desc: "Love bombers work quickly to create emotional dependency. They may claim they 'can't live without you' or that their happiness depends entirely on you. This creates a burden where you feel responsible for managing their emotional state." },
                { title: "Love Bombing Examples in Daily Life", desc: "Examples include: sending dozens of texts in an hour, buying expensive gifts within the first week, insisting on meeting your family immediately, declaring love on the second date, proposing trips months in advance, and constant social media tagging." },
                { title: "How Long Does Love Bombing Last?", desc: "Love bombing typically lasts from a few weeks to several months. It depends on how quickly the love bomber feels they have secured emotional control. Once you are emotionally invested, the intensity often shifts to devaluation." },
                { title: "Love Bombing vs Real Love", desc: "Real love develops gradually with mutual respect and allows for space. Love bombing is intense and immediate, creating dependency. Real love encourages independence; love bombing isolates. Real love is consistent; love bombing involves dramatic highs and lows." },
                { title: "How to Stop Love Bombing", desc: "If you recognize love bombing, slow down the relationship intentionally. Set clear boundaries about communication, personal space, and commitment pace. Maintain your friendships and independence. Trust your instincts and seek outside perspective from trusted friends or a therapist." },
              ].map((item, i) => (
                <div key={i} className="mb-4 sm:mb-8 last:mb-0">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl text-rose-400" aria-hidden="true">⚠</span>
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Love Bombing vs Genuine Love ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3 sm:mb-6">
                Love Bombing vs Genuine Love
              </h2>
              <p className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] mb-4 sm:mb-8">
                Understanding the difference between love bombing and genuine romantic love is essential for protecting your emotional health. Below is a comprehensive comparison to help you distinguish between the two.
              </p>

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

        {/* ---------- SEO: Why People Love Bomb ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Why People Love Bomb
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p><strong>Insecurity and Low Self-Esteem.</strong> Some individuals use love bombing to secure validation and boost their own self-worth. By overwhelming a partner with affection, they seek constant reassurance that they are loved and valued. However, this external validation is unsustainable, leading to escalating demands on their partner.</p>
                <p><strong>Attachment Styles.</strong> Individuals with anxious attachment may use intense affection to quickly secure commitment and prevent abandonment. Those with avoidant attachment may use love bombing to rapidly hook a partner, then withdraw — creating the push-pull dynamic characteristic of love bombing cycles.</p>
                <p><strong>Manipulation and Control.</strong> For some, love bombing is a deliberate manipulation tactic to gain control. This is common in individuals with narcissistic, antisocial, or borderline personality traits. The love bomber creates emotional dependency so their partner becomes easier to control, isolate, and exploit.</p>
                <p><strong>Unresolved Trauma.</strong> Unresolved trauma can drive love bombing behaviors. Individuals who have experienced abandonment or emotional neglect may use intense affection to prevent perceived threats of abandonment. Their love bombing is driven by fear rather than genuine love.</p>
                <p><strong>Learned Behavior.</strong> Love bombing can be a learned behavior from past relationships or family dynamics. Someone who grew up where love was conditional, intense, or chaotic may replicate these patterns, genuinely believing extreme displays of affection are normal.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Can Love Bombing Be Unintentional ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Can Love Bombing Be Unintentional?
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>Yes, love bombing can be unintentional. While the term is often associated with deliberate manipulation, some individuals engage in love bombing behaviors without conscious intent to control or exploit. Understanding the distinction is important for evaluating relationship dynamics.</p>
                <p><strong>Personality and Temperament.</strong> Some people are naturally effusive and intense in their emotional expressions. They may shower a new partner with affection because that is simply how they express interest. However, even unintentional love bombing can create problems in a relationship.</p>
                <p><strong>Lack of Relationship Experience.</strong> People with limited relationship experience may not understand healthy pacing. They may believe intense, immediate affection is how love is supposed to begin — influenced by romantic movies, social media, or cultural narratives about "love at first sight."</p>
                <p><strong>Intent vs. Impact.</strong> Whether intentional or unintentional, the impact on the recipient can be similar. Unintentional love bombing can still create pressure, overwhelm, and difficulty maintaining boundaries. The recipient may feel guilty for not matching the intensity or confused by the rapid pace.</p>
                <p><strong>How to Respond to Unintentional Love Bombing.</strong> If you believe your partner's love bombing is unintentional, honest communication is key. Express appreciation while explaining your need for a slower pace. A partner who respects your boundaries demonstrates genuine care.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Happens After Love Bombing ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                What Happens After Love Bombing?
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>The aftermath of love bombing is often confusing and painful. Understanding what typically happens is essential for recognizing patterns and protecting yourself.</p>
                <p><strong>Devaluation.</strong> The most common phase is devaluation. The intense affection shifts to criticism, withdrawal, and emotional distance. The same qualities once praised become targets of criticism. You may feel like you're walking on eggshells, trying to recapture the initial romance.</p>
                <p><strong>Emotional Withdrawal and Abandonment.</strong> After establishing emotional dependency, the love bomber may withdraw affection as a form of control — becoming distant, cold, or unavailable, leaving you confused and desperate to restore the connection.</p>
                <p><strong>The Cycle of Intermittent Reinforcement.</strong> In some cases, love bombing doesn't completely end — it reappears intermittently. The love bomber alternates between affection and withdrawal, creating a trauma bond that is particularly difficult to break.</p>
                <p><strong>Healing and Recovery.</strong> Recovery from love bombing is possible with time and intentional effort. The first step is recognizing what happened and understanding that it was not your fault. Rebuilding self-trust and reconnecting with your support network are essential parts of healing.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Respond To Love Bombing ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                How To Respond To Love Bombing
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>If you recognize signs of love bombing in your relationship, taking action is important for protecting your emotional well-being. Here are practical steps you can take.</p>
                <p><strong>1. Slow Down the Relationship.</strong> Take a deliberate step back from the intensity. Resist pressure for rapid commitment, daily communication, or constant togetherness. Give yourself time and space to evaluate objectively.</p>
                <p><strong>2. Set and Maintain Clear Boundaries.</strong> Communicate your limits clearly — how often you're available, what gifts you're comfortable accepting, how quickly you want the relationship to progress. Enforce these boundaries consistently.</p>
                <p><strong>3. Maintain Your Support Network.</strong> Actively maintain relationships outside the romantic partnership. Spend time with friends, stay connected with family, and nurture your independent interests.</p>
                <p><strong>4. Trust Your Instincts.</strong> If something feels off, trust that feeling. Pay attention to how you feel after interacting — do you feel energized, peaceful, and secure, or anxious, confused, and drained?</p>
                <p><strong>5. Seek Outside Perspective.</strong> Talk to trusted friends, family, or a therapist. People who care about you can often see patterns you might miss. External perspective is invaluable for recognizing manipulation.</p>
                <p><strong>6. Be Prepared to Walk Away.</strong> The most important response is willingness to leave if the pattern continues or escalates. Your safety and well-being must come first. Leaving is not failure — it's self-protection.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Healthy Relationship Signs ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Healthy Relationship Signs
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>Recognizing the signs of a healthy relationship is just as important as recognizing warning signs. Healthy relationships provide a foundation of safety, respect, trust, and mutual growth.</p>
                <p><strong>Balanced and Natural Pace.</strong> Healthy relationships develop at a mutually comfortable pace. Both partners feel good about the speed of progression. There's no pressure to commit before both are ready.</p>
                <p><strong>Respect for Boundaries.</strong> In a healthy relationship, boundaries are respected without question. You can say no without fear of punishment, guilt, or withdrawal. Your partner listens when you express your limits.</p>
                <p><strong>Trust and Security.</strong> Trust is the default. You don't feel the need to check your partner's phone or monitor their activities. Your partner is consistent, reliable, and transparent.</p>
                <p><strong>Emotional Safety.</strong> You can express your true feelings without fear of ridicule, dismissal, or punishment. Your partner listens to understand, not to judge.</p>
                <p><strong>Independence and Interdependence.</strong> Healthy relationships balance independence and connection. Both partners maintain their own identities, friendships, and goals while building a life together.</p>
                <p><strong>Consistent and Stable Affection.</strong> Affection is consistent and stable — not intense one day and cold the next. You don't have to earn love through specific behaviors.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- EEAT: WHEN TO SEEK PROFESSIONAL HELP ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-rose-400" />
                When To Seek Professional Help
              </h2>
              <div className="text-white/50 text-[13px] sm:text-[15px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>While this assessment is a helpful starting point, it is <strong>not a psychological diagnosis or substitute for professional therapy</strong>. If you recognize any of the following, consider reaching out to a licensed mental health professional:</p>
                <ul className="space-y-2 ml-4 sm:ml-6">
                  <li className="flex items-start gap-2">• <span>You feel unsafe, controlled, or afraid in your relationship</span></li>
                  <li className="flex items-start gap-2">• <span>You have experienced physical, emotional, or sexual abuse</span></li>
                  <li className="flex items-start gap-2">• <span>You feel anxious, depressed, or unable to trust your own judgment</span></li>
                  <li className="flex items-start gap-2">• <span>You are being isolated from friends, family, or support systems</span></li>
                  <li className="flex items-start gap-2">• <span>You have repeatedly tried to leave but feel unable to</span></li>
                  <li className="flex items-start gap-2">• <span>You are experiencing trauma bond symptoms — craving the affection of someone who hurts you</span></li>
                  <li className="flex items-start gap-2">• <span>You are concerned about your partner's behavior or your own patterns</span></li>
                </ul>
                <p>If you are in immediate danger, contact emergency services. You deserve relationships that are safe, respectful, and nurturing.</p>
                <div className="mt-4 sm:mt-6 p-4 sm:p-6 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <p className="text-rose-300/80 text-[12px] sm:text-sm font-medium"><strong>Educational Disclaimer:</strong> This love bombing test is for educational and informational purposes only. It is not a diagnostic tool, psychological evaluation, or substitute for professional mental health advice. Results should not be used to diagnose any condition. Always consult a qualified mental health professional for personalized guidance.</p>
                </div>
                <div className="mt-3 p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-white/30 text-[11px] sm:text-xs">
                    <strong>Scoring Methodology:</strong> This assessment measures patterns across 7 categories using a 5-point Likert scale. Scores are calculated as percentages of maximum possible scores per category. Higher percentages indicate stronger patterns associated with love bombing behaviors. The assessment was developed based on established psychological research on relationship manipulation, emotional abuse, and attachment theory.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- INTERNAL LINKS ---------- */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/5 via-rose-500/5 to-transparent">
              <h2 className="text-[20px] sm:text-[28px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                Related Resources
              </h2>
              <p className="text-white/50 text-[13px] sm:text-sm leading-relaxed mb-4 sm:mb-6">
                Continue your relationship health journey with these free LoveVerse tools:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                <a href="/love-tools/red-flag-test" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Red Flag Test</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/love-tools/toxic-relationship-test" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Ban className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Toxic Relationship Test</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/red-flags" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Flag className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Relationship Red Flags</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/green-flags" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Green Flags Guide</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/communication" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Communication Tips</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/trust" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Building Trust</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/boundaries" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Healthy Boundaries</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/breakups" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Breakup Support</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/relationship-advice/jealousy" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Jealousy Guide</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/love-tools/love-percentage-calculator" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-pink-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Love Calculator</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
                <a href="/love-tools/relationship-compatibility-test" className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0" />
                  <span className="text-white/60 text-xs sm:text-sm font-medium group-hover:text-white/80 transition-colors">Compatibility Calculator</span>
                  <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/20 ml-auto" />
                </a>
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
          <div className="max-w-7xl mx-auto">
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
                  <div
                    key={i}
                    className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() =>
                        setOpenFaq(openFaq === i ? null : i)
                      }
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div id={`faq-answer-${i}`} className="px-3 sm:px-6 pb-3 sm:pb-6" role="region" aria-labelledby={`faq-question-${i}`}>
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">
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
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-7xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">
                  Discover more relationship tools to assess your connection, identify patterns, and build healthier partnerships.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                  <a
                    href="/love-tools/red-flag-test"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Red Flag Test
                  </a>
                  <a
                    href="/love-tools/love-language-quiz"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Love Language
                  </a>
                  <a
                    href="/love-tools/relationship-compatibility-test"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Compatibility
                  </a>
                  <a
                    href="/love-tools/soulmate-calculator"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Soulmate Calc
                  </a>
                  <a
                    href="/love-tools/zodiac-compatibility-calculator"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Zodiac
                  </a>
                  <a
                    href="/love-games/love-calculator"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Love Calc
                  </a>
                  <a
                    href="/quotes/relationship-quotes"
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <BookHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Quotes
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