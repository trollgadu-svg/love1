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
  { id: 1, category: "communication", text: "Can you openly discuss concerns without fear?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 2, category: "communication", text: "Does your partner listen when you express feelings?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 3, category: "communication", text: "Do you feel heard and understood in conversations?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 4, category: "communication", text: "Does your partner dismiss or invalidate your feelings?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 5, category: "trust", text: "Do you trust your partner completely?", isRedFlag: false, options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 6, category: "trust", text: "Do you feel the need to constantly check on them?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 7, category: "trust", text: "Has your partner been honest about their past?", isRedFlag: false, options: [{ text: "Completely honest", score: 5 }, { text: "Mostly honest", score: 4 }, { text: "Somewhat honest", score: 3 }, { text: "Not very honest", score: 2 }, { text: "Deceitful", score: 1 }] },
  { id: 8, category: "trust", text: "Do you suspect your partner hides things from you?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 9, category: "respect", text: "Does your partner respect your boundaries?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 10, category: "respect", text: "Does your partner belittle or mock you?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 11, category: "respect", text: "Do you feel valued and appreciated by your partner?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 12, category: "respect", text: "Does your partner make decisions without considering you?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 13, category: "emotionalHealth", text: "Do you feel emotionally safe with your partner?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 14, category: "emotionalHealth", text: "Do you feel anxious about the relationship?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 15, category: "emotionalHealth", text: "Does your partner support you during difficult times?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 16, category: "emotionalHealth", text: "Do you feel drained after interacting with partner?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 17, category: "control", text: "Does your partner try to control what you do?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 18, category: "control", text: "Are you free to see friends and family without guilt?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 19, category: "control", text: "Does your partner get jealous or possessive?", isRedFlag: true, options: [{ text: "Never", score: 5 }, { text: "Rarely", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Often", score: 2 }, { text: "Always", score: 1 }] },
  { id: 20, category: "control", text: "Do you feel you can make your own decisions?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 21, category: "independence", text: "Do you maintain friendships outside the relationship?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 22, category: "independence", text: "Does your partner encourage your hobbies and interests?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 23, category: "independence", text: "Do you feel you could be fine on your own?", isRedFlag: false, options: [{ text: "Completely", score: 5 }, { text: "Mostly", score: 4 }, { text: "Somewhat", score: 3 }, { text: "Barely", score: 2 }, { text: "Not at all", score: 1 }] },
  { id: 24, category: "conflictResolution", text: "Can you resolve conflicts calmly with your partner?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
  { id: 25, category: "conflictResolution", text: "Does your partner apologize when they're wrong?", isRedFlag: false, options: [{ text: "Always", score: 5 }, { text: "Usually", score: 4 }, { text: "Sometimes", score: 3 }, { text: "Rarely", score: 2 }, { text: "Never", score: 1 }] },
];

// Scoring logic
interface CategoryScores {
  communication: number; trust: number; respect: number; emotionalHealth: number; control: number; independence: number; conflictResolution: number;
}

interface Results {
  totalScore: number; percentage: number; categoryScores: CategoryScores; categoryPercentages: CategoryScores;
  riskLevel: "healthy" | "someConcerns" | "concerning" | "highlyConcerning";
  greenFlags: string[]; redFlags: string[]; advice: string[]; strongestCategory: string;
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

  const greenFlags: string[] = [];
  if (categoryPercentages.communication >= 80) greenFlags.push("✓ Healthy communication");
  if (categoryPercentages.trust >= 80) greenFlags.push("✓ Strong trust");
  if (categoryPercentages.respect >= 80) greenFlags.push("✓ Mutual respect");
  if (categoryPercentages.emotionalHealth >= 80) greenFlags.push("✓ Emotional safety");
  if (categoryPercentages.independence >= 80) greenFlags.push("✓ Healthy independence");
  if (categoryPercentages.conflictResolution >= 80) greenFlags.push("✓ Good conflict resolution");
  if (greenFlags.length === 0) {
    if (categoryPercentages.communication >= 60) greenFlags.push("✓ Some communication present");
    if (categoryPercentages.trust >= 60) greenFlags.push("✓ Some trust present");
  }

  const redFlags: string[] = [];
  if (categoryPercentages.control < 60) redFlags.push("⚠ Controlling behaviors");
  if (categoryPercentages.respect < 60) redFlags.push("⚠ Disrespectful patterns");
  if (categoryPercentages.communication < 60) redFlags.push("⚠ Communication barriers");
  if (categoryPercentages.emotionalHealth < 60) redFlags.push("⚠ Emotional safety concerns");
  if (categoryPercentages.trust < 60) redFlags.push("⚠ Trust issues");
  if (categoryPercentages.independence < 60) redFlags.push("⚠ Independence challenges");
  if (categoryPercentages.conflictResolution < 60) redFlags.push("⚠ Conflict resolution issues");
  if (redFlags.length === 0 && percentage < 70) redFlags.push("⚠ Some areas to monitor");

  const advice: string[] = [];
  if (categoryPercentages.communication < 90) advice.push("Prioritize open and honest communication in your relationship.");
  if (categoryPercentages.trust < 90) advice.push("Focus on building trust through consistency and transparency.");
  if (categoryPercentages.respect < 90) advice.push("Establish and maintain clear boundaries.");
  if (categoryPercentages.emotionalHealth < 90) advice.push("Create emotional safety through validation and support.");
  if (categoryPercentages.control < 90) advice.push("Ensure both partners maintain autonomy and independence.");
  if (categoryPercentages.independence < 90) advice.push("Continue nurturing friendships and personal interests.");
  if (categoryPercentages.conflictResolution < 90) advice.push("Practice constructive conflict resolution techniques.");
  if (advice.length === 0) advice.push("Keep nurturing your healthy relationship patterns.");
  if (percentage < 50) advice.push("Consider seeking support from a relationship counselor.");
  if (redFlags.length > 3) advice.push("Your safety and well-being come first. Trust your instincts.");

  const catLabels: Record<string, string> = { communication: "communication", trust: "trust", respect: "respect", emotionalHealth: "emotional health", control: "control", independence: "independence", conflictResolution: "conflict resolution" };
  let strongestCat = "", strongestVal = 0;
  for (const cat of Object.keys(categoryPercentages) as CategoryId[]) {
    if (categoryPercentages[cat] > strongestVal) { strongestVal = categoryPercentages[cat]; strongestCat = cat; }
  }
  const strongestCategory = catLabels[strongestCat] || "relationship";

  return { totalScore, percentage, categoryScores, categoryPercentages, riskLevel, greenFlags, redFlags, advice, strongestCategory };
}

const RISK_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  healthy: { label: "Healthy Relationship", description: "Your relationship shows strong indicators of health and mutual respect. Green flags are present across all categories.", subtitle: "Low Risk" },
  someConcerns: { label: "Some Concerns", description: "There are some areas that may benefit from attention and improvement. Continue nurturing your relationship strengths.", subtitle: "Moderate Risk" },
  concerning: { label: "Concerning Patterns", description: "Your results indicate several red flags that warrant attention. Consider taking proactive steps to address these areas.", subtitle: "High Risk" },
  highlyConcerning: { label: "Highly Concerning", description: "Multiple red flags are present. It's important to prioritize your emotional and physical well-being.", subtitle: "Critical" },
};

const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>{icon}</div>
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
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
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

function GlassCard({ children, className = "", glowColor = "from-rose-500/10 via-pink-500/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) {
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
  const barColor = value >= 75 ? "#34d399" : value >= 60 ? "#fbbf24" : value >= 40 ? "#f97316" : "#f87171";
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2"><span className="text-base sm:text-lg">{icon}</span><span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span></div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${barColor}, #34d399)`, boxShadow: `0 0 20px ${barColor}40` }} />
      </div>
    </div>
  );
}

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
    if (currentQuestion < QUESTIONS.length - 1) { setCurrentQuestion(currentQuestion + 1); }
    else { const calculated = calculateResults(newAnswers); setResults(calculated); setTimeout(() => { resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100); }
  };

  const handleBack = () => { if (currentQuestion > 0) { const newAnswers = { ...answers }; delete newAnswers[currentQuestion + 1]; setAnswers(newAnswers); setCurrentQuestion(currentQuestion - 1); } };
  const resetQuiz = () => { setCurrentQuestion(0); setAnswers({}); setResults(null); setShowIntro(true); };

  const shareResult = async () => {
    if (!results) return;
    const riskInfo = RISK_LABELS[results.riskLevel];
    const text = `❤️ LOVEVERSE ❤️\n\nRed Flag Test\nScore: ${results.percentage}%\nStatus: ${riskInfo.label}\n\nAssess your relationship at myloveverse.com`;
    try { await navigator.share({ title: "LoveVerse Red Flag Test", text, url: "https://myloveverse.com" }); }
    catch { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const riskInfo = results ? RISK_LABELS[results.riskLevel] : null;
  const getQuestionsAnswered = () => Object.keys(answers).length;
  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  const FAQ_DATA = [
    { q: "What are red flags in a relationship?", a: "Red flags are warning signs that indicate unhealthy or potentially harmful relationship patterns. These include controlling behavior, lack of respect, dishonesty, emotional manipulation, and boundary violations. Recognizing red flags early can help you make informed decisions about your relationship." },
    { q: "How accurate is a red flag test?", a: "This Red Flag Test uses 25 carefully designed questions across 7 essential relationship categories to identify potential warning signs. While no online test can replace professional counseling, it provides meaningful insights into relationship patterns." },
    { q: "What is a toxic relationship?", a: "A toxic relationship is characterized by patterns of behavior that are emotionally damaging, draining, or harmful to one or both partners. This can include control, manipulation, disrespect, and lack of support." },
    { q: "How do I know if I'm in a toxic relationship?", a: "Signs include feeling anxious, drained, or unsafe; walking on eggshells; loss of self-esteem; isolation from loved ones; and patterns of control or manipulation." },
    { q: "Can a relationship with red flags be fixed?", a: "Some red flags can be addressed through open communication, therapy, and mutual commitment to change. However, serious red flags like abuse require professional help." },
    { q: "What are the most common red flags?", a: "Common red flags include controlling behavior, dishonesty, disrespect, jealousy, poor communication, and lack of accountability." },
    { q: "How is the red flag test scored?", a: "The test measures relationship health across 7 categories. Higher scores indicate healthier patterns, while lower scores suggest areas of concern." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Red Flag Test", description: "Take the LoveVerse Red Flag Test to identify unhealthy relationship patterns, control issues, trust concerns, and potential warning signs.", url: "https://myloveverse.com/love-tools/red-flag-test" }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_DATA.map(faq => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }) }} />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#0a1628_0%,#111827_35%,#020617_100%)]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-pink-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto text-center">
            <div className="mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />Relationship Health Screening
              </div>
            </div>
            <div className="mb-4 sm:mb-10">
              <h1 className="text-[28px] xs:text-[30px] sm:text-[60px] lg:text-[70px] xl:text-[90px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Are There{" "}
                <span className="block bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-1 sm:mt-2">Red Flags?</span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Identify warning signs of unhealthy relationship patterns including control, dishonesty, disrespect, and emotional manipulation.
              </p>
            </div>
            <div className="max-w-[1400px] xs:max-w-[1400px] sm:max-w-sm mx-auto mb-6 sm:mb-12">
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-4 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" /></div>
                <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-3 sm:mb-6">━━━━━━━━━━━━━━━━━━━</p>
                  <div className="text-rose-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-2 sm:mb-3">Relationship Health</div>
                  <p className="text-[32px] xs:text-[40px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">94%</p>
                  <p className="text-sm sm:text-lg leading-none font-black text-rose-400 mt-1.5 sm:mt-3 mb-1 sm:mb-2">Healthy Relationship</p>
                  <p className="text-white/40 text-[10px] sm:text-sm font-medium mb-3 sm:mb-6">Low Risk</p>
                  <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase">━━━━━━━━━━━━━━━━━━━</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                <div ref={resultRef} className="space-y-6 sm:space-y-10">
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
                  <div>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><Target className="w-3 h-3 sm:w-4 sm:h-4" />Category Breakdown</div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">{CATEGORIES.map(cat => (<AnimatedBar key={cat.id} label={cat.label} value={results.categoryPercentages[cat.id]} color={cat.color} icon={cat.icon} />))}</div>
                  </div>
                  <GlassCard className="p-4 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" />Your Green Flags</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.greenFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0"><CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" /></span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{flag}</span>
                        </div>
                      ))}
                      {results.greenFlags.length === 0 && <p className="text-white/40 text-xs sm:text-sm col-span-1 sm:col-span-2 text-center py-3 sm:py-4">Focus on building positive relationship patterns.</p>}
                    </div>
                  </GlassCard>
                  <GlassCard className="p-4 sm:p-8" glowColor="from-rose-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4" />Potential Red Flags</div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {results.redFlags.map((flag, i) => (
                        <div key={i} className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-rose-500/5 border border-rose-500/10">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0"><AlertTriangle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400" /></span>
                          <span className="text-white/70 text-xs sm:text-sm font-medium">{flag}</span>
                        </div>
                      ))}
                      {results.redFlags.length === 0 && <p className="text-white/40 text-xs sm:text-sm col-span-1 sm:col-span-2 text-center py-3 sm:py-4">No significant red flags detected.</p>}
                    </div>
                  </GlassCard>
                  <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/8 via-rose-500/5 to-pink-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]"><BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />Personalized Advice</div>
                    </div>
                    <div className="text-center max-w-7xl mx-auto mb-4 sm:mb-6">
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
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]">
                      {copied ? <><Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Copied!</> : <><Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"><RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Take Test Again</button>
                  </div>
                  <GlassCard className="p-5 sm:p-12 text-center" glowColor="from-rose-500/15 via-pink-500/10 to-amber-500/5">
                    <p className="text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.18em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-6"><Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-rose-300 mr-0.5 sm:mr-1" />LOVEVERSE<Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-rose-300 ml-0.5 sm:ml-1" /></p>
                    <p className="text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3">Red Flag Test</p>
                    <p className="text-[32px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-2 sm:mb-4">{results.percentage}%</p>
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-bold text-[11px] sm:text-sm mb-2 sm:mb-4">{riskInfo?.label}</div>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase">myloveverse.com</p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                <div className="text-center space-y-5 sm:space-y-8">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><ShieldAlert className="w-6 h-6 sm:w-9 sm:h-9 text-white" /></div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black mb-3 sm:mb-4">What Are <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Red Flags?</span></h2>
                    <p className="text-white/50 text-[13px] sm:text-base leading-relaxed max-w-7xl mx-auto px-2 sm:px-0">Red flags are warning signs that indicate unhealthy relationship patterns—control, dishonesty, disrespect, and emotional manipulation.</p>
                    <p className="text-white/40 text-[13px] sm:text-base leading-relaxed max-w-7xl mx-auto mt-2 sm:mt-4 px-2 sm:px-0">This assessment helps identify potential concerns and provides guidance for next steps.</p>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-3 max-w-lg mx-auto">
                    {CATEGORIES.map(cat => (
                      <div key={cat.id} className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2 sm:p-3 text-center hover:bg-white/[0.06] transition-all duration-300">
                        <span className="text-lg sm:text-2xl block mb-0.5 sm:mb-1">{cat.icon}</span>
                        <span className="text-[6px] xs:text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">{cat.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-[11px] sm:text-xs font-medium">25 questions · 7 categories · 3 minutes</div>
                  <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"><Zap className="w-4 h-4 sm:w-5 sm:h-5" />Start The Test</button>
                </div>
              ) : (
                <div>
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold">{getQuestionsAnswered()}/{QUESTIONS.length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2"><span className="text-sm sm:text-base">{currentCategory?.icon}</span><span className="text-white/30 text-[10px] sm:text-xs font-bold uppercase tracking-wider">{currentCategory?.label}</span></div>
                    <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                      <div className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                  <div className="mb-4 sm:mb-6"><h3 className="text-[16px] sm:text-[22px] font-black leading-tight text-center px-2 sm:px-0">{QUESTIONS[currentQuestion].text}</h3></div>
                  <div className="space-y-2 sm:space-y-3">
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button key={idx} onClick={() => handleAnswer(opt.score)} className="w-full text-left p-3 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group">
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
                    <button onClick={handleBack} disabled={currentQuestion === 0} className="px-4 sm:px-6 h-[42px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[10px] sm:text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300">Back</button>
                    <span className="text-white/20 text-[11px] sm:text-xs font-medium">{currentQuestion + 1} / {QUESTIONS.length}</span>
                    <div className="w-[60px] sm:w-[88px]" />
                  </div>
                </div>
              )}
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
            <div className="max-w-7xl mx-auto">
              <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/5 via-transparent to-transparent">
                <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">{section.title}</h2>
                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                  {section.content && section.content.map((p, i) => (<p key={i} dangerouslySetInnerHTML={p.startsWith("<") ? { __html: p } : undefined}>{!p.startsWith("<") ? p : undefined}</p>))}
                  {section.items && section.items.map((item, i) => (
                    <div key={i} className="mb-4 sm:mb-8 last:mb-0">
                      <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3"><span className="text-lg sm:text-2xl text-rose-400">⚠</span>{item.title}</h3>
                      <p className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9]">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </section>
        ))}

        {/* FAQ */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-pink-500/5 to-amber-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Frequently Asked <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Questions</span></h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300">
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && <div className="px-3 sm:px-6 pb-3 sm:pb-6"><p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{faq.a}</p></div>}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Related Tools */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-5 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" /></div>
              <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-pink-500/5" />
              <div className="relative z-[1]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]"><Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-white" /></div>
                <h2 className="text-[24px] sm:text-[48px] leading-[1.1] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">Explore More <span className="bg-gradient-to-r from-rose-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Love Tools</span></h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-7xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">Discover more relationship tools to assess your connection, identify patterns, and build healthier partnerships.</p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                  {[
                    { href: "/love-tools/green-flag-test", label: "Green Flag Test", icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />, color: "bg-gradient-to-r from-emerald-600 to-teal-500" },
                    { href: "/love-tools/love-language-quiz", label: "Love Language", icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/relationship-compatibility-test", label: "Compatibility", icon: <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/soulmate-calculator", label: "Soulmate Calc", icon: <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/zodiac-compatibility-calculator", label: "Zodiac", icon: <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-games/couple-quiz", label: "Couple Quiz", icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/love-bombing-test", label: "Love Bombing", icon: <AlertTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/quotes/relationship-quotes", label: "Quotes", icon: <BookHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                  ].map((link, i) => (
                    <a key={i} href={link.href} className={`inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full ${link.color || "border border-white/[0.15] text-white/70 hover:bg-white/[0.06] hover:text-white"} ${link.color ? "text-white font-black shadow-[0_20px_60px_rgba(52,211,153,0.25)]" : ""} font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:scale-[1.03] transition-all duration-300`}>{link.icon}{link.label}</a>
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