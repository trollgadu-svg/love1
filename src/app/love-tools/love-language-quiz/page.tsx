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
  Gift,
  Clock,
  HandHeart,
  ArrowRight,
  Zap,
  Users,
  Target,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- LOVE LANGUAGES ---------- */
const LOVE_LANGUAGES = [
  { id: "wordsOfAffirmation", label: "Words of Affirmation", color: "#d946ef", icon: "💬" },
  { id: "actsOfService", label: "Acts of Service", color: "#34d399", icon: "🤝" },
  { id: "receivingGifts", label: "Receiving Gifts", color: "#f472b6", icon: "🎁" },
  { id: "qualityTime", label: "Quality Time", color: "#60a5fa", icon: "⏰" },
  { id: "physicalTouch", label: "Physical Touch", color: "#fbbf24", icon: "🤗" },
] as const;

type LoveLanguageId = (typeof LOVE_LANGUAGES)[number]["id"];

/* ---------- 20 QUESTIONS ---------- */
interface Question {
  id: number;
  text: string;
  options: { text: string; language: LoveLanguageId }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What makes you feel most appreciated?",
    options: [
      { text: "Hearing kind words", language: "wordsOfAffirmation" },
      { text: "Receiving thoughtful gifts", language: "receivingGifts" },
      { text: "Spending quality time together", language: "qualityTime" },
      { text: "Getting help with tasks", language: "actsOfService" },
      { text: "Physical affection", language: "physicalTouch" },
    ],
  },
  {
    id: 2,
    text: "What would make your day better?",
    options: [
      { text: "A heartfelt compliment", language: "wordsOfAffirmation" },
      { text: "A surprise gift", language: "receivingGifts" },
      { text: "An uninterrupted date night", language: "qualityTime" },
      { text: "Help with responsibilities", language: "actsOfService" },
      { text: "A warm hug", language: "physicalTouch" },
    ],
  },
  {
    id: 3,
    text: "What hurts most in a relationship?",
    options: [
      { text: "Harsh words", language: "wordsOfAffirmation" },
      { text: "Feeling ignored", language: "qualityTime" },
      { text: "No quality time", language: "qualityTime" },
      { text: "Lack of support", language: "actsOfService" },
      { text: "Lack of affection", language: "physicalTouch" },
    ],
  },
  {
    id: 4,
    text: "How do you prefer to receive love?",
    options: [
      { text: "Through verbal encouragement", language: "wordsOfAffirmation" },
      { text: "Through meaningful presents", language: "receivingGifts" },
      { text: "Through undivided attention", language: "qualityTime" },
      { text: "Through helpful actions", language: "actsOfService" },
      { text: "Through gentle touch", language: "physicalTouch" },
    ],
  },
  {
    id: 5,
    text: "What do you value most in a partner?",
    options: [
      { text: "Words that uplift me", language: "wordsOfAffirmation" },
      { text: "Thoughtful surprises", language: "receivingGifts" },
      { text: "Shared experiences", language: "qualityTime" },
      { text: "Reliability and help", language: "actsOfService" },
      { text: "Physical closeness", language: "physicalTouch" },
    ],
  },
  {
    id: 6,
    text: "What makes you feel secure in love?",
    options: [
      { text: "Hearing 'I love you' often", language: "wordsOfAffirmation" },
      { text: "Receiving meaningful gifts", language: "receivingGifts" },
      { text: "Knowing they prioritize time with you", language: "qualityTime" },
      { text: "Knowing they have your back", language: "actsOfService" },
      { text: "Feeling their touch regularly", language: "physicalTouch" },
    ],
  },
  {
    id: 7,
    text: "What do you long for on a stressful day?",
    options: [
      { text: "Encouraging words", language: "wordsOfAffirmation" },
      { text: "A small surprise to cheer you up", language: "receivingGifts" },
      { text: "Someone to sit with you quietly", language: "qualityTime" },
      { text: "Someone to take something off your plate", language: "actsOfService" },
      { text: "A long comforting hug", language: "physicalTouch" },
    ],
  },
  {
    id: 8,
    text: "What is your ideal romantic evening?",
    options: [
      { text: "Talking about your deepest feelings", language: "wordsOfAffirmation" },
      { text: "Exchanging thoughtful presents", language: "receivingGifts" },
      { text: "Cooking and eating together", language: "qualityTime" },
      { text: "Partner doing something special for you", language: "actsOfService" },
      { text: "Cuddling and watching a movie", language: "physicalTouch" },
    ],
  },
  {
    id: 9,
    text: "What compliment means the most to you?",
    options: [
      { text: "You have such a kind heart", language: "wordsOfAffirmation" },
      { text: "You always pick the perfect gift", language: "receivingGifts" },
      { text: "I love spending time with you", language: "qualityTime" },
      { text: "You're so thoughtful and helpful", language: "actsOfService" },
      { text: "I love the way you hold me", language: "physicalTouch" },
    ],
  },
  {
    id: 10,
    text: "How do you naturally show love?",
    options: [
      { text: "By encouraging and praising", language: "wordsOfAffirmation" },
      { text: "By giving thoughtful gifts", language: "receivingGifts" },
      { text: "By being fully present", language: "qualityTime" },
      { text: "By doing things for them", language: "actsOfService" },
      { text: "By hugging and touching", language: "physicalTouch" },
    ],
  },
  {
    id: 11,
    text: "What memory of love stays with you most?",
    options: [
      { text: "A beautiful love letter", language: "wordsOfAffirmation" },
      { text: "A surprise gift you received", language: "receivingGifts" },
      { text: "An unforgettable day together", language: "qualityTime" },
      { text: "Times someone helped you without asking", language: "actsOfService" },
      { text: "A tender moment of affection", language: "physicalTouch" },
    ],
  },
  {
    id: 12,
    text: "What makes you feel truly seen?",
    options: [
      { text: "When someone remembers your words", language: "wordsOfAffirmation" },
      { text: "When someone knows exactly what to give you", language: "receivingGifts" },
      { text: "When someone clears their schedule for you", language: "qualityTime" },
      { text: "When someone anticipates your needs", language: "actsOfService" },
      { text: "When someone reaches for your hand", language: "physicalTouch" },
    ],
  },
  {
    id: 13,
    text: "What do you need after a disagreement?",
    options: [
      { text: "Words of reassurance", language: "wordsOfAffirmation" },
      { text: "A peace offering gift", language: "receivingGifts" },
      { text: "Quality time to reconnect", language: "qualityTime" },
      { text: "Help fixing what went wrong", language: "actsOfService" },
      { text: "Physical reconciliation", language: "physicalTouch" },
    ],
  },
  {
    id: 14,
    text: "What makes you feel most connected?",
    options: [
      { text: "Deep meaningful conversations", language: "wordsOfAffirmation" },
      { text: "The thought behind a gift", language: "receivingGifts" },
      { text: "Doing activities together", language: "qualityTime" },
      { text: "Working side by side", language: "actsOfService" },
      { text: "Physical intimacy", language: "physicalTouch" },
    ],
  },
  {
    id: 15,
    text: "What do you notice first about a partner?",
    options: [
      { text: "The way they speak to you", language: "wordsOfAffirmation" },
      { text: "Their thoughtfulness", language: "receivingGifts" },
      { text: "How present they are", language: "qualityTime" },
      { text: "How helpful they are", language: "actsOfService" },
      { text: "Their warmth and touch", language: "physicalTouch" },
    ],
  },
  {
    id: 16,
    text: "What does love feel like to you?",
    options: [
      { text: "Being praised and celebrated", language: "wordsOfAffirmation" },
      { text: "Receiving something made just for you", language: "receivingGifts" },
      { text: "Being someone's priority", language: "qualityTime" },
      { text: "Having burdens shared", language: "actsOfService" },
      { text: "Being held close", language: "physicalTouch" },
    ],
  },
  {
    id: 17,
    text: "What's your favorite way to celebrate a milestone?",
    options: [
      { text: "A heartfelt toast and speech", language: "wordsOfAffirmation" },
      { text: "Exchanging celebration gifts", language: "receivingGifts" },
      { text: "A special trip or experience", language: "qualityTime" },
      { text: "Partner planning everything perfectly", language: "actsOfService" },
      { text: "Dancing and embracing", language: "physicalTouch" },
    ],
  },
  {
    id: 18,
    text: "What do you miss most when apart from your partner?",
    options: [
      { text: "Hearing their voice", language: "wordsOfAffirmation" },
      { text: "Getting little surprises from them", language: "receivingGifts" },
      { text: "Sharing everyday moments", language: "qualityTime" },
      { text: "Having them help with things", language: "actsOfService" },
      { text: "Feeling their touch", language: "physicalTouch" },
    ],
  },
  {
    id: 19,
    text: "What makes a celebration feel complete?",
    options: [
      { text: "Everyone sharing kind words", language: "wordsOfAffirmation" },
      { text: "Beautifully wrapped presents", language: "receivingGifts" },
      { text: "Everyone being together", language: "qualityTime" },
      { text: "Everything being perfectly organized", language: "actsOfService" },
      { text: "Hugs and happy embraces", language: "physicalTouch" },
    ],
  },
  {
    id: 20,
    text: "What is the ultimate expression of love for you?",
    options: [
      { text: "Telling you how much you mean to them", language: "wordsOfAffirmation" },
      { text: "Giving you something priceless", language: "receivingGifts" },
      { text: "Giving you their full attention", language: "qualityTime" },
      { text: "Going out of their way to help you", language: "actsOfService" },
      { text: "Pulling you into a warm embrace", language: "physicalTouch" },
    ],
  },
];

/* ---------- RESULTS ---------- */
interface Results {
  primary: LoveLanguageId;
  secondary: LoveLanguageId;
  scores: Record<LoveLanguageId, number>;
  percentages: Record<LoveLanguageId, number>;
}

function calculateResults(answers: Record<number, LoveLanguageId>): Results {
  const scores: Record<LoveLanguageId, number> = {
    wordsOfAffirmation: 0,
    actsOfService: 0,
    receivingGifts: 0,
    qualityTime: 0,
    physicalTouch: 0,
  };

  Object.values(answers).forEach((lang) => {
    scores[lang]++;
  });

  const maxScore = 20;
  const percentages = {} as Record<LoveLanguageId, number>;
  for (const lang of Object.keys(scores) as LoveLanguageId[]) {
    percentages[lang] = Math.round((scores[lang] / maxScore) * 100);
  }

  const sorted = [...LOVE_LANGUAGES].sort(
    (a, b) => percentages[b.id] - percentages[a.id]
  );

  return {
    primary: sorted[0].id,
    secondary: sorted[1].id,
    scores,
    percentages,
  };
}

/* ---------- ADVICE ---------- */
const ADVICE: Record<LoveLanguageId, { title: string; tips: string[] }> = {
  wordsOfAffirmation: {
    title: "Words of Affirmation",
    tips: [
      "Express appreciation daily.",
      "Give genuine compliments.",
      "Use encouraging language.",
      "Write love notes or text messages.",
      "Say 'I love you' often and meaningfully.",
    ],
  },
  actsOfService: {
    title: "Acts of Service",
    tips: [
      "Help without being asked.",
      "Support their responsibilities.",
      "Show love through action.",
      "Take tasks off their to-do list.",
      "Anticipate their needs proactively.",
    ],
  },
  receivingGifts: {
    title: "Receiving Gifts",
    tips: [
      "Give meaningful gifts.",
      "Celebrate important milestones.",
      "Use thoughtful surprises.",
      "Pay attention to what they admire.",
      "Wrap gifts with care and intention.",
    ],
  },
  qualityTime: {
    title: "Quality Time",
    tips: [
      "Schedule regular date nights.",
      "Put away phones during conversations.",
      "Prioritize shared experiences.",
      "Plan activities you both enjoy.",
      "Give them your undivided attention.",
    ],
  },
  physicalTouch: {
    title: "Physical Touch",
    tips: [
      "Prioritize hugs.",
      "Hold hands regularly.",
      "Increase affectionate moments.",
      "Offer back rubs or gentle touches.",
      "Create rituals of physical connection.",
    ],
  },
};

/* ---------- COMPATIBILITY INSIGHTS ---------- */
const COMPATIBILITY_INSIGHTS: Record<string, { description: string; strengths: string[]; challenges: string[] }> = {
  "wordsOfAffirmation_wordsOfAffirmation": {
    description: "You both speak the same love language—Words of Affirmation. Your relationship thrives on verbal encouragement, appreciation, and heartfelt conversations.",
    strengths: ["Deep emotional intimacy through words", "Natural ease in expressing feelings", "Mutual appreciation culture"],
    challenges: ["May need to balance words with actions", "Can become overly dependent on verbal reassurance"],
  },
  "wordsOfAffirmation_actsOfService": {
    description: "Words of Affirmation paired with Acts of Service creates a dynamic where verbal encouragement and practical support reinforce each other beautifully.",
    strengths: ["Words back up with actions", "Both verbal and practical needs met", "Strong team mentality"],
    challenges: ["May misinterpret each other's intentions", "Need to translate love across languages"],
  },
  "wordsOfAffirmation_receivingGifts": {
    description: "Words and Gifts together create a relationship full of expressed appreciation and tangible tokens of love.",
    strengths: ["Constant positive reinforcement", "Celebrations feel complete", "Emotional needs well articulated"],
    challenges: ["Gift-giving may feel material if words aren't present", "Need to ensure quality time isn't neglected"],
  },
  "wordsOfAffirmation_qualityTime": {
    description: "Words + Quality Time = deep connection through meaningful conversations and undivided attention.",
    strengths: ["Deep conversations strengthen bond", "You truly listen to each other", "Emotional safety is high"],
    challenges: ["May need help with practical tasks", "Can over-communicate without action"],
  },
  "wordsOfAffirmation_physicalTouch": {
    description: "Verbal affection combined with physical touch creates a passionate and emotionally expressive relationship.",
    strengths: ["High emotional and physical intimacy", "Open expression of love", "Affectionate dynamic"],
    challenges: ["May need to develop other love languages", "Other needs could be overlooked"],
  },
  "actsOfService_actsOfService": {
    description: "Both of you show love through action. Your relationship is built on reliability, support, and practical care.",
    strengths: ["Incredible team collaboration", "High reliability and trust", "Tasks get done together"],
    challenges: ["May forget verbal affirmation", "Can fall into routine without romance"],
  },
  "actsOfService_receivingGifts": {
    description: "Acts of Service and Receiving Gifts create a relationship where practical help and thoughtful presents continually demonstrate love.",
    strengths: ["Thoughtful gestures abound", "Needs are anticipated and met", "Practical and generous dynamic"],
    challenges: ["May neglect emotional expression", "Gifts may feel transactional"],
  },
  "actsOfService_qualityTime": {
    description: "Helping each other while spending quality time creates a partnership of shared purpose and presence.",
    strengths: ["Productive quality time", "Strong sense of partnership", "Shared accomplishments"],
    challenges: ["May need more verbal affection", "Could focus on tasks over feelings"],
  },
  "actsOfService_physicalTouch": {
    description: "Practical support combined with physical affection creates a nurturing and comforting relationship dynamic.",
    strengths: ["Supportive and affectionate", "Physically and practically cared for", "Grounding presence"],
    challenges: ["May need verbal affirmation", "Physical touch might mask deeper issues"],
  },
  "receivingGifts_receivingGifts": {
    description: "Both of you express love through giving. Your home is filled with thoughtful surprises and celebrated milestones.",
    strengths: ["Constant thoughtfulness", "Celebrations are always special", "Generous dynamic"],
    challenges: ["Can become material-focused", "Need to balance with other expressions"],
  },
  "receivingGifts_qualityTime": {
    description: "Gifts and Quality Time create a relationship where experiences and tokens of love are equally cherished.",
    strengths: ["Memorable experiences and gifts", "Both presence and presents matter", "Celebrations feel complete"],
    challenges: ["May overlook acts of service", "Need to ensure practical needs met"],
  },
  "receivingGifts_physicalTouch": {
    description: "Gift-giving and physical touch create an affectionate, generous, and warmly expressive relationship.",
    strengths: ["Generous and warm dynamic", "Physical and material needs met", "Celebratory energy"],
    challenges: ["May miss verbal affirmation", "Could struggle with practical support"],
  },
  "qualityTime_qualityTime": {
    description: "Both of you value undivided attention above all. Your relationship thrives on shared experiences and presence.",
    strengths: ["Deep connection through presence", "Prioritize each other naturally", "Memorable shared experiences"],
    challenges: ["May struggle with alone time apart", "Need to develop other languages"],
  },
  "qualityTime_physicalTouch": {
    description: "Quality Time and Physical Touch together create a relationship rich in presence and physical affection.",
    strengths: ["High physical and emotional intimacy", "Naturally affectionate", "Deeply connected presence"],
    challenges: ["May need verbal encouragement", "Should develop acts of service"],
  },
  "physicalTouch_physicalTouch": {
    description: "Both of you speak Physical Touch. Your relationship is warm, affectionate, and deeply physically connected.",
    strengths: ["High physical intimacy", "Natural affection flows freely", "Strong bond through touch"],
    challenges: ["May neglect other languages", "Long-distance can be very challenging"],
  },
};

function getCompatibilityKey(lang1: LoveLanguageId, lang2: LoveLanguageId): string {
  const sorted = [lang1, lang2].sort();
  return `${sorted[0]}_${sorted[1]}`;
}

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
function CircularMeter({ percentage, color = "#d946ef", size = 200, strokeWidth = 12, label }: CircularMeterProps) {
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

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(255,105,180,0.3)]">
        <defs>
          <linearGradient id={`langMeterGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} />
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
          stroke={`url(#langMeterGrad-${color.replace("#", "")})`}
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
            background: `linear-gradient(90deg, ${color}, #fbbf24)`,
            boxShadow: `0 0 20px ${color}40`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function LoveLanguageQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, LoveLanguageId>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [coupleMode, setCoupleMode] = useState(false);
  const [yourLanguage, setYourLanguage] = useState<LoveLanguageId | "">("");
  const [partnerLanguage, setPartnerLanguage] = useState<LoveLanguageId | "">("");
  const [coupleCompatibility, setCoupleCompatibility] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);
  const coupleRef = useRef<HTMLDivElement>(null);

  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = (language: LoveLanguageId) => {
    const newAnswers = { ...answers, [currentQuestion + 1]: language };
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
    setCoupleMode(false);
    setYourLanguage("");
    setPartnerLanguage("");
    setCoupleCompatibility(null);
  };

  const shareResult = async () => {
    if (!results) return;
    const primary = LOVE_LANGUAGES.find((l) => l.id === results.primary);
    const text = `💎 LOVEVERSE 💎\n\nLove Language Quiz\nPrimary: ${primary?.label || ""}\nScore: ${results.percentages[results.primary]}%\n\nDiscover your love language at myloveverse.com`;
    try {
      await navigator.share({
        title: "LoveVerse Love Language Quiz",
        text,
        url: "https://myloveverse.com",
      });
    } catch {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const calculateCoupleCompatibility = () => {
    if (!yourLanguage || !partnerLanguage) return;
    const key = getCompatibilityKey(yourLanguage as LoveLanguageId, partnerLanguage as LoveLanguageId);
    const insight = COMPATIBILITY_INSIGHTS[key];
    const base = insight ? 85 : 75;
    const random = Math.floor(Math.random() * 10);
    const score = Math.min(99, base + random);
    setCoupleCompatibility(score);
    setTimeout(() => {
      coupleRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const primaryLang = results ? LOVE_LANGUAGES.find((l) => l.id === results.primary)! : null;
  const secondaryLang = results ? LOVE_LANGUAGES.find((l) => l.id === results.secondary)! : null;

  const getQuestionsAnswered = () => Object.keys(answers).length;

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Love Language Quiz",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description:
              "Take the LoveVerse Love Language Quiz to discover whether your primary love language is Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, or Physical Touch.",
            url: "https://myloveverse.com/love-tools/love-language-quiz",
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
              { "@type": "ListItem", position: 3, name: "Love Language Quiz", item: "https://myloveverse.com/love-tools/love-language-quiz" },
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
                name: "What is a love language?",
                acceptedAnswer: { "@type": "Answer", text: "A love language is a concept popularized by Dr. Gary Chapman that describes how individuals prefer to give and receive love. The five love languages are Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch. Understanding your love language—and your partner's—can dramatically improve communication, emotional connection, and relationship satisfaction." },
              },
              {
                "@type": "Question",
                name: "How accurate is a love language quiz?",
                acceptedAnswer: { "@type": "Answer", text: "While no online quiz can replace deep self-reflection, the LoveVerse Love Language Quiz uses 20 carefully crafted questions across all five love languages to provide a meaningful indication of your primary and secondary love languages. For the most accurate results, answer each question based on your genuine feelings and experiences rather than what you think the answer should be." },
              },
              {
                "@type": "Question",
                name: "Can my love language change?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, love languages can change over time due to life circumstances, personal growth, and relationship experiences. Major life events like having children, career changes, or going through a difficult period can shift what makes you feel most loved. It's a good idea to reassess your love language periodically and communicate any changes with your partner." },
              },
              {
                "@type": "Question",
                name: "Can couples have different love languages?",
                acceptedAnswer: { "@type": "Answer", text: "Absolutely—in fact, it's very common for couples to have different primary love languages. The key to a successful relationship when love languages differ is understanding and respecting each other's needs. Learning to express love in your partner's primary love language, even if it doesn't come naturally, is a powerful way to strengthen your bond and make them feel truly valued." },
              },
              {
                "@type": "Question",
                name: "Which love language is most common?",
                acceptedAnswer: { "@type": "Answer", text: "Research and surveys suggest that Words of Affirmation and Quality Time are among the most common primary love languages, though distribution varies across populations and cultures. Physical Touch also ranks highly. The most important thing is not which love language is most common, but understanding which one speaks most deeply to you and your partner." },
              },
              {
                "@type": "Question",
                name: "How do I know my love language?",
                acceptedAnswer: { "@type": "Answer", text: "The best way to discover your love language is to pay attention to what you most often request from your partner, what makes you feel most loved and appreciated, and what you naturally do to express love to others. Taking a comprehensive love language quiz like the LoveVerse Love Language Quiz can help clarify your primary and secondary love languages based on your responses to thoughtful questions." },
              },
              {
                "@type": "Question",
                name: "What if my partner has a different love language?",
                acceptedAnswer: { "@type": "Answer", text: "Having different love languages is normal and can actually strengthen your relationship when handled with understanding. The key is to learn to speak each other's love languages intentionally. This means expressing love in ways that resonate with your partner, even if they differ from your natural preferences. Our Couple Matching Mode can help you understand your compatibility and get personalized insights." },
              },
              {
                "@type": "Question",
                name: "Can understanding love languages improve relationships?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, understanding love languages can dramatically improve relationships. When partners understand each other's love languages, they can express love in ways that are most meaningful to the other person. This reduces misunderstandings, increases emotional connection, and helps both partners feel truly valued and appreciated. Many couples report significant improvements after learning about love languages." },
              },
              {
                "@type": "Question",
                name: "What is Words of Affirmation love language?",
                acceptedAnswer: { "@type": "Answer", text: "Words of Affirmation is a love language where individuals feel most loved when they receive verbal expressions of affection, appreciation, and encouragement. People with this love language thrive on kind words, compliments, 'I love you' statements, words of appreciation, and verbal support. Harsh words or criticism can be particularly hurtful to someone with this love language." },
              },
              {
                "@type": "Question",
                name: "What is Acts of Service love language?",
                acceptedAnswer: { "@type": "Answer", text: "Acts of Service is a love language where individuals feel most loved when their partner does helpful things for them. This includes actions like cooking a meal, running errands, fixing things around the house, or taking care of responsibilities without being asked. For people with this love language, actions truly speak louder than words. Laziness or broken promises can be especially hurtful." },
              },
              {
                "@type": "Question",
                name: "What is Receiving Gifts love language?",
                acceptedAnswer: { "@type": "Answer", text: "Receiving Gifts is a love language where individuals feel most loved when they receive thoughtful, meaningful presents. The key is not the monetary value but the thought, effort, and symbolism behind the gift. People with this love language appreciate surprises, celebrate milestones with gifts, and feel deeply valued when their partner remembers special occasions or brings them something meaningful." },
              },
              {
                "@type": "Question",
                name: "What is Quality Time love language?",
                acceptedAnswer: { "@type": "Answer", text: "Quality Time is a love language where individuals feel most loved when their partner gives them undivided attention. This means being fully present together—not just in the same room but actively engaging with each other. Deep conversations, shared activities, date nights, and focused time together are essential. Distractions like phones or TV during time together can feel very hurtful to someone with this love language." },
              },
              {
                "@type": "Question",
                name: "What is Physical Touch love language?",
                acceptedAnswer: { "@type": "Answer", text: "Physical Touch is a love language where individuals feel most loved through physical expressions of affection. This includes hugging, holding hands, kissing, cuddling, and sexual intimacy. People with this love language feel emotionally connected through physical closeness and can feel unloved or distant when physical affection is lacking. Small, consistent touches throughout the day are especially meaningful to them." },
              },
              {
                "@type": "Question",
                name: "How many questions are in the Love Verse love language quiz?",
                acceptedAnswer: { "@type": "Answer", text: "The LoveVerse Love Language Quiz consists of 20 carefully designed questions that cover all five love languages. Each question presents five options corresponding to each love language, allowing the quiz to accurately determine your primary and secondary love language preferences. The more honestly you answer, the more accurate your results will be." },
              },
              {
                "@type": "Question",
                name: "How long does the love language test take?",
                acceptedAnswer: { "@type": "Answer", text: "The LoveVerse Love Language Quiz takes approximately 3-5 minutes to complete. Each of the 20 questions is designed to be quick and intuitive so you can answer based on your genuine feelings. The quiz progresses smoothly with one question at a time, and you'll receive your complete results immediately after finishing all 20 questions." },
              },
              {
                "@type": "Question",
                name: "What is a secondary love language?",
                acceptedAnswer: { "@type": "Answer", text: "A secondary love language is the second most dominant way you prefer to give and receive love. While your primary love language is the most important, your secondary love language also plays a significant role in how you feel loved and appreciated. Understanding both your primary and secondary love languages provides a more complete picture of your emotional needs in relationships." },
              },
              {
                "@type": "Question",
                name: "Can you have more than one love language?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, most people have a primary love language and one or two secondary love languages that are also important to them. While one love language tends to be the most dominant, the other languages still contribute to how you feel loved. The LoveVerse Love Language Quiz shows your percentage breakdown across all five love languages so you can see the full picture of your preferences." },
              },
              {
                "@type": "Question",
                name: "How can I discover my partner's love language?",
                acceptedAnswer: { "@type": "Answer", text: "The best way to discover your partner's love language is to observe what they most often request, what makes them light up, and what hurts them the most. You can also ask them to take the LoveVerse Love Language Quiz, then use our Couple Matching Mode to see how your love languages interact. Pay attention to how they naturally express love to others—people often give love in the language they prefer to receive." },
              },
              {
                "@type": "Question",
                name: "Do love languages apply to all relationships?",
                acceptedAnswer: { "@type": "Answer", text: "Yes, love languages can apply to all types of relationships, including romantic partnerships, friendships, family relationships, and even professional connections. Understanding the love languages of important people in your life can help you communicate appreciation and care in ways that resonate most deeply with them. However, the concept is most commonly and powerfully applied to romantic relationships." },
              },
              {
                "@type": "Question",
                name: "What are common love language mistakes?",
                acceptedAnswer: { "@type": "Answer", text: "Common love language mistakes include giving gifts to someone who only values quality time, offering help to someone who needs verbal affirmation, assuming your partner's love language is the same as yours, expressing love in your own language rather than your partner's, and neglecting your partner's language because it doesn't come naturally to you. The key is learning to speak your partner's love language, even when it requires intentional effort." },
              },
            ],
          }),
        }}
      />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#1e1b4b_0%,#111827_35%,#020617_100%)]">
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%] animate-float-slow" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%] animate-float-slow-delay" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[25%] left-[12%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-4 h-4 text-amber-300/20 fill-amber-300/20" />} className="top-[35%] right-[3%] animate-float-slow-delay" />
          <FloatingElement icon={<Crown className="w-4 h-4 text-amber-300/20" />} className="top-[42%] left-[5%] animate-float-slow" />
          <FloatingElement icon={<Star className="w-5 h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] animate-float-slow" />
          <FloatingElement icon={<Heart className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[55%] right-[10%] animate-float-slow-delay" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[65%] left-[20%] animate-float-slow" />
          <FloatingElement icon={<Diamond className="w-5 h-5 text-amber-300/20 fill-amber-300/20" />} className="top-[70%] left-[8%] animate-float-slow" />
          <FloatingElement icon={<Gem className="w-4 h-4 text-fuchsia-300/20" />} className="top-[80%] right-[4%] animate-float-slow-delay" />
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] animate-float-slow" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ---------- HERO SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-amber-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Diamond className="w-3 h-3 fill-amber-300/50" />
                Premium Relationship Quiz
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[42px] sm:text-[80px] lg:text-[100px] xl:text-[130px] font-black tracking-[-0.08em] leading-[0.9]">
                Discover Your
                <span className="block bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mt-2">
                  Love Language
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Understand how you give and receive love.
                Discover your dominant love language and
                build stronger, healthier relationships.
              </p>
            </div>

            {/* PREMIUM HERO CARD - GLASSMORPHISM */}
            <div className="max-w-sm mx-auto mb-8 sm:mb-12">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                  <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                </div>
                {/* Pink Glow */}
                <div className="absolute top-[-40%] left-[-20%] w-[200px] h-[200px] bg-fuchsia-500/20 blur-[80px] rounded-full pointer-events-none" />
                {/* Gold Glow */}
                <div className="absolute bottom-[-30%] right-[-20%] w-[180px] h-[180px] bg-amber-500/15 blur-[80px] rounded-full pointer-events-none" />
                <div className="relative z-[2]">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  <div className="text-amber-300/60 text-[10px] font-black tracking-[0.3em] uppercase mb-3">
                    Love Language Result
                  </div>

                  <p className="text-[56px] sm:text-[68px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                    Quality Time
                  </p>

                  <p className="text-4xl sm:text-5xl leading-none font-black text-white/60 mt-3 mb-6">
                    92%
                  </p>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>

                  <p className="text-white/40 text-xs font-medium">
                    You value meaningful moments and undivided attention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- QUIZ SECTION ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-3xl mx-auto">
            <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                /* ---------- RESULTS ---------- */
                <div ref={resultRef} className="space-y-10">
                  {/* PRIMARY LOVE LANGUAGE */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Sparkles className="w-4 h-4" />
                      Your Love Language Result
                    </div>
                    <div className="mb-4">
                      <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-4">
                        Primary Love Language
                      </p>
                      <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl">
                        <span className="text-3xl">{primaryLang?.icon}</span>
                        <h3 className="text-[32px] sm:text-[42px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                          {primaryLang?.label}
                        </h3>
                      </div>
                    </div>
                    <div className="flex justify-center my-6">
                      <CircularMeter
                        percentage={results.percentages[results.primary]}
                        color={primaryLang?.color || "#d946ef"}
                        size={200}
                      />
                    </div>
                    <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-md mx-auto font-medium mb-4">
                      {results.primary === "qualityTime" && "You value meaningful moments, deep conversations, and undivided attention. Quality time helps you feel loved, connected, and emotionally secure."}
                      {results.primary === "wordsOfAffirmation" && "You thrive on verbal expressions of love and appreciation. Kind words, encouragement, and heartfelt conversations make you feel truly valued."}
                      {results.primary === "actsOfService" && "You feel most loved when others do helpful things for you. Actions speak louder than words, and thoughtful gestures make you feel deeply cared for."}
                      {results.primary === "receivingGifts" && "You feel cherished when someone gives you thoughtful, meaningful gifts. The thought and effort behind each gift speaks volumes to your heart."}
                      {results.primary === "physicalTouch" && "You feel most connected through physical affection. Hugs, hand-holding, and gentle touches are essential for you to feel loved and secure."}
                    </p>
                  </div>

                  {/* SECONDARY LOVE LANGUAGE */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Heart className="w-4 h-4" />
                      Secondary Love Language
                    </div>
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                      <span className="text-2xl">{secondaryLang?.icon}</span>
                      <div className="text-left">
                        <p className="text-white font-bold text-lg">{secondaryLang?.label}</p>
                        <p className="text-white/40 text-sm">{results.percentages[results.secondary]}%</p>
                      </div>
                    </div>
                  </div>

                  {/* LOVE LANGUAGE BREAKDOWN */}
                  <div>
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em]">
                        <Target className="w-4 h-4" />
                        Love Language Breakdown
                      </div>
                    </div>
                    <div className="space-y-4">
                      {LOVE_LANGUAGES.map((lang) => (
                        <AnimatedBar
                          key={lang.id}
                          label={lang.label}
                          value={results.percentages[lang.id]}
                          color={lang.color}
                          icon={lang.icon}
                        />
                      ))}
                    </div>
                  </div>

                  {/* RELATIONSHIP ADVICE */}
                  <GlassCard className="p-6 sm:p-10" glowColor="from-amber-500/8 via-pink-500/5 to-fuchsia-500/5">
                    <div className="text-center mb-6">
                      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em]">
                        <BookHeart className="w-4 h-4" />
                        Relationship Advice For You
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      {primaryLang && (
                        <div className="rounded-2xl bg-gradient-to-b from-amber-500/10 via-pink-500/5 to-transparent border border-amber-500/20 p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl">{primaryLang.icon}</span>
                            <h4 className="text-lg font-black">{ADVICE[primaryLang.id].title}</h4>
                          </div>
                          <ul className="space-y-2">
                            {ADVICE[primaryLang.id].tips.map((tip, i) => (
                              <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">
                                  {i + 1}
                                </span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {secondaryLang && (
                        <div className="rounded-2xl bg-gradient-to-b from-fuchsia-500/10 via-pink-500/5 to-transparent border border-fuchsia-500/20 p-6">
                          <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl">{secondaryLang.icon}</span>
                            <h4 className="text-lg font-black">{ADVICE[secondaryLang.id].title}</h4>
                          </div>
                          <ul className="space-y-2">
                            {ADVICE[secondaryLang.id].tips.map((tip, i) => (
                              <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-500 to-fuchsia-400 flex items-center justify-center text-[10px] text-white font-black shrink-0 mt-0.5">
                                  {i + 1}
                                </span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </GlassCard>

                  {/* ACTION BUTTONS */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button
                      onClick={shareResult}
                      className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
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
                      Take Quiz Again
                    </button>
                  </div>

                  {/* ---------- SHARE CARD ---------- */}
                  <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-amber-500/15 via-pink-500/10 to-fuchsia-500/5">
                    <p className="text-amber-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-4 h-4 fill-amber-300 ml-1" />
                    </p>
                    <p className="text-white/40 text-xs font-medium tracking-[0.2em] uppercase mb-3">
                      Love Language Quiz
                    </p>
                    <p className="text-white/50 text-xs font-medium tracking-widest uppercase mb-4">
                      Primary Love Language
                    </p>
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <span className="text-3xl">{primaryLang?.icon}</span>
                      <h3 className="text-[28px] sm:text-[36px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                        {primaryLang?.label}
                      </h3>
                    </div>
                    <p className="text-[48px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mb-6">
                      {results.percentages[results.primary]}%
                    </p>
                    <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                      myloveverse.com
                    </p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ---------- INTRO ---------- */
                <div className="text-center space-y-8">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                    <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-white fill-white" />
                  </div>
                  <div>
                    <h2 className="text-[24px] sm:text-[32px] font-black mb-4">
                      Discover Your{" "}
                      <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                        Love Language
                      </span>
                    </h2>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
                      Answer 20 simple questions to discover your primary love language.
                      Are you Words of Affirmation, Acts of Service, Receiving Gifts,
                      Quality Time, or Physical Touch?
                    </p>
                  </div>
                  <div className="grid grid-cols-5 gap-2 sm:gap-3 max-w-md mx-auto">
                    {LOVE_LANGUAGES.map((lang) => (
                      <div
                        key={lang.id}
                        className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-3 sm:p-4 text-center hover:bg-white/[0.06] transition-all duration-300"
                      >
                        <span className="text-2xl sm:text-3xl block mb-1">{lang.icon}</span>
                        <span className="text-[8px] sm:text-[9px] text-white/50 font-bold leading-tight block">
                          {lang.label.split(" ").slice(0, 2).join("\n")}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="text-white/40 text-xs font-medium">
                    20 questions · 3-5 minutes
                  </div>
                  <button
                    onClick={() => setShowIntro(false)}
                    className="inline-flex items-center justify-center gap-3 px-10 h-[60px] rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 text-white font-black tracking-[0.08em] uppercase text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"
                  >
                    <Zap className="w-5 h-5" />
                    Start The Quiz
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
                    <div className="w-full h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-500"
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
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => {
                      const langInfo = LOVE_LANGUAGES.find((l) => l.id === opt.language)!;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleAnswer(opt.language)}
                          className="w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-white/[0.15] active:scale-[0.98] group"
                        >
                          <div className="flex items-center gap-4">
                            <span className="text-2xl sm:text-3xl shrink-0">{langInfo.icon}</span>
                            <div>
                              <span className="block text-base sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-200 group-hover:to-fuchsia-300 transition-all duration-300">
                                {opt.text}
                              </span>
                              <span className="block text-xs text-white/30 mt-0.5 font-medium">
                                {langInfo.label}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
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

        {/* ---------- COUPLE MATCHING MODE ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-3xl mx-auto">
            <GlassCard className="p-6 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
              <div className="text-center mb-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Users className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-4">
                  <Heart className="w-4 h-4" />
                  Couple Matching Mode
                </div>
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-4">
                  Match Your{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Languages
                  </span>
                </h2>
                <p className="text-white/50 text-sm max-w-lg mx-auto">
                  See how your love languages work together. Enter your results and discover your couple compatibility.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block mb-3 text-sm font-bold text-white/70 uppercase tracking-wider">
                    Your Love Language
                  </label>
                  <select
                    value={yourLanguage}
                    onChange={(e) => setYourLanguage(e.target.value as LoveLanguageId)}
                    className="w-full h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-5 text-base text-white outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_25px_rgba(217,70,239,0.12)] transition-all duration-300 font-medium appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-gray-900 text-white/50">Select your language</option>
                    {LOVE_LANGUAGES.map((lang) => (
                      <option key={lang.id} value={lang.id} className="bg-gray-900 text-white">
                        {lang.icon} {lang.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-3 text-sm font-bold text-white/70 uppercase tracking-wider">
                    Partner Love Language
                  </label>
                  <select
                    value={partnerLanguage}
                    onChange={(e) => setPartnerLanguage(e.target.value as LoveLanguageId)}
                    className="w-full h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-5 text-base text-white outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_25px_rgba(217,70,239,0.12)] transition-all duration-300 font-medium appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-gray-900 text-white/50">Select partner's language</option>
                    {LOVE_LANGUAGES.map((lang) => (
                      <option key={lang.id} value={lang.id} className="bg-gray-900 text-white">
                        {lang.icon} {lang.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={calculateCoupleCompatibility}
                  disabled={!yourLanguage || !partnerLanguage}
                  className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  Calculate Compatibility
                </button>
              </div>

              {coupleCompatibility !== null && (
                <div ref={coupleRef} className="mt-10 space-y-6">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
                      <Sparkles className="w-4 h-4" />
                      Couple Compatibility
                    </div>
                    <div className="flex items-center justify-center gap-4 sm:gap-8 mb-6">
                      <div className="text-center">
                        <span className="text-3xl sm:text-4xl block mb-2">{LOVE_LANGUAGES.find(l => l.id === yourLanguage)?.icon}</span>
                        <p className="text-white/50 text-xs font-bold uppercase tracking-wider">{LOVE_LANGUAGES.find(l => l.id === yourLanguage)?.label.split(" ")[0]}</p>
                      </div>
                      <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-400 fill-fuchsia-400 animate-pulse" />
                      <div className="text-center">
                        <span className="text-3xl sm:text-4xl block mb-2">{LOVE_LANGUAGES.find(l => l.id === partnerLanguage)?.icon}</span>
                        <p className="text-white/50 text-xs font-bold uppercase tracking-wider">{LOVE_LANGUAGES.find(l => l.id === partnerLanguage)?.label.split(" ")[0]}</p>
                      </div>
                    </div>
                    <p className="text-[56px] sm:text-[72px] leading-none font-black bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent mb-4">
                      {coupleCompatibility}%
                    </p>
                    <p className="text-white/60 text-sm font-medium max-w-md mx-auto">
                      {COMPATIBILITY_INSIGHTS[getCompatibilityKey(yourLanguage as LoveLanguageId, partnerLanguage as LoveLanguageId)]?.description ||
                        "Your love languages create a unique and beautiful dynamic. With understanding and intention, you can build a deeply fulfilling relationship."}
                    </p>
                  </div>

                  {/* STRENGTHS & CHALLENGES */}
                  {(() => {
                    const key = getCompatibilityKey(yourLanguage as LoveLanguageId, partnerLanguage as LoveLanguageId);
                    const insight = COMPATIBILITY_INSIGHTS[key];
                    if (!insight) return null;
                    return (
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                          <h4 className="text-sm font-black mb-3 flex items-center gap-2 text-emerald-300">
                            <Heart className="w-4 h-4 fill-emerald-400" />
                            Strengths
                          </h4>
                          <ul className="space-y-2">
                            {insight.strengths.map((s, i) => (
                              <li key={i} className="flex items-start gap-2 text-white/50 text-sm">
                                <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
                          <h4 className="text-sm font-black mb-3 flex items-center gap-2 text-amber-300">
                            <Target className="w-4 h-4" />
                            Areas To Nurture
                          </h4>
                          <ul className="space-y-2">
                            {insight.challenges.map((c, i) => (
                              <li key={i} className="flex items-start gap-2 text-white/50 text-sm">
                                <span className="text-amber-400 mt-0.5 font-bold">•</span>
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: What Is A Love Language ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                What Is A Love Language?
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  A love language is a concept introduced by Dr. Gary Chapman in his bestselling book "The 5 Love Languages." It describes the different ways people express and experience love. According to Chapman, everyone has a primary love language—a specific way of receiving love that speaks most deeply to them. When your partner expresses love in your primary love language, you feel genuinely valued and understood. When they don't—even if they're expressing love in their own language—you might not feel loved at all.
                </p>
                <p>
                  The five love languages are Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch. Each represents a fundamentally different approach to giving and receiving love. Understanding these languages can transform how you communicate in your relationship, helping you express love in ways that your partner can actually receive. The LoveVerse Love Language Quiz is designed to help you identify your primary and secondary love languages, giving you a powerful tool for building stronger, more fulfilling relationships.
                </p>
                <p>
                  The concept of love languages has resonated with millions of people worldwide because it addresses a common frustration in relationships: "I'm trying so hard, but my partner doesn't feel loved." Often, the issue isn't a lack of love—it's a difference in love languages. By identifying your love language and your partner's, you can learn to speak each other's language, creating a deeper emotional connection and a more satisfying relationship.
                </p>
                <p>
                  Taking a love language test is the first step toward understanding this dynamic. The quiz helps you reflect on what truly makes you feel loved and appreciated. Your answers reveal patterns that might not be obvious in daily life. For example, you might discover that while you thought receiving gifts was important, what you really crave is quality time. This self-awareness is invaluable for building relationships that thrive.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Five Love Languages Explained ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                The Five Love Languages Explained
              </h2>

              {[
                {
                  id: "wordsOfAffirmation" as LoveLanguageId,
                  title: "Words of Affirmation",
                  desc: "Words of Affirmation is the love language of verbal expression. People with this love language thrive on kind words, compliments, encouragement, and verbal expressions of love and appreciation. They feel most loved when their partner says 'I love you,' praises their efforts, or offers words of support during difficult times. Harsh words, criticism, or silence can be particularly damaging to someone with this love language.",
                  icon: "💬",
                },
                {
                  id: "actsOfService" as LoveLanguageId,
                  title: "Acts of Service",
                  desc: "Acts of Service is the love language of helpful actions. For people with this love language, actions truly speak louder than words. They feel most loved when their partner does things for them—cooking a meal, running an errand, fixing something around the house, or taking care of a responsibility. Laziness, broken promises, or a partner who creates more work can feel deeply hurtful. The key is doing these acts willingly and without being asked.",
                  icon: "🤝",
                },
                {
                  id: "receivingGifts" as LoveLanguageId,
                  title: "Receiving Gifts",
                  desc: "Receiving Gifts is the love language of thoughtful presents. People with this love language feel most loved when they receive meaningful gifts that show their partner was thinking of them. The monetary value doesn't matter—it's the thought, effort, and symbolism behind the gift that counts. A carefully chosen gift says 'You matter to me.' Forgotten birthdays, thoughtless presents, or the absence of small surprises can feel deeply unloving to someone with this love language.",
                  icon: "🎁",
                },
                {
                  id: "qualityTime" as LoveLanguageId,
                  title: "Quality Time",
                  desc: "Quality Time is the love language of undivided attention. People with this love language feel most loved when their partner gives them focused, uninterrupted time together. This means being fully present—putting away phones, making eye contact, and truly engaging with each other. Deep conversations, shared activities, and focused moments together are essential. Distracted presence or cancelled plans can feel like rejection to someone who values quality time above all.",
                  icon: "⏰",
                },
                {
                  id: "physicalTouch" as LoveLanguageId,
                  title: "Physical Touch",
                  desc: "Physical Touch is the love language of physical affection. People with this love language feel most connected and loved through physical expressions of affection—hugs, kisses, holding hands, cuddling, and sexual intimacy. Physical touch provides a sense of security, comfort, and emotional connection that words or actions alone cannot replace. The absence of physical affection can feel deeply painful and isolating to someone with this love language, even when other languages are being spoken.",
                  icon: "🤗",
                },
              ].map((lang) => (
                <div key={lang.id} className="mb-8 last:mb-0">
                  <h3 className="text-[18px] sm:text-[22px] leading-tight tracking-[-0.5px] font-black mb-3 flex items-center gap-3">
                    <span className="text-2xl">{lang.icon}</span>
                    {lang.title}
                  </h3>
                  <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                    {lang.desc}
                  </p>
                </div>
              ))}
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Why Love Languages Matter ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Why Love Languages Matter
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Understanding love languages is transformative because it addresses one of the most common and painful problems in relationships: the feeling of being unloved despite your partner's efforts. When partners speak different love languages, they can both be expressing love sincerely—yet neither feels loved. This disconnect can lead to frustration, resentment, and emotional distance. The solution isn't to love more, but to love smarter—by learning to speak each other's love language.
                </p>
                <p>
                  <strong>Communication.</strong> Love languages improve communication by giving couples a shared vocabulary to discuss their emotional needs. Instead of saying "You don't love me," you can say "I need more quality time." Instead of "I do so much for you," you can say "I feel most loved when I receive words of affirmation." This clarity transforms how couples communicate about their needs and prevents misunderstandings that can erode relationships over time.
                </p>
                <p>
                  <strong>Connection.</strong> When you speak your partner's love language, you create a deep emotional connection that goes beyond surface-level interactions. Your partner feels truly seen, understood, and valued. This connection builds trust, intimacy, and a sense of security that strengthens the relationship. Couples who understand and practice each other's love languages report higher levels of relationship satisfaction and emotional closeness.
                </p>
                <p>
                  <strong>Conflict Resolution.</strong> Many relationship conflicts are rooted in unmet love language needs. A partner who feels unloved because they haven't received words of affirmation may become critical or withdrawn. A partner who feels neglected because quality time is lacking may become resentful. Understanding love languages helps couples identify the real source of conflicts and address them constructively. Instead of arguing about surface issues, they can discuss the underlying emotional needs that aren't being met.
                </p>
                <p>
                  <strong>Relationship Satisfaction.</strong> Research and countless testimonials confirm that understanding and applying love languages significantly increases relationship satisfaction. When both partners feel loved in the way they need to be loved, the relationship becomes a source of joy, support, and fulfillment. Taking a love language test is the first step toward this transformation, providing insights that can change how you approach your relationship and your partner.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: How To Discover Your Partner's Love Language ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How To Discover Your Partner's Love Language
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Discovering your partner's love language is one of the most loving things you can do for your relationship. While the most straightforward way is to ask them to take the LoveVerse Love Language Quiz, there are also everyday clues that can reveal their primary love language. By paying attention to what they complain about, what they request, and how they express love to others, you can gain deep insights into what makes them feel truly loved.
                </p>
                <p>
                  <strong>Listen to Their Complaints.</strong> What does your partner most often complain about? If they say "You never listen to me" or "We never spend time together," they may be craving quality time. If they say "You never help out around here" or "I feel like I'm doing everything alone," they may need acts of service. If they say "You never say you love me" or "You don't appreciate me," words of affirmation may be their language. Complaints are often unmet love language needs in disguise.
                </p>
                <p>
                  <strong>Observe What They Request.</strong> What does your partner most often ask for? If they regularly request date nights or time alone together, quality time is likely their language. If they ask for hugs, back rubs, or physical closeness, physical touch may be primary. If they ask for help with tasks or support with responsibilities, acts of service could be their language. The things they request most frequently are strong indicators of their love language.
                </p>
                <p>
                  <strong>Notice How They Show Love.</strong> People often express love in the language they prefer to receive. If your partner is always giving you thoughtful gifts, receiving gifts may be their love language. If they constantly offer words of encouragement and appreciation, words of affirmation may be theirs. If they show love by doing things for you, acts of service might be their primary language. Pay attention to how they naturally express love—it's a direct window into their own needs.
                </p>
                <p>
                  <strong>Ask Directly.</strong> The most reliable way to discover your partner's love language is to have an open conversation about it. Ask them what makes them feel most loved and appreciated. Share your own love language quiz results and invite them to take the quiz themselves. Using a love language test together can be a bonding experience that opens up meaningful conversations about your relationship needs and how you can better support each other.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- SEO: Common Love Language Mistakes ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Common Love Language Mistakes
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>
                  Even with the best intentions, many couples make common mistakes when it comes to love languages. Understanding these pitfalls can help you avoid them and build a stronger, more loving relationship. The key insight is that speaking your partner's love language requires intentional effort—especially when it doesn't come naturally to you.
                </p>
                <p>
                  <strong>Giving Gifts to Someone Who Only Values Quality Time.</strong> This is one of the most common love language mismatches. You might spend time and money finding the perfect gift, but if your partner's love language is quality time, what they really want is your presence and attention. No gift can replace the feeling of being truly seen and heard. The solution is to put away distractions and give them focused, uninterrupted time together.
                </p>
                <p>
                  <strong>Offering Help to Someone Who Needs Verbal Affirmation.</strong> When your partner's love language is Words of Affirmation, doing helpful tasks for them may not register as love. You might think "I cleaned the whole house—surely they know I love them!" while your partner is thinking "They never say they love me anymore." For someone who needs words of affirmation, a simple "I love you" or "You're amazing" can mean more than any action you could take.
                </p>
                <p>
                  <strong>Assuming Your Partner's Love Language Is the Same as Yours.</strong> This is perhaps the most common mistake. We naturally express love in the way we prefer to receive it. If you love receiving gifts, you give gifts. If you love words of affirmation, you give compliments. But your partner may have a completely different love language. The result is both of you expressing love sincerely, yet neither of you feeling loved. The solution is to learn your partner's language—not assume they speak yours.
                </p>
                <p>
                  <strong>Neglecting Your Partner's Language Because It Doesn't Come Naturally.</strong> Speaking a love language that isn't your own requires effort. If you're not naturally physically affectionate but your partner's language is Physical Touch, it may feel awkward or uncomfortable at first. If you're not naturally verbal but your partner needs Words of Affirmation, you may have to consciously practice. But the effort itself is an expression of love. Your willingness to step outside your comfort zone shows your partner that their needs matter to you.
                </p>
                <p>
                  <strong>Using Love Languages as a Scorecard.</strong> Love languages are not a transactional system. They're not about keeping score of how many times you spoke your partner's language. The goal is genuine connection, not meeting a quota. Avoid saying things like "I spoke your love language three times today—what have you done for me?" This approach undermines the spirit of love languages, which is about generosity, understanding, and selfless giving. Speak your partner's language because you love them, not because you expect something in return.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" glowColor="from-amber-500/8 via-pink-500/5 to-fuchsia-500/5">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {[
                  { q: "What is a love language?", a: "A love language is a concept popularized by Dr. Gary Chapman that describes how individuals prefer to give and receive love. The five love languages are Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch. Understanding your love language—and your partner's—can dramatically improve communication, emotional connection, and relationship satisfaction." },
                  { q: "How accurate is a love language quiz?", a: "While no online quiz can replace deep self-reflection, the LoveVerse Love Language Quiz uses 20 carefully crafted questions across all five love languages to provide a meaningful indication of your primary and secondary love languages. For the most accurate results, answer each question based on your genuine feelings and experiences rather than what you think the answer should be." },
                  { q: "Can my love language change?", a: "Yes, love languages can change over time due to life circumstances, personal growth, and relationship experiences. Major life events like having children, career changes, or going through a difficult period can shift what makes you feel most loved. It's a good idea to reassess your love language periodically and communicate any changes with your partner." },
                  { q: "Can couples have different love languages?", a: "Absolutely—in fact, it's very common for couples to have different primary love languages. The key to a successful relationship when love languages differ is understanding and respecting each other's needs. Learning to express love in your partner's primary love language, even if it doesn't come naturally, is a powerful way to strengthen your bond and make them feel truly valued." },
                  { q: "Which love language is most common?", a: "Research and surveys suggest that Words of Affirmation and Quality Time are among the most common primary love languages, though distribution varies across populations and cultures. Physical Touch also ranks highly. The most important thing is not which love language is most common, but understanding which one speaks most deeply to you and your partner." },
                  { q: "How do I know my love language?", a: "The best way to discover your love language is to pay attention to what you most often request from your partner, what makes you feel most loved and appreciated, and what you naturally do to express love to others. Taking a comprehensive love language quiz like the LoveVerse Love Language Quiz can help clarify your primary and secondary love languages based on your responses to thoughtful questions." },
                  { q: "What if my partner has a different love language?", a: "Having different love languages is normal and can actually strengthen your relationship when handled with understanding. The key is to learn to speak each other's love languages intentionally. This means expressing love in ways that resonate with your partner, even if they differ from your natural preferences. Our Couple Matching Mode can help you understand your compatibility and get personalized insights." },
                  { q: "Can understanding love languages improve relationships?", a: "Yes, understanding love languages can dramatically improve relationships. When partners understand each other's love languages, they can express love in ways that are most meaningful to the other person. This reduces misunderstandings, increases emotional connection, and helps both partners feel truly valued and appreciated. Many couples report significant improvements after learning about love languages." },
                  { q: "What is Words of Affirmation love language?", a: "Words of Affirmation is a love language where individuals feel most loved when they receive verbal expressions of affection, appreciation, and encouragement. People with this love language thrive on kind words, compliments, 'I love you' statements, words of appreciation, and verbal support. Harsh words or criticism can be particularly hurtful to someone with this love language." },
                  { q: "What is Acts of Service love language?", a: "Acts of Service is a love language where individuals feel most loved when their partner does helpful things for them. This includes actions like cooking a meal, running errands, fixing things around the house, or taking care of responsibilities without being asked. For people with this love language, actions truly speak louder than words. Laziness or broken promises can be especially hurtful." },
                  { q: "What is Receiving Gifts love language?", a: "Receiving Gifts is a love language where individuals feel most loved when they receive thoughtful, meaningful presents. The key is not the monetary value but the thought, effort, and symbolism behind the gift. People with this love language appreciate surprises, celebrate milestones with gifts, and feel deeply valued when their partner remembers special occasions or brings them something meaningful." },
                  { q: "What is Quality Time love language?", a: "Quality Time is a love language where individuals feel most loved when their partner gives them undivided attention. This means being fully present together—not just in the same room but actively engaging with each other. Deep conversations, shared activities, date nights, and focused time together are essential. Distractions like phones or TV during time together can feel very hurtful to someone with this love language." },
                  { q: "What is Physical Touch love language?", a: "Physical Touch is a love language where individuals feel most loved through physical expressions of affection. This includes hugging, holding hands, kissing, cuddling, and sexual intimacy. People with this love language feel emotionally connected through physical closeness and can feel unloved or distant when physical affection is lacking. Small, consistent touches throughout the day are especially meaningful to them." },
                  { q: "How many questions are in the Love Verse love language quiz?", a: "The LoveVerse Love Language Quiz consists of 20 carefully designed questions that cover all five love languages. Each question presents five options corresponding to each love language, allowing the quiz to accurately determine your primary and secondary love language preferences. The more honestly you answer, the more accurate your results will be." },
                  { q: "How long does the love language test take?", a: "The LoveVerse Love Language Quiz takes approximately 3-5 minutes to complete. Each of the 20 questions is designed to be quick and intuitive so you can answer based on your genuine feelings. The quiz progresses smoothly with one question at a time, and you'll receive your complete results immediately after finishing all 20 questions." },
                  { q: "What is a secondary love language?", a: "A secondary love language is the second most dominant way you prefer to give and receive love. While your primary love language is the most important, your secondary love language also plays a significant role in how you feel loved and appreciated. Understanding both your primary and secondary love languages provides a more complete picture of your emotional needs in relationships." },
                  { q: "Can you have more than one love language?", a: "Yes, most people have a primary love language and one or two secondary love languages that are also important to them. While one love language tends to be the most dominant, the other languages still contribute to how you feel loved. The LoveVerse Love Language Quiz shows your percentage breakdown across all five love languages so you can see the full picture of your preferences." },
                  { q: "How can I discover my partner's love language?", a: "The best way to discover your partner's love language is to observe what they most often request, what makes them light up, and what hurts them the most. You can also ask them to take the LoveVerse Love Language Quiz, then use our Couple Matching Mode to see how your love languages interact. Pay attention to how they naturally express love to others—people often give love in the language they prefer to receive." },
                  { q: "Do love languages apply to all relationships?", a: "Yes, love languages can apply to all types of relationships, including romantic partnerships, friendships, family relationships, and even professional connections. Understanding the love languages of important people in your life can help you communicate appreciation and care in ways that resonate most deeply with them. However, the concept is most commonly and powerfully applied to romantic relationships." },
                  { q: "What are common love language mistakes?", a: "Common love language mistakes include giving gifts to someone who only values quality time, offering help to someone who needs verbal affirmation, assuming your partner's love language is the same as yours, expressing love in your own language rather than your partner's, and neglecting your partner's language because it doesn't come naturally to you. The key is learning to speak your partner's love language, even when it requires intentional effort." },
                  { q: "How do I take the LoveVerse love language quiz?", a: "Taking the LoveVerse Love Language Quiz is simple. Click 'Start The Quiz' above, then answer 20 questions honestly, choosing the option that best reflects how you feel. Each question has five options corresponding to the five love languages. After completing all 20 questions, you'll receive a detailed breakdown of your primary and secondary love languages with personalized advice." },
                ].map((faq, i) => (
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
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-fuchsia-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-7xl mx-auto mb-8 font-medium">
                  Discover more romantic tools to explore your relationships, check compatibility, and celebrate your unique love story.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href="/love-games/love-calculator"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.03] transition-all duration-300"
                  >
                    <Heart className="w-4 h-4 fill-white" />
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
                    href="/quotes/soulmate-quotes"
                    className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <BookHeart className="w-4 h-4" />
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