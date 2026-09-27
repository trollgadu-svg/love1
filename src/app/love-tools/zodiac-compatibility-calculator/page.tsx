"use client";

import { useState, useRef, useEffect, useMemo, useCallback, type ReactNode } from "react";
import Link from "next/link";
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

/*
 * ----- Simplified Moon Sign estimate (by birth hour only) -----
 * NOTE: This is NOT an astronomical moon-sign calculation. A real moon sign
 * depends on the Moon's position at the exact date, time, timezone and
 * location of birth. This lookup only maps a 2-hour birth window to a sign so
 * the calculator can offer simplified, entertainment-only moon-sign themes.
 * Index = Math.floor(hour / 2), i.e. [00:00-02:00, 02:00-04:00, ... 22:00-24:00].
 */
const MOON_SIGNS_BY_SLOT: readonly ZodiacKey[] = [
  "CANCER", "LEO", "VIRGO", "LIBRA", "SCORPIO", "SAGITTARIUS",
  "CAPRICORN", "AQUARIUS", "PISCES", "ARIES", "TAURUS", "GEMINI",
];

/*
 * ----- Simplified Rising Sign estimate (by birth hour only) -----
 * NOTE: A true ascendant depends on exact time, timezone, latitude and
 * longitude. This lookup provides a simplified, entertainment-only estimate
 * for rising-sign themed insights — not a real ascendant calculation.
 * Index = Math.floor(hour / 2), i.e. [00:00-02:00, 02:00-04:00, ... 22:00-24:00].
 */
const RISING_SIGNS_BY_SLOT: readonly ZodiacKey[] = [
  "ARIES", "TAURUS", "GEMINI", "CANCER", "LEO", "VIRGO",
  "LIBRA", "SCORPIO", "SAGITTARIUS", "CAPRICORN", "AQUARIUS", "PISCES",
];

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

/* Simplified moon-sign estimate from birth hour (see note above). */
function getMoonSign(h: number): ZodiacKey {
  const slot = h >= 0 && h < 24 ? Math.floor(h / 2) : 11;
  return MOON_SIGNS_BY_SLOT[slot];
}

/* Simplified rising-sign estimate from birth hour (see note above). */
function getRisingSign(h: number): ZodiacKey {
  const slot = h >= 0 && h < 24 ? Math.floor(h / 2) : 11;
  return RISING_SIGNS_BY_SLOT[slot];
}

/* ----- Compatibility Scores ----- */
function getZodiacCompatibility(z1: ZodiacKey, z2: ZodiacKey) {
  const pairs: Record<string, { overall: number; romance: number; trust: number; communication: number; passion: number; marriage: number; strengths: string[]; challenges: string[] }> = {
    "LEO+LIBRA": { overall: 94, romance: 95, trust: 91, communication: 97, passion: 99, marriage: 92, strengths: ["Strong emotional attraction", "Natural communication", "Shared life goals", "High marriage compatibility"], challenges: ["Occasional stubbornness", "Different decision styles"] },
    "ARIES+LEO": { overall: 96, romance: 98, trust: 94, communication: 95, passion: 99, marriage: 93, strengths: ["Explosive chemistry", "Shared adventurous spirit", "Mutual admiration", "Incredible passion"], challenges: ["Competitive tendencies", "Need for attention"] },
    "ARIES+LIBRA": { overall: 91, romance: 93, trust: 88, communication: 94, passion: 96, marriage: 89, strengths: ["Balanced energy", "Complementary traits", "Strong attraction", "Exciting dynamic"], challenges: ["Different pacing", "Decision conflict"] },
    "TAURUS+VIRGO": { overall: 93, romance: 91, trust: 96, communication: 92, passion: 90, marriage: 95, strengths: ["Deep loyalty", "Shared values", "Practical love", "Long-term stability"], challenges: ["Over-cautiousness", "Routine trap"] },
    "TAURUS+CAPRICORN": { overall: 95, romance: 92, trust: 97, communication: 93, passion: 91, marriage: 96, strengths: ["Steady, reliable bond", "Common ambitions", "Mutual respect", "Financial harmony"], challenges: ["Stubbornness", "Slow to change"] },
    "GEMINI+LIBRA": { overall: 97, romance: 96, trust: 93, communication: 99, passion: 95, marriage: 91, strengths: ["Intellectual connection", "Social butterflies", "Endless conversation", "Creative synergy"], challenges: ["Indecisiveness", "Commitment fears"] },
    "GEMINI+AQUARIUS": { overall: 94, romance: 92, trust: 90, communication: 98, passion: 93, marriage: 89, strengths: ["Mental stimulation", "Shared ideals", "Freedom respect", "Progressive love"], challenges: ["Emotional distance", "Unpredictability"] },
    "CANCER+SCORPIO": { overall: 96, romance: 97, trust: 98, communication: 94, passion: 99, marriage: 96, strengths: ["Emotional depth", "Intense loyalty", "Soul-level bond", "Protective love"], challenges: ["Moodiness", "Possessiveness"] },
    "CANCER+PISCES": { overall: 95, romance: 97, trust: 94, communication: 93, passion: 96, marriage: 94, strengths: ["Intuitive connection", "Romantic dreamers", "Emotional safety", "Creative love"], challenges: ["Over-sensitivity", "Escapism"] },
    "LEO+SAGITTARIUS": { overall: 97, romance: 99, trust: 95, communication: 96, passion: 100, marriage: 93, strengths: ["Firework chemistry", "Adventure love", "Mutual inspiration", "Unforgettable romance"], challenges: ["Impulsiveness", "Commitment pacing"] },
    "VIRGO+CAPRICORN": { overall: 94, romance: 90, trust: 97, communication: 93, passion: 89, marriage: 97, strengths: ["Compatible partnership", "Shared discipline", "Reliable love", "Long-term focus"], challenges: ["Over-critical", "Work-life balance"] },
    "LIBRA+AQUARIUS": { overall: 93, romance: 94, trust: 89, communication: 96, passion: 92, marriage: 88, strengths: ["Harmonious union", "Intellectual bond", "Social connection", "Progressive views"], challenges: ["Detachment", "Avoiding conflict"] },
    "SCORPIO+PISCES": { overall: 97, romance: 98, trust: 96, communication: 95, passion: 99, marriage: 95, strengths: ["Magnetic attraction", "Deep emotional resonance", "Deep understanding", "Transformative love"], challenges: ["Intensity overload", "Jealousy"] },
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
              <th key={i} scope="col" className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">{h}</th>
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
/* ----- City suggestions for the optional birth-place field -----
 * A short mixed list of cities (international first, then Indian cities) so the
 * optional field feels relevant to visitors worldwide. Birth place is only a
 * profile detail — it is never used in a compatibility calculation. */
const CITY_SUGGESTIONS = [
  "New York", "London", "Los Angeles", "Chicago", "Toronto", "Sydney", "Dubai",
  "Paris", "Tokyo", "Singapore", "Berlin", "Rome", "Madrid", "Moscow", "Istanbul",
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata",
  "Pune", "Jaipur", "Lucknow", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam",
  "Patna", "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad",
  "Meerut", "Rajkot", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad", "Amritsar",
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
  ["Scorpio & Pisces", "97%", "Water & Water", "Deep emotional bond"],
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

/*
 * Communication Compatibility table data — single source of truth.
 * (Previously duplicated inline in the section and in an unused constant that
 * also contained two malformed pair keys, "GEMINI+LIBRA" / "CANCER+SCORPIO",
 * which did not match the "Sign & Sign" naming used everywhere else.)
 */
const COMMUNICATION_SCORES = [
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
];

/* ----- Section IDs for navigation ----- */
const SECTION_IDS = [
  "what-is-zodiac-compatibility",
  "how-the-calculator-works",
  "sun-sign-compatibility",
  "moon-sign-compatibility",
  "rising-sign-compatibility",
  "marriage-compatibility",
  "love-trust-communication-passion",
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

/* ----- Human-readable labels for the on-page navigation (kept in sync with the H2s) ----- */
const SECTION_LABELS: Record<string, string> = {
  "what-is-zodiac-compatibility": "What Is Zodiac Compatibility?",
  "how-the-calculator-works": "How the Calculator Works",
  "sun-sign-compatibility": "Sun Sign Compatibility",
  "moon-sign-compatibility": "Moon Sign Compatibility",
  "rising-sign-compatibility": "Rising Sign Compatibility",
  "marriage-compatibility": "Compatibility for Marriage",
  "love-trust-communication-passion": "Love, Trust & Communication",
  "soulmate-compatibility": "Soulmate Compatibility",
  "trust-compatibility": "Trust Compatibility",
  "communication-compatibility": "Communication Compatibility",
  "passion-compatibility": "Passion Compatibility",
  "element-compatibility": "Compatibility by Element",
  "best-zodiac-matches": "Best Zodiac Matches",
  "challenging-zodiac-matches": "Challenging Zodiac Matches",
  "tips-for-better-relationships": "Using Compatibility in a Relationship",
  "common-astrology-myths": "Common Astrology Myths",
  "faq-section": "Zodiac Compatibility FAQ",
  "about-this-calculator": "About This Calculator",
};

/*
 * ----- Traditional sign traits + commonly discussed matches -----
 * Describes patterns that are traditionally discussed in astrology.
 * These are not scientific or predictive claims.
 */
const ZODIAC_SIGN_TRAITS: Record<ZodiacKey, { traits: string; matches: string }> = {
  ARIES: { traits: "Direct, passionate and quick to act; values honesty and momentum", matches: "Leo, Sagittarius, Gemini, Aquarius" },
  TAURUS: { traits: "Steady, affectionate and loyal; needs security and consistency", matches: "Virgo, Capricorn, Cancer, Pisces" },
  GEMINI: { traits: "Playful, curious and talkative; connects through conversation and ideas", matches: "Libra, Aquarius, Aries, Leo" },
  CANCER: { traits: "Nurturing, protective and emotionally intuitive; values feeling safe", matches: "Scorpio, Pisces, Taurus, Virgo" },
  LEO: { traits: "Warm, expressive and generous; wants admiration and shared joy", matches: "Aries, Sagittarius, Libra, Gemini" },
  VIRGO: { traits: "Thoughtful, dependable and detail-oriented; shows love through care", matches: "Taurus, Capricorn, Cancer, Scorpio" },
  LIBRA: { traits: "Romantic, diplomatic and harmony-seeking; thrives in partnership", matches: "Gemini, Aquarius, Leo, Sagittarius" },
  SCORPIO: { traits: "Deep, loyal and intense; values emotional honesty and trust", matches: "Cancer, Pisces, Virgo, Capricorn" },
  SAGITTARIUS: { traits: "Adventurous, honest and freedom-loving; needs room to explore", matches: "Leo, Aries, Aquarius, Libra" },
  CAPRICORN: { traits: "Committed, responsible and long-term focused; shows love through action", matches: "Taurus, Virgo, Scorpio, Pisces" },
  AQUARIUS: { traits: "Independent, inventive and open-minded; connects through ideas and friendship", matches: "Gemini, Libra, Sagittarius, Aries" },
  PISCES: { traits: "Romantic, empathetic and imaginative; bonds on an emotional level", matches: "Scorpio, Cancer, Taurus, Capricorn" },
};

/* ----- Visible steps, also used for the HowTo structured data ----- */
const HOW_IT_WORKS_STEPS = [
  {
    title: "Enter your name and birth date",
    text: "Your birth date is converted into your sun sign — the sign most zodiac compatibility readings are based on.",
  },
  {
    title: "Enter your partner's name and birth date",
    text: "The calculator reads your partner's birth date the same way so both sun signs can be compared side by side.",
  },
  {
    title: "Add optional birth time (and birth place)",
    text: "Birth time is optional. If you add it, the calculator uses a simplified estimate to add moon-sign and rising-sign themed insights. Birth place is optional too and is kept as a profile detail only — it is not used in this simplified estimate. Neither field is a full birth-chart calculation.",
  },
  {
    title: "Tap Calculate Compatibility",
    text: "Your zodiac love compatibility score is generated instantly — no signup needed.",
  },
  {
    title: "Read your zodiac love match report",
    text: "You get an overall score plus romance, trust, communication, passion and marriage/long-term themes, along with strengths, challenges, relationship advice, date ideas and gift suggestions.",
  },
];

/*
 * ----- FAQ -----
 * Single source of truth: the visible FAQ section and the FAQPage structured
 * data are both generated from this list, so they can never drift apart.
 */
const FAQ_ITEMS: { q: string; a: string }[] = [
  { q: "What is zodiac compatibility?", a: "Zodiac compatibility is the traditional astrological idea of comparing two people's signs to describe how their personalities, emotional needs and relationship styles might interact. Most zodiac compatibility readings look at sun signs and the four elements — fire, earth, air and water — and some also include moon signs and rising signs." },
  { q: "Is this an astrology compatibility calculator?", a: "Yes. Our zodiac compatibility calculator uses the same sun-sign and elemental principles that any astrology compatibility calculator relies on — it just adds a clearer breakdown across romance, trust, communication, passion and marriage themes." },
  { q: "Can I use this as a horoscope compatibility calculator?", a: "Yes. Horoscope compatibility and zodiac compatibility describe the same tradition of comparing star signs. Enter two birth dates above and you'll get a full horoscope-style compatibility reading in seconds." },
  { q: "Is this a birthday compatibility calculator too?", a: "Yes — since your zodiac sign comes directly from your birth date, this tool doubles as a birthday compatibility calculator. Just enter both birth dates to see your compatibility score." },
  { q: "What's the best free zodiac compatibility test?", a: "A good free zodiac compatibility test should cover more than one score — ours includes romance, trust, communication, passion and marriage compatibility, all generated instantly with no signup required." },
  { q: "How does a zodiac compatibility calculator work?", a: "A zodiac compatibility calculator converts each person's birth date into a sun sign, then compares the two signs using traditional astrological patterns such as element pairings. Our calculator also breaks the result into five themes: romance, trust, communication, passion, and marriage or long-term compatibility." },
  { q: "Can I calculate zodiac compatibility by birth date?", a: "Yes. A birth date is all you need for a sun sign comparison. Enter your birth date and your partner's birth date above and the calculator identifies both star signs and generates your zodiac love match score. Birth time is optional and only adds simplified moon and rising sign themes." },
  { q: "What are the most compatible zodiac signs?", a: "Traditionally, signs of the same element are described as the most natural matches — for example Aries with Leo (fire), Taurus with Capricorn (earth), Gemini with Libra (air) and Cancer with Scorpio (water). Complementary pairs such as fire with air and earth with water are also commonly described as strong, balanced matches." },
  { q: "Which zodiac signs make good couples?", a: "Classic astrological pairings include Aries & Leo, Taurus & Virgo, Gemini & Libra, Cancer & Scorpio, Leo & Libra and Virgo & Capricorn. These are long-standing traditions rather than guarantees — real relationships depend on far more than star signs." },
  { q: "Does moon sign compatibility matter?", a: "In astrology, the moon sign is linked to emotional needs and how someone gives and receives affection, so many astrologers treat it as important for long-term comfort. A true moon sign requires the exact date, time, time zone and place of birth. Our calculator's moon insight is a simplified estimate based on birth time only." },
  { q: "What is rising sign compatibility?", a: "The rising sign, or ascendant, describes the impression you make and how you approach new situations, which some astrologers link to initial attraction. A real ascendant needs an exact birth time plus location. Our calculator uses a simplified birth-time estimate for rising sign themes." },
  { q: "Can zodiac compatibility predict a relationship?", a: "No. Zodiac compatibility describes traditional astrological patterns; it cannot predict whether a specific relationship will succeed or fail. It works best as a light-hearted prompt for reflection and conversation." },
  { q: "Are zodiac compatibility calculators accurate?", a: "They are consistent rather than scientifically accurate. The same two signs always produce the same result in our calculator, but astrology has not been shown to predict relationship outcomes — so treat the score as entertainment-oriented interpretation." },
  { q: "Can incompatible zodiac signs have successful relationships?", a: "Absolutely. Many couples with traditionally challenging pairings build happy, lasting relationships. Communication, trust, shared values and mutual effort matter far more than star sign compatibility." },
  { q: "How is zodiac compatibility different from a full birth chart?", a: "Zodiac compatibility usually compares sun signs, and sometimes moon and rising signs. A full birth chart is calculated from the exact date, time and place of birth and includes planetary placements, houses and aspects. Our calculator uses sun signs plus simplified moon and rising estimates — it is not a full birth chart." },
  { q: "Is zodiac compatibility scientific?", a: "No. Astrology is not scientifically proven to predict personality or relationship outcomes. LoveVerse presents zodiac compatibility as an astrology-inspired tool for entertainment and self-reflection." },
  { q: "What zodiac signs should marry?", a: "Traditional astrology often highlights Taurus & Capricorn, Cancer & Scorpio, Virgo & Capricorn, Taurus & Virgo and Leo & Libra as steady, value-driven marriage pairings. Treat these as conversation starters rather than decision-makers." },
  { q: "Which zodiac sign falls in love fastest?", a: "Aries, Leo, Sagittarius and Pisces are traditionally described as falling in love quickly — fire signs for their impulsive enthusiasm, and Pisces for its romantic idealism." },
  { q: "What is the best zodiac match for Leo?", a: "Leo's most commonly suggested matches are Libra, Sagittarius, Gemini and Aries. Libra brings harmony and admiration, Sagittarius shares the adventure, and Gemini keeps the conversation lively." },
  { q: "What is the best zodiac match for Libra?", a: "Libra is usually paired with Gemini, Leo, Aquarius and Sagittarius. Gemini offers mental connection, Leo brings warmth and romance, and Aquarius shares Libra's love of balance and fairness." },
  { q: "What are the least compatible zodiac signs?", a: "Astrologers most often flag opposite elements — fire with water (Aries & Cancer, Leo & Scorpio) and earth with air (Taurus & Aquarius, Virgo & Gemini). These are described as growth-oriented or learning pairings rather than impossible ones." },
  { q: "Which zodiac sign is the most romantic?", a: "Pisces, Libra, Leo and Cancer are traditionally seen as the most romantic signs — Pisces for its dreamy idealism, Libra for grand gestures, Leo for expressive passion and Cancer for devoted care." },
  { q: "What zodiac signs are most compatible with Virgo?", a: "Virgo is commonly matched with Taurus, Capricorn, Cancer and Scorpio, signs described as appreciating Virgo's reliability, care and attention to detail." },
  { q: "What zodiac signs are most compatible with Scorpio?", a: "Scorpio is commonly matched with Cancer, Pisces, Virgo and Capricorn, signs described as comfortable with Scorpio's depth, loyalty and intensity." },
  { q: "Do zodiac signs affect marriage compatibility?", a: "In astrology, signs are used to describe how partners might handle stability, communication and emotional needs. Scientifically, astrology has not been shown to predict marital outcomes, so use zodiac marriage compatibility as inspiration rather than proof." },
  { q: "What zodiac sign is most faithful?", a: "Taurus, Cancer, Scorpio and Capricorn are commonly described as the most loyal signs because they are said to value commitment and consistency. That is tradition and stereotype, not a reliable measure of an individual partner." },
  { q: "Can zodiac compatibility change over time?", a: "Sun sign compatibility is fixed, but people are not. Personal growth, communication and consistent effort change relationships far more than star signs do — which is why astrology is a starting point, not a destiny." },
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

  /* ---- Reading Progress & Scroll Spy (rAF-throttled to keep scrolling smooth) ---- */
  useEffect(() => {
    let frame = 0;
    let lastProgress = -1;
    let lastShowBackToTop = false;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      // Only update state when the value actually changed, to avoid re-rendering the page on every scroll tick.
      if (Math.abs(progress - lastProgress) >= 0.5) {
        lastProgress = progress;
        setReadingProgress(progress);
      }
      const nextShowBackToTop = scrollTop > 600;
      if (nextShowBackToTop !== lastShowBackToTop) {
        lastShowBackToTop = nextShowBackToTop;
        setShowBackToTop(nextShowBackToTop);
      }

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

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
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

    /*
     * Result labels are descriptive, not deterministic — a high band means
     * "traditionally described as highly compatible", never a prediction that
     * the relationship will succeed.
     */
    const category =
      compat.overall >= 94 ? "High Compatibility"
        : compat.overall >= 85 ? "Strong Compatibility"
          : compat.overall >= 75 ? "Positive Compatibility"
            : "Growth & Understanding";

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
    const text = `✨ LOVEVERSE ZODIAC COMPATIBILITY ✨\n\n${result.your.name} ${ZODIAC_SIGNS[result.your.sun].symbol} ♡ ${ZODIAC_SIGNS[result.partner.sun].symbol} ${result.partner.name}\n${result.compat.overall}% - ${result.category}\n\nwww.myloveverse.com`;
    try {
      await navigator.share({ title: "LoveVerse Zodiac Compatibility", text, url: "https://www.myloveverse.com" });
    } catch {
      await navigator.clipboard.writeText(text);
    }
  };

  const handleCityInput = (value: string, setter: (v: string) => void, suggester: (v: string[]) => void) => {
    setter(value);
    if (value.length > 0) {
      suggester(CITY_SUGGESTIONS.filter(c => c.toLowerCase().includes(value.toLowerCase())).slice(0, 5));
    } else {
      suggester([]);
    }
  };

  /* ---- Compatibility Chart ----
   * The 66 sign pairs never change, so the table is memoised instead of being
   * rebuilt on every scroll-driven re-render. */
  const allSigns = useMemo(() => Object.keys(ZODIAC_SIGNS) as ZodiacKey[], []);
  const chartData = useMemo(() => {
    const rows: { sign1: ZodiacKey; sign2: ZodiacKey; rating: string }[] = [];
    allSigns.forEach((s1, i) => {
      allSigns.slice(i).forEach((s2) => {
        if (s1 !== s2) {
          const c = getZodiacCompatibility(s1, s2);
          const rating = c.overall >= 90 ? "Excellent" : c.overall >= 80 ? "Good" : c.overall >= 70 ? "Fair" : "Moderate";
          rows.push({ sign1: s1, sign2: s2, rating });
        }
      });
    });
    return rows;
  }, [allSigns]);
  const displayChart = showAllSigns ? chartData : chartData.slice(0, 20);

  /* ---- Best/Worst for a Sign ---- */
  const bestForSign = (s: ZodiacKey): ZodiacKey[] => {
    const scores = allSigns.filter(s2 => s2 !== s).map(s2 => ({ sign: s2, score: getZodiacCompatibility(s, s2).overall }));
    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, 3).map(s => s.sign);
  };

  /* ---- TOC (render function — declared once per render, not a nested component) ---- */
  const renderTableOfContents = () => (
    <nav className="space-y-1" aria-label="Table of Contents">
      {SECTION_IDS.map((id) => {
        const label = SECTION_LABELS[id]
          ?? id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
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
      {/* One consolidated WebApplication schema for this calculator.
          Organization and WebSite schemas are rendered site-wide by the root
          layout, so they are not duplicated here. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Zodiac Compatibility Calculator",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            url: "https://www.myloveverse.com/love-tools/zodiac-compatibility-calculator",
            description:
              "Astrology-inspired entertainment calculator that compares two zodiac signs by birth date and describes romance, trust, communication, passion and long-term (marriage) compatibility themes for fun and self-reflection. Astrology is not scientifically proven to predict relationship outcomes.",
            browserRequirements: "Requires JavaScript",
            isAccessibleForFree: true,
            author: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" },
            publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" },
          }),
        }}
      />
      {/* Organization and WebSite JSON-LD are rendered site-wide in the root
          layout (src/app/layout.tsx) and are intentionally not repeated here. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "LoveVerse", item: "https://www.myloveverse.com" },
              { "@type": "ListItem", position: 2, name: "Love Tools", item: "https://www.myloveverse.com/love-tools" },
              { "@type": "ListItem", position: 3, name: "Zodiac Compatibility Calculator", item: "https://www.myloveverse.com/love-tools/zodiac-compatibility-calculator" },
            ],
          }),
        }}
      />
      {/* HowTo schema — generated from the same step list that is visibly rendered
          in the "How the Zodiac Compatibility Calculator Works" section. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Use the Zodiac Compatibility Calculator",
            description: "The steps shown on this page for comparing two zodiac signs by birth date with the LoveVerse zodiac compatibility calculator.",
            step: HOW_IT_WORKS_STEPS.map((step, index) => ({
              "@type": "HowToStep",
              position: index + 1,
              name: step.title,
              text: step.text,
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            /* Generated from FAQ_ITEMS so the structured data always matches the visible FAQ. */
            mainEntity: FAQ_ITEMS.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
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
          <div className="max-w-6xl mx-auto text-center">
            {/* BADGE */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-xs sm:text-sm font-black tracking-[0.2em] uppercase">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                Free Astrology Tool
              </div>
            </div>

            {/* TITLE */}
            <div className="mb-6 sm:mb-10">
              <h1 className="text-[34px] sm:text-[46px] lg:text-[62px] xl:text-[78px] font-black tracking-[-0.08em] leading-[0.95] break-words">
                Zodiac
                <span className="block bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-2">
                  Compatibility Calculator
                </span>
              </h1>
              <p className="text-white/50 text-[15px] sm:text-[18px] leading-relaxed max-w-3xl mx-auto font-medium mt-4 sm:mt-6">
                Use our free zodiac compatibility calculator by birth date to explore your love match —
                also known as an astrology compatibility calculator, horoscope compatibility calculator,
                or birthday compatibility test. Compare two zodiac signs across romance, trust,
                communication, passion, and long-term relationship compatibility.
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
              <TrustBadge icon={<Star className="w-3 h-3 fill-amber-400" />} text="Astrology-Inspired" />
              <TrustBadge icon={<Heart className="w-3 h-3 text-fuchsia-400" />} text="Free Forever" />
              <TrustBadge icon={<Zap className="w-3 h-3 text-amber-400" />} text="Instant Results" />
              <TrustBadge icon={<ShieldCheck className="w-3 h-3 text-emerald-400" />} text="No Signup Required" />
              <TrustBadge icon={<Users className="w-3 h-3 text-blue-400" />} text="Based on Zodiac Signs" />
              <TrustBadge icon={<Award className="w-3 h-3 text-fuchsia-400" />} text="Detailed Report" />
            </div>
          </div>
        </section>

        {/* ============================================================
            JUMP TO SECTION NAVIGATION
            (the only in-page navigation on this page — there is no
            floating/desktop sidebar table of contents)
        ============================================================ */}
        <div className="sticky top-0 z-40 px-4 sm:px-6 lg:px-10 py-2 bg-[#0f0a2e]/90 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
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
            <div id="mobile-toc-menu" className="max-w-6xl mx-auto mt-3 pb-3 border-t border-white/[0.06] pt-3">
              {renderTableOfContents()}
            </div>
          )}
        </div>

        {/* ============================================================
            CALCULATOR SECTION
        ============================================================ */}
        <section id="calculator" className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            {/* Compact intro — keeps the calculator itself near the top of the page */}
            <div id="zodiac-calculator-intro" className="text-center mb-6 sm:mb-8">
              <h2 className="text-[22px] sm:text-[32px] leading-tight tracking-[-1px] font-black mb-3">
                Zodiac Compatibility Calculator by{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Birth Date
                </span>
              </h2>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.8] max-w-3xl mx-auto">
                Enter both people&rsquo;s birth dates and this zodiac match calculator identifies each sun sign,
                then compares the pair across romance, trust, communication, passion and marriage or
                long-term compatibility themes. Birth time is optional — if you add it, the calculator uses
                a simplified estimate for moon-sign and rising-sign themed insights, not a full birth-chart
                calculation. Results come from astrological traditions and are meant for entertainment and
                self-reflection, not scientific prediction.
              </p>
              <p className="text-white/40 text-[13px] sm:text-[14px] mt-3">
                Prefer a name-based number instead? Try our{" "}
                <Link href="/love-games/love-calculator" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">
                  love calculator
                </Link>{" "}
                or the{" "}
                <Link href="/love-tools/love-percentage-calculator" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">
                  love percentage calculator
                </Link>.
              </p>
            </div>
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
                        aria-describedby="zodiac-calculator-intro"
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
                          aria-describedby="birth-time-note"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label htmlFor="yourBirthPlace" className="block mb-1.5 text-sm font-medium text-white/40">Birth Place <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
                        <input
                          id="yourBirthPlace" type="text" placeholder="Start typing a city" value={yourBirthPlace}
                          onChange={(e) => handleCityInput(e.target.value, setYourBirthPlace, setCitySuggestions1)}
                          className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-10 pr-4 text-base text-white placeholder:text-white/30 outline-none focus:border-fuchsia-400/50 focus:shadow-[0_0_20px_rgba(217,70,239,0.1)] transition-all duration-300 font-medium"
                          autoComplete="off"
                          role="combobox"
                          aria-expanded={citySuggestions1.length > 0}
                          aria-haspopup="listbox"
                          aria-autocomplete="list"
                          aria-controls="yourBirthPlace-listbox"
                        />
                      </div>
                      {citySuggestions1.length > 0 && (
                        <div id="yourBirthPlace-listbox" className="absolute z-10 mt-1 w-full rounded-xl bg-gray-900/95 border border-white/[0.08] backdrop-blur-xl overflow-hidden shadow-lg" role="listbox">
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
                        aria-describedby="zodiac-calculator-intro"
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
                          aria-describedby="birth-time-note"
                        />
                      </div>
                    </div>
                    <div className="relative">
                      <label htmlFor="partnerBirthPlace" className="block mb-1.5 text-sm font-medium text-white/40">Birth Place <span className="text-white/20">(optional)</span></label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" aria-hidden="true" />
                        <input
                          id="partnerBirthPlace" type="text" placeholder="Start typing a city" value={partnerBirthPlace}
                          onChange={(e) => handleCityInput(e.target.value, setPartnerBirthPlace, setCitySuggestions2)}
                          className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-10 pr-4 text-base text-white placeholder:text-white/30 outline-none focus:border-pink-400/50 focus:shadow-[0_0_20px_rgba(236,72,153,0.1)] transition-all duration-300 font-medium"
                          autoComplete="off"
                          role="combobox"
                          aria-expanded={citySuggestions2.length > 0}
                          aria-haspopup="listbox"
                          aria-autocomplete="list"
                          aria-controls="partnerBirthPlace-listbox"
                        />
                      </div>
                      {citySuggestions2.length > 0 && (
                        <div id="partnerBirthPlace-listbox" className="absolute z-10 mt-1 w-full rounded-xl bg-gray-900/95 border border-white/[0.08] backdrop-blur-xl overflow-hidden shadow-lg" role="listbox">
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

                {/* OPTIONAL-FIELD NOTE (referenced by aria-describedby on the birth time inputs) */}
                <p id="birth-time-note" className="mt-6 text-center text-white/40 text-xs sm:text-[13px] leading-relaxed max-w-2xl mx-auto">
                  Birth time and birth place are both optional. When a birth time is given, the calculator adds
                  simplified, entertainment-only moon-sign and rising-sign themes using the birth-hour mapping
                  described on this page — it is not an astronomical birth-chart calculation. Birth place is kept
                  as a profile detail only and does not change any score.
                </p>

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
        <div ref={resultRef} className="px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20 space-y-8 max-w-6xl mx-auto">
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

            {/* Score disclaimer — what the number does and does not mean */}
            <p className="text-white/40 text-xs sm:text-[13px] leading-relaxed max-w-2xl mx-auto border-t border-white/[0.06] pt-5 mb-6">
              Compatibility scores are entertainment-oriented interpretations based on traditional zodiac
              compatibility patterns. They are not scientific measurements and do not determine whether a
              relationship will succeed.
            </p>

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
              <p className="text-white/40 text-xs sm:text-[13px] leading-relaxed max-w-2xl mx-auto">
                Sun signs are read from birth dates. Moon and rising signs are simplified estimates derived
                from birth time and are shown for entertainment and self-reflection — not a full birth-chart
                calculation.
              </p>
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
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Moon (estimated)</p>
                    <ZodiacBadge sign={result.your.moon} large />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Rising (estimated)</p>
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
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Moon (estimated)</p>
                    <ZodiacBadge sign={result.partner.moon} large />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-2">Rising (estimated)</p>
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
            <div className="space-y-4 max-w-6xl mx-auto">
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
              <p className="text-white/50 text-sm max-w-3xl mx-auto">
                Our astrology-inspired model rates this pairing{" "}
                <span className="text-amber-300 font-bold">{result.compat.marriage}%</span> for marriage
                and long-term compatibility themes. It is an entertainment interpretation of traditional
                zodiac patterns — not a prediction that a relationship will last.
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
              www.myloveverse.com
            </p>
          </GlassCard>
        </div>
        )}

        {/* ============================================================
            DAILY LOVE HOROSCOPE SECTION
        ============================================================ */}
        {result && (
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-12">
              <div className="text-center mb-8">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                  Daily Love{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Horoscope
                  </span>
                </h2>
                <p className="text-white/50 text-sm">
                  A light-hearted, entertainment-only take on your zodiac pair&rsquo;s romantic energy
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 text-center">
                  <ZodiacBadge sign={result.your.sun} large />
                  <p className="text-white/60 text-sm mt-3 leading-relaxed">
                    In this light-hearted reading, romantic energy is high for {ZODIAC_SIGNS[result.your.sun].name} today,
                    which makes it a pleasant moment for heartfelt conversations and thoughtful gestures.
                    It is horoscope flavour, not a forecast.
                  </p>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 text-center">
                  <ZodiacBadge sign={result.partner.sun} large />
                  <p className="text-white/60 text-sm mt-3 leading-relaxed">
                    {ZODIAC_SIGNS[result.partner.sun].name} is described as especially warm in this
                    entertainment-only reading — a fun excuse for surprises, quality time and closeness.
                    Nothing here tells you how your partner will actually feel.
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
          <div className="max-w-6xl mx-auto">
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
                  answer="Zodiac compatibility is a traditional astrological way of comparing the birth signs of two people. Most readings, including this calculator, start with sun signs and the four elements (fire, earth, air, water); moon and rising signs are sometimes added as extra themes. It is a longstanding cultural tradition rather than a scientific measurement."
                />
                <FeaturedSnippet
                  question="How accurate is zodiac compatibility?"
                  answer="There is no scientific evidence that zodiac signs determine relationship outcomes, so accuracy cannot really be measured. What this calculator offers is consistency — the same two signs always produce the same astrology-inspired score — plus a familiar cultural vocabulary for talking about a relationship."
                />
                <FeaturedSnippet
                  question="What zodiac signs are soulmates?"
                  answer="Astrology traditions often single out pairs such as Leo & Libra, Cancer & Scorpio, Taurus & Virgo, Pisces & Scorpio and Gemini & Libra as especially resonant. These are cultural favourites rather than proof of a soulmate, and no sign pairing can show whether a particular relationship will last."
                />
                <FeaturedSnippet
                  question="Best zodiac signs for marriage?"
                  answer="Traditional astrology often highlights Taurus & Capricorn, Virgo & Capricorn, Cancer & Scorpio and Leo & Libra — which score 96%, 97%, 96% and 92% in the astrology-inspired model used here. Treat those numbers as conversation starters about shared values and long-term goals, not as a marriage forecast."
                />
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            SEO: What Is Zodiac Compatibility?
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="what-is-zodiac-compatibility">
          <div className="max-w-6xl mx-auto">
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
                <p>Zodiac compatibility is a long-standing astrological tradition of comparing two signs to describe how personalities, emotional needs and relationship styles may interact. It draws on much older Babylonian and Greek astrology, in which the twelve signs were grouped into four elements, and it is best read as a cultural framework for reflection rather than a science.</p>
                <p>At its core, zodiac compatibility compares the elemental relationship between signs. The twelve zodiac signs are divided into four elements: Fire (Aries, Leo, Sagittarius), Earth (Taurus, Virgo, Capricorn), Air (Gemini, Libra, Aquarius), and Water (Cancer, Scorpio, Pisces). Signs in the same element are traditionally described as understanding each other naturally, while complementary elements (Fire with Air, Earth with Water) are described as creating a dynamic, balanced pairing.</p>
                <p>Our Zodiac Compatibility Calculator starts with the sun-sign comparison, then adds optional, simplified moon-sign and rising-sign themes when you provide a birth time. That gives you a five-part reading of romance, trust, communication, passion, and long-term (marriage) compatibility. It is an astrology-inspired lens on your relationship for fun and self-reflection — not a full birth chart, and not a prediction of relationship outcomes.</p>
                <p>Zodiac compatibility remains a popular way to talk about relationships. Astrology has not been shown to predict relationship success, but the framework is a familiar, low-stakes way to reflect on personality differences, communication styles and emotional needs — which is how this calculator presents it.</p>
                <p>Zodiac compatibility is usually discussed in terms of elemental energies. Fire signs are associated with passion and spontaneity, Earth signs with stability and practicality, Air signs with conversation and social ease, and Water signs with emotional depth and intuition. In astrology, a harmonious mix of these energies is traditionally described as supporting understanding and affection.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            HOW THE CALCULATOR WORKS (visible steps — also powers the HowTo schema)
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="how-the-calculator-works">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  How the Zodiac Compatibility{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Calculator Works
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("how-the-calculator-works")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "how-the-calculator-works" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <ol className="space-y-4">
                {HOW_IT_WORKS_STEPS.map((step, i) => (
                  <li key={step.title} className="flex items-start gap-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 sm:p-5">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-amber-500 text-white text-sm font-black flex items-center justify-center" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">{step.title}</h3>
                      <p className="text-white/50 text-sm leading-relaxed">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                Results are deterministic: the same two signs always produce the same score in our model, so
                you can compare pairs fairly. If you would like a name-based reading instead, try the{" "}
                <Link href="/love-games/love-calculator" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">
                  love calculator
                </Link>
                , browse more{" "}
                <Link href="/love-tools/categories/compatibility-calculators" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">
                  relationship compatibility tools
                </Link>
                , or play the{" "}
                <Link href="/love-games/couple-quiz" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">
                  couple quiz
                </Link>{" "}
                with your partner.
              </p>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            SUN SIGN COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="sun-sign-compatibility">
          <div className="max-w-6xl mx-auto">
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
                <p>Sun sign compatibility is the most widely known form of zodiac compatibility. In astrology, your Sun sign is treated as representing your core personality and conscious self, and it comes straight from your birth date — which is why a birth date is all this calculator needs.</p>
                <p>When evaluating sun sign compatibility, astrologers look at the elemental relationship between two signs. Fire signs (Aries, Leo, Sagittarius) are linked with passion and enthusiasm. Earth signs (Taurus, Virgo, Capricorn) with practicality and shared values. Air signs (Gemini, Libra, Aquarius) with conversation and ideas. Water signs (Cancer, Scorpio, Pisces) with emotional depth and intuition.</p>
                <p>The pairings traditionally considered most compatible are often between signs of the same element, since they are said to share basic values and approaches to life. Complementary elements (Fire with Air, Earth with Water) are described as creating exciting, growth-oriented relationships. In the astrology-inspired scores used here, Leo &amp; Libra (94%), Aries &amp; Leo (96%) and Gemini &amp; Libra (97%) are among the highest sun-sign pairings.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MOON SIGN COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="moon-sign-compatibility">
          <div className="max-w-6xl mx-auto">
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
                <p>Moon sign compatibility reveals the emotional dimension of a relationship. While your Sun sign represents your outer personality, your Moon sign governs your inner emotional world, instinctive reactions, subconscious needs, and how you seek comfort and security. In traditional astrology it is determined by the position of the Moon at your exact date, time and place of birth.</p>
                <p>In relationships, astrologers treat moon sign compatibility as relevant to long-term emotional comfort. When two Moon signs are described as compatible, the pair is said to understand emotional needs more easily, respond to stress in similar ways and offer the kind of support the other person values. Moon signs in the same element are traditionally described as creating the deepest emotional resonance.</p>
                <p>For example, a Cancer Moon is traditionally paired with Scorpio or Pisces Moons for an intuitive, nurturing bond, while an Aries Moon is linked with Leo and Sagittarius Moons through shared enthusiasm and direct emotional expression. These themes can be a useful prompt for talking about empathy and emotional intimacy — but note that in this calculator they come from a simplified birth-hour estimate.</p>
                <p className="text-white/40 text-[13px] sm:text-[14px] border-l-2 border-fuchsia-500/30 pl-4">How our calculator handles moon signs: birth time is converted with a simplified birth-hour estimate, so moon-sign results are entertainment-oriented themes rather than a precise lunar position. A true moon sign requires the exact date, time, time zone and place of birth — see <Link href="#about-this-calculator" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">about this calculator</Link> for the full method.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            RISING SIGN COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="rising-sign-compatibility">
          <div className="max-w-6xl mx-auto">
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
                <p>Your Rising sign, also called the Ascendant, is traditionally defined as the zodiac sign that was rising on the eastern horizon at the moment of your birth. In astrology it is described as the impression you make in public, your approach to new situations and how you come across to others. In relationships it is linked with attraction and first impressions.</p>
                <p>Rising sign compatibility is traditionally discussed as an influence on the initial spark between two people. Compatible Rising signs are described as meeting with an immediate sense of recognition and ease. For instance, a Leo Rising is said to be drawn to the charm and grace of a Libra Rising, while an Aries Rising is described as energised by the adventurous spirit of a Sagittarius Rising.</p>
                <p>Our Zodiac Compatibility Calculator adds a simplified rising-sign estimate from the birth time you enter. Because a true ascendant depends on the exact birth time, time zone and birthplace, we deliberately label it an estimate and keep it as a light, entertainment-only layer on top of the sun-sign comparison.</p>
                <p className="text-white/40 text-[13px] sm:text-[14px] border-l-2 border-fuchsia-500/30 pl-4">In short: sun sign = calculated from your birth date. Moon and rising signs on this page = simplified birth-time estimates for entertainment and self-reflection, not astronomical calculations.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MARRIAGE COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="marriage-compatibility">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Zodiac Compatibility for{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Marriage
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
              <p className="text-white/50 text-sm mb-6">Astrology-inspired long-term scores for pairings traditionally described as steady and value-driven.</p>
              <StyledTable
                headers={["Zodiac Pair", "Score", "Strengths"]}
                rows={MARRIAGE_COMPATIBILITY.map(r => [r[0], r[1], r[2]])}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>In astrology, marriage compatibility is about more than romantic chemistry: it also looks at shared values, communication styles, attitudes to money, family orientation and long-term goals. Earth sign pairings such as Taurus &amp; Capricorn and Virgo &amp; Capricorn rate highest in the astrology-inspired table above, and traditional readings describe both signs as prioritising stability, loyalty and a secure future. Water sign pairings such as Cancer &amp; Scorpio are described in the same tradition as emotionally close and durable.</p>
                <p className="mt-4">If you want to deepen your relationship, explore our <Link href="/relationship-advice" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Advice</Link> guides or try our <Link href="/love-tools/love-percentage-calculator" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Love Percentage Calculator</Link> for another perspective on your connection.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            LOVE, TRUST, COMMUNICATION & PASSION OVERVIEW
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="love-trust-communication-passion">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Love, Trust, Communication and{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Passion Compatibility
                  </span>
                </h2>
                <button
                  onClick={() => copySectionLink("love-trust-communication-passion")}
                  className="shrink-0 p-2 rounded-lg hover:bg-white/[0.06] transition-colors"
                  aria-label="Copy link to this section"
                >
                  {copiedId === "love-trust-communication-passion" ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-white/30" />}
                </button>
              </div>
              <p className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] mb-6">
                One number rarely tells the whole story. Love compatibility by zodiac sign is traditionally
                described across four dimensions, and the sections below look at each of them in turn so you
                can see where a pairing is naturally at ease and where it may need more understanding.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { id: "soulmate-compatibility", title: "Romance & love", text: "Affection, attraction and the feeling of being emotionally understood." },
                  { id: "trust-compatibility", title: "Trust", text: "Loyalty, consistency and emotional safety between the two signs." },
                  { id: "communication-compatibility", title: "Communication", text: "How easily the pair talks, listens and works through friction." },
                  { id: "passion-compatibility", title: "Passion", text: "Chemistry, desire and physical warmth in the connection." },
                ].map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:bg-white/[0.06] transition-all duration-300"
                  >
                    <h3 className="text-white font-bold text-sm mb-1.5">{item.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{item.text}</p>
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            SOULMATE COMPATIBILITY
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="soulmate-compatibility">
          <div className="max-w-6xl mx-auto">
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
                <p>Soulmate compatibility is the label astrology uses for its deepest kind of sign connection. In that tradition a soulmate is someone whose chart is described as aligning with yours in a way that feels magnetic — a sense of recognition, as though you have known each other for a long time. It is a romantic idea, and it is poetry rather than proof.</p>
                <p>The pairs most often named as soulmate-style matches are Leo &amp; Libra, Cancer &amp; Scorpio, Taurus &amp; Virgo, Pisces &amp; Scorpio and Gemini &amp; Libra, all of which score above 90% in this calculator because their elements are described as harmonising. Astrology also suggests that other combinations can feel that way when extra chart factors line up, and real couples know chemistry depends on far more than signs.</p>
                <p>Soulmate compatibility is presented here as more than romance: the tradition links those connections with growth and mutual change. Read more in our <Link href="/love-stories/soulmate-stories" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Soulmate Stories</Link> if you enjoy real-life love stories, and treat the calculator as a conversation starter rather than an answer.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            TRUST COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="trust-compatibility">
          <div className="max-w-6xl mx-auto">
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
              <p className="text-white/50 text-sm mb-6">Astrology-inspired trust scores: signs traditionally described as loyal, consistent and reliable.</p>
              <StyledTable
                headers={["Zodiac Sign", "Trust Score", "Traits"]}
                rows={TRUST_SCORES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>Trust is the foundation of any healthy relationship, and in astrology some signs are traditionally described as more inclined toward loyalty and reliability. Taurus, Capricorn, Cancer and Scorpio sit at the top of this table, and traditional readings describe those signs as valuing commitment highly: Earth signs through consistent action, Water signs through deep emotional loyalty.</p>
                <p className="mt-4">For building trust in your relationship, visit our <Link href="/relationship-advice/trust" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Trust Guides</Link> or read about <Link href="/relationship-advice/trust/how-to-build-trust-in-a-relationship" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">How to Build Trust</Link> in a relationship.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            COMMUNICATION COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="communication-compatibility">
          <div className="max-w-6xl mx-auto">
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
              <p className="text-white/50 text-sm mb-6">Astrology-inspired scores for pairs traditionally described as communicating easily.</p>
              <StyledTable
                headers={["Zodiac Pair", "Score", "Communication Style"]}
                rows={COMMUNICATION_SCORES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>Good communication matters in every relationship. In astrology, Air signs (Gemini, Libra, Aquarius) are associated with verbal expression and exchanging ideas, and Air-Air or Air-Fire pairings are traditionally described as talkative and lively. Water signs are linked with emotional, intuitive communication and are traditionally paired with other Water or Earth signs that appreciate a subtler style.</p>
                <p className="mt-4">Improve your relationship communication with our <Link href="/relationship-advice/communication" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">communication guides</Link>.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            PASSION COMPATIBILITY TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="passion-compatibility">
          <div className="max-w-6xl mx-auto">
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
              <p className="text-white/50 text-sm mb-6">Astrology-inspired passion scores: signs traditionally associated with romantic intensity.</p>
              <StyledTable
                headers={["Zodiac Sign", "Passion Score", "Traits"]}
                rows={PASSION_SCORES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>In astrology, passion is usually discussed through fire and water dynamics. Fire signs (Leo, Aries, Sagittarius) are linked with heat, spontaneity and physical enthusiasm, while Water signs (Scorpio, Pisces, Cancer) are linked with emotional depth, sensuality and romantic intensity. The highest passion scores in this model come from Fire-Fire pairings and Fire-Air combinations, while Water-Water connections are described as deeply romantic and emotionally charged.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            COMPATIBILITY BY ELEMENTS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="element-compatibility">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  Zodiac Compatibility by{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Element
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
              <p className="text-white/50 text-sm mb-6">How zodiac elements are traditionally described as interacting. Same-element pairs score highest in this model.</p>
              <StyledTable
                headers={["Element Pair", "Score", "Signs", "Dynamic"]}
                rows={ELEMENT_COMPATIBILITY}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <h3 className="text-white text-lg font-bold mt-6">Fire Signs (Aries, Leo, Sagittarius)</h3>
                <p>Fire signs are traditionally described as passionate, energetic and enthusiastic, bringing warmth, inspiration and spontaneity to a relationship. They are most often matched with other Fire signs or with Air signs, and are said to need partners who appreciate their independence and match their zest for life.</p>
                <h3 className="text-white text-lg font-bold mt-6">Earth Signs (Taurus, Virgo, Capricorn)</h3>
                <p>Earth signs are traditionally described as grounded, practical and reliable, valuing stability, loyalty and tangible expressions of love. They are most often matched with other Earth signs or with Water signs, and are associated with relationships that endure.</p>
                <h3 className="text-white text-lg font-bold mt-6">Air Signs (Gemini, Libra, Aquarius)</h3>
                <p>Air signs are traditionally described as intellectual, social and communicative, thriving on mental stimulation and conversation. They are most often matched with other Air signs or with Fire signs, and are said to need partners who engage their minds and respect their independence.</p>
                <h3 className="text-white text-lg font-bold mt-6">Water Signs (Cancer, Scorpio, Pisces)</h3>
                <p>Water signs are traditionally described as emotional, intuitive and deeply feeling, bringing empathy, creativity and emotional connection to a relationship. They are most often matched with other Water signs or with Earth signs, and are said to need partners comfortable with emotional depth.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            BEST ZODIAC MATCHES TABLE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="best-zodiac-matches">
          <div className="max-w-6xl mx-auto">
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
              <p className="text-white/50 text-sm mb-6">Ten pairings that score highest in the astrology-inspired model, with the traditional reason usually given for them.</p>
              <StyledTable
                headers={["Zodiac Pair", "Score", "Elements", "Why It Works"]}
                rows={BEST_ZODIAC_MATCHES}
              />
              <div className="mt-6 text-white/50 text-[14px] sm:text-[16px] leading-[1.9]">
                <p>The pairings at the top of this table share either the same element or complementary elements. Same-element pairs are described as sharing natural understanding and values, while complementary pairs (Fire with Air, Earth with Water) are described as balanced and growth-oriented. The highest-scoring pairs in this model combine passion with harmony, loyalty with adventure, and depth with joy.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            CHALLENGING ZODIAC MATCHES
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="challenging-zodiac-matches">
          <div className="max-w-6xl mx-auto">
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
                <p>Every relationship can work with effort, but astrology traditionally flags some pairings as needing more understanding. Opposite-element pairings are described as the most friction-prone: Fire with Water (Aries &amp; Cancer, Leo &amp; Scorpio) and Earth with Air (Taurus &amp; Aquarius, Virgo &amp; Gemini). Each side of those pairs represents a different approach to life, emotion and communication.</p>
                <p>Fire signs are direct and action-oriented, while Water signs are emotional and reflective. Earth signs are linked with stability and routine, while Air signs are linked with variety and intellectual stimulation. Those differences are also why these pairings are traditionally framed as growth opportunities: opposites are said to stretch each other, which many couples find valuable in practice.</p>
                <p>If you are in a challenging zodiac match, focus on communication, mutual respect, and understanding your differences as complementary strengths rather than obstacles. Our <Link href="/relationship-advisor" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Advisor</Link> can help you navigate your unique dynamics.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            TIPS FOR BETTER RELATIONSHIPS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="tips-for-better-relationships">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  How to Use Zodiac Compatibility in a{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Relationship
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
                <p>Whether your compatibility score comes out high or low, every relationship can be strengthened with conscious effort. These practical tips use the language of the signs as a starting point for a stronger partnership.</p>
                <h3 className="text-white text-lg font-bold mt-6">1. Communicate Openly and Honestly</h3>
                <p>Communication is the foundation of every great relationship. Air signs naturally excel at this, but all signs can improve their communication skills. Practice active listening, express your needs clearly, and create a safe space for your partner to share their feelings. Avoid assumptions and ask questions when you are unsure. Good communication prevents misunderstandings and deepens emotional intimacy.</p>
                <h3 className="text-white text-lg font-bold mt-6">2. Respect Each Other&rsquo;s Needs</h3>
                <p>In astrology, each sign is described as having distinct emotional needs: Fire signs with admiration and excitement, Earth signs with stability and security, Air signs with intellectual stimulation and freedom, Water signs with emotional connection and reassurance. It is a handy reminder that people want different things, and noticing what your partner actually needs is what helps a relationship feel safe.</p>
                <h3 className="text-white text-lg font-bold mt-6">3. Create Quality Time Together</h3>
                <p>Regular quality time strengthens your bond and keeps the romance alive. Plan date nights that suit both partners&rsquo; preferences. For passionate couples, try adventurous activities. For homebody couples, create cozy rituals. The key is consistency and intention, not grand gestures. Explore our <Link href="/date-ideas" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Date Ideas</Link> for inspiration.</p>
                <h3 className="text-white text-lg font-bold mt-6">4. Support Personal Growth</h3>
                <p>The strongest relationships are those where both partners grow together while supporting each other&rsquo;s individual journeys. Encourage your partner&rsquo;s ambitions, celebrate their achievements, and provide comfort during challenges. A relationship works best as a safe foundation from which both people can explore their full potential.</p>
                <h3 className="text-white text-lg font-bold mt-6">5. Practice Gratitude and Appreciation</h3>
                <p>Regularly expressing gratitude for your partner strengthens your bond and creates positive momentum in your relationship. Notice the little things they do, acknowledge their efforts, and tell them what you appreciate about them. Gratitude transforms ordinary relationships into extraordinary ones.</p>
                <p className="mt-4">For more relationship guidance, visit our <Link href="/relationship-advice" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Advice</Link> hub or try our <Link href="/love-tools/relationship-compatibility-test" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Relationship Compatibility Test</Link>.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            COMMON ASTROLOGY MYTHS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="common-astrology-myths">
          <div className="max-w-6xl mx-auto">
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
                <p>Sun signs are only one part of astrology. A fuller astrological reading would also weigh Moon signs, Rising signs and planetary placements — something this calculator deliberately does not attempt. Two people whose signs are traditionally described as mismatched can still have plenty in common elsewhere, and astrology is not the deciding factor either way.</p>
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
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                How Zodiac Signs Are Said to{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Affect Relationships
                </span>
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>In astrology, zodiac signs are described as influencing a relationship in ways that range from initial attraction to long-term compatibility, and each sign is traditionally credited with its own strengths, challenges and patterns. Thinking about those themes can still be a useful way for couples to talk about awareness, empathy and connection.</p>
                <p>In astrology, Fire signs (Aries, Leo, Sagittarius) are described as approaching relationships with passion, enthusiasm and directness — natural initiators who bring excitement and adventure. Aries is described as bold and competitive, Leo as warm and dramatic, and Sagittarius as optimistic and freedom-loving. Fire signs are said to need partners who can match their energy and appreciate their spontaneous nature.</p>
                <p>Earth signs (Taurus, Virgo, Capricorn) are traditionally described as grounded, practical and loyal partners who value stability and commitment. Taurus is described as sensual and patient, Virgo as analytical and devoted, and Capricorn as ambitious and responsible. In this tradition Earth signs build relationships on solid foundations and express love through acts of service, reliability and tangible support, and they are said to need partners who appreciate their steadiness.</p>
                <p>Air signs (Gemini, Libra, Aquarius) are credited with bringing conversation, social ease and intellectual stimulation to a relationship. Gemini is described as curious and adaptable, Libra as harmonious and romantic, and Aquarius as innovative and independent. Air signs are said to thrive on mental connection and to need partners who respect their social life and their independence.</p>
                <p>Water signs (Cancer, Scorpio, Pisces) are linked with emotional intuition, empathy and sensitivity. Cancer is described as nurturing and protective, Scorpio as intense and transformative, and Pisces as dreamy and compassionate. Water signs are said to create emotionally rich partnerships and to need partners who can handle their depth and provide emotional security.</p>
                <p>In astrology, elemental pairings are described as following predictable patterns. Same-element pairs are said to share natural understanding and harmony. Complementary pairs (Fire with Air, Earth with Water) are described as balanced and growth-oriented. Opposing-element pairs are described as facing more friction, but also as offering opportunities for growth. Thinking about those dynamics can help couples discuss their differences with more compassion.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MOST COMPATIBLE ZODIAC SIGNS
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                Most Compatible{" "}
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Zodiac Signs
                </span>
              </h2>
              <div className="text-white/50 text-[14px] sm:text-[16px] leading-[1.9] space-y-4">
                <p>Astrology has long offered a map of which zodiac signs are considered most compatible, and it can be a fun lens for thinking about relationships and dating. Every relationship is unique, and the pairings below are traditional associations rather than scientific findings. The guide covers all twelve signs, describing each one the way astrologers traditionally discuss it.</p>

                <h3 className="text-white text-lg font-bold mt-6">Aries Compatibility</h3>
                <p>Traditionally, Aries is most often paired with Leo, Sagittarius and Gemini. Aries and Leo create a fiery, passionate dynamic full of adventure and mutual admiration. Aries and Sagittarius share an optimistic, freedom-loving bond that keeps the relationship exciting. Aries and Gemini bring together fire and air, creating a mentally stimulating and energetic partnership. Aries may struggle with Cancer, Capricorn, and Libra, as these signs&rsquo; more cautious or diplomatic approaches can clash with Aries&rsquo; directness. Explore more at our <Link href="/love-tools/crush-compatibility-test" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">Crush Compatibility Test</Link>.</p>

                <h3 className="text-white text-lg font-bold mt-6">Taurus Compatibility</h3>
                <p>Taurus is traditionally paired with Virgo, Capricorn and Cancer. Taurus and Virgo share a practical, loyal bond built on mutual respect and shared values. Taurus and Capricorn create a powerful, ambitious partnership focused on long-term stability. Taurus and Cancer form a nurturing, emotionally secure connection. Taurus may have challenges with Aquarius and Leo, as their different paces and priorities can lead to misunderstandings.</p>

                <h3 className="text-white text-lg font-bold mt-6">Gemini Compatibility</h3>
                <p>Gemini&rsquo;s traditional matches are Libra, Aquarius and Aries. Gemini and Libra create a harmonious, intellectually stimulating partnership with excellent communication. Gemini and Aquarius share a progressive, freedom-loving bond focused on ideas and innovation. Gemini and Aries bring together mental energy and passion for an exciting dynamic. Gemini may struggle with Virgo and Pisces, as their different approaches to life can create friction.</p>

                <h3 className="text-white text-lg font-bold mt-6">Cancer Compatibility</h3>
                <p>Cancer is traditionally paired with Scorpio, Pisces and Taurus. Cancer and Scorpio share an intense, emotionally deep bond that is traditionally described as a soulmate-style connection. Cancer and Pisces form a dreamy, intuitive partnership filled with romance and creativity. Cancer and Taurus build a nurturing, stable home together. Cancer may have challenges with Aries and Libra, as their different emotional needs can create distance.</p>

                <h3 className="text-white text-lg font-bold mt-6">Leo Compatibility</h3>
                <p>Leo&rsquo;s traditional matches include Libra, Sagittarius and Gemini. Leo and Libra create a glamorous, romantic partnership filled with warmth and harmony. Leo and Sagittarius share an adventurous, passionate bond full of excitement and mutual inspiration. Leo and Gemini form a dynamic, creative connection that keeps both partners engaged. Leo may find challenges with Scorpio and Taurus, as their different approaches to power and attention can cause tension.</p>

                <h3 className="text-white text-lg font-bold mt-6">Virgo Compatibility</h3>
                <p>In astrology, Virgo is most often paired with Capricorn, Taurus and Cancer. Virgo and Capricorn share a practical, ambitious bond built on mutual respect and shared goals. Virgo and Taurus create a stable, loyal partnership focused on building a secure future. Virgo and Cancer form a nurturing, supportive relationship based on care and devotion. Virgo may struggle with Sagittarius and Gemini, as their more spontaneous styles can clash with Virgo&rsquo;s need for order.</p>

                <h3 className="text-white text-lg font-bold mt-6">Libra Compatibility</h3>
                <p>Libra&rsquo;s traditional matches are Gemini, Leo and Aquarius. Libra and Gemini create a harmonious, intellectually stimulating partnership with natural rapport. Libra and Leo form a romantic, glamorous bond full of warmth and mutual appreciation. Libra and Aquarius share a progressive, socially conscious connection that values harmony and innovation. Libra may have challenges with Capricorn and Cancer, as their different approaches to emotions and structure can create imbalance.</p>

                <h3 className="text-white text-lg font-bold mt-6">Scorpio Compatibility</h3>
                <p>Scorpio is traditionally paired with Cancer, Pisces and Virgo. Scorpio and Cancer share an intense, emotionally transformative bond that is traditionally described as a soulmate-style connection. Scorpio and Pisces form a deeply intuitive, romantic partnership filled with passion and creativity. Scorpio and Virgo create a loyal, dedicated relationship based on mutual trust and commitment. Scorpio may find challenges with Leo and Aquarius, as their different approaches to power and control can create conflict.</p>

                <h3 className="text-white text-lg font-bold mt-6">Sagittarius Compatibility</h3>
                <p>Sagittarius is traditionally paired with Leo, Aries and Aquarius. Sagittarius and Leo share an adventurous, passionate bond full of excitement and mutual inspiration. Sagittarius and Aries create a dynamic, energetic partnership driven by shared enthusiasm for life. Sagittarius and Aquarius form a freedom-loving, intellectually stimulating connection. Sagittarius may struggle with Virgo and Pisces, as their different paces and needs can create friction.</p>

                <h3 className="text-white text-lg font-bold mt-6">Capricorn Compatibility</h3>
                <p>Capricorn&rsquo;s traditional matches include Taurus, Virgo and Scorpio. Capricorn and Taurus share a practical, ambitious bond built on mutual respect and shared goals for the future. Capricorn and Virgo create a disciplined, reliable partnership focused on building a secure life together. Capricorn and Scorpio form a powerful, transformative connection based on deep trust and shared determination. Capricorn may have challenges with Aries and Libra, as their different pacing can create frustration.</p>

                <h3 className="text-white text-lg font-bold mt-6">Aquarius Compatibility</h3>
                <p>Aquarius is traditionally paired with Gemini, Libra and Sagittarius. Aquarius and Gemini share a progressive, intellectually stimulating bond focused on ideas and innovation. Aquarius and Libra create a harmonious, socially conscious partnership that values equality and connection. Aquarius and Sagittarius form an adventurous, freedom-loving relationship full of exploration and growth. Aquarius may struggle with Taurus and Scorpio, as their different approaches to emotions and stability can create distance.</p>

                <h3 className="text-white text-lg font-bold mt-6">Pisces Compatibility</h3>
                <p>Pisces is traditionally paired with Scorpio, Cancer and Taurus. Pisces and Scorpio share an intensely romantic, spiritually connected bond that creates a dreamy, transformative partnership. Pisces and Cancer form a deeply emotional, nurturing relationship filled with intuition and care. Pisces and Taurus create a grounded yet romantic connection that balances dreams with reality. Pisces may have challenges with Gemini and Sagittarius, as their more logical or freedom-oriented approaches can clash with Pisces&rsquo; emotional depth.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            ZODIAC LOVE COMPATIBILITY CHART
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-8">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-2">
                  Zodiac Love{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Compatibility Chart
                  </span>
                </h2>
                <p className="text-white/50 text-sm">Quick-reference ratings for every zodiac pair</p>
                <p className="text-white/50 text-sm max-w-3xl mx-auto mt-4 leading-relaxed">
                  Zodiac compatibility is traditionally discussed through sign elements — Fire, Earth, Air and
                  Water — as well as individual sign traits. Use the chart as a quick reference, then use the
                  calculator for a personalized comparison.
                </p>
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

              {/* ---- CRAWLABLE 12-SIGN REFERENCE TABLE ---- */}
              <div className="mt-10">
                <h3 className="text-white font-bold text-lg sm:text-xl mb-3">
                  All 12 Zodiac Signs: Dates, Elements and Common Matches
                </h3>
                <p className="text-white/50 text-sm mb-4 leading-relaxed">
                  Each sign below is described the way astrologers traditionally discuss it. These are cultural
                  conventions and patterns, not scientifically validated rules.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-white/[0.06]">
                  <table className="w-full text-left text-sm min-w-[720px]">
                    <caption className="sr-only">
                      Zodiac signs with their date ranges, elements, relationship traits and commonly discussed matches
                    </caption>
                    <thead>
                      <tr className="bg-white/[0.04] border-b border-white/[0.06]">
                        <th scope="col" className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">Zodiac Sign</th>
                        <th scope="col" className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">Date Range</th>
                        <th scope="col" className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">Element</th>
                        <th scope="col" className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">Relationship Traits</th>
                        <th scope="col" className="px-4 py-3 font-bold text-white/70 text-xs uppercase tracking-wider">Commonly Compatible With</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(Object.keys(ZODIAC_SIGNS) as ZodiacKey[]).map((key) => {
                        const z = ZODIAC_SIGNS[key];
                        return (
                          <tr key={key} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                            <th scope="row" className="px-4 py-3 text-white/90 font-bold whitespace-nowrap">
                              <span className="text-lg mr-2" aria-hidden="true" style={{ color: z.color }}>{z.symbol}</span>
                              {z.name}
                            </th>
                            <td className="px-4 py-3 text-white/80 whitespace-nowrap">{z.dates}</td>
                            <td className="px-4 py-3 text-white/80">{z.element}</td>
                            <td className="px-4 py-3 text-white/70">{ZODIAC_SIGN_TRAITS[key].traits}</td>
                            <td className="px-4 py-3 text-white/70">{ZODIAC_SIGN_TRAITS[key].matches}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="text-white/40 text-xs sm:text-[13px] leading-relaxed mt-4">
                  Date ranges can shift by a day from year to year. The ratings in the pair chart above come
                  from the LoveVerse zodiac compatibility model and are entertainment interpretations of
                  traditional patterns — not scientific measurements.
                </p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            STARS SECTION (best matches for user's signs)
        ============================================================ */}
        {result && (
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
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
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="flex items-start justify-between">
                <h2 className="text-[24px] sm:text-[34px] leading-tight tracking-[-1px] font-black mb-6">
                  About This Zodiac Compatibility{" "}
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
                  <h3 className="text-white font-bold text-base">Why we built it</h3>
                  <p>LoveVerse created this zodiac compatibility calculator as an astrology-inspired relationship tool — a light, well-presented way to start a conversation about how two people relate. It is free, needs no signup, and is meant for enjoyment rather than judgment.</p>
                  
                  <h3 className="text-white font-bold text-base">How results are generated</h3>
                  <p>Each birth date is converted into a sun sign, and the pairing is scored by the site&rsquo;s zodiac compatibility model, which uses traditional sign pairings plus element relationships (Fire, Earth, Air, Water) to produce five themes: romance, trust, communication, passion and long-term compatibility. Adding a birth time applies a simplified birth-hour estimate for moon-sign and rising-sign themes. Birth place is optional and is not used in the calculation. The same pair always returns the same result, so comparisons stay consistent.</p>
                  
                  <h3 className="text-white font-bold text-base">What the scores mean — and do not mean</h3>
                  <p>Scores are entertainment-oriented interpretations of traditional zodiac patterns, not scientific measurements. A 95% result does not mean a couple has a 95% chance of success, and a lower score does not mean a relationship is doomed. Use the number as a conversation starter.</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-white font-bold text-base">Astrology and science</h3>
                  <p>Astrology has not been shown to predict personality traits or relationship outcomes. We present zodiac compatibility as a cultural tradition and a bit of fun — we never claim it can forecast your future or your partner&rsquo;s behavior.</p>
                  
                  <h3 className="text-white font-bold text-base">What actually shapes relationship health</h3>
                  <p>Healthy relationships depend on everyday things rather than star signs: communication, trust, shared values, respect and consistent mutual effort. If your reading gives you something to talk about, it has done its job — read more in our <Link href="/relationship-advice" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">relationship advice</Link> library.</p>
                  
                  <h3 className="text-white font-bold text-base">Not professional advice</h3>
                  <p>This calculator is not therapy, counseling or medical advice. If you are facing serious relationship difficulties or your well-being is affected, please speak with a qualified counselor, therapist or doctor. Questions about how this tool works are always welcome on our <Link href="/contact" className="text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-2 transition-colors">contact page</Link>.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            FAQ
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20" id="faq-section">
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Zodiac Compatibility{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    FAQ
                  </span>
                </h2>
              </div>

              <div className="space-y-3" role="list">
                {FAQ_ITEMS.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300"
                    role="listitem"
                  >
                    <button
                      id={`faq-question-${i}`}
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fuchsia-400/60"
                      aria-expanded={openFaq === i}
                      aria-controls={`faq-answer-${i}`}
                    >
                      <span className="text-sm sm:text-base font-bold pr-4">{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>
                    {/* Answer stays in the DOM (hidden while collapsed) so it remains crawlable and matches the FAQ structured data */}
                    <div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      hidden={openFaq !== i}
                      className="px-4 sm:px-6 pb-4 sm:pb-6"
                    >
                      <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
                    </div>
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
          <div className="max-w-6xl mx-auto">
            <GlassCard className="p-8 sm:p-14">
              <div className="text-center mb-10">
                <h2 className="text-[28px] sm:text-[40px] leading-tight tracking-[-2px] font-black mb-4">
                  Explore More Love{" "}
                  <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                    Tools
                  </span>
                </h2>
                <p className="text-white/50 text-sm max-w-2xl mx-auto">
                  Continue your zodiac compatibility test with the love calculator, couple quiz and other
                  relationship compatibility tools from LoveVerse — all free, no signup required.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { href: "/love-games/love-calculator", icon: <Sparkles className="w-6 h-6" />, title: "Love Calculator", desc: "See your name-based love match score in seconds", color: "text-rose-400" },
                  { href: "/love-games/couple-quiz", icon: <Users className="w-6 h-6" />, title: "Couple Quiz", desc: "Answer fun questions together and compare your answers", color: "text-fuchsia-400" },
                  { href: "/love-tools/love-percentage-calculator", icon: <Heart className="w-6 h-6" />, title: "Love Percentage Calculator", desc: "Calculate your love percentage and see if you're a perfect match", color: "text-pink-400" },
                  { href: "/love-tools/soulmate-calculator", icon: <Gem className="w-6 h-6" />, title: "Soulmate Calculator", desc: "Find your soulmate potential and cosmic connection score", color: "text-fuchsia-400" },
                  { href: "/love-tools/marriage-compatibility-test", icon: <Crown className="w-6 h-6" />, title: "Marriage Compatibility", desc: "Discover your marriage potential and long-term harmony", color: "text-amber-400" },
                  { href: "/love-tools/crush-compatibility-test", icon: <Star className="w-6 h-6" />, title: "Crush Compatibility", desc: "Test your crush compatibility and romantic chemistry", color: "text-amber-400" },
                  { href: "/love-tools/relationship-compatibility-test", icon: <BookHeart className="w-6 h-6" />, title: "Relationship Test", desc: "Evaluate your relationship strength and areas for growth", color: "text-emerald-400" },
                  { href: "/love-tools/relationship-readiness-test", icon: <TrendingUp className="w-6 h-6" />, title: "Relationship Readiness", desc: "Are you ready for a serious relationship? Find out now", color: "text-blue-400" },
                  { href: "/attachment-style-test", icon: <Users className="w-6 h-6" />, title: "Attachment Style Test", desc: "Discover your attachment style and relationship patterns", color: "text-cyan-400" },
                  { href: "/love-tools/flirting-style-quiz", icon: <Zap className="w-6 h-6" />, title: "Flirting Style Quiz", desc: "What's your flirting style? Take the quiz to find out", color: "text-rose-400" },
                  { href: "/love-tools/red-flag-test", icon: <AlertCircle className="w-6 h-6" />, title: "Red Flag Test", desc: "Identify potential red flags in your relationship", color: "text-orange-400" },
                ].map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 hover:bg-white/[0.06] hover:scale-[1.02] transition-all duration-300"
                  >
                    <div className={`${tool.color} mb-3`}>{tool.icon}</div>
                    <h3 className="text-white font-bold text-sm mb-1.5">{tool.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{tool.desc}</p>
                  </Link>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            YOU MAY ALSO LOVE
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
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
                  <Link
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
                  </Link>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            EXPLORE LOVEVERSE ECOSYSTEM
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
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
                <Link href="/love-tools" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Sparkles className="w-5 h-5 text-fuchsia-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Tools</span>
                </Link>
                <Link href="/relationship-advice" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <BookHeart className="w-5 h-5 text-fuchsia-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Relationship Advice</span>
                </Link>
                <Link href="/love-letter-generator" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Gem className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Letters</span>
                </Link>
                <Link href="/quotes" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Star className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Quotes</span>
                </Link>
                <Link href="/proposal-ideas" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Crown className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Proposal Ideas</span>
                </Link>
                <Link href="/date-ideas" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <CalendarHeart className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Date Ideas</span>
                </Link>
                <Link href="/messages" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Heart className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Messages</span>
                </Link>
                <Link href="/gifts" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Gift className="w-5 h-5 text-pink-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Romantic Gifts</span>
                </Link>
                <Link href="/love-stories" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <BookHeart className="w-5 h-5 text-fuchsia-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Love Stories</span>
                </Link>
                <Link href="/travel" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <MapPin className="w-5 h-5 text-emerald-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">Romantic Travel</span>
                </Link>
                <Link href="/relationship-advisor" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <Zap className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">AI Advisor</span>
                </Link>
                <Link href="/love-tools/categories/compatibility-calculators" className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4 hover:bg-white/[0.06] transition-all text-center">
                  <TrendingUp className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                  <span className="text-white/80 text-xs font-bold">More Calculators</span>
                </Link>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ============================================================
            MORE LOVEVERSE TOOLS — CTA
        ============================================================ */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-12 sm:pb-20">
          <div className="max-w-6xl mx-auto">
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
                  <Link
                    href="/love-tools/love-percentage-calculator"
                    className="inline-flex items-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.2)]"
                  >
                    <Heart className="w-4 h-4 fill-white" aria-hidden="true" />
                    Love Calculator
                  </Link>
                  <Link
                    href="/love-tools/soulmate-calculator"
                    className="inline-flex items-center gap-3 px-8 h-[56px] rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black tracking-[0.08em] uppercase hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_30px_rgba(16,185,129,0.2)]"
                  >
                    <Gem className="w-4 h-4" aria-hidden="true" />
                    Soulmate Calculator
                  </Link>
                  <Link
                    href="/love-tools"
                    className="inline-flex items-center gap-3 px-8 h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.08em] uppercase hover:bg-white/[0.06] hover:text-white transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    All Love Tools
                  </Link>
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
      `}</style>
    </>
  );
}