"use client";

import { useState, useRef, useEffect, useCallback, useMemo, type ReactNode } from "react";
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
  Info,
  Lightbulb,
  ExternalLink,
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

/* ---------- CATEGORY-SPECIFIC INSIGHTS ---------- */
const CATEGORY_INSIGHTS: Record<CategoryId, { healthy: string; concern: string; tip: string }> = {
  communication: {
    healthy: "Openly expressing feelings without fear",
    concern: "Difficulty expressing feelings openly",
    tip: "Practice active listening and 'I feel' statements to rebuild communication.",
  },
  trust: {
    healthy: "Complete trust and transparency",
    concern: "Repeated suspicion and doubt",
    tip: "Rebuild trust through consistent honesty, transparency, and follow-through on promises.",
  },
  respect: {
    healthy: "Mutual respect and appreciation",
    concern: "Dismissive behaviour and belittling",
    tip: "Establish clear boundaries and address disrespectful patterns directly.",
  },
  emotionalHealth: {
    healthy: "Emotional safety and support",
    concern: "Walking on eggshells constantly",
    tip: "Create emotional safety by validating feelings and seeking supportive conversations.",
  },
  control: {
    healthy: "Freedom and autonomy respected",
    concern: "Controlling actions and possessiveness",
    tip: "Recognize control patterns and seek professional support to establish healthy autonomy.",
  },
  independence: {
    healthy: "Healthy independence maintained",
    concern: "Loss of autonomy and identity",
    tip: "Reclaim personal interests, friendships, and alone time to restore balance.",
  },
  conflictResolution: {
    healthy: "Calm, constructive conflict resolution",
    concern: "Escalating arguments and stonewalling",
    tip: "Learn de-escalation techniques and take breaks during heated moments.",
  },
};

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  isRedFlag: boolean;
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  { id: 1, category: "communication", text: "Can you openly discuss concerns without fear of retaliation?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 2, category: "communication", text: "Does your partner listen attentively when you express feelings?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 3, category: "communication", text: "Do you feel heard and understood in difficult conversations?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 4, category: "communication", text: "Does your partner dismiss, mock, or invalidate your feelings?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 5, category: "trust", text: "Do you trust your partner to be faithful and honest?", isRedFlag: false, options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 6, category: "trust", text: "Do you feel the need to check their phone, location, or social media?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 7, category: "trust", text: "Has your partner been honest about their past and present?", isRedFlag: false, options: [{ text: "Completely honest", score: 5 }, { text: "Mostly honest", score: 4 }, { text: "Somewhat honest", score: 3 }, { text: "Not very honest", score: 2 }, { text: "Deceitful", score: 1 }] },
  { id: 8, category: "trust", text: "Do you suspect your partner hides things or lies to you?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 9, category: "respect", text: "Does your partner respect your personal boundaries?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 10, category: "respect", text: "Does your partner belittle, mock, or insult you?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 11, category: "respect", text: "Do you feel valued, appreciated, and respected by your partner?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 12, category: "respect", text: "Does your partner make important decisions without consulting you?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 13, category: "emotionalHealth", text: "Do you feel emotionally safe and secure with your partner?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 14, category: "emotionalHealth", text: "Do you feel anxious, nervous, or on edge about the relationship?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 15, category: "emotionalHealth", text: "Does your partner support you during difficult emotional times?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 16, category: "emotionalHealth", text: "Do you feel emotionally drained or exhausted after interacting with your partner?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 17, category: "control", text: "Does your partner try to control your actions, appearance, or decisions?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 18, category: "control", text: "Are you free to see friends and family without feeling guilty?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 19, category: "control", text: "Does your partner show excessive jealousy or possessive behaviour?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 20, category: "control", text: "Do you feel you can make your own choices without pressure?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 21, category: "independence", text: "Do you maintain your own friendships outside the relationship?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 22, category: "independence", text: "Does your partner encourage your personal hobbies and interests?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 23, category: "independence", text: "Do you feel you could be happy and fulfilled on your own?", isRedFlag: false, options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 24, category: "conflictResolution", text: "Can you resolve disagreements calmly and constructively?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 25, category: "conflictResolution", text: "Does your partner take responsibility and apologize when wrong?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
];

// Scoring logic
interface CategoryScores {
  communication: number; trust: number; respect: number; emotionalHealth: number; control: number; independence: number; conflictResolution: number;
}

interface Results {
  totalScore: number; percentage: number; categoryScores: CategoryScores; categoryPercentages: CategoryScores;
  riskLevel: "healthy" | "someConcerns" | "concerning" | "highlyConcerning";
  greenFlags: string[]; redFlags: string[]; advice: string[]; strongestCategory: string;
  topStrengths: string[]; topConcerns: string[]; immediateSteps: string[]; longTermRecs: string[]; resources: string[];
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = { communication: 0, trust: 0, respect: 0, emotionalHealth: 0, control: 0, independence: 0, conflictResolution: 0 };
  const categoryMax: CategoryScores = { communication: 0, trust: 0, respect: 0, emotionalHealth: 0, control: 0, independence: 0, conflictResolution: 0 };

  QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    if (answer !== undefined) {
      categoryScores[q.category] += answer;
      categoryMax[q.category] += 5;
    }
  });

  const categoryPercentages = {} as CategoryScores;
  let totalScore = 0, totalMax = 0;
  for (const cat of Object.keys(categoryScores) as CategoryId[]) {
    const max = categoryMax[cat];
    categoryPercentages[cat] = max > 0 ? Math.round((categoryScores[cat] / max) * 100) : 0;
    totalScore += categoryScores[cat];
    totalMax += max;
  }

  const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  let riskLevel: Results["riskLevel"] = "healthy";
  if (percentage <= 25) riskLevel = "highlyConcerning";
  else if (percentage <= 50) riskLevel = "concerning";
  else if (percentage <= 75) riskLevel = "someConcerns";

  // Category-specific green flags
  const greenFlags: string[] = [];
  for (const cat of CATEGORIES) {
    const pct = categoryPercentages[cat.id];
    if (pct >= 80) {
      greenFlags.push(`✓ ${CATEGORY_INSIGHTS[cat.id].healthy}`);
    }
  }
  if (greenFlags.length === 0) {
    for (const cat of CATEGORIES) {
      const pct = categoryPercentages[cat.id];
      if (pct >= 60) {
        greenFlags.push(`✓ Some ${cat.label.toLowerCase()} present`);
      }
    }
  }

  // Category-specific red flags
  const redFlags: string[] = [];
  for (const cat of CATEGORIES) {
    const pct = categoryPercentages[cat.id];
    if (pct < 60) {
      redFlags.push(`⚠ ${CATEGORY_INSIGHTS[cat.id].concern}`);
    }
  }
  if (redFlags.length === 0 && percentage < 70) redFlags.push("⚠ Some areas to monitor");

  // Personalized advice based on category scores
  const advice: string[] = [];
  for (const cat of CATEGORIES) {
    const pct = categoryPercentages[cat.id];
    if (pct < 90) {
      advice.push(CATEGORY_INSIGHTS[cat.id].tip);
    }
  }
  if (advice.length === 0) advice.push("Keep nurturing your healthy relationship patterns.");
  if (percentage < 50) advice.push("Consider seeking support from a relationship counselor or therapist.");
  if (redFlags.length > 3) advice.push("Your safety and well-being come first. Trust your instincts and reach out for help.");

  // Top strengths (categories above 70%)
  const topStrengths: string[] = [];
  for (const cat of CATEGORIES) {
    if (categoryPercentages[cat.id] >= 70) {
      topStrengths.push(`${cat.icon} ${cat.label}: ${CATEGORY_INSIGHTS[cat.id].healthy}`);
    }
  }
  if (topStrengths.length === 0) topStrengths.push("Focus on building foundational relationship skills.");

  // Top concerns (categories below 50%)
  const topConcerns: string[] = [];
  for (const cat of CATEGORIES) {
    if (categoryPercentages[cat.id] < 50) {
      topConcerns.push(`${cat.icon} ${cat.label}: ${CATEGORY_INSIGHTS[cat.id].concern}`);
    }
  }
  if (topConcerns.length === 0 && percentage >= 70) topConcerns.push("No major concerns detected. Continue nurturing your relationship.");
  if (topConcerns.length === 0 && percentage < 70) topConcerns.push("Monitor all areas for potential improvement.");

  // Immediate next steps
  const immediateSteps: string[] = [];
  if (categoryPercentages.control < 60) immediateSteps.push("Document any controlling behaviours and discuss boundaries with your partner.");
  if (categoryPercentages.respect < 60) immediateSteps.push("Identify specific instances of disrespect and communicate your boundaries clearly.");
  if (categoryPercentages.communication < 60) immediateSteps.push("Schedule a calm, honest conversation using 'I feel' statements.");
  if (categoryPercentages.emotionalHealth < 60) immediateSteps.push("Prioritize self-care and consider speaking with a trusted friend or counselor.");
  if (categoryPercentages.trust < 60) immediateSteps.push("Identify the root causes of trust issues and consider couples counseling.");
  if (categoryPercentages.independence < 60) immediateSteps.push("Reconnect with personal hobbies, friends, and interests outside the relationship.");
  if (categoryPercentages.conflictResolution < 60) immediateSteps.push("Practice taking breaks during arguments and returning to discuss calmly.");
  if (immediateSteps.length === 0) immediateSteps.push("Continue your healthy patterns and check in regularly with your partner.");
  if (percentage < 40) immediateSteps.push("Prioritize your safety. Contact a trusted support person or helpline.");

  // Long-term recommendations
  const longTermRecs: string[] = [];
  if (percentage < 70) longTermRecs.push("Consider individual or couples therapy to address underlying patterns.");
  if (categoryPercentages.control < 60 || categoryPercentages.respect < 60) longTermRecs.push("Establish and maintain firm personal boundaries. Revisit them regularly.");
  longTermRecs.push("Schedule regular relationship check-ins to discuss concerns before they escalate.");
  longTermRecs.push("Read relationship education resources to build healthier patterns.");
  if (percentage < 50) longTermRecs.push("Develop a safety plan and support network if considering leaving the relationship.");
  if (longTermRecs.length > 4) longTermRecs.length = 4;

  // Resources
  const resources: string[] = [];
  if (percentage < 60) {
    resources.push("National Domestic Violence Hotline: 1-800-799-7233");
    resources.push("Relationship counseling services in your area");
  }
  resources.push("LoveVerse Relationship Advice guides for building healthier connections");
  if (resources.length > 3) resources.length = 3;

  const catLabels: Record<string, string> = { communication: "communication", trust: "trust", respect: "respect", emotionalHealth: "emotional health", control: "control", independence: "independence", conflictResolution: "conflict resolution" };
  let strongestCat = "", strongestVal = 0;
  for (const cat of Object.keys(categoryPercentages) as CategoryId[]) {
    if (categoryPercentages[cat] > strongestVal) { strongestVal = categoryPercentages[cat]; strongestCat = cat; }
  }
  const strongestCategory = catLabels[strongestCat] || "relationship";

  return { totalScore, percentage, categoryScores, categoryPercentages, riskLevel, greenFlags, redFlags, advice, strongestCategory, topStrengths, topConcerns, immediateSteps, longTermRecs, resources };
}

const RISK_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  healthy: { label: "Healthy Relationship", description: "Your relationship shows strong indicators of health and mutual respect. Green flags are present across all categories. Continue nurturing these positive patterns.", subtitle: "Low Risk" },
  someConcerns: { label: "Some Concerns", description: "There are some areas that may benefit from attention and improvement. Continue nurturing your relationship strengths while addressing the identified concerns.", subtitle: "Moderate Risk" },
  concerning: { label: "Concerning Patterns", description: "Your results indicate several red flags that warrant attention. Consider taking proactive steps to address these areas with professional support if needed.", subtitle: "High Risk" },
  highlyConcerning: { label: "Highly Concerning", description: "Multiple red flags are present. It's important to prioritize your emotional and physical well-being. Please consider reaching out to a trusted professional or support service.", subtitle: "Critical" },
};

const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`} aria-hidden="true">{icon}</div>
);

function CircularMeter({ percentage, color = "#f472b6", size = 200, strokeWidth = 12, label }: { percentage: number; color?: string; size?: number; strokeWidth?: number; label?: string }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);
  useEffect(() => { const t = setTimeout(() => setAnimatedOffset(offset), 400); return () => clearTimeout(t); }, [offset]);
  const [displayPct, setDisplayPct] = useState(0);
  useEffect(() => {
    let start = 0; const end = percentage; const duration = 1500; const step = Math.max(1, Math.ceil(end / 60));
    const interval = setInterval(() => { start += step; if (start >= end) { start = end; clearInterval(interval); } setDisplayPct(start); }, duration / (end / step));
    return () => clearInterval(interval);
  }, [percentage]);
  const meterColor = percentage >= 75 ? "#34d399" : percentage >= 60 ? "#fbbf24" : percentage >= 40 ? "#f97316" : "#f87171";
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="img" aria-label={`Relationship health score: ${percentage} percent`}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={meterColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-rose-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">{displayPct}%</span>
        {label && <span className="text-white/60 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider mt-0.5 sm:mt-1">{label}</span>}
      </div>
    </div>
  );
}

const GlassCard = ({ children, className = "", glowColor = "from-rose-500/10 via-pink-500/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) => (
  <div className={`relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
    <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" /></div>
    <div className="relative z-[1]">{children}</div>
    <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} aria-hidden="true" />
  </div>
);

function AnimatedBar({ label, value, color, icon }: { label: string; value: number; color: string; icon: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(value), 500); return () => clearTimeout(t); }, [value]);
  const barColor = value >= 75 ? "#34d399" : value >= 60 ? "#fbbf24" : value >= 40 ? "#f97316" : "#f87171";
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2"><span className="text-base sm:text-lg" aria-hidden="true">{icon}</span><span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span></div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`${label}: ${value}%`}>
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, #34d399)`, boxShadow: `0 0 20px ${barColor}40` }} />
      </div>
    </div>
  );
}

/* ---------- FEATURED SNIPPET BLOCKS ---------- */
const FEATURED_SNIPPETS = [
  {
    q: "What is a toxic relationship?",
    a: "A toxic relationship is characterized by patterns of behaviour that are emotionally damaging, draining, or harmful to one or both partners. Common signs include control, manipulation, disrespect, dishonesty, lack of support, and constant conflict that erodes self-esteem and well-being.",
  },
  {
    q: "How do I know if my relationship is toxic?",
    a: "You may be in a toxic relationship if you feel anxious, drained, or unsafe around your partner; walk on eggshells to avoid conflict; have lost self-esteem or independence; feel isolated from friends and family; or experience patterns of control, manipulation, or disrespect.",
  },
  {
    q: "Can toxic relationships become healthy?",
    a: "Some toxic relationships can improve if both partners recognize the issues, commit to change, and seek professional help through couples therapy. However, relationships involving abuse, severe control, or unwillingness to change may not be salvageable, and leaving may be the healthiest option.",
  },
  {
    q: "What are emotional abuse signs?",
    a: "Emotional abuse signs include constant criticism, humiliation, gaslighting (making you question your reality), isolation from loved ones, controlling behaviour, verbal threats, intimidation, blame-shifting, and withholding affection as punishment. Emotional abuse can be as damaging as physical abuse.",
  },
  {
    q: "What is gaslighting?",
    a: "Gaslighting is a form of emotional manipulation where a person makes you question your own reality, memory, or perceptions. Common phrases include 'That never happened,' 'You're too sensitive,' 'You're crazy,' and 'I was just joking.' Gaslighting erodes self-trust and creates confusion.",
  },
  {
    q: "What is love bombing?",
    a: "Love bombing is an intense, overwhelming display of affection, attention, and gifts early in a relationship, often used to gain control. While it feels flattering, it can be a manipulation tactic that creates dependency and makes it harder to recognize unhealthy patterns later.",
  },
];

export default function RedFlagTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openSnippet, setOpenSnippet] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const quizRef = useRef<HTMLDivElement>(null);

  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = useCallback((score: number) => {
    setAnswers(prev => {
      const newAnswers = { ...prev, [currentQuestion + 1]: score };
      if (currentQuestion < QUESTIONS.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        const calculated = calculateResults(newAnswers);
        setResults(calculated);
        setTimeout(() => { resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100);
      }
      return newAnswers;
    });
  }, [currentQuestion]);

  const handleBack = useCallback(() => {
    if (currentQuestion > 0) {
      setAnswers(prev => {
        const newAnswers = { ...prev };
        delete newAnswers[currentQuestion + 1];
        return newAnswers;
      });
      setCurrentQuestion(currentQuestion - 1);
    }
  }, [currentQuestion]);

  const resetQuiz = useCallback(() => {
    setCurrentQuestion(0);
    setAnswers({});
    setResults(null);
    setShowIntro(true);
  }, []);

  const startQuiz = useCallback(() => {
    setShowIntro(false);
    setTimeout(() => { quizRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100);
  }, []);

  const shareResult = useCallback(async () => {
    if (!results) return;
    const riskInfo = RISK_LABELS[results.riskLevel];
    const text = `❤️ LOVEVERSE ❤️\n\nToxic Relationship Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\n\nAssess your relationship at www.myloveverse.com/love-tools/red-flag-test`;
    try { await navigator.share({ title: "LoveVerse Toxic Relationship Test", text, url: "https://www.myloveverse.com/love-tools/red-flag-test" }); }
    catch { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  }, [results]);

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const getQuestionsAnswered = () => Object.keys(answers).length;
  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  const FAQ_DATA = useMemo(() => [
    { q: "What are red flags in a relationship?", a: "Red flags are warning signs that indicate unhealthy or potentially harmful relationship patterns. These include controlling behavior, lack of respect, dishonesty, emotional manipulation, gaslighting, love bombing, and boundary violations. Recognizing red flags early can help you make informed decisions about your relationship." },
    { q: "How accurate is this toxic relationship test?", a: "This test uses 25 carefully designed questions across 7 essential relationship categories to identify potential warning signs. While no online test can replace professional counseling, it provides meaningful insights into relationship patterns based on established psychological indicators." },
    { q: "What is a toxic relationship?", a: "A toxic relationship is characterized by patterns of behavior that are emotionally damaging, draining, or harmful to one or both partners. This can include control, manipulation, disrespect, lack of support, constant conflict, and erosion of self-esteem." },
    { q: "How do I know if I'm in a toxic relationship?", a: "Signs include feeling anxious, drained, or unsafe; walking on eggshells; loss of self-esteem; isolation from loved ones; patterns of control or manipulation; gaslighting; and feeling that you cannot be yourself." },
    { q: "Can a relationship with red flags be fixed?", a: "Some red flags can be addressed through open communication, therapy, and mutual commitment to change. However, serious red flags like abuse, severe control, or unwillingness to change require professional help and may not be fixable." },
    { q: "What are the most common red flags?", a: "Common red flags include controlling behavior, dishonesty, disrespect, excessive jealousy, poor communication, lack of accountability, gaslighting, love bombing, boundary violations, and emotional unavailability." },
    { q: "How is the red flag test scored?", a: "The test measures relationship health across 7 categories: Communication, Trust, Respect, Emotional Health, Control, Independence, and Conflict Resolution. Higher scores indicate healthier patterns, while lower scores suggest areas of concern." },
    { q: "What is the difference between healthy and toxic relationships?", a: "Healthy relationships are built on trust, respect, open communication, and mutual support. Toxic relationships involve control, manipulation, disrespect, dishonesty, and patterns that damage self-esteem and well-being." },
  ], []);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Toxic Relationship Test", description: "Take the LoveVerse Toxic Relationship Test to identify unhealthy relationship patterns, control issues, trust concerns, emotional abuse, gaslighting, and potential warning signs across 7 key categories.", url: "https://www.myloveverse.com/love-tools/red-flag-test", applicationCategory: "HealthApplication", operatingSystem: "All", browserRequirements: "Requires JavaScript" }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_DATA.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "Toxic Relationship Test – Am I in a Toxic Relationship?", description: "Take this clinically-informed toxic relationship test to identify warning signs, emotional abuse patterns, gaslighting, and control issues across 7 key relationship categories.", url: "https://www.myloveverse.com/love-tools/red-flag-test", about: { "@type": "Thing", name: "Toxic Relationship Assessment" }, audience: { "@type": "Audience", audienceType: "Individuals in relationships" } }) }} />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#0a1628_0%,#111827_35%,#020617_100%)]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-rose-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Flag className="w-3 h-3 sm:w-4 sm:h-4 text-rose-300/20" />} className="top-[42%] left-[5%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Shield className="w-3 h-3 sm:w-4 sm:h-4 text-rose-300/20" />} className="top-[55%] right-[10%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-rose-300/20 fill-rose-300/20" />} className="top-[70%] left-[8%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-rose-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow hidden sm:block" />
        </div>
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-pink-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />

        {/* HERO SECTION */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-6xl mx-auto text-center">
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />Relationship Health Screening
              </div>
            </div>
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[36px] xs:text-[36px] sm:text-[60px] lg:text-[70px] xl:text-[90px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Toxic Relationship{" "}
                <span className="block bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-1 sm:mt-2">Test & Assessment</span>
              </h1>
              <p className="text-white/50 text-[14px] sm:text-[18px] leading-relaxed max-w-6xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Identify warning signs of toxic relationships including control, gaslighting, emotional abuse, dishonesty, and boundary violations across 7 key relationship categories.
              </p>
            </div>
            {/* Quick Answer Box for AI Overviews */}
            <div className="max-w-[1400px] xs:max-w-[1400px] sm:max-w-sm mx-auto mb-6 sm:mb-12">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-4 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" /></div>
                <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" aria-hidden="true" />
                <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" aria-hidden="true" />
                <div className="relative z-[2]">
                  <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-6" aria-hidden="true">━━━━━━━━━━━━━━━━━━━</p>
                  <div className="text-rose-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 sm:mb-3">Relationship Health</div>
                  <p className="text-[32px] xs:text-[40px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">94%</p>
                  <p className="text-sm sm:text-lg leading-none font-black text-rose-400 mt-1.5 sm:mt-3 mb-1 sm:mb-2">Healthy Relationship</p>
                  <p className="text-white/40 text-[10px] sm:text-sm font-medium mb-3 sm:mb-6">Low Risk</p>
                  <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase" aria-hidden="true">━━━━━━━━━━━━━━━━━━━</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUIZ SECTION */}
        <section ref={quizRef} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Toxic Relationship Test Quiz">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                <div ref={resultRef} className="space-y-6 sm:space-y-10">
                  {/* Score */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6"><Heart className="w-3 h-3 sm:w-4 sm:h-4" />Your Relationship Health Score</div>
                    <div className="mb-3 sm:mb-4 scale-[0.85] sm:scale-100 origin-top"><CircularMeter percentage={results.percentage} color="#f472b6" size={160} /></div>
                    <div className="inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                      <h3 className="text-[18px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">{riskInfo?.label}</h3>
                    </div>
                    <p className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold text-[11px] sm:text-sm mb-2 sm:mb-4">
                      {results.riskLevel === "healthy" ? <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> : <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4" />}{riskInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-md mx-auto font-medium mt-1 sm:mt-2 px-2 sm:px-0">{riskInfo?.description}</p>
                  </div>

                  {/* Category Breakdown */}
                  <div>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Target className="w-3 h-3 sm:w-4 sm:h-4" />Category Breakdown</div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">{CATEGORIES.map(cat => (<AnimatedBar key={cat.id} label={cat.label} value={results.categoryPercentages[cat.id]} color={cat.color} icon={cat.icon} />))}</div>
                  </div>

                  {/* Top Strengths */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />Top Strengths</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.topStrengths.map((s, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0"><CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /></span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{s}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Top Concerns */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4" />Top Concerns</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.topConcerns.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-rose-500/5 border border-rose-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0"><AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400" /></span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{c}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Immediate Next Steps */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-amber-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Zap className="w-3 h-3 sm:w-4 sm:h-4" />Immediate Next Steps</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.immediateSteps.map((step, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-amber-500 to-rose-400 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{step}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Long-term Recommendations */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-blue-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Lightbulb className="w-3 h-3 sm:w-4 sm:h-4" />Long-term Recommendations</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.longTermRecs.map((rec, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Resources */}
                  {results.resources.length > 0 && (
                    <GlassCard className="p-4 sm:p-8" glowColor="from-purple-500/10 via-transparent to-transparent">
                      <div className="text-center mb-4 sm:mb-6">
                        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />Resources & Support</div>
                      </div>
                      <div className="space-y-2 sm:space-y-3">
                        {results.resources.map((res, i) => (
                          <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0"><Info className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-400" /></span>
                            <span className="text-white/60 text-xs sm:text-sm font-medium">{res}</span>
                          </div>
                        ))}
                      </div>
                    </GlassCard>
                  )}

                  {/* Personalized Advice */}
                  <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/8 via-rose-500/5 to-pink-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />Personalized Advice</div>
                    </div>
                    <div className="text-center max-w-6xl mx-auto mb-4 sm:mb-6">
                      <p className="text-white/70 text-[13px] sm:text-base leading-relaxed font-medium px-2 sm:px-0">
                        Your strongest area is <span className="text-emerald-400 font-bold">{results.strongestCategory}</span>. Focus on maintaining and strengthening this foundation while addressing areas for growth.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.advice.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]" aria-label={copied ? "Result copied" : "Share your result"}>
                      {copied ? <><Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Copied!</> : <><Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"><RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Take Test Again</button>
                  </div>

                  {/* Share Card */}
                  <GlassCard className="p-5 sm:p-12 text-center" glowColor="from-rose-500/15 via-pink-500/10 to-amber-500/5">
                    <p className="text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.18em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-6"><Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-rose-300 mr-0.5 sm:mr-1" />LOVEVERSE<Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-rose-300 ml-0.5 sm:ml-1" /></p>
                    <p className="text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3">Toxic Relationship Test</p>
                    <p className="text-[32px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-2 sm:mb-4">{results.percentage}%</p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold text-[11px] sm:text-sm mb-2 sm:mb-4">{riskInfo?.label}</div>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase">www.myloveverse.com</p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                <div className="text-center space-y-5 sm:space-y-8">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><ShieldAlert className="w-6 h-6 sm:w-9 sm:h-9 text-white" /></div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black mb-3 sm:mb-4">Are You in a <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Toxic Relationship?</span></h2>
                    <p className="text-white/50 text-[13px] sm:text-base leading-relaxed max-w-6xl mx-auto px-2 sm:px-0">Red flags are warning signs that indicate unhealthy relationship patterns—control, gaslighting, emotional abuse, dishonesty, and boundary violations.</p>
                    <p className="text-white/40 text-[13px] sm:text-base leading-relaxed max-w-6xl mx-auto mt-2 sm:mt-4 px-2 sm:px-0">This clinically-informed assessment helps identify potential concerns across 7 key relationship categories and provides personalized guidance for next steps.</p>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-3 max-w-lg mx-auto">
                    {CATEGORIES.map(cat => (
                      <div key={cat.id} className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2 sm:p-3 text-center hover:bg-white/[0.06] transition-all duration-300">
                        <span className="text-lg sm:text-2xl block mb-0.5 sm:mb-1" aria-hidden="true">{cat.icon}</span>
                        <span className="text-[6px] xs:text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">{cat.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-[11px] sm:text-xs font-medium">25 questions · 7 categories · 3 minutes</div>
                  <button onClick={startQuiz} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"><Zap className="w-4 h-4 sm:w-5 sm:h-5" />Start The Test</button>
                </div>
              ) : (
                <div>
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold">{getQuestionsAnswered()}/{QUESTIONS.length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2"><span className="text-sm sm:text-base" aria-hidden="true">{currentCategory?.icon}</span><span className="text-white/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">{currentCategory?.label}</span></div>
                    <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100} aria-label="Quiz progress">
                      <div className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                  <div className="mb-4 sm:mb-6"><h3 className="text-[16px] sm:text-[22px] font-black leading-tight text-center px-2 sm:px-0">{QUESTIONS[currentQuestion].text}</h3></div>
                  <div className="space-y-2 sm:space-y-3" role="radiogroup" aria-label={`Question ${currentQuestion + 1} options`}>
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button key={idx} onClick={() => handleAnswer(opt.score)} className="w-full text-left p-3 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group" role="radio" aria-checked={false} tabIndex={0}>
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-rose-400/30 group-hover:bg-rose-500/10 transition-all duration-300">
                            <span className="text-xs sm:text-sm font-bold text-white/40 group-hover:text-rose-300 transition-colors duration-300">{idx + 1}</span>
                          </div>
                          <span className="block text-[14px] sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-rose-200 group-hover:to-amber-200 transition-all duration-300">{opt.text}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-6 sm:mt-10">
                    <button onClick={handleBack} disabled={currentQuestion === 0} className="px-4 sm:px-6 h-[42px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[10px] sm:text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300" aria-label="Previous question">Back</button>
                    <span className="text-white/20 text-[11px] sm:text-xs font-medium">{currentQuestion + 1} / {QUESTIONS.length}</span>
                    <div className="w-[60px] sm:w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* KEY TAKEAWAYS - AI Overview Optimization */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Key Takeaways">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-emerald-500/8 via-teal-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Key <span className="bg-gradient-to-r from-emerald-200 via-teal-300 to-cyan-200 bg-clip-text text-transparent">Takeaways</span></h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                {[
                  { icon: <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Red Flags Matter", desc: "Recognizing warning signs early helps you make informed decisions about your relationship and emotional well-being." },
                  { icon: <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Trust Your Instincts", desc: "If something feels wrong, it probably is. Your intuition is a powerful guide in identifying unhealthy patterns." },
                  { icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Safety First", desc: "Your emotional and physical safety is the top priority. Reach out to trusted friends, family, or professionals if needed." },
                  { icon: <Heart className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Healthy Relationships Exist", desc: "Green flags include trust, respect, open communication, emotional safety, and mutual support. You deserve these." },
                  { icon: <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Change Is Possible", desc: "With mutual commitment and professional support, some unhealthy patterns can be addressed and transformed." },
                  { icon: <Users className="w-4 h-4 sm:w-5 sm:h-5" />, title: "You're Not Alone", desc: "Many people experience relationship challenges. Support is available through counseling, hotlines, and trusted loved ones." },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 sm:gap-4 p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0 text-emerald-400">{item.icon}</div>
                    <div>
                      <h3 className="text-white font-bold text-sm sm:text-base mb-1">{item.title}</h3>
                      <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* HEALTHY VS TOXIC COMPARISON TABLE */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Healthy vs Toxic Relationship Comparison">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-amber-500/5 to-emerald-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Healthy vs <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Toxic Relationship</span></h2>
                <p className="text-white/50 text-[13px] sm:text-base max-w-2xl mx-auto">Understanding the difference between healthy and toxic relationship patterns is essential for recognizing where your relationship stands.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse" role="table" aria-label="Comparison of healthy versus toxic relationship characteristics">
                  <thead>
                    <tr className="border-b border-white/[0.08]">
                      <th className="p-3 sm:p-4 text-white font-black text-xs sm:text-sm uppercase tracking-wider">Category</th>
                      <th className="p-3 sm:p-4 text-emerald-300 font-black text-xs sm:text-sm uppercase tracking-wider">Healthy Relationship</th>
                      <th className="p-3 sm:p-4 text-rose-300 font-black text-xs sm:text-sm uppercase tracking-wider">Toxic Relationship</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { cat: "Communication", healthy: "Open, honest, and respectful dialogue", toxic: "Stonewalling, yelling, dismissiveness" },
                      { cat: "Trust", healthy: "Mutual trust and transparency", toxic: "Suspicion, secrecy, constant checking" },
                      { cat: "Respect", healthy: "Boundaries honored, opinions valued", toxic: "Belittling, mocking, boundary violations" },
                      { cat: "Control", healthy: "Autonomy and independence respected", toxic: "Possessiveness, monitoring, isolation" },
                      { cat: "Conflict", healthy: "Calm resolution, compromise", toxic: "Escalation, blame, silent treatment" },
                      { cat: "Support", healthy: "Emotional encouragement and validation", toxic: "Dismissal, neglect, conditional affection" },
                      { cat: "Growth", healthy: "Personal growth encouraged", toxic: "Stagnation, identity erosion" },
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                        <td className="p-3 sm:p-4 text-white font-bold text-xs sm:text-sm">{row.cat}</td>
                        <td className="p-3 sm:p-4 text-emerald-300/80 text-xs sm:text-sm">{row.healthy}</td>
                        <td className="p-3 sm:p-4 text-rose-300/80 text-xs sm:text-sm">{row.toxic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* FEATURED SNIPPETS - Quick Answer Blocks */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Quick Answers About Toxic Relationships">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-blue-500/8 via-indigo-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Quick <span className="bg-gradient-to-r from-blue-200 via-indigo-300 to-purple-200 bg-clip-text text-transparent">Answers</span></h2>
                <p className="text-white/50 text-[13px] sm:text-base max-w-2xl mx-auto">Concise answers to common questions about toxic relationships, red flags, and emotional abuse.</p>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FEATURED_SNIPPETS.map((snippet, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenSnippet(openSnippet === i ? null : i)} className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300" aria-expanded={openSnippet === i} aria-controls={`snippet-${i}`}>
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{snippet.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-blue-400 shrink-0 transition-transform duration-300 ${openSnippet === i ? "rotate-180" : ""}`} />
                    </button>
                    {openSnippet === i && <div id={`snippet-${i}`} className="px-3 sm:px-6 pb-3 sm:pb-6"><p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{snippet.a}</p></div>}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* EXPERT TIPS */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Expert Tips">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-pink-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Expert <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-pink-200 bg-clip-text text-transparent">Tips</span></h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                {[
                  { icon: <Eye className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Trust Your Gut", desc: "If you consistently feel anxious, drained, or unsafe, your intuition is signaling something important. Don't dismiss these feelings." },
                  { icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Talk to Someone", desc: "Share your concerns with a trusted friend, family member, or therapist. External perspectives can help clarify unhealthy patterns." },
                  { icon: <BookHeart className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Educate Yourself", desc: "Learn about healthy relationship dynamics, attachment styles, and communication techniques. Knowledge is empowering." },
                  { icon: <Shield className="w-4 h-4 sm:w-5 sm:h-5" />, title: "Set Boundaries", desc: "Clearly communicate your limits and enforce them consistently. Healthy boundaries are essential for self-respect and safety." },
                ].map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 sm:gap-4 p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0 text-amber-400">{tip.icon}</div>
                    <div>
                      <h3 className="text-white font-bold text-sm sm:text-base mb-1">{tip.title}</h3>
                      <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{tip.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* COMMON MISTAKES */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Common Mistakes">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-red-500/8 via-rose-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Common <span className="bg-gradient-to-r from-red-200 via-rose-300 to-pink-200 bg-clip-text text-transparent">Mistakes</span></h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                {[
                  { mistake: "Ignoring Early Warning Signs", fix: "Pay attention to red flags from the beginning. Early signs often escalate over time." },
                  { mistake: "Making Excuses for Their Behavior", fix: "Separate intent from impact. Harmful behavior is still harmful regardless of intent." },
                  { mistake: "Thinking You Can Change Them", fix: "Change requires genuine willingness from the other person. You cannot force someone to change." },
                  { mistake: "Staying Because of History", fix: "Past investment doesn't justify future suffering. Your well-being matters more than time spent." },
                  { mistake: "Isolating From Support Systems", fix: "Maintain connections with friends and family. Isolation is a common tactic in toxic relationships." },
                  { mistake: "Dismissing Your Own Feelings", fix: "Your feelings are valid. If you feel hurt, confused, or anxious, those emotions deserve attention." },
                ].map((item, i) => (
                  <div key={i} className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                      <Ban className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
                      <h3 className="text-white font-bold text-sm sm:text-base">{item.mistake}</h3>
                    </div>
                    <p className="text-white/50 text-xs sm:text-sm leading-relaxed ml-6 sm:ml-8"><span className="text-emerald-400 font-bold">✓</span> {item.fix}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ABOUT THIS TEST - EEAT */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="About This Test">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-purple-500/8 via-indigo-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">About <span className="bg-gradient-to-r from-purple-200 via-indigo-300 to-blue-200 bg-clip-text text-transparent">This Test</span></h2>
              </div>
              <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9]">
                <p><strong className="text-white font-bold">Educational Purpose:</strong> This Toxic Relationship Test is designed for educational and self-reflection purposes. It helps individuals identify potential warning signs in their relationships across 7 key categories: Communication, Trust, Respect, Emotional Health, Control, Independence, and Conflict Resolution.</p>
                <p><strong className="text-white font-bold">Not a Clinical Diagnosis:</strong> This assessment is not a diagnostic tool and does not constitute a clinical evaluation. It cannot diagnose personality disorders, mental health conditions, or relationship pathologies.</p>
                <p><strong className="text-white font-bold">Not Mental Health Treatment:</strong> The results and advice provided are for informational purposes only and do not replace professional mental health treatment, therapy, or counseling.</p>
                <p><strong className="text-white font-bold">Results Are Informational:</strong> Your results are based on self-reported answers and should be used as a starting point for reflection and conversation, not as a definitive assessment of your relationship.</p>
                <p><strong className="text-white font-bold">Scoring Methodology:</strong> Each question is scored on a 1–5 scale. Higher scores indicate healthier relationship patterns. Category percentages are calculated by dividing the total score by the maximum possible score for that category. The overall percentage reflects your total across all 7 categories.</p>
                <p><strong className="text-white font-bold">Updated Regularly:</strong> This test is reviewed and updated regularly by the LoveVerse Editorial Team to ensure accuracy and relevance.</p>
                <p className="text-center pt-4"><span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-white/60 text-xs sm:text-sm font-medium"><BookHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />LoveVerse Editorial Team</span></p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* SEO sections */}
        {[
          { title: "What Are Red Flags In A Relationship?", content: [
            "Red flags in a relationship are warning signs that indicate unhealthy, potentially harmful patterns. Unlike green flags which signal health, red flags warn of control, manipulation, disrespect, dishonesty, and emotional abuse. Recognizing these warning signs is essential for protecting your emotional and physical well-being.",
            "<strong>Control</strong> is one of the most serious red flags. A controlling partner may monitor your activities, limit your independence, influence your decisions, and isolate you from loved ones. Control often starts subtly and escalates over time, making it difficult to recognize until it's well-established.",
            "<strong>Disrespect</strong> manifests through belittling, mocking, dismissive behavior, and disregard for boundaries. A disrespectful partner may minimize your feelings, ignore your needs, or treat you as inferior. Respect is non-negotiable in healthy relationships.",
            "<strong>Dishonesty</strong> erodes the foundation of trust. Whether it's small lies or significant deception, dishonesty indicates a lack of respect and integrity. Consistent honesty is essential for building and maintaining trust.",
            "<strong>Emotional Manipulation</strong> includes gaslighting, guilt-tripping, playing the victim, and using affection as a bargaining tool. These tactics create confusion and self-doubt, making it harder to recognize unhealthy patterns.",
          ]},
          { title: "Common Relationship Red Flags", items: [
            { title: "Controlling Behavior", desc: "Controlling behavior is one of the most significant red flags in any relationship. It can manifest as monitoring your whereabouts, checking your phone, dictating who you can see, making decisions without your input, or expecting you to report your activities. Control often begins subtly—framed as 'caring' or 'concern'—but escalates over time." },
            { title: "Lack of Trust", desc: "Trust is the foundation of healthy relationships. When trust is broken through lies, deception, or broken promises, the relationship suffers. Signs of trust issues include constant suspicion, checking up on each other, and difficulty believing what your partner says." },
            { title: "Poor Communication", desc: "Healthy relationships require open, honest communication. Red flags include stonewalling, giving the silent treatment, yelling during disagreements, dismissing feelings, and avoiding important conversations." },
            { title: "Disrespect for Boundaries", desc: "Boundaries are essential for healthy relationships. Red flags include pushing past stated limits, ignoring 'no,' making you feel guilty for having boundaries, and treating your boundaries as unreasonable." },
            { title: "Emotional Unavailability", desc: "A partner who cannot connect emotionally, avoids vulnerability, or dismisses your emotional needs may be emotionally unavailable. This can leave you feeling lonely, unsupported, and frustrated." },
            { title: "Gaslighting", desc: "Gaslighting is a form of emotional manipulation where your partner makes you question your own reality, memory, or perceptions. Phrases like 'That never happened,' 'You're too sensitive,' or 'You're crazy' are common gaslighting tactics." },
          ]},
        ].map((section, si) => (
          <section key={si} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
            <div className="max-w-6xl mx-auto">
              <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/5 via-transparent to-transparent">
                <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">{section.title}</h2>
                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                  {section.content && section.content.map((p, i) => (<p key={i} dangerouslySetInnerHTML={p.startsWith("<") ? { __html: p } : undefined}>{!p.startsWith("<") ? p : undefined}</p>))}
                  {section.items && section.items.map((item, i) => (
                    <div key={i} className="mb-4 sm:mb-8 last:mb-0">
                      <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3"><span className="text-lg sm:text-2xl text-rose-400" aria-hidden="true">⚠</span>{item.title}</h3>
                      <p className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </section>
        ))}

        {/* FAQ */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20" aria-label="Frequently Asked Questions">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-pink-500/5 to-amber-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Frequently Asked <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Questions</span></h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300" aria-expanded={openFaq === i} aria-controls={`faq-${i}`}>
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && <div id={`faq-${i}`} className="px-3 sm:px-6 pb-3 sm:pb-6"><p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{faq.a}</p></div>}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* INTERNAL LINKS - Related Tools */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-8 sm:pb-20" aria-label="Related LoveVerse Tools">
          <div className="max-w-6xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-5 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" /></div>
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-pink-500/5" />
              <div className="relative z-[1]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-white" /></div>
                <h2 className="text-[24px] sm:text-[48px] leading-[1.1] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Explore More <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Love Tools</span></h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-6xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">Discover more relationship tools to assess your connection, identify patterns, and build healthier partnerships.</p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                  {[
                    { href: "/relationship-advice/red-flags/relationship-red-flags", label: "Red Flags Guide", icon: <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: "bg-gradient-to-r from-rose-600 to-pink-500" },
                    { href: "/relationship-advice/relationship-health/signs-of-unhealthy-relationship", label: "Unhealthy Signs", icon: <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: "bg-gradient-to-r from-amber-600 to-rose-500" },
                    { href: "/relationship-advice/green-flags/green-flags-healthy-relationship", label: "Green Flags", icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: "bg-gradient-to-r from-emerald-600 to-teal-500" },
                    { href: "/relationship-advice/communication/how-to-strengthen-a-relationship", label: "Communication", icon: <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/relationship-advice/trust/how-to-build-trust", label: "Trust Building", icon: <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/relationship-advice/trust/how-to-deal-with-jealousy-in-a-relationship", label: "Jealousy", icon: <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/relationship-advice/boundaries/healthy-relationship-boundaries", label: "Boundaries", icon: <Ban className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/relationship-advice/breakups/how-to-get-over-a-breakup-complete-guide", label: "Breakups", icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/love-percentage-calculator", label: "Love Calculator", icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/relationship-compatibility-test", label: "Compatibility", icon: <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/love-bombing-test", label: "Love Bombing", icon: <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/proposal-ideas", label: "Proposal Ideas", icon: <Diamond className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-letters", label: "Love Letters", icon: <BookHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/date-ideas", label: "Date Ideas", icon: <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/couple-bucket-list-generator", label: "Bucket List", icon: <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                  ].map((link, i) => (
                    <a key={i} href={link.href} className={`inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full ${link.color || "border border-white/[0.15] text-white/70 hover:bg-white/[0.06] hover:text-white"} ${link.color ? "text-white font-black shadow-[0_20px_60px_rgba(52,211,153,0.25)]" : ""} font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:scale-[1.03] transition-all duration-300`}>
                      {link.icon}{link.label}
                    </a>
                  ))}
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
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}