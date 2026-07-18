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
  Brain,
  Compass,
  BarChart3,
  Clock,
  TrendingUp,
  Globe,
  Facebook,
  Twitter,
  Send,
  Copy,
  Check,
  Smile,
  Frown,
  Meh,
  HeartHandshake,
  Lightbulb,
  Award,
  Layers,
  Activity,
  UserCheck,
  Lock,
  Phone,
  Home,
  Briefcase,
  Quote,
  ExternalLink,
  Smartphone,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";
import NextLink from "next/link";

/* ---------- COLOR PALETTE ---------- */
const COLORS = {
  bg: "#050816",
  card: "#0F172A",
  primary: "#8B5CF6",
  secondary: "#EC4899",
  success: "#10B981",
  warning: "#F59E0B",
  text: "#FFFFFF",
  muted: "#94A3B8",
};

/* ---------- DIMENSIONS ---------- */
const DIMENSIONS = [
  { id: "emotionalAvailability", label: "Emotional Availability", icon: "💜", description: "Can you be open, vulnerable and emotionally present?" },
  { id: "selfAwareness", label: "Self Awareness", icon: "🧠", description: "Do you understand your needs and behaviors?" },
  { id: "communication", label: "Communication", icon: "💬", description: "Can you express feelings honestly?" },
  { id: "trust", label: "Trust", icon: "🔒", description: "Can you build healthy trust with others?" },
  { id: "boundaries", label: "Boundaries", icon: "🛡️", description: "Can you respect your own needs and limits?" },
  { id: "lifeStability", label: "Life Stability", icon: "⚖️", description: "Do you have a healthy balance in your life?" },
] as const;

type DimensionId = (typeof DIMENSIONS)[number]["id"];

/* ---------- 24 QUESTIONS (6 categories × 4 questions) ---------- */
interface Question {
  id: number;
  category: DimensionId;
  text: string;
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  // Emotional Readiness
  { id: 1, category: "emotionalAvailability", text: "Are you comfortable expressing your feelings?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 2, category: "emotionalAvailability", text: "Can you handle emotional vulnerability?", options: [{ text: "Very well", score: 5 }, { text: "Well", score: 4 }, { text: "Moderately", score: 3 }, { text: "With difficulty", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 3, category: "emotionalAvailability", text: "Have you healed from past relationships?", options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 4, category: "emotionalAvailability", text: "Can you manage emotions during conflict?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  // Self Awareness
  { id: 5, category: "selfAwareness", text: "Do you understand your relationship needs?", options: [{ text: "Very clearly", score: 5 }, { text: "Clearly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Unclear", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 6, category: "selfAwareness", text: "Can you identify unhealthy patterns in yourself?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 7, category: "selfAwareness", text: "Do you know your personal values?", options: [{ text: "Very clearly", score: 5 }, { text: "Clearly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Unclear", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 8, category: "selfAwareness", text: "Do you understand your attachment style?", options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  // Communication
  { id: 9, category: "communication", text: "Can you discuss difficult topics calmly?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 10, category: "communication", text: "Do you actively listen to others?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 11, category: "communication", text: "Can you express concerns respectfully?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 12, category: "communication", text: "Do you avoid passive aggressive behavior?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  // Trust
  { id: 13, category: "trust", text: "Can you trust without excessive fear?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 14, category: "trust", text: "Do you believe most people deserve trust?", options: [{ text: "Strongly agree", score: 5 }, { text: "Agree", score: 4 }, { text: "Neutral", score: 3 }, { text: "Disagree", score: 2 }, { text: "Strongly disagree", score: 1 }] },
  { id: 15, category: "trust", text: "Can you recover from disappointments?", options: [{ text: "Easily", score: 5 }, { text: "Well", score: 4 }, { text: "Moderately", score: 3 }, { text: "With difficulty", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 16, category: "trust", text: "Can you communicate trust concerns?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  // Boundaries
  { id: 17, category: "boundaries", text: "Can you say no when necessary?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 18, category: "boundaries", text: "Do you respect others' boundaries?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 19, category: "boundaries", text: "Can you maintain independence in a relationship?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 20, category: "boundaries", text: "Do you avoid people pleasing?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  // Future Goals
  { id: 21, category: "lifeStability", text: "Do you know what you want from a relationship?", options: [{ text: "Very clearly", score: 5 }, { text: "Clearly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Unclear", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 22, category: "lifeStability", text: "Are your life goals clear?", options: [{ text: "Very clear", score: 5 }, { text: "Clear", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Unclear", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 23, category: "lifeStability", text: "Do you have realistic expectations for relationships?", options: [{ text: "Very realistic", score: 5 }, { text: "Realistic", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Unrealistic", score: 2 }, { text: "Very unrealistic", score: 1 }] },
  { id: 24, category: "lifeStability", text: "Can you commit to personal growth?", options: [{ text: "Always", score: 5 }, { text: "Often", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
];

/* ---------- SCORING ---------- */
interface CategoryScores {
  emotionalAvailability: number; selfAwareness: number; communication: number; trust: number; boundaries: number; lifeStability: number;
}

interface Results {
  totalScore: number; percentage: number; categoryScores: CategoryScores; categoryPercentages: CategoryScores;
  readinessLevel: "ready" | "mostlyReady" | "growing" | "needsReflection" | "focusOnGrowth";
  strengths: string[]; growthAreas: string[]; advice: string[]; strongestCategory: string; weakestCategory: string;
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = { emotionalAvailability: 0, selfAwareness: 0, communication: 0, trust: 0, boundaries: 0, lifeStability: 0 };
  const categoryMax: CategoryScores = { emotionalAvailability: 0, selfAwareness: 0, communication: 0, trust: 0, boundaries: 0, lifeStability: 0 };

  QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    if (answer !== undefined) {
      categoryScores[q.category] += answer;
      categoryMax[q.category] += 5;
    }
  });

  const categoryPercentages = {} as CategoryScores;
  let totalScore = 0, totalMax = 0;
  for (const cat of Object.keys(categoryScores) as DimensionId[]) {
    const max = categoryMax[cat];
    categoryPercentages[cat] = max > 0 ? Math.round((categoryScores[cat] / max) * 100) : 0;
    totalScore += categoryScores[cat];
    totalMax += max;
  }

  const percentage = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

  let readinessLevel: Results["readinessLevel"] = "focusOnGrowth";
  if (percentage >= 90) readinessLevel = "ready";
  else if (percentage >= 75) readinessLevel = "mostlyReady";
  else if (percentage >= 60) readinessLevel = "growing";
  else if (percentage >= 40) readinessLevel = "needsReflection";

  const strengths: string[] = [];
  if (categoryPercentages.emotionalAvailability >= 80) strengths.push("Emotional Availability");
  if (categoryPercentages.selfAwareness >= 80) strengths.push("Self Awareness");
  if (categoryPercentages.communication >= 80) strengths.push("Communication Skills");
  if (categoryPercentages.trust >= 80) strengths.push("Ability to Trust");
  if (categoryPercentages.boundaries >= 80) strengths.push("Healthy Boundaries");
  if (categoryPercentages.lifeStability >= 80) strengths.push("Life Stability & Goals");
  if (strengths.length === 0) {
    const sorted = Object.entries(categoryPercentages).sort(([,a], [,b]) => b - a);
    if (sorted.length > 0) strengths.push(`${DIMENSIONS.find(d => d.id === sorted[0][0])?.label || sorted[0][0]} (developing)`);
  }

  const growthAreas: string[] = [];
  if (categoryPercentages.emotionalAvailability < 70) growthAreas.push("Building Emotional Availability");
  if (categoryPercentages.selfAwareness < 70) growthAreas.push("Developing Self Awareness");
  if (categoryPercentages.communication < 70) growthAreas.push("Improving Communication");
  if (categoryPercentages.trust < 70) growthAreas.push("Building Trust");
  if (categoryPercentages.boundaries < 70) growthAreas.push("Strengthening Boundaries");
  if (categoryPercentages.lifeStability < 70) growthAreas.push("Clarifying Life Goals");
  if (growthAreas.length === 0 && percentage < 90) growthAreas.push("Fine-tuning Relationship Readiness");

  const advice: string[] = [];
  if (categoryPercentages.emotionalAvailability < 80) advice.push("Practice expressing your feelings openly in safe environments. Journaling can help you identify and articulate emotions.");
  if (categoryPercentages.selfAwareness < 80) advice.push("Invest time in self-reflection. Consider therapy or coaching to better understand your patterns and needs.");
  if (categoryPercentages.communication < 80) advice.push("Learn active listening techniques and practice 'I feel' statements to express yourself clearly.");
  if (categoryPercentages.trust < 80) advice.push("Work on trust gradually. Start with small acts of vulnerability and build from there.");
  if (categoryPercentages.boundaries < 80) advice.push("Practice setting small boundaries first. Remember that healthy boundaries protect both you and your partner.");
  if (categoryPercentages.lifeStability < 80) advice.push("Take time to clarify your personal goals before entering a relationship. A strong foundation starts with you.");
  if (advice.length === 0) advice.push("Continue nurturing your strong foundation. You're well-prepared for a healthy relationship.");
  if (percentage < 50) advice.push("Consider working with a relationship counselor or coach to build your readiness foundation.");
  if (growthAreas.length > 3) advice.push("Focus on one growth area at a time. Personal growth is a journey, not a race.");

  const catLabels: Record<string, string> = { emotionalAvailability: "emotional availability", selfAwareness: "self awareness", communication: "communication", trust: "trust", boundaries: "boundaries", lifeStability: "life stability" };
  let strongestCat = "", strongestVal = 0, weakestCat = "", weakestVal = 100;
  for (const cat of Object.keys(categoryPercentages) as DimensionId[]) {
    if (categoryPercentages[cat] > strongestVal) { strongestVal = categoryPercentages[cat]; strongestCat = cat; }
    if (categoryPercentages[cat] < weakestVal) { weakestVal = categoryPercentages[cat]; weakestCat = cat; }
  }

  return {
    totalScore, percentage, categoryScores, categoryPercentages, readinessLevel,
    strengths, growthAreas, advice,
    strongestCategory: catLabels[strongestCat] || "relationship readiness",
    weakestCategory: catLabels[weakestCat] || "growth area",
  };
}

const READINESS_LABELS: Record<string, { label: string; description: string; subtitle: string; color: string }> = {
  ready: { label: "Relationship Ready", description: "You demonstrate strong emotional maturity, healthy communication habits and clear relationship expectations. You are well-prepared for a healthy partnership.", subtitle: "Excellent Readiness", color: "#10B981" },
  mostlyReady: { label: "Mostly Ready", description: "You have a solid foundation of relationship readiness with some areas that could benefit from further development. Continue nurturing your strengths.", subtitle: "Strong Readiness", color: "#8B5CF6" },
  growing: { label: "Growing Readiness", description: "You are developing important relationship skills and self-awareness. Focus on strengthening your weaker areas to build a more solid foundation.", subtitle: "Developing", color: "#F59E0B" },
  needsReflection: { label: "Needs Reflection", description: "Several areas of relationship readiness need attention. Take time for self-reflection and personal growth before entering a serious relationship.", subtitle: "Needs Work", color: "#EC4899" },
  focusOnGrowth: { label: "Focus on Personal Growth", description: "This is an important time to invest in yourself. Focus on healing, self-discovery, and building a strong foundation before pursuing a relationship.", subtitle: "Growth Phase", color: "#EF4444" },
};

/* ---------- REUSABLE COMPONENTS ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>{icon}</div>
);

function CircularMeter({ percentage, color = "#8B5CF6", size = 200, strokeWidth = 12, label }: { percentage: number; color?: string; size?: number; strokeWidth?: number; label?: string }) {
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
  const meterColor = percentage >= 75 ? "#10B981" : percentage >= 60 ? "#F59E0B" : percentage >= 40 ? "#EC4899" : "#EF4444";
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(139,92,246,0.3)]">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={meterColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(139,92,246,0.3)]">{displayPct}%</span>
        {label && <span className="text-white/60 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider mt-0.5 sm:mt-1">{label}</span>}
      </div>
    </div>
  );
}

function GlassCard({ children, className = "", glowColor = "from-violet-500/10 via-pink-500/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" /></div>
      <div className="relative z-[1]">{children}</div>
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} />
    </div>
  );
}

function AnimatedBar({ label, value, color, icon }: { label: string; value: number; color: string; icon: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(value), 500); return () => clearTimeout(t); }, [value]);
  const barColor = value >= 75 ? "#10B981" : value >= 60 ? "#F59E0B" : value >= 40 ? "#EC4899" : "#EF4444";
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2"><span className="text-base sm:text-lg">{icon}</span><span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span></div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, #8B5CF6)`, boxShadow: `0 0 20px ${barColor}40` }} />
      </div>
    </div>
  );
}

/* ---------- FAQ DATA ---------- */
const FAQ_DATA = [
  { q: "Is this relationship readiness test accurate?", a: "This assessment is designed as a self-reflection tool and educational guide rather than a clinical evaluation. It provides meaningful insights into your emotional availability, communication habits, and relationship preparedness based on established psychological frameworks." },
  { q: "Can I improve my readiness score?", a: "Yes. Emotional growth, communication skills and self-awareness can all improve over time with intentional practice, self-reflection, and sometimes professional guidance. Many people find their readiness increases significantly after focused personal development work." },
  { q: "Is relationship readiness the same as relationship compatibility?", a: "No. Readiness measures your personal preparedness for a relationship, while compatibility measures how well two people match in values, communication styles, and life goals. You can be ready for a relationship but not compatible with a specific person." },
  { q: "Can I retake the assessment?", a: "Yes, you can retake the Relationship Readiness Test as many times as you like. It can be valuable to retake it after periods of personal growth to see how your readiness has evolved." },
  { q: "Is the test free?", a: "Yes, the Relationship Readiness Test is completely free. There are no hidden charges, no subscriptions, and no sign-ups required." },
  { q: "How long does it take?", a: "The assessment takes approximately 5-10 minutes to complete. There are 24 questions across 6 dimensions of relationship readiness." },
  { q: "What does a good readiness score look like?", a: "A score of 75% or higher indicates strong relationship readiness. Scores between 60-74% show growing readiness, while scores below 60% suggest areas that may benefit from personal development before entering a serious relationship." },
  { q: "Can I take this test with my partner?", a: "Absolutely! Taking the test together can be a valuable exercise to understand each other's readiness levels and discuss areas where you can support each other's growth." },
];

/* ---------- EXPERT INSIGHTS CONTENT ---------- */
const EXPERT_INSIGHTS = [
  {
    title: "Emotional Intelligence",
    content: "Emotional intelligence is the foundation of relationship readiness. It involves recognizing, understanding, and managing your own emotions while also being attuned to the emotions of others. People with high emotional intelligence can navigate conflicts constructively, express their needs clearly, and create emotional safety in relationships. Research shows that emotional intelligence is a stronger predictor of relationship success than many other factors."
  },
  {
    title: "Accountability",
    content: "Being ready for a relationship means taking responsibility for your actions, words, and their impact on others. Accountable individuals apologize sincerely, make amends when needed, and consistently work on personal growth. They don't blame their partner for their own emotional reactions and understand that healthy relationships require mutual responsibility."
  },
  {
    title: "Healthy Boundaries",
    content: "Boundaries are essential for relationship readiness. They define where you end and another person begins. People with healthy boundaries can say no without guilt, respect others' limits, and maintain their identity within a relationship. Boundaries aren't walls—they're guidelines that protect the integrity of both individuals and the relationship itself."
  },
  {
    title: "Communication Skills",
    content: "Effective communication is the lifeblood of healthy relationships. Being ready means you can express your feelings honestly, listen actively, and navigate difficult conversations with respect. It means avoiding passive-aggressive behavior, using 'I feel' statements, and creating space for your partner to express themselves without fear of judgment."
  },
  {
    title: "Self Respect",
    content: "Self-respect is non-negotiable for relationship readiness. It means valuing yourself enough to walk away from situations that don't serve you, maintaining your standards, and not settling for less than you deserve. Self-respect also means taking care of your physical, emotional, and mental well-being independent of a relationship."
  },
  {
    title: "Conflict Resolution",
    content: "Every relationship faces conflict. What matters is how you handle it. Relationship-ready individuals can disagree without being disrespectful, seek understanding rather than victory, and repair ruptures in connection. They understand that conflict, when handled well, can actually strengthen a relationship rather than weaken it."
  },
  {
    title: "Relationship Goals",
    content: "Knowing what you want from a relationship is a sign of readiness. This includes understanding your values, life goals, and what you're looking for in a partner. People who are ready for relationships have realistic expectations—they understand that no relationship is perfect and that building a life together requires effort, compromise, and commitment."
  },
  {
    title: "Trust Building",
    content: "Trust is built through consistency, reliability, and transparency over time. Being ready for a relationship means you can extend trust while also maintaining appropriate discernment. It means you've healed from past betrayals enough to not project past hurts onto new relationships, and you can communicate trust concerns constructively."
  },
];

/* ---------- HEALTHY RELATIONSHIP FOUNDATIONS ---------- */
const FOUNDATIONS = [
  { icon: <Shield className="w-5 h-5 sm:w-7 sm:h-7" />, title: "Trust", desc: "Trust creates emotional safety and forms the bedrock of every healthy relationship." },
  { icon: <HeartHandshake className="w-5 h-5 sm:w-7 sm:h-7" />, title: "Respect", desc: "Mutual respect strengthens connection and honors each person's autonomy." },
  { icon: <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7" />, title: "Communication", desc: "Open communication prevents misunderstandings and deepens intimacy." },
  { icon: <Users className="w-5 h-5 sm:w-7 sm:h-7" />, title: "Support", desc: "Healthy partners encourage each other's growth and celebrate successes." },
  { icon: <UserCheck className="w-5 h-5 sm:w-7 sm:h-7" />, title: "Independence", desc: "Strong relationships allow individuality and personal space to thrive." },
  { icon: <Award className="w-5 h-5 sm:w-7 sm:h-7" />, title: "Commitment", desc: "Long-term success requires consistent effort and dedication to growth." },
];

/* ---------- RELATED TOOLS ---------- */
const RELATED_TOOLS = [
  { href: "/love-tools/relationship-compatibility-test", label: "Compatibility Test", icon: <HeartHandshake className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/marriage-compatibility-test", label: "Marriage Test", icon: <Diamond className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/attachment-style-test", label: "Attachment Style", icon: <Brain className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/communication-style-test-new", label: "Communication Style", icon: <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/relationship-personality-test", label: "Personality Test", icon: <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/love-language-quiz", label: "Love Language", icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/red-flag-test", label: "Red Flag Test", icon: <Flag className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/green-flag-test", label: "Green Flag Test", icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/love-bombing-test", label: "Love Bombing", icon: <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
  { href: "/love-tools/toxic-relationship-test", label: "Toxic Test", icon: <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
];

export default function RelationshipReadinessTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const quizRef = useRef<HTMLDivElement>(null);

  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = (score: number) => {
    const newAnswers = { ...answers, [currentQuestion + 1]: score };
    setAnswers(newAnswers);
    if (currentQuestion < QUESTIONS.length - 1) { setCurrentQuestion(currentQuestion + 1); }
    else { const calculated = calculateResults(newAnswers); setResults(calculated); setTimeout(() => { resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100); }
  };

  const handleBack = () => { if (currentQuestion > 0) { const newAnswers = { ...answers }; delete newAnswers[currentQuestion + 1]; setAnswers(newAnswers); setCurrentQuestion(currentQuestion - 1); } };
  const resetQuiz = () => { setCurrentQuestion(0); setAnswers({}); setResults(null); setShowIntro(true); };

  const shareResult = async () => {
    if (!results) return;
    const levelInfo = READINESS_LABELS[results.readinessLevel];
    const text = `💜 LOVEVERSE 💜\n\nRelationship Readiness Test\nScore: ${results.percentage}%\nStatus: ${levelInfo.label}\n\nDiscover your readiness at myloveverse.com`;
    try { await navigator.share({ title: "LoveVerse Relationship Readiness Test", text, url: "https://myloveverse.com" }); }
    catch { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const shareOnPlatform = (platform: string) => {
    if (!results) return;
    const text = `I scored ${results.percentage}% on the Relationship Readiness Test. Check your readiness on LoveVerse!`;
    const url = "https://myloveverse.com/love-tools/relationship-readiness-test";
    const encodedText = encodeURIComponent(text);
    const encodedUrl = encodeURIComponent(url);
    let shareUrl = "";
    switch (platform) {
      case "whatsapp": shareUrl = `https://wa.me/?text=${encodedText}%20${encodedUrl}`; break;
      case "facebook": shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`; break;
      case "twitter": shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`; break;
      case "telegram": shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`; break;
    }
    if (shareUrl) window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const levelInfo = results ? READINESS_LABELS[results.readinessLevel] : null;
  const getQuestionsAnswered = () => Object.keys(answers).length;
  const currentCategory = currentQuestion < QUESTIONS.length ? DIMENSIONS.find(d => d.id === QUESTIONS[currentQuestion]?.category) : null;

  const scrollToQuiz = () => {
    setShowIntro(false);
    setTimeout(() => quizRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Relationship Readiness Test", description: "Take the LoveVerse Relationship Readiness Test to discover if you're emotionally, mentally and practically prepared for a healthy relationship.", url: "https://myloveverse.com/love-tools/relationship-readiness-test", applicationCategory: "SelfAssessment", operatingSystem: "All" }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_DATA.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Quiz", name: "Relationship Readiness Test", description: "Assess your emotional availability, communication habits, self-awareness, boundaries, trust and relationship goals.", educationalAlignment: { "@type": "AlignmentObject", alignmentType: "educationalSubject", targetName: "Relationship Psychology" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "HowTo", name: "How to Take the Relationship Readiness Test", step: [{ "@type": "HowToStep", position: 1, text: "Answer 24 questions across 6 dimensions of relationship readiness." }, { "@type": "HowToStep", position: 2, text: "Get your personalized readiness score and category breakdown." }, { "@type": "HowToStep", position: 3, text: "Review your strengths, growth areas, and expert guidance." }] }) }} />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#050816_0%,#0F172A_35%,#020617_100%)]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Brain className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[18%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[25%] left-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-purple-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<Compass className="w-3 h-3 sm:w-4 sm:h-4 text-purple-300/20" />} className="top-[42%] left-[5%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Shield className="w-3 h-3 sm:w-4 sm:h-4 text-purple-300/20" />} className="top-[55%] right-[10%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-purple-300/20 fill-purple-300/20" />} className="top-[70%] left-[8%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-purple-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow hidden sm:block" />
        </div>
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-violet-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-pink-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-purple-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ===== SECTION 1 — HERO ===== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-purple-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-purple-300/50" />Psychology-Based Self Assessment
              </div>
            </div>
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[28px] xs:text-[30px] sm:text-[60px] lg:text-[70px] xl:text-[90px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Relationship{" "}
                <span className="block bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent mt-1 sm:mt-2">Readiness Test</span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Discover whether you're emotionally, mentally and practically prepared for a healthy relationship.
              </p>
              <p className="text-white/30 text-[11px] sm:text-sm max-w-7xl mx-auto mt-2 sm:mt-4 px-2 sm:px-0">
                Evaluate your emotional availability, communication habits, self-awareness, boundaries, trust and relationship goals through our comprehensive readiness assessment.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 md:gap-5">
              <button onClick={scrollToQuiz} className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                <Zap className="w-3.5 h-3.5 md:w-4 md:h-4" />
                Start Assessment
                <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => scrollToSection("how-it-works")} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white">
                How It Works
              </button>
            </div>
            {/* Trust Indicators */}
            <div className="mt-8 md:mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-10">
              {[
                { icon: <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" />, label: "Free Assessment" },
                { icon: <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" />, label: "Instant Results" },
                { icon: <Smartphone className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" />, label: "Mobile Friendly" },
                { icon: <Lightbulb className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-400" />, label: "Personalized Insights" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-1.5 md:gap-2">
                  {item.icon}
                  <span className="text-[10px] md:text-xs text-white/50 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
            {/* Scroll indicator */}
            <div className="mt-10 md:mt-16 flex flex-col items-center animate-bounce">
              <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-purple-400/40 to-transparent" />
            </div>
          </div>
        </section>

        {/* ===== SECTION 2 — WHAT IS RELATIONSHIP READINESS ===== */}
        <section id="how-it-works" className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-5 sm:p-14" glowColor="from-violet-500/10 via-pink-500/5 to-transparent">
              <div className="text-center mb-4 sm:mb-8">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-3 sm:mb-4"><Brain className="w-3 h-3 sm:w-4 sm:h-4" />Understanding Readiness</div>
              </div>
              <h2 className="text-[22px] sm:text-[40px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black text-center mb-4 sm:mb-6">
                What Does It Mean To Be <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">Ready For A Relationship?</span>
              </h2>
              <div className="max-w-7xl mx-auto text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4 text-center">
                <p>Being ready for a relationship goes beyond wanting companionship. Healthy relationships often require emotional availability, communication skills, self-awareness, trust, personal stability and clear expectations.</p>
                <p>Understanding your readiness can help create stronger and healthier future relationships. Our comprehensive assessment evaluates you across six essential dimensions of relationship readiness.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ===== SECTION 3 — READINESS DIMENSIONS (Bento Grid) ===== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-6 sm:mb-10">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-3 sm:mb-4"><Layers className="w-3 h-3 sm:w-4 sm:h-4" />Readiness Dimensions</div>
              <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black">
                Six Pillars of <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">Relationship Readiness</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {DIMENSIONS.map((dim) => (
                <GlassCard key={dim.id} className="p-4 sm:p-8 text-center" glowColor="from-violet-500/5 via-transparent to-transparent">
                  <span className="text-3xl sm:text-5xl block mb-3 sm:mb-4">{dim.icon}</span>
                  <h3 className="text-[16px] sm:text-[22px] font-black mb-2 sm:mb-3">{dim.label}</h3>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{dim.description}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SECTION 4 — QUIZ EXPERIENCE ===== */}
        <section ref={quizRef} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-violet-500/10 via-pink-500/5 to-purple-500/5">
              {results ? (
                /* ===== RESULTS DASHBOARD ===== */
                <div ref={resultRef} className="space-y-6 sm:space-y-10">
                  {/* Readiness Score */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6"><Heart className="w-3 h-3 sm:w-4 sm:h-4" />Your Readiness Score</div>
                    <div className="mb-3 sm:mb-4 scale-[0.85] sm:scale-100 origin-top"><CircularMeter percentage={results.percentage} color="#8B5CF6" size={180} /></div>
                    <div className="inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                      <h3 className="text-[18px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">{levelInfo?.label}</h3>
                    </div>
                    <p className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 font-bold text-[11px] sm:text-sm mb-2 sm:mb-4">
                      {results.readinessLevel === "ready" ? <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> : <Activity className="w-3 h-3 sm:w-4 sm:h-4" />}{levelInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-md mx-auto font-medium mt-1 sm:mt-2 px-2 sm:px-0">{levelInfo?.description}</p>
                  </div>

                  {/* Score Categories */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-violet-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />Score Categories</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-3">
                      {[
                        { range: "90-100", label: "Relationship Ready", color: "from-emerald-500/20 to-emerald-500/5", textColor: "text-emerald-400" },
                        { range: "75-89", label: "Mostly Ready", color: "from-violet-500/20 to-violet-500/5", textColor: "text-violet-400" },
                        { range: "60-74", label: "Growing Readiness", color: "from-amber-500/20 to-amber-500/5", textColor: "text-amber-400" },
                        { range: "40-59", label: "Needs Reflection", color: "from-pink-500/20 to-pink-500/5", textColor: "text-pink-400" },
                        { range: "Below 40", label: "Focus on Growth", color: "from-red-500/20 to-red-500/5", textColor: "text-red-400" },
                      ].map((cat) => (
                        <div key={cat.range} className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${cat.color} border border-white/[0.06] p-3 sm:p-4 text-center`}>
                          <p className={`text-[18px] sm:text-[28px] font-black ${cat.textColor}`}>{cat.range}</p>
                          <p className="text-white/60 text-[10px] sm:text-xs font-medium mt-1">{cat.label}</p>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Readiness Breakdown */}
                  <div>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Target className="w-3 h-3 sm:w-4 sm:h-4" />Readiness Breakdown</div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {DIMENSIONS.map(dim => (
                        <AnimatedBar key={dim.id} label={dim.label} value={results.categoryPercentages[dim.id]} color={dim.icon} icon={dim.icon} />
                      ))}
                    </div>
                  </div>

                  {/* Your Strengths */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Award className="w-3 h-3 sm:w-4 sm:h-4" />Your Strengths</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.strengths.map((strength, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0"><CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /></span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{strength}</span>
                        </div>
                      ))}
                      {results.strengths.length === 0 && <p className="text-white/40 text-xs sm:text-sm col-span-1 sm:col-span-2 text-center py-3 sm:py-4">Focus on building your readiness foundation.</p>}
                    </div>
                  </GlassCard>

                  {/* Growth Opportunities */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-amber-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Lightbulb className="w-3 h-3 sm:w-4 sm:h-4" />Growth Opportunities</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.growthAreas.map((area, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0"><Lightbulb className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" /></span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{area}</span>
                        </div>
                      ))}
                      {results.growthAreas.length === 0 && <p className="text-white/40 text-xs sm:text-sm col-span-1 sm:col-span-2 text-center py-3 sm:py-4">Excellent readiness across all dimensions!</p>}
                    </div>
                  </GlassCard>

                  {/* Expert Guidance */}
                  <GlassCard className="p-4 sm:p-10" glowColor="from-violet-500/8 via-pink-500/5 to-purple-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />Personalized Guidance</div>
                    </div>
                    <div className="text-center max-w-7xl mx-auto mb-4 sm:mb-6">
                      <p className="text-white/70 text-[13px] sm:text-base leading-relaxed font-medium px-2 sm:px-0">
                        Your strongest area is <span className="text-emerald-400 font-bold">{results.strongestCategory}</span>. Your growth area is <span className="text-amber-400 font-bold">{results.weakestCategory}</span>. Focus on maintaining your strengths while developing areas for growth.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.advice.map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-violet-500 to-pink-400 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Share Results */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(139,92,246,0.2)]">
                      {copied ? <><Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Copied!</> : <><Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"><RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Take Test Again</button>
                  </div>

                  {/* Share Buttons */}
                  <div className="text-center">
                    <p className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] mb-3 sm:mb-4">Share on Social</p>
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                      <button onClick={() => shareOnPlatform("whatsapp")} className="inline-flex items-center gap-2 px-4 sm:px-6 h-[38px] sm:h-[44px] rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] hover:bg-emerald-500/30 transition-all duration-300"><Send className="w-3 h-3 sm:w-3.5 sm:h-3.5" />WhatsApp</button>
                      <button onClick={() => shareOnPlatform("facebook")} className="inline-flex items-center gap-2 px-4 sm:px-6 h-[38px] sm:h-[44px] rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] hover:bg-blue-500/30 transition-all duration-300"><Facebook className="w-3 h-3 sm:w-3.5 sm:h-3.5" />Facebook</button>
                      <button onClick={() => shareOnPlatform("twitter")} className="inline-flex items-center gap-2 px-4 sm:px-6 h-[38px] sm:h-[44px] rounded-full bg-sky-500/20 border border-sky-500/30 text-sky-300 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] hover:bg-sky-500/30 transition-all duration-300"><Twitter className="w-3 h-3 sm:w-3.5 sm:h-3.5" />X</button>
                      <button onClick={() => shareOnPlatform("telegram")} className="inline-flex items-center gap-2 px-4 sm:px-6 h-[38px] sm:h-[44px] rounded-full bg-blue-400/20 border border-blue-400/30 text-blue-300 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] hover:bg-blue-400/30 transition-all duration-300"><Send className="w-3 h-3 sm:w-3.5 sm:h-3.5" />Telegram</button>
                      <button onClick={shareResult} className="inline-flex items-center gap-2 px-4 sm:px-6 h-[38px] sm:h-[44px] rounded-full bg-white/10 border border-white/20 text-white/60 text-[10px] sm:text-xs font-bold uppercase tracking-[0.08em] hover:bg-white/20 transition-all duration-300"><Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />Copy Link</button>
                    </div>
                  </div>

                  {/* Result Card for Sharing */}
                  <GlassCard className="p-5 sm:p-12 text-center" glowColor="from-violet-500/15 via-pink-500/10 to-purple-500/5">
                    <p className="text-purple-300 text-[10px] sm:text-sm font-black tracking-[0.18em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-6"><Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-purple-300 mr-0.5 sm:mr-1" />LOVEVERSE<Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-purple-300 ml-0.5 sm:ml-1" /></p>
                    <p className="text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3">Relationship Readiness Test</p>
                    <p className="text-[32px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent mb-2 sm:mb-4">{results.percentage}%</p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 font-bold text-[11px] sm:text-sm mb-2 sm:mb-4">{levelInfo?.label}</div>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase">myloveverse.com</p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ===== INTRO STATE ===== */
                <div className="text-center space-y-5 sm:space-y-8">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(139,92,246,0.3)]"><Brain className="w-6 h-6 sm:w-9 sm:h-9 text-white" /></div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black mb-3 sm:mb-4">Are You Ready For <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">Love?</span></h2>
                    <p className="text-white/50 text-[13px] sm:text-base leading-relaxed max-w-7xl mx-auto px-2 sm:px-0">This comprehensive assessment evaluates your emotional availability, communication habits, self-awareness, boundaries, trust, and life stability.</p>
                    <p className="text-white/40 text-[13px] sm:text-base leading-relaxed max-w-7xl mx-auto mt-2 sm:mt-4 px-2 sm:px-0">Answer 24 questions across 6 dimensions to discover your relationship readiness score and personalized insights.</p>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5 sm:gap-3 max-w-lg mx-auto">
                    {DIMENSIONS.map(dim => (
                      <div key={dim.id} className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2 sm:p-3 text-center hover:bg-white/[0.06] transition-all duration-300">
                        <span className="text-lg sm:text-2xl block mb-0.5 sm:mb-1">{dim.icon}</span>
                        <span className="text-[5px] xs:text-[6px] sm:text-[8px] text-white/50 font-bold leading-tight block">{dim.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-[11px] sm:text-xs font-medium">24 questions · 6 dimensions · 5-10 minutes</div>
                  <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-violet-600 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(139,92,246,0.25)]"><Zap className="w-4 h-4 sm:w-5 sm:h-5" />Start The Assessment</button>
                </div>
              ) : (
                /* ===== QUIZ STATE ===== */
                <div>
                  {/* Progress Tracker */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold">{getQuestionsAnswered()}/{QUESTIONS.length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                      <span className="text-sm sm:text-base">{currentCategory?.icon}</span>
                      <span className="text-white/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">{currentCategory?.label}</span>
                    </div>
                    {/* Sticky Progress Bar */}
                    <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06] sticky top-0 z-10">
                      <div className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                  <div className="mb-4 sm:mb-6">
                    <h3 className="text-[16px] sm:text-[22px] font-black leading-tight text-center px-2 sm:px-0">{QUESTIONS[currentQuestion].text}</h3>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button key={idx} onClick={() => handleAnswer(opt.score)} className="w-full text-left p-3 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group">
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-purple-400/30 group-hover:bg-purple-500/10 transition-all duration-300">
                            <span className="text-xs sm:text-sm font-bold text-white/40 group-hover:text-purple-300 transition-colors duration-300">{idx + 1}</span>
                          </div>
                          <span className="block text-[14px] sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-200 group-hover:to-pink-200 transition-all duration-300">{opt.text}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-6 sm:mt-10">
                    <button onClick={handleBack} disabled={currentQuestion === 0} className="px-4 sm:px-6 h-[42px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[10px] sm:text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300">Back</button>
                    <span className="text-white/20 text-[11px] sm:text-xs font-medium">{currentQuestion + 1} / {QUESTIONS.length}</span>
                    <div className="w-[60px] sm:w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ===== SECTION 9 — EXPERT INSIGHTS ===== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-5 sm:p-14" glowColor="from-violet-500/8 via-pink-500/5 to-purple-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-3 sm:mb-4"><BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />Expert Insights</div>
                <h2 className="text-[22px] sm:text-[40px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black">
                  Characteristics Of People Ready For <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">Healthy Relationships</span>
                </h2>
              </div>
              <div className="space-y-6 sm:space-y-10">
                {EXPERT_INSIGHTS.map((insight, i) => (
                  <div key={i} className="border-b border-white/[0.06] pb-5 sm:pb-8 last:border-0 last:pb-0">
                    <h3 className="text-[16px] sm:text-[24px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                      <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-400 flex items-center justify-center text-[10px] sm:text-sm text-white font-black shrink-0">{i + 1}</span>
                      {insight.title}
                    </h3>
                    <p className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9]">{insight.content}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ===== SECTION 10 — HEALTHY RELATIONSHIP FOUNDATION ===== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-6 sm:mb-10">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-3 sm:mb-4"><HeartHandshake className="w-3 h-3 sm:w-4 sm:h-4" />Foundation</div>
              <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black">
                Healthy Relationship <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">Foundation</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {FOUNDATIONS.map((item, i) => (
                <GlassCard key={i} className="p-4 sm:p-8 text-center" glowColor="from-violet-500/5 via-transparent to-transparent">
                  <div className="text-purple-400/80 mb-3 sm:mb-4 flex justify-center">{item.icon}</div>
                  <h3 className="text-[16px] sm:text-[22px] font-black mb-2 sm:mb-3">{item.title}</h3>
                  <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{item.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-violet-500/8 via-pink-500/5 to-purple-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Frequently Asked <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">Questions</span></h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300">
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-purple-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && <div className="px-3 sm:px-6 pb-3 sm:pb-6"><p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{faq.a}</p></div>}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ===== RELATED TOOLS ===== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-5 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" /></div>
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-pink-500/5" />
              <div className="relative z-[1]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(139,92,246,0.3)]"><Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-white" /></div>
                <h2 className="text-[24px] sm:text-[48px] leading-[1.1] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Ready To Learn More <span className="bg-gradient-to-r from-purple-200 via-pink-300 to-purple-200 bg-clip-text text-transparent">About Yourself?</span></h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-7xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">Explore LoveVerse's psychology tests, compatibility assessments and relationship tools to better understand yourself and your future relationships.</p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                  {RELATED_TOOLS.map((link, i) => (
                    <NextLink key={i} href={link.href} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 hover:bg-white/[0.06] hover:text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:scale-[1.03] transition-all duration-300">
                      {link.icon}{link.label}
                    </NextLink>
                  ))}
                </div>
                <div className="mt-6 sm:mt-8">
                  <NextLink href="/love-tools" className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-12 h-[48px] sm:h-[60px] rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(139,92,246,0.25)]">
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />Explore All Relationship Tools <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </NextLink>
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