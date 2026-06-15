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
  CheckCircle,
  Leaf,
  Sun,
  Smile,
  AlertTriangle,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- CATEGORIES ---------- */
const CATEGORIES = [
  { id: "communication", label: "Communication", color: "#34d399", icon: "💬" },
  { id: "trust", label: "Trust", color: "#60a5fa", icon: "🔒" },
  { id: "respect", label: "Respect", color: "#a78bfa", icon: "✨" },
  { id: "emotionalSafety", label: "Emotional Safety", color: "#f472b6", icon: "💖" },
  { id: "support", label: "Support", color: "#fbbf24", icon: "🤝" },
  { id: "independence", label: "Independence", color: "#34d399", icon: "🌟" },
  { id: "futureAlignment", label: "Future Alignment", color: "#f87171", icon: "🎯" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

/* ---------- 25 QUESTIONS ---------- */
interface Question {
  id: number;
  category: CategoryId;
  text: string;
  options: { text: string; score: number }[];
}

const QUESTIONS: Question[] = [
  // Category 1: Communication (Q1-Q4)
  {
    id: 1,
    category: "communication",
    text: "Can you openly discuss concerns without fear?",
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
    text: "Does your partner actively listen to you?",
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
    text: "Can you disagree respectfully?",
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
    text: "Do you feel heard and understood after conversations?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 2: Trust (Q5-Q8)
  {
    id: 5,
    category: "trust",
    text: "Do you trust your partner completely?",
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
    text: "Do you feel secure when apart?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 7,
    category: "trust",
    text: "Does your partner keep their promises?",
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
    category: "trust",
    text: "Do you feel confident in your partner's loyalty?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 3: Respect (Q9-Q12)
  {
    id: 9,
    category: "respect",
    text: "Does your partner respect your boundaries?",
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
    text: "Do you feel valued and appreciated?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 11,
    category: "respect",
    text: "Does your partner respect your opinions and decisions?",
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
    text: "Do you feel treated as an equal partner?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 4: Emotional Safety (Q13-Q16)
  {
    id: 13,
    category: "emotionalSafety",
    text: "Do you feel emotionally safe expressing feelings?",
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
    category: "emotionalSafety",
    text: "Can you be yourself around your partner?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 15,
    category: "emotionalSafety",
    text: "Do you feel safe being vulnerable with your partner?",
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
    category: "emotionalSafety",
    text: "Does your partner validate your feelings?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 5: Support (Q17-Q20)
  {
    id: 17,
    category: "support",
    text: "Does your partner support your goals and dreams?",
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
    category: "support",
    text: "Are they there during difficult times?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 19,
    category: "support",
    text: "Does your partner celebrate your achievements?",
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
    category: "support",
    text: "Do you feel you can count on your partner?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 6: Independence (Q21-Q23)
  {
    id: 21,
    category: "independence",
    text: "Can both of you maintain friendships and hobbies?",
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
    text: "Do you respect each other's personal space?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  {
    id: 23,
    category: "independence",
    text: "Does your partner encourage your personal growth?",
    options: [
      { text: "Always", score: 5 },
      { text: "Usually", score: 4 },
      { text: "Sometimes", score: 3 },
      { text: "Rarely", score: 2 },
      { text: "Never", score: 1 },
    ],
  },
  // Category 7: Future Alignment (Q24-Q25)
  {
    id: 24,
    category: "futureAlignment",
    text: "Do your long-term goals align?",
    options: [
      { text: "Completely", score: 5 },
      { text: "Mostly", score: 4 },
      { text: "Somewhat", score: 3 },
      { text: "Barely", score: 2 },
      { text: "Not at all", score: 1 },
    ],
  },
  {
    id: 25,
    category: "futureAlignment",
    text: "Can you imagine a healthy future together?",
    options: [
      { text: "Definitely", score: 5 },
      { text: "Very likely", score: 4 },
      { text: "Possibly", score: 3 },
      { text: "Unlikely", score: 2 },
      { text: "Not at all", score: 1 },
    ],
  },
];

/* ---------- SCORING ---------- */
interface CategoryScores {
  communication: number;
  trust: number;
  respect: number;
  emotionalSafety: number;
  support: number;
  independence: number;
  futureAlignment: number;
}

interface Results {
  totalScore: number;
  percentage: number;
  categoryScores: CategoryScores;
  categoryPercentages: CategoryScores;
  level: "exceptional" | "strong" | "good" | "developing" | "needsAttention";
  greenFlags: string[];
  advice: string[];
  strongestCategory: string;
}

function calculateResults(answers: Record<number, number>): Results {
  const categoryScores: CategoryScores = {
    communication: 0,
    trust: 0,
    respect: 0,
    emotionalSafety: 0,
    support: 0,
    independence: 0,
    futureAlignment: 0,
  };
  const categoryMax: CategoryScores = {
    communication: 0,
    trust: 0,
    respect: 0,
    emotionalSafety: 0,
    support: 0,
    independence: 0,
    futureAlignment: 0,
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

  let level: Results["level"] = "needsAttention";
  if (percentage >= 90) level = "exceptional";
  else if (percentage >= 75) level = "strong";
  else if (percentage >= 60) level = "good";
  else if (percentage >= 40) level = "developing";
  else level = "needsAttention";

  // Find strongest category
  let strongestCat = "";
  let strongestVal = 0;
  for (const cat of Object.keys(categoryPercentages) as CategoryId[]) {
    if (categoryPercentages[cat] > strongestVal) {
      strongestVal = categoryPercentages[cat];
      strongestCat = cat;
    }
  }
  const catLabels: Record<string, string> = {
    communication: "communication",
    trust: "trust",
    respect: "respect",
    emotionalSafety: "emotional safety",
    support: "support",
    independence: "independence",
    futureAlignment: "future alignment",
  };
  const strongestCategory = catLabels[strongestCat] || "relationship";

  // Green flags
  const greenFlags: string[] = [];
  if (categoryPercentages.communication >= 80) greenFlags.push("Healthy communication");
  if (categoryPercentages.trust >= 80) greenFlags.push("Strong trust");
  if (categoryPercentages.respect >= 80) greenFlags.push("Mutual respect");
  if (categoryPercentages.emotionalSafety >= 80) greenFlags.push("Emotional safety");
  if (categoryPercentages.support >= 80) greenFlags.push("Supportive partnership");
  if (categoryPercentages.independence >= 80) greenFlags.push("Healthy independence");
  if (categoryPercentages.futureAlignment >= 80) greenFlags.push("Shared values");
  if (categoryPercentages.communication >= 80 && categoryPercentages.respect >= 80) greenFlags.push("Healthy boundaries");
  if (categoryPercentages.trust >= 80 && categoryPercentages.independence >= 80) greenFlags.push("Personal independence");

  if (greenFlags.length === 0) {
    if (categoryPercentages.communication >= 60) greenFlags.push("Willingness to communicate");
    if (categoryPercentages.trust >= 60) greenFlags.push("Some trust present");
    if (categoryPercentages.respect >= 60) greenFlags.push("Basic respect");
  }

  // Personalized advice for growth
  const advice: string[] = [];
  if (categoryPercentages.communication < 90) advice.push("Continue regular relationship check-ins to deepen communication.");
  if (categoryPercentages.trust < 90) advice.push("Keep nurturing trust through honesty and transparency.");
  if (categoryPercentages.respect < 90) advice.push("Celebrate achievements together and honor each other's boundaries.");
  if (categoryPercentages.emotionalSafety < 90) advice.push("Prioritize quality time for emotional connection.");
  if (categoryPercentages.support < 90) advice.push("Keep supporting each other's goals and personal growth.");
  if (categoryPercentages.independence < 90) advice.push("Continue encouraging each other's friendships and hobbies.");
  if (categoryPercentages.futureAlignment < 90) advice.push("Have regular conversations about your shared vision for the future.");
  if (advice.length === 0) advice.push("Continue nurturing your exceptional relationship dynamics.");
  if (percentage >= 90) {
    advice.unshift("Your relationship shows excellent green flags. Keep nurturing what you've built.");
  }

  return {
    totalScore,
    percentage,
    categoryScores,
    categoryPercentages,
    level,
    greenFlags,
    advice,
    strongestCategory,
  };
}

const LEVEL_LABELS: Record<string, { label: string; description: string; subtitle: string }> = {
  exceptional: { label: "Excellent Foundation", description: "Your relationship demonstrates strong communication, healthy trust, mutual respect, and emotional security. These green flags suggest a strong foundation for long-term happiness.", subtitle: "Exceptional" },
  strong: { label: "Healthy Connection", description: "Your relationship shows many positive green flags. Continue nurturing your strengths and addressing areas for growth.", subtitle: "Strong" },
  good: { label: "Positive Relationship", description: "Your relationship has good foundations with some areas that could be strengthened. Focus on communication and quality time.", subtitle: "Good" },
  developing: { label: "Growing Together", description: "Your relationship is developing positive patterns. Keep building trust, communication, and emotional safety. Growth takes time.", subtitle: "Developing" },
  needsAttention: { label: "Opportunities For Improvement", description: "There are areas where you can build more positive relationship patterns. Focus on communication, trust, and emotional connection.", subtitle: "Needs Attention" },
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
function CircularMeter({ percentage, color = "#34d399", size = 200, strokeWidth = 12, label }: CircularMeterProps) {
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
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(52,211,153,0.3)]">
        <defs>
          <linearGradient id={`gfMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor="#34d399" />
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
          stroke={`url(#gfMeterGrad-${color.replace("#", "")})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animatedOffset}
          className="transition-all duration-[1500ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-white via-emerald-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">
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
  glowColor = "from-emerald-500/10 via-teal-500/5 to-transparent",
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
            background: `linear-gradient(90deg, ${barColor}, #34d399)`,
            boxShadow: `0 0 20px ${barColor}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function GreenFlagTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [showScoreCard, setShowScoreCard] = useState(false);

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
      setShowScoreCard(true);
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
    setShowScoreCard(false);
  };

  const shareResult = async () => {
    if (!results) return;
    const levelInfo = LEVEL_LABELS[results.level];
    const text = `💚 LOVEVERSE 💚\n\nRelationship Green Flag Test\nScore: ${results.percentage}%\nStatus: ${levelInfo.label}\n\nDiscover your relationship strengths at myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Green Flag Test",
        text,
        url: "https://myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const levelInfo = results ? LEVEL_LABELS[results.level] : null;
  const getQuestionsAnswered = () => Object.keys(answers).length;

  const currentCategory = currentQuestion < QUESTIONS.length ? CATEGORIES.find(c => c.id === QUESTIONS[currentQuestion]?.category) : null;

  // FAQ Data
  const FAQ_DATA = [
    { q: "What are green flags in a relationship?", a: "Green flags in a relationship are positive indicators of healthy relationship behaviors. These include open communication, mutual respect, trust, emotional safety, supportive behavior, healthy boundaries, personal independence, shared values, and consistent accountability. Recognizing green flags helps you celebrate what's working and build on your relationship strengths. At LoveVerse, we believe identifying green flags is just as important as recognizing red flags for a complete picture of relationship health." },
    { q: "How accurate is a green flag test?", a: "The LoveVerse Green Flag Test uses 25 carefully designed questions across 7 essential relationship categories—Communication, Trust, Respect, Emotional Safety, Support, Independence, and Future Alignment. While no online test can replace professional relationship counseling, this quiz provides a meaningful indicator of relationship strengths and areas for growth. The test is designed to help you reflect on positive aspects of your relationship and identify patterns that contribute to long-term happiness." },
    { q: "What is a healthy relationship?", a: "A healthy relationship is a partnership built on mutual respect, trust, open communication, emotional support, and shared values. Both partners feel safe expressing themselves, maintain their independence while growing together, and handle conflicts constructively. Healthy relationships are characterized by appreciation, consistency, accountability, and the freedom to be your authentic self. Every relationship has challenges, but healthy partnerships navigate them together with respect and care." },
    { q: "What are signs of emotional safety?", a: "Emotional safety means you can express your feelings, thoughts, and needs without fear of punishment, ridicule, or dismissal. Signs include feeling comfortable being vulnerable, knowing your partner will listen without judgment, being able to disagree without fear of retaliation, feeling that your emotions are validated, and knowing that your partner has your back even during difficult conversations. Emotional safety is the foundation of genuine intimacy and connection." },
    { q: "How important is trust in a relationship?", a: "Trust is the foundation of every healthy relationship. It creates a sense of security, allows for vulnerability, and enables genuine intimacy. When trust is present, partners feel safe, respected, and confident in each other's commitment. Trust involves reliability, honesty, consistency, and the belief that your partner has your best interests at heart. Without trust, a relationship cannot truly thrive—it's the bedrock upon which all other positive relationship qualities are built." },
    { q: "Can relationships improve over time?", a: "Yes, relationships absolutely can improve over time with intentional effort from both partners. Relationships are dynamic and evolve as people grow and learn. By practicing good communication, showing appreciation, addressing issues early, and investing in quality time together, couples can strengthen their bond. Many relationships that start with challenges can develop into healthy, fulfilling partnerships when both partners are committed to growth. The LoveVerse Green Flag Test can help you track your progress over time." },
    { q: "What are healthy boundaries?", a: "Healthy boundaries are the limits and guidelines you establish to protect your emotional, physical, and mental well-being in a relationship. They communicate your needs, values, and comfort levels. Examples include needing personal time, maintaining friendships outside the relationship, expressing when something bothers you, and having your own hobbies. In a healthy relationship, partners respect each other's boundaries without taking them personally. Boundaries are not walls—they're guidelines that help the relationship thrive." },
    { q: "How do I know if my relationship is healthy?", a: "Signs of a healthy relationship include open communication, mutual respect, trust, emotional safety, supportive behavior, healthy independence, shared values, and effective conflict resolution. You feel safe being yourself, your opinions are valued, your boundaries are respected, and you feel supported in your goals. A healthy relationship makes you feel energized, secure, and happy—not anxious, drained, or diminished. The LoveVerse Green Flag Test can help you assess these areas systematically." },
    { q: "What are examples of green flags?", a: "Common green flags in relationships include: active listening without interruption, respecting your boundaries even when disappointed, apologizing sincerely when wrong, celebrating your achievements, encouraging your independence, being consistent and reliable, showing appreciation regularly, handling disagreements calmly, supporting your goals, being transparent about feelings, making you feel safe, and taking responsibility for their actions. These behaviors indicate a partner who is emotionally mature and invested in a healthy relationship." },
    { q: "Can green flags outweigh red flags?", a: "Green flags and red flags should both be taken seriously. While a few green flags are positive, they should not be used to excuse or minimize significant red flags like disrespect, control, or abuse. Healthy relationships should have abundant green flags across all categories. If you're questioning whether green flags outweigh red flags, it's important to assess the severity of the red flags. Green flags in a genuinely healthy relationship naturally outshine concerns, but they should never be used to justify harmful behavior." },
    { q: "What is the difference between green flags and red flags?", a: "Green flags are positive indicators of healthy relationship behaviors—trust, respect, communication, emotional safety, support. Red flags are warning signs of unhealthy or potentially harmful patterns—control, manipulation, dishonesty, disrespect, abuse. Green flags build relationships up while red flags tear them down. Both are important to recognize for a complete understanding of relationship health. The LoveVerse platform offers both a Green Flag Test and a Red Flag Test for comprehensive relationship assessment." },
    { q: "How can I improve communication in my relationship?", a: "Improving communication involves practicing active listening, using 'I' statements instead of blame, setting aside dedicated time for meaningful conversations, avoiding interrupting, validating your partner's feelings even when you disagree, being open to feedback, and addressing issues early before they escalate. Regular relationship check-ins can help maintain strong communication. Consider setting aside 15 minutes weekly to discuss how things are going in the relationship without distractions." },
    { q: "What does a healthy relationship look like?", a: "A healthy relationship looks like two people who respect each other as equals, communicate openly, trust each other, and support each other's growth. They maintain their individual identities while building a life together. Conflicts are handled respectfully, boundaries are honored, appreciation is expressed regularly, and both partners feel safe and valued. The relationship adds joy and stability to both partners' lives without causing chronic stress, anxiety, or diminishment of self-worth." },
    { q: "How often should I assess my relationship health?", a: "It's beneficial to assess your relationship health periodically—perhaps every 3-6 months, after major life changes (moving, new jobs, having children), or whenever you feel the need to check in. Regular assessment helps you catch issues early, celebrate progress, and ensure your relationship continues to grow in a healthy direction. Many couples benefit from using relationship health assessments as conversation starters for deeper discussions about their connection and future." },
    { q: "What is the most important green flag?", a: "While all green flags are valuable, mutual respect is arguably the most important. Respect underpins every other positive relationship quality—communication, trust, boundaries, and support all require respect to function. When partners respect each other, they listen, honor boundaries, value opinions, and treat each other with kindness even during disagreements. Without respect, other green flags cannot truly exist. If you have mutual respect, you have a strong foundation for building everything else." },
    { q: "Can a relationship survive without green flags?", a: "A relationship without green flags is unlikely to be healthy or fulfilling. Green flags are the positive elements that make a relationship worthwhile—trust, respect, communication, support, emotional safety. Without these, a relationship may feel empty, draining, or even harmful. While every relationship has challenges, the presence of genuine green flags is essential for long-term happiness and sustainability. If you're struggling to identify green flags in your relationship, it may be time to assess what's missing and whether the relationship is meeting your needs." },
    { q: "How do green flags affect long-term relationship success?", a: "Green flags are strong predictors of long-term relationship success. Research shows that couples with high levels of trust, respect, effective communication, and emotional support are more likely to stay together and report higher relationship satisfaction. Green flags indicate that partners have the skills and attitudes needed to navigate life's challenges together. They create a positive cycle where good behaviors reinforce each other, building a stronger relationship over time." },
    { q: "What are green flags for new relationships?", a: "In new relationships, important green flags include: consistent communication (they text or call when they say they will), respect for your time and boundaries, genuine interest in your life and opinions, introducing you to friends and family, honesty about their intentions, handling disagreements calmly, showing appreciation, and respecting your autonomy. Pay attention to how they treat service workers and talk about their exes—these can reveal important patterns." },
    { q: "What role does emotional intelligence play in relationships?", a: "Emotional intelligence—the ability to recognize, understand, and manage emotions—is crucial for healthy relationships. Partners with high emotional intelligence can identify their own feelings, communicate them effectively, empathize with their partner's perspective, and regulate their emotions during conflicts. They're better at giving and receiving feedback, apologizing sincerely, and providing emotional support. High emotional intelligence is a significant green flag that predicts better relationship outcomes." },
    { q: "How can I build more green flags in my relationship?", a: "Building green flags starts with intentional effort: practice active listening, express appreciation daily, respect boundaries, be consistent and reliable, communicate openly about your feelings, support your partner's goals, take responsibility for mistakes, celebrate achievements together, prioritize quality time, and maintain your own identity and friendships. Small, consistent positive actions create a foundation of green flags that strengthen your relationship over time." },
    { q: "What are green flags for long-term relationships?", a: "For long-term relationships, key green flags include: continued effort to connect and communicate, shared growth and evolution as individuals, maintaining intimacy and affection, supporting each other through life changes, handling conflicts with respect, balancing togetherness and independence, shared values and life goals, regular expressions of appreciation, willingness to adapt and compromise, and maintaining a sense of partnership and teamwork even during difficult times." },
    { q: "Can green flags help repair a struggling relationship?", a: "Yes, focusing on green flags can help repair a struggling relationship by shifting attention to positive patterns and building on strengths. Identifying what's working well provides a foundation for addressing challenges. Couples can use their existing green flags—like good communication in some areas or shared values—as leverage to improve other aspects of the relationship. However, if there are significant red flags present, those should be addressed first or with professional help." },
    { q: "What are green flags for communication?", a: "Green flags for communication include: active listening without interrupting, using 'I' statements to express feelings, asking clarifying questions, showing genuine curiosity about your partner's perspective, avoiding blame and criticism, being able to disagree respectfully, apologizing when wrong, following up on important conversations, and creating a safe space for difficult topics. When both partners communicate this way, even challenging conversations can strengthen the relationship." },
    { q: "How does respect show in a healthy relationship?", a: "Respect in a healthy relationship shows through honoring boundaries, valuing opinions even when different, speaking kindly even during disagreements, considering your partner's needs in decisions, never belittling or mocking, supporting their goals and ambitions, trusting their judgment, and treating them as an equal partner. Respect is demonstrated in both public and private interactions. It's not just about avoiding disrespect—it's about actively showing that you value and honor your partner." },
    { q: "Can I take the green flag test for my relationship?", a: "Yes, you can take the Green Flag Test to reflect on your relationship and identify its strengths. The most accurate results come from answering honestly about your own experiences and feelings. You might also consider taking it together with your partner as a conversation starter, comparing results, and discussing areas where you can grow together. The test is designed to promote positive reflection and meaningful conversations about relationship health." },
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
            name: "Green Flag Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take the LoveVerse Green Flag Test to discover healthy relationship signs, trust levels, emotional safety, communication strengths, and long-term compatibility indicators.",
            url: "https://myloveverse.com/love-tools/green-flag-test",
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
              { "@type": "ListItem", position: 3, name: "Green Flag Test", item: "https://myloveverse.com/love-tools/green-flag-test" },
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
          <FloatingElement icon={<Sun className="w-4 h-4 text-emerald-300/20" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<Leaf className="w-5 h-5 text-emerald-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Smile className="w-4 h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-4 h-4 text-emerald-300/20" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow" />
          <FloatingElement icon={<CheckCircle className="w-5 h-5 text-emerald-300/20" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-emerald-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-emerald-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-teal-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-emerald-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Diamond className="w-3 h-3 fill-emerald-300/50" />
                Relationship Health Assessment
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[42px] sm:text-[80px] lg:text-[100px] xl:text-[130px] font-black tracking-[-0.08em] leading-[0.9]">
                How Healthy Is
                <span className="block bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent mt-2">
                  Your Relationship?
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Discover the green flags that indicate
                trust, respect, communication,
                emotional safety, and long-term relationship success.
              </p>
            </div>

            {/* PREMIUM HERO CARD */}
            <div className="max-w-sm mx-auto mb-8 sm:mb-12">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                </div>
                {/* Emerald Glow */}
                <div className="absolute top-[-40%] left-[-20%] w-[200px] h-[200px] bg-emerald-500/20 blur-[80px] rounded-full pointer-events-none" />
                {/* Gold Glow */}
                <div className="absolute bottom-[-30%] right-[-20%] w-[180px] h-[180px] bg-amber-500/15 blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  <p className="text-white/40 text-[10px] font-black tracking-[0.3em] uppercase mb-6">
                    ━━━━━━━━━━━━━━━━━━━
                  </p>

                  <div className="text-emerald-300/60 text-[10px] font-black tracking-[0.3em] uppercase mb-3">
                    Relationship Health
                  </div>

                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                    94%
                  </p>

                  <p className="text-lg leading-none font-black text-emerald-400 mt-3 mb-2">
                    Excellent Foundation
                  </p>

                  <p className="text-white/40 text-sm font-medium mb-6">
                    Exceptional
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
            <GlassCard className="p-6 sm:p-10" glowColor="from-emerald-500/10 via-teal-500/5 to-amber-500/5">
              {results && showScoreCard ? (
                /* ---------- RESULTS ---------- */
                <div ref={resultRef} className="space-y-10">
                  {/* MAIN SCORE */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Heart className="w-4 h-4" />
                      Your Relationship Health Score
                    </div>
                    <div className="mb-4">
                      <CircularMeter
                        percentage={results.percentage}
                        color="#34d399"
                        size={200}
                      />
                    </div>
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-4">
                      <h3 className="text-[24px] sm:text-[32px] leading-none font-black bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent">
                        {levelInfo?.label}
                      </h3>
                    </div>
                    <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-sm mb-4">
                      <CheckCircle className="w-4 h-4" />
                      {levelInfo?.subtitle || ""}
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed max-w-md mx-auto font-medium mt-2">
                      {levelInfo?.description}
                    </p>
                  </div>

                  {/* CATEGORY BREAKDOWN */}
                  <div>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em]">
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

                  {/* YOUR GREEN FLAGS */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em]">
                        <CheckCircle className="w-4 h-4" />
                        Your Green Flags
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
                          Focus on building positive patterns in your relationship.
                        </p>
                      )}
                    </div>
                  </GlassCard>

                  {/* GROWTH OPPORTUNITIES */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-amber-500/8 via-transparent to-transparent">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]">
                        <Sparkles className="w-4 h-4" />
                        Growth Opportunities
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {results.advice.map((tip, i) => (
                        <div key={i} className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-amber-400 flex items-center justify-center text-xs text-white font-black shrink-0 mt-0.5">
                            {i + 1}
                          </span>
                          <span className="text-white/60 text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* PERSONALIZED ADVICE */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-emerald-500/8 via-teal-500/5 to-amber-500/5">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-[0.18em]">
                        <BookHeart className="w-4 h-4" />
                        Personalized LoveVerse Advice
                      </div>
                    </div>
                    <div className="text-center max-w-xl mx-auto">
                      <p className="text-white/70 text-base leading-relaxed font-medium">
                        Your strongest asset is{" "}
                        <span className="text-emerald-400 font-bold">{results.strongestCategory}</span>.
                        Continue creating meaningful experiences,
                        communicating openly, and supporting
                        each other's growth.
                      </p>
                    </div>
                  </GlassCard>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={shareResult}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(52,211,153,0.2)]"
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
                  <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-emerald-500/15 via-teal-500/10 to-amber-500/5">
                    <p className="text-emerald-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Diamond className="inline-block w-4 h-4 fill-emerald-300 mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-4 h-4 fill-emerald-300 ml-1" />
                    </p>
                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">
                      Green Flag Test
                    </p>
                    <p className="text-[48px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent mb-4">
                      {results.percentage}%
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-sm mb-4">
                      {levelInfo?.label}
                    </div>
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      myloveverse.com
                    </p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ---------- INTRO ---------- */
                <div className="text-center space-y-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(52,211,153,0.3)]">
                    <CheckCircle className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[24px] sm:text-[32px] font-black mb-4">
                      What Are{" "}
                      <span className="bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent">
                        Green Flags?
                      </span>
                    </h2>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
                      Green flags are healthy relationship behaviors
                      that indicate trust, respect, emotional maturity,
                      good communication, and long-term compatibility.
                    </p>
                    <p className="text-white/40 text-sm sm:text-base leading-relaxed max-w-lg mx-auto mt-4">
                      This assessment helps identify strengths
                      within your relationship.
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
                    className="inline-flex items-center justify-center gap-3 px-10 h-[60px] rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 text-white font-black tracking-[0.08em] uppercase text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(52,211,153,0.25)]"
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
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">{currentCategory?.icon}</span>
                      <span className="text-white/30 text-xs font-bold uppercase tracking-wider">
                        {currentCategory?.label}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* QUESTION */}
                  <div className="mb-6">
                    <h3 className="text-[18px] sm:text-[22px] font-black leading-tight text-center">
                      {QUESTIONS[currentQuestion].text}
                    </h3>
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
                          <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-emerald-400/30 group-hover:bg-emerald-500/10 transition-all duration-300">
                            <span className="text-sm font-bold text-white/40 group-hover:text-emerald-300 transition-colors duration-300">
                              {idx + 1}
                            </span>
                          </div>
                          <div>
                            <span className="block text-base sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-200 group-hover:to-amber-200 transition-all duration-300">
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
                    <div className="w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Are Green Flags In A Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Are Green Flags In A Relationship?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Green flags in a relationship are positive indicators that signal a healthy, thriving partnership. Unlike red flags which warn of potential problems, green flags highlight behaviors, attitudes, and patterns that build trust, respect, and lasting love. Recognizing these positive signs is essential for understanding the strengths in your relationship and nurturing what's working well. Whether you're in a new relationship or a long-term partnership, green flags provide a roadmap for what healthy love looks and feels like.
                </p>
                <p>
                  <strong>Trust</strong> is one of the most fundamental green flags. When you trust your partner, you feel secure in their commitment, confident in their honesty, and safe in their reliability. Trust means you don't feel the need to check their phone, question their whereabouts, or doubt their intentions. It's built through consistent actions over time—doing what they say they'll do, being transparent about their feelings, and demonstrating that your well-being matters to them. In relationships where trust is strong, partners give each other the benefit of the doubt and communicate openly when concerns arise.
                </p>
                <p>
                  <strong>Respect</strong> is another crucial green flag that shows your partner values you as an equal. Respect manifests in how they speak to you, how they handle disagreements, and how they consider your boundaries and autonomy. A respectful partner listens to your opinions even when they differ from their own, honors your boundaries without pushing back, and treats you with kindness and dignity in all situations. They don't belittle, mock, or dismiss your feelings. Respect is the foundation upon which love can genuinely flourish.
                </p>
                <p>
                  <strong>Communication</strong> green flags indicate that you and your partner can navigate conversations effectively and compassionately. Healthy communication includes active listening, expressing feelings without blame, using "I" statements, asking clarifying questions, and creating a safe space for difficult topics. When communication is strong, conflicts become opportunities for growth rather than sources of damage. Partners who communicate well can address issues early before they escalate, express appreciation regularly, and maintain emotional intimacy through meaningful conversations.
                </p>
                <p>
                  <strong>Healthy Boundaries</strong> are green flags that show both partners maintain their individuality while building a life together. Boundaries include having personal space, maintaining friendships outside the relationship, pursuing individual hobbies and interests, and respecting each other's need for alone time. Partners who respect boundaries understand that healthy relationships require autonomy as well as togetherness. They don't take boundary-setting as a personal attack but rather as a sign of self-awareness and emotional maturity.
                </p>
                <p>
                  <strong>Emotional Safety</strong> is the green flag that allows genuine intimacy to thrive. When you feel emotionally safe, you can express your true feelings, share your vulnerabilities, and be your authentic self without fear of judgment, ridicule, or punishment. Emotional safety means your partner validates your feelings, offers comfort during difficult times, and creates an environment where you can be completely yourself. This safety is the foundation of deep connection and lasting love.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Top Green Flags In Healthy Relationships ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Top Green Flags In Healthy Relationships
              </h2>

              {[
                { title: "Open Communication", desc: "Open communication is perhaps the most important green flag in any relationship. It means both partners feel safe expressing their thoughts, feelings, and needs without fear of judgment or retaliation. In relationships with open communication, conversations flow naturally—both about everyday topics and deeper emotional subjects. Partners listen actively, seek to understand before being understood, and address issues directly rather than letting resentment build. When communication breaks down, relationships suffer. When it thrives, everything else becomes possible." },
                { title: "Mutual Respect", desc: "Mutual respect is the bedrock of healthy relationships. It means valuing each other as equals, considering each other's feelings and perspectives, and treating each other with dignity even during disagreements. A partner who respects you will honor your boundaries, support your decisions, and never belittle or mock you. Respect shows in both big and small ways—how they talk about you to others, how they handle your vulnerabilities, and how they treat your differences as valuable rather than threatening. Without mutual respect, love cannot reach its full potential." },
                { title: "Consistency", desc: "Consistency is a crucial green flag that builds trust and security over time. A consistent partner behaves predictably in their love, attention, and commitment. They don't swing between hot and cold, showering you with affection one day and becoming distant the next. Consistency means their words align with their actions, they show up when they say they will, and their feelings for you remain steady. Inconsistent behavior can create anxiety and insecurity, while consistency creates a foundation of safety and reliability." },
                { title: "Accountability", desc: "Accountability is the ability to take responsibility for one's actions, mistakes, and their impact on the relationship. A partner who demonstrates accountability apologizes sincerely when they're wrong, makes amends, and actively works to change problematic behaviors. They don't deflect blame, make excuses, or play the victim. Accountability shows emotional maturity and a genuine commitment to the relationship's health. When both partners practice accountability, conflicts become opportunities for growth rather than sources of ongoing resentment." },
                { title: "Supportive Behavior", desc: "Supportive behavior is a green flag that shows your partner is invested in your happiness and success. A supportive partner celebrates your achievements without jealousy, encourages your goals and dreams, and stands by you during difficult times. They're your biggest cheerleader and your safest place to fall. Support also means being present—listening when you need to vent, offering help when you're struggling, and showing up for important moments. In healthy relationships, support flows both ways, creating a partnership that makes both individuals stronger." },
                { title: "Healthy Independence", desc: "Healthy independence means both partners maintain their own identity, friendships, hobbies, and interests while building a life together. It's a green flag because it prevents codependency and ensures the relationship enhances both partners' lives rather than consuming them. Partners who maintain healthy independence trust each other enough to spend time apart, encourage each other's personal growth, and don't feel threatened by each other's friendships or pursuits. This independence actually strengthens the relationship by bringing new energy and experiences to share." },
                { title: "Emotional Intelligence", desc: "Emotional intelligence—the ability to recognize, understand, and manage emotions—is a powerful green flag. Partners with high emotional intelligence can identify their own feelings and express them constructively, empathize with their partner's perspective, regulate their emotions during conflicts, and repair relationship ruptures effectively. They're better at giving and receiving feedback, apologizing authentically, and providing emotional support. Emotional intelligence makes navigating the inevitable challenges of a relationship smoother and more rewarding." },
              ].map((item, i) => (
                <div key={i} className="mb-8 last:mb-0">
                  <h3 className="text-[18px] sm:text-[22px] leading-tight tracking-[-0.5px] font-black mb-3 flex items-center gap-3">
                    <span className="text-2xl text-emerald-400">✅</span>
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
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Green Flags vs Red Flags
              </h2>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mb-8">
                Understanding both green flags (positive indicators) and red flags (warning signs) is essential for evaluating relationship health. Below is a comprehensive comparison to help you distinguish between healthy and unhealthy relationship patterns.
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
                      { green: "Trust and security", red: "Control and possessiveness" },
                      { green: "Respect for boundaries", red: "Pushing or ignoring boundaries" },
                      { green: "Open and honest communication", red: "Avoidance, stonewalling, or lying" },
                      { green: "Emotional support and validation", red: "Dismissive or minimizing feelings" },
                      { green: "Healthy independence and autonomy", red: "Isolation and codependency" },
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

        {/* ---------- SEO: Signs Of A Healthy Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Signs Of A Healthy Relationship
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  A healthy relationship is characterized by mutual respect, trust, open communication, and emotional support. While every relationship has its unique dynamics, there are universal signs that indicate a partnership is thriving. Recognizing these signs can help you appreciate what's working well and identify areas where you can continue to grow together.
                </p>
                <p>
                  <strong>You feel safe being your authentic self.</strong> In a healthy relationship, you don't have to pretend, hide parts of yourself, or walk on eggshells. You can express your true thoughts, feelings, and opinions without fear of punishment, ridicule, or rejection. Your partner accepts you for who you are—flaws and all—and encourages you to be authentic. This psychological safety is the foundation of genuine intimacy and connection. When you can be completely yourself, love becomes a source of freedom rather than constraint.
                </p>
                <p>
                  <strong>Trust comes naturally and easily.</strong> In a healthy relationship, trust is the default. You don't feel the need to check your partner's phone, monitor their whereabouts, or question their loyalty. Trust is built through consistent honesty, reliability, and transparency over time. Both partners feel secure in the relationship and confident in each other's commitment. This security allows the relationship to thrive without the drain of constant suspicion or insecurity. When trust is strong, both partners can focus on building a beautiful life together rather than worrying about what might go wrong.
                </p>
                <p>
                  <strong>Conflicts are resolved constructively.</strong> Disagreements are natural in any relationship, but healthy couples handle them differently. Instead of attacking each other, they address the issue at hand. They listen to understand, not just to respond. They take responsibility for their part, apologize sincerely, and work toward solutions together. Arguments don't spiral into personal attacks, and the goal is resolution, not winning. After a conflict, the relationship feels stronger, not damaged. Healthy conflict resolution is one of the most important green flags in any long-term relationship.
                </p>
                <p>
                  <strong>You maintain your independence.</strong> Healthy relationships don't require you to give up your identity, friendships, hobbies, or goals. Both partners maintain their independence while building a life together. You have your own friends, interests, and time apart, and your partner supports your individuality rather than resenting it. This independence actually strengthens the relationship by preventing codependency and ensuring both partners continue to grow as individuals. When you maintain your independence, you bring more to the relationship, not less.
                </p>
                <p>
                  <strong>You share core values and life goals.</strong> While opposites can attract, sharing core values is essential for long-term relationship success. These values might include honesty, family, financial responsibility, spirituality, communication style, and life goals. When partners share fundamental values, they face life's decisions and challenges from a place of alignment rather than constant conflict. This doesn't mean agreeing on everything—it means sharing the principles that guide your most important life choices and decisions.
                </p>
                <p>
                  <strong>You support each other's growth and evolution.</strong> Healthy relationships are partnerships where both people grow—individually and together. Your partner celebrates your achievements, encourages your ambitions, and supports your personal development. They want to see you succeed and become the best version of yourself, even when your growth requires change or challenges them. Mutual growth creates a dynamic, evolving relationship that doesn't get stuck in stagnant patterns. When both partners are growing, the relationship stays vibrant and exciting.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Build A Strong Relationship ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How To Build A Strong Relationship
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Building a strong, healthy relationship requires intentional effort, self-awareness, and commitment from both partners. While every relationship is unique, there are fundamental principles that form the foundation of strong, lasting partnerships. Whether you're starting a new relationship or working to strengthen an existing one, these key areas are essential for creating a connection that is fulfilling, supportive, and resilient.
                </p>
                <p>
                  <strong>Communication.</strong> Effective communication is the lifeblood of any healthy relationship. It's not just about talking—it's about truly listening, understanding, and being understood. Practice active listening by giving your full attention when your partner speaks. Use "I" statements to express your feelings without blame, such as "I feel hurt when..." instead of "You always..." Create regular opportunities for meaningful conversation, whether it's a weekly date night or a daily check-in. Address issues early before they escalate, and always seek to understand your partner's perspective, even when you disagree.
                </p>
                <p>
                  <strong>Trust.</strong> Trust is built through consistent actions over time, not just words. Be reliable—do what you say you'll do, show up when you're expected, and follow through on commitments. Be transparent about your feelings, thoughts, and experiences. Don't hide things from your partner, even if they seem small. When conflicts arise, address them honestly rather than avoiding them. Trust also means giving your partner the benefit of the doubt and not jumping to conclusions. Building trust takes time and patience, but it's the most valuable investment you can make in your relationship.
                </p>
                <p>
                  <strong>Conflict Resolution.</strong> Every couple has disagreements—what matters is how you handle them. Approach conflicts as a team, not as adversaries. Focus on the issue at hand rather than attacking each other's character. Take breaks if conversations become too heated, but commit to returning to the discussion. Listen to understand, not just to respond. Apologize sincerely when you're wrong, and be willing to forgive when your partner makes mistakes. The goal of conflict resolution should be understanding and growth, not winning or being right.
                </p>
                <p>
                  <strong>Respect.</strong> Respect is non-negotiable in any healthy relationship. Show respect by honoring your partner's boundaries, even when they differ from your own. Value their opinions and perspectives, even when you disagree. Speak to them with kindness, especially during disagreements. Never belittle, mock, or dismiss your partner's feelings or experiences. Respect also means treating your partner as an equal, consulting them on important decisions, and considering how your actions affect them. When respect is present, love can flourish in a safe and supportive environment.
                </p>
                <p>
                  <strong>Quality Time.</strong> In our busy lives, intentional quality time is essential for maintaining connection. Make time for each other regularly, whether it's a weekly date night, a morning coffee together, or a weekend getaway. Put away phones and other distractions when you're together. Be fully present and engaged. Quality time doesn't have to be elaborate—sometimes the most meaningful moments are simple ones: cooking together, taking a walk, or just sitting and talking. The key is consistency and intention.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Can Green Flags Predict Long-Term Success ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Can Green Flags Predict Long-Term Success?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Research in relationship psychology strongly suggests that green flags are significant predictors of long-term relationship success. Studies have found that couples who demonstrate high levels of trust, effective communication, mutual respect, and emotional support are more likely to report relationship satisfaction and stay together over time. These positive indicators create a foundation that helps couples navigate life's inevitable challenges together.
                </p>
                <p>
                  The Gottman Institute's decades of research have identified several key predictors of relationship success, including the ability to repair after conflict, maintaining a positive perspective on your partner, and expressing appreciation and admiration regularly—all of which are green flags. Couples who maintain a 5:1 ratio of positive to negative interactions during conflicts are significantly more likely to have successful long-term relationships. This ratio is itself a powerful green flag.
                </p>
                <p>
                  However, it's important to note that green flags should not be considered in isolation. A relationship with many green flags but also significant red flags needs careful evaluation. Green flags should be abundant and consistent across all areas of the relationship, not just present in some areas while serious problems exist in others. The most successful relationships have a strong foundation of green flags that outweigh any challenges the couple faces.
                </p>
                <p>
                  Green flags also need to be maintained over time. Relationships are dynamic, and what creates success in the early stages may need to evolve as the relationship grows. Couples who consistently nurture their green flags—by continuing to communicate well, showing appreciation, respecting boundaries, and supporting each other's growth—are best positioned for long-term success. Regular relationship check-ins can help ensure that green flags remain strong and that new ones continue to develop.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Healthy Relationship Habits ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Healthy Relationship Habits
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Building a healthy relationship is about developing daily habits that nurture connection, trust, and love. These small, consistent actions create a strong foundation that can weather any storm. Here are essential habits that couples in healthy relationships practice regularly.
                </p>
                <p>
                  <strong>Daily Appreciation.</strong> Express gratitude for your partner regularly. A simple "thank you" for everyday actions—making coffee, taking out the trash, listening to your day—reinforces that you notice and value their contributions. Couples who practice daily appreciation report higher relationship satisfaction and feel more connected. This habit shifts focus from what's missing to what's present, creating a positive cycle of gratitude and generosity.
                </p>
                <p>
                  <strong>Regular Check-Ins.</strong> Set aside time regularly to check in with each other about how the relationship is going. This could be a weekly conversation where you discuss what's working well, what could be improved, and how you're feeling about the relationship. These check-ins prevent small issues from becoming big problems and ensure both partners feel heard and valued. They also create a space for celebrating successes and expressing appreciation.
                </p>
                <p>
                  <strong>Active Listening.</strong> Practice truly listening when your partner speaks. Put down your phone, make eye contact, and give them your full attention. Show that you're listening by asking questions, reflecting back what you hear, and acknowledging their feelings. Active listening makes your partner feel valued and understood, which strengthens emotional intimacy and trust. It's one of the most powerful habits for maintaining a strong connection.
                </p>
                <p>
                  <strong>Quality Time.</strong> Prioritize undivided time together regularly. Whether it's a weekly date night, a daily walk, or a weekend getaway, intentional time together keeps the connection strong. During this time, focus on each other without distractions like phones or television. Quality time doesn't have to be elaborate—what matters is that you're fully present and engaged with each other. These moments create shared experiences and memories that strengthen your bond.
                </p>
                <p>
                  <strong>Physical Affection.</strong> Regular physical affection—hugs, kisses, hand-holding, cuddling—releases oxytocin, the bonding hormone, and strengthens emotional connection. Physical touch communicates love, safety, and belonging in ways that words cannot. Make physical affection a regular part of your daily routine, not something reserved for special occasions. Even small gestures like a hug when you come home or holding hands while watching TV can make a significant difference.
                </p>
                <p>
                  <strong>Shared Growth.</strong> Encourage each other's personal growth and development. Support your partner's goals, celebrate their achievements, and help them become the best version of themselves. When both partners are growing, the relationship stays dynamic and evolving. Shared growth also means growing together—learning new things as a couple, setting relationship goals, and evolving your partnership over time. This habit ensures that your relationship continues to deepen and strengthen rather than becoming stagnant.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-emerald-500/8 via-teal-500/5 to-amber-500/5">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent">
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
                        className={`w-5 h-5 text-emerald-400 shrink-0 transition-transform duration-300 ${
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
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(52,211,153,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-emerald-200 via-teal-300 to-amber-200 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto mb-8 font-medium">
                  Discover more romantic tools to explore your relationships, check compatibility, and celebrate your unique love story.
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
                    <Heart className="w-4 h-4 fill-white" />
                    Love Language Quiz
                  </a>
                  <a
                    href="/love-tools/love-bombing-test"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Heart className="w-4 h-4" />
                    Love Bombing Test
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