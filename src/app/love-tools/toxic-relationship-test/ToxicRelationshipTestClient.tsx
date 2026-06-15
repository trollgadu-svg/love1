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
  TriangleAlert,
  Frown,
  Smile,
  Lightbulb,
  Swords,
  HeartHandshake,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- CATEGORIES ---------- */
const CATEGORIES = [
  { id: "communication", label: "Communication", color: "#60a5fa", icon: "💬" },
  { id: "respect", label: "Respect", color: "#d946ef", icon: "✨" },
  { id: "trust", label: "Trust", color: "#34d399", icon: "🔒" },
  { id: "control", label: "Control", color: "#f87171", icon: "⚠️" },
  { id: "emotionalHealth", label: "Emotional Health", color: "#f472b6", icon: "💖" },
  { id: "independence", label: "Independence", color: "#fbbf24", icon: "🌟" },
  { id: "conflictResolution", label: "Conflict Resolution", color: "#a78bfa", icon: "🤝" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isToxicFlag: boolean;
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    category: "communication",
    text: "Can you express concerns without fear?",
    isToxicFlag: false,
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
    text: "Does your partner listen respectfully?",
    isToxicFlag: false,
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
    text: "Do you feel heard during important conversations?",
    isToxicFlag: false,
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
    text: "Are you afraid to bring up certain topics?",
    isToxicFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 5,
    category: "respect",
    text: "Do you feel respected during disagreements?",
    isToxicFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 6,
    category: "respect",
    text: "Has your partner insulted or belittled you?",
    isToxicFlag: true,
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
    category: "respect",
    text: "Do you feel valued and appreciated?",
    isToxicFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 8,
    category: "respect",
    text: "Does your partner respect your opinions even when they disagree?",
    isToxicFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 9,
    category: "trust",
    text: "Do you trust each other?",
    isToxicFlag: false,
    options: [
      { text: "Completely", score: 5 },
      { text: "Mostly", score: 4 },
      { text: "Somewhat", score: 3 },
      { text: "Barely", score: 2 },
      { text: "Not at all", score: 1 },
    ],
  },
  {
    id: 10,
    category: "trust",
    text: "Does your partner frequently accuse you without reason?",
    isToxicFlag: true,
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
    category: "trust",
    text: "Do you feel the need to check your partner's activities?",
    isToxicFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 12,
    category: "trust",
    text: "Has your partner been honest about important matters?",
    isToxicFlag: false,
    options: [
      { text: "Completely honest", score: 5 },
      { text: "Mostly honest", score: 4 },
      { text: "Somewhat honest", score: 3 },
      { text: "Not very honest", score: 2 },
      { text: "Deceitful", score: 1 },
    ],
  },
  {
    id: 13,
    category: "control",
    text: "Does your partner try to control who you talk to?",
    isToxicFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 14,
    category: "control",
    text: "Does your partner monitor your phone or social media?",
    isToxicFlag: true,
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
    category: "control",
    text: "Do you feel free to make your own decisions?",
    isToxicFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 16,
    category: "control",
    text: "Does your partner guilt-trip you for spending time apart?",
    isToxicFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 17,
    category: "emotionalHealth",
    text: "Do you feel emotionally safe?",
    isToxicFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 18,
    category: "emotionalHealth",
    text: "Do you often feel anxious after interactions?",
    isToxicFlag: true,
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
    category: "emotionalHealth",
    text: "Are your feelings validated and respected?",
    isToxicFlag: false,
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
    category: "emotionalHealth",
    text: "Do you feel drained or exhausted after being with your partner?",
    isToxicFlag: true,
    options: [
      { text: "Never", score: 5 },
      { text: "Rarely", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Often", score: 2 },
      { text: "Always", score: 1 },
    ],
  },
  {
    id: 21,
    category: "independence",
    text: "Can you maintain friendships outside the relationship?",
    isToxicFlag: false,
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
    isToxicFlag: true,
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
    text: "Does your partner support your personal growth and hobbies?",
    isToxicFlag: false,
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 24,
    category: "conflictResolution",
    text: "How are disagreements handled?",
    isToxicFlag: false,
    options: [
      { text: "Healthy discussion", score: 5 },
      { text: "Need time to cool off", score: 4 },
      { text: "Frequent arguments", score: 3 },
      { text: "Silent treatment", score: 2 },
      { text: "Aggressive behavior", score: 1 },
    ],
  },
  {
    id: 25,
    category: "conflictResolution",
    text: "Can you resolve conflicts without lasting resentment?",
    isToxicFlag: false,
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
  respect: number;
  trust: number;
  control: number;
  emotionalHealth: number;
  independence: number;
  conflictResolution: number;
}

interface Results {
  totalScore: number;
  percentage: number;
  categoryScores: CategoryScores;
  categoryPercentages: CategoryScores;
  riskLevel: "healthy" | "mostlyHealthy" | "moderate" | "toxicPatterns" | "highToxicity";
  healthySigns: string[];
  warningSigns: string[];
  advice: string[];
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = {
    communication: 0,
    respect: 0,
    trust: 0,
    control: 0,
    emotionalHealth: 0,
    independence: 0,
    conflictResolution: 0,
  };
  const categoryMax: CategoryScores = {
    communication: 0,
    respect: 0,
    trust: 0,
    control: 0,
    emotionalHealth: 0,
    independence: 0,
    conflictResolution: 0,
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
  if (percentage >= 90) riskLevel = "healthy";
  else if (percentage >= 75) riskLevel = "mostlyHealthy";
  else if (percentage >= 60) riskLevel = "moderate";
  else if (percentage >= 40) riskLevel = "toxicPatterns";
  else riskLevel = "highToxicity";

  const healthySigns: string[] = [];
  if (categoryPercentages.communication >= 80) healthySigns.push("✓ Shared interests");
  if (categoryPercentages.trust >= 80) healthySigns.push("✓ Emotional connection");
  if (categoryPercentages.respect >= 80) healthySigns.push("✓ Mutual effort");
  if (categoryPercentages.emotionalHealth >= 80) healthySigns.push("✓ Desire to improve");
  if (categoryPercentages.independence >= 80) healthySigns.push("✓ Personal freedom");
  if (categoryPercentages.conflictResolution >= 80) healthySigns.push("✓ Healthy communication");

  if (healthySigns.length === 0) {
    if (categoryPercentages.communication >= 60) healthySigns.push("✓ Some openness");
    if (categoryPercentages.respect >= 60) healthySigns.push("✓ Basic respect");
  }

  const warningSigns: string[] = [];
  if (categoryPercentages.communication < 60) warningSigns.push("⚠ Frequent criticism");
  if (categoryPercentages.trust < 60) warningSigns.push("⚠ Difficulty communicating");
  if (categoryPercentages.respect < 60) warningSigns.push("⚠ Boundary issues");
  if (categoryPercentages.control < 60) warningSigns.push("⚠ Emotional pressure");
  if (categoryPercentages.emotionalHealth < 60) warningSigns.push("⚠ Emotional drain");
  if (categoryPercentages.independence < 60) warningSigns.push("⚠ Loss of autonomy");
  if (categoryPercentages.conflictResolution < 60) warningSigns.push("⚠ Unhealthy conflict");

  const advice: string[] = [];
  if (categoryPercentages.communication < 75) advice.push("Focus on open and honest communication.");
  if (categoryPercentages.trust < 75) advice.push("Set healthy boundaries early.");
  if (categoryPercentages.respect < 75) advice.push("Address disrespectful behaviors directly.");
  if (categoryPercentages.control < 75) advice.push("Discuss concerns before they escalate.");
  if (categoryPercentages.emotionalHealth < 75) advice.push("Prioritize emotional safety and well-being.");
  if (categoryPercentages.independence < 75) advice.push("Maintain your individuality and friendships.");
  if (categoryPercentages.conflictResolution < 75) advice.push("Seek support when needed.");
  if (advice.length === 0) advice.push("Continue nurturing your healthy relationship dynamics.");
  if (warningSigns.length > 2) advice.push("Consider professional relationship counseling.");
  if (riskLevel === "highToxicity" || riskLevel === "toxicPatterns") {
    advice.push("Your safety and well-being come first. Reach out to trusted friends, family, or professionals.");
  }

  return {
    totalScore,
    percentage,
    categoryScores,
    categoryPercentages,
    riskLevel,
    healthySigns,
    warningSigns,
    advice,
  };
}

const RISK_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  healthy: { label: "Healthy Relationship", description: "Your relationship shows positive patterns across all areas. Keep nurturing your connection with mutual respect and care.", subtitle: "Low Risk" },
  mostlyHealthy: { label: "Mostly Healthy", description: "Your relationship is generally healthy with some areas that could benefit from attention and growth.", subtitle: "Low Risk" },
  moderate: { label: "Moderate Concerns", description: "There are notable concerns that need attention. Consider addressing these patterns before they escalate.", subtitle: "Moderate Risk" },
  toxicPatterns: { label: "Toxic Patterns Present", description: "Several unhealthy patterns are present in your relationship. Professional support may be beneficial to address these issues.", subtitle: "High Risk" },
  highToxicity: { label: "High Toxicity Risk", description: "Significant toxic patterns are present. Your safety and well-being should be the top priority. Please seek help and support.", subtitle: "Severe Risk" },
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

  const meterColor = percentage >= 90 ? "#34d399" : percentage >= 75 ? "#10b981" : percentage >= 60 ? "#fbbf24" : percentage >= 40 ? "#f97316" : "#f87171";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`trMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={`url(#trMeterGrad-${color.replace("#", "")})`} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-pink-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">
          {displayPct}%
        </span>
        {label && <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider mt-1">{label}</span>}
      </div>
    </div>
  );
}

/* ---------- GLASS CARD ---------- */
function GlassCard({ children, className = "", glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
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

  const barColor = value >= 90 ? "#34d399" : value >= 75 ? "#10b981" : value >= 60 ? "#fbbf24" : value >= 40 ? "#f97316" : "#f87171";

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
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, ${value >= 60 ? "#34d399" : "#fbbf24"})`, boxShadow: `0 0 20px ${barColor}40` }} />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function ToxicRelationshipTestClient() {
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
    const text = `💎 LOVEVERSE 💎\n\nToxic Relationship Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\nRisk: ${riskInfo.subtitle}\n\nCheck your relationship health at myloveverse.com`;
    try {
      await navigator.share({ title: "LoveVerse Toxic Relationship Test", text, url: "https://myloveverse.com" });
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const getQuestionsAnswered = () => Object.keys(answers).length;
  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  const FAQ_DATA = [
    { q: "What is a toxic relationship?", a: "A toxic relationship is characterized by persistent unhealthy patterns that cause emotional distress, reduce self-esteem, and create an imbalance of power. Common signs include constant criticism, control, manipulation, lack of support, dishonesty, disrespect, jealousy, and feeling drained or anxious after interactions. Unlike occasional conflicts, toxic patterns are consistent and damaging to one or both partners' mental and emotional well-being." },
    { q: "How do I know if my relationship is toxic?", a: "You may be in a toxic relationship if you frequently feel anxious, drained, or unhappy. Signs include walking on eggshells, losing your sense of self, feeling controlled or manipulated, constant criticism, lack of respect, dishonesty, and feeling that your needs don't matter. The LoveVerse Toxic Relationship Test can help you evaluate these patterns across 7 key categories to provide clarity about your relationship's health." },
    { q: "Can toxic relationships become healthy?", a: "Toxic relationships can become healthy only if both partners fully recognize the problems, take genuine responsibility for their actions, commit to meaningful change, and often seek professional help. The unhealthy patterns must be acknowledged and actively addressed. However, if abuse—physical or emotional—is present, leaving is usually the safest option. Real change requires consistent effort over time, not just promises or temporary improvements." },
    { q: "What is gaslighting?", a: "Gaslighting is a form of psychological manipulation where someone makes you question your own reality, memory, or perceptions. A gaslighter may deny things they said or did, trivialize your feelings, insist events happened differently than you remember, or accuse you of being 'too sensitive' or 'crazy.' This tactic erodes your confidence and self-trust, making you more dependent on the abuser. Gaslighting is a serious toxic behavior that often indicates deeper abusive patterns." },
    { q: "What are toxic relationship signs?", a: "Common toxic relationship signs include controlling behavior, constant criticism, lack of respect, dishonesty, manipulation, extreme jealousy, gaslighting, poor communication, emotional withdrawal, lack of support, feeling drained after interactions, losing your sense of identity, walking on eggshells, and feeling afraid to express your needs or concerns. If multiple signs are present, it's important to assess the health of your relationship seriously." },
    { q: "Can jealousy be toxic?", a: "While mild jealousy can be normal, excessive jealousy is toxic and damaging. Toxic jealousy involves possessiveness, unfounded accusations, monitoring behavior, isolating you from others, anger when you interact with other people, and demanding constant reassurance. Extreme jealousy often masks insecurity and control issues and can escalate into emotional abuse. In healthy relationships, jealousy is discussed openly and addressed together, not used as a weapon." },
    { q: "How do I leave a toxic relationship?", a: "Leaving a toxic relationship requires careful planning and support. Start by building a support system of trusted friends, family, or a therapist. Create a safety plan if needed, especially if there's any risk of escalation. Gather important documents and resources. Set a clear exit strategy and timeline. When you leave, do so clearly and firmly—no contact is often best for healing. Remember that leaving is a process, not a single event, and seeking professional support can make a significant difference." },
    { q: "What are emotional abuse signs?", a: "Emotional abuse signs include constant criticism, humiliation, intimidation, gaslighting, isolation from loved ones, extreme jealousy, possessiveness, financial control, silent treatment, name-calling, belittling, dismissing your feelings, blaming you for everything, making you feel 'crazy' or overly sensitive, controlling your decisions, and threatening to hurt themselves if you leave. Emotional abuse can be as damaging as physical abuse and often escalates over time." },
    { q: "Can therapy help toxic relationships?", a: "Therapy can help toxic relationships if both partners are genuinely committed to change. Couples counseling can provide tools for better communication, conflict resolution, and understanding unhealthy patterns. However, therapy is not appropriate in cases of ongoing abuse, as it may give the abuser more tools to manipulate. Individual therapy is often recommended first to build self-awareness and strength. The success of therapy depends on both partners' willingness to take responsibility and do the work." },
    { q: "What is a healthy relationship?", a: "A healthy relationship is built on mutual respect, trust, open communication, emotional support, healthy boundaries, and shared values. Both partners feel safe to be themselves, express their needs and feelings, and grow as individuals. Conflicts are handled constructively, and both partners take responsibility for their actions. Healthy relationships make you feel supported, valued, and secure—not anxious, drained, or diminished." },
    { q: "What are signs of a controlling relationship?", a: "Signs of a controlling relationship include your partner dictating who you can see, what you can wear, how you spend money, or requiring constant check-ins. They may monitor your phone, social media, or location. Controlling partners often disguise their behavior as 'concern' or 'care.' They may make you feel guilty for spending time apart, question your decisions, and gradually isolate you from your support system. If you feel like you're losing your autonomy, these are clear control warning signs." },
    { q: "What is love bombing?", a: "Love bombing is an intense, overwhelming display of affection, attention, compliments, and gifts early in a relationship, often used to manipulate and create emotional dependency. While genuine affection is healthy, love bombing feels 'too good to be true' and moves at an unsustainable pace. It is often followed by a devaluation phase where the affection turns to criticism and control. Love bombing is a common tactic in narcissistic abuse cycles and toxic relationship patterns." },
    { q: "How do I set boundaries in a relationship?", a: "Setting boundaries involves clearly communicating your needs, limits, and expectations. Start by identifying what makes you uncomfortable or what you need to feel safe. Express your boundaries directly and calmly using 'I' statements (e.g., 'I need some alone time to recharge'). Be consistent in enforcing your boundaries, and prepare for potential pushback. Healthy partners respect boundaries; those who resist or violate them may be showing toxic patterns that need to be addressed." },
    { q: "Why do people stay in toxic relationships?", a: "People stay in toxic relationships for many reasons: fear of being alone, hope that things will change, emotional attachment and dependency, low self-esteem, financial dependence, shared history or children, fear of the unknown, cultural or family pressure, guilt, and the belief that they can 'fix' their partner. Abuse can also create trauma bonds that are incredibly difficult to break. Understanding why you stay is an important step toward making decisions that prioritize your well-being." },
    { q: "What is the silent treatment?", a: "The silent treatment is a form of emotional punishment where one partner intentionally ignores or refuses to communicate with the other. While taking space to cool off is healthy, using silence as a weapon to control or punish is toxic. The silent treatment creates anxiety, confusion, and emotional distress. In healthy relationships, partners communicate their need for space and commit to resolving issues through conversation, not withdrawal and punishment." },
    { q: "How does lack of respect show in a relationship?", a: "Lack of respect shows through belittling, mocking, name-calling, dismissing your opinions, ignoring your boundaries, making important decisions without you, putting you down in public or private, disregarding your feelings, and treating you as inferior. Subtle forms include eye-rolling, sarcastic comments, condescension, and dismissing your achievements. Respect is non-negotiable in a healthy relationship—without it, love and trust cannot thrive." },
    { q: "Is my partner gaslighting me?", a: "You may be experiencing gaslighting if you frequently question your own memory or perception, apologize for things you're not sure you did, feel confused after conversations, make excuses for your partner's behavior, struggle to make simple decisions, or feel like you're 'going crazy.' Gaslighters often deny things they said or did, trivialize your feelings, and insist their version of events is the truth. Trust your instincts—if it feels like manipulation, it probably is." },
    { q: "How important is trust in a relationship?", a: "Trust is the foundation of every healthy relationship. Without trust, there is no true intimacy, security, or peace. Trust allows partners to be vulnerable, rely on each other, and feel safe in the relationship. When trust is broken, it affects every aspect: communication, emotional connection, and even physical intimacy. Rebuilding trust is possible but requires consistent honesty, transparency, and effort over time from the person who broke it." },
    { q: "What are red flags vs green flags?", a: "Red flags are warning signs of unhealthy patterns—control, manipulation, disrespect, dishonesty. Green flags are positive indicators of a healthy relationship—open communication, mutual respect, trust, emotional support, healthy boundaries. Red flags signal potential problems that should be addressed, while green flags show that the relationship has a strong foundation. Both are important to recognize when evaluating relationship health." },
    { q: "How can I improve communication in my relationship?", a: "Improving communication involves practicing active listening, using 'I' statements instead of blame (e.g., 'I feel hurt when...' instead of 'You always...'), setting aside dedicated time for important conversations, avoiding interruptions, validating each other's feelings even when you disagree, being open to feedback, and addressing issues early. Regular check-ins, couples counseling, and communication exercises can also strengthen how you connect and resolve conflicts." },
    { q: "What should I do if I see toxic patterns?", a: "If you notice toxic patterns, first trust your instincts—don't dismiss or rationalize concerning behavior. Have an honest conversation with your partner about your observations and how their behavior affects you. Pay close attention to their response: defensiveness, blame, or dismissal is itself a red flag. Set clear boundaries about what behavior is acceptable. Seek support from trusted friends, family, or a therapist. Be prepared to leave if patterns continue or escalate—your well-being comes first." },
    { q: "Can a toxic person change?", a: "People can change, but only if they genuinely recognize their toxic behaviors, take full responsibility, and commit to sustained effort. Change requires self-awareness, willingness to seek help (therapy, counseling), consistent practice of new behaviors, and accountability over time. However, change is not guaranteed, and you cannot force someone to change—they must want it for themselves. While waiting for change, prioritize your own safety and well-being." },
    { q: "What is emotional manipulation?", a: "Emotional manipulation is a pattern of behavior where one person uses tactics to control, influence, or exploit another's emotions for personal gain. Common tactics include guilt-tripping, playing the victim, love bombing, silent treatment, gaslighting, emotional blackmail, using fear or obligation, and creating a sense of debt. Emotional manipulation damages self-esteem, creates confusion and self-doubt, and makes it difficult to trust your own judgment." },
    { q: "How do I take this test for my relationship?", a: "Answer each question honestly based on your own experiences and feelings in the relationship. Don't answer how you wish things were—answer how they actually are. Trust your gut feelings as you respond. The test covers 7 key categories over 25 questions and takes about 3-4 minutes to complete. Your results will provide a comprehensive analysis of relationship health, including category breakdowns, healthy signs, warning signs, and personalized advice." },
    { q: "When should I seek professional help?", a: "Consider seeking professional help if you experience persistent anxiety or depression related to your relationship, feel trapped or hopeless, have experienced any form of abuse, struggle to communicate or resolve conflicts, or want to leave but feel unable to. A therapist can provide tools, support, and perspective. If you're in immediate danger, contact a domestic violence hotline or emergency services. Your safety and well-being should always be the priority." },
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
            name: "Toxic Relationship Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description: "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, emotional manipulation, control issues, communication problems, and warning signs of a toxic relationship.",
            url: "https://myloveverse.com/love-tools/toxic-relationship-test",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
              { "@type": "ListItem", position: 3, name: "Toxic Relationship Test", item: "https://myloveverse.com/love-tools/toxic-relationship-test" },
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
        {/* ---------- FLOATING ELEMENTS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<TriangleAlert className="w-4 h-4 text-amber-400/20" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Crown className="w-4 h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<AlertTriangle className="w-4 h-4 text-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-5 h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow" />
        </div>

        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-rose-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-amber-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Diamond className="w-3 h-3 fill-amber-300/50" />
                RELATIONSHIP HEALTH ASSESSMENT
              </div>
            </div>
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[42px] sm:text-[80px] lg:text-[100px] xl:text-[130px] font-black tracking-[-0.08em] leading-[0.9]">
                Is Your Relationship
                <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Healthy Or Toxic?
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Identify unhealthy relationship patterns,
                communication problems, emotional pressure,
                and discover ways to build healthier connections.
              </p>
            </div>
            <div className="max-w-sm mx-auto mb-8 sm:mb-12">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                </div>
                <div className="absolute top-[-40%] left-[-20%] w-[200px] h-[200px] bg-rose-500/20 blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[-30%] right-[-20%] w-[180px] h-[180px] bg-amber-500/15 blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase mb-6">━━━━━━━━━━━━━━━━━━━</p>
                  <div className="text-amber-300/60 text-[10px] font-black tracking-[0.3em] uppercase mb-3">Relationship Toxicity</div>
                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">72%</p>
                  <p className="text-lg leading-none font-black text-amber-400 mt-3 mb-2">Moderate Concern</p>
                  <p className="text-white/40 text-sm font-medium mb-6">Moderate Risk</p>
                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase">━━━━━━━━━━━━━━━━━━━</p>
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
                <div ref={resultRef} className="space-y-10">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-6"><Heart className="w-4 h-4" />Your Relationship Health Score</div>
                    <div className="mb-4"><CircularMeter percentage={results.percentage} color="#f87171" size={200} /></div>
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-4">
                      <h3 className="text-[24px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">{riskInfo?.label}</h3>
                    </div>
                    <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm mb-4" style={{ backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)", border: `1px solid ${results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)"}`, color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171" }}>
                      {results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? <CheckCircle className="w-4 h-4" /> : <TriangleAlert className="w-4 h-4" />}
                      {riskInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto font-medium mt-2">{riskInfo?.description}</p>
                  </div>

                  <div>
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]"><Target className="w-4 h-4" />Breakdown Analysis</div></div>
                    <div className="space-y-4">{CATEGORIES.map((cat) => (<AnimatedBar key={cat.id} label={cat.label} value={results.categoryPercentages[cat.id]} color={cat.color} icon={cat.icon} />))}</div>
                  </div>

                  <GlassCard className="p-6 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em]"><CheckCircle className="w-4 h-4" />Healthy Signs</div></div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {results.healthySigns.map((flag, i) => (<div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10"><span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /></span><span className="text-white/70 text-sm font-medium">{flag}</span></div>))}
                      {results.healthySigns.length === 0 && <p className="text-white/40 text-sm col-span-2 text-center py-4">No significant healthy signs identified. Consider focusing on building positive patterns.</p>}
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-black uppercase tracking-[0.18em]"><AlertTriangle className="w-4 h-4" />Warning Signs</div></div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {results.warningSigns.map((flag, i) => (<div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-500/5 border border-rose-500/10"><span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0"><AlertTriangle className="w-3.5 h-3.5 text-rose-400" /></span><span className="text-white/70 text-sm font-medium">{flag}</span></div>))}
                      {results.warningSigns.length === 0 && <p className="text-white/40 text-sm col-span-2 text-center py-4">No significant warning signs detected. Your relationship shows positive patterns.</p>}
                    </div>
                  </GlassCard>

                  <GlassCard className="p-6 sm:p-10" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
                    <div className="text-center mb-6"><div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]"><Lightbulb className="w-4 h-4" />Personalized Advice</div></div>
                    <div className="grid sm:grid-cols-2 gap-4">{results.advice.map((tip, i) => (<div key={i} className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"><span className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span><span className="text-white/60 text-sm font-medium">{tip}</span></div>))}</div>
                  </GlassCard>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]">
                      {copied ? <><Sparkles className="w-4 h-4" />Copied!</> : <><Share2 className="w-4 h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"><RefreshCw className="w-4 h-4" />Take Test Again</button>
                  </div>

                  <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/15 via-rose-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6"><Diamond className="inline-block w-4 h-4 fill-amber-300 mr-1" />LOVEVERSE<Diamond className="inline-block w-4 h-4 fill-amber-300 ml-1" /></p>
                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">Toxic Relationship Test</p>
                    <p className="text-[48px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mb-4">{results.percentage}%</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border font-bold text-sm mb-4" style={{ backgroundColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)", borderColor: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "rgba(52,211,153,0.2)" : "rgba(248,113,113,0.2)", color: results.riskLevel === "healthy" || results.riskLevel === "mostlyHealthy" ? "#34d399" : "#f87171" }}>{riskInfo?.subtitle || ""}</div>
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">myloveverse.com</p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                <div className="text-center space-y-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><TriangleAlert className="w-7 h-7 sm:w-9 sm:h-9 text-white" /></div>
                  <div>
                    <h2 className="text-[24px] sm:text-[32px] font-black mb-4">Toxic Relationship <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">Test</span></h2>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">Answer 25 questions across 7 categories to assess your relationship health. Identify toxic patterns, healthy signs, and get personalized advice for building healthier connections.</p>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-3 max-w-lg mx-auto">{CATEGORIES.map((cat) => (<div key={cat.id} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 text-center hover:bg-white/[0.06] transition-all duration-300"><span className="text-2xl block mb-1">{cat.icon}</span><span className="text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">{cat.label}</span></div>))}</div>
                  <div className="text-white/40 text-xs font-medium">25 questions · 7 categories · 3-4 minutes</div>
                  <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-3 px-10 h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.08em] uppercase text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"><Zap className="w-5 h-5" />Start The Test</button>
                </div>
              ) : (
                <div>
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2"><span className="text-white/40 text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span><span className="text-white/40 text-xs font-bold">{getQuestionsAnswered()}/{QUESTIONS.length}</span></div>
                    <div className="flex items-center gap-2 mb-2"><span className="text-sm">{currentCategory?.icon}</span><span className="text-white/30 text-xs font-bold uppercase tracking-wider">{currentCategory?.label}</span></div>
                    <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]"><div className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" style={{ width: `${progressPercent}%` }} /></div>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-[18px] sm:text-[22px] font-black leading-tight text-center">{QUESTIONS[currentQuestion].text}</h3>
                    {QUESTIONS[currentQuestion].isToxicFlag && (<div className="flex items-center justify-center gap-1.5 mt-3"><TriangleAlert className="w-3.5 h-3.5 text-amber-400/60" /><span className="text-amber-400/60 text-xs font-bold uppercase tracking-wider">Toxic pattern indicator</span></div>)}
                  </div>
                  <div className="space-y-3">{QUESTIONS[currentQuestion].options.map((opt, idx) => (<button key={idx} onClick={() => handleAnswer(opt.score)} className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group"><div className="flex items-center gap-4"><div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-amber-400/30 group-hover:bg-amber-500/10 transition-all duration-300"><span className="text-sm font-bold text-white/40 group-hover:text-amber-300 transition-colors duration-300">{idx + 1}</span></div><div><span className="block text-base sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">{opt.text}</span></div></div></button>))}</div>
                  <div className="flex items-center justify-between mt-8 sm:mt-10">
                    <button onClick={handleBack} disabled={currentQuestion === 0} className="px-6 h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300">Back</button>
                    <span className="text-white/20 text-xs font-medium">{currentQuestion + 1} / {QUESTIONS.length}</span>
                    <div className="w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Is A Toxic Relationship? ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">What Is A Toxic Relationship?</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>A toxic relationship is one characterized by persistent, harmful patterns of behavior that undermine the emotional well-being, self-esteem, and personal growth of one or both partners. Unlike normal relationship challenges that all couples face, toxic relationships involve consistent dynamics that cause more harm than good. The term "toxic" doesn't necessarily mean the people involved are bad—rather, the relationship itself has become unhealthy due to patterns of control, disrespect, manipulation, or other damaging behaviors.</p>
                <p>Toxic relationships can exist across all types of partnerships—romantic relationships, friendships, family relationships, and even professional relationships. In romantic contexts, toxicity often manifests through power imbalances, lack of respect, poor communication, emotional manipulation, and controlling behaviors. What makes a relationship toxic isn't the occasional conflict or disagreement—those are normal. It's the persistent pattern of negativity, disrespect, and emotional harm that defines a toxic dynamic.</p>
                <p>Examples of toxic relationship dynamics include one partner consistently putting the other down, controlling who they see or what they do, refusing to communicate openly, manipulating emotions to get their way, breaking promises repeatedly, or creating an atmosphere of fear and anxiety. These patterns can be subtle at first—a partner who seems "caring" but gradually isolates you from friends, or who "loves you so much" they can't bear you spending time away. Over time, these patterns often intensify.</p>
                <p>The psychology behind toxic relationships often involves complex factors including attachment styles, learned behaviors from family of origin, low self-esteem, codependency, and in some cases, personality disorders. Understanding the psychological underpinnings doesn't excuse toxic behavior, but it can help explain why patterns develop and persist. This understanding can also guide the path toward healthier relationships, whether that means working to improve the current relationship or finding the strength to leave.</p>
                <p>Recognizing the warning signs of a toxic relationship is the first step toward change. The LoveVerse Toxic Relationship Test evaluates your relationship across 7 key categories: Communication, Respect, Trust, Control, Emotional Health, Independence, and Conflict Resolution. By assessing each area comprehensively, the test provides a clear picture of where your relationship stands and what areas may need attention. Remember, recognizing toxicity is not about blame—it's about gaining clarity so you can make informed decisions about your relationship and your well-being.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Signs Of A Toxic Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Signs Of A Toxic Relationship</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Recognizing the signs of a toxic relationship is crucial for protecting your emotional well-being and making informed decisions about your future. While every relationship has difficult moments, toxic relationships are defined by consistent, damaging patterns that persist over time. Here are the most common signs that indicate a relationship may be toxic.</p>
                {[
                  { title: "Control and Possessiveness", desc: "Control is one of the most definitive signs of a toxic relationship. A controlling partner may dictate who you can see, what you can wear, how you spend money, or where you go. They might demand access to your phone, social media accounts, or location tracking. Often disguised as 'concern' or 'caring,' controlling behavior gradually erodes your autonomy and sense of self." },
                  { title: "Manipulation and Emotional Games", desc: "Emotional manipulation involves using tactics to influence or control your feelings and behavior. Common manipulation techniques include guilt-tripping, playing the victim, love bombing, silent treatment, gaslighting, and emotional blackmail. Manipulators often make you feel responsible for their emotions or actions, leaving you confused and questioning your own judgment." },
                  { title: "Jealousy and Possessiveness", desc: "While mild jealousy can be normal, extreme jealousy is toxic and damaging. A jealous partner may accuse you without evidence, become angry when you interact with others, demand to know where you are at all times, or try to isolate you from friends and family. This possessiveness stems from insecurity and control issues." },
                  { title: "Gaslighting", desc: "Gaslighting is a form of psychological manipulation where someone makes you question your own reality, memory, or sanity. A gaslighter may deny things they said, insist events happened differently, trivialize your feelings by saying you're 'too sensitive,' or accuse you of 'imagining things.' Gaslighting erodes your confidence and self-trust." },
                  { title: "Disrespect and Belittling", desc: "Constant criticism, name-calling, mocking, sarcasm, and dismissive behavior are all signs of disrespect. A toxic partner may put you down in private or public, belittle your achievements, dismiss your opinions, or make you feel inferior. Over time, this erodes your self-esteem." },
                  { title: "Isolation", desc: "Toxic partners often work to isolate you from your support system—friends, family, and other relationships. They may criticize your loved ones, make you feel guilty for spending time with others, or demand all of your time. Isolation makes you more dependent on your partner." },
                  { title: "Poor Communication and Conflict Patterns", desc: "Toxic relationships are marked by unhealthy communication: stonewalling, defensiveness, contempt, criticism, silent treatment, yelling, and aggressive behavior during disagreements. Instead of resolving issues constructively, toxic partners use conflict to attack and blame." },
                  { title: "Lack of Trust", desc: "Trust is the foundation of any healthy relationship. In toxic relationships, trust is broken repeatedly through lies, broken promises, secrets, and betrayal. Partners may be suspicious of each other, check up on each other, or feel constantly uncertain about the relationship's stability." },
                ].map((item, i) => (<div key={i}><h3 className="text-[18px] sm:text-[22px] leading-tight tracking-[-0.5px] font-black mb-2 mt-6 first:mt-0 flex items-center gap-3"><span className="text-2xl text-amber-400">⚠</span>{item.title}</h3><p className="text-white/50 leading-[1.9]">{item.desc}</p></div>))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Healthy vs Toxic Comparison ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Healthy vs Toxic Relationships</h2>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mb-8">Understanding the difference between healthy and toxic relationship patterns is essential for evaluating your own relationship. This comparison table highlights key differences across the most important dimensions of a romantic partnership.</p>
              <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-white/[0.06]"><th className="p-4 sm:p-5 font-black text-emerald-300 bg-emerald-500/5">Healthy Relationship</th><th className="p-4 sm:p-5 font-black text-rose-300 bg-rose-500/5">Toxic Relationship</th></tr></thead>
                  <tbody>
                    {[
                      { healthy: "Trust", toxic: "Suspicion" },
                      { healthy: "Respect", toxic: "Criticism" },
                      { healthy: "Communication", toxic: "Fear" },
                      { healthy: "Support", toxic: "Control" },
                      { healthy: "Independence", toxic: "Possessiveness" },
                      { healthy: "Growth", toxic: "Manipulation" },
                    ].map((row, i) => (<tr key={i} className={`border-b border-white/[0.04] ${i % 2 === 0 ? "bg-white/[0.02]" : ""}`}><td className="p-4 sm:p-5 text-emerald-300/80 font-semibold">{row.healthy}</td><td className="p-4 sm:p-5 text-rose-400/80 font-semibold">{row.toxic}</td></tr>))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>The distinction between healthy and toxic relationships goes beyond surface-level differences. In a healthy relationship, both partners feel safe, respected, and valued. Trust is the default, and communication is open and honest. When conflicts arise, they are addressed constructively with the goal of understanding and resolution.</p>
                <p>In contrast, toxic relationships are characterized by persistent power imbalances, fear, and emotional distress. One or both partners may feel like they're walking on eggshells, constantly anxious about the other's reactions. Instead of building each other up, toxic patterns tear down self-esteem, create dependency, and prevent genuine intimacy from forming.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Why People Stay In Toxic Relationships ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Why People Stay In Toxic Relationships</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>One of the most common questions about toxic relationships is: "Why don't they just leave?" The answer is complex and deeply personal. Understanding why people stay is crucial—not to judge, but to develop compassion for those caught in unhealthy dynamics.</p>
                <p><strong>Fear.</strong> Fear is one of the most powerful forces keeping people in toxic relationships. This includes fear of being alone, fear of the unknown, fear of what their partner might do if they leave, fear of financial instability, fear of losing shared connections, and fear of starting over. In relationships where there has been abuse, the fear of escalation can be very real and justified.</p>
                <p><strong>Attachment and Emotional Bonding.</strong> The emotional bonds formed in relationships are powerful, even when the relationship is toxic. The cycle of idealization followed by devaluation creates intense emotional highs and lows that can feel addictive. This trauma bond—formed through intermittent reinforcement—can be incredibly difficult to break.</p>
                <p><strong>Hope and Optimism.</strong> Many people stay because they remember how good things were in the beginning, or they believe that with enough love, effort, or patience, their partner will change. This hope is reinforced by occasional good periods. However, real change requires consistent effort and often professional help.</p>
                <p><strong>Dependency.</strong> Toxic relationships often create dependency in multiple forms: financial, emotional, social, and practical. The toxic partner may have systematically undermined the other's confidence and self-trust, making it difficult to imagine leaving.</p>
                <p><strong>Low Self-Esteem.</strong> Toxic relationships systematically erode self-esteem. Constant criticism, belittling, and gaslighting make you doubt your worth and judgment. After months or years, you may genuinely believe you don't deserve better.</p>
                <p><strong>Normalization of Toxicity.</strong> If you grew up with toxic dynamics, you may not recognize toxicity when you see it. Behaviors that would alarm someone with healthy relationship models may seem normal to you.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Can Toxic Relationships Be Fixed? ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">Can Toxic Relationships Be Fixed?</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Yes, some toxic relationships can become healthy, but it requires specific conditions, genuine commitment from both partners, and often professional guidance. However, some relationships are too damaged to repair, and in cases of abuse, leaving is usually the safest option.</p>
                <p><strong>When repair is possible:</strong> Toxic relationships can potentially be fixed when both partners recognize the problems, take responsibility, and are genuinely committed to change. Both must be willing to do the difficult work of examining behaviors, understanding triggers, learning new communication skills, and consistently practicing healthier ways of relating.</p>
                <p><strong>When repair is not advisable:</strong> If there is any form of physical abuse, the priority must be safety. Emotional abuse that is persistent and unacknowledged also makes repair extremely unlikely. If one partner refuses to acknowledge problems or makes promises without meaningful change, the relationship will likely remain toxic.</p>
                <p><strong>The role of therapy:</strong> Professional therapy can be transformative, but couples counseling may not be appropriate in cases of abuse. Individual therapy is often recommended first. For couples genuinely committed to change, therapy can provide tools for communication, conflict resolution, trust-building, and creating healthier patterns.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Build A Healthy Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">How To Build A Healthy Relationship</h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Building a healthy relationship requires effort, self-awareness, and commitment from both partners. These fundamental principles provide the foundation for a partnership that is supportive, fulfilling, and resilient.</p>
                <p><strong>Trust.</strong> Trust is the foundation of every healthy relationship. It means believing in your partner's reliability, honesty, and good intentions. Building trust requires consistency and transparency.</p>
                <p><strong>Communication.</strong> Effective communication means expressing needs and feelings clearly without blame, using "I" statements, and being open to hearing your partner's perspective. Regular check-ins prevent small issues from becoming major problems.</p>
                <p><strong>Respect.</strong> Mutual respect means valuing each other as equal partners. Respect shows in how you speak to each other, handle disagreements, and honor boundaries. Respect is non-negotiable—without it, love cannot thrive.</p>
                <p><strong>Boundaries.</strong> Healthy boundaries maintain individual identity and prevent resentment. Partners communicate boundaries clearly and respect each other's limits. Boundaries are guidelines for a healthy relationship, not walls.</p>
                <p><strong>Emotional Support.</strong> A healthy relationship provides a foundation where both partners feel safe to express feelings, share struggles, and ask for help. It means being present, validating feelings, and celebrating successes together.</p>
                <p><strong>Independence and Growth.</strong> Healthy relationships don't require you to give up your identity. Both partners maintain their own friendships, interests, and personal growth while building a life together.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">Frequently Asked <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">Questions</span></h2>
              </div>
              <div className="space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300">
                      <span className="text-sm sm:text-base font-bold pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && <div className="px-4 sm:px-6 pb-4 sm:pb-6"><p className="text-white/50 text-sm leading-relaxed">{faq.a}</p></div>}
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
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" /></div>
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-rose-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" /></div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">Related <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">LoveVerse Tools</span></h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto mb-8 font-medium">Discover more tools to understand your relationship patterns, identify warning signs, and build healthier connections.</p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a href="/love-tools/red-flag-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"><AlertTriangle className="w-4 h-4" />Red Flag Test</a>
                  <a href="/love-tools/green-flag-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><CheckCircle className="w-4 h-4" />Green Flag Test</a>
                  <a href="/love-tools/love-bombing-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Heart className="w-4 h-4" />Love Bombing Test</a>
                  <a href="/love-tools/attachment-style-quiz" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><Sparkles className="w-4 h-4" />Attachment Style Quiz</a>
                  <a href="/love-tools/love-language-quiz" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><BookHeart className="w-4 h-4" />Love Language Quiz</a>
                  <a href="/love-tools/relationship-compatibility-test" className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"><HeartHandshake className="w-4 h-4" />Relationship Compatibility</a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>

      <style jsx global>{`
        @keyframes float-slow { 0%,100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-12px) rotate(3deg); } 50% { transform: translateY(-20px) rotate(0deg); } 75% { transform: translateY(-8px) rotate(-3deg); } }
        @keyframes float-slow-delay { 0%,100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-16px) rotate(-4deg); } 50% { transform: translateY(-24px) rotate(0deg); } 75% { transform: translateY(-10px) rotate(4deg); } }
        @keyframes pulse-slow { 0%,100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.1); } }
        @keyframes pulse-slow-delay { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.08); } }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}