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
  Link as LinkIcon,
  BarChart3,
  Brain,
  HandHeart,
  Infinity,
  Compass,
  Calendar,
  Sunrise,
  Moon,
  Sun,
  CloudMoon,
  TreePine,
  Droplets,
  Timer,
  PartyPopper,
  Music,
  Camera,
  Instagram,
  MessageSquare,
  HeartHandshake,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- DATE MATH HELPERS ---------- */
function getDateDiff(startDate: Date, endDate: Date = new Date()) {
  const diffMs = endDate.getTime() - startDate.getTime();
  if (diffMs < 0) return null;
  
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth());
  const totalYears = endDate.getFullYear() - startDate.getFullYear();
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const totalMinutes = Math.floor(diffMs / (1000 * 60));

  return { totalDays, totalWeeks, totalMonths, totalYears, totalHours, totalMinutes, diffMs };
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { 
    month: "long", 
    day: "numeric", 
    year: "numeric" 
  });
}

/* ---------- MILESTONE DATA ---------- */
interface Milestone {
  days: number;
  label: string;
  emoji: string;
}

const MILESTONES: Milestone[] = [
  { days: 1, label: "First Day", emoji: "💋" },
  { days: 7, label: "One Week", emoji: "✨" },
  { days: 14, label: "Two Weeks", emoji: "💕" },
  { days: 30, label: "One Month", emoji: "🌙" },
  { days: 60, label: "Two Months", emoji: "🌟" },
  { days: 100, label: "100 Days", emoji: "💫" },
  { days: 182, label: "6 Months", emoji: "❤️" },
  { days: 365, label: "One Year", emoji: "🎉" },
  { days: 500, label: "500 Days", emoji: "💖" },
  { days: 730, label: "2 Years", emoji: "🎊" },
  { days: 1000, label: "1000 Days", emoji: "👑" },
  { days: 1095, label: "3 Years", emoji: "💎" },
  { days: 1460, label: "4 Years", emoji: "💍" },
  { days: 1500, label: "1500 Days", emoji: "🌟" },
  { days: 1825, label: "5 Years", emoji: "🥂" },
  { days: 2000, label: "2000 Days", emoji: "🔥" },
  { days: 2555, label: "7 Years", emoji: "💞" },
  { days: 3000, label: "3000 Days", emoji: "💗" },
  { days: 3650, label: "10 Years", emoji: "🏆" },
];

function getAchievedMilestones(totalDays: number): Milestone[] {
  return MILESTONES.filter(m => totalDays >= m.days);
}

function getNextMilestone(totalDays: number): Milestone | null {
  return MILESTONES.find(m => totalDays < m.days) || null;
}

/* ---------- FUN FACTS ---------- */
interface FunFact {
  icon: ReactNode;
  label: string;
  getValue: (days: number) => string;
  emoji?: string;
}

const FUN_FACTS: FunFact[] = [
  {
    icon: <Sunrise className="w-5 h-5 sm:w-6 sm:h-6" />,
    label: "Sunrises Together",
    emoji: "🌅",
    getValue: (days) => `${days.toLocaleString()} beautiful sunrises`,
  },
  {
    icon: <CloudMoon className="w-5 h-5 sm:w-6 sm:h-6" />,
    label: "Full Moons Together",
    emoji: "🌕",
    getValue: (days) => `${Math.floor(days / 29.5)} full moons`,
  },
  {
    icon: <TreePine className="w-5 h-5 sm:w-6 sm:h-6" />,
    label: "Seasons Together",
    emoji: "🍂",
    getValue: (days) => `${Math.floor(days / 91.25)} seasons`,
  },
  {
    icon: <Sun className="w-5 h-5 sm:w-6 sm:h-6" />,
    label: "Weekends Together",
    emoji: "🎉",
    getValue: (days) => `Approximately ${Math.floor(days / 7)} weekends`,
  },
  {
    icon: <Heart className="w-5 h-5 sm:w-6 sm:h-6" />,
    label: "Heartbeats Shared",
    emoji: "💓",
    getValue: (days) => `${(days * 115200).toLocaleString()} heartbeats`,
  },
  {
    icon: <Timer className="w-5 h-5 sm:w-6 sm:h-6" />,
    label: "Moments Cherished",
    emoji: "⏰",
    getValue: (days) => `${(days * 1440).toLocaleString()} minutes of love`,
  },
];

/* ---------- FLOATING ELEMENTS ---------- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>
    {icon}
  </div>
);

/* ---------- GLASS CARD ---------- */
function GlassCard({
  children,
  className = "",
  glowColor = "from-rose-500/10 via-pink-500/5 to-transparent",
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
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br ${glowColor} blur-[100px] rounded-full pointer-events-none`} />
    </div>
  );
}

/* ---------- ANIMATED COUNTER ---------- */
function AnimatedCounter({ 
  value, 
  suffix = "", 
  duration = 2000,
  className = "",
}: { 
  value: number; 
  suffix?: string; 
  duration?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;
    setHasAnimated(true);
    let start = 0;
    const end = value;
    const step = Math.max(1, Math.ceil(end / 60));
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(interval);
      }
      setDisplay(start);
    }, duration / (end / step));
    return () => clearInterval(interval);
  }, [value, duration, hasAnimated]);

  return (
    <span className={className}>
      {display.toLocaleString()}{suffix}
    </span>
  );
}

/* ---------- PROGRESS RING ---------- */
function ProgressRing({ 
  percentage, 
  size = 120, 
  strokeWidth = 8, 
  color = "#FF4D8D",
  label,
  sublabel,
}: { 
  percentage: number; 
  size?: number; 
  strokeWidth?: number; 
  color?: string;
  label?: string;
  sublabel?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(circumference - (percentage / 100) * circumference);
    }, 500);
    return () => clearTimeout(timer);
  }, [percentage, circumference]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={`ringGrad-${color.replace("#", "")}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#A855F7" />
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
          stroke={`url(#ringGrad-${color.replace("#", "")})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-[2000ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <span className="text-[11px] sm:text-sm font-black text-white">{label}</span>
        )}
        {sublabel && (
          <span className="text-[8px] sm:text-[10px] text-white/50 font-medium">{sublabel}</span>
        )}
      </div>
    </div>
  );
}

/* ---------- TIMELINE ITEM ---------- */
function TimelineItem({ 
  emoji, 
  title, 
  date, 
  isActive,
  isLast,
}: { 
  emoji: string; 
  title: string; 
  date: string; 
  isActive?: boolean;
  isLast?: boolean;
}) {
  return (
    <div className="relative flex gap-4 sm:gap-6 pb-8 sm:pb-10">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[18px] sm:left-[23px] top-10 bottom-0 w-[1px] bg-gradient-to-b from-rose-500/40 via-purple-500/20 to-transparent" />
      )}
      {/* Icon */}
      <div className={`relative z-10 flex-shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-lg sm:text-xl ${
        isActive 
          ? "bg-gradient-to-br from-rose-500 to-purple-600 shadow-[0_0_30px_rgba(255,77,141,0.3)]" 
          : "bg-white/[0.06] border border-white/[0.08]"
      }`}>
        <span>{emoji}</span>
      </div>
      {/* Content */}
      <div className="flex-1 min-w-0 pt-1">
        <h4 className={`text-sm sm:text-base font-bold ${isActive ? "text-white" : "text-white/60"}`}>
          {title}
        </h4>
        <p className="text-[11px] sm:text-xs text-white/40 mt-0.5">{date}</p>
      </div>
    </div>
  );
}

/* ---------- MILESTONE BADGE ---------- */
function MilestoneBadge({ 
  emoji, 
  label, 
  sublabel, 
  achieved 
}: { 
  emoji: string; 
  label: string; 
  sublabel: string; 
  achieved: boolean;
}) {
  return (
    <div className={`relative rounded-xl sm:rounded-2xl p-3 sm:p-5 text-center transition-all duration-500 ${
      achieved 
        ? "bg-gradient-to-b from-rose-500/15 to-purple-500/5 border border-rose-500/20" 
        : "bg-white/[0.02] border border-white/[0.06] opacity-50"
    }`}>
      <div className={`text-2xl sm:text-3xl mb-1 sm:mb-2 ${achieved ? "animate-pulse" : ""}`}>
        {emoji}
      </div>
      <h4 className={`text-[11px] sm:text-sm font-bold ${achieved ? "text-white" : "text-white/50"}`}>
        {sublabel}
      </h4>
      <p className={`text-[9px] sm:text-[10px] mt-0.5 ${
        achieved ? "text-rose-400/70" : "text-white/30"
      }`}>
        {label}
      </p>
      {achieved && (
        <div className="mt-1.5 sm:mt-2 inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-emerald-400">
          <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          Achieved
        </div>
      )}
    </div>
  );
}

/* ---------- ROMANTIC FACT CARD ---------- */
function RomanticFactCard({ icon, label, value, emoji }: { icon: ReactNode; label: string; value: string; emoji?: string }) {
  return (
    <div className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.03] transition-all duration-300">
      <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-300">
          {icon}
        </div>
        <div>
          <p className="text-[11px] sm:text-xs font-bold text-rose-400">{emoji} {label}</p>
        </div>
      </div>
      <p className="text-[15px] sm:text-lg font-bold text-white/90 leading-tight">{value}</p>
    </div>
  );
}

/* ---------- FAQ DATA ---------- */
const FAQ_DATA = [
  { 
    q: "When should I celebrate my first kiss anniversary?", 
    a: "Every year on the date of your first kiss. The First Kiss Calculator helps you track exactly how many days, weeks, months, and years have passed since that magical moment. Many couples celebrate this as a special romantic milestone alongside their relationship anniversary. Whether it's been 100 days or 10 years, every milestone is worth celebrating." 
  },
  { 
    q: "How does the calculator work?", 
    a: "The calculator measures the exact time difference between today and your selected first kiss date. It calculates the precise number of days, weeks, months, years, hours, and minutes that have passed. The calculator also identifies romantic milestones achieved along your journey and shows you the next milestone approaching. All calculations update in real-time." 
  },
  { 
    q: "Can I calculate future milestones?", 
    a: "Yes! The First Kiss Calculator automatically shows you your next upcoming milestone and how many days remain until you reach it. For example, if you're at 1,280 days, it will show you the countdown to 1,500 days. This makes it exciting to look forward to your next celebration together." 
  },
  { 
    q: "Is the calculator free?", 
    a: "Absolutely! The First Kiss Calculator is completely free to use. There are no hidden charges, no subscriptions, and no sign-ups required. Simply enter your first kiss date and optional names to discover your romantic journey timeline. Share your beautiful results with your partner." 
  },
  { 
    q: "Can I share my results?", 
    a: "Yes! You can share your first kiss journey on WhatsApp, Instagram, Facebook, X (Twitter), or copy the link to share anywhere. The share feature includes a beautifully formatted message with your days count and a link to calculate your own journey. It's perfect for anniversary posts and romantic social media moments." 
  },
  { 
    q: "Does the calculator store my information?", 
    a: "No. The First Kiss Calculator runs entirely in your browser. Your date, names, and results are never stored on any server or sent anywhere. The calculation happens locally on your device, ensuring your private romantic memories stay completely private." 
  },
  { 
    q: "Can I use it if I don't remember the exact date?", 
    a: "While the calculator works best with an exact date, you can still use an approximate date if you're close to knowing it. Even an estimated date can give you a beautiful perspective on your journey together. The romantic timeline and milestones will still provide meaningful insights." 
  },
];

/* ---------- MAIN PAGE ---------- */
export default function FirstKissCalculatorPage() {
  const [kissDate, setKissDate] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [yourName, setYourName] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [dateDiff, setDateDiff] = useState<{
    totalDays: number;
    totalWeeks: number;
    totalMonths: number;
    totalYears: number;
    totalHours: number;
    totalMinutes: number;
    diffMs: number;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [kissDateFormatted, setKissDateFormatted] = useState("");

  const resultRef = useRef<HTMLDivElement>(null);

  const handleCalculate = () => {
    if (!kissDate) return;
    
    const parsed = new Date(kissDate);
    if (isNaN(parsed.getTime())) return;

    setIsCalculating(true);
    setShowResult(false);

    setTimeout(() => {
      const diff = getDateDiff(parsed);
      if (diff) {
        setDateDiff(diff);
        setKissDateFormatted(formatDate(parsed));
      }
      setIsCalculating(false);
      setShowResult(true);

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 2500);
  };

  const resetCalculator = () => {
    setKissDate("");
    setPartnerName("");
    setYourName("");
    setDateDiff(null);
    setIsCalculating(false);
    setShowResult(false);
  };

  const shareResult = async (platform?: string) => {
    if (!dateDiff) return;
    const nameStr = partnerName || yourName ? `\n${yourName || "Me"} 💋 ${partnerName || "My Love"}\n` : "\n";
    const shareText = `💋 LOVEVERSE 💋\n\nFirst Kiss Calculator${nameStr}${dateDiff.totalDays.toLocaleString()} Days Since Our First Kiss ❤️\n\nCalculate your journey at myloveverse.com`;

    const url = "https://myloveverse.com/love-tools/first-kiss-calculator";

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText + "\n\n" + url)}`, "_blank");
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(shareText)}&u=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "twitter" || platform === "x") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`, "_blank");
    } else if (platform === "instagram") {
      window.open(`https://instagram.com`, "_blank");
    } else {
      try {
        await navigator.clipboard.writeText(shareText + "\n\n" + url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const achievedMilestones = dateDiff ? getAchievedMilestones(dateDiff.totalDays) : [];
  const nextMilestone = dateDiff ? getNextMilestone(dateDiff.totalDays) : null;
  const nextMilestoneProgress = dateDiff && nextMilestone 
    ? Math.round((dateDiff.totalDays / nextMilestone.days) * 100) 
    : 0;
  const daysUntilNextMilestone = dateDiff && nextMilestone 
    ? nextMilestone.days - dateDiff.totalDays 
    : 0;

  return (
    <>
      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "First Kiss Calculator",
            applicationCategory: "LifestyleApplication",
            operatingSystem: "Web",
            description:
              "Calculate how many days, weeks, months and years have passed since your first kiss. Celebrate romantic milestones and discover meaningful relationship memories.",
            url: "https://myloveverse.com/love-tools/first-kiss-calculator",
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
              { "@type": "ListItem", position: 3, name: "First Kiss Calculator", item: "https://myloveverse.com/love-tools/first-kiss-calculator" },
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
            name: "How to Use the First Kiss Calculator",
            description: "Follow these steps to calculate your relationship milestones from your first kiss.",
            step: [
              { "@type": "HowToStep", position: 1, name: "Select Your First Kiss Date", text: "Choose the date of your first kiss using the date picker." },
              { "@type": "HowToStep", position: 2, name: "Enter Names (Optional)", text: "Add your name and your partner's name for a personalized experience." },
              { "@type": "HowToStep", position: 3, name: "Calculate Your Journey", text: "Click the Reveal My Kiss Timeline button to see your results." },
              { "@type": "HowToStep", position: 4, name: "Share Your Milestones", text: "Share your romantic journey on social media or save your memory capsule." },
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
      
      <main className="relative overflow-hidden min-h-screen text-white" style={{ background: "radial-gradient(circle at top,#050816 0%,#0F172A 35%,#020617 100%)" }}>
        {/* ========== FLOATING ELEMENTS BG ========== */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <FloatingElement icon={<span className="text-base sm:text-lg">❤️</span>} className="top-[5%] left-[4%] animate-float-slow" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💋</span>} className="top-[8%] right-[7%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">✨</span>} className="top-[15%] left-[18%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💕</span>} className="top-[22%] right-[3%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">🌙</span>} className="top-[30%] left-[8%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💖</span>} className="top-[38%] right-[12%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">🌟</span>} className="top-[45%] left-[3%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💫</span>} className="top-[52%] right-[5%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💗</span>} className="top-[60%] left-[15%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">✨</span>} className="top-[68%] right-[18%] animate-float-slow hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💋</span>} className="top-[75%] left-[5%] animate-float-slow-delay hidden sm:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">❤️</span>} className="top-[82%] right-[8%] animate-float-slow hidden md:block" />
          <FloatingElement icon={<span className="text-base sm:text-lg">💕</span>} className="top-[90%] left-[12%] animate-float-slow hidden sm:block" />
        </div>

        {/* Gradient Blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-rose-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-purple-500/8 blur-[120px] sm:blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" />
        <div className="absolute top-[30%] left-[35%] w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-amber-500/5 blur-[100px] sm:blur-[150px] rounded-full animate-pulse-slow pointer-events-none" />

        {/* ========== HERO SECTION ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-28 pb-2 sm:pb-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12 items-center">
              {/* LEFT - Text */}
              <div className="text-center lg:text-left">
                <div className="mb-4 sm:mb-8 inline-flex">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-rose-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                    <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-rose-300/50" />
                    Free Kiss Calculator
                  </div>
                </div>

                <h1 className="text-[34px] xs:text-[38px] sm:text-[64px] lg:text-[78px] xl:text-[86px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.85] mb-4 sm:mb-6">
                  <span className="bg-gradient-to-r from-white via-rose-100 to-white bg-clip-text text-transparent">
                    First Kiss
                  </span>
                  <span className="block bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent mt-1 sm:mt-2">
                    Calculator 💋
                  </span>
                </h1>

                <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-xl font-medium mb-6 sm:mb-8">
                  Find out exactly how many days, weeks, months and years have passed since your unforgettable first kiss.
                </p>

                {/* Trust Row */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-6 text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                    100% Free
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" />
                    Instant Results
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4 text-rose-400" />
                    Shareable Milestones
                  </span>
                  <span className="inline-flex items-center gap-1.5 sm:gap-2">
                    <Smartphone className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                    Mobile Friendly
                  </span>
                </div>
              </div>

              {/* RIGHT - Calculator Card */}
              <div className="max-w-md mx-auto lg:mx-0 lg:ml-auto w-full">
                <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.01] backdrop-blur-2xl p-5 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                  <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                    <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 via-white/10 to-transparent" />
                  </div>
                  <div className="absolute top-[-40%] left-[-20%] w-[120px] sm:w-[200px] h-[120px] sm:h-[200px] bg-rose-500/20 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                  <div className="absolute bottom-[-30%] right-[-20%] w-[100px] sm:w-[180px] h-[100px] sm:h-[180px] bg-purple-500/15 blur-[50px] sm:blur-[80px] rounded-full pointer-events-none" />
                  <div className="relative z-[2]">
                    <p className="text-white/40 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      ━━━━━━━━━━━━━━━━━━━
                    </p>

                    <div className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
                      <span className="text-2xl sm:text-3xl">💋</span>
                    </div>

                    <div className="text-amber-300/60 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 sm:mb-6">
                      Calculate Your Kiss Journey
                    </div>

                    {/* INPUTS */}
                    <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                      <div>
                        <label className="block text-left text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">
                          First Kiss Date <span className="text-rose-400">*</span>
                        </label>
                        <input
                          type="date"
                          value={kissDate}
                          onChange={(e) => setKissDate(e.target.value)}
                          max={new Date().toISOString().split("T")[0]}
                          className="w-full px-4 sm:px-5 h-[44px] sm:h-[52px] rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white text-sm sm:text-base font-medium focus:outline-none focus:border-rose-400/40 focus:bg-white/[0.06] transition-all duration-300 [color-scheme:dark]"
                          disabled={isCalculating}
                        />
                      </div>
                      <div>
                        <label className="block text-left text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">
                          Partner Name <span className="text-white/30">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          value={partnerName}
                          onChange={(e) => setPartnerName(e.target.value)}
                          placeholder="e.g. Emma"
                          className="w-full px-4 sm:px-5 h-[44px] sm:h-[52px] rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white text-sm sm:text-base font-medium placeholder:text-white/20 focus:outline-none focus:border-rose-400/40 focus:bg-white/[0.06] transition-all duration-300"
                          disabled={isCalculating}
                        />
                      </div>
                      <div>
                        <label className="block text-left text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1 sm:mb-2">
                          Your Name <span className="text-white/30">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          value={yourName}
                          onChange={(e) => setYourName(e.target.value)}
                          placeholder="e.g. John"
                          className="w-full px-4 sm:px-5 h-[44px] sm:h-[52px] rounded-xl sm:rounded-2xl bg-white/[0.04] border border-white/[0.08] text-white text-sm sm:text-base font-medium placeholder:text-white/20 focus:outline-none focus:border-rose-400/40 focus:bg-white/[0.06] transition-all duration-300"
                          disabled={isCalculating}
                        />
                      </div>
                    </div>

                    {/* BUTTON */}
                    <button
                      onClick={handleCalculate}
                      disabled={isCalculating || !kissDate}
                      className="w-full inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 h-[48px] sm:h-[56px] rounded-full bg-gradient-to-r from-rose-600 to-purple-600 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(255,77,141,0.25)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {isCalculating ? (
                        <>
                          <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Calculating Your Journey...
                        </>
                      ) : (
                        <>
                          <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                          Reveal My Kiss Timeline
                        </>
                      )}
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

        {/* ========== RESULTS SECTION ========== */}
        {showResult && dateDiff && (
          <section ref={resultRef} className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
              <GlassCard className="p-4 sm:p-14">
                {/* Names Display */}
                {(yourName || partnerName) && (
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-2 sm:gap-4 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-white/[0.04] border border-white/[0.08]">
                      <span className="text-sm sm:text-lg font-bold text-white/80">{yourName || "You"}</span>
                      <span className="text-lg sm:text-xl">💋</span>
                      <span className="text-sm sm:text-lg font-bold text-white/80">{partnerName || "Your Love"}</span>
                    </div>
                  </div>
                )}

                {/* Main Counter */}
                <div className="text-center mb-8 sm:mb-12">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                    Since Your First Kiss 💋
                  </div>
                  
                  <div className="relative mb-3 sm:mb-4">
                    <AnimatedCounter 
                      value={dateDiff.totalDays} 
                      suffix="" 
                      className="text-[64px] sm:text-[120px] font-black leading-none bg-gradient-to-b from-white via-rose-200 to-purple-300 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,77,141,0.3)]"
                    />
                    <div className="text-lg sm:text-2xl font-bold text-white/40 tracking-wider mt-1">
                      Days
                    </div>
                  </div>

                  <p className="text-white/60 text-sm sm:text-base font-medium mt-2">
                    Since {kissDateFormatted}
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4 mb-8 sm:mb-12">
                  {[
                    { label: "Years", value: dateDiff.totalYears, emoji: "📅" },
                    { label: "Months", value: dateDiff.totalMonths, emoji: "🌙" },
                    { label: "Weeks", value: dateDiff.totalWeeks, emoji: "📆" },
                    { label: "Hours", value: dateDiff.totalHours, emoji: "⏰" },
                    { label: "Minutes", value: dateDiff.totalMinutes, emoji: "⏱️" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-3 sm:p-5 text-center hover:bg-white/[0.03] transition-all duration-300">
                      <div className="text-lg sm:text-2xl mb-1">{stat.emoji}</div>
                      <div className="text-[18px] sm:text-[28px] font-black bg-gradient-to-b from-white to-rose-200 bg-clip-text text-transparent">
                        {stat.value < 100000 ? stat.value.toLocaleString() : `${(stat.value / 1000).toFixed(1)}K`}
                      </div>
                      <div className="text-[10px] sm:text-xs text-white/40 font-bold uppercase tracking-wider mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Love Journey Timeline */}
                <div className="mb-8 sm:mb-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <BookHeart className="w-3 h-3 sm:w-4 sm:h-4" />
                      Love Journey Timeline
                    </div>
                  </div>
                  <div className="max-w-xl mx-auto">
                    <TimelineItem 
                      emoji="💋" 
                      title="First Kiss" 
                      date={kissDateFormatted} 
                      isActive 
                    />
                    {dateDiff.totalDays >= 100 && (
                      <TimelineItem 
                        emoji="✨" 
                        title="100 Days Together" 
                        date={`${Math.floor(dateDiff.totalDays / 100) * 100} Day Milestone`} 
                        isActive 
                      />
                    )}
                    {dateDiff.totalDays >= 182 && (
                      <TimelineItem 
                        emoji="💕" 
                        title="6 Months Together" 
                        date="Half Year Milestone" 
                        isActive 
                      />
                    )}
                    {dateDiff.totalDays >= 365 && (
                      <TimelineItem 
                        emoji="❤️" 
                        title="1 Year Anniversary" 
                        date={`${dateDiff.totalYears} Year${dateDiff.totalYears > 1 ? "s" : ""} Together`} 
                        isActive 
                      />
                    )}
                    <TimelineItem 
                      emoji="🌟" 
                      title="Current Relationship Journey" 
                      date={`${dateDiff.totalDays.toLocaleString()} Days of Love`} 
                      isActive 
                      isLast 
                    />
                  </div>
                </div>

                {/* Milestone Achievements */}
                <div className="mb-8 sm:mb-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <Crown className="w-3 h-3 sm:w-4 sm:h-4" />
                      Milestone Achievements
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
                    {MILESTONES.filter(m => m.days <= 3650).map((milestone) => (
                      <MilestoneBadge
                        key={milestone.days}
                        emoji={milestone.emoji}
                        label={milestone.label}
                        sublabel={`${milestone.days.toLocaleString()} Days`}
                        achieved={dateDiff.totalDays >= milestone.days}
                      />
                    ))}
                  </div>
                </div>

                {/* Next Milestone Countdown */}
                {nextMilestone && (
                  <div className="mb-8 sm:mb-12">
                    <div className="text-center mb-6 sm:mb-8">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Timer className="w-3 h-3 sm:w-4 sm:h-4" />
                        Next Milestone Countdown
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="text-3xl sm:text-4xl mb-3">
                        {nextMilestone.emoji}
                      </div>
                      <h3 className="text-xl sm:text-3xl font-black mb-1">
                        {nextMilestone.label}
                      </h3>
                      <p className="text-rose-400 font-bold text-sm sm:text-base mb-4">
                        {nextMilestone.days.toLocaleString()} Days
                      </p>
                      <ProgressRing
                        percentage={nextMilestoneProgress}
                        size={140}
                        color="#FF4D8D"
                        label={`${daysUntilNextMilestone}`}
                        sublabel="Days Remaining"
                      />
                    </div>
                  </div>
                )}

                {/* Memory Capsule */}
                <div className="mb-8 sm:mb-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <Gift className="w-3 h-3 sm:w-4 sm:h-4" />
                      Your Relationship Time Capsule
                    </div>
                  </div>
                  <div className="max-w-7xl mx-auto text-center bg-gradient-to-b from-rose-500/10 to-purple-500/5 border border-rose-500/20 rounded-2xl sm:rounded-3xl p-6 sm:p-10">
                    <div className="text-3xl sm:text-4xl mb-4">💝</div>
                    <p className="text-white/80 text-sm sm:text-lg font-medium leading-relaxed">
                      It's been <strong className="text-rose-300">{dateDiff.totalDays.toLocaleString()} days</strong> since your first kiss.
                    </p>
                    <p className="text-white/60 text-sm sm:text-base leading-relaxed mt-2">
                      During this time you've shared countless memories, conversations, laughs and moments together.
                    </p>
                    <p className="text-white/50 text-sm sm:text-base leading-relaxed mt-2">
                      Every relationship journey is unique, and your story continues to grow.
                    </p>
                    <button className="mt-4 sm:mt-6 inline-flex items-center gap-2 px-5 sm:px-8 h-[44px] sm:h-[52px] rounded-full bg-gradient-to-r from-rose-600 to-purple-600 text-white font-bold text-xs sm:text-sm hover:scale-[1.02] transition-all duration-300 shadow-[0_10px_30px_rgba(255,77,141,0.2)]">
                      <Heart className="w-4 h-4" />
                      Save This Memory
                    </button>
                  </div>
                </div>

                {/* Romantic Facts */}
                <div className="mb-8 sm:mb-12">
                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4" />
                      Romantic Facts
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {FUN_FACTS.map((fact, i) => (
                      <RomanticFactCard
                        key={i}
                        icon={fact.icon}
                        label={fact.label}
                        value={fact.getValue(dateDiff.totalDays)}
                        emoji={fact.emoji}
                      />
                    ))}
                  </div>
                </div>

                {/* Share Results */}
                <div className="text-center">
                  <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                    Share Your Journey
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm mb-4 sm:mb-6">
                    We've shared {dateDiff.totalDays.toLocaleString()} days since our first kiss ❤️
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                    <button
                      onClick={() => shareResult("whatsapp")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs sm:text-sm hover:bg-emerald-500/30 transition-all duration-300"
                    >
                      <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      WhatsApp
                    </button>
                    <button
                      onClick={() => shareResult("instagram")}
                      className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 h-[42px] sm:h-[48px] rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-300 font-bold text-xs sm:text-sm hover:bg-pink-500/30 transition-all duration-300"
                    >
                      <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Instagram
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
                          <LinkIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Copy Link
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Reset */}
                <div className="flex justify-center mt-6 sm:mt-8">
                  <button
                    onClick={resetCalculator}
                    className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Calculate Again
                  </button>
                </div>
              </GlassCard>
            </div>
          </section>
        )}

        {/* ========== SEO CONTENT 1 ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-rose-500/8 via-purple-500/5 to-transparent">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-6 sm:mb-10">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-rose-600 to-purple-600 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(255,77,141,0.3)]">
                    <HeartHandshake className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                    Why First Kiss Memories Are{" "}
                    <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent">
                      So Special
                    </span>
                  </h2>
                </div>
                <div className="space-y-4 sm:space-y-6 text-[13px] sm:text-[16px] leading-relaxed text-white/50 font-medium max-w-7xl mx-auto">
                  <p>
                    The first kiss is one of the most significant romantic milestones in any relationship. It's a moment that etches itself into our memory, often accompanied by a rush of emotions—nervousness, excitement, butterflies, and the feeling of something truly magical beginning. Research in relationship psychology suggests that the first kiss serves as a powerful bonding experience, releasing dopamine and oxytocin that create feelings of attachment and euphoria.
                  </p>
                  <p>
                    <strong className="text-white/70">Emotional significance of the first kiss</strong> goes beyond just a physical act. It represents vulnerability, trust, and the decision to take your connection to a deeper level. For many couples, the memory of their first kiss remains vivid for years, bringing back the same warmth and joy whenever they reminisce. Celebrating this milestone helps couples reconnect with the early magic of their relationship.
                  </p>
                  <p>
                    <strong className="text-white/70">Relationship milestones and memory formation</strong> play a crucial role in how couples bond. The first kiss often marks the transition from dating to a committed relationship. By tracking and celebrating this milestone, couples create a shared narrative that strengthens their emotional foundation. The First Kiss Calculator helps you honor this beautiful beginning and recognize how far your love has grown.
                  </p>
                  <p>
                    <strong className="text-white/70">Romantic bonding through milestone celebration</strong> is a powerful way to keep love alive. Whether you're celebrating 100 days, one year, or a decade since your first kiss, acknowledging these moments reinforces your commitment and creates opportunities for meaningful connection. Every anniversary of your first kiss is another chapter in your unique love story.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== SEO CONTENT 2 ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-purple-500/8 via-rose-500/5 to-amber-500/5">
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-6 sm:mb-10">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-purple-600 to-amber-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(168,85,247,0.3)]">
                    <Crown className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                    Relationship Milestones Worth{" "}
                    <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent">
                      Celebrating
                    </span>
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mb-6 sm:mb-8">
                  {[
                    { emoji: "💋", title: "First Kiss", desc: "The unforgettable moment that started it all. Your first kiss marks the beginning of your romantic journey and is a milestone worth commemorating forever." },
                    { emoji: "📅", title: "First Date", desc: "Where it all began. Whether it was a simple coffee or an elaborate evening, your first date is the foundation of your love story." },
                    { emoji: "✈️", title: "First Trip Together", desc: "Traveling together reveals compatibility and creates shared adventures. Your first trip is a major step in building your relationship." },
                    { emoji: "🎉", title: "First Anniversary", desc: "Celebrating one year together is a significant achievement that represents commitment, growth, and the decision to continue building a life together." },
                    { emoji: "🏠", title: "Moving In Together", desc: "Sharing a space is a beautiful step in deepening your partnership. It represents trust, compromise, and a shared vision for your future." },
                    { emoji: "💍", title: "Engagement", desc: "The promise of forever. Engagement marks your commitment to a shared future and is one of the most celebrated milestones in any relationship." },
                    { emoji: "🥂", title: "Marriage", desc: "The ultimate celebration of love and commitment. Your wedding day is the beautiful culmination of your journey and the beginning of your married life." },
                    { emoji: "👶", title: "Building a Family", desc: "Expanding your family through children, pets, or shared experiences creates new dimensions of love and deepens your bond in extraordinary ways." },
                  ].map((item, i) => (
                    <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 hover:bg-white/[0.03] transition-all duration-300">
                      <div className="flex items-start gap-3 sm:gap-4">
                        <span className="text-xl sm:text-2xl shrink-0">{item.emoji}</span>
                        <div>
                          <h3 className="text-[15px] sm:text-[20px] font-black text-white/90 mb-1 sm:mb-2">{item.title}</h3>
                          <p className="text-[12px] sm:text-sm text-white/50 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-[13px] sm:text-[16px] leading-relaxed text-white/50 font-medium max-w-7xl mx-auto text-center">
                  <strong className="text-white/70">Every relationship milestone</strong> is a thread in the beautiful tapestry of your love story. Whether you're celebrating your first kiss anniversary or your golden wedding anniversary, each moment matters. Use the First Kiss Calculator to track your journey and celebrate every beautiful step along the way. Your love story deserves to be remembered and cherished.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== FAQ ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14">
              <div className="text-center mb-6 sm:mb-10">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(251,191,36,0.2)]">
                  <MessageCircle className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  First Kiss Calculator{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent">
                    FAQs
                  </span>
                </h2>
              </div>
              <div className="max-w-7xl mx-auto space-y-2 sm:space-y-3">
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
                        className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-rose-400 transition-transform duration-300 ${
                          openFaq === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        openFaq === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="px-3 sm:px-6 pb-3 sm:pb-6">
                        <p className="text-[12px] sm:text-sm text-white/50 leading-relaxed">{faq.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== RELATED TOOLS ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  More{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-rose-300 to-purple-300 bg-clip-text text-transparent">
                    Love Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[16px] max-w-xl mx-auto font-medium">
                  Explore more ways to celebrate your relationship
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {[
                  { href: "/love-tools/love-percentage-calculator", emoji: "💖", title: "Love Percentage Calculator", desc: "Calculate your love compatibility score", gradient: "from-rose-500 to-pink-500" },
                  { href: "/love-tools/anniversary-events-calculator", emoji: "🎂", title: "Anniversary Calculator", desc: "Track all your relationship milestones", gradient: "from-amber-500 to-orange-500" },
                  { href: "/love-tools/soulmate-calculator", emoji: "💕", title: "Soulmate Calculator", desc: "Discover your soulmate connection", gradient: "from-pink-500 to-rose-500" },
                  { href: "/love-tools/zodiac-compatibility-calculator", emoji: "✨", title: "Zodiac Compatibility Calculator", desc: "Explore astrological love matches", gradient: "from-indigo-500 to-purple-500" },
                  { href: "/love-tools/relationship-compatibility-test", emoji: "💑", title: "Relationship Compatibility Test", desc: "Deep relationship analysis", gradient: "from-violet-500 to-purple-500" },
                  { href: "/love-tools/love-language-quiz", emoji: "💬", title: "Love Language Quiz", desc: "Discover your love language", gradient: "from-rose-400 to-orange-400" },
                  { href: "/love-tools/red-flag-test", emoji: "🚩", title: "Red Flag Test", desc: "Identify warning signs", gradient: "from-rose-500 to-pink-500" },
                  { href: "/love-tools/crush-compatibility-test", emoji: "🔥", title: "Crush Compatibility Test", desc: "Is your crush the one?", gradient: "from-pink-500 to-rose-500" },
                ].map((tool, i) => (
                  <Link
                    key={i}
                    href={tool.href}
                    className="group rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] p-4 sm:p-6 transition-all duration-300 hover:bg-white/[0.03] hover:-translate-y-1"
                  >
                    <span className="text-2xl sm:text-3xl block mb-2 sm:mb-3">{tool.emoji}</span>
                    <h3 className="text-[13px] sm:text-base font-bold text-white/80 group-hover:text-white transition-colors mb-1 sm:mb-2">{tool.title}</h3>
                    <p className="text-[10px] sm:text-xs text-white/40 leading-snug">{tool.desc}</p>
                    <div className={`mt-2 sm:mt-3 inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-gradient-to-r ${tool.gradient} bg-clip-text text-transparent`}>
                      Explore <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={2.5} />
                    </div>
                  </Link>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ========== CTA ========== */}
        <section className="relative px-3 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[40px] bg-gradient-to-br from-rose-900/40 via-purple-900/30 to-rose-900/40 border border-rose-500/10 p-8 sm:p-16 text-center">
              <div className="absolute -top-20 -right-20 w-60 h-60 sm:w-80 sm:h-80 bg-rose-500/5 blur-[120px] rounded-full" />
              <div className="absolute -bottom-20 -left-20 w-60 h-60 sm:w-80 sm:h-80 bg-purple-500/5 blur-[120px] rounded-full" />
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-3 sm:mb-4">
                  Start Your Love Journey
                </h2>
                <p className="text-white/50 text-xs sm:text-sm font-medium mb-6 sm:mb-8 max-w-xl mx-auto">
                  Your first kiss was just the beginning. Track every beautiful milestone and celebrate your unique love story.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  <Link
                    href="/love-tools/love-percentage-calculator"
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-purple-500 px-5 py-3 sm:px-8 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-white transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,77,141,0.3)]"
                  >
                    Love Percentage Calculator <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                  </Link>
                  <Link
                    href="/love-tools"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 sm:px-8 sm:py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl transition-all duration-500 hover:bg-white/10 hover:text-white hover:scale-105"
                  >
                    All Love Tools <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}