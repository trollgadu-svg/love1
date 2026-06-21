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
  Gift,
  Clock,
  Smartphone,
  Globe,
  Flag,
  Copy,
  Facebook,
  Twitter,
  Send,
  Link,
  BarChart3,
  Brain,
  HandHeart,
  Infinity,
  Compass,
  HeartHandshake,
  Lightbulb,
  Smile,
  MessageSquare,
  Sparkle,
  Music,
  Sun,
  Moon,
  Coffee,
  Camera,
  Phone,
  ThumbsUp,
  HelpCircle,
  Quote,
  ChevronRight,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- QUIZ QUESTIONS ---------- */
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "How often do you think about your crush?",
    options: [
      { text: "Constantly", value: 10 },
      { text: "Every day", value: 8 },
      { text: "Sometimes", value: 5 },
      { text: "Rarely", value: 2 },
    ],
  },
  {
    id: 2,
    question: "How comfortable are you talking to them?",
    options: [
      { text: "Very comfortable", value: 10 },
      { text: "Somewhat comfortable", value: 7 },
      { text: "A little nervous", value: 4 },
      { text: "Very nervous", value: 1 },
    ],
  },
  {
    id: 3,
    question: "Do you share common interests?",
    options: [
      { text: "Many", value: 10 },
      { text: "Some", value: 7 },
      { text: "Very few", value: 4 },
      { text: "None", value: 1 },
    ],
  },
  {
    id: 4,
    question: "How often do they initiate conversations?",
    options: [
      { text: "Frequently", value: 10 },
      { text: "Sometimes", value: 7 },
      { text: "Rarely", value: 4 },
      { text: "Never", value: 1 },
    ],
  },
  {
    id: 5,
    question: "Do they make eye contact with you?",
    options: [
      { text: "Often", value: 10 },
      { text: "Sometimes", value: 7 },
      { text: "Rarely", value: 4 },
      { text: "Never", value: 1 },
    ],
  },
  {
    id: 6,
    question: "How well do your personalities match?",
    options: [
      { text: "Perfectly", value: 10 },
      { text: "Very Well", value: 8 },
      { text: "Average", value: 5 },
      { text: "Not Much", value: 2 },
    ],
  },
  {
    id: 7,
    question: "Do you feel emotionally connected?",
    options: [
      { text: "Deeply connected", value: 10 },
      { text: "Somewhat connected", value: 7 },
      { text: "A little", value: 4 },
      { text: "Not at all", value: 1 },
    ],
  },
  {
    id: 8,
    question: "Can you imagine a future relationship?",
    options: [
      { text: "Absolutely", value: 10 },
      { text: "Probably yes", value: 8 },
      { text: "Maybe", value: 5 },
      { text: "Not really", value: 2 },
    ],
  },
  {
    id: 9,
    question: "Do your friends think you would be a good match?",
    options: [
      { text: "They encourage it", value: 10 },
      { text: "They think so", value: 7 },
      { text: "They're neutral", value: 4 },
      { text: "They don't think so", value: 1 },
    ],
  },
  {
    id: 10,
    question: "How excited are you when they text?",
    options: [
      { text: "Extremely excited", value: 10 },
      { text: "Very happy", value: 8 },
      { text: "A little happy", value: 5 },
      { text: "Indifferent", value: 2 },
    ],
  },
];

/* ---------- RESULT CATEGORIES ---------- */
const RESULT_CATEGORIES = [
  { min: 90, max: 100, label: "Soulmate Potential", emoji: "💖", color: "#f472b6", description: "You and your crush share strong emotional, romantic and communication compatibility. This connection has serious relationship potential!" },
  { min: 75, max: 89, label: "Excellent Match", emoji: "❤️", color: "#60a5fa", description: "A wonderful connection with great chemistry and communication. Your personalities complement each other beautifully." },
  { min: 60, max: 74, label: "Strong Connection", emoji: "💕", color: "#34d399", description: "There's a genuine spark between you. With mutual effort, this could grow into something truly special." },
  { min: 40, max: 59, label: "Growing Chemistry", emoji: "✨", color: "#fbbf24", description: "The foundation is there. Focus on building communication and spending quality time together." },
  { min: 0, max: 39, label: "Opposites Attract", emoji: "🌟", color: "#a78bfa", description: "Differences can create exciting chemistry! Sometimes the most unexpected connections become the most meaningful." },
];

function getResultCategory(score: number) {
  return RESULT_CATEGORIES.find((c) => score >= c.min && score <= c.max) || RESULT_CATEGORIES[RESULT_CATEGORIES.length - 1];
}

/* ---------- BREAKDOWN FACTORS ---------- */
function calculateBreakdown(answers: number[]): { label: string; icon: string; color: string; value: number }[] {
  const q = answers;
  return [
    {
      label: "Emotional Connection",
      icon: "💖",
      color: "#f472b6",
      value: Math.min(100, Math.round(((q[6] || 1) / 10) * 100)),
    },
    {
      label: "Communication",
      icon: "💬",
      color: "#60a5fa",
      value: Math.min(100, Math.round((((q[1] || 1) + (q[3] || 1)) / 20) * 100)),
    },
    {
      label: "Shared Interests",
      icon: "🎯",
      color: "#34d399",
      value: Math.min(100, Math.round(((q[2] || 1) / 10) * 100)),
    },
    {
      label: "Trust Potential",
      icon: "🛡️",
      color: "#f97316",
      value: Math.min(100, Math.round(((q[6] || 1) + (q[8] || 1)) / 20 * 100)),
    },
    {
      label: "Romantic Chemistry",
      icon: "🌹",
      color: "#a78bfa",
      value: Math.min(100, Math.round(((q[0] || 1) + (q[4] || 1) + (q[9] || 1)) / 30 * 100)),
    },
  ];
}

/* ---------- CRUSH SIGNALS DATA ---------- */
const CRUSH_SIGNALS = [
  {
    icon: <Eye className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Eye Contact",
    description: "Frequent eye contact often indicates interest and curiosity. If your crush holds your gaze or looks at you often, it could be a sign they're drawn to you.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Initiating Conversations",
    description: "People who consistently start conversations may enjoy spending time with you. If they text first or find reasons to talk, it's a positive sign of interest.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <BookHeart className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Remembering Details",
    description: "Paying attention to small details can be a sign of emotional investment. When someone remembers what you said, it shows they truly listen and care.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Finding Reasons To Be Around You",
    description: "Wanting to spend time together is often a positive relationship indicator. If they find excuses to be near you, the attraction may be mutual.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <Smile className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "They Laugh at Your Jokes",
    description: "Genuine laughter and smiling around you can indicate comfort and attraction. Shared humor is a powerful bonding mechanism.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Body Language Cues",
    description: "Open body language, leaning in when talking, and mirroring your movements are all subconscious signs of interest and connection.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

/* ---------- RELATIONSHIP POTENTIAL DATA ---------- */
const RELATIONSHIP_POTENTIAL = [
  {
    icon: <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Communication",
    description: "Open communication strengthens trust and understanding between partners.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <Star className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Shared Values",
    description: "Having similar goals and values helps long-term relationship success.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Emotional Support",
    description: "Supportive partners create healthy, nurturing relationships that thrive.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Trust",
    description: "Trust is essential for lasting compatibility and emotional security.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <ThumbsUp className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Respect",
    description: "Mutual respect builds stronger connections and deeper understanding.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Attraction",
    description: "Physical and emotional attraction work together to create lasting chemistry.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

/* ---------- COMPATIBILITY TIPS ---------- */
const COMPATIBILITY_TIPS = [
  {
    icon: <Sparkle className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Be Genuine and Authentic",
    description: "Authenticity is magnetic. When you're true to yourself, you attract people who appreciate you for who you really are.",
    color: "from-rose-500/20 to-rose-500/5",
    borderColor: "border-rose-500/20",
  },
  {
    icon: <Heart className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Show Interest in Their Hobbies",
    description: "Taking an interest in what they love shows you care about their happiness and want to be part of their world.",
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
  },
  {
    icon: <MessageSquare className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Listen Actively",
    description: "Active listening makes people feel valued and understood. It's one of the most attractive qualities you can develop.",
    color: "from-emerald-500/20 to-emerald-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    icon: <Sun className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Maintain Positive Body Language",
    description: "Open, confident body language makes you more approachable and creates a welcoming atmosphere for connection.",
    color: "from-amber-500/20 to-amber-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    icon: <Users className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Build Friendship First",
    description: "The strongest romantic relationships are often built on a foundation of genuine friendship and mutual respect.",
    color: "from-fuchsia-500/20 to-fuchsia-500/5",
    borderColor: "border-fuchsia-500/20",
  },
  {
    icon: <Clock className="w-6 h-6 sm:w-8 sm:h-8" />,
    title: "Be Patient and Respectful",
    description: "Great connections take time to develop. Patience and respect create space for authentic feelings to grow naturally.",
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
  },
];

/* ---------- FAQ DATA ---------- */
const FAQ_DATA = [
  { q: "Is this crush compatibility test accurate?", a: "This test provides fun relationship insights based on your answers and should be viewed as entertainment rather than a scientific assessment. The compatibility score is calculated using a pattern-based algorithm that analyzes your responses across multiple dimensions including emotional connection, communication style, shared interests, and romantic chemistry. While not scientifically validated, many users find the results surprisingly reflective of their real feelings and situations." },
  { q: "Can I take the test multiple times?", a: "Yes! You can take the Crush Compatibility Test as many times as you'd like. Each attempt is independent, and you may get different results based on how you answer the questions. It's a great way to reflect on your feelings and see how your perspective changes over time as you get to know your crush better." },
  { q: "Does a high score mean my crush likes me?", a: "Not necessarily. A high compatibility score indicates strong potential based on your answers, but it doesn't guarantee mutual feelings. The test measures your perception of the connection, which is one piece of the puzzle. The best way to know if your crush likes you is through open communication and spending quality time together." },
  { q: "Can a low score still lead to a relationship?", a: "Absolutely! A low score doesn't predict relationship success or failure. Many successful relationships start with differences that partners learn to appreciate and navigate together. The test is designed for fun and self-reflection, not as a definitive relationship assessment. Chemistry can grow over time with mutual effort and understanding." },
  { q: "What factors affect compatibility?", a: "Compatibility is influenced by many factors including communication styles, shared values and interests, emotional connection, trust, mutual respect, physical attraction, life goals, conflict resolution skills, and willingness to grow together. Our test evaluates several of these dimensions to provide a comprehensive compatibility overview." },
  { q: "Is the test free?", a: "Yes! The Crush Compatibility Test is completely free to take. There are no hidden charges, subscription fees, or limits on how many times you can use it. Simply answer the 10 questions and get your instant compatibility score, breakdown analysis, and personalized insights." },
  { q: "How is the compatibility score calculated?", a: "Your compatibility score is calculated by analyzing your responses across 10 questions covering emotional connection, communication frequency, shared interests, eye contact, personality match, and future potential. Each answer is weighted and combined to generate a score from 0-100, which is then mapped to one of five compatibility categories ranging from 'Opposites Attract' to 'Soulmate Potential'." },
];

/* ---------- RELATED TOOLS ---------- */
const RELATED_TOOLS = [
  { name: "Love Percentage Calculator", href: "/love-tools/love-percentage-calculator", icon: "💖", color: "from-rose-500 to-pink-500" },
  { name: "Relationship Compatibility Quiz", href: "/love-tools/relationship-compatibility-test", icon: "💑", color: "from-fuchsia-500 to-purple-500" },
  { name: "Soulmate Quiz", href: "/love-tools/soulmate-calculator", icon: "💫", color: "from-blue-500 to-cyan-500" },
  { name: "Love Language Quiz", href: "/love-tools/love-language-quiz", icon: "💬", color: "from-amber-500 to-orange-500" },
  { name: "Red Flag Test", href: "/love-tools/red-flag-test", icon: "🚩", color: "from-red-500 to-rose-500" },
  { name: "Green Flag Test", href: "/love-tools/green-flag-test", icon: "✅", color: "from-emerald-500 to-green-500" },
  { name: "Attachment Style Test", href: "/attachment-style-test", icon: "🔗", color: "from-violet-500 to-indigo-500" },
  { name: "Love Bombing Test", href: "/love-tools/love-bombing-test", icon: "💣", color: "from-orange-500 to-red-500" },
  { name: "Toxic Relationship Test", href: "/love-tools/toxic-relationship-test", icon: "⚠️", color: "from-yellow-500 to-red-500" },
  { name: "Marriage Compatibility Test", href: "/love-tools/marriage-compatibility-test", icon: "💒", color: "from-pink-500 to-rose-500" },
  { name: "Friendship Compatibility Test", href: "/love-tools/friendship-compatibility-test", icon: "🤝", color: "from-teal-500 to-emerald-500" },
  { name: "Flirting Style Quiz", href: "/love-tools/flirting-style-quiz", icon: "😉", color: "from-purple-500 to-pink-500" },
  { name: "Communication Style Test", href: "/love-tools/communication-style-test", icon: "💭", color: "from-sky-500 to-blue-500" },
];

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

  const meterColor = percentage >= 90 ? "#f472b6" : percentage >= 75 ? "#60a5fa" : percentage >= 60 ? "#34d399" : percentage >= 40 ? "#fbbf24" : "#a78bfa";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`meterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={meterColor} />
            <stop offset="100%" stopColor={percentage >= 60 ? "#f472b6" : "#a78bfa"} />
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
          stroke={`url(#meterGrad-${color.replace("#", "")})`}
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

  const barColor = value >= 90 ? "#f472b6" : value >= 75 ? "#60a5fa" : value >= 60 ? "#34d399" : value >= 40 ? "#fbbf24" : "#a78bfa";

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-base sm:text-lg">{icon}</span>
          <span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span>
        </div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div
          className="h-full rounded-full transition-all duration-[1500ms] ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${barColor}, ${value >= 60 ? "#f472b6" : "#a78bfa"})`,
            boxShadow: `0 0 20px ${barColor}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function CrushCompatibilityTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  const resultRef = useRef<HTMLDivElement>(null);

  const loadingMessages = [
    "Analyzing Your Feelings...",
    "Calculating Chemistry...",
    "Measuring Connection...",
    "Revealing Compatibility...",
  ];

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedOption(null);
    setQuizComplete(false);
    setScore(null);
  };

  const handleSelectOption = (value: number) => {
    setSelectedOption(value);
  };

  const handleNextQuestion = () => {
    if (selectedOption === null) return;

    const newAnswers = [...answers, selectedOption];
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz complete - calculate score
      setIsCalculating(true);
      setQuizComplete(true);

      let msgIndex = 0;
      setLoadingText(loadingMessages[0]);
      const msgInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        setLoadingText(loadingMessages[msgIndex]);
      }, 800);

      setTimeout(() => {
        clearInterval(msgInterval);
        const totalScore = Math.round(
          newAnswers.reduce((sum, val) => sum + val, 0) / (QUIZ_QUESTIONS.length * 10) * 100
        );
        setScore(totalScore);
        setIsCalculating(false);

        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }, 3000);
    }
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedOption(null);
    setQuizComplete(false);
    setScore(null);
    setIsCalculating(false);
  };

  const shareResult = async (platform?: string) => {
    if (score === null) return;
    const category = getResultCategory(score);
    const shareText = `💘 CRUSH COMPATIBILITY TEST 💘\n\nMy compatibility score: ${score}%\nResult: ${category.label} ${category.emoji}\n\nFind out if you and your crush are meant to be at myloveverse.com`;

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}&u=https://myloveverse.com/love-tools/crush-compatibility-test`, "_blank");
    } else if (platform === "twitter" || platform === "x") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`, "_blank");
    } else if (platform === "telegram") {
      window.open(`https://t.me/share/url?url=https://myloveverse.com/love-tools/crush-compatibility-test&text=${encodeURIComponent(shareText)}`, "_blank");
    } else {
      try {
        await navigator.clipboard.writeText(shareText + "\n\nhttps://myloveverse.com/love-tools/crush-compatibility-test");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const category = score !== null ? getResultCategory(score) : null;
  const progress = quizStarted ? ((currentQuestion + (selectedOption !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100 : 0;
  const breakdownValues = score !== null && answers.length === QUIZ_QUESTIONS.length ? calculateBreakdown(answers) : [];

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Crush Compatibility Test",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take the free Crush Compatibility Test and discover your compatibility score, emotional connection, communication potential, romantic chemistry and relationship match insights.",
            url: "https://myloveverse.com/crush-compatibility-test",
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
              { "@type": "ListItem", position: 3, name: "Crush Compatibility Test", item: "https://myloveverse.com/crush-compatibility-test" },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Quiz",
            name: "Crush Compatibility Test",
            description: "A fun 10-question quiz to discover your compatibility with your crush.",
            educationalAlignment: "Entertainment",
            typicalAgeRange: "13+",
            numberOfQuestions: "10",
            url: "https://myloveverse.com/crush-compatibility-test",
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
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ========== HERO SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center">
              {/* LEFT - Text Content */}
              <div className="text-center lg:text-left">
                {/* BADGE */}
                <div className="mb-4 sm:mb-8 inline-flex">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                    <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />
                    💘 Crush Compatibility Test
                  </div>
                </div>

                {/* H1 */}
                <h1 className="text-[32px] xs:text-[36px] sm:text-[60px] lg:text-[72px] xl:text-[80px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9] mb-4 sm:mb-6">
                  Discover How
                  <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent mt-1 sm:mt-2">
                    Compatible You Are 💘
                  </span>
                </h1>

                {/* DESCRIPTION */}
                <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-xl font-medium mb-6 sm:mb-8">
                  Take this fun compatibility quiz to reveal your romantic chemistry, communication style and relationship potential with your crush.
                </p>

                {/* TRUST INDICATORS */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                    500K+ Tests Taken
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                    Free & Instant Results
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-rose-400" />
                    Fun Compatibility Insights
                  </span>
                </div>
              </div>

              {/* RIGHT - Hero Visual with Floating Elements */}
              <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full relative">
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-5 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                  </div>
                  {/* Pink Glow */}
                  <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                  {/* Gold Glow */}
                  <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-amber-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                  <div className="relative z-[2]">
                    {/* Floating emojis */}
                    <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                      <span className="text-2xl sm:text-4xl animate-float">❤️</span>
                      <span className="text-2xl sm:text-4xl animate-float-slow-delay">💕</span>
                      <span className="text-2xl sm:text-4xl animate-float-slow">💖</span>
                      <span className="text-2xl sm:text-4xl animate-float-slow-delay">✨</span>
                      <span className="text-2xl sm:text-4xl animate-float">💘</span>
                    </div>

                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>

                    <div className="text-amber-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      Ready to Find Out?
                    </div>

                    {/* CTA Button */}
                    <button
                      onClick={handleStartQuiz}
                      className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"
                    >
                      <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                      Start Compatibility Test
                    </button>

                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mt-4 sm:mt-6">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== QUIZ SECTION ========== */}
        {quizStarted && !quizComplete && (
          <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              {/* Progress Bar - Sticky */}
              <div className="sticky top-[70px] z-10 mb-4 sm:mb-6">
                <div className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.08] p-3 sm:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                      Question {currentQuestion + 1} of {QUIZ_QUESTIONS.length}
                    </span>
                    <span className="text-rose-300 text-[10px] sm:text-xs font-black">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="w-full h-2 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                    <div
                      className="h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${progress}%`,
                        background: "linear-gradient(90deg, #f472b6, #fbbf24)",
                        boxShadow: "0 0 20px rgba(244,114,182,0.4)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Question Card */}
              <GlassCard className="p-4 sm:p-10" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="text-center mb-4 sm:mb-6">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-3 sm:mb-4">
                    <HelpCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                    Question {currentQuestion + 1}
                  </div>
                  <h2 className="text-[20px] sm:text-[32px] leading-tight font-black mb-2">
                    {QUIZ_QUESTIONS[currentQuestion].question}
                  </h2>
                </div>

                {/* Options */}
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {QUIZ_QUESTIONS[currentQuestion].options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(option.value)}
                      className={`w-full text-left px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border transition-all duration-300 font-medium text-sm sm:text-base ${
                        selectedOption === option.value
                          ? "bg-rose-500/15 border-rose-400/40 text-rose-200 shadow-[0_0_30px_rgba(244,114,182,0.15)]"
                          : "bg-white/[0.04] border-white/[0.08] text-white/70 hover:bg-white/[0.06] hover:border-white/[0.15]"
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-black shrink-0 ${
                          selectedOption === option.value
                            ? "bg-rose-500/30 text-rose-300"
                            : "bg-white/[0.06] text-white/40"
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </div>
                        <span>{option.text}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={handleNextQuestion}
                  disabled={selectedOption === null}
                  className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {currentQuestion < QUIZ_QUESTIONS.length - 1 ? (
                    <>
                      Next Question
                      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                      See My Results
                    </>
                  )}
                </button>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== LOADING STATE ========== */}
        {isCalculating && (
          <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
            <div className="max-w-7xl mx-auto">
              <GlassCard className="p-4 sm:p-14 text-center" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-gradient-to-r from-rose-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                </div>
                <div className="flex items-center justify-center gap-3 mb-3 sm:mb-4">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white/30 border-t-rose-400 rounded-full animate-spin" />
                  <span className="text-white/70 text-base sm:text-xl font-bold">{loadingText}</span>
                </div>
                <p className="text-white/40 text-xs sm:text-sm font-medium">
                  Analyzing your responses for the most accurate compatibility insights...
                </p>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== RESULTS SECTION ========== */}
        {quizComplete && !isCalculating && score !== null && (
          <section ref={resultRef} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/10 via-pink-500/5 to-amber-500/5">
                <div className="text-center mb-6 sm:mb-10">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                    Your Crush Compatibility Score
                  </div>

                  {/* Large Animated Circle */}
                  <div className="mb-4 sm:mb-6 scale-[0.85] sm:scale-100 origin-center">
                    <CircularMeter
                      percentage={score}
                      color={category?.color || "#f472b6"}
                      size={280}
                    />
                  </div>

                  {/* Category Badge */}
                  <div className="inline-flex items-center gap-2 sm:gap-3 px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                    <span className="text-xl sm:text-3xl">{category?.emoji}</span>
                    <h3 className="text-[18px] sm:text-[28px] leading-none font-black bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                      {category?.label}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-3 px-2 sm:px-0">
                    {category?.description}
                  </p>
                </div>

                {/* RESULT CATEGORIES TABLE */}
                <div className="mb-6 sm:mb-10">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />
                      Compatibility Categories
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/[0.06]">
                    <table className="w-full text-left text-[11px] sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.06]">
                          <th className="p-2 sm:p-4 font-black text-white/60">Score Range</th>
                          <th className="p-2 sm:p-4 font-black text-white/60">Result</th>
                        </tr>
                      </thead>
                      <tbody>
                        {RESULT_CATEGORIES.map((cat, i) => (
                          <tr
                            key={i}
                            className={`border-b border-white/[0.04] transition-all duration-300 ${
                              score >= cat.min && score <= cat.max
                                ? "bg-rose-500/10 border-rose-500/20"
                                : i % 2 === 0 ? "bg-white/[0.02]" : ""
                            }`}
                          >
                            <td className="p-2 sm:p-4 font-bold whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1.5 sm:gap-2 ${
                                score >= cat.min && score <= cat.max ? "text-rose-300" : "text-white/50"
                              }`}>
                                {score >= cat.min && score <= cat.max && (
                                  <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-rose-300/50" />
                                )}
                                {cat.min === 90 ? "90-100%" : cat.min === 0 ? "Below 40%" : `${cat.min}-${cat.max}%`}
                              </span>
                            </td>
                            <td className={`p-2 sm:p-4 font-medium ${
                              score >= cat.min && score <= cat.max ? "text-rose-300" : "text-white/50"
                            }`}>
                              {cat.emoji} {cat.label}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* COMPATIBILITY BREAKDOWN */}
                <div className="mb-6 sm:mb-10">
                  <div className="text-center mb-4 sm:mb-6">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                      Compatibility Breakdown
                    </div>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    {breakdownValues.map((factor, i) => (
                      <AnimatedBar
                        key={i}
                        label={factor.label}
                        value={factor.value}
                        color={factor.color}
                        icon={factor.icon}
                      />
                    ))}
                  </div>
                </div>

                {/* SHARE SECTION */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                    Share Your Result
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <button
                      onClick={() => shareResult("whatsapp")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs sm:text-sm hover:bg-emerald-500/30 transition-all duration-300"
                    >
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      WhatsApp
                    </button>
                    <button
                      onClick={() => shareResult("facebook")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300 font-bold text-xs sm:text-sm hover:bg-blue-500/30 transition-all duration-300"
                    >
                      <Facebook className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Facebook
                    </button>
                    <button
                      onClick={() => shareResult("x")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-slate-500/20 border border-slate-500/30 text-slate-300 font-bold text-xs sm:text-sm hover:bg-slate-500/30 transition-all duration-300"
                    >
                      <Twitter className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      X
                    </button>
                    <button
                      onClick={() => shareResult("telegram")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-sky-500/20 border border-sky-500/30 text-sky-300 font-bold text-xs sm:text-sm hover:bg-sky-500/30 transition-all duration-300"
                    >
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Telegram
                    </button>
                    <button
                      onClick={() => shareResult()}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 font-bold text-xs sm:text-sm hover:bg-rose-500/30 transition-all duration-300"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Link className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* RESET BUTTON */}
                <div className="flex justify-center mt-6 sm:mt-8">
                  <button
                    onClick={resetQuiz}
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Take Test Again
                  </button>
                </div>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== CRUSH SIGNALS ANALYSIS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-pink-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Signs Your Crush May{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Like You
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Understanding these subtle signals can help you decode your crush's feelings and navigate your connection with more confidence.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {CRUSH_SIGNALS.map((signal, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${signal.color} border ${signal.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {signal.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{signal.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{signal.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATIONSHIP POTENTIAL ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  What Makes Two People{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Compatible?
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  True compatibility goes beyond surface-level attraction. Here are the key elements that create lasting, meaningful relationships.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {RELATIONSHIP_POTENTIAL.map((factor, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${factor.color} border ${factor.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {factor.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{factor.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{factor.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== COMPATIBILITY TIPS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  How To Build A Better Connection{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    With Your Crush
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Building a meaningful connection takes intention and authenticity. These tips can help you strengthen your bond naturally.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {COMPATIBILITY_TIPS.map((tip, i) => (
                  <div
                    key={i}
                    className={`rounded-xl sm:rounded-2xl bg-gradient-to-b ${tip.color} border ${tip.borderColor} p-4 sm:p-6 hover:scale-[1.02] transition-all duration-300`}
                  >
                    <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center mb-3 sm:mb-4 text-rose-300">
                      {tip.icon}
                    </div>
                    <h3 className="text-[15px] sm:text-[20px] font-black mb-2 sm:mb-3">{tip.title}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{tip.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== FAQ SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Crush Compatibility Test{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    FAQs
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
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === i && (
                      <div className="px-3 sm:px-6 pb-3 sm:pb-6">
                        <p className="text-white/50 text-[12px] sm:text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATED TOOLS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/8 via-rose-500/5 to-fuchsia-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-7xl mx-auto font-medium px-2 sm:px-0">
                  Discover more relationship tools, quizzes, and calculators to deepen your understanding of love and compatibility.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {RELATED_TOOLS.map((tool, i) => (
                  <a
                    key={i}
                    href={tool.href}
                    className="group rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-lg sm:text-2xl shrink-0`}>
                        {tool.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[13px] sm:text-base font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-rose-300 transition-all duration-300">
                          {tool.name}
                        </h3>
                      </div>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white/20 group-hover:text-rose-300 transition-all duration-300 group-hover:translate-x-1" />
                    </div>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== CTA SECTION ========== */}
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
                  Discover More About{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Your Love Life
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-7xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">
                  Explore LoveVerse's collection of quizzes, compatibility tests and relationship tools to deepen your understanding of love and connection.
                </p>
                <a
                  href="/love-tools"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-12 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  Explore All Tools
                </a>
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