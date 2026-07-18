"use client";

import dynamic from 'next/dynamic';
import { useState, useRef, useEffect, useMemo, useCallback, type ReactNode } from "react";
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
  Infinity,
  Clock,
  MapPin,
  Sun,
  Moon,
  CalendarHeart,
  Gift,
  Crown,
  Diamond,
  CheckCircle2,
  AlertCircle,
  PartyPopper,
  BookHeart,
  Copy,
  Check,
  ArrowUp,
  Menu,
  X,
  Award,
  Zap,
  Users,
  Target,
} from "lucide-react";
import SectionDivider from "@/components/common/SectionDivider";

/* ================================================================
   ZODIAC DATA
   ================================================================ */
const ZODIAC_SIGNS = {
  ARIES: { symbol: "♈", name: "Aries", element: "Fire", dates: "Mar 21 – Apr 19", color: "#FF4D4D" },
  TAURUS: { symbol: "♉", name: "Taurus", element: "Earth", dates: "Apr 20 – May 20", color: "#5C8A5C" },
  GEMINI: { symbol: "♊", name: "Gemini", element: "Air", dates: "May 21 – Jun 20", color: "#FFCC00" },
  CANCER: { symbol: "♋", name: "Cancer", element: "Water", dates: "Jun 21 – Jul 22", color: "#4DC4C4" },
  LEO: { symbol: "♌", name: "Leo", element: "Fire", dates: "Jul 23 – Aug 22", color: "#FF8C00" },
  VIRGO: { symbol: "♍", name: "Virgo", element: "Earth", dates: "Aug 23 – Sep 22", color: "#8B7355" },
  LIBRA: { symbol: "♎", name: "Libra", element: "Air", dates: "Sep 23 – Oct 22", color: "#FF69B4" },
  SCORPIO: { symbol: "♏", name: "Scorpio", element: "Water", dates: "Oct 23 – Nov 21", color: "#8B0000" },
  SAGITTARIUS: { symbol: "♐", name: "Sagittarius", element: "Fire", dates: "Nov 22 – Dec 21", color: "#9B59B6" },
  CAPRICORN: { symbol: "♑", name: "Capricorn", element: "Earth", dates: "Dec 22 – Jan 19", color: "#2C3E50" },
  AQUARIUS: { symbol: "♒", name: "Aquarius", element: "Air", dates: "Jan 20 – Feb 18", color: "#00CED1" },
  PISCES: { symbol: "♓", name: "Pisces", element: "Water", dates: "Feb 19 – Mar 20", color: "#4169E1" },
} as const;

type ZodiacKey = keyof typeof ZODIAC_SIGNS;

/* ----- Moon Sign lookup (simplified by birth hour) ----- */
const MOON_SIGNS: Record<string, ZodiacKey> = {
  "00-02": "CANCER",
  "02-04": "LEO",
  "04-06": "VIRGO",
  "06-08": "LIBRA",
  "08-10": "SCORPIO",
  "10-12": "SAGITTARIUS",
  "12-14": "CAPRICORN",
  "14-16": "AQUARIUS",
  "16-18": "PISCES",
  "18-20": "ARIES",
  "20-22": "TAURUS",
  "22-24": "GEMINI",
};

/* ----- Rising Sign lookup (simplified by birth hour) ----- */
const RISING_SIGNS: Record<string, ZodiacKey> = {
  "00-02": "ARIES",
  "02-04": "TAURUS",
  "04-06": "GEMINI",
  "06-08": "CANCER",
  "08-10": "LEO",
  "10-12": "VIRGO",
  "12-14": "LIBRA",
  "14-16": "SCORPIO",
  "16-18": "SAGITTARIUS",
  "18-20": "CAPRICORN",
  "20-22": "AQUARIUS",
  "22-24": "PISCES",
};

/* ----- Get Sun Sign from date ----- */
function getSunSign(month: number, day: number): ZodiacKey {
  const m = month;
  const d = day;
  if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return "ARIES";
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return "TAURUS";
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return "GEMINI";
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return "CANCER";
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return "LEO";
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return "VIRGO";
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return "LIBRA";
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return "SCORPIO";
  if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return "SAGITTARIUS";
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return "CAPRICORN";
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return "AQUARIUS";
  return "PISCES";
}

function getMoonSign(h: number): ZodiacKey {
  if (h >= 0 && h < 2) return "CANCER";
  if (h >= 2 && h < 4) return "LEO";
  if (h >= 4 && h < 6) return "VIRGO";
  if (h >= 6 && h < 8) return "LIBRA";
  if (h >= 8 && h < 10) return "SCORPIO";
  if (h >= 10 && h < 12) return "SAGITTARIUS";
  if (h >= 12 && h < 14) return "CAPRICORN";
  if (h >= 14 && h < 16) return "AQUARIUS";
  if (h >= 16 && h < 18) return "PISCES";
  if (h >= 18 && h < 20) return "ARIES";
  if (h >= 20 && h < 22) return "TAURUS";
  return "GEMINI";
}

function getRisingSign(h: number): ZodiacKey {
  if (h >= 0 && h < 2) return "ARIES";
  if (h >= 2 && h < 4) return "TAURUS";
  if (h >= 4 && h < 6) return "GEMINI";
  if (h >= 6 && h < 8) return "CANCER";
  if (h >= 8 && h < 10) return "LEO";
  if (h >= 10 && h < 12) return "VIRGO";
  if (h >= 12 && h < 14) return "LIBRA";
  if (h >= 14 && h < 16) return "SCORPIO";
  if (h >= 16 && h < 18) return "SAGITTARIUS";
  if (h >= 18 && h < 20) return "CAPRICORN";
  if (h >= 20 && h < 22) return "AQUARIUS";
  return "PISCES";
}

/* ----- Compatibility Scores ----- */
function getZodiacCompatibility(z1: ZodiacKey, z2: ZodiacKey) {
  const pairs: Record<string, { overall: number; romance: number; trust: number; communication: number; passion: number; marriage: number; strengths: string[]; challenges: string[] }> = {
    "LEO+LIBRA": { overall: 94, romance: 95, trust: 91, communication: 97, passion: 99, marriage: 92, strengths: ["Strong emotional attraction", "Natural communication", "Shared life goals", "High marriage compatibility"], challenges: ["Occasional stubbornness", "Different decision styles"] },
    "ARIES+LEO": { overall: 96, romance: 98, trust: 94, communication: 95, passion: 99, marriage: 93, strengths: ["Explosive chemistry", "Shared adventurous spirit", "Mutual admiration", "Incredible passion"], challenges: ["Competitive tendencies", "Need for attention"] },
    "ARIES+LIBRA": { overall: 91, romance: 93, trust: 88, communication: 94, passion: 96, marriage: 89, strengths: ["Balanced energy", "Complementary traits", "Strong attraction", "Exciting dynamic"], challenges: ["Different pacing", "Decision conflict"] },
    "TAURUS+VIRGO": { overall: 93, romance: 91, trust: 96, communication: 92, passion: 90, marriage: 95, strengths: ["Deep loyalty", "Shared values", "Practical love", "Long-term stability"], challenges: ["Over-cautiousness", "Routine trap"] },
    "TAURUS+CAPRICORN": { overall: 95, romance: 92, trust: 97, communication: 93, passion: 91, marriage: 96, strengths: ["Unshakeable bond", "Common ambitions", "Mutual respect", "Financial harmony"], challenges: ["Stubbornness", "Slow to change"] },
    "GEMINI+LIBRA": { overall: 97, romance: 96, trust: 93, communication: 99, passion: 95, marriage: 91, strengths: ["Intellectual connection", "Social butterflies", "Endless conversation", "Creative synergy"], challenges: ["Indecisiveness", "Commitment fears"] },
    "GEMINI+AQUARIUS": { overall: 94, romance: 92, trust: 90, communication: 98, passion: 93, marriage: 89, strengths: ["Mental stimulation", "Shared ideals", "Freedom respect", "Progressive love"], challenges: ["Emotional distance", "Unpredictability"] },
    "CANCER+SCORPIO": { overall: 96, romance: 97, trust: 98, communication: 94, passion: 99, marriage: 96, strengths: ["Emotional depth", "Intense loyalty", "Soul-level bond", "Protective love"], challenges: ["Moodiness", "Possessiveness"] },
    "CANCER+PISCES": { overall: 95, romance: 97, trust: 94, communication: 93, passion: 96, marriage: 94, strengths: ["Intuitive connection", "Romantic dreamers", "Emotional safety", "Creative love"], challenges: ["Over-sensitivity", "Escapism"] },
    "LEO+SAGITTARIUS": { overall: 97, romance: 99, trust: 95, communication: 96, passion: 100, marriage: 93, strengths: ["Firework chemistry", "Adventure love", "Mutual inspiration", "Unforgettable romance"], challenges: ["Impulsiveness", "Commitment pacing"] },
    "VIRGO+CAPRICORN": { overall: 94, romance: 90, trust: 97, communication: 93, passion: 89, marriage: 97, strengths: ["Perfect partnership", "Shared discipline", "Reliable love", "Built to last"], challenges: ["Over-critical", "Work-life balance"] },
    "LIBRA+AQUARIUS": { overall: 93, romance: 94, trust: 89, communication: 96, passion: 92, marriage: 88, strengths: ["Harmonious union", "Intellectual bond", "Social connection", "Progressive views"], challenges: ["Detachment", "Avoiding conflict"] },
    "SCORPIO+PISCES": { overall: 97, romance: 98, trust: 96, communication: 95, passion: 99, marriage: 95, strengths: ["Magnetic attraction", "Soulmate energy", "Deep understanding", "Transformative love"], challenges: ["Intensity overload", "Jealousy"] },
    "SAGITTARIUS+AQUARIUS": { overall: 92, romance: 93, trust: 88, communication: 95, passion: 94, marriage: 87, strengths: ["Adventure partners", "Free spirits", "Honest connection", "Optimistic love"], challenges: ["Restlessness", "Commitment avoidance"] },
    "ARIES+GEMINI": { overall: 90, romance: 92, trust: 86, communication: 95, passion: 94, marriage: 85, strengths: ["Energetic pair", "Mental sparks", "Fun dynamic", "Constant excitement"], challenges: ["Inconsistency", "Competition"] },
    "TAURUS+SCORPIO": { overall: 88, romance: 90, trust: 85, communication: 84, passion: 97, marriage: 86, strengths: ["Intense magnetism", "Loyal to core", "Powerful bond", "Transformative"], challenges: ["Power struggles", "Possessiveness"] },
    "GEMINI+SAGITTARIUS": { overall: 86, romance: 88, trust: 82, communication: 92, passion: 90, marriage: 80, strengths: ["Adventurous duo", "Endless fun", "Curious minds", "Freedom love"], challenges: ["Lack of depth", "Inconsistent"] },
    "CANCER+CAPRICORN": { overall: 87, romance: 85, trust: 90, communication: 84, passion: 83, marriage: 92, strengths: ["Opposite attraction", "Stability meets nurture", "Complementary", "Strong family"], challenges: ["Emotional mismatch", "Different needs"] },
    "LEO+CAPRICORN": { overall: 85, romance: 87, trust: 84, communication: 83, passion: 88, marriage: 86, strengths: ["Ambition meets charisma", "Power couple", "Mutual respect"], challenges: ["Ego clashes", "Different priorities"] },
    "VIRGO+PISCES": { overall: 89, romance: 88, trust: 90, communication: 87, passion: 86, marriage: 90, strengths: ["Balance of logic and dream", "Healing love", "Complementary"], challenges: ["Over-analysis", "Reality checks"] },
  };

  const key1 = `${z1}+${z2}`;
  const key2 = `${z2}+${z1}`;
  const found = pairs[key1] || pairs[key2];

  if (found) return found;

  // Deterministic calculation for undefined pairs (same input always produces same output)
  const e1 = ZODIAC_SIGNS[z1].element;
  const e2 = ZODIAC_SIGNS[z2].element;
  
  // Use stable hash of combined sign keys for deterministic variation
  const hash = z1.charCodeAt(0) * 13 + z2.charCodeAt(0) * 7 + z1.length * 3 + z2.length * 11;
  
  let overall = 75;
  if (e1 === e2) overall += 12;
  else if (
    (e1 === "Fire" && e2 === "Air") ||
    (e1 === "Air" && e2 === "Fire") ||
    (e1 === "Earth" && e2 === "Water") ||
    (e1 === "Water" && e2 === "Earth")
  ) overall += 8;
  else overall += 3;
  overall = Math.min(99, overall + (hash % 5));

  const romanceDelta = ((hash * 3 + 7) % 8) - 2;
  const trustDelta = ((hash * 5 + 11) % 6) - 1;
  const commDelta = ((hash * 7 + 3) % 10) - 4;
  const passionDelta = ((hash * 11 + 5) % 8) - 2;
  const marriageDelta = ((hash * 13 + 9) % 6) - 1;

  // Build deterministic strengths/challenges based on element combination
  const isSameElement = e1 === e2;
  const isComplementary =
    (e1 === "Fire" && e2 === "Air") ||
    (e1 === "Air" && e2 === "Fire") ||
    (e1 === "Earth" && e2 === "Water") ||
    (e1 === "Water" && e2 === "Earth");

  return {
    overall,
    romance: Math.min(99, overall + romanceDelta),
    trust: Math.min(99, overall + trustDelta),
    communication: Math.min(99, overall + commDelta),
    passion: Math.min(99, overall + passionDelta),
    marriage: Math.min(99, overall + marriageDelta),
    strengths: isSameElement
      ? ["Natural understanding", "Shared emotional language", "Deep mutual respect", "Harmonious energy"]
      : isComplementary
        ? ["Exciting dynamic", "Growth partnership", "Balanced connection", "Complementary strengths"]
        : ["Growing bond", "Learning opportunity", "Mutual respect", "Unique perspective"],
    challenges: isSameElement
      ? ["Risk of stagnation", "Too much similarity"]
      : isComplementary
        ? ["Different comfort zones", "Communication differences"]
        : ["Different core values", "Energy mismatch"],
  };
}

/* ----- Element score mapping for tables ----- */
function getElementScore(e1: string, e2: string): number {
  if (e1 === e2) return 95;
  if (
    (e1 === "Fire" && e2 === "Air") ||
    (e1 === "Air" && e2 === "Fire") ||
    (e1 === "Earth" && e2 === "Water") ||
    (e1 === "Water" && e2 === "Earth")
  ) return 87;
  if (
    (e1 === "Fire" && e2 === "Earth") ||
    (e1 === "Earth" && e2 === "Fire") ||
    (e1 === "Air" && e2 === "Water") ||
    (e1 === "Water" && e2 === "Air")
  ) return 78;
  return 70;
}

/* ================================================================
   COMPONENTS
   ================================================================ */

/* ----- Floating Element ----- */
const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`} aria-hidden="true">{icon}</div>
);

/* ----- Glass Card ----- */
function GlassCard({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div
      id={id}
      className={`relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.4)] ${className}`}
    >
      <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
        <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/20 via-white/5 to-transparent" />
      </div>
      <div className="relative z-[1]">{children}</div>
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-fuchsia-500/10 via-pink-500/5 to-transparent blur-[100px] rounded-full pointer-events-none" />
    </div>
  );
}

/* ----- Animated Bar ----- */
function AnimatedBar({ value, label, color = "from-fuchsia-500 to-pink-500" }: { value: number; label: string; color?: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(value), 400); return () => clearTimeout(t); }, [value]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-sm">
        <span className="text-white/70 font-medium">{label}</span>
        <span className="text-white font-bold">{value}%</span>
      </div>
      <div className="h-3 sm:h-4 bg-white/[0.06] rounded-full overflow-hidden" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`${label}: ${value}%`}>
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full transition-all duration-[1500ms] ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

/* ----- Circular Score (for Overall) ----- */
function CircularScore({ value, size = 180 }: { value: number; size?: number }) {
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const [animatedOffset, setAnimatedOffset] = useState(circumference);
  useEffect(() => { const t = setTimeout(() => setAnimatedOffset(offset), 500); return () => clearTimeout(t); }, [offset]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`Compatibility score: ${value}%`}>
      <svg width={size} height={size} className="transform -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="zodiacScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d946ef" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#fbbf24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="url(#zodiacScoreGrad)" strokeWidth="12"
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset}
          className="transition-all duration-[1800ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <Heart className="w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-300 fill-fuchsia-300 mb-1 animate-pulse" aria-hidden="true" />
        <span className="text-[38px] sm:text-[52px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(217,70,239,0.3)]">
          {value}%
        </span>
      </div>
    </div>
  );
}

/* ----- Zodiac Badge ----- */
function ZodiacBadge({ sign, large = false }: { sign: ZodiacKey; large?: boolean }) {
  const z = ZODIAC_SIGNS[sign];
  return (
    <div className={`inline-flex flex-col items-center ${large ? "gap-2" : "gap-1"}`}>
      <div
        className={`rounded-full flex items-center justify-center border border-white/[0.12] bg-gradient-to-b from-white/[0.08] to-white/[0.02] ${
          large ? "w-20 h-20 sm:w-24 sm:h-24 text-4xl sm:text-5xl" : "w-14 h-14 sm:w-16 sm:h-16 text-2xl sm:text-3xl"
        }`}
        style={{ boxShadow: `0 0 30px ${z.color}22` }}
        role="img"
        aria-label={`${z.name} zodiac sign`}
      >
        <span style={{ color: z.color }} aria-hidden="true">{z.symbol}</span>
      </div>
      <span className={`font-bold ${large ? "text-base sm:text-lg" : "text-xs sm:text-sm"}`}>{z.name}</span>
      <span className="text-white/40 text-[10px] font-medium">{z.element}</span>
    </div>
  );
}

/* ----- Trust Badge ----- */
function TrustBadge({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
      <span className="text-amber-400">{icon}</span>
      <span className="text-white/60 text-[11px] sm:text-xs font-medium whitespace-nowrap">{text}</span>
    </div>
  );
}

/* ----- Featured Snippet Box ----- */
function FeaturedSnippet({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="rounded-2xl bg-gradient-to-b from-fuchsia-500/5 to-transparent border border-fuchsia-500/10 p-5 sm:p-6">
      <p className="text-xs text-fuchsia-400 font-black uppercase tracking-[0.15em] mb-2">Quick Answer</p>
      <h3 className="text-white font-bold text-base sm:text-lg mb-2">{question}</h3>
      <p className="text-white/60 text-sm leading-relaxed">{answer}</p>
    </div>
  );
}

/* ----- Styled Table ----- */
function StyledTable({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
      <table className="w-full text-left text-sm" role="table">
        <thead>
          <tr className="bg-white/[0.04] border-b border-white/[0.06]">
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 text-white/80 ${j === 1 ? "font-bold" : ""}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ================================================================
   DEFAULT INPUTS DATA
   ================================================================ */
const INDIAN_CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata",
  "Pune", "Jaipur", "Lucknow", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam",
  "Patna", "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad",
  "Meerut", "Rajkot", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad", "Amritsar",
  "New York", "London", "Los Angeles", "Chicago", "Toronto", "Sydney", "Dubai",
  "Paris", "Tokyo", "Singapore", "Berlin", "Rome", "Madrid", "Moscow", "Istanbul",
];

/* ----- Table data constants ----- */
const BEST_ZODIAC_MATCHES = [
  ["Leo & Libra", "94%", "Fire & Air", "Romance, Harmony"],
  ["Aries & Leo", "96%", "Fire & Fire", "Passion, Adventure"],
  ["Taurus & Virgo", "93%", "Earth & Earth", "Loyalty, Stability"],
  ["Gemini & Libra", "97%", "Air & Air", "Communication, Intellect"],
  ["Cancer & Scorpio", "96%", "Water & Water", "Emotional Depth"],
  ["Taurus & Capricorn", "95%", "Earth & Earth", "Ambition, Security"],
  ["Leo & Sagittarius", "97%", "Fire & Fire", "Excitement, Passion"],
  ["Scorpio & Pisces", "97%", "Water & Water", "Soulmate Connection"],
  ["Virgo & Capricorn", "94%", "Earth & Earth", "Discipline, Trust"],
  ["Gemini & Aquarius", "94%", "Air & Air", "Innovation, Ideas"],
];

const MARRIAGE_COMPATIBILITY = [
  ["Taurus & Capricorn", "96%", "Shared values, financial harmony, long-term vision"],
  ["Cancer & Scorpio", "96%", "Emotional security, deep loyalty, family focus"],
  ["Virgo & Capricorn", "97%", "Practical partnership, mutual respect, discipline"],
  ["Leo & Libra", "92%", "Romantic harmony, social grace, admiration"],
  ["Taurus & Virgo", "95%", "Stable home, reliability, shared routines"],
  ["Cancer & Pisces", "94%", "Emotional nurturing, intuitive bond, creativity"],
  ["Aries & Leo", "93%", "Dynamic energy, shared goals, inspiration"],
  ["Gemini & Libra", "91%", "Intellectual partnership, social connection"],
  ["Scorpio & Pisces", "95%", "Transformative love, spiritual bond"],
  ["Sagittarius & Aquarius", "87%", "Freedom respect, adventure, optimism"],
];

const ELEMENT_COMPATIBILITY = [
  ["Fire + Fire", "95%", "Aries, Leo, Sagittarius", "Passionate, dynamic, enthusiastic"],
  ["Earth + Earth", "95%", "Taurus, Virgo, Capricorn", "Stable, practical, loyal"],
  ["Air + Air", "95%", "Gemini, Libra, Aquarius", "Intellectual, social, communicative"],
  ["Water + Water", "95%", "Cancer, Scorpio, Pisces", "Emotional, intuitive, deep"],
  ["Fire + Air", "87%", "Aries+Gemini, Leo+Libra, etc.", "Inspiring, energetic, balanced"],
  ["Earth + Water", "87%", "Taurus+Cancer, Virgo+Scorpio", "Nurturing, supportive, growing"],
  ["Fire + Earth", "78%", "Aries+Taurus, Leo+Virgo", "Challenging but growth-oriented"],
  ["Air + Water", "78%", "Gemini+Scorpio, Libra+Pisces", "Creative tension, learning"],
  ["Fire + Water", "70%", "Aries+Cancer, Leo+Scorpio", "Intense, transformative"],
  ["Earth + Air", "70%", "Taurus+Gemini, Capricorn+Libra", "Different perspectives"],
];

const TRUST_SCORES = [
  ["Taurus", "97%", "Loyal, consistent, reliable"],
  ["Capricorn", "97%", "Responsible, committed, honest"],
  ["Cancer", "96%", "Protective, devoted, nurturing"],
  ["Scorpio", "96%", "Intensely loyal, secretive but faithful"],
  ["Virgo", "95%", "Dependable, meticulous, honest"],
  ["Pisces", "92%", "Compassionate, selfless, trusting"],
  ["Libra", "91%", "Fair, balanced, harmony-seeking"],
  ["Leo", "90%", "Generous, proud, loyal"],
  ["Sagittarius", "88%", "Honest but freedom-loving"],
  ["Aquarius", "88%", "Honest, detached but trustworthy"],
  ["Aries", "86%", "Direct, impulsive but honest"],
  ["Gemini", "84%", "Adaptable but can be inconsistent"],
];

const PASSION_SCORES = [
  ["Leo", "99%", "Dramatic, warm, ardent lover"],
  ["Scorpio", "99%", "Intense, magnetic, transformative"],
  ["Aries", "98%", "Bold, adventurous, spontaneous"],
  ["Sagittarius", "96%", "Enthusiastic, explorative, fiery"],
  ["Pisces", "96%", "Dreamy, romantic, sensual"],
  ["Libra", "95%", "Romantic, charming, affectionate"],
  ["Cancer", "94%", "Nurturing, emotional, tender"],
  ["Gemini", "93%", "Curious, playful, experimental"],
  ["Taurus", "92%", "Sensual, patient, devoted"],
  ["Aquarius", "92%", "Innovative, unconventional, exciting"],
  ["Virgo", "90%", "Devoted, meticulous, gentle"],
  ["Capricorn", "89%", "Controlled, ambitious, passionate"],
];

const COMMUNICATION_SCORES = [
  ["Gemini & Libra", "99%", "Natural rapport, endless conversation"],
  ["Gemini & Aquarius", "98%", "Intellectual fireworks, shared ideas"],
  ["Leo & Libra", "97%", "Warm, harmonious, socially graceful"],
  ["Leo & Sagittarius", "96%", "Honest, enthusiastic, inspiring"],
  ["Libra & Aquarius", "96%", "Progressive, balanced, thoughtful"],
  ["Aries & Leo", "95%", "Direct, passionate, motivating"],
  ["Aries & Gemini", "95%", "Energetic, quick-witted, fun"],
  ["Sagittarius & Aquarius", "95%", "Open-minded, philosophical"],
  ["GEMINI+LIBRA", "99%"],
  ["CANCER+SCORPIO", "98%"],
];

/* ----- Section IDs for navigation ----- */
const SECTION_IDS = [
  "what-is-zodiac-compatibility",
  "sun-sign-compatibility",
  "moon-sign-compatibility",
  "rising-sign-compatibility",
  "marriage-compatibility",
  "soulmate-compatibility",
  "trust-compatibility",
  "communication-compatibility",
  "passion-compatibility",
  "element-compatibility",
  "best-zodiac-matches",
  "challenging-zodiac-matches",
  "tips-for-better-relationships",
  "common-astrology-myths",
  "faq-section",
  "about-this-calculator",
];

/* ================================================================
   MAIN PAGE
   ================================================================ */
export default function ZodiacCompatibilityPage() {
  /* ---- Form State ---- */
  const [yourName, setYourName] = useState("");
  const [yourBirthDate, setYourBirthDate] = useState("");
  const [yourBirthTime, setYourBirthTime] = useState("");
  const [yourBirthPlace, setYourBirthPlace] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [partnerBirthDate, setPartnerBirthDate] = useState("");
  const [partnerBirthTime, setPartnerBirthTime] = useState("");
  const [partnerBirthPlace, setPartnerBirthPlace] = useState("");
  const [citySuggestions1, setCitySuggestions1] = useState<string[]>([]);
  const [citySuggestions2, setCitySuggestions2] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showAllSigns, setShowAllSigns] = useState(false);
  const [calculated, setCalculated] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  /* ---- Reading Progress & Scroll Spy ---- */
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setReadingProgress(progress);
      setShowBackToTop(scrollTop > 600);

      // Scroll spy
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ---- Copy link ---- */
  const copySectionLink = useCallback(async (sectionId: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(sectionId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch { /* silent */ }
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileTocOpen(false);
    }
  }, []);

  /* ---- Computed Result ---- */
  const result = useMemo(() => {
    if (!calculated || !yourName.trim() || !partnerName.trim() || !yourBirthDate || !partnerBirthDate) return null;

    const parseDate = (d: string) => {
      const parts = d.split("-");
      return { year: parseInt(parts[0]), month: parseInt(parts[1]), day: parseInt(parts[2]) };
    };

    const y1 = parseDate(yourBirthDate);
    const y2 = parseDate(partnerBirthDate);

    const yourSun = getSunSign(y1.month, y1.day);
    const partnerSun = getSunSign(y2.month, y2.day);

    const h1 = yourBirthTime ? parseInt(yourBirthTime.split(":")[0]) : 12;
    const h2 = partnerBirthTime ? parseInt(partnerBirthTime.split(":")[0]) : 12;

    const yourMoon = getMoonSign(h1);
    const partnerMoon = getMoonSign(h2);

    const yourRising = getRisingSign(h1);
    const partnerRising = getRisingSign(h2);

    const compat = getZodiacCompatibility(yourSun, partnerSun);

    const category = compat.overall >= 94 ? "Soulmate Match" : compat.overall >= 85 ? "Excellent Pair" : compat.overall >= 75 ? "Great Chemistry" : "Growing Bond";

    const relationshipAdvice = [
      "Celebrate your differences — they make your bond stronger.",
      "Communicate openly about your feelings and needs.",
      "Plan regular date nights to keep the romance alive.",
      "Support each other's personal growth and ambitions.",
    ];

    const dateIdeas = [
      `${ZODIAC_SIGNS[yourSun].name} + ${ZODIAC_SIGNS[partnerSun].name}: Luxury Rooftop Dinner`,
      `${ZODIAC_SIGNS[yourSun].name} + ${ZODIAC_SIGNS[partnerSun].name}: Stargazing Night Walk`,
      `${ZODIAC_SIGNS[yourSun].name} + ${ZODIAC_SIGNS[partnerSun].name}: Art Gallery & Wine Tasting`,
    ];

    const yourGift = yourSun === "LEO" ? "Luxury Watch" : yourSun === "LIBRA" ? "Personalized Jewelry" : "Thoughtful Experience";
    const partnerGift = partnerSun === "LEO" ? "Luxury Watch" : partnerSun === "LIBRA" ? "Personalized Jewelry" : "Handwritten Love Letter";

    return {
      your: { sun: yourSun, moon: yourMoon, rising: yourRising, name: yourName.trim(), place: yourBirthPlace },
      partner: { sun: partnerSun, moon: partnerMoon, rising: partnerRising, name: partnerName.trim(), place: partnerBirthPlace },
      compat,
      category,
      relationshipAdvice,
      dateIdeas,
      yourGift,
      partnerGift,
    };
  }, [calculated, yourName, partnerName, yourBirthDate, partnerBirthDate, yourBirthTime, partnerBirthTime, yourBirthPlace, partnerBirthPlace]);

  /* ---- Handlers ---- */
  const handleCalculate = () => {
    if (!yourName.trim() || !partnerName.trim() || !yourBirthDate || !partnerBirthDate) return;
    setCalculated(true);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
  };

  const resetCalculator = () => {
    setYourName(""); setYourBirthDate(""); setYourBirthTime(""); setYourBirthPlace("");
    setPartnerName(""); setPartnerBirthDate(""); setPartnerBirthTime(""); setPartnerBirthPlace("");
    setCalculated(false);
  };

  const shareResult = async () => {
    if (!result) return;
    const text = `✨ LOVEVERSE ZODIAC COMPATIBILITY ✨\n\n${result.your.name} ${ZODIAC_SIGNS[result.your.sun].symbol} ♡ ${ZODIAC_SIGNS[result.partner.sun].symbol} ${result.partner.name}\n${result.compat.overall}% - ${result.category}\n\nmyloveverse.com`;
    try {
      await navigator.share({ title: "LoveVerse Zodiac Compatibility", text, url: "https://myloveverse.com" });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

  const handleCityInput = (value: string, setter: (v: string) => void, suggester: (v: string[]) => void) => {
    setter(value);
    if (value.length > 0) {
      suggester(INDIAN_CITIES.filter(c => c.toLowerCase().includes(value.toLowerCase())).slice(0, 5));
    } else {
      suggester([]);
    }
  };

  /* ---- Compatibility Chart ---- */
  const allSigns = Object.keys(ZODIAC_SIGNS) as ZodiacKey[];
  const chartData: { sign1: ZodiacKey; sign2: ZodiacKey; rating: string }[] = [];
  allSigns.forEach((s1, i) => {
    allSigns.slice(i).forEach((s2) => {
      if (s1 !== s2) {
        const c = getZodiacCompatibility(s1, s2);
        const rating = c.overall >= 90 ? "Excellent" : c.overall >= 80 ? "Good" : c.overall >= 70 ? "Fair" : "Moderate";
        chartData.push({ sign1: s1, sign2: s2, rating });
      }
    });
  });
  const displayChart = showAllSigns ? chartData : chartData.slice(0, 20);

  /* ---- Best/Worst for a Sign ---- */
  const bestForSign = (s: ZodiacKey): ZodiacKey[] => {
    const scores = allSigns.filter(s2 => s2 !== s).map(s2 => ({ sign: s2, score: getZodiacCompatibility(s, s2).overall }));
    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, 3).map(s => s.sign);
  };

  /* ---- TOC Component ---- */
  const TableOfContents = () => (
    <nav className="space-y-1" aria-label="Table of Contents">
      {SECTION_IDS.map((id) => {
        const label = id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
        return (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
              activeSection === id
                ? "bg-fuchsia-500/10 text-fuchsia-300 border-l-2 border-fuchsia-400"
                : "text-white/50 hover:text-white/80 hover:bg-white/[0.03]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </nav>
  );

  /* ---- Render ---- */
  return (
    <>
      {/* ---------- READING PROGRESS BAR ---------- */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-fuchsia-500 via-pink-500 to-amber-400 z-[100] transition-all duration-150"
        style={{ width: `${readingProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(readingProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      {/* ---------- BACK TO TOP ---------- */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white shadow-[0_10px_30px_rgba(217,70,239,0.3)] flex items-center justify-center hover:scale-110 transition-all duration-300"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* ---------- STRUCTURED DATA ---------- */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Zodiac Compatibility Calculator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description: "Calculate zodiac love compatibility, sun sign, moon sign, rising sign, romance, trust, communication match, and marriage potential.",
            url: "https://myloveverse.com/love-tools/zodiac-compatibility-calculator",
            browserRequirements: "Requires JavaScript",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Organization", name: "LoveVerse", url: "https://myloveverse.com" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Zodiac Compatibility Calculator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            description: "Free zodiac compatibility calculator by birth date for love match, soulmate, and relationship insights.",
            url: "https://myloveverse.com/love-tools/zodiac-compatibility-calculator",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: { "@type": "Organization", name: "LoveVerse" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "LoveVerse",
            url: "https://myloveverse.com",
            description: "Premium love and relationship tools, zodiac compatibility calculator, love letters, and relationship advice.",
            logo: "https://myloveverse.com/logo.png",
            sameAs: [],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "LoveVerse",
            url: "https://myloveverse.com",
            description: "Premium love and relationship platform offering zodiac compatibility, love calculators, and relationship advice.",
            potentialAction: { "@type": "SearchAction", target: "https://myloveverse.com/search?q={search_term_string}", "query-input": "required name=search_term_string" },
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
              { "@type": "ListItem", position: 1, name: "LoveVerse", item: "https://myloveverse.com" },
              { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://myloveverse.com/love-tools" },
              { "@type": "ListItem", position: 3, name: "Zodiac Compatibility Calculator", item: "https://myloveverse.com/love-tools/zodiac-compatibility-calculator" },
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
            name: "How to Calculate Zodiac Compatibility",
            description: "Steps to use the LoveVerse Zodiac Compatibility Calculator",
            step: [
              { "@type": "HowToStep", position: 1, name: "Enter your name and birth date", text: "Fill in your name and birth date in the calculator form." },
              { "@type": "HowToStep", position: 2, name: "Enter partner details", text: "Fill in your partner's name and birth date." },
              { "@type": "HowToStep", position: 3, name: "Add optional details", text: "Add birth time and birth place for more accurate moon and rising sign calculations." },
              { "@type": "HowToStep", position: 4, name: "Calculate compatibility", text: "Click the Calculate Compatibility button to see your love score and detailed analysis." },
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
              { "@type": "Question", name: "Which zodiac signs are soulmates?", acceptedAnswer: { "@type": "Answer", text: "Soulmate zodiac pairs include Leo & Libra, Cancer & Scorpio, Taurus & Virgo, and Gemini & Libra. These pairs share deep emotional, intellectual, and spiritual connections that create lasting bonds." } },
              { "@type": "Question", name: "What zodiac signs should marry?", acceptedAnswer: { "@type": "Answer", text: "Zodiac signs with the highest marriage compatibility include Taurus & Capricorn, Cancer & Scorpio, Virgo & Capricorn, and Leo & Libra. These pairs share values, loyalty, and long-term vision for their future together." } },
              { "@type": "Question", name: "Which zodiac sign falls in love fastest?", acceptedAnswer: { "@type": "Answer", text: "Aries, Leo, Sagittarius, and Pisces are known to fall in love fastest. Fire signs are passionate and impulsive, diving headfirst into romance, while Pisces is a hopeless romantic who falls for the idea of love itself." } },
              { "@type": "Question", name: "Can zodiac signs predict relationships?", acceptedAnswer: { "@type": "Answer", text: "Zodiac signs offer insights into personality traits, emotional patterns, and potential compatibility. While they can indicate natural chemistry and challenges, successful relationships depend on communication, trust, and mutual effort beyond astrological predictions." } },
              { "@type": "Question", name: "Are zodiac compatibility calculators accurate?", acceptedAnswer: { "@type": "Answer", text: "Zodiac compatibility calculators provide entertaining insights based on astrological traditions. While many people find the results surprisingly accurate, they should be used as a fun guide rather than an absolute measure of relationship success." } },
              { "@type": "Question", name: "What is the best zodiac match for Leo?", acceptedAnswer: { "@type": "Answer", text: "Leo's best matches are Libra, Sagittarius, and Gemini. Libra balances Leo's fire with air, Sagittarius matches Leo's adventurous spirit, and Gemini keeps Leo mentally stimulated. These pairings create passionate, harmonious relationships." } },
              { "@type": "Question", name: "What is the best zodiac match for Libra?", acceptedAnswer: { "@type": "Answer", text: "Libra's best matches are Leo, Gemini, and Aquarius. Leo brings passion and warmth, Gemini offers intellectual connection, and Aquarius shares Libra's love for harmony and social connection. These pairings create balanced, loving relationships." } },
              { "@type": "Question", name: "What is zodiac compatibility?", acceptedAnswer: { "@type": "Answer", text: "Zodiac compatibility is the study of how different astrological signs interact in relationships. It examines the elements (fire, earth, air, water), planetary rulers, and personality traits of each sign to determine natural harmony, chemistry, and potential challenges between two people." } },
              { "@type": "Question", name: "How does a zodiac love calculator work?", acceptedAnswer: { "@type": "Answer", text: "A zodiac love calculator analyzes the sun signs, moon signs, and rising signs of two individuals based on their birth dates, times, and locations. It then uses astrological principles to generate compatibility scores for love, trust, communication, and marriage potential." } },
              { "@type": "Question", name: "What are the most compatible zodiac signs?", acceptedAnswer: { "@type": "Answer", text: "The most compatible zodiac signs are those of the same element (fire with fire, earth with earth) or complementary elements (fire with air, earth with water). Top pairs include Leo & Libra, Taurus & Virgo, Cancer & Scorpio, and Gemini & Libra." } },
              { "@type": "Question", name: "Can two incompatible zodiac signs make a relationship work?", acceptedAnswer: { "@type": "Answer", text: "Yes, absolutely. While zodiac compatibility offers insights into natural dynamics, every relationship can succeed with effort, communication, and understanding. Many couples with challenging astrological matches build incredibly strong relationships through mutual respect and compromise." } },
              { "@type": "Question", name: "What zodiac signs are most romantic?", acceptedAnswer: { "@type": "Answer", text: "Pisces, Libra, Leo, and Cancer are considered the most romantic zodiac signs. Pisces is a dreamy romantic, Libra loves grand gestures, Leo brings passion and drama, and Cancer nurtures with deep emotional devotion." } },
              { "@type": "Question", name: "Which zodiac signs are least compatible?", acceptedAnswer: { "@type": "Answer", text: "Typically, opposite elements can struggle: Fire & Water signs (Aries & Cancer, Leo & Scorpio), Earth & Air signs (Taurus & Aquarius, Virgo & Gemini). However, these pairings can also create powerful growth opportunities with understanding and effort." } },
              { "@type": "Question", name: "What zodiac signs are soulmates?", acceptedAnswer: { "@type": "Answer", text: "Classic soulmate zodiac pairs include Leo & Libra, Cancer & Scorpio, Taurus & Virgo, Pisces & Scorpio, and Gemini & Libra. These pairs often feel an instant, deep connection that transcends ordinary relationships." } },
              { "@type": "Question", name: "How important is moon sign compatibility?", acceptedAnswer: { "@type": "Answer", text: "Moon sign compatibility is crucial for emotional connection. Your moon sign represents your inner emotional world, needs, and how you express love. Moon signs that share the same element often have the deepest emotional understanding and harmony." } },
              { "@type": "Question", name: "What is a rising sign in compatibility?", acceptedAnswer: { "@type": "Answer", text: "A rising sign (ascendant) represents how you present yourself to the world and your initial approach to relationships. Rising sign compatibility affects first impressions, attraction, and how you navigate new connections with potential partners." } },
              { "@type": "Question", name: "Do zodiac signs affect marriage compatibility?", acceptedAnswer: { "@type": "Answer", text: "Zodiac signs can influence marriage compatibility by highlighting potential strengths and challenges. Earth signs (Taurus, Virgo, Capricorn) often make stable partners, while Fire signs bring passion. The best marriages balance these different energies." } },
              { "@type": "Question", name: "What zodiac sign is most faithful in relationships?", acceptedAnswer: { "@type": "Answer", text: "Taurus, Cancer, Scorpio, and Capricorn are considered the most faithful zodiac signs. These signs value loyalty deeply, commit fully to their partners, and prioritize long-term stability and security in their relationships." } },
              { "@type": "Question", name: "Can zodiac compatibility change over time?", acceptedAnswer: { "@type": "Answer", text: "While sun sign compatibility remains constant, personal growth, life experiences, and conscious effort can transform how two people relate to each other. Zodiac compatibility is a starting point for understanding, not a fixed destiny for any relationship." } },
              { "@type": "Question", name: "Is zodiac love compatibility real or just entertainment?", acceptedAnswer: { "@type": "Answer", text: "Zodiac love compatibility is based on ancient astrological traditions that many people find insightful and meaningful. While not scientifically proven, it offers a framework for understanding personality dynamics and can be a valuable tool for self-reflection and relationship growth." } },
            ],
          }),
        }}
      />
      <main ref={mainRef} className="relative overflow-hidden min-h-screen text-white bg-[radial-gradient(circle_at_top,#312e81_0%,#111827_35%,#020617_100%)]">
        {/* ---------- FLOATING STARS BG ---------- */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <FloatingElement icon={<Star className="w-4 h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%]" />
          <FloatingElement icon={<Sparkles className="w-5 h-5 text-white/10" />} className="top-[10%] right-[6%]" />
          <FloatingElement icon={<Clock className="w-4 h-4 text-white/10" />} className="top-[25%] left-[12%]" />
          <FloatingElement icon={<Moon className="w-4 h-4 text-white/10" />} className="top-[35%] right-[3%]" />
          <FloatingElement icon={<Sun className="w-5 h-5 text-white/10" />} className="top-[50%] left-[2%]" />
          <FloatingElement icon={<Sparkles className="w-4 h-4 text-white/10" />} className="top-[55%] right-[10%]" />
          <FloatingElement icon={<Gem className="w-5 h-5 text-white/10" />} className="top-[70%] left-[8%]" />
          <FloatingElement icon={<Infinity className="w-4 h-4 text-white/10" />} className="top-[80%] right-[4%]" />
          <FloatingElement icon={<Diamond className="w-5 h-5 text-white/10" />} className="top-[90%] left-[15%]" />
          <FloatingElement icon={<Crown className="w-5 h-5 text-white/10" />} className="top-[45%] left-[20%]" />
        </div>

        {/* ---------- GRADIENT BLOBS ---------- */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[180px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-pink-500/8 blur-[180px] rounded-full animate-pulse-slow-delay pointer-events-none" aria-hidden="true" />
        <div className="absolute top-[40%] left-[40%] w-[500px] h-[500px] bg-amber-500/5 blur-[150px] rounded-full animate-pulse-slow pointer-events-none" aria-hidden="true" />

        {/* ============================================================
            HERO SECTION
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pt-8 sm:pt-16 lg:pt-24 pb-4">
          <div className="max-w-7xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Premium Astrology Tool
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[34px] sm:text-[64px] lg:text-[80px] xl:text-[100px] font-black tracking-[-0.08em] leading-[0.9]">
                Zodiac
                <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-2">
                  Compatibility
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-4 sm:mt-6">
                Discover Your Cosmic Love Match. Calculate sun sign, moon sign, rising sign compatibility, 
                romance, trust, communication, passion, and marriage potential.
              </p>
            </div>

            {/* ANIMATED ZODIAC WHEEL */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-12 animate-float-slow">
              {(Object.keys(ZODIAC_SIGNS) as ZodiacKey[]).map((key) => {
                const z = ZODIAC_SIGNS[key];
                return (
                  <div
                    key={key}
                    className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/[0.08] flex items-center justify-center text-xl sm:text-2xl hover:scale-110 transition-transform duration-300"
                    title={z.name}
                    style={{ color: z.color }}
                    role="img"
                    aria-label={`${z.name} zodiac symbol`}
                  >
                    {z.symbol}
                  </div>
                );
              })}
            </div>

            {/* TRUST BADGES */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8" role="list" aria-label="Trust badges">
              <TrustBadge icon={<Star className="w-3 h-3 fill-amber-400" />} text="★★★★★" />
              <TrustBadge icon={<Heart className="w-3 h-3 text-fuchsia-400" />} text="Free Forever" />
              <TrustBadge icon={<Zap className="w-3 h-3 text-amber-400" />} text="Instant Results" />
              <TrustBadge icon={<ShieldCheck className="w-3 h-3 text-emerald-400" />} text="No Signup Required" />
              <TrustBadge icon={<Users className="w-3 h-3 text-blue-400" />} text="Based on Zodiac Signs" />
              <TrustBadge icon={<Award className="w-3 h-3 text-fuchsia-400" />} text="Premium Report" />
            </div>
          </div>
        </section>

        {/* ============================================================
            STICKY TOC
        ============================================================ */}
        <div className="sticky top-0 z-40 px-4 sm:px-6 lg:px-10 py-2 bg-[#0f0a2e]/90 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-wider hover:text-white transition-colors"
              aria-expanded={mobileTocOpen}
              aria-controls="mobile-toc-menu"
              aria-label="Toggle table of contents"
            >
              {mobileTocOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              Jump to Section
            </button>
            <span className="text-white/30 text-[10px] font-mono tracking-wider hidden sm:block">
              Zodiac Compatibility Guide
            </span>
          </div>
          {mobileTocOpen && (
            <div id="mobile-toc-menu" className="max-w-7xl mx-auto mt-3 pb-3 border-t border-white/[0.06] pt-3">
              <TableOfContents />
            </div>
          )}
        </div>

        {/* ============================================================
            DESKTOP SIDEBAR TOC
        ============================================================ */}
        <div className="hidden lg:block fixed left-4 top-1/2 -translate-y-1/2 z-30 w-48 max-h-[60vh] overflow-y-auto scrollbar-thin">
          <div className="rounded-2xl bg-black/40 backdrop-blur-xl border border-white/[0.06] p-3">
            <p className="text-[10px] text-white/30 font-bold uppercase tracking-wider mb-2 px-3">On This Page</p>
            <TableOfContents />
          </div>
        </div>

        {/* ============================================================
            CALCULATOR SECTION
        ============================================================ */}
        <section id="calculator" className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-6 sm:p-10">
              <div className="relative">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black tracking-[0.18em] uppercase">
                    <CalendarHeart className="w-4 h-4" aria-hidden="true" />
                    Enter Your Birth Details
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
                  {/* Person 1 */}
                  <div className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-black text-center flex items-center justify-center gap-2">
                      <span className="text-fuchsia-400" aria-hidden="true">✦</span> Your Details <span className="text-fuchsia-400" aria-hidden="true">✦</span>
                    </h2>
                    <div>
                      <label htmlFor="yourName" className="block mb-1.5 text-sm font-medium text-white/60">Your Name</label>
                      <input
                        id="yourName" type="text" placeholder="Enter your name" value={yourName}
                        onChange={(e) => setYourName(e.target.value)}
                        className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 text-base text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="yourBirthDate" className="block mb-1.5 text-sm font-medium text-white/60">Birth Date</label>
                      <input
                        id="yourBirthDate" type="date" value={yourBirthDate}
                        onChange={(e) => setYourBirthDate(e.target.value)}
                        className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 text-base text-white outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 [color-scheme:dark]"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="yourBirthTime" className="block mb-1.5 text-sm font-medium text-white/40">Birth Time <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
                        <input
                          id="yourBirthTime" type="time" value={yourBirthTime}
                          onChange={(e) => setYourBirthTime(e.target.value)}
                          className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-10 pr-4 text-base text-white outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 [color-scheme:dark]"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label htmlFor="yourBirthPlace" className="block mb-1.5 text-sm font-medium text-white/40">Birth Place <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
                        <input
                          id="yourBirthPlace" type="text" placeholder="e.g. Mumbai" value={yourBirthPlace}
                          onChange={(e) => handleCityInput(e.target.value, setYourBirthPlace, setCitySuggestions1)}
                          className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-10 pr-4 text-base text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                          autoComplete="off"
                          role="combobox"
                          aria-expanded={citySuggestions1.length > 0}
                          aria-autocomplete="list"
                        />
                      </div>
                      {citySuggestions1.length > 0 && (
                        <div className="absolute z-10 mt-1 w-full rounded-xl bg-gray-900/95 border border-white/[0.08] backdrop-blur-xl overflow-hidden shadow-lg" role="listbox">
                          {citySuggestions1.map((city) => (
                            <button
                              key={city}
                              onClick={() => { setYourBirthPlace(city); setCitySuggestions1([]); }}
                              className="w-full text-left px-4 py-2.5 text-sm text-white/70 hover:bg-white/[0.06] hover:text-white transition-all"
                              role="option"
                              aria-selected={yourBirthPlace === city}
                            >
                              {city}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Person 2 */}
                  <div className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-black text-center flex items-center justify-center gap-2">
                      <span className="text-pink-400" aria-hidden="true">✦</span> Partner Details <span className="text-pink-400" aria-hidden="true">✦</span>
                    </h2>
                    <div>
                      <label htmlFor="partnerName" className="block mb-1.5 text-sm font-medium text-white/60">Partner Name</label>
                      <input
                        id="partnerName" type="text" placeholder="Enter partner's name" value={partnerName}
                        onChange={(e) => setPartnerName(e.target.value)}
                        className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 text-base text-white placeholder:text-white/30 outline-none focus:border-pink-400/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.1)] transition-all duration-300 font-medium"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="partnerBirthDate" className="block mb-1.5 text-sm font-medium text-white/60">Birth Date</label>
                      <input
                        id="partnerBirthDate" type="date" value={partnerBirthDate}
                        onChange={(e) => setPartnerBirthDate(e.target.value)}
                        className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] px-4 text-base text-white outline-none focus:border-pink-400/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.1)] transition-all duration-300 [color-scheme:dark]"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="partnerBirthTime" className="block mb-1.5 text-sm font-medium text-white/40">Birth Time <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
                        <input
                          id="partnerBirthTime" type="time" value={partnerBirthTime}
                          onChange={(e) => setPartnerBirthTime(e.target.value)}
                          className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-10 pr-4 text-base text-white outline-none focus:border-pink-400/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.1)] transition-all duration-300 [color-scheme:dark]"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label htmlFor="partnerBirthPlace" className="block mb-1.5 text-sm font-medium text-white/40">Birth Place <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
                        <input
                          id="partnerBirthPlace" type="text" placeholder="e.g. Delhi" value={partnerBirthPlace}
                          onChange={(e) => handleCityInput(e.target.value, setPartnerBirthPlace, setCitySuggestions2)}
                          className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-10 pr-4 text-base text-white placeholder:text-white/30 outline-none focus:border-pink-400/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.1)] transition-all duration-300 font-medium"
                          autoComplete="off"
                          role="combobox"
                          aria-expanded={citySuggestions2.length > 0}
                          aria-autocomplete="list"
                        />
                      </div>
                      {citySuggestions2.length > 0 && (
                        <div className="absolute z-10 mt-1 w-full rounded-xl bg-gray-900/95 border border-white/[0.08] backdrop-blur-xl overflow-hidden shadow-lg" role="listbox">
                          {citySuggestions2.map((city) => (
                            <button
                              key={city}
                              onClick={() => { setPartnerBirthPlace(city); setCitySuggestions2([]); }}
                              className="w-full text-left px-4 py-2.5 text-sm text-white/70 hover:bg-white/[0.06] hover:text-white transition-all"
                              role="option"
                              aria-selected={partnerBirthPlace === city}
                            >
                              {city}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* BUTTON */}
                <div className="mt-8 text-center">
                  <button
                    onClick={handleCalculate}
                    className="group relative w-full sm:w-auto min-w-[280px] h-14 sm:h-[72px] rounded-full overflow-hidden bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black text-[15px] sm:text-[17px] tracking-[0.12em] uppercase shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-500"
                    aria-label="Calculate zodiac compatibility"
                  >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative flex items-center justify-center gap-3">
                      <Moon className="w-5 h-5" aria-hidden="true" />
                      Calculate Compatibility
                    </div>
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            RESULT SECTION
        ============================================================ */}
        {result && (
        <div ref={resultRef} className="px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20 space-y-8 max-w-7xl mx-auto">
          {/* ---- OVERALL COMPATIBILITY CARD ---- */}
          <GlassCard className="p-8 sm:p-12 text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-black uppercase tracking-[0.18em] mb-6">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Love Compatibility Score
            </div>

            {/* Names with Zodiac */}
            <h2 className="text-[22px] sm:text-[36px] lg:text-[48px] leading-tight tracking-[-1px] font-black mb-4 break-words">
              {result.your.name}{" "}
              <span className="inline-block" aria-label={`${ZODIAC_SIGNS[result.your.sun].name}`}>{ZODIAC_SIGNS[result.your.sun].symbol}</span>{" "}
              <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" />{" "}
              <span className="inline-block" aria-label={`${ZODIAC_SIGNS[result.partner.sun].name}`}>{ZODIAC_SIGNS[result.partner.sun].symbol}</span>{" "}
              {result.partner.name}
            </h2>

            {/* Circular Score */}
            <div className="flex justify-center my-6">
              <CircularScore value={result.compat.overall} />
            </div>

            {/* Category Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-fuchsia-500/20 via-pink-500/20 to-amber-500/20 border border-fuchsia-500/30 text-fuchsia-200 text-sm sm:text-base font-bold tracking-wider">
                <PartyPopper className="w-4 h-4 text-amber-300" aria-hidden="true" />
                {result.category}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={shareResult}
                className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                aria-label="Share compatibility result"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                Share Result
              </button>
              <button
                onClick={resetCalculator}
                className="inline-flex items-center justify-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto"
                aria-label="Reset calculator"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Calculate Again
              </button>
            </div>
          </GlassCard>

          {/* ---- ZODIAC SUMMARY ---- */}
          <GlassCard className="p-8 sm:p-12">
            <div className="text-center mb-8">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                Zodiac{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Summary
                </span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-12">
              {/* Your Signs */}
              <div className="text-center space-y-4">
                <h3 className="text-lg font-bold text-white/60">Your Zodiac Signs</h3>
                <div className="flex justify-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Sun</p>
                    <ZodiacBadge sign={result.your.sun} large />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Moon</p>
                    <ZodiacBadge sign={result.your.moon} large />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Rising</p>
                    <ZodiacBadge sign={result.your.rising} large />
                  </div>
                </div>
              </div>

              {/* Partner Signs */}
              <div className="text-center space-y-4">
                <h3 className="text-lg font-bold text-white/60">Partner Zodiac Signs</h3>
                <div className="flex justify-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Sun</p>
                    <ZodiacBadge sign={result.partner.sun} large />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Moon</p>
                    <ZodiacBadge sign={result.partner.moon} large />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Rising</p>
                    <ZodiacBadge sign={result.partner.rising} large />
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* ---- LOVE CHEMISTRY ---- */}
          <GlassCard className="p-8 sm:p-12">
            <div className="text-center mb-8">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                Love{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Chemistry
                </span>
              </h2>
              <p className="text-white/50 text-sm">
                {ZODIAC_SIGNS[result.your.sun].name} {ZODIAC_SIGNS[result.your.sun].symbol} + {" "}
                {ZODIAC_SIGNS[result.partner.sun].name} {ZODIAC_SIGNS[result.partner.sun].symbol}
              </p>
            </div>
            <div className="space-y-4 max-w-7xl mx-auto">
              <AnimatedBar value={result.compat.romance} label="Romance" color="from-fuchsia-500 to-pink-500" />
              <AnimatedBar value={result.compat.trust} label="Trust" color="from-emerald-500 to-teal-400" />
              <AnimatedBar value={result.compat.communication} label="Communication" color="from-blue-500 to-cyan-400" />
              <AnimatedBar value={result.compat.passion} label="Passion" color="from-red-500 to-rose-400" />
              <AnimatedBar value={result.compat.marriage} label="Marriage Potential" color="from-amber-500 to-yellow-400" />
            </div>
          </GlassCard>

          {/* ---- STRENGTHS & CHALLENGES ---- */}
          <div className="grid sm:grid-cols-2 gap-6">
            <GlassCard className="p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-black mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                Strengths
              </h3>
              <ul className="space-y-3">
                {result.compat.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-white/70 text-sm">✓ {s}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-black mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-400" aria-hidden="true" />
                Challenges
              </h3>
              <ul className="space-y-3">
                {result.compat.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-white/60 text-sm">• {c}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>

          {/* ---- RELATIONSHIP ADVICE ---- */}
          <GlassCard className="p-8 sm:p-12">
            <h2 className="text-[22px] sm:text-[30px] leading-tight tracking-[-1px] font-black mb-6 text-center">
              Relationship{" "}
              <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                Advice
              </span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {result.relationshipAdvice.map((advice, i) => (
                <div key={i} className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-500 flex items-center justify-center shrink-0 mt-0.5">
                      <BookHeart className="w-4 h-4 text-white" aria-hidden="true" />
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">{advice}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* ---- DATE IDEAS & GIFTS ---- */}
          <div className="grid sm:grid-cols-2 gap-6">
            <GlassCard className="p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-black mb-4 flex items-center gap-2">
                <CalendarHeart className="w-5 h-5 text-fuchsia-400" aria-hidden="true" />
                Date Ideas
              </h3>
              <ul className="space-y-3">
                {result.dateIdeas.map((idea, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Star className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 fill-amber-400/30" aria-hidden="true" />
                    <span className="text-white/70 text-sm">{idea}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard className="p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-black mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5 text-pink-400" aria-hidden="true" />
                Romantic Gifts
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Gem className="w-4 h-4 text-fuchsia-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-white/70 text-sm">
                    For {result.your.name} ({ZODIAC_SIGNS[result.your.sun].name}): {result.yourGift}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Diamond className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-white/70 text-sm">
                    For {result.partner.name} ({ZODIAC_SIGNS[result.partner.sun].name}): {result.partnerGift}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Crown className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-white/70 text-sm">Surprise couple spa experience</span>
                </li>
              </ul>
            </GlassCard>
          </div>

          {/* ---- LONG-TERM POTENTIAL (LUXURY CARD) ---- */}
          <GlassCard className="p-8 sm:p-12 text-center">
            <div className="relative">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="h-px flex-1 max-w-[1400px] bg-gradient-to-r from-transparent to-amber-500/30" />
                <Crown className="w-6 h-6 text-amber-400" aria-hidden="true" />
                <div className="h-px flex-1 max-w-[1400px] bg-gradient-to-l from-transparent to-amber-500/30" />
              </div>
              <p className="text-amber-300 text-xs font-black tracking-[0.25em] uppercase mb-4">Long-Term Potential</p>
              <h3 className="text-[28px] sm:text-[42px] leading-tight tracking-[-1px] font-black mb-2">
                Marriage Potential
              </h3>
              <div className="flex justify-center my-6">
                <CircularScore value={result.compat.marriage} size={160} />
              </div>
              <p className="text-white/50 text-sm max-w-7xl mx-auto">
                Based on your zodiac compatibility, your relationship has a{" "}
                <span className="text-amber-300 font-bold">{result.compat.marriage}%</span> potential for a 
                lasting, harmonious marriage. Your signs complement each other in ways that build a strong foundation.
              </p>
            </div>
          </GlassCard>

          {/* ---- SHARE CARD ---- */}
          <GlassCard className="p-8 sm:p-12 text-center">
            <p className="text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.25em] uppercase mb-6">
              <Heart className="inline-block w-4 h-4 fill-fuchsia-300 mr-1" aria-hidden="true" />
              LOVEVERSE
              <Heart className="inline-block w-4 h-4 fill-fuchsia-300 ml-1" aria-hidden="true" />
            </p>
            <h3 className="text-[22px] sm:text-[36px] lg:text-[44px] leading-tight tracking-[-1px] font-black mb-3 break-words">
              {result.your.name} {ZODIAC_SIGNS[result.your.sun].symbol}{" "}
              <Heart className="inline-block w-5 h-5 sm:w-7 sm:h-7 text-fuchsia-400 fill-fuchsia-400" aria-hidden="true" />{" "}
              {ZODIAC_SIGNS[result.partner.sun].symbol} {result.partner.name}
            </h3>
            <p className="text-[48px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mb-2">
              {result.compat.overall}%
            </p>
            <p className="text-white/60 text-sm sm:text-lg font-bold tracking-wider mb-6">
              {result.category}
            </p>
            <p className="text-white/25 text-xs font-mono tracking-[0.2em] uppercase">
              myloveverse.com
            </p>
          </GlassCard>
        </div>
        )}

        {/* ============================================================
            DAILY LOVE HOROSCOPE SECTION
        ============================================================ */}
        {result && (
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-12">
              <div className="text-center mb-8">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                  Daily Love{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Horoscope
                  </span>
                </h2>
                <p className="text-white/50 text-sm">Today's Romantic Energy For Your Zodiac Pair</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 text-center">
                  <ZodiacBadge sign={result.your.sun} large />
                  <p className="text-white/60 text-sm mt-3 leading-relaxed">
                    Today brings exciting romantic energy for {ZODIAC_SIGNS[result.your.sun].name}. 
                    Your natural charisma is amplified, making it a perfect day for heartfelt conversations 
                    and romantic gestures. The stars align to deepen your emotional connection.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 text-center">
                  <ZodiacBadge sign={result.partner.sun} large />
                  <p className="text-white/60 text-sm mt-3 leading-relaxed">
                    {ZODIAC_SIGNS[result.partner.sun].name} is feeling especially loving today. 
                    Your partner's romantic energy is high, making it an ideal time for surprises, 
                    quality time, and deepening your bond. Embrace the cosmic connection between you.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
        )}

        {/* ============================================================
            FEATURED SNIPPETS SECTION
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14" id="featured-snippets">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-8 text-center">
                Quick{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Answers
                </span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <FeaturedSnippet
                  question="What is zodiac compatibility?"
                  answer="Zodiac compatibility is the astrological study of how different sun signs, moon signs, and rising signs interact in relationships. It examines elemental dynamics (fire, earth, air, water) to determine natural chemistry and potential challenges between two people."
                />
                <FeaturedSnippet
                  question="How accurate is zodiac compatibility?"
                  answer="Zodiac compatibility is based on ancient astrological traditions spanning thousands of years. While not scientifically proven, many people find the insights surprisingly accurate for understanding personality dynamics, communication styles, and emotional needs in relationships."
                />
                <FeaturedSnippet
                  question="What zodiac signs are soulmates?"
                  answer="Classic soulmate zodiac pairs include Leo & Libra, Cancer & Scorpio, Taurus & Virgo, Pisces & Scorpio, and Gemini & Libra. These pairs share deep emotional, intellectual, and spiritual connections that create powerful, lasting bonds."
                />
                <FeaturedSnippet
                  question="Best zodiac signs for marriage?"
                  answer="The best zodiac signs for marriage include Taurus & Capricorn (96%), Virgo & Capricorn (97%), Cancer & Scorpio (96%), and Leo & Libra (92%). These pairs share values, loyalty, and long-term vision for a harmonious future together."
                />
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            SEO: What Is Zodiac Compatibility?
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="what-is-zodiac-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  What Is Zodiac{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                  ?
                </h2>
                <button
                  onClick={() => copySectionLink("what-is-zodiac-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "what-is-zodiac-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Zodiac compatibility is the astrological study of how different zodiac signs interact in romantic relationships. Rooted in ancient traditions spanning thousands of years across Babylonian, Greek, Indian, and Chinese cultures, zodiac compatibility offers a fascinating framework for understanding the dynamics between two individuals based on their birth charts.</p>
                <p>At its core, zodiac compatibility examines the elemental relationships between signs. The twelve zodiac signs are divided into four elements: Fire (Aries, Leo, Sagittarius), Earth (Taurus, Virgo, Capricorn), Air (Gemini, Libra, Aquarius), and Water (Cancer, Scorpio, Pisces). Signs within the same element naturally understand each other, while complementary elements (Fire with Air, Earth with Water) create dynamic, balanced partnerships.</p>
                <p>Our Zodiac Compatibility Calculator goes beyond simple sun sign matching. We analyze your Sun sign (your core personality), Moon sign (your emotional nature), and Rising sign (how you present yourself), providing a comprehensive view of your cosmic love connection. By examining these three crucial aspects of your astrological profile, we can offer deeper insights into romantic chemistry, emotional compatibility, communication styles, and long-term relationship potential.</p>
                <p>In modern times, zodiac compatibility has become an increasingly popular tool for understanding relationship dynamics. While not a scientific predictor of relationship success, many people find that astrology provides valuable insights into personality traits, communication styles, emotional needs, and potential areas of harmony or conflict in their relationships. The zodiac compatibility calculator serves as a fun, insightful, and meaningful way to explore the cosmic dimension of your love life.</p>
                <p>Zodiac compatibility is about understanding natural energies and how they interact. Fire signs bring passion and spontaneity, Earth signs provide stability and practicality, Air signs offer intellectual stimulation and social grace, and Water signs contribute emotional depth and intuition. When these energies combine harmoniously, relationships flourish with understanding, respect, and love.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            SUN SIGN COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="sun-sign-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Sun Sign{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("sun-sign-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "sun-sign-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Sun sign compatibility is the most well-known form of zodiac compatibility. Your Sun sign represents your core personality, ego, and conscious self. It is determined by your birth date and reflects your fundamental character traits, motivations, and how you express your identity in the world.</p>
                <p>When evaluating sun sign compatibility, astrologers look at the elemental relationship between two signs. Fire signs (Aries, Leo, Sagittarius) connect through passion and enthusiasm. Earth signs (Taurus, Virgo, Capricorn) bond through practicality and shared values. Air signs (Gemini, Libra, Aquarius) unite through intellectual connection and communication. Water signs (Cancer, Scorpio, Pisces) merge through emotional depth and intuition.</p>
                <p>The most compatible sun sign pairings often occur between signs of the same element, as they share fundamental values and approaches to life. However, complementary elements (Fire with Air, Earth with Water) can create exciting, growth-oriented relationships. Our calculator shows that Leo & Libra (94%), Aries & Leo (96%), and Gemini & Libra (97%) rank among the highest sun sign compatibility scores.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MOON SIGN COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="moon-sign-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Moon Sign{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("moon-sign-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "moon-sign-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Moon sign compatibility reveals the emotional dimension of a relationship. While your Sun sign represents your outer personality, your Moon sign governs your inner emotional world, instinctive reactions, subconscious needs, and how you seek comfort and security. It is determined by the position of the Moon at your exact time and place of birth.</p>
                <p>In relationships, moon sign compatibility is crucial for long-term emotional satisfaction. When two people have compatible Moon signs, they naturally understand each other's emotional needs, respond to stress in similar ways, and provide the kind of emotional support the other person truly craves. Moon signs in the same element create the deepest emotional resonance.</p>
                <p>For example, a Cancer Moon pairs beautifully with a Scorpio or Pisces Moon, creating an emotionally intuitive and deeply nurturing bond. An Aries Moon connects with Leo and Sagittarius Moons through shared enthusiasm and direct emotional expression. Understanding moon sign compatibility can transform how you navigate emotional dynamics in your relationship, helping you build greater empathy and emotional intimacy.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            RISING SIGN COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="rising-sign-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Rising Sign{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("rising-sign-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "rising-sign-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Your Rising sign, also called the Ascendant, is the zodiac sign that was rising on the eastern horizon at the exact moment of your birth. It represents the mask you wear in public, your initial approach to new situations, and the first impression you make on others. In relationships, the Rising sign governs attraction dynamics and how you present yourself to potential partners.</p>
                <p>Rising sign compatibility affects the initial spark between two people. Compatible Rising signs often experience an immediate sense of recognition and ease when they first meet. For instance, a Leo Rising is drawn to the charm and grace of a Libra Rising, while an Aries Rising feels invigorated by the adventurous spirit of a Sagittarius Rising.</p>
                <p>Our Zodiac Compatibility Calculator incorporates your Rising sign to provide a more complete picture of your relationship dynamics. By analyzing how your Sun, Moon, and Rising signs interact with your partner's, we can offer nuanced insights into attraction patterns, emotional resonance, and long-term compatibility that go far beyond simple sun sign matching.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MARRIAGE COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="marriage-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Marriage{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("marriage-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "marriage-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-sm mb-6">Top zodiac pairings for long-term marriage compatibility based on trust, shared values, and emotional harmony.</p>
              <StyledTable
                headers={["Zodiac Pair", "Score", "Strengths"]}
                rows={MARRIAGE_COMPATIBILITY.map(r => [r[0], r[1], r[2]])}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>Marriage compatibility in astrology considers more than just romantic chemistry. It examines shared values, communication styles, financial attitudes, family orientation, and long-term goals. Earth sign pairings like Taurus & Capricorn and Virgo & Capricorn score highest because both partners prioritize stability, loyalty, and building a secure future together. Water sign pairings like Cancer & Scorpio create deep emotional bonds that form the foundation of lasting marriages.</p>
                <p className="mt-4">If you want to deepen your relationship, explore our <a href="/relationship-advice" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Advice</a> guides or try our <a href="/love-tools/love-percentage-calculator" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Love Percentage Calculator</a> for another perspective on your connection.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            SOULMATE COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="soulmate-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Soulmate{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("soulmate-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "soulmate-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Soulmate compatibility represents the deepest level of astrological connection between two people. In zodiac terms, a soulmate is someone whose birth chart aligns with yours in ways that create an almost magnetic pull, a sense of recognition, and a feeling that you have known each other across time and space. These connections often involve intense chemistry, profound understanding, and transformative growth.</p>
                <p>The most recognized soulmate zodiac pairs include Leo & Libra, Cancer & Scorpio, Taurus & Virgo, Pisces & Scorpio, and Gemini & Libra. These pairs consistently score above 90% in our calculator because their elemental and modal energies create natural harmony and deep resonance. However, soulmate connections can also form between less obvious pairings when other chart factors align perfectly.</p>
                <p>Soulmate compatibility is about more than romantic love, it is about spiritual growth and mutual evolution. These relationships challenge you, heal you, and help you become your highest self. Use our calculator to discover your soulmate potential, and explore our <a href="/love-stories/soulmate-stories" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Soulmate Stories</a> for real-life inspiration.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            TRUST COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="trust-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Trust{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("trust-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "trust-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-sm mb-6">Highest trust scores by zodiac sign based on loyalty, consistency, and reliability in relationships.</p>
              <StyledTable
                headers={["Zodiac Sign", "Trust Score", "Traits"]}
                rows={TRUST_SCORES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>Trust is the foundation of any successful relationship, and certain zodiac signs are naturally more inclined toward loyalty and reliability. Taurus, Capricorn, Cancer, and Scorpio top the trust charts because these signs value commitment above almost everything else. Earth signs build trust through consistent actions, while Water signs offer deep emotional loyalty.</p>
                <p className="mt-4">For building trust in your relationship, visit our <a href="/relationship-advice/category/trust" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Trust Guides</a> or read about <a href="/relationship-advice/trust/how-to-build-trust-in-a-relationship" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">How to Build Trust</a> in a relationship.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            COMMUNICATION COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="communication-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Communication{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("communication-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "communication-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-sm mb-6">Top zodiac pairs for communication harmony and intellectual connection.</p>
              <StyledTable
                headers={["Zodiac Pair", "Score", "Communication Style"]}
                rows={[
                  ["Gemini & Libra", "99%", "Natural rapport, endless conversation"],
                  ["Gemini & Aquarius", "98%", "Intellectual fireworks, shared ideas"],
                  ["Leo & Libra", "97%", "Warm, harmonious, socially graceful"],
                  ["Leo & Sagittarius", "96%", "Honest, enthusiastic, inspiring"],
                  ["Libra & Aquarius", "96%", "Progressive, balanced, thoughtful"],
                  ["Aries & Leo", "95%", "Direct, passionate, motivating"],
                  ["Aries & Gemini", "95%", "Energetic, quick-witted, fun"],
                  ["Sagittarius & Aquarius", "95%", "Open-minded, philosophical"],
                  ["Cancer & Pisces", "94%", "Empathetic, intuitive, gentle"],
                  ["Virgo & Capricorn", "93%", "Clear, structured, respectful"],
                ]}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>Communication compatibility is essential for relationship success. Air signs (Gemini, Libra, Aquarius) naturally excel at verbal expression and intellectual exchange. When paired with each other or with Fire signs, they create dynamic, engaging communication patterns. Water signs communicate through emotion and intuition, finding their best matches with other Water or Earth signs who understand their subtle language.</p>
                <p className="mt-4">Improve your relationship communication with our expert <a href="/relationship-advice/category/communication" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Communication Guides</a>.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            PASSION COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="passion-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Passion{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("passion-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "passion-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-sm mb-6">Passion scores by zodiac sign based on romantic intensity, chemistry, and desire.</p>
              <StyledTable
                headers={["Zodiac Sign", "Passion Score", "Traits"]}
                rows={PASSION_SCORES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>Passion in zodiac compatibility is driven by elemental fire and water dynamics. Fire signs (Leo, Aries, Sagittarius) bring heat, spontaneity, and physical enthusiasm to relationships. Water signs (Scorpio, Pisces, Cancer) add emotional depth, sensuality, and romantic intensity. The highest passion scores come from Fire-Fire pairings and Fire-Air combinations, while Water-Water connections create deeply romantic, emotionally charged bonds.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            COMPATIBILITY BY ELEMENTS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="element-compatibility">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Element{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("element-compatibility")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "element-compatibility" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-sm mb-6">How zodiac elements interact in relationships. Same-element pairs score highest for natural understanding.</p>
              <StyledTable
                headers={["Element Pair", "Score", "Signs", "Dynamic"]}
                rows={ELEMENT_COMPATIBILITY}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <h3 className="text-white text-lg font-bold mt-6">Fire Signs (Aries, Leo, Sagittarius)</h3>
                <p>Fire signs are passionate, energetic, and enthusiastic. They bring warmth, inspiration, and spontaneity to relationships. Best matched with other Fire signs or Air signs who fan their flames. Fire signs need partners who appreciate their independence and match their zest for life.</p>
                <h3 className="text-white text-lg font-bold mt-6">Earth Signs (Taurus, Virgo, Capricorn)</h3>
                <p>Earth signs are grounded, practical, and reliable. They value stability, loyalty, and tangible expressions of love. Best matched with other Earth signs or Water signs who nurture their emotional depth. Earth signs build relationships that stand the test of time.</p>
                <h3 className="text-white text-lg font-bold mt-6">Air Signs (Gemini, Libra, Aquarius)</h3>
                <p>Air signs are intellectual, social, and communicative. They thrive on mental stimulation, conversation, and social connection. Best matched with other Air signs or Fire signs who appreciate their ideas. Air signs need partners who engage their minds and respect their need for freedom.</p>
                <h3 className="text-white text-lg font-bold mt-6">Water Signs (Cancer, Scorpio, Pisces)</h3>
                <p>Water signs are emotional, intuitive, and deeply feeling. They bring empathy, creativity, and profound emotional connection to relationships. Best matched with other Water signs or Earth signs who provide stability. Water signs need partners who can handle emotional depth and provide security.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            BEST ZODIAC MATCHES TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="best-zodiac-matches">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Best Zodiac{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Matches
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("best-zodiac-matches")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "best-zodiac-matches" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-sm mb-6">Top 10 most compatible zodiac pairings ranked by overall compatibility score.</p>
              <StyledTable
                headers={["Zodiac Pair", "Score", "Elements", "Why It Works"]}
                rows={BEST_ZODIAC_MATCHES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>The best zodiac matches share either the same element or complementary elements. Same-element pairings enjoy natural understanding and shared values, while complementary pairings (Fire with Air, Earth with Water) create balanced, growth-oriented relationships. The highest-scoring pairs in our calculator combine passion with harmony, loyalty with adventure, and depth with joy.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            CHALLENGING ZODIAC MATCHES
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="challenging-zodiac-matches">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Challenging Zodiac{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Matches
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("challenging-zodiac-matches")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "challenging-zodiac-matches" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>While every relationship can succeed with effort, certain zodiac pairings face more inherent challenges. Opposite element pairings often experience the most friction: Fire & Water (Aries & Cancer, Leo & Scorpio) and Earth & Air (Taurus & Aquarius, Virgo & Gemini). These pairings represent fundamentally different approaches to life, emotions, and communication.</p>
                <p>Fire signs are direct and action-oriented, while Water signs are emotional and reflective. Earth signs need stability and routine, while Air signs crave variety and intellectual stimulation. However, these challenging pairings can also create powerful growth opportunities. The tension between opposite elements can spark transformation, helping both partners evolve in ways they never could alone.</p>
                <p>If you are in a challenging zodiac match, focus on communication, mutual respect, and understanding your differences as complementary strengths rather than obstacles. Our <a href="/relationship-advisor" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Advisor</a> can help you navigate your unique dynamics.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            TIPS FOR BETTER RELATIONSHIPS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="tips-for-better-relationships">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Tips for Better{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Relationships
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("tips-for-better-relationships")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "tips-for-better-relationships" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Whether your zodiac compatibility score is high or low, every relationship can be strengthened with conscious effort and understanding. Here are practical tips inspired by astrological wisdom to help you build a stronger, more fulfilling partnership.</p>
                <h3 className="text-white text-lg font-bold mt-6">1. Communicate Openly and Honestly</h3>
                <p>Communication is the foundation of every great relationship. Air signs naturally excel at this, but all signs can improve their communication skills. Practice active listening, express your needs clearly, and create a safe space for your partner to share their feelings. Avoid assumptions and ask questions when you are unsure. Good communication prevents misunderstandings and deepens emotional intimacy.</p>
                <h3 className="text-white text-lg font-bold mt-6">2. Respect Each Other's Needs</h3>
                <p>Every zodiac sign has unique emotional needs. Fire signs need admiration and excitement, Earth signs need stability and security, Air signs need intellectual stimulation and freedom, Water signs need emotional connection and reassurance. Understanding and respecting these differences is key to relationship harmony. When you honor what your partner needs, they feel seen, valued, and loved.</p>
                <h3 className="text-white text-lg font-bold mt-6">3. Create Quality Time Together</h3>
                <p>Regular quality time strengthens your bond and keeps the romance alive. Plan date nights that honor both partners' preferences. For passionate couples, try adventurous activities. For homebody couples, create cozy rituals. The key is consistency and intention, not grand gestures. Explore our <a href="/date-ideas" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Date Ideas</a> for inspiration.</p>
                <h3 className="text-white text-lg font-bold mt-6">4. Support Personal Growth</h3>
                <p>The best relationships are those where both partners grow together while supporting each other's individual journeys. Encourage your partner's ambitions, celebrate their achievements, and provide comfort during challenges. A relationship should be a safe foundation from which both people can explore their full potential.</p>
                <h3 className="text-white text-lg font-bold mt-6">5. Practice Gratitude and Appreciation</h3>
                <p>Regularly expressing gratitude for your partner strengthens your bond and creates positive momentum in your relationship. Notice the little things they do, acknowledge their efforts, and tell them what you appreciate about them. Gratitude transforms ordinary relationships into extraordinary ones.</p>
                <p className="mt-4">For more relationship guidance, visit our <a href="/relationship-advice" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Advice</a> hub or try our <a href="/love-tools/relationship-compatibility-test" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Compatibility Test</a>.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            COMMON ASTROLOGY MYTHS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="common-astrology-myths">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Common Astrology{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Myths
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("common-astrology-myths")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "common-astrology-myths" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <h3 className="text-white text-lg font-bold mt-2">Myth: Sun Signs Are All That Matter</h3>
                <p>While Sun signs are important, a complete compatibility analysis requires examining Moon signs, Rising signs, and planetary placements. Your Sun sign is just one piece of your astrological profile. Two people with incompatible Sun signs could have perfectly aligned Moon signs or Venus placements that create a powerful connection.</p>
                <h3 className="text-white text-lg font-bold mt-6">Myth: Incompatible Signs Can Never Work</h3>
                <p>Zodiac compatibility is not destiny. Many couples with challenging astrological matches build incredibly strong, loving relationships through communication, compromise, and mutual respect. Astrology is a tool for understanding, not a predictor of failure. Use it to gain insights, not to limit your possibilities.</p>
                <h3 className="text-white text-lg font-bold mt-6">Myth: Mercury Retrograde Destroys Relationships</h3>
                <p>Mercury retrograde periods can cause communication misunderstandings, but they are not relationship-ending events. These periods actually offer opportunities to review, reflect, and realign your relationship. Many couples find that working through retrograde challenges ultimately strengthens their bond.</p>
                <h3 className="text-white text-lg font-bold mt-6">Myth: Your Zodiac Sign Determines Your Personality</h3>
                <p>Astrology offers a framework for understanding personality tendencies, but it does not rigidly determine who you are. Your upbringing, experiences, choices, and personal growth all shape your character. Use astrology as a tool for self-discovery and relationship understanding, not as a limiting label.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            HOW ZODIAC SIGNS AFFECT RELATIONSHIPS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How Zodiac Signs Affect{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Relationships
                </span>
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Zodiac signs influence relationships in profound and subtle ways, shaping everything from initial attraction to long-term compatibility. Each zodiac sign brings unique strengths, challenges, and patterns to romantic partnerships. Understanding how these astrological influences manifest can help couples navigate their relationships with greater awareness, empathy, and connection.</p>
                <p>Fire signs (Aries, Leo, Sagittarius) approach relationships with passion, enthusiasm, and directness. They are natural initiators who bring excitement and adventure to their partnerships. Aries is bold and competitive, Leo is warm and dramatic, and Sagittarius is optimistic and freedom-loving. Fire signs need partners who can match their energy and appreciate their spontaneous nature while providing the admiration and encouragement they crave.</p>
                <p>Earth signs (Taurus, Virgo, Capricorn) are grounded, practical, and loyal partners who value stability and commitment. Taurus is sensual and patient, Virgo is analytical and devoted, and Capricorn is ambitious and responsible. Earth signs build relationships on solid foundations and express love through acts of service, reliability, and tangible support. They need partners who appreciate their steadfastness and understand their need for security.</p>
                <p>Air signs (Gemini, Libra, Aquarius) bring intellectual stimulation, social grace, and communication to relationships. Gemini is curious and adaptable, Libra is harmonious and romantic, and Aquarius is innovative and independent. Air signs thrive on mental connection and need partners who can engage in stimulating conversations and respect their need for social connection and personal freedom.</p>
                <p>Water signs (Cancer, Scorpio, Pisces) offer deep emotional intuition, empathy, and profound sensitivity to relationships. Cancer is nurturing and protective, Scorpio is intense and transformative, and Pisces is dreamy and compassionate. Water signs create emotionally rich partnerships and need partners who can handle their depth, understand their moods, and provide the emotional security they require to fully open their hearts.</p>
                <p>When zodiac signs interact in relationships, their elemental dynamics create predictable patterns. Same-element pairings often experience natural understanding and harmony. Complementary element pairings (Fire with Air, Earth with Water) create balanced, growth-oriented partnerships. Opposing element pairings can face challenges but also offer powerful opportunities for personal growth and transformation. Understanding these dynamics helps couples navigate their differences with compassion and build stronger, more fulfilling relationships.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MOST COMPATIBLE ZODIAC SIGNS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Most Compatible{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Zodiac Signs
                </span>
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Understanding which zodiac signs are most compatible can help you navigate the complex world of relationships and dating. While every relationship is unique, certain zodiac pairings have natural harmonies that create strong foundations for love, trust, and lasting connection. Here is a comprehensive guide to zodiac sign compatibility for all twelve signs.</p>

                <h3 className="text-white text-lg font-bold mt-6">Aries Compatibility</h3>
                <p>Aries is most compatible with Leo, Sagittarius, and Gemini. Aries and Leo create a fiery, passionate dynamic full of adventure and mutual admiration. Aries and Sagittarius share an optimistic, freedom-loving bond that keeps the relationship exciting. Aries and Gemini bring together fire and air, creating a mentally stimulating and energetic partnership. Aries may struggle with Cancer, Capricorn, and Libra, as these signs' more cautious or diplomatic approaches can clash with Aries' directness. Explore more at our <a href="/love-tools/crush-compatibility-test" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Crush Compatibility Test</a>.</p>

                <h3 className="text-white text-lg font-bold mt-6">Taurus Compatibility</h3>
                <p>Taurus finds the best matches with Virgo, Capricorn, and Cancer. Taurus and Virgo share a practical, loyal bond built on mutual respect and shared values. Taurus and Capricorn create a powerful, ambitious partnership focused on long-term stability. Taurus and Cancer form a nurturing, emotionally secure connection. Taurus may have challenges with Aquarius and Leo, as their different paces and priorities can lead to misunderstandings.</p>

                <h3 className="text-white text-lg font-bold mt-6">Gemini Compatibility</h3>
                <p>Gemini's best matches are Libra, Aquarius, and Aries. Gemini and Libra create a harmonious, intellectually stimulating partnership with excellent communication. Gemini and Aquarius share a progressive, freedom-loving bond focused on ideas and innovation. Gemini and Aries bring together mental energy and passion for an exciting dynamic. Gemini may struggle with Virgo and Pisces, as their different approaches to life can create friction.</p>

                <h3 className="text-white text-lg font-bold mt-6">Cancer Compatibility</h3>
                <p>Cancer pairs best with Scorpio, Pisces, and Taurus. Cancer and Scorpio share an intense, emotionally deep bond that creates a powerful soulmate connection. Cancer and Pisces form a dreamy, intuitive partnership filled with romance and creativity. Cancer and Taurus build a nurturing, stable home together. Cancer may have challenges with Aries and Libra, as their different emotional needs can create distance.</p>

                <h3 className="text-white text-lg font-bold mt-6">Leo Compatibility</h3>
                <p>Leo's ideal matches include Libra, Sagittarius, and Gemini. Leo and Libra create a glamorous, romantic partnership filled with warmth and harmony. Leo and Sagittarius share an adventurous, passionate bond full of excitement and mutual inspiration. Leo and Gemini form a dynamic, creative connection that keeps both partners engaged. Leo may find challenges with Scorpio and Taurus, as their different approaches to power and attention can cause tension.</p>

                <h3 className="text-white text-lg font-bold mt-6">Virgo Compatibility</h3>
                <p>Virgo is most compatible with Capricorn, Taurus, and Cancer. Virgo and Capricorn share a practical, ambitious bond built on mutual respect and shared goals. Virgo and Taurus create a stable, loyal partnership focused on building a secure future. Virgo and Cancer form a nurturing, supportive relationship based on care and devotion. Virgo may struggle with Sagittarius and Gemini, as their more spontaneous styles can clash with Virgo's need for order.</p>

                <h3 className="text-white text-lg font-bold mt-6">Libra Compatibility</h3>
                <p>Libra's best matches are Gemini, Leo, and Aquarius. Libra and Gemini create a harmonious, intellectually stimulating partnership with natural rapport. Libra and Leo form a romantic, glamorous bond full of warmth and mutual appreciation. Libra and Aquarius share a progressive, socially conscious connection that values harmony and innovation. Libra may have challenges with Capricorn and Cancer, as their different approaches to emotions and structure can create imbalance.</p>

                <h3 className="text-white text-lg font-bold mt-6">Scorpio Compatibility</h3>
                <p>Scorpio pairs best with Cancer, Pisces, and Virgo. Scorpio and Cancer share an intense, emotionally transformative bond that creates a powerful soulmate connection. Scorpio and Pisces form a deeply intuitive, romantic partnership filled with passion and creativity. Scorpio and Virgo create a loyal, dedicated relationship based on mutual trust and commitment. Scorpio may find challenges with Leo and Aquarius, as their different approaches to power and control can create conflict.</p>

                <h3 className="text-white text-lg font-bold mt-6">Sagittarius Compatibility</h3>
                <p>Sagittarius finds the best matches with Leo, Aries, and Aquarius. Sagittarius and Leo share an adventurous, passionate bond full of excitement and mutual inspiration. Sagittarius and Aries create a dynamic, energetic partnership driven by shared enthusiasm for life. Sagittarius and Aquarius form a freedom-loving, intellectually stimulating connection. Sagittarius may struggle with Virgo and Pisces, as their different paces and needs can create friction.</p>

                <h3 className="text-white text-lg font-bold mt-6">Capricorn Compatibility</h3>
                <p>Capricorn's ideal matches include Taurus, Virgo, and Scorpio. Capricorn and Taurus share a practical, ambitious bond built on mutual respect and shared goals for the future. Capricorn and Virgo create a disciplined, reliable partnership focused on building a secure life together. Capricorn and Scorpio form a powerful, transformative connection based on deep trust and shared determination. Capricorn may have challenges with Aries and Libra, as their different pacing can create frustration.</p>

                <h3 className="text-white text-lg font-bold mt-6">Aquarius Compatibility</h3>
                <p>Aquarius pairs best with Gemini, Libra, and Sagittarius. Aquarius and Gemini share a progressive, intellectually stimulating bond focused on ideas and innovation. Aquarius and Libra create a harmonious, socially conscious partnership that values equality and connection. Aquarius and Sagittarius form an adventurous, freedom-loving relationship full of exploration and growth. Aquarius may struggle with Taurus and Scorpio, as their different approaches to emotions and stability can create distance.</p>

                <h3 className="text-white text-lg font-bold mt-6">Pisces Compatibility</h3>
                <p>Pisces finds the best matches with Scorpio, Cancer, and Taurus. Pisces and Scorpio share an intensely romantic, spiritually connected bond that creates a dreamy, transformative partnership. Pisces and Cancer form a deeply emotional, nurturing relationship filled with intuition and care. Pisces and Taurus create a grounded yet romantic connection that balances dreams with reality. Pisces may have challenges with Gemini and Sagittarius, as their more logical or freedom-oriented approaches can clash with Pisces' emotional depth.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            ZODIAC LOVE COMPATIBILITY CHART
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-8">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                  Zodiac Love{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility Chart
                  </span>
                </h2>
                <p className="text-white/50 text-sm">Complete zodiac pair compatibility ratings</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm" role="table" aria-label="Zodiac compatibility scores for all sign pairs">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="pb-3 font-bold text-white/60" scope="col">Sign 1</th>
                      <th className="pb-3 font-bold text-white/60" scope="col">Sign 2</th>
                      <th className="pb-3 font-bold text-white/60 text-right" scope="col">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayChart.map((row, i) => (
                      <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                        <td className="py-2.5">
                          <span className="text-lg mr-2" aria-hidden="true">{ZODIAC_SIGNS[row.sign1].symbol}</span>
                          <span className="text-white/80">{ZODIAC_SIGNS[row.sign1].name}</span>
                        </td>
                        <td className="py-2.5">
                          <span className="text-lg mr-2" aria-hidden="true">{ZODIAC_SIGNS[row.sign2].symbol}</span>
                          <span className="text-white/80">{ZODIAC_SIGNS[row.sign2].name}</span>
                        </td>
                        <td className={`py-2.5 text-right font-bold ${
                          row.rating === "Excellent" ? "text-emerald-400" :
                          row.rating === "Good" ? "text-amber-400" :
                          row.rating === "Fair" ? "text-orange-400" : "text-white/50"
                        }`}>
                          = {row.rating}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {chartData.length > 20 && (
                <div className="text-center mt-6">
                  <button
                    onClick={() => setShowAllSigns(!showAllSigns)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/[0.12] text-white/70 text-sm font-bold hover:bg-white/[0.06] transition-all"
                    aria-expanded={showAllSigns}
                    aria-label={showAllSigns ? "Show less combinations" : `Show all ${chartData.length} combinations`}
                  >
                    {showAllSigns ? "Show Less" : `Show All ${chartData.length} Combinations`}
                    <ChevronDown className={`w-4 h-4 transition-transform ${showAllSigns ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            STARS SECTION (best matches for user's signs)
        ============================================================ */}
        {result && (
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-8">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                  Best Matches For{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Your Zodiac Signs
                  </span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-4">
                    Best Matches for {ZODIAC_SIGNS[result.your.sun].symbol} {ZODIAC_SIGNS[result.your.sun].name}
                  </h3>
                  <div className="flex justify-center gap-3">
                    {bestForSign(result.your.sun).map((s) => (
                      <ZodiacBadge key={s} sign={s} large />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-lg font-bold mb-4">
                    Best Matches for {ZODIAC_SIGNS[result.partner.sun].symbol} {ZODIAC_SIGNS[result.partner.sun].name}
                  </h3>
                  <div className="flex justify-center gap-3">
                    {bestForSign(result.partner.sun).map((s) => (
                      <ZodiacBadge key={s} sign={s} large />
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
        )}

        {/* ============================================================
            ABOUT THIS CALCULATOR (EEAT)
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="about-this-calculator">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  About This{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Calculator
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("about-this-calculator")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "about-this-calculator" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <div className="space-y-4">
                  <h3 className="text-white font-bold text-base">Educational Purpose</h3>
                  <p>This Zodiac Compatibility Calculator is designed for educational and entertainment purposes. It provides insights based on astrological traditions that have been studied and refined over thousands of years across multiple cultures.</p>
                  
                  <h3 className="text-white font-bold text-base">How Compatibility is Calculated</h3>
                  <p>Our calculator uses a comprehensive algorithm that considers Sun signs (core personality), Moon signs (emotional nature), and Rising signs (social presentation). Predefined compatibility scores for well-known pairings are based on established astrological principles, while dynamic calculations for other combinations use elemental relationships and modal interactions.</p>
                  
                  <h3 className="text-white font-bold text-base">Relationship Guidance</h3>
                  <p>We provide relationship advice and date ideas tailored to your zodiac combination. These suggestions are meant to inspire and guide, not prescribe. Every relationship is unique, and the best guidance comes from open communication with your partner.</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-white font-bold text-base">Updated Regularly</h3>
                  <p>Our compatibility data and algorithms are reviewed regularly to ensure accuracy and relevance. We incorporate feedback from our users and stay current with astrological research to provide the most meaningful experience possible.</p>
                  
                  <h3 className="text-white font-bold text-base">Responsible Disclaimer</h3>
                  <p>Zodiac compatibility is not a substitute for professional relationship counseling. If you are experiencing serious relationship challenges, we encourage you to seek guidance from a qualified therapist or counselor. Use this tool as one of many resources in your relationship journey.</p>
                  
                  <h3 className="text-white font-bold text-base">Transparent Methodology</h3>
                  <p>Compatibility scores range from 0-100% and are calculated using elemental analysis (Fire, Earth, Air, Water), modal qualities (Cardinal, Fixed, Mutable), and traditional astrological pairings. The same zodiac pair always generates identical results, ensuring consistency and reliability.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            FAQ
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="faq-section">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>

              <div className="space-y-3" role="list">
                {[
                  { q: "Which zodiac signs are soulmates?", a: "Classic soulmate zodiac pairs include Leo & Libra, Cancer & Scorpio, Taurus & Virgo, Pisces & Scorpio, and Gemini & Libra. These pairs often feel an instant, deep connection that transcends ordinary relationships." },
                  { q: "What zodiac signs should marry?", a: "Zodiac signs with high marriage compatibility include Taurus & Capricorn, Cancer & Scorpio, Virgo & Capricorn, Leo & Libra, and Taurus & Virgo. These pairings share values and long-term vision." },
                  { q: "Which zodiac sign falls in love fastest?", a: "Aries, Leo, Sagittarius, and Pisces fall in love fastest. Fire signs are passionate and impulsive, diving headfirst into romance. Pisces is a hopeless romantic who falls for the idea of love itself." },
                  { q: "Can zodiac signs predict relationships?", a: "Zodiac signs offer insights into personality and compatibility, but relationships succeed through communication, trust, and mutual effort. Astrology provides a framework for understanding, not a guarantee." },
                  { q: "Are zodiac compatibility calculators accurate?", a: "Zodiac calculators are based on astrological traditions and many find them insightful. They provide a fun, meaningful starting point for understanding relationship dynamics." },
                  { q: "What is the best zodiac match for Leo?", a: "Leo's best matches are Libra, Sagittarius, and Gemini. Libra brings harmony, Sagittarius shares adventure, and Gemini provides mental stimulation." },
                  { q: "What is the best zodiac match for Libra?", a: "Libra's best matches are Gemini, Leo, and Aquarius. Gemini offers intellectual connection, Leo brings passion, and Aquarius shares Libra's love for harmony." },
                  { q: "What is zodiac compatibility?", a: "Zodiac compatibility examines how different signs interact based on their elements (fire, earth, air, water), planetary rulers, and personality traits to determine natural harmony between partners." },
                  { q: "How does a zodiac love calculator work?", a: "It analyzes sun, moon, and rising signs based on birth details and uses astrological principles to generate compatibility scores for love, trust, communication, and marriage." },
                  { q: "What are the most compatible zodiac signs?", a: "Same-element pairs and complementary-element pairs are most compatible: Fire with Fire/Air, Earth with Earth/Water. Top pairs include Leo & Libra, Taurus & Virgo, Cancer & Scorpio." },
                  { q: "How important is moon sign compatibility?", a: "Moon sign compatibility is crucial for emotional connection. It reveals how you express love and what you need emotionally. Same-element moon signs create deep emotional harmony." },
                  { q: "What is a rising sign in compatibility?", a: "The rising sign represents your outer personality and first impressions. It affects initial attraction and how you approach new relationships." },
                  { q: "Do zodiac signs affect marriage compatibility?", a: "Yes, they influence compatibility by highlighting strengths and challenges. Earth signs provide stability, Fire signs bring passion, Air signs offer communication, Water signs add emotional depth." },
                  { q: "What zodiac sign is most faithful?", a: "Taurus, Cancer, Scorpio, and Capricorn are considered most faithful. These signs deeply value loyalty and commit fully to their partners." },
                  { q: "Can zodiac compatibility change over time?", a: "While sun sign compatibility is constant, personal growth and conscious effort can transform relationships. Zodiac is a starting point, not a fixed destiny." },
                  { q: "What are the least compatible zodiac signs?", a: "Opposite elements can struggle: Fire & Water (Aries & Cancer), Earth & Air (Taurus & Aquarius). However, these pairings offer powerful growth opportunities." },
                  { q: "Which zodiac sign is most romantic?", a: "Pisces, Libra, Leo, and Cancer are most romantic. Pisces is dreamy, Libra loves gestures, Leo brings drama, Cancer nurtures with devotion." },
                  { q: "What zodiac signs are most compatible with Virgo?", a: "Virgo is most compatible with Capricorn, Taurus, and Cancer. These signs appreciate Virgo's loyalty, practicality, and dedication." },
                  { q: "What zodiac signs are most compatible with Scorpio?", a: "Scorpio is most compatible with Cancer, Pisces, and Virgo. These signs match Scorpio's depth, loyalty, and emotional intensity." },
                  { q: "Is zodiac love compatibility real?", a: "Based on ancient astrological traditions, many find zodiac insights meaningful. While not scientifically proven, it offers valuable frameworks for self-reflection and relationship growth." },
                ].map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                    role="listitem"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-sm sm:text-base font-bold pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {openFaq === i && (
                      <div id={`faq-answer-${i}`} className="px-4 sm:px-6 pb-4 sm:pb-6">
                        <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            RELATED LOVE TOOLS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Related Love{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Tools
                  </span>
                </h2>
                <p className="text-white/50 text-sm max-w-2xl mx-auto">
                  Explore more premium love and relationship tools from LoveVerse
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { href: "/love-tools/love-percentage-calculator", icon: <Heart className="w-6 h-6" />, title: "Love Calculator", desc: "Calculate your love percentage and see if you're a perfect match", color: "text-pink-400" },
                  { href: "/love-tools/soulmate-calculator", icon: <Gem className="w-6 h-6" />, title: "Soulmate Calculator", desc: "Find your soulmate potential and cosmic connection score", color: "text-fuchsia-400" },
                  { href: "/love-tools/marriage-compatibility-test", icon: <Crown className="w-6 h-6" />, title: "Marriage Compatibility", desc: "Discover your marriage potential and long-term harmony", color: "text-amber-400" },
                  { href: "/love-tools/crush-compatibility-test", icon: <Star className="w-6 h-6" />, title: "Crush Compatibility", desc: "Test your crush compatibility and romantic chemistry", color: "text-amber-400" },
                  { href: "/love-tools/relationship-compatibility-test", icon: <BookHeart className="w-6 h-6" />, title: "Relationship Test", desc: "Evaluate your relationship strength and areas for growth", color: "text-emerald-400" },
                  { href: "/love-tools/relationship-readiness-test", icon: <TrendingUp className="w-6 h-6" />, title: "Relationship Readiness", desc: "Are you ready for a serious relationship? Find out now", color: "text-blue-400" },
                  { href: "/attachment-style-test", icon: <Users className="w-6 h-6" />, title: "Attachment Style Test", desc: "Discover your attachment style and relationship patterns", color: "text-cyan-400" },
                  { href: "/love-tools/flirting-style-quiz", icon: <Zap className="w-6 h-6" />, title: "Flirting Style Quiz", desc: "What's your flirting style? Take the quiz to find out", color: "text-rose-400" },
                  { href: "/love-tools/red-flag-test", icon: <AlertCircle className="w-6 h-6" />, title: "Red Flag Test", desc: "Identify potential red flags in your relationship", color: "text-orange-400" },
                ].map((tool) => (
                  <a
                    key={tool.href}
                    href={tool.href}
                    className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:bg-white/[0.06] hover:scale-[1.02] transition-all duration-300"
                  >
                    <div className={`${tool.color} mb-3`}>{tool.icon}</div>
                    <h3 className="text-white font-bold text-sm mb-1.5">{tool.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{tool.desc}</p>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            YOU MAY ALSO LOVE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  You May Also{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Love
                  </span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { href: "/love-letter-generator", icon: <Gem className="w-5 h-5" />, title: "Love Letter Generator", tag: "Romance", time: "2 min" },
                  { href: "/date-ideas", icon: <CalendarHeart className="w-5 h-5" />, title: "Romantic Date Ideas", tag: "Dating", time: "5 min" },
                  { href: "/proposal-ideas", icon: <Crown className="w-5 h-5" />, title: "Proposal Ideas", tag: "Proposals", time: "8 min" },
                  { href: "/relationship-advice", icon: <BookHeart className="w-5 h-5" />, title: "Relationship Advice", tag: "Guidance", time: "4 min" },
                  { href: "/quotes", icon: <Star className="w-5 h-5" />, title: "Love Quotes Collection", tag: "Inspiration", time: "3 min" },
                  { href: "/messages", icon: <Heart className="w-5 h-5" />, title: "Love Messages", tag: "Texting", time: "2 min" },
                  { href: "/gifts", icon: <Gift className="w-5 h-5" />, title: "Romantic Gifts Guide", tag: "Shopping", time: "6 min" },
                  { href: "/travel", icon: <MapPin className="w-5 h-5" />, title: "Romantic Travel", tag: "Travel", time: "7 min" },
                ].map((article) => (
                  <a
                    key={article.href}
                    href={article.href}
                    className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:bg-white/[0.06] hover:scale-[1.02] transition-all duration-300"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-fuchsia-500/10 text-fuchsia-300 font-bold uppercase tracking-wider">{article.tag}</span>
                      <span className="text-xs text-white/30">{article.time}</span>
                    </div>
                    <div className="text-fuchsia-400 mb-2">{article.icon}</div>
                    <h3 className="text-white font-bold text-sm">{article.title}</h3>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            EXPLORE LOVEVERSE ECOSYSTEM
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Explore{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    LoveVerse
                  </span>
                </h2>
                <p className="text-white/50 text-sm max-w-2xl mx-auto">
                  Your complete relationship ecosystem — from love letters to proposal planning
                </p>
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <a href="/love-tools" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Sparkles className="w-5 h-5 text-fuchsia-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Tools</span>
                </a>
                <a href="/relationship-advice" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <BookHeart className="w-5 h-5 text-fuchsia-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Relationship Advice</span>
                </a>
                <a href="/love-letter-generator" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Gem className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Letters</span>
                </a>
                <a href="/quotes" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Star className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Quotes</span>
                </a>
                <a href="/proposal-ideas" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Crown className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Proposal Ideas</span>
                </a>
                <a href="/date-ideas" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <CalendarHeart className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Date Ideas</span>
                </a>
                <a href="/messages" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Heart className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Messages</span>
                </a>
                <a href="/gifts" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Gift className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Romantic Gifts</span>
                </a>
                <a href="/love-stories" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <BookHeart className="w-5 h-5 text-fuchsia-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Stories</span>
                </a>
                <a href="/travel" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <MapPin className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Romantic Travel</span>
                </a>
                <a href="/relationship-advisor" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">AI Advisor</span>
                </a>
                <a href="/love-tools/categories/compatibility-calculators" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <TrendingUp className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">More Calculators</span>
                </a>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MORE LOVEVERSE TOOLS — CTA
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-8 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none">
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-amber-500/5" />
              <div className="relative z-[1]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-500 to-amber-500 flex items-center justify-center mx-auto mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-7 h-7 sm:w-9 sm:h-9 text-white" aria-hidden="true" />
                </div>
                <h2 className="text-[28px] sm:text-[48px] leading-[1.1] tracking-[-2px] font-black mb-4">
                  Popular LoveVerse{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Tools
                  </span>
                </h2>
                <p className="text-white/50 text-[15px] sm:text-[17px] max-w-2xl mx-auto mb-8 font-medium">
                  Explore our most popular love and relationship tools to deepen your connection
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="/love-tools/love-percentage-calculator"
                    className="inline-flex items-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                  >
                    <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
                    Love Calculator
                  </a>
                  <a
                    href="/love-tools/soulmate-calculator"
                    className="inline-flex items-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_30px_rgba(16,185,129,0.2)]"
                  >
                    <Gem className="w-4 h-4" aria-hidden="true" />
                    Soulmate Calculator
                  </a>
                  <a
                    href="/love-tools"
                    className="inline-flex items-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    All Love Tools
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider/>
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
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 99px; }
      `}</style>
    </>
  );
}