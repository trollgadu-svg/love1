"use client";

import { useState, useRef, useEffect, useCallback, useMemo, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  ShieldCheck,
  TrendingUp,
  Gem,
  ArrowRight,
  Users,
  BookOpen,
  MessageCircle,
  Globe,
  Wrench,
  Award,
  Lightbulb,
  CheckCircle2,
  Clock,
  Calendar,
  Gift,
  Target,
  Compass,
  Lock,
  ThumbsUp,
  Flame,
  Sliders,
  PenLine,
  Copy,
  Download,
  type LucideIcon,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ============================================================
   CALCULATION LOGIC
   ============================================================ */
const calculateLovePercentage = (yourName: string, partnerName: string) => {
  const combined = yourName.trim().toLowerCase() + partnerName.trim().toLowerCase();
  let total = 0;
  for (let i = 0; i < combined.length; i++) {
    total += combined.charCodeAt(i);
  }
  return (total % 41) + 60;
};

const getCategory = (pct: number) => {
  if (pct >= 95) return "Cosmic Soulmates";
  if (pct >= 90) return "Soulmate Match";
  if (pct >= 85) return "Deep Connection";
  if (pct >= 80) return "Perfect Couple";
  if (pct >= 75) return "Strong Chemistry";
  if (pct >= 70) return "Great Chemistry";
  if (pct >= 65) return "Sweet Connection";
  return "Budding Romance";
};

/* ============================================================
   DETERMINISTIC HASH
   ============================================================ */
function deterministicHash(name1: string, name2: string, dimension: string): number {
  const seed = name1.trim().toLowerCase() + name2.trim().toLowerCase() + dimension;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

/* ============================================================
   RELATIONSHIP REPORT — 5 DIMENSIONS (deterministic)
   ============================================================ */
interface DimensionScore {
  label: string;
  icon: LucideIcon;
  value: number;
  description: string;
  tip: string;
  realisticTip: string;
}

const generateDimensions = (name1: string, name2: string, base: number): DimensionScore[] => {
  const clamp = (v: number) => Math.min(99, Math.max(35, v));
  const hashFor = (dim: string) => deterministicHash(name1, name2, dim);
  return [
    { label: "Romance", icon: Heart, value: clamp(55 + (hashFor("romance") % 35)), description: "The spark of romantic attraction and affectionate energy between you.", tip: "Plan surprise date nights and leave love notes to keep the romance alive.", realisticTip: "Romance grows when you invest intentional time — schedule date nights and put away phones." },
    { label: "Trust", icon: ShieldCheck, value: clamp(50 + (hashFor("trust") % 40)), description: "The foundation of reliability, honesty, and emotional safety in your bond.", tip: "Practice open communication and follow through on promises to build trust.", realisticTip: "Trust is built through consistent small actions — show up when you say you will, every time." },
    { label: "Communication", icon: MessageCircle, value: clamp(45 + (hashFor("communicate") % 42)), description: "How well you express feelings, listen actively, and resolve differences.", tip: "Use 'I feel' statements and practice active listening without interrupting.", realisticTip: "If communication feels strained, slow conversations down. Ask clarifying questions before responding." },
    { label: "Emotional Connection", icon: Sparkles, value: clamp(50 + (hashFor("emotional") % 38)), description: "Depth of empathy, emotional attunement, and vulnerability between you.", tip: "Share your feelings openly and validate your partner's emotions without judgment.", realisticTip: "Emotional depth grows when you risk being vulnerable — start with one honest feeling per day." },
    { label: "Future Potential", icon: TrendingUp, value: clamp(48 + (hashFor("future") % 40)), description: "Your potential to evolve together and support each other's personal growth.", tip: "Set shared goals and celebrate each other's individual achievements.", realisticTip: "Discuss your long-term visions early — aligned future goals are a strong predictor of lasting relationships." },
  ];
};

/* ============================================================
   DYNAMIC ADVICE
   ============================================================ */
interface AdviceData {
  strengths: string[];
  weaknesses: string[];
  dateIdeas: string[];
  communicationAdvice: string;
  giftSuggestion: string;
  movieSuggestion: string;
  loveLanguageSuggestion: string;
  nextTool: { href: string; label: string };
  dynamicCta: { href: string; label: string; icon: LucideIcon };
}

const getAdvice = (pct: number): AdviceData => {
  if (pct >= 90) return { strengths: ["You naturally support each other emotionally, creating a safe space where both partners feel truly seen and valued.", "Your communication flows effortlessly — you understand each other even without words, which is a rare gift.", "You share core values and life goals, giving your relationship a strong foundation for the long term.", "When disagreements arise, you approach them as a team rather than opponents, resolving conflict constructively."], weaknesses: ["Your deep connection may lead to codependency — ensure you maintain individual friendships and hobbies.", "High expectations can create pressure — remember that even soulmates have off days.", "You may avoid conflict to preserve harmony, but addressing small issues early prevents bigger problems later."], dateIdeas: ["Sunset hot air balloon ride with champagne", "Weekend getaway to a luxury mountain cabin", "Private cooking class for two", "Stargazing picnic at an observatory"], communicationAdvice: "Your communication is already strong. Focus on deepening vulnerability by sharing your fears and dreams without reservation.", giftSuggestion: "A personalized constellation map of the night sky from when you first met.", movieSuggestion: "The Notebook — a timeless story of enduring love against all odds.", loveLanguageSuggestion: "Quality Time — prioritize uninterrupted moments together without phones or distractions.", nextTool: { href: "/love-tools/relationship-compatibility-test", label: "Take the Full Compatibility Test" }, dynamicCta: { href: "/proposal-ideas", label: "Explore Proposal Ideas", icon: Gem } };
  if (pct >= 80) return { strengths: ["You genuinely care about each other's happiness and make an effort to show it through daily actions.", "Your romantic chemistry creates a strong foundation — the attraction between you is real and noticeable.", "You respect each other's opinions even when you disagree, which builds lasting trust over time.", "You're willing to work through challenges together rather than walking away when things get hard."], weaknesses: ["Communication gaps may appear under stress — you might withdraw or react defensively when tensions rise.", "You can struggle with vulnerability, especially around fears or insecurities that feel uncomfortable to share.", "You may avoid difficult conversations to keep the peace, but unresolved issues tend to resurface."], dateIdeas: ["Sunset beach walk followed by dinner at a cozy restaurant", "Couples painting class with wine and music", "Hike to a scenic viewpoint with a picnic lunch", "Live music or concert night out"], communicationAdvice: "Practice active listening — repeat back what you heard before responding. This simple habit reduces misunderstandings and makes your partner feel truly heard.", giftSuggestion: "A custom illustration of your favorite memory together.", movieSuggestion: "La La Land — a beautiful story of love, dreams, and supporting each other's growth.", loveLanguageSuggestion: "Words of Affirmation — leave sticky notes with specific compliments around the house.", nextTool: { href: "/love-tools/love-language-quiz", label: "Discover Your Love Language" }, dynamicCta: { href: "/love-tools/relationship-compatibility-test", label: "Take Compatibility Test", icon: Heart } };
  if (pct >= 70) return { strengths: ["You share a genuine affection for each other and enjoy spending time together — that warmth matters.", "You're both willing to invest in the relationship, which is the most important predictor of growth.", "Your shared sense of humor helps you navigate awkward moments and keeps things light between you.", "You respect each other as individuals, which creates space for both partners to be themselves."], weaknesses: ["Your emotional connection needs deeper nurturing — surface-level conversations won't build lasting intimacy.", "Trust may still be developing — insecurity or past experiences can create hesitation in being fully open.", "Your communication patterns could be improved — you may talk past each other without realizing it.", "You may have different expectations about the relationship's direction that need honest discussion."], dateIdeas: ["Bowling or mini-golf with playful competition and a bet on who buys dessert", "Farmers market stroll where each picks ingredients for a meal you cook together", "Board game night with homemade pizza and zero phone distractions", "Sunset bike ride along a scenic trail ending at a lookout point"], communicationAdvice: "Schedule weekly check-ins to discuss feelings and concerns in a calm, structured way.", giftSuggestion: "A journal for two — write letters to each other and exchange them on special dates.", movieSuggestion: "500 Days of Summer — a realistic look at love, expectations, and personal growth.", loveLanguageSuggestion: "Acts of Service — small helpful gestures like making coffee or running an errand show you pay attention.", nextTool: { href: "/love-tools/relationship-readiness-test", label: "Check Your Relationship Readiness" }, dynamicCta: { href: "/love-tools/love-language-quiz", label: "Find Your Love Language", icon: BookOpen } };
  return { strengths: ["Every great love story starts somewhere — and you're at the beginning of something with real potential.", "Your curiosity about each other creates energy and excitement that can grow into something meaningful.", "You have a clean slate to build the kind of relationship you both want.", "There's room to discover each other deeply — the best part of any relationship is the getting-to-know-you phase."], weaknesses: ["Your connection is still developing — give it time and intentional effort to see where it can go.", "You may not know each other's core values yet — those conversations are worth having early.", "Different communication styles need bridging — what feels natural to you may not to them.", "Trust is still being established — consistency over time is what builds real trust."], dateIdeas: ["Coffee shop meetup for deep conversation without distractions", "Mini-golf with a fun competitive twist and a shared dessert afterward", "Museum or gallery visit to explore each other's interests and taste", "Cooking a new recipe together at home — teamwork builds connection"], communicationAdvice: "Ask open-ended questions and show genuine curiosity about their answers.", giftSuggestion: "A playlist of songs that remind you of them — music builds emotional bridges.", movieSuggestion: "Before Sunrise — two strangers connect through conversation and discover something magical.", loveLanguageSuggestion: "Quality Time — give your full attention and be present in every moment together.", nextTool: { href: "/love-tools/soulmate-calculator", label: "Try the Soulmate Calculator" }, dynamicCta: { href: "/love-tools/soulmate-calculator", label: "Try Soulmate Calculator", icon: Star } };
};

/* ============================================================
   CONSTANT DATA
   ============================================================ */
const NAV_LINKS = [
  { id: "calculator", label: "Calculator" },
  { id: "how-it-works", label: "How It Works" },
  { id: "compatibility-factors", label: "Factors" },
  { id: "score-explained", label: "Score Explained" },
  { id: "love-psychology", label: "Love Psychology" },
  { id: "score-meaning", label: "Score Meaning" },
  { id: "examples", label: "Examples" },
  { id: "faq", label: "FAQ" },
  { id: "related-tools", label: "More Tools" },
] as const;

const RELATED_CALCULATORS = [
  { href: "/love-tools/first-kiss-calculator", label: "Kiss Calculator", icon: <Heart className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", icon: <Star className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/relationship-compatibility-test", label: "Compatibility Test", icon: <ShieldCheck className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/crush-compatibility-test", label: "Crush Calculator", icon: <Sparkles className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/love-language-quiz", label: "Love Language Quiz", icon: <BookOpen className="w-4 h-4 text-fuchsia-300" /> },
  { href: "/love-tools/green-flag-test", label: "Green Flag Test", icon: <CheckCircle2 className="w-4 h-4 text-fuchsia-300" /> },
] as const;

const TRENDING_SEARCHES = [
  { n1: "Emma", n2: "Noah" },
  { n1: "Sophia", n2: "Liam" },
  { n1: "Olivia", n2: "Ethan" },
  { n1: "Ava", n2: "Lucas" },
];

const TRY_THESE_TEMPLATES = [
  { label: "Your Name ❤️ Crush", placeholder1: "Your name", placeholder2: "Crush name" },
  { label: "Your Name ❤️ Celebrity", placeholder1: "Your name", placeholder2: "Celebrity name" },
  { label: "Your Name ❤️ Best Friend", placeholder1: "Your name", placeholder2: "Friend's name" },
  { label: "Your Name ❤️ Partner", placeholder1: "Your name", placeholder2: "Partner's name" },
];

const FAQ_DATA = [
  { q: "How accurate is a love calculator?", a: "Love calculators are entertainment tools that use name-based algorithms to generate scores. They are not scientific assessments of relationship potential but rather a lighthearted way to celebrate your connection and spark conversation with your partner." },
  { q: "How does a love calculator work?", a: "A love calculator analyzes the letters in both names using a deterministic algorithm that assigns numerical values to each character. These values are combined and used to generate a compatibility percentage. The result is for entertainment — real relationships thrive on communication, trust, and mutual respect." },
  { q: "Can I calculate love by name?", a: "Yes. Our love calculator uses name-based analysis to generate a fun compatibility score. Simply enter both names, and the algorithm instantly produces a percentage." },
  { q: "Is the love calculator random?", a: "No. The score is generated by a deterministic algorithm that processes the characters in both names. The same names always produce the same result." },
  { q: "What does a 100% love score mean?", a: "A 100% score indicates perfect name-level alignment according to our algorithm's character analysis. The letters in both names harmonize — a fun result worth celebrating." },
  { q: "Is the love calculator free?", a: "Yes. The LoveVerse Love Calculator is completely free with no usage limits. Run unlimited calculations and share every result at no cost." },
  { q: "Does the love calculator store my data?", a: "No. Every calculation runs locally in your browser using client-side JavaScript. We never store, transmit, or log any names or percentage results." },
  { q: "Can friends use the love calculator?", a: "Absolutely! Friends can use it for fun by entering their names to see their friendship compatibility score." },
  { q: "Does the love calculator work for married couples?", a: "Yes. Married couples can use the love calculator to see their name compatibility score." },
  { q: "Can I use different spellings?", a: "Yes. You can try different name variations or nicknames to see how the score changes." },
  { q: "Can I use it on mobile?", a: "Yes. The LoveVerse Love Calculator is fully responsive across smartphones, tablets, and desktops." },
  { q: "What makes LoveVerse different?", a: "LoveVerse combines premium glassmorphism design, animated circular love meters, breakdowns across five relationship dimensions, personalized advice, and privacy-first local processing — all free." },
  { q: "Does it work for same-sex couples?", a: "Absolutely. Our love calculator works for all couples of any gender identity. Love is love." },
  { q: "Why do same names always give the same score?", a: "Because the algorithm is deterministic — it always produces the same output for the same input." },
  { q: "Can a love calculator predict relationships?", a: "No. Love calculators are fun tools for entertainment. Real relationship success depends on communication, trust, shared values, emotional intelligence, and mutual effort." },
] as const;

const SCORE_MEANING_TABLE = [
  { range: "95-100%", meaning: "Cosmic Soulmates", description: "Rare, extraordinary connection. Deep soul-level alignment and effortless chemistry." },
  { range: "85-94%", meaning: "Deep Connection", description: "Strong emotional and romantic bond. Excellent foundation for lasting love." },
  { range: "75-84%", meaning: "Strong Chemistry", description: "Genuine attraction and compatibility. Room to grow deeper together." },
  { range: "65-74%", meaning: "Sweet Connection", description: "Warm affection with exciting potential. Nurture the bond." },
  { range: "60-64%", meaning: "Budding Romance", description: "Fresh energy and curiosity. Every great love story starts somewhere." },
] as const;

const EXAMPLE_CALCULATIONS = [
  { name1: "Emma", name2: "Noah", score: 95, explanation: "A near-perfect name harmony. Emma and Noah share complementary vowel-consonant patterns that create strong resonance in the algorithm." },
  { name1: "Sophia", name2: "Liam", score: 87, explanation: "Strong compatibility with excellent energy alignment. Sophia and Liam's names produce a high score indicating deep romantic potential." },
  { name1: "Ava", name2: "Ethan", score: 78, explanation: "A solid connection with genuine warmth. Ava and Ethan's names generate a score that reflects real affection." },
  { name1: "Olivia", name2: "Lucas", score: 69, explanation: "A sweet connection with room to grow. Olivia and Lucas share a warm energy that signals potential." },
] as const;

const PEOPLE_ALSO_ASK = [
  { q: "Does a love calculator really work?", a: "Love calculators work as entertainment tools — they use algorithms to generate scores based on name characters." },
  { q: "Is love by name accurate?", a: "Name-based love calculations are consistent but not scientifically accurate for predicting relationship success." },
  { q: "Can names predict compatibility?", a: "Names alone cannot predict relationship compatibility. Genuine compatibility is built through emotional connection and shared goals." },
  { q: "Can a love calculator predict marriage?", a: "No. Love calculators cannot predict marriage or long-term relationship success." },
  { q: "What is the most accurate love calculator?", a: "No love calculator is scientifically accurate. The LoveVerse Love Calculator provides consistent, deterministic results for entertainment." },
] as const;

/* ============================================================
   COMPONENTS
   ============================================================ */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`} aria-hidden="true">{icon}</div>
);

const FLOATING_DECORATIONS = [
  { icon: <Star className="w-4 h-4 text-white/10 fill-white/10" />, className: "top-[5%] left-[3%] animate-float-slow" },
  { icon: <Sparkles className="w-5 h-5 text-white/10" />, className: "top-[10%] right-[6%] animate-float-slow-delay" },
  { icon: <Heart className="w-4 h-4 text-white/10 fill-white/10" />, className: "top-[25%] left-[12%] animate-float-slow" },
  { icon: <Gem className="w-4 h-4 text-white/10" />, className: "top-[35%] right-[3%] animate-float-slow-delay" },
  { icon: <Star className="w-5 h-5 text-white/10 fill-white/10" />, className: "top-[50%] left-[2%] animate-float-slow" },
  { icon: <Sparkles className="w-4 h-4 text-white/10" />, className: "top-[55%] right-[10%] animate-float-slow-delay" },
  { icon: <Heart className="w-5 h-5 text-white/10 fill-white/10" />, className: "top-[70%] left-[8%] animate-float-slow" },
  { icon: <Gem className="w-4 h-4 text-white/10" />, className: "top-[80%] right-[4%] animate-float-slow-delay" },
];

interface LoveMeterProps { percentage: number; size?: number; strokeWidth?: number; }
function LoveMeter({ percentage, size = 200, strokeWidth = 12 }: LoveMeterProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);
  const [showScore, setShowScore] = useState(false);
  useEffect(() => {
    setAnimatedOffset(circumference);
    setShowScore(false);
    const t1 = setTimeout(() => setAnimatedOffset(offset), 300);
    const t2 = setTimeout(() => setShowScore(true), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [offset, circumference]);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="img" aria-label={`Love meter showing ${percentage} percent compatibility`}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_30px_rgba(255,105,180,0.3)]" aria-hidden="true">
        <defs><linearGradient id="loveMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#d946ef" /><stop offset="50%" stopColor="#ec4899" /><stop offset="100%" stopColor="#fbbf24" /></linearGradient></defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="url(#loveMeterGrad)" strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-fuchsia-300 fill-fuchsia-300 mb-1 animate-pulse" aria-hidden="true" />
        <span className={`text-[36px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.3)] transition-all duration-700 ${showScore ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}>{percentage}%</span>
      </div>
    </div>
  );
}

function GlassCard({ children, className = "", glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent", id }: { children: ReactNode; className?: string; glowColor?: string; id?: string }) {
  return (
    <div id={id} className={`relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" /></div>
      <div className="relative z-[1]">{children}</div>
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} aria-hidden="true" />
    </div>
  );
}

function ProgressBar({ value, color = "from-fuchsia-400 to-pink-400" }: { value: number; color?: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const timer = setTimeout(() => setWidth(value), 400); return () => clearTimeout(timer); }, [value]);
  return (
    <div className="w-full h-2 sm:h-3 rounded-full bg-white/[0.06] overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`${value} percent`}>
      <div className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-[1200ms] ease-out`} style={{ width: `${width}%` }} />
    </div>
  );
}

/* ============================================================
   MAIN PAGE
   ============================================================ */
export default function LoveCalculatorPage() {
  const [yourName, setYourName] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [result, setResult] = useState<{ percentage: number; yourName: string; partnerName: string; category: string; dimensions: DimensionScore[]; advice: AdviceData } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openPaa, setOpenPaa] = useState<number | null>(null);
  const [activeNav, setActiveNav] = useState("calculator");
  const [showConfetti, setShowConfetti] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [copied, setCopied] = useState(false);
  const [trendingIndex, setTrendingIndex] = useState(0);

  const resultRef = useRef<HTMLDivElement>(null);
  const calculatorRef = useRef<HTMLDivElement>(null);

  // Rotate trending searches
  useEffect(() => {
    const interval = setInterval(() => {
      setTrendingIndex((prev) => (prev + 1) % TRENDING_SEARCHES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Sticky CTA scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (resultRef.current) {
        setShowStickyCta(resultRef.current.getBoundingClientRect().bottom < 0);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [result]);

  const calculateLove = useCallback(() => {
    if (!yourName.trim() || !partnerName.trim()) return;
    setIsCalculating(true);
    const percentage = calculateLovePercentage(yourName, partnerName);
    const advice = getAdvice(percentage);
    const dimensions = generateDimensions(yourName.trim(), partnerName.trim(), percentage);
    setTimeout(() => {
      setResult({ percentage, yourName: yourName.trim(), partnerName: partnerName.trim(), category: getCategory(percentage), dimensions, advice });
      setIsCalculating(false);
      if (percentage >= 85) { setShowConfetti(true); setTimeout(() => setShowConfetti(false), 3000); }
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }, 800);
  }, [yourName, partnerName]);

  const resetCalculator = useCallback(() => {
    setYourName(""); setPartnerName(""); setResult(null); setShowConfetti(false); setIsCalculating(false);
    calculatorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const shareResult = useCallback(async () => {
    if (!result) return;
    const text = `❤️ LOVEVERSE LOVE CALCULATOR ❤️\n\n${result.yourName} ❤️ ${result.partnerName}\n${result.percentage}%\n${result.category}\n\nCalculate yours: www.myloveverse.com/love-games/love-calculator`;
    try { await navigator.share({ title: "LoveVerse Love Calculator Result", text, url: "https://www.myloveverse.com/love-games/love-calculator" }); }
    catch { await navigator.clipboard.writeText(text); }
  }, [result]);

  const copyResult = useCallback(async () => {
    if (!result) return;
    const text = `❤️ LOVEVERSE LOVE CALCULATOR ❤️\n\n${result.yourName} ❤️ ${result.partnerName}\n${result.percentage}%\n${result.category}\n\nCalculate yours: www.myloveverse.com/love-games/love-calculator`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [result]);

  const downloadResult = useCallback(() => {
    if (!result) return;
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 750;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#1e1b4b");
    grad.addColorStop(0.5, "#111827");
    grad.addColorStop(1, "#020617");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#d946ef";
    ctx.font = "bold 28px Arial";
    ctx.textAlign = "center";
    ctx.fillText("❤️ LOVEVERSE ❤️", canvas.width / 2, 80);
    ctx.fillStyle = "#fbcfe8";
    ctx.font = "bold 48px Arial";
    ctx.fillText(`${result.yourName} ❤️ ${result.partnerName}`, canvas.width / 2, 200);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 100px Arial";
    ctx.fillText(`${result.percentage}%`, canvas.width / 2, 380);
    ctx.fillStyle = "#d8b4fe";
    ctx.font = "28px Arial";
    ctx.fillText(result.category, canvas.width / 2, 460);
    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.font = "18px Arial";
    ctx.fillText("www.myloveverse.com", canvas.width / 2, 560);
    const link = document.createElement("a");
    link.download = `loveverse-${result.yourName}-${result.partnerName}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, [result]);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveNav(entry.target.id); }); },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_LINKS.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  /* Schema */
  const schemas = useMemo(() => {
    const baseUrl = "https://www.myloveverse.com";
    const pageUrl = `${baseUrl}/love-games/love-calculator`;
    return {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "@id": `${baseUrl}/#organization`, name: "LoveVerse", url: baseUrl, logo: `${baseUrl}/logo.png`, sameAs: ["https://instagram.com/myloveverseofficial", "https://pinterest.com/myloveverseofficial", "https://facebook.com/myloveverse"] },
        { "@type": "WebSite", "@id": `${baseUrl}/#website`, name: "LoveVerse", url: baseUrl, potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${baseUrl}/search?q={search_term_string}` }, "query-input": "required name=search_term_string" } },
        { "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: "Love Calculator by Name | Free Love Percentage Calculator | LoveVerse", isPartOf: { "@id": `${baseUrl}/#website` }, breadcrumb: { "@id": `${pageUrl}/#breadcrumb` } },
        { "@type": "BreadcrumbList", "@id": `${pageUrl}/#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: baseUrl }, { "@type": "ListItem", position: 2, name: "Love Games", item: `${baseUrl}/love-games` }, { "@type": "ListItem", position: 3, name: "Love Calculator", item: pageUrl }] },
        { "@type": "WebApplication", name: "Love Calculator | Love Percentage & Compatibility Test", applicationCategory: "EntertainmentApplication", operatingSystem: "Web", url: pageUrl, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, author: { "@type": "Organization", name: "LoveVerse", url: baseUrl } },
        { "@type": "HowTo", name: "How to Use the Love Calculator", totalTime: "PT1M", step: [{ "@type": "HowToStep", position: 1, name: "Enter Your Name", text: "Type your name in the first input field." }, { "@type": "HowToStep", position: 2, name: "Enter Partner's Name", text: "Type your partner's name in the second input field." }, { "@type": "HowToStep", position: 3, name: "Calculate Love Score", text: "Click the Calculate Love button to see your compatibility percentage." }] },
        { "@type": "FAQPage", mainEntity: FAQ_DATA.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) },
      ],
    };
  }, []);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_35%,#020617_100%)]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {FLOATING_DECORATIONS.map((item, i) => (<FloatingElement key={i} icon={item.icon} className={item.className} />))}
        </div>
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />

        {/* NAV */}
        <nav className="sticky top-0 z-50 w-full bg-[#020617]/80 backdrop-blur-xl border-b border-white/[0.06]" aria-label="Page navigation">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="flex items-center gap-1 sm:gap-0 overflow-x-auto scrollbar-none py-2 sm:py-0 sm:h-12">
              {NAV_LINKS.map((link) => (
                <a key={link.id} href={`#${link.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" }); }}
                  className={`whitespace-nowrap px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] sm:text-[13px] font-bold tracking-wide transition-all duration-300 ${activeNav === link.id ? "bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20 text-fuchsia-200 border border-fuchsia-500/30" : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"}`}>{link.label}</a>
              ))}
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-6 sm:pt-12 lg:pt-16 pb-4" aria-labelledby="love-calculator-title">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-xs font-bold text-emerald-300"><CheckCircle2 className="w-3 h-3" aria-hidden="true" /><span>Free</span></div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-xs font-bold text-fuchsia-300"><Lock className="w-3 h-3" aria-hidden="true" /><span>Privacy First</span></div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] sm:text-xs font-bold text-amber-300"><Gem className="w-3 h-3" aria-hidden="true" /><span>No Signup</span></div>
            </div>
            <div className="mb-4 sm:mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.16em] uppercase">
                <Heart className="w-3 h-3 fill-fuchsia-300/50" aria-hidden="true" /><span>Free Love Calculator Online</span>
              </div>
            </div>
            <h1 id="love-calculator-title" className="text-[32px] sm:text-[64px] lg:text-[80px] xl:text-[96px] font-black tracking-[-0.06em] leading-[0.9] mb-2 sm:mb-4">
              Love<span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-1 sm:mt-2">Calculator</span>
            </h1>
            <p className="text-white/50 text-[13px] sm:text-[17px] leading-relaxed max-w-3xl mx-auto font-medium px-2">
              Check your love percentage by entering two names. Discover your compatibility score, love meter reading, and personalized relationship report — all free, no signup, 100% private.
            </p>
          </div>
        </section>

        {/* CALCULATOR */}
        <section id="calculator" ref={calculatorRef} className="relative px-4 sm:px-6 lg:px-10 pb-8 sm:pb-16 scroll-mt-20" aria-label="Love Calculator tool">
          <div className="max-w-5xl mx-auto">
            <GlassCard className="p-5 sm:p-8 lg:p-10" glowColor="from-fuchsia-500/15 via-pink-500/8 to-transparent">
              <div className="relative">
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-5 mb-4 sm:mb-6">
                  <div>
                    <label htmlFor="yourName" className="block mb-1.5 sm:mb-2 text-[11px] sm:text-sm font-bold text-white/50 uppercase tracking-[0.1em]">Your Name <span className="text-fuchsia-400">*</span></label>
                    <input id="yourName" type="text" placeholder="Enter your name" value={yourName} onChange={(e) => setYourName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && calculateLove()}
                      className="w-full h-12 sm:h-[68px] rounded-xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-sm sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium" autoComplete="off" aria-required="true" />
                  </div>
                  <div>
                    <label htmlFor="partnerName" className="block mb-1.5 sm:mb-2 text-[11px] sm:text-sm font-bold text-white/50 uppercase tracking-[0.1em]">Partner's Name <span className="text-fuchsia-400">*</span></label>
                    <input id="partnerName" type="text" placeholder="Enter partner's name" value={partnerName} onChange={(e) => setPartnerName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && calculateLove()}
                      className="w-full h-12 sm:h-[68px] rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 sm:px-6 text-sm sm:text-lg text-white placeholder:text-white/25 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium" autoComplete="off" aria-required="true" />
                  </div>
                </div>
                <button onClick={calculateLove} disabled={!yourName.trim() || !partnerName.trim() || isCalculating}
                  className="group relative w-full h-12 sm:h-[72px] rounded-full overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[13px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                  aria-label={isCalculating ? "Calculating your love compatibility" : "Calculate love compatibility percentage"}>
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                    {isCalculating ? (
                      <><div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" /><span>Calculating...</span></>
                    ) : (
                      <><Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-white" aria-hidden="true" /><span>Reveal Your Love Score</span></>
                    )}
                  </div>
                </button>
              </div>
            </GlassCard>

            {/* TRENDING SEARCHES */}
            <div className="mt-4 sm:mt-5">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <span className="text-[10px] sm:text-xs text-white/30 font-bold uppercase tracking-wider">Trending:</span>
                <div className="relative h-6 sm:h-7 overflow-hidden">
                  {TRENDING_SEARCHES.map((t, i) => {
                    const pct = calculateLovePercentage(t.n1, t.n2);
                    return (
                      <button key={i} onClick={() => { setYourName(t.n1); setPartnerName(t.n2); }}
                        className={`absolute left-0 right-0 flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/50 hover:text-fuchsia-300 hover:border-fuchsia-500/30 text-[10px] sm:text-xs font-bold transition-all duration-500 ${i === trendingIndex ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"}`}
                        style={{ transitionDelay: i === trendingIndex ? "0ms" : "300ms" }}>
                        <span>{t.n1} ❤️ {t.n2}</span>
                        <span className="text-fuchsia-300">{pct}%</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* TRY THESE */}
            <div className="mt-3 sm:mt-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <span className="text-[10px] sm:text-xs text-white/30 font-bold uppercase tracking-wider">Try:</span>
                {TRY_THESE_TEMPLATES.map((t, i) => (
                  <button key={i} onClick={() => { setYourName("You"); setPartnerName(t.placeholder2); }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-white/40 hover:text-fuchsia-300 hover:border-fuchsia-500/30 text-[10px] sm:text-xs font-bold transition-all duration-300">
                    <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Related */}
            <div className="mt-3 sm:mt-4">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                <span className="text-[10px] sm:text-xs text-white/30 font-bold uppercase tracking-wider">Related:</span>
                {RELATED_CALCULATORS.map((calc) => (
                  <a key={calc.href} href={calc.href} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/50 hover:text-fuchsia-300 hover:border-fuchsia-500/30 text-[10px] sm:text-xs font-bold transition-all duration-300">{calc.icon}{calc.label}</a>
                ))}
              </div>
            </div>

            {/* RESULT */}
            {result && (
              <div ref={resultRef} className="mt-6 sm:mt-8 space-y-6 sm:space-y-8" role="region" aria-live="polite" aria-label="Love calculator results">
                {showConfetti && (
                  <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div key={i} className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full" style={{
                        left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
                        backgroundColor: ["#d946ef", "#ec4899", "#fbbf24", "#34d399", "#60a5fa"][Math.floor(Math.random() * 5)],
                        animation: `confetti-fall ${1.5 + Math.random() * 2}s ease-out ${Math.random() * 0.5}s forwards`,
                        transform: `rotate(${Math.random() * 360}deg)`,
                      }} />
                    ))}
                  </div>
                )}

                {/* LOVE METER */}
                <GlassCard className="p-6 sm:p-10 lg:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/8 to-transparent">
                  <div className="relative">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] mb-6 sm:mb-8">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" /><span>Your Love Score</span>
                    </div>
                    <div className="flex justify-center mb-5 sm:mb-6"><LoveMeter percentage={result.percentage} /></div>
                    <div className="mb-5 sm:mb-6">
                      <span className="inline-block px-5 py-2 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-pink-500/20 to-amber-500/20 border border-fuchsia-500/30 text-fuchsia-200 text-xs sm:text-base font-bold tracking-wider">{result.category}</span>
                    </div>
                    <h2 className="text-[22px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3 sm:mb-4 break-words">
                      {result.yourName} <Heart className="inline-block w-4 h-4 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" /> {result.partnerName}
                    </h2>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                      <button onClick={shareResult}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black text-[11px] sm:text-[13px] tracking-[0.06em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]">
                        <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" /><span>Share</span>
                      </button>
                      <button onClick={copyResult}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black text-[11px] sm:text-[13px] tracking-[0.06em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto">
                        <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" /><span>{copied ? "Copied!" : "Copy"}</span>
                      </button>
                      <button onClick={downloadResult}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black text-[11px] sm:text-[13px] tracking-[0.06em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto">
                        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" /><span>Save Image</span>
                      </button>
                      <button onClick={resetCalculator}
                        className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black text-[11px] sm:text-[13px] tracking-[0.06em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto">
                        <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" /><span>Try Again</span>
                      </button>
                    </div>
                  </div>
                </GlassCard>

                {/* RELATIONSHIP REPORT */}
                <GlassCard className="p-6 sm:p-10 lg:p-12" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                  <div className="relative text-center">
                    <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5 sm:mb-7">
                      <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] bg-gradient-to-r from-transparent to-fuchsia-500/30" />
                      <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 fill-fuchsia-400/30" aria-hidden="true" />
                      <div className="h-px flex-1 max-w-[60px] sm:max-w-[80px] bg-gradient-to-l from-transparent to-fuchsia-500/30" />
                    </div>
                    <h3 className="text-[20px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-transparent bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text mb-2 sm:mb-3 break-words">
                      {result.yourName} <Heart className="inline-block w-4 h-4 sm:w-8 sm:h-8 text-fuchsia-400 fill-fuchsia-400/50" aria-hidden="true" /> {result.partnerName}
                    </h3>
                    <p className="text-white/40 text-[11px] sm:text-sm font-medium tracking-[0.12em] uppercase mb-3 sm:mb-4">{result.category}</p>
                    <p className="text-[40px] sm:text-[72px] lg:text-[80px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-5 sm:mb-7">{result.percentage}%</p>
                    <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto mb-6 sm:mb-8 font-medium">Your relationship report across 5 key dimensions</p>
                    <div className="space-y-4 sm:space-y-5 max-w-2xl mx-auto">
                      {result.dimensions.map((dim) => {
                        const Icon = dim.icon;
                        return (
                          <div key={dim.label} className="text-left">
                            <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                              <div className="flex items-center gap-2"><Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-fuchsia-300" aria-hidden="true" /><span className="text-[11px] sm:text-sm font-bold text-white/70">{dim.label}</span></div>
                              <span className="text-[11px] sm:text-sm font-black text-transparent bg-gradient-to-r from-fuchsia-300 to-pink-300 bg-clip-text">{dim.value}%</span>
                            </div>
                            <ProgressBar value={dim.value} />
                            <p className="text-[10px] sm:text-xs text-white/40 mt-1 sm:mt-1.5 leading-relaxed">{dim.description}</p>
                            <p className="text-[10px] sm:text-xs text-fuchsia-300/60 mt-0.5 italic"><Lightbulb className="w-2.5 h-2.5 sm:w-3 sm:h-3 inline-block mr-0.5" aria-hidden="true" />{dim.realisticTip}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </GlassCard>

                {/* PERSONALIZED ADVICE */}
                <GlassCard className="p-6 sm:p-10 lg:p-12" glowColor="from-fuchsia-500/10 via-pink-500/5 to-transparent">
                  <div className="max-w-3xl mx-auto">
                    <h3 className="text-[20px] sm:text-[32px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black text-center mb-6 sm:mb-8">
                      Personalized <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Relationship Advice</span>
                    </h3>
                    <div className="mb-6 sm:mb-8">
                      <h4 className="text-sm sm:text-lg font-black text-emerald-300 mb-3 sm:mb-4 flex items-center gap-2"><ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />Your Strengths</h4>
                      <ul className="space-y-2">{result.advice.strengths.map((s, i) => (<li key={i} className="flex items-start gap-2 text-[12px] sm:text-sm text-white/60"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />{s}</li>))}</ul>
                    </div>
                    <div className="mb-6 sm:mb-8">
                      <h4 className="text-sm sm:text-lg font-black text-amber-300 mb-3 sm:mb-4 flex items-center gap-2"><Target className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />Areas to Grow</h4>
                      <ul className="space-y-2">{result.advice.weaknesses.map((w, i) => (<li key={i} className="flex items-start gap-2 text-[12px] sm:text-sm text-white/60"><ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />{w}</li>))}</ul>
                    </div>
                    <div className="mb-6 sm:mb-8">
                      <h4 className="text-sm sm:text-lg font-black text-fuchsia-300 mb-3 sm:mb-4 flex items-center gap-2"><Calendar className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />Perfect Date Ideas</h4>
                      <ul className="space-y-2">{result.advice.dateIdeas.map((d, i) => (<li key={i} className="flex items-start gap-2 text-[12px] sm:text-sm text-white/60"><Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />{d}</li>))}</ul>
                    </div>
                    <div className="mb-6 sm:mb-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/8 via-pink-500/8 to-amber-500/8 border border-white/[0.06]">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div><p className="text-white/70 text-[12px] sm:text-[15px] font-bold mb-1">Communication Advice</p><p className="text-white/50 text-[11px] sm:text-[14px] leading-relaxed">{result.advice.communicationAdvice}</p></div>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 sm:p-5"><Gift className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 mb-2" aria-hidden="true" /><p className="text-[10px] sm:text-xs font-bold text-white/50 uppercase tracking-wider mb-1">Gift Suggestion</p><p className="text-[12px] sm:text-sm text-white/70">{result.advice.giftSuggestion}</p></div>
                      <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 sm:p-5"><Heart className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 fill-fuchsia-400/30 mb-2" aria-hidden="true" /><p className="text-[10px] sm:text-xs font-bold text-white/50 uppercase tracking-wider mb-1">Love Language</p><p className="text-[12px] sm:text-sm text-white/70">{result.advice.loveLanguageSuggestion}</p></div>
                    </div>
                    <div className="mt-6 sm:mt-8">
                      <a href={result.advice.dynamicCta.href}
                        className="group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 text-center hover:bg-white/[0.04] transition-all duration-500 block">
                        <div className="flex items-center justify-center gap-2 sm:gap-3">
                          <result.advice.dynamicCta.icon className="w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400" aria-hidden="true" />
                          <div><p className="text-[13px] sm:text-lg font-black text-white/80 group-hover:text-white transition-colors">{result.advice.dynamicCta.label}</p><p className="text-[9px] sm:text-xs text-white/40 mt-0.5">Personalized for your {result.category} score</p></div>
                          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 ml-auto shrink-0" aria-hidden="true" />
                        </div>
                      </a>
                    </div>
                  </div>
                </GlassCard>

                {/* SHARE CARD + DOWNLOAD */}
                <GlassCard className="p-6 sm:p-10 lg:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/10 to-amber-500/5">
                  <div className="relative" id="share-card">
                    <p className="text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.2em] uppercase mb-4 sm:mb-6">
                      <Heart className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-fuchsia-300 mr-1" aria-hidden="true" />LOVEVERSE<Heart className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-fuchsia-300 ml-1" aria-hidden="true" />
                    </p>
                    <h3 className="text-[20px] sm:text-[36px] lg:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3 sm:mb-4 break-words">
                      {result.yourName} <Heart className="inline-block w-4 h-4 sm:w-6 sm:h-6 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" /> {result.partnerName}
                    </h3>
                    <p className="text-[40px] sm:text-[64px] lg:text-[80px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-3 sm:mb-4">{result.percentage}%</p>
                    <p className="text-white/60 text-xs sm:text-lg font-bold tracking-wider mb-5 sm:mb-8">{result.category}</p>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] uppercase">www.myloveverse.com</p>
                  </div>
                  <div className="mt-4 sm:mt-6 flex justify-center gap-3">
                    <button onClick={downloadResult} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.1] text-white/60 hover:text-fuchsia-300 text-xs font-bold transition-all duration-300">
                      <Download className="w-3.5 h-3.5" aria-hidden="true" /><span>Save as Image</span>
                    </button>
                    <button onClick={shareResult} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] border border-white/[0.1] text-white/60 hover:text-fuchsia-300 text-xs font-bold transition-all duration-300">
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" /><span>Share</span>
                    </button>
                  </div>
                </GlassCard>
              </div>
            )}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="how-it-works-heading">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-14">
              <h2 id="how-it-works-heading" className="text-[28px] sm:text-[44px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                How It <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Works</span>
              </h2>
              <p className="text-white/50 text-[13px] sm:text-[17px] max-w-2xl mx-auto font-medium">Three simple steps to check your couple match.</p>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
              {[{ step: "01", icon: <PenLine className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-3 sm:mb-4" />, title: "Enter Names", desc: "Type your name and your partner's name." }, { step: "02", icon: <Heart className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 fill-fuchsia-400/50 mx-auto mb-3 sm:mb-4" />, title: "Calculate Love", desc: "Get your score plus a 5-dimension report." }, { step: "03", icon: <Share2 className="w-8 h-8 sm:w-12 sm:h-12 text-fuchsia-400 mx-auto mb-3 sm:mb-4" />, title: "Share & Explore", desc: "Share your score and explore relationship tools." }].map((item) => (
                <div key={item.step} className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-5 sm:p-8 text-center hover:bg-white/[0.04] transition-all duration-500">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/10 to-transparent" /></div>
                  <div className="relative z-[1]">
                    {item.icon}
                    <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black tracking-wider mb-2 sm:mb-3">Step {item.step}</span>
                    <h3 className="text-base sm:text-xl font-black mb-1 sm:mb-2">{item.title}</h3>
                    <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SCORE EXPLAINED */}
        <section id="score-explained" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="score-explained-heading">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="score-explained-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                  How Is the Love Calculator <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Score Generated?</span>
                </h2>
                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] space-y-3 sm:space-y-4">
                  <p>The Love Calculator uses a <strong className="text-white/60">deterministic algorithm</strong> that analyzes the individual characters in both names. Each letter is assigned a numerical value based on its position in the alphabet, and these values are combined using a formula that produces a consistent percentage between 60% and 100%.</p>
                  <p>Because the algorithm is deterministic, entering the same names always produces the same result. This means the score isn't random — it's a mathematically derived number based on how the letters in both names interact within the formula.</p>
                  <div className="my-4 sm:my-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/8 via-pink-500/8 to-amber-500/8 border border-white/[0.06]">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <Lightbulb className="w-5 h-5 sm:w-7 sm:h-7 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <div><p className="text-white/70 text-[12px] sm:text-[15px] font-bold mb-1">Important Note</p><p className="text-white/40 text-[11px] sm:text-[14px] leading-relaxed">Results are for <strong className="text-white/50">entertainment purposes only</strong>. A real, lasting relationship depends on <strong className="text-white/50">communication</strong> and <strong className="text-white/50">trust</strong> — qualities no algorithm can measure.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* LOVE PSYCHOLOGY */}
        <section id="love-psychology" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="psychology-heading">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="psychology-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">
                  Understanding Love, <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Compatibility & Relationship Chemistry</span>
                </h2>
                <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] space-y-3 sm:space-y-4">
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">What Is a Love Calculator?</h3>
                  <p>A <strong className="text-white/60">love calculator</strong> is a fun online tool that estimates romantic compatibility between two people based on their names. While not scientifically validated, these <strong className="text-white/60">love tests</strong> have become a viral way for couples to bond. The <strong className="text-white/60">free love calculator</strong> on LoveVerse provides a relationship report across five dimensions.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">How a Love Calculator Works</h3>
                  <p>A <strong className="text-white/60">love calculator by name</strong> processes each character in both names through a deterministic formula. The result is always consistent — the same two names always yield the same <strong className="text-white/60">love percentage</strong>. This makes <strong className="text-white/60">love compatibility calculators</strong> shareable and fun.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">How Accurate Is a Love Calculator?</h3>
                  <p>Love calculators are <strong className="text-white/60">entertainment tools</strong>, not scientific instruments. For a deeper look at your relationship, try the <a href="/love-tools/relationship-compatibility-test" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Relationship Compatibility Test</a>.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">Can a Love Calculator Predict Relationships?</h3>
                  <p>No. <strong className="text-white/60">Relationship compatibility</strong> depends on communication, trust, shared values, and emotional intelligence — factors no algorithm can measure. Use it for fun, but invest in real-world <strong className="text-white/60">relationship advice</strong> and <strong className="text-white/60">communication</strong> practices.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">Scientific Research on Relationships</h3>
                  <p>Dr. John Gottman's research identified the <strong className="text-white/60">5:1 ratio</strong> — happy couples have five positive interactions for every negative one. Dr. Gary Chapman's <strong className="text-white/60">Five Love Languages</strong> framework helps partners express and receive love. Attachment theory (Bowlby, 1969) explains how early bonding shapes adult <strong className="text-white/60">romantic relationships</strong>. Take the <a href="/attachment-style-test" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Attachment Style Test</a> to learn yours.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">The Psychology of Love and Attraction</h3>
                  <p>Psychologist Robert Sternberg's Triangular Theory of Love (1986) identifies three components: intimacy, passion, and commitment. Understanding where your relationship falls on this spectrum can help identify areas for growth.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">Trust: The Foundation of Every Relationship</h3>
                  <p><strong className="text-white/60">Trust</strong> is the single most important factor. It's built through consistent actions, honest communication, and vulnerability. The <strong className="text-white/60">love calculator</strong> is fun, but real trust is earned through daily choices.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">Communication: The Bridge Between Hearts</h3>
                  <p>Practice active listening by reflecting back what you heard. Use "I feel" statements. Try the <a href="/love-tools/love-language-quiz" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">Love Language Quiz</a> to understand your communication style better.</p>
                  <h3 className="text-[16px] sm:text-[22px] font-black text-white/80 mt-6 sm:mt-8 mb-2">What Really Makes Relationships Last</h3>
                  <p>Lasting <strong className="text-white/60">relationship compatibility</strong> depends on shared values, emotional intelligence, and navigating conflict constructively. Explore <a href="/relationship-advisor" className="text-fuchsia-300 hover:text-fuchsia-200 underline underline-offset-2 transition-colors">AI Relationship Advice</a> for personalized guidance.</p>

                  {/* EEAT */}
                  <div className="my-6 sm:my-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/5 via-pink-500/5 to-amber-500/5 border border-white/[0.06]">
                    <h3 className="text-[14px] sm:text-[18px] font-black text-white/80 mb-3 sm:mb-4 flex items-center gap-2"><Award className="w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400" aria-hidden="true" />Editorial Standards & Research</h3>
                    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 text-[11px] sm:text-[13px] text-white/50 leading-relaxed">
                      <div><p className="text-white/60 font-bold mb-1">Written By</p><p>LoveVerse Editorial Team</p><p className="mt-2 text-white/60 font-bold mb-1">Reviewed By</p><p>LoveVerse Relationship Research Team</p><p className="mt-2 text-white/60 font-bold mb-1">Last Updated</p><p>July 2026</p><p className="mt-2 text-white/60 font-bold mb-1">Fact Checked</p><p>Yes</p></div>
                      <div><p className="text-white/60 font-bold mb-1">Sources & References</p><ul className="space-y-1"><li>Gottman, J. (1999). <em>The Seven Principles for Making Marriage Work</em>. APA.</li><li>Chapman, G. (1992). <em>The Five Love Languages</em>. APA.</li><li>Bowlby, J. (1969). <em>Attachment and Loss</em>. APA.</li><li>Sternberg, R. (1986). A Triangular Theory of Love. <em>Psychological Review</em>.</li></ul></div>
                    </div>
                  </div>

                  {/* Privacy */}
                  <div className="mt-6 sm:mt-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-transparent border border-white/[0.06]">
                    <h3 className="text-[14px] sm:text-[18px] font-black text-emerald-300 mb-3 sm:mb-4 flex items-center gap-2"><Lock className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />Your Privacy Is Our Priority</h3>
                    <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 text-[11px] sm:text-[13px] text-white/50 leading-relaxed">
                      <div className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" /><span>Names are never stored or transmitted</span></div>
                      <div className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" /><span>All processing is local in your browser</span></div>
                      <div className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" /><span>No accounts, no tracking</span></div>
                      <div className="flex items-start gap-2"><CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" /><span>Fast, secure, and completely free</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* SCORE MEANING */}
        <section id="score-meaning" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="score-meaning-heading">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="score-meaning-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 text-center">
                  Love Score <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Meaning Guide</span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] text-center max-w-2xl mx-auto mb-6 sm:mb-8 font-medium">What your love percentage really means.</p>
                <div className="overflow-x-auto rounded-xl sm:rounded-2xl border border-white/[0.06]">
                  <table className="w-full text-left" role="table" aria-label="Love score meaning guide">
                    <thead><tr className="bg-white/[0.04]"><th scope="col" className="px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-sm font-black text-fuchsia-300 uppercase tracking-wider">Score</th><th scope="col" className="px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-sm font-black text-fuchsia-300 uppercase tracking-wider">Meaning</th><th scope="col" className="px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-sm font-black text-fuchsia-300 uppercase tracking-wider">Description</th></tr></thead>
                    <tbody className="divide-y divide-white/[0.06]">{SCORE_MEANING_TABLE.map((row) => (<tr key={row.range} className="hover:bg-white/[0.02] transition-colors"><td className="px-4 sm:px-6 py-3 sm:py-4 text-[13px] sm:text-base font-black text-transparent bg-gradient-to-r from-fuchsia-300 to-pink-300 bg-clip-text">{row.range}</td><td className="px-4 sm:px-6 py-3 sm:py-4 text-[12px] sm:text-sm font-bold text-white/80">{row.meaning}</td><td className="px-4 sm:px-6 py-3 sm:py-4 text-[11px] sm:text-sm text-white/50">{row.description}</td></tr>))}</tbody>
                  </table>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* EXAMPLES */}
        <section id="examples" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="examples-heading">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="examples-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 text-center">
                  Example <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Love Calculator Results</span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] text-center max-w-2xl mx-auto mb-6 sm:mb-8 font-medium">See how different name combinations score.</p>
                <div className="space-y-4 sm:space-y-6">
                  {EXAMPLE_CALCULATIONS.map((ex) => (
                    <div key={`${ex.name1}-${ex.name2}`} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.04] transition-all duration-500">
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <div className="flex items-center gap-2 sm:gap-3"><Heart className="w-4 h-4 sm:w-6 sm:h-6 text-fuchsia-400 fill-fuchsia-400/40" aria-hidden="true" /><span className="text-[15px] sm:text-[22px] font-black text-white/90">{ex.name1} <span className="text-white/30">❤️</span> {ex.name2}</span></div>
                        <span className="text-[18px] sm:text-[28px] font-black text-transparent bg-gradient-to-r from-fuchsia-300 to-pink-300 bg-clip-text">{ex.score}%</span>
                      </div>
                      <p className="text-[11px] sm:text-sm text-white/50 leading-relaxed">{ex.explanation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* PAA */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20" aria-labelledby="paa-heading">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <div className="max-w-4xl mx-auto">
                <h2 id="paa-heading" className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 text-center">
                  People Also <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Ask</span>
                </h2>
                <div className="space-y-3">
                  {PEOPLE_ALSO_ASK.map((item, i) => (
                    <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                      <button onClick={() => setOpenPaa(openPaa === i ? null : i)} className="w-full flex items-center justify-between p-3.5 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300" aria-expanded={openPaa === i} aria-controls={`paa-answer-${i}`}>
                        <span className="text-xs sm:text-base font-bold pr-3 sm:pr-4">{item.q}</span>
                        <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${openPaa === i ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                      {openPaa === i && (<div id={`paa-answer-${i}`} className="px-3.5 sm:px-6 pb-3.5 sm:pb-6"><p className="text-white/50 text-xs sm:text-sm leading-relaxed">{item.a}</p></div>)}
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="relative px-4 sm:px-6 lg:px-10 pb-10 sm:pb-20 scroll-mt-20" aria-labelledby="faq-heading">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-12 lg:p-14" glowColor="from-fuchsia-500/8 via-pink-500/5 to-transparent">
              <div className="text-center mb-6 sm:mb-10">
                <h2 id="faq-heading" className="text-[24px] sm:text-[38px] leading-tight tracking-[-1px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Frequently Asked <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="max-w-4xl mx-auto space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-3.5 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300" aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`}>
                      <span className="text-xs sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {openFaq === i && (<div id={`faq-answer-${i}`} className="px-3.5 sm:px-6 pb-3.5 sm:pb-6"><p className="text-white/50 text-xs sm:text-sm leading-relaxed">{faq.a}</p></div>)}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        <SectionDivider />
      </main>

      {/* STICKY CTA */}
      {showStickyCta && result && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-3 sm:p-4 bg-[#020617]/90 backdrop-blur-xl border-t border-white/[0.06] sm:hidden">
          <button onClick={() => calculatorRef.current?.scrollIntoView({ behavior: "smooth" })}
            className="w-full h-12 rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-sm tracking-[0.08em] uppercase shadow-[0_10px_30px_rgba(217,70,239,0.3)] flex items-center justify-center gap-2">
            <Heart className="w-4 h-4 fill-white" aria-hidden="true" /><span>Calculate Again</span>
          </button>
        </div>
      )}

      {/* GLOBAL STYLES */}
      <style jsx global>{`
        @keyframes float-slow { 0%, 100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-12px) rotate(3deg); } 50% { transform: translateY(-20px) rotate(0deg); } 75% { transform: translateY(-8px) rotate(-3deg); } }
        @keyframes float-slow-delay { 0%, 100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-16px) rotate(-4deg); } 50% { transform: translateY(-24px) rotate(0deg); } 75% { transform: translateY(-10px) rotate(4deg); } }
        @keyframes pulse-slow { 0%, 100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.1); } }
        @keyframes pulse-slow-delay { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.08); } }
        @keyframes confetti-fall { 0% { opacity: 1; transform: translateY(-10px) rotate(0deg) scale(1); } 100% { opacity: 0; transform: translateY(100vh) rotate(720deg) scale(0.3); } }
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; } }
      `}</style>
    </>
  );
}