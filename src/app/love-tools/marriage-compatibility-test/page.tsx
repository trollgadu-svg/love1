"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  ChevronDown,
  Star,
  ShieldCheck,
  Gem,
  Infinity,
  Crown,
  Diamond,
  CheckCircle2,
  AlertCircle,
  BookHeart,
  BookOpen,
  ArrowRight,
  MessageCircle,
  Target,
  Flame,
  Zap,
  DollarSign,
  Home,
  Compass,
  Lightbulb,
  Award,
  BarChart3,
  HeartHandshake,
  Brain,
  Clock,
  Sun,
  Send,
  Link2,
  ChevronLeft,
  FileText,
  Facebook,
  Twitter,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- QUIZ STEPS ---------- */
const STEPS = [
  { id: 1, label: "Communication" },
  { id: 2, label: "Trust & Security" },
  { id: 3, label: "Financial Alignment" },
  { id: 4, label: "Family Values" },
  { id: 5, label: "Lifestyle Compatibility" },
  { id: 6, label: "Future Goals" },
];

/* ---------- QUESTION OPTIONS ---------- */
const AGREE_OPTIONS = [
  { value: 5, label: "Strongly Agree", desc: "This describes us perfectly" },
  { value: 4, label: "Agree", desc: "This is mostly true for us" },
  { value: 3, label: "Neutral", desc: "We're somewhere in between" },
  { value: 2, label: "Disagree", desc: "This is somewhat challenging" },
  { value: 1, label: "Strongly Disagree", desc: "This needs significant work" },
];

/* ---------- QUESTIONS BY CATEGORY ---------- */
const QUESTIONS: Record<number, { q: string; key: string }[]> = {
  1: [
    { q: "Can you discuss difficult topics openly without fear?", key: "comm1" },
    { q: "Do you feel heard and understood by your partner?", key: "comm2" },
    { q: "Can you resolve disagreements respectfully?", key: "comm3" },
    { q: "Do you express emotions comfortably with each other?", key: "comm4" },
    { q: "Do you actively listen when your partner speaks?", key: "comm5" },
  ],
  2: [
    { q: "Do you trust your partner's decisions completely?", key: "trust1" },
    { q: "Do you feel emotionally secure in the relationship?", key: "trust2" },
    { q: "Can you rely on each other during challenges?", key: "trust3" },
    { q: "Do you respect each other's personal boundaries?", key: "trust4" },
    { q: "Do you feel safe being vulnerable with your partner?", key: "trust5" },
  ],
  3: [
    { q: "Do you have similar spending habits and financial values?", key: "fin1" },
    { q: "Can you discuss money matters openly and honestly?", key: "fin2" },
    { q: "Do you agree on savings and investment goals?", key: "fin3" },
    { q: "Would you feel comfortable sharing financial responsibilities?", key: "fin4" },
    { q: "Are you aligned on debt management and financial planning?", key: "fin5" },
  ],
  4: [
    { q: "Do you agree on family priorities and traditions?", key: "fam1" },
    { q: "Do you share similar parenting expectations?", key: "fam2" },
    { q: "Do your family traditions and cultural values align?", key: "fam3" },
    { q: "Do you respect each other's relatives and family dynamics?", key: "fam4" },
    { q: "Are you aligned on how to spend holidays and celebrations?", key: "fam5" },
  ],
  5: [
    { q: "Do your daily routines and habits work well together?", key: "life1" },
    { q: "Do you enjoy similar activities and hobbies?", key: "life2" },
    { q: "Can you balance work and relationship time effectively?", key: "life3" },
    { q: "Are your health and wellness goals compatible?", key: "life4" },
    { q: "Do you have compatible social preferences (introvert/extrovert)?", key: "life5" },
  ],
  6: [
    { q: "Do your long-term life goals align with each other?", key: "future1" },
    { q: "Do you agree on where you want to live?", key: "future2" },
    { q: "Do you share similar career and professional expectations?", key: "future3" },
    { q: "Do you envision a similar future together?", key: "future4" },
    { q: "Are you aligned on major life decisions like marriage and children?", key: "future5" },
  ],
};

/* ---------- RESULT LABELS ---------- */
const RESULT_LABELS = [
  { min: 90, label: "Exceptional Marriage Compatibility", sub: "A rare and powerful connection built for a lifetime", color: "#D4AF37" },
  { min: 80, label: "Strong Long-Term Potential", sub: "A solid foundation with excellent prospects", color: "#8B5CF6" },
  { min: 65, label: "Healthy Compatibility", sub: "Good alignment with room to grow deeper", color: "#10B981" },
  { min: 50, label: "Moderate Compatibility", sub: "Some areas need attention and nurturing", color: "#F59E0B" },
  { min: 0, label: "Growth Opportunities Ahead", sub: "A chance to build stronger foundations together", color: "#EF4444" },
];

const getResultLabel = (pct: number) => {
  for (const r of RESULT_LABELS) {
    if (pct >= r.min) return r;
  }
  return RESULT_LABELS[RESULT_LABELS.length - 1];
};

/* ---------- CALCULATION ---------- */
function calculateMarriageCompatibility(answers: Record<string, number>) {
  const values = Object.values(answers);
  const total = values.reduce((sum, v) => sum + v, 0);
  const max = values.length * 5;
  const rawScore = (total / max) * 100;
  const finalScore = Math.min(100, Math.max(20, Math.round(rawScore)));

  // Category breakdowns
  const getCatAvg = (keys: string[]) => {
    const vals = keys.map((k) => answers[k] || 3);
    return Math.round((vals.reduce((s, v) => s + v, 0) / (vals.length * 5)) * 100);
  };

  return {
    percentage: finalScore,
    communication: getCatAvg(["comm1", "comm2", "comm3", "comm4", "comm5"]),
    trust: getCatAvg(["trust1", "trust2", "trust3", "trust4", "trust5"]),
    finances: getCatAvg(["fin1", "fin2", "fin3", "fin4", "fin5"]),
    family: getCatAvg(["fam1", "fam2", "fam3", "fam4", "fam5"]),
    lifestyle: getCatAvg(["life1", "life2", "life3", "life4", "life5"]),
    future: getCatAvg(["future1", "future2", "future3", "future4", "future5"]),
  };
}

const getStrengths = (breakdown: Record<string, number>) => {
  const items = [
    { label: "Communication", value: breakdown.communication, icon: "MessageCircle" },
    { label: "Trust & Security", value: breakdown.trust, icon: "ShieldCheck" },
    { label: "Financial Alignment", value: breakdown.finances, icon: "DollarSign" },
    { label: "Family Values", value: breakdown.family, icon: "Home" },
    { label: "Lifestyle Compatibility", value: breakdown.lifestyle, icon: "Sun" },
    { label: "Future Goals", value: breakdown.future, icon: "Target" },
  ];
  return items.filter((i) => i.value >= 75).sort((a, b) => b.value - a.value);
};

const getGrowthAreas = (breakdown: Record<string, number>) => {
  const items = [
    { label: "Communication", value: breakdown.communication, icon: "MessageCircle" },
    { label: "Trust & Security", value: breakdown.trust, icon: "ShieldCheck" },
    { label: "Financial Alignment", value: breakdown.finances, icon: "DollarSign" },
    { label: "Family Values", value: breakdown.family, icon: "Home" },
    { label: "Lifestyle Compatibility", value: breakdown.lifestyle, icon: "Sun" },
    { label: "Future Goals", value: breakdown.future, icon: "Target" },
  ];
  return items.filter((i) => i.value < 75).sort((a, b) => a.value - b.value);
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
  size?: number;
  strokeWidth?: number;
}
function CircularMeter({ percentage, size = 160, strokeWidth = 14 }: CircularMeterProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);
  const [displayPct, setDisplayPct] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedOffset(offset), 400);
    return () => clearTimeout(timer);
  }, [offset]);

  useEffect(() => {
    let start = 0;
    const end = percentage;
    const duration = 1500;
    const step = Math.max(1, Math.ceil(end / 60));
    const interval = setInterval(() => {
      start += step;
      if (start >= end) { start = end; clearInterval(interval); }
      setDisplayPct(start);
    }, duration / Math.max(1, end / step));
    return () => clearInterval(interval);
  }, [percentage]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(212,175,55,0.3)]">
        <defs>
          <linearGradient id="marriageMeterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="url(#marriageMeterGrad)" strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Heart className="w-4 h-4 sm:w-8 sm:h-8 text-[#D4AF37] fill-[#D4AF37] mb-0.5 sm:mb-1 animate-pulse" />
        <span className="text-[28px] sm:text-[56px] leading-none font-black bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
          {displayPct}%
        </span>
      </div>
    </div>
  );
}

/* ---------- GLASS CARD ---------- */
function GlassCard({ children, className = "", glowColor = "from-[#D4AF37]/10 via-[#8B5CF6]/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}>
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      <div className="relative z-[1]">{children}</div>
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} />
    </div>
  );
}

/* ---------- ANIMATED BAR ---------- */
function AnimatedBar({ label, value, color }: { label: string; value: number; color: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(value), 500); return () => clearTimeout(t); }, [value]);
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-2 sm:h-3 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${color}, #D4AF37)`, boxShadow: `0 0 20px ${color}40` }} />
      </div>
    </div>
  );
}

/* ---------- BREAKDOWN CARD ---------- */
function BreakdownCard({ label, value, icon, color }: { label: string; value: number; icon: ReactNode; color: string }) {
  const [displayVal, setDisplayVal] = useState(0);
  useEffect(() => {
    let start = 0; const end = value; const duration = 1200; const step = Math.max(1, Math.ceil(end / 40));
    const interval = setInterval(() => { start += step; if (start >= end) { start = end; clearInterval(interval); } setDisplayVal(start); }, duration / Math.max(1, end / step));
    return () => clearInterval(interval);
  }, [value]);
  return (
    <div className="rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.06] p-5 sm:p-6 text-center hover:border-white/[0.12] transition-all duration-300">
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center mx-auto mb-3" style={{ background: `${color}20`, color }}>{icon}</div>
      <p className="text-[28px] sm:text-[36px] leading-none font-black mb-1" style={{ color }}>{displayVal}%</p>
      <p className="text-white/50 text-xs sm:text-sm font-medium">{label}</p>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function MarriageCompatibilityTestPage() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{
    percentage: number;
    communication: number;
    trust: number;
    finances: number;
    family: number;
    lifestyle: number;
    future: number;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const currentQuestions = QUESTIONS[step] || [];

  const handleAnswer = (key: string, value: number) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = () => {
    return currentQuestions.every((q) => answers[q.key] !== undefined);
  };

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const calculateResult = () => {
    const res = calculateMarriageCompatibility(answers);
    setResult(res);
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const resetQuiz = () => {
    setStep(1);
    setAnswers({});
    setResult(null);
    setShowQuiz(false);
  };

  const shareResult = async () => {
    if (!result) return;
    const text = `💎 LOVEVERSE 💎\n\nMarriage Compatibility\n${result.percentage}%\n${getResultLabel(result.percentage).label}\n\nwww.myloveverse.com/love-tools/marriage-compatibility-test`;
    try {
      await navigator.share({ title: "LoveVerse Marriage Compatibility Test", text, url: "https://www.myloveverse.com/love-tools/marriage-compatibility-test" });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

  const progressPercent = ((step - 1) / 6) * 100;

  const strengths = result ? getStrengths(result) : [];
  const growthAreas = result ? getGrowthAreas(result) : [];

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Marriage Compatibility Test",
          applicationCategory: "EntertainmentApplication",
          operatingSystem: "Web",
          description: "Take the Marriage Compatibility Test to evaluate communication, trust, finances, family values, emotional connection and long-term relationship potential before marriage.",
          url: "https://www.myloveverse.com/love-tools/marriage-compatibility-test",
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
            { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" },
            { "@type": "ListItem", position: 3, name: "Marriage Compatibility Test", item: "https://www.myloveverse.com/love-tools/marriage-compatibility-test" },
          ],
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "Is this Marriage Compatibility Test accurate?", acceptedAnswer: { "@type": "Answer", text: "This assessment provides relationship insights based on your responses and should be viewed as an educational and self-reflection tool. It evaluates key dimensions of marriage compatibility including communication, trust, finances, family values, lifestyle, and future goals." } },
            { "@type": "Question", name: "Can a low score improve over time?", acceptedAnswer: { "@type": "Answer", text: "Yes. Communication, trust and shared experiences can strengthen compatibility. Many couples find that their compatibility improves significantly as they build trust, navigate challenges together, and intentionally invest in their relationship." } },
            { "@type": "Question", name: "Is marriage compatibility only about love?", acceptedAnswer: { "@type": "Answer", text: "No. Long-term success often involves values, finances, communication and life goals. While love is essential, marriage compatibility encompasses practical dimensions that determine how well two people can build a life together." } },
            { "@type": "Question", name: "Should couples take this test together?", acceptedAnswer: { "@type": "Answer", text: "Yes. Discussing results can create meaningful conversations about your relationship. Taking the test together and comparing perspectives can deepen understanding and highlight areas for growth." } },
            { "@type": "Question", name: "Is this test free?", acceptedAnswer: { "@type": "Answer", text: "Yes. The LoveVerse Marriage Compatibility Test is completely free to take. There are no hidden charges or subscription requirements." } },
            { "@type": "Question", name: "How many questions are included?", acceptedAnswer: { "@type": "Answer", text: "The assessment includes approximately 30 questions across six key categories: Communication, Trust & Security, Financial Alignment, Family Values, Lifestyle Compatibility, and Future Goals." } },
            { "@type": "Question", name: "What makes a marriage compatible?", acceptedAnswer: { "@type": "Answer", text: "Marriage compatibility involves alignment across multiple dimensions including communication styles, trust levels, financial habits, family values, lifestyle preferences, and future goals. Successful marriages are built on mutual respect, shared values, and the ability to navigate challenges together." } },
            { "@type": "Question", name: "How is the compatibility score calculated?", acceptedAnswer: { "@type": "Answer", text: "Your score is calculated based on your responses across all six categories. Each answer contributes to a category score, and the overall percentage reflects your total alignment across all dimensions of marriage compatibility." } },
          ],
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to Take the Marriage Compatibility Test",
          step: [
            { "@type": "HowToStep", position: 1, name: "Answer Communication Questions", text: "Rate how you and your partner communicate about feelings and resolve conflicts." },
            { "@type": "HowToStep", position: 2, name: "Evaluate Trust & Security", text: "Assess the foundation of emotional security in your relationship." },
            { "@type": "HowToStep", position: 3, name: "Review Financial Alignment", text: "Compare spending habits and financial goals." },
            { "@type": "HowToStep", position: 4, name: "Examine Family Values", text: "Discuss parenting, traditions and family expectations." },
            { "@type": "HowToStep", position: 5, name: "Assess Lifestyle Compatibility", text: "Evaluate daily habits, routines and priorities." },
            { "@type": "HowToStep", position: 6, name: "Align Future Goals", text: "Compare career plans, travel dreams and life vision." },
          ],
        }),
      }} />

      <main className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#050816_0%,#0F172A_35%,#020617_100%)]">
        {/* ---------- FLOATING BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%]" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[18%] left-[15%] hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]/20" />} className="top-[25%] left-[12%] hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]/20 fill-[#D4AF37]/20" />} className="top-[35%] right-[3%] hidden sm:block" />
          <FloatingElement icon={<Crown className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]/20" />} className="top-[42%] left-[5%] hidden sm:block" />
          <FloatingElement icon={<Infinity className="w-3 h-3 sm:w-5 sm:h-5 text-[#D4AF37]/20" />} className="top-[45%] left-[20%] hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-5 sm:h-5 text-white/10 fill-white/10" />} className="top-[50%] left-[2%] hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[55%] right-[10%] hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-[#D4AF37]/20 fill-[#D4AF37]/20" />} className="top-[70%] left-[8%] hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-[#D4AF37]/20" />} className="top-[80%] right-[4%] hidden md:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[90%] left-[15%] hidden sm:block" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-[#D4AF37]/5 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-[#8B5CF6]/5 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-[#10B981]/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ========== SECTION 1: HERO ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-24 pb-2 sm:pb-4">
          <div className="max-w-6xl mx-auto">
            {/* BADGE */}
            <div className="flex justify-center mb-4 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-[#D4AF37] text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#D4AF37]/50" />
                Trusted by 100,000+ Couples
              </div>
            </div>

            {/* H1 */}
            <div className="text-center mb-4 sm:mb-8">
              <h1 className="text-[32px] xs:text-[36px] sm:text-[64px] lg:text-[84px] xl:text-[96px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                Free Marriage
                <span className="block bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent mt-2">
                  Compatibility Test
                </span>
              </h1>
              <p className="text-[#94A3B8] text-[13px] sm:text-[18px] leading-relaxed max-w-6xl mx-auto font-medium mt-2 sm:mt-6 px-2 sm:px-0">
                Check your marriage compatibility, relationship readiness, and compatibility test for marriage with a free, instant assessment across trust, values, money, and future goals.
              </p>
            </div>

            {/* CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <button
                onClick={() => { setShowQuiz(true); window.scrollTo({ top: 600, behavior: "smooth" }); }}
                className="inline-flex items-center justify-center gap-3 px-8 sm:px-10 h-[56px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
              >
                <Heart className="w-4 h-4" />
                Start Assessment
              </button>
              <button
                onClick={() => document.getElementById("why-matters")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center justify-center gap-3 px-8 sm:px-10 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
              >
                <BookOpen className="w-4 h-4" />
                Learn How It Works
              </button>
            </div>

            {/* TRUST ROW */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-[#94A3B8] text-xs sm:text-sm font-medium">
              {["100% Free", "Instant Results", "Mobile Friendly", "Detailed Compatibility Report"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SECTION 2: WHY COMPATIBILITY MATTERS ========== */}
        <section id="why-matters" className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-14" glowColor="from-[#D4AF37]/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6 text-center">
                Why Marriage Compatibility Matters
              </h2>
              <div className="text-[#94A3B8] text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4 max-w-6xl mx-auto text-center">
                <p>
                  Successful marriages are built on more than attraction. Long-term compatibility often depends on communication, shared values, financial habits, emotional support, future planning and mutual respect.
                </p>
                <p>
                  Understanding these areas can help couples identify strengths and opportunities for growth. Research shows that couples who regularly assess their relationship dynamics are better equipped to navigate challenges and build lasting partnerships.
                </p>
                <p>
                  The LoveVerse Marriage Compatibility Test evaluates six critical dimensions that relationship experts agree are essential for a successful marriage. By identifying where you and your partner align—and where you may need to invest more attention—you can build a stronger, more resilient relationship.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== SECTION 3: ASSESSMENT OVERVIEW ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4">
                Assessment Overview
              </h2>
              <p className="text-[#94A3B8] text-sm sm:text-base max-w-6xl mx-auto">
                Six essential pillars of marriage compatibility evaluated in depth
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { icon: <MessageCircle className="w-6 h-6" />, title: "Communication", desc: "How effectively you discuss feelings and resolve conflict.", color: "#D4AF37" },
                { icon: <ShieldCheck className="w-6 h-6" />, title: "Trust & Security", desc: "The foundation of emotional security in your relationship.", color: "#8B5CF6" },
                { icon: <DollarSign className="w-6 h-6" />, title: "Financial Alignment", desc: "Spending habits, savings goals and financial compatibility.", color: "#10B981" },
                { icon: <Home className="w-6 h-6" />, title: "Family Values", desc: "Parenting, traditions and family expectations.", color: "#D4AF37" },
                { icon: <Sun className="w-6 h-6" />, title: "Lifestyle Compatibility", desc: "Daily habits, routines and shared priorities.", color: "#8B5CF6" },
                { icon: <Target className="w-6 h-6" />, title: "Future Goals", desc: "Career plans, travel dreams and life vision alignment.", color: "#10B981" },
              ].map((item, i) => (
                <div key={i} className="rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.06] p-6 sm:p-8 text-center hover:border-white/[0.12] transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-300 group-hover:scale-110" style={{ background: `${item.color}20`, color: item.color }}>
                    {item.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-black mb-2">{item.title}</h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SECTION 4: QUIZ START CARD ========== */}
        {!showQuiz && !result && (
          <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
            <div className="max-w-6xl mx-auto text-center">
              <GlassCard className="p-8 sm:p-14" glowColor="from-[#D4AF37]/10 via-[#8B5CF6]/5 to-[#10B981]/5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(212,175,55,0.3)]">
                  <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-1px] font-black mb-4">
                  Ready to Begin Your Assessment?
                </h2>
                <p className="text-[#94A3B8] text-sm sm:text-base mb-8 max-w-xl mx-auto">
                  Answer 30 questions across six essential categories. Your responses will generate a comprehensive marriage compatibility report with personalized insights.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-[#94A3B8] text-xs sm:text-sm mb-8">
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> Takes 5-7 minutes</span>
                  <span className="hidden sm:inline text-white/20">|</span>
                  <span className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-[#D4AF37]" /> 30 questions</span>
                  <span className="hidden sm:inline text-white/20">|</span>
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" /> 100% private</span>
                </div>
                <button
                  onClick={() => setShowQuiz(true)}
                  className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
                >
                  <Zap className="w-4 h-4" />
                  Start Assessment Now
                </button>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== SECTION 5: MULTI-STEP QUESTIONNAIRE ========== */}
        {showQuiz && (
          <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
            <div className="max-w-6xl mx-auto">
              {/* STICKY PROGRESS */}
              <div className="sticky top-[72px] z-50 mb-6 sm:mb-8">
                <GlassCard className="p-4 sm:p-6" glowColor="from-[#D4AF37]/5 via-transparent to-transparent">
                  <div className="flex items-center justify-between mb-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.15em]">
                      Step {step} of 6
                    </div>
                    <span className="text-[#94A3B8] text-xs font-medium">{Math.round(progressPercent)}% Complete</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] transition-all duration-500 ease-out" style={{ width: `${progressPercent}%` }} />
                  </div>
                  <h3 className="text-base sm:text-lg font-black mt-3 flex items-center gap-2">
                    {step === 1 && <MessageCircle className="w-4 h-4 text-[#D4AF37]" />}
                    {step === 2 && <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />}
                    {step === 3 && <DollarSign className="w-4 h-4 text-[#10B981]" />}
                    {step === 4 && <Home className="w-4 h-4 text-[#D4AF37]" />}
                    {step === 5 && <Sun className="w-4 h-4 text-[#8B5CF6]" />}
                    {step === 6 && <Target className="w-4 h-4 text-[#10B981]" />}
                    {STEPS[step - 1].label}
                  </h3>
                </GlassCard>
              </div>

              {/* QUESTIONS */}
              <GlassCard className="p-4 sm:p-8" glowColor="from-[#D4AF37]/5 via-[#8B5CF6]/5 to-transparent">
                <div className="space-y-4 sm:space-y-6">
                  {currentQuestions.map((q, idx) => (
                    <div key={q.key} className="rounded-2xl bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6">
                      <p className="text-sm sm:text-base font-bold mb-3 sm:mb-4 flex items-start gap-2">
                        <span className="text-[#D4AF37] font-black text-xs sm:text-sm shrink-0 mt-0.5">{idx + 1}.</span>
                        <span>{q.q}</span>
                      </p>
                      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                        {AGREE_OPTIONS.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleAnswer(q.key, opt.value)}
                            className={`rounded-xl py-2 sm:py-3 px-1 text-center border transition-all duration-200 ${
                              answers[q.key] === opt.value
                                ? "bg-[#D4AF37]/15 border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
                                : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]"
                            }`}
                          >
                            <span className="block text-[10px] sm:text-xs font-black text-white leading-tight">{opt.label.split(" ")[0]}</span>
                            <span className="block text-[8px] sm:text-[10px] text-[#94A3B8] mt-0.5 leading-tight">{opt.value}/5</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* NAVIGATION */}
                <div className="flex items-center justify-between mt-6 sm:mt-8">
                  <button
                    onClick={handleBack}
                    disabled={step === 1}
                    className="px-5 sm:px-6 h-[48px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300"
                  >
                    <ChevronLeft className="w-4 h-4 inline-block mr-1" />
                    Back
                  </button>
                  {step < 6 ? (
                    <button
                      onClick={handleNext}
                      disabled={!canProceed()}
                      className="inline-flex items-center gap-2 px-6 sm:px-8 h-[48px] sm:h-[52px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] text-white font-black uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,55,0.15)]"
                    >
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={calculateResult}
                      disabled={!canProceed()}
                      className="inline-flex items-center gap-2 px-6 sm:px-8 h-[48px] sm:h-[52px] rounded-full bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] text-white font-black uppercase tracking-[0.08em] text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,55,0.25)]"
                    >
                      <Zap className="w-4 h-4" />
                      Reveal Your Score
                    </button>
                  )}
                </div>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== SECTION 5-6: RESULTS ========== */}
        {result && (
          <div ref={resultRef}>
            {/* LARGE CIRCULAR SCORE */}
            <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
              <div className="max-w-6xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs font-black uppercase tracking-[0.18em] mb-6">
                  <Sparkles className="w-4 h-4" />
                  Your Marriage Compatibility Score
                </div>
                <div className="flex justify-center mb-6">
                  <CircularMeter percentage={result.percentage} size={260} />
                </div>
                <div className="mb-4">
                  <span className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37]/20 via-[#8B5CF6]/20 to-[#10B981]/20 border border-[#D4AF37]/30 text-[#D4AF37] text-base sm:text-lg font-black tracking-wider">
                    {getResultLabel(result.percentage).label}
                  </span>
                  <p className="text-[#94A3B8] text-sm mt-2 font-medium">{getResultLabel(result.percentage).sub}</p>
                </div>
              </div>
            </section>

            {/* COMPATIBILITY BREAKDOWN */}
            <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#8B5CF6] text-xs font-black uppercase tracking-[0.18em] mb-4">
                    <BarChart3 className="w-4 h-4" />
                    Compatibility Breakdown
                  </div>
                  <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-1px] font-black">
                    Premium Analytics Dashboard
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                  <BreakdownCard label="Communication" value={result.communication} icon={<MessageCircle className="w-5 h-5" />} color="#D4AF37" />
                  <BreakdownCard label="Trust" value={result.trust} icon={<ShieldCheck className="w-5 h-5" />} color="#8B5CF6" />
                  <BreakdownCard label="Financial" value={result.finances} icon={<DollarSign className="w-5 h-5" />} color="#10B981" />
                  <BreakdownCard label="Family Values" value={result.family} icon={<Home className="w-5 h-5" />} color="#D4AF37" />
                  <BreakdownCard label="Lifestyle" value={result.lifestyle} icon={<Sun className="w-5 h-5" />} color="#8B5CF6" />
                  <BreakdownCard label="Future Goals" value={result.future} icon={<Target className="w-5 h-5" />} color="#10B981" />
                </div>
              </div>
            </section>

            {/* MARRIAGE READINESS INDEX */}
            <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
              <div className="max-w-6xl mx-auto">
                <GlassCard className="p-6 sm:p-10" glowColor="from-[#D4AF37]/8 via-[#8B5CF6]/5 to-[#10B981]/5">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs font-black uppercase tracking-[0.18em]">
                      <Award className="w-4 h-4" />
                      Marriage Readiness Index
                    </div>
                  </div>
                  <div className="text-center mb-8">
                    <p className="text-[48px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent">
                      {result.percentage}%
                    </p>
                    <p className="text-[#94A3B8] text-sm mt-2">Overall Readiness Score</p>
                  </div>
                  <div className="space-y-4 max-w-6xl mx-auto">
                    <AnimatedBar label="Emotional Readiness" value={Math.min(99, result.communication + 5)} color="#D4AF37" />
                    <AnimatedBar label="Commitment Readiness" value={Math.min(99, result.trust + 3)} color="#8B5CF6" />
                    <AnimatedBar label="Conflict Resolution" value={Math.min(99, result.communication - 2)} color="#10B981" />
                    <AnimatedBar label="Long-Term Stability" value={Math.min(99, Math.round((result.finances + result.future) / 2))} color="#D4AF37" />
                    <AnimatedBar label="Shared Vision" value={Math.min(99, Math.round((result.family + result.future) / 2))} color="#8B5CF6" />
                  </div>
                </GlassCard>
              </div>
            </section>

            {/* STRENGTHS & GROWTH */}
            <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
              <div className="max-w-6xl mx-auto">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {/* STRENGTHS */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-[#10B981]/10 via-transparent to-transparent">
                    <h3 className="text-lg sm:text-xl font-black mb-4 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                      Relationship Strengths
                    </h3>
                    {strengths.length > 0 ? (
                      <ul className="space-y-3">
                        {strengths.map((s, i) => (
                          <li key={i} className="flex items-start gap-3 text-[#94A3B8] text-sm">
                            <span className="text-[#10B981] mt-0.5 font-bold">✓</span>
                            <span className="font-medium text-white/80">{s.label}</span>
                            <span className="ml-auto text-[#10B981] font-black">{s.value}%</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[#94A3B8] text-sm">Every relationship has unique strengths. Focus on building open communication and trust as foundational elements.</p>
                    )}
                  </GlassCard>

                  {/* GROWTH */}
                  <GlassCard className="p-6 sm:p-8" glowColor="from-[#D4AF37]/10 via-transparent to-transparent">
                    <h3 className="text-lg sm:text-xl font-black mb-4 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-[#D4AF37]" />
                      Growth Opportunities
                    </h3>
                    {growthAreas.length > 0 ? (
                      <ul className="space-y-3">
                        {growthAreas.map((s, i) => (
                          <li key={i} className="flex items-start gap-3 text-[#94A3B8] text-sm">
                            <span className="text-[#D4AF37] mt-0.5 font-bold">→</span>
                            <span className="font-medium text-white/80">{s.label}</span>
                            <span className="ml-auto text-[#D4AF37] font-black">{s.value}%</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[#94A3B8] text-sm">Excellent alignment across all areas! Continue nurturing your connection and exploring new dimensions of growth together.</p>
                    )}
                  </GlassCard>
                </div>
              </div>
            </section>

            {/* EXPERT INSIGHTS */}
            <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
              <div className="max-w-6xl mx-auto">
                <GlassCard className="p-6 sm:p-10" glowColor="from-[#8B5CF6]/10 via-transparent to-transparent">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#8B5CF6] text-xs font-black uppercase tracking-[0.18em]">
                      <BookHeart className="w-4 h-4" />
                      Expert Relationship Insights
                    </div>
                  </div>
                  <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed text-center mb-8">
                    {result.percentage >= 90
                      ? "Your relationship demonstrates exceptional alignment across all key dimensions of marriage compatibility. You and your partner share a rare and powerful connection built on mutual understanding, trust, and shared vision. Nurture this foundation with continued intentionality and gratitude."
                      : result.percentage >= 80
                      ? "Your relationship shows strong compatibility with excellent potential for a successful marriage. You have built a solid foundation of trust, communication, and shared values. Focus on deepening your connection in areas where there is room for growth."
                      : result.percentage >= 65
                      ? "Your relationship has a healthy foundation with several areas of strong alignment. There are opportunities to deepen your connection through intentional communication and shared experiences. Focus on your strengths while nurturing areas that need attention."
                      : result.percentage >= 50
                      ? "Your relationship shows moderate compatibility with clear opportunities for growth. Use this assessment as a starting point for meaningful conversations about your shared future. Many couples build extraordinary marriages from this starting point."
                      : "Every relationship is a journey of growth. This assessment highlights areas where you can invest your energy to build a stronger foundation. Consider discussing these results together and exploring resources to strengthen your connection."
                    }
                  </p>
                </GlassCard>
              </div>
            </section>

            {/* SHARE & ACTIONS */}
            <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
              <div className="max-w-6xl mx-auto">
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                  <button onClick={shareResult} className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(212,175,55,0.2)]">
                    <Share2 className="w-4 h-4" />
                    Share Result
                  </button>
                  <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto">
                    <RefreshCw className="w-4 h-4" />
                    Take Test Again
                  </button>
                </div>

                {/* SHARE CARD */}
                <GlassCard className="p-8 sm:p-12 text-center" glowColor="from-[#D4AF37]/15 via-[#8B5CF6]/10 to-[#10B981]/5">
                  <p className="text-[#D4AF37] text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
                    <Diamond className="inline-block w-4 h-4 fill-[#D4AF37] mr-1" />
                    LOVEVERSE
                    <Diamond className="inline-block w-4 h-4 fill-[#D4AF37] ml-1" />
                  </p>
                  <p className="text-[#94A3B8] text-xs font-medium tracking-[0.2em] uppercase mb-3">
                    Marriage Compatibility
                  </p>
                  <p className="text-[56px] sm:text-[72px] lg:text-[96px] leading-none font-black bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent mb-4">
                    {result.percentage}%
                  </p>
                  <p className="text-white/60 text-sm sm:text-lg font-bold tracking-wider mb-2">
                    {getResultLabel(result.percentage).label}
                  </p>
                  <p className="text-[#94A3B8] text-xs font-medium tracking-widest uppercase mb-8">
                    {getResultLabel(result.percentage).sub}
                  </p>
                  <div className="flex items-center justify-center gap-3 mb-6">
                    <button onClick={() => { try { navigator.clipboard.writeText(`https://www.myloveverse.com/love-tools/marriage-compatibility-test`); } catch {} }} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center hover:bg-white/[0.1] transition-all"><Link2 className="w-4 h-4 text-[#94A3B8]" /></button>
                    <button onClick={() => { try { window.open(`https://wa.me/?text=${encodeURIComponent(`I scored ${result.percentage}% on the LoveVerse Marriage Compatibility Test!`)}`); } catch {} }} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center hover:bg-white/[0.1] transition-all"><Send className="w-4 h-4 text-[#94A3B8]" /></button>
                    <button onClick={() => { try { window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://www.myloveverse.com/love-tools/marriage-compatibility-test")}`); } catch {} }} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center hover:bg-white/[0.1] transition-all"><Facebook className="w-4 h-4 text-[#94A3B8]" /></button>
                    <button onClick={() => { try { window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I scored ${result.percentage}% on the LoveVerse Marriage Compatibility Test!`)}`); } catch {} }} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center hover:bg-white/[0.1] transition-all"><Twitter className="w-4 h-4 text-[#94A3B8]" /></button>
                  </div>
                  <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
                    www.myloveverse.com/love-tools/marriage-compatibility-test
                  </p>
                </GlassCard>
              </div>
            </section>
          </div>
        )}

        {/* ========== SECTION 10: EXPERT INSIGHTS (SEO) ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-14" glowColor="from-[#D4AF37]/5 via-transparent to-transparent">
              <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-6 text-center">
                What Makes a Successful Marriage?
              </h2>
              <div className="text-[#94A3B8] text-[13px] sm:text-[15px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>
                  A successful marriage is built on a foundation of mutual respect, trust, and shared values. While every relationship is unique, research in relationship science has identified several key factors that consistently predict long-term marital success and satisfaction.
                </p>
                <p>
                  <strong className="text-white">Communication.</strong> The ability to communicate openly, honestly, and respectfully is the cornerstone of a healthy marriage. Couples who communicate effectively can express their needs, resolve conflicts constructively, and maintain emotional intimacy even during challenging times. Active listening, empathy, and the willingness to understand your partner's perspective are essential communication skills that can be developed and strengthened over time.
                </p>
                <p>
                  <strong className="text-white">Trust.</strong> Trust is the foundation upon which all other aspects of a successful marriage are built. It involves confidence in your partner's reliability, integrity, and commitment to the relationship. Trust allows couples to feel safe being vulnerable, to depend on each other during difficult times, and to maintain a sense of security in the relationship. Building and maintaining trust requires consistent honesty, reliability, and transparency.
                </p>
                <p>
                  <strong className="text-white">Respect.</strong> Mutual respect means honoring each other's boundaries, opinions, and individuality. In a respectful marriage, partners value each other's perspectives even when they differ, support each other's personal growth, and treat each other with kindness and consideration. Respect is demonstrated through words, actions, and the willingness to prioritize your partner's well-being alongside your own.
                </p>
                <p>
                  <strong className="text-white">Shared Values.</strong> Alignment on core values—such as family, finances, spirituality, and life goals—creates a strong foundation for long-term marital success. While couples don't need to agree on everything, sharing fundamental beliefs about what matters most in life helps partners move in the same direction and make major decisions together with confidence and unity.
                </p>
                <p>
                  <strong className="text-white">Emotional Support.</strong> Successful marriages are characterized by partners who provide consistent emotional support to each other. This means being present during difficult times, celebrating each other's successes, and creating a safe space for vulnerability. Emotionally supportive couples validate each other's feelings, offer comfort without judgment, and show up for each other consistently.
                </p>
                <p>
                  <strong className="text-white">Conflict Resolution.</strong> Every couple faces disagreements—what matters is how they handle them. Successful couples have learned to manage conflict constructively by focusing on the issue rather than attacking each other, taking breaks when emotions run high, and working toward solutions that respect both partners' needs. The ability to repair after conflict and maintain connection even during disagreements is a hallmark of strong marriages.
                </p>
                <p>
                  <strong className="text-white">Commitment.</strong> Long-term marital success requires a deep and enduring commitment to the relationship and to each other's well-being. Committed partners prioritize their marriage, invest time and energy in maintaining their connection, and view challenges as opportunities to grow stronger together rather than reasons to give up. This commitment provides the security and stability that allows love to deepen over time.
                </p>
                <p>
                  The LoveVerse Marriage Compatibility Test evaluates these essential dimensions to help you understand your relationship's strengths and areas for growth. By gaining insight into your compatibility across communication, trust, finances, family values, lifestyle, and future goals, you can make informed decisions about your relationship and take intentional steps toward building a successful, fulfilling marriage.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== SECTION 11: COMPATIBILITY PILLARS (BENTO GRID) ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4">
                Compatibility Pillars
              </h2>
              <p className="text-[#94A3B8] text-sm sm:text-base max-w-6xl mx-auto">
                The six essential pillars that form the foundation of a successful marriage
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {[
                { icon: <HeartHandshake className="w-8 h-8" />, title: "Emotional Connection", desc: "Deep understanding, empathy, and the ability to share feelings openly. Emotional connection is the heart of marital intimacy.", metric: "94%", color: "#D4AF37" },
                { icon: <ShieldCheck className="w-8 h-8" />, title: "Trust & Security", desc: "The confidence that you can rely on each other completely. Trust creates the safety needed for vulnerability and growth.", metric: "91%", color: "#8B5CF6" },
                { icon: <MessageCircle className="w-8 h-8" />, title: "Communication", desc: "Open, honest dialogue that allows both partners to feel heard, understood, and valued in the relationship.", metric: "89%", color: "#10B981" },
                { icon: <DollarSign className="w-8 h-8" />, title: "Financial Harmony", desc: "Shared financial values, transparent money conversations, and aligned goals for building a secure future together.", metric: "86%", color: "#D4AF37" },
                { icon: <Home className="w-8 h-8" />, title: "Family Alignment", desc: "Agreement on family priorities, parenting approaches, traditions, and how to navigate relationships with extended family.", metric: "88%", color: "#8B5CF6" },
                { icon: <Target className="w-8 h-8" />, title: "Shared Goals", desc: "A common vision for the future that includes career aspirations, lifestyle preferences, and life milestones.", metric: "93%", color: "#10B981" },
              ].map((item, i) => (
                <div key={i} className="rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.01] border border-white/[0.06] p-6 sm:p-8 hover:border-white/[0.12] transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110" style={{ background: `${item.color}20`, color: item.color }}>
                      {item.icon}
                    </div>
                    <span className="text-2xl sm:text-3xl font-black" style={{ color: item.color }}>{item.metric}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black mb-2">{item.title}</h3>
                  <p className="text-[#94A3B8] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SECTION 13: FAQ ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-14" glowColor="from-[#D4AF37]/8 via-[#8B5CF6]/5 to-[#10B981]/5">
              <div className="text-center mb-8 sm:mb-10">
                <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-1px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {[
                  { q: "Is this Marriage Compatibility Test accurate?", a: "This assessment provides relationship insights based on your responses and should be viewed as an educational and self-reflection tool. It evaluates key dimensions of marriage compatibility including communication, trust, finances, family values, lifestyle, and future goals." },
                  { q: "Can a low score improve over time?", a: "Yes. Communication, trust and shared experiences can strengthen compatibility. Many couples find that their compatibility improves significantly as they build trust, navigate challenges together, and intentionally invest in their relationship." },
                  { q: "Is marriage compatibility only about love?", a: "No. Long-term success often involves values, finances, communication and life goals. While love is essential, marriage compatibility encompasses practical dimensions that determine how well two people can build a life together." },
                  { q: "Should couples take this test together?", a: "Yes. Discussing results can create meaningful conversations about your relationship. Taking the test together and comparing perspectives can deepen understanding and highlight areas for growth." },
                  { q: "Is this test free?", a: "Yes. The LoveVerse Marriage Compatibility Test is completely free to take. There are no hidden charges or subscription requirements." },
                  { q: "How many questions are included?", a: "The assessment includes approximately 30 questions across six key categories: Communication, Trust & Security, Financial Alignment, Family Values, Lifestyle Compatibility, and Future Goals." },
                ].map((faq, i) => (
                  <div key={i} className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300">
                      <span className="text-sm sm:text-base font-bold pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                        <p className="text-[#94A3B8] text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== SECTION 14: RELATED TOOLS ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-6 sm:p-14 text-center" glowColor="from-[#D4AF37]/10 via-[#8B5CF6]/5 to-[#10B981]/5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(212,175,55,0.3)]">
                <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" />
              </div>
              <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-1px] font-black mb-4">
                Explore More{" "}
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent">
                  Love Tools
                </span>
              </h2>
              <p className="text-[#94A3B8] text-sm sm:text-base max-w-6xl mx-auto mb-8">
                Discover more relationship tools to explore your connection, check compatibility, and celebrate your unique love story.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                {[
                  { href: "/love-tools/relationship-compatibility-test", label: "Relationship Compatibility Test", icon: <Heart className="w-4 h-4" /> },
                  { href: "/love-tools/love-percentage-calculator", label: "Love Percentage Calculator", icon: <Star className="w-4 h-4" /> },
                  { href: "/love-tools/love-language-quiz", label: "Love Language Quiz", icon: <BookHeart className="w-4 h-4" /> },
                  { href: "/attachment-style-test", label: "Attachment Style Test", icon: <Brain className="w-4 h-4" /> },
                  { href: "/love-tools/red-flag-test", label: "Red Flag Test", icon: <AlertCircle className="w-4 h-4" /> },
                  { href: "/love-tools/green-flag-test", label: "Green Flag Test", icon: <CheckCircle2 className="w-4 h-4" /> },
                  { href: "/love-tools/soulmate-calculator", label: "Soulmate Calculator", icon: <Gem className="w-4 h-4" /> },
                  { href: "/love-tools/zodiac-compatibility-calculator", label: "Zodiac Compatibility", icon: <Compass className="w-4 h-4" /> },
                  { href: "/love-tools/crush-compatibility-test", label: "Crush Compatibility Test", icon: <Flame className="w-4 h-4" /> },
                  { href: "/love-tools/toxic-relationship-test", label: "Toxic Relationship Test", icon: <ShieldCheck className="w-4 h-4" /> },
                ].map((tool, i) => (
                  <a key={i} href={tool.href} className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 h-[48px] rounded-full border border-white/[0.12] text-white/70 font-bold text-xs sm:text-sm uppercase tracking-[0.06em] hover:bg-white/[0.06] hover:text-white hover:border-white/[0.2] transition-all duration-300">
                    {tool.icon}
                    {tool.label}
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== SECTION 15: CTA ========== */}
        <section className="relative px-4 sm:px-6 lg:px-10 py-8 sm:py-16">
          <div className="max-w-6xl mx-auto text-center">
            <GlassCard className="p-8 sm:p-14" glowColor="from-[#D4AF37]/15 via-[#8B5CF6]/10 to-[#10B981]/5">
              <Crown className="w-12 h-12 sm:w-16 sm:h-16 text-[#D4AF37] mx-auto mb-4" />
              <h2 className="text-[24px] sm:text-[36px] leading-tight tracking-[-1px] font-black mb-4">
                Ready to Build a{" "}
                <span className="bg-gradient-to-r from-[#D4AF37] via-[#8B5CF6] to-[#10B981] bg-clip-text text-transparent">
                  Stronger Marriage
                </span>
                ?
              </h2>
              <p className="text-[#94A3B8] text-sm sm:text-base max-w-6xl mx-auto mb-8">
                Understanding your compatibility is the first step toward building the marriage you've always dreamed of. Take the assessment, discover your strengths, and start meaningful conversations with your partner today.
              </p>
              <button
                onClick={() => { setShowQuiz(true); setResult(null); window.scrollTo({ top: 600, behavior: "smooth" }); }}
                className="inline-flex items-center justify-center gap-3 px-10 h-[56px] rounded-full bg-gradient-to-r from-[#D4AF37] to-[#8B5CF6] text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
              >
                <Heart className="w-4 h-4" />
                Start Your Assessment
              </button>
            </GlassCard>
          </div>
        </section>

        <SectionDivider />
      </main>

      {/* ---------- GLOBAL STYLES ---------- */}
      <style jsx global>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-12px) rotate(3deg); }
          50% { transform: translateY(-20px) rotate(0deg); }
          75% { transform: translateY(-8px) rotate(-3deg); }
        }
        @keyframes float-slow-delay {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-16px) rotate(-4deg); }
          50% { transform: translateY(-24px) rotate(0deg); }
          75% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        @keyframes pulse-slow-delay {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.08); }
        }
        .animate-float { animation: float-slow 8s ease-in-out infinite; }
        .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
        .animate-float-slow-delay { animation: float-slow-delay 12s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}