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
  Brain,
  Compass,
  Lightbulb,
  Wand2,
  Feather,
  Infinity,
  Music,
  Smile,
  Quote,
  Copy,
  Check,
  Smartphone,
  Flame,
  PartyPopper,
  CalendarHeart,
  Gift,
  Clock,
  Moon,
  Sun,
  AlertCircle,
  CheckCircle2,
  Sparkle,
} from "lucide-react";
import Link from "next/link";
import SectionDivider from "@/components/common/SectionDivider";

/* ---------- COLOR SYSTEM (Zodiac-inspired fuchsia/pink/amber) ---------- */
const COLORS = {
  bg: "#0B0A1A",
  card: "#111827",
  primary: "#D946EF",
  secondary: "#EC4899",
  accent: "#FBBF24",
  text: "#FFFFFF",
  muted: "#94A3B8",
};

/* ---------- FLIRTING ARCHETYPES ---------- */
interface Archetype {
  id: string;
  name: string;
  emoji: string;
  description: string;
  fullDescription: string;
  traits: string[];
  color: string;
  match: string[];
  strengthScores: Record<string, number>;
}

const ARCHETYPES: Archetype[] = [
  {
    id: "charmer",
    name: "The Charmer",
    emoji: "✨",
    description: "Naturally confident and socially magnetic.",
    fullDescription: "You build attraction through natural confidence, social charisma, and playful energy. People are drawn to your warmth and magnetic presence. You know how to make others feel special and seen.",
    traits: ["Confident", "Social", "Energetic", "Magnetic"],
    color: "#D946EF",
    match: ["playful", "mysterious"],
    strengthScores: { confidence: 95, humor: 80, emotionalDepth: 60, charm: 95, curiosity: 70, warmth: 75 },
  },
  {
    id: "romantic",
    name: "The Romantic",
    emoji: "❤️",
    description: "Creates deep emotional connections.",
    fullDescription: "You build attraction through emotional depth, thoughtful gestures and meaningful connections. You value authenticity and genuine chemistry over superficial interactions.",
    traits: ["Empathetic", "Thoughtful", "Loyal", "Emotionally Intelligent"],
    color: "#EC4899",
    match: ["intellectual", "gentle"],
    strengthScores: { confidence: 60, humor: 65, emotionalDepth: 95, charm: 70, curiosity: 80, warmth: 90 },
  },
  {
    id: "playful",
    name: "The Playful Flirt",
    emoji: "😄",
    description: "Uses humor and spontaneity.",
    fullDescription: "You use humor, wit, and spontaneity to create chemistry. Your playful nature makes interactions feel light, fun, and exciting. You know how to keep the spark alive through laughter.",
    traits: ["Funny", "Spontaneous", "Creative", "Fun Loving"],
    color: "#FBBF24",
    match: ["charmer", "mysterious"],
    strengthScores: { confidence: 75, humor: 95, emotionalDepth: 55, charm: 80, curiosity: 85, warmth: 70 },
  },
  {
    id: "intellectual",
    name: "The Intellectual",
    emoji: "🧠",
    description: "Connects through meaningful conversation.",
    fullDescription: "You connect through meaningful conversation, shared ideas, and intellectual stimulation. Mental chemistry is essential for you. Deep conversations and shared curiosity are your language of attraction.",
    traits: ["Curious", "Insightful", "Thoughtful", "Analytical"],
    color: "#60A5FA",
    match: ["romantic", "mysterious"],
    strengthScores: { confidence: 65, humor: 70, emotionalDepth: 80, charm: 60, curiosity: 95, warmth: 65 },
  },
  {
    id: "mysterious",
    name: "The Mysterious One",
    emoji: "🌙",
    description: "Creates intrigue and curiosity.",
    fullDescription: "You create attraction through intrigue, subtlety, and an air of mystery. Your reserved nature draws people in, making them curious to know more. You understand the power of anticipation.",
    traits: ["Reserved", "Intriguing", "Observant", "Independent"],
    color: "#8B5CF6",
    match: ["charmer", "playful"],
    strengthScores: { confidence: 70, humor: 55, emotionalDepth: 75, charm: 85, curiosity: 80, warmth: 60 },
  },
  {
    id: "gentle",
    name: "The Gentle Soul",
    emoji: "🌸",
    description: "Builds trust through warmth and kindness.",
    fullDescription: "You build attraction through genuine warmth, kindness, and emotional safety. Your gentle approach makes others feel comfortable and valued. Trust and authentic connection are your greatest strengths.",
    traits: ["Warm", "Supportive", "Patient", "Trustworthy"],
    color: "#34D399",
    match: ["romantic", "intellectual"],
    strengthScores: { confidence: 55, humor: 60, emotionalDepth: 85, charm: 65, curiosity: 70, warmth: 95 },
  },
];

/* ---------- 20 QUESTIONS ---------- */
interface Question {
  id: number;
  text: string;
  options: { text: string; scores: Record<string, number> }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "When you're interested in someone, what usually happens first?",
    options: [
      { text: "I start playful conversations.", scores: { charmer: 3, playful: 3, romantic: 1, intellectual: 1, mysterious: 1, gentle: 1 } },
      { text: "I make them laugh.", scores: { playful: 3, charmer: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "I ask meaningful questions.", scores: { intellectual: 3, romantic: 2, gentle: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "I become more attentive.", scores: { gentle: 3, romantic: 2, mysterious: 2, intellectual: 1, charmer: 1, playful: 1 } },
      { text: "I wait for the right moment.", scores: { mysterious: 3, romantic: 2, intellectual: 2, gentle: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 2,
    text: "What attracts you most in a potential partner?",
    options: [
      { text: "Confidence and charisma", scores: { charmer: 3, playful: 2, romantic: 1, intellectual: 1, mysterious: 2, gentle: 1 } },
      { text: "Kindness and warmth", scores: { gentle: 3, romantic: 2, intellectual: 1, charmer: 1, playful: 1, mysterious: 2 } },
      { text: "Humor and wit", scores: { playful: 3, charmer: 2, romantic: 1, intellectual: 2, mysterious: 1, gentle: 1 } },
      { text: "Intelligence and depth", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "Mystery and intrigue", scores: { mysterious: 3, charmer: 2, playful: 1, intellectual: 1, romantic: 2, gentle: 1 } },
    ],
  },
  {
    id: 3,
    text: "How do you usually compliment someone?",
    options: [
      { text: "I compliment their energy and presence.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "I compliment their character and heart.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "I make a fun, playful compliment.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 2, intellectual: 1, mysterious: 1 } },
      { text: "I compliment their mind and ideas.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 2, gentle: 1 } },
      { text: "I keep it subtle and sincere.", scores: { mysterious: 3, gentle: 2, romantic: 2, intellectual: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 4,
    text: "How do you react when you feel attraction?",
    options: [
      { text: "I become more engaging and lively.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "I become more thoughtful and caring.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "I use humor to break the ice.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 2, mysterious: 1 } },
      { text: "I seek deeper conversations.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "I become quietly observant.", scores: { mysterious: 3, romantic: 2, intellectual: 2, gentle: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 5,
    text: "What type of first date sounds ideal to you?",
    options: [
      { text: "A lively social event or party.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "A quiet, intimate dinner or picnic.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Something fun and spontaneous.", scores: { playful: 3, charmer: 2, romantic: 2, gentle: 1, intellectual: 1, mysterious: 1 } },
      { text: "A museum, gallery, or cultural event.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "A mysterious, unique experience.", scores: { mysterious: 3, playful: 2, intellectual: 2, romantic: 1, charmer: 1, gentle: 1 } },
    ],
  },
  {
    id: 6,
    text: "How do friends describe your personality?",
    options: [
      { text: "Charming and magnetic.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "Caring and emotionally deep.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Funny and full of life.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Smart and insightful.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "Calm and intriguing.", scores: { mysterious: 3, gentle: 2, romantic: 1, intellectual: 2, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 7,
    text: "What's your communication style when flirting?",
    options: [
      { text: "Bold, confident, and direct.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "Warm, sincere, and thoughtful.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Playful, teasing, and fun.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 2, mysterious: 1 } },
      { text: "Intelligent and engaging.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "Subtle, suggestive, and intriguing.", scores: { mysterious: 3, charmer: 2, romantic: 2, intellectual: 1, playful: 1, gentle: 1 } },
    ],
  },
  {
    id: 8,
    text: "How important is emotional connection to you?",
    options: [
      { text: "It's important, but confidence matters too.", scores: { charmer: 2, romantic: 2, playful: 1, intellectual: 1, mysterious: 2, gentle: 2 } },
      { text: "It's the most important thing.", scores: { romantic: 3, gentle: 3, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "I connect best through shared fun.", scores: { playful: 3, charmer: 2, romantic: 2, intellectual: 1, mysterious: 1, gentle: 1 } },
      { text: "Intellectual connection comes first.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "I value a deep, unspoken connection.", scores: { mysterious: 3, romantic: 2, intellectual: 2, gentle: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 9,
    text: "How do you handle rejection or uncertainty?",
    options: [
      { text: "I stay confident and move on.", scores: { charmer: 3, playful: 2, intellectual: 1, romantic: 1, mysterious: 2, gentle: 1 } },
      { text: "I reflect deeply on what happened.", scores: { romantic: 3, intellectual: 2, gentle: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "I laugh it off and keep trying.", scores: { playful: 3, charmer: 2, romantic: 1, intellectual: 1, mysterious: 2, gentle: 1 } },
      { text: "I analyze and understand the situation.", scores: { intellectual: 3, romantic: 2, mysterious: 1, gentle: 2, charmer: 1, playful: 1 } },
      { text: "I take a step back and observe.", scores: { mysterious: 3, gentle: 2, intellectual: 2, romantic: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 10,
    text: "What quality do you express most naturally?",
    options: [
      { text: "Confidence and social ease.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "Empathy and emotional depth.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Wit and playfulness.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 2, mysterious: 1 } },
      { text: "Curiosity and insight.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "Mystery and composure.", scores: { mysterious: 3, charmer: 2, romantic: 1, intellectual: 2, gentle: 1, playful: 1 } },
    ],
  },
  {
    id: 11,
    text: "How do you show someone you're interested?",
    options: [
      { text: "I give them my full attention and energy.", scores: { charmer: 3, romantic: 2, playful: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "I do thoughtful, caring gestures.", scores: { romantic: 3, gentle: 2, intellectual: 1, charmer: 1, playful: 1, mysterious: 2 } },
      { text: "I tease them and make them laugh.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "I engage them in deep conversations.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "I create moments of quiet connection.", scores: { mysterious: 3, romantic: 2, gentle: 2, intellectual: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 12,
    text: "What kind of romantic gestures do you prefer?",
    options: [
      { text: "Grand, confident declarations.", scores: { charmer: 3, romantic: 2, playful: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "Heartfelt, personal, and meaningful.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Fun, spontaneous surprises.", scores: { playful: 3, charmer: 2, romantic: 2, gentle: 1, intellectual: 1, mysterious: 1 } },
      { text: "Thoughtful, well-planned experiences.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "Subtle, intimate moments.", scores: { mysterious: 3, gentle: 2, romantic: 2, intellectual: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 13,
    text: "How do you handle a first conversation?",
    options: [
      { text: "I lead with charisma and energy.", scores: { charmer: 3, playful: 2, romantic: 1, mysterious: 1, intellectual: 1, gentle: 2 } },
      { text: "I focus on building a genuine connection.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "I make them laugh right away.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "I ask thoughtful, interesting questions.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "I keep it light and intriguing.", scores: { mysterious: 3, playful: 2, charmer: 2, romantic: 1, intellectual: 1, gentle: 1 } },
    ],
  },
  {
    id: 14,
    text: "What role does humor play in your flirting?",
    options: [
      { text: "I use humor to showcase confidence.", scores: { charmer: 3, playful: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "I use gentle, caring humor.", scores: { romantic: 2, gentle: 3, playful: 2, charmer: 1, intellectual: 1, mysterious: 1 } },
      { text: "Humor IS my flirting style.", scores: { playful: 3, charmer: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "I use wit and clever wordplay.", scores: { intellectual: 3, playful: 2, charmer: 2, romantic: 1, mysterious: 1, gentle: 1 } },
      { text: "I use subtle, dry humor.", scores: { mysterious: 3, intellectual: 2, playful: 2, charmer: 1, romantic: 1, gentle: 1 } },
    ],
  },
  {
    id: 15,
    text: "How do you create chemistry with someone?",
    options: [
      { text: "Through confident, engaging energy.", scores: { charmer: 3, playful: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "Through emotional vulnerability.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Through shared laughter and fun.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Through deep, meaningful exchange.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "Through anticipation and intrigue.", scores: { mysterious: 3, romantic: 2, charmer: 2, intellectual: 1, playful: 1, gentle: 1 } },
    ],
  },
  {
    id: 16,
    text: "What's your approach to building attraction?",
    options: [
      { text: "Showcase my best qualities confidently.", scores: { charmer: 3, playful: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "Create meaningful emotional moments.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Keep things fun and exciting.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Share fascinating ideas and perspectives.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "Let curiosity build naturally.", scores: { mysterious: 3, romantic: 2, gentle: 2, intellectual: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 17,
    text: "How do you express affection?",
    options: [
      { text: "Through confident gestures and praise.", scores: { charmer: 3, romantic: 2, playful: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "Through deep emotional expression.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Through playful teasing and fun.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Through meaningful conversations.", scores: { intellectual: 3, romantic: 2, gentle: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Through quiet, attentive presence.", scores: { mysterious: 3, gentle: 2, romantic: 2, intellectual: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 18,
    text: "What kind of attention do you enjoy giving?",
    options: [
      { text: "Bold, engaging, and charismatic.", scores: { charmer: 3, playful: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "Deep, focused, and heartfelt.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Lighthearted and entertaining.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Intellectual and stimulating.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "Thoughtful and observant.", scores: { mysterious: 3, gentle: 2, romantic: 2, intellectual: 1, charmer: 1, playful: 1 } },
    ],
  },
  {
    id: 19,
    text: "How do you maintain interest over time?",
    options: [
      { text: "Keep bringing confident, fresh energy.", scores: { charmer: 3, playful: 2, romantic: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "Deepen emotional connection steadily.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Keep things fun and spontaneous.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Share new ideas and discoveries.", scores: { intellectual: 3, romantic: 2, mysterious: 1, charmer: 1, playful: 1, gentle: 2 } },
      { text: "Maintain a sense of mystery.", scores: { mysterious: 3, romantic: 2, intellectual: 2, charmer: 1, playful: 1, gentle: 1 } },
    ],
  },
  {
    id: 20,
    text: "What's your romantic superpower?",
    options: [
      { text: "Making anyone feel special and seen.", scores: { charmer: 3, romantic: 2, playful: 1, intellectual: 1, mysterious: 1, gentle: 2 } },
      { text: "Understanding emotions deeply.", scores: { romantic: 3, gentle: 2, intellectual: 2, charmer: 1, playful: 1, mysterious: 1 } },
      { text: "Creating fun and laughter anywhere.", scores: { playful: 3, charmer: 2, romantic: 1, gentle: 1, intellectual: 1, mysterious: 2 } },
      { text: "Having fascinating conversations.", scores: { intellectual: 3, romantic: 2, mysterious: 2, charmer: 1, playful: 1, gentle: 1 } },
      { text: "Creating magnetic chemistry subtly.", scores: { mysterious: 3, charmer: 2, romantic: 2, intellectual: 1, playful: 1, gentle: 1 } },
    ],
  },
];

/* ---------- RESULTS INTERFACE ---------- */
interface Results {
  primaryArchetype: Archetype;
  secondaryArchetype: Archetype;
  scores: Record<string, number>;
  percentages: Record<string, number>;
  topArchetypes: Archetype[];
}

/* ---------- CALCULATE RESULTS ---------- */
function calculateResults(answers: Record<number, string>): Results {
  const scores: Record<string, number> = {
    charmer: 0, romantic: 0, playful: 0, intellectual: 0, mysterious: 0, gentle: 0,
  };

  QUESTIONS.forEach((q) => {
    const answerIndex = answers[q.id];
    if (answerIndex !== undefined) {
      const option = q.options[parseInt(answerIndex)];
      if (option) {
        Object.entries(option.scores).forEach(([key, val]) => {
          scores[key] = (scores[key] || 0) + val;
        });
      }
    }
  });

  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const percentages: Record<string, number> = {};
  Object.entries(scores).forEach(([key, val]) => {
    percentages[key] = total > 0 ? Math.round((val / total) * 100) : 0;
  });

  const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a);
  const primaryId = sorted[0][0];
  const secondaryId = sorted[1][0];

  const topArchetypes = ARCHETYPES
    .map(a => ({ ...a, score: scores[a.id] }))
    .sort((a, b) => b.score - a.score);

  return {
    primaryArchetype: ARCHETYPES.find(a => a.id === primaryId) || ARCHETYPES[0],
    secondaryArchetype: ARCHETYPES.find(a => a.id === secondaryId) || ARCHETYPES[1],
    scores,
    percentages,
    topArchetypes: topArchetypes.slice(0, 3),
  };
}

/* ---------- COMPONENTS ---------- */

const FloatingElement = ({ icon, className }: { icon: ReactNode; className: string }) => (
  <div className={`absolute pointer-events-none select-none animate-float ${className}`}>{icon}</div>
);

function CircularMeter({ percentage, color = COLORS.primary, size = 200, strokeWidth = 12, label }: { percentage: number; color?: string; size?: number; strokeWidth?: number; label?: string }) {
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

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 drop-shadow-[0_0_40px_rgba(217,70,239,0.3)]">
        <defs>
          <linearGradient id="flirtScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D946EF" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="url(#flirtScoreGrad)" strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={animatedOffset} className="transition-all duration-[1500ms] ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[28px] sm:text-[48px] leading-none font-black bg-gradient-to-r from-fuchsia-200 via-pink-200 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">{displayPct}%</span>
        {label && <span className="text-white/60 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider mt-0.5 sm:mt-1">{label}</span>}
      </div>
    </div>
  );
}

function GlassCard({ children, className = "", glowColor = "from-fuchsia-500/10 via-pink-500/5 to-transparent" }: { children: ReactNode; className?: string; glowColor?: string }) {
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

  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 sm:gap-2"><span className="text-base sm:text-lg">{icon}</span><span className="text-white/60 text-xs sm:text-sm font-medium">{label}</span></div>
        <span className="text-white font-black text-xs sm:text-sm">{value}%</span>
      </div>
      <div className="w-full h-3 sm:h-4 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
        <div className="h-full rounded-full transition-all duration-[1500ms] ease-out" style={{ width: `${width}%`, background: `linear-gradient(90deg, ${color}, ${color}dd)`, boxShadow: `0 0 20px ${color}40` }} />
      </div>
    </div>
  );
}

function RadarChart({ scores, size = 240 }: { scores: Record<string, number>; size?: number }) {
  const labels = ["Confidence", "Humor", "Emotional\nDepth", "Charm", "Curiosity", "Warmth"];
  const keys = ["confidence", "humor", "emotionalDepth", "charm", "curiosity", "warmth"];
  const cx = size / 2, cy = size / 2, r = size / 2 - 20;
  const angleStep = (Math.PI * 2) / keys.length;

  const points = keys.map((key, i) => {
    const val = (scores[key] || 50) / 100;
    const angle = angleStep * i - Math.PI / 2;
    return { x: cx + r * val * Math.cos(angle), y: cy + r * val * Math.sin(angle) };
  });

  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <svg width={size} height={size} className="drop-shadow-[0_0_30px_rgba(217,70,239,0.15)]">
      {/* Grid */}
      {gridLevels.map((level, li) => {
        const pts = keys.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2;
          return `${cx + r * level * Math.cos(angle)},${cy + r * level * Math.sin(angle)}`;
        }).join(" ");
        return <polygon key={li} points={pts} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={1} />;
      })}
      {/* Axes */}
      {keys.map((_, i) => {
        const angle = angleStep * i - Math.PI / 2;
        return <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(angle)} y2={cy + r * Math.sin(angle)} stroke="rgba(255,255,255,0.05)" strokeWidth={1} />;
      })}
      {/* Data */}
      <polygon
        points={points.map(p => `${p.x},${p.y}`).join(" ")}
        fill="rgba(217,70,239,0.15)"
        stroke="url(#radarGrad)"
        strokeWidth={2}
      />
      {/* Points */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={4} fill={COLORS.primary} stroke="rgba(255,255,255,0.3)" strokeWidth={1} />
      ))}
      {/* Labels */}
      {labels.map((label, i) => {
        const angle = angleStep * i - Math.PI / 2;
        const lx = cx + (r + 22) * Math.cos(angle);
        const ly = cy + (r + 22) * Math.sin(angle);
        const lines = label.split("\n");
        return (
          <text key={i} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fill="rgba(255,255,255,0.4)" fontSize={9} fontWeight={600}>
            {lines.map((line, li) => (
              <tspan key={li} x={lx} dy={li === 0 ? 0 : 10}>{line}</tspan>
            ))}
          </text>
        );
      })}
      <defs>
        <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={COLORS.primary} />
          <stop offset="100%" stopColor={COLORS.secondary} />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------- ATTRACTION STYLE CARDS ---------- */
const attractionStyles = [
  {
    title: "Communication Style",
    description: "How you naturally create connection and express interest through conversation.",
    icon: <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />,
    color: COLORS.primary,
  },
  {
    title: "Emotional Expression",
    description: "How you show feelings and create emotional bonds with others.",
    icon: <Heart className="w-5 h-5 sm:w-6 sm:h-6" />,
    color: COLORS.secondary,
  },
  {
    title: "Romantic Energy",
    description: "How attraction develops and chemistry builds over time.",
    icon: <Zap className="w-5 h-5 sm:w-6 sm:h-6" />,
    color: COLORS.accent,
  },
  {
    title: "Relationship Strength",
    description: "Your strongest dating qualities that create lasting connections.",
    icon: <Crown className="w-5 h-5 sm:w-6 sm:h-6" />,
    color: "#34D399",
  },
];

export default function FlirtingStyleQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Results | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const progressPercent = results ? 100 : (currentQuestion / QUESTIONS.length) * 100;

  const handleAnswer = (answerIndex: string) => {
    const newAnswers = { ...answers, [currentQuestion + 1]: answerIndex };
    setAnswers(newAnswers);
    if (currentQuestion < QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const calculated = calculateResults(newAnswers);
      setResults(calculated);
      setTimeout(() => { resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100);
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
  const resetQuiz = () => { setCurrentQuestion(0); setAnswers({}); setResults(null); setShowIntro(true); };

  const shareResult = async () => {
    if (!results) return;
    const text = `I discovered my flirting personality on LoveVerse ✨\n\nI'm ${results.primaryArchetype.name} ${results.primaryArchetype.emoji}\nScore: ${results.percentages[results.primaryArchetype.id]}%\n\nFind yours at myloveverse.com`;
    try { await navigator.share({ title: "LoveVerse Flirting Style Quiz", text, url: "https://myloveverse.com/love-tools/flirting-style-quiz" }); }
    catch { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }
  };

  const FAQ_DATA = [
    { q: "What is a flirting style?", a: "A flirting style describes how a person naturally expresses romantic interest and attraction. It's influenced by personality, communication habits, confidence levels, and emotional expression patterns. Understanding your style can help you connect more authentically with others." },
    { q: "Is flirting style related to personality?", a: "Yes. Communication habits, confidence levels, and emotional expression often influence flirting behavior. Your flirting style is closely tied to your personality traits and how you naturally interact with others." },
    { q: "Can flirting styles change?", a: "Yes. Life experiences, personal growth, and developing self-awareness can all influence how you connect with others. Many people find their style evolves as they become more confident and self-aware." },
    { q: "Is this quiz scientifically proven?", a: "This assessment is designed for entertainment and self-reflection. It's based on psychological insights about communication styles and attraction patterns, but should not be considered a clinical or scientific diagnostic tool." },
    { q: "Can I retake the quiz?", a: "Absolutely! You can retake the quiz as many times as you like. Your answers may change as you gain new insights about yourself." },
    { q: "Is the quiz free?", a: "Yes, it's completely free. No sign-ups, no hidden charges. Just take the quiz and discover your flirting personality instantly." },
  ];

  const getQuestionsAnswered = () => Object.keys(answers).length;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Flirting Style Quiz",
        description: "Take the Flirting Style Quiz to discover your unique flirting personality. Explore your communication style, attraction patterns and relationship behavior with detailed insights.",
        url: "https://myloveverse.com/love-tools/flirting-style-quiz",
        applicationCategory: "Quiz",
        operatingSystem: "All",
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_DATA.map(faq => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "How to Take the Flirting Style Quiz",
        step: [
          { "@type": "HowToStep", position: 1, name: "Start the assessment", text: "Click 'Start Personality Assessment' to begin." },
          { "@type": "HowToStep", position: 2, name: "Answer 20 questions", text: "Answer each question honestly about your flirting and communication style." },
          { "@type": "HowToStep", position: 3, name: "Get your results", text: "Receive your flirting personality type with detailed insights and analysis." },
        ],
      }) }} />
      <main className="relative overflow-hidden min-h-screen text-white" style={{ background: `radial-gradient(circle at top,#312e81_0%,${COLORS.bg}_35%,#020617_100%)` }}>
        {/* Aurora background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] bg-fuchsia-500/5 blur-[150px] sm:blur-[200px] rounded-full animate-pulse-slow" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[500px] sm:w-[800px] h-[500px] sm:h-[800px] bg-pink-500/5 blur-[150px] sm:blur-[200px] rounded-full animate-pulse-slow-delay" />
          <div className="absolute top-[40%] left-[50%] translate-x-[-50%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-amber-500/3 blur-[120px] sm:blur-[160px] rounded-full animate-pulse-slow" />
          
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[5%] left-[3%]" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-5 sm:h-5 text-white/10" />} className="top-[10%] right-[6%] hidden sm:block" />
          <FloatingElement icon={<Heart className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[25%] left-[12%] hidden sm:block" />
          <FloatingElement icon={<Gem className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[35%] right-[3%] hidden sm:block" />
          <FloatingElement icon={<Feather className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[50%] left-[2%] hidden sm:block" />
          <FloatingElement icon={<Infinity className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-300/20" />} className="top-[55%] right-[10%] hidden md:block" />
          <FloatingElement icon={<Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[65%] left-[20%] hidden sm:block" />
          <FloatingElement icon={<Diamond className="w-3 h-3 sm:w-5 sm:h-5 text-fuchsia-300/20 fill-fuchsia-300/20" />} className="top-[70%] left-[8%] hidden sm:block" />
          <FloatingElement icon={<Star className="w-3 h-3 sm:w-4 sm:h-4 text-white/10 fill-white/10" />} className="top-[80%] right-[4%] hidden md:block" />
          <FloatingElement icon={<Wand2 className="w-3 h-3 sm:w-4 sm:h-4 text-white/10" />} className="top-[90%] left-[15%] hidden sm:block" />
        </div>

        {/* ─────── HERO SECTION ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 min-h-[90vh] sm:min-h-screen flex items-center" style={{ paddingTop: "80px" }}>
          <div className="max-w-7xl mx-auto w-full text-center">
            <div className="mb-3 sm:mb-6">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase">
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-fuchsia-300/50" />
                Relationship Psychology Assessment
                <Diamond className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-fuchsia-300/50" />
              </div>
            </div>

            <div className="mb-3 sm:mb-8">
              <h1 className="text-[28px] sm:text-[56px] lg:text-[80px] xl:text-[100px] font-black tracking-[-0.05em] sm:tracking-[-0.08em] leading-[0.9]">
                <span className="bg-gradient-to-r from-fuchsia-200 via-pink-200 to-amber-200 bg-clip-text text-transparent">
                  Flirting Style
                </span>
                <br />
                <span className="bg-gradient-to-r from-fuchsia-300 via-pink-300 to-amber-200 bg-clip-text text-transparent mt-1 sm:mt-2 block">
                  Quiz
                </span>
              </h1>
              <p className="text-white/50 text-[13px] sm:text-[18px] leading-relaxed max-w-7xl mx-auto font-medium mt-2 sm:mt-4 px-2 sm:px-0">
                Discover how you naturally create attraction,
                <br className="hidden sm:block" />
                build chemistry and connect with people.
              </p>
              <p className="text-white/30 text-[12px] sm:text-sm leading-relaxed max-w-xl mx-auto mt-1 sm:mt-2 px-2">
                Your flirting style influences how you express interest, communicate attraction and develop romantic connections. Take this assessment to reveal your unique flirting personality.
              </p>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-6 mb-4 sm:mb-8">
              {[
                { text: "✓ Free Results", icon: <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" /> },
                { text: "✓ Psychology Inspired", icon: <Brain className="w-3 h-3 sm:w-4 sm:h-4 text-fuchsia-400" /> },
                { text: "✓ Detailed Insights", icon: <Target className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400" /> },
                { text: "✓ Mobile Friendly", icon: <Smartphone className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400" /> },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-white/50 text-[10px] sm:text-xs font-bold tracking-wide">
                  {item.icon}
                  {item.text}
                </div>
              ))}
            </div>

            <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-12 h-[46px] sm:h-[64px] rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_40px_rgba(217,70,239,0.3)]">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              Start Personality Assessment
            </button>
          </div>
        </section>

        {/* ─────── FLIRTING ARCHETYPES BENTO GRID ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-4 sm:mb-6">
                <Compass className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                Flirting Archetypes
              </div>
              <h2 className="text-[24px] sm:text-[42px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-3 sm:mb-4">
                Discover Your{" "}
                <span className="bg-gradient-to-r from-fuchsia-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                  Flirting Personality
                </span>
              </h2>
              <p className="text-white/40 text-[13px] sm:text-base max-w-7xl mx-auto">
                Each archetype represents a unique way of expressing attraction and building romantic connections. Which one resonates with you?
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {ARCHETYPES.map((arch, i) => (
                <div
                  key={arch.id}
                  className="group relative overflow-hidden rounded-2xl sm:rounded-[28px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-4 sm:p-6 hover:border-white/[0.12] transition-all duration-500 hover:-translate-y-1"
                  style={{
                    boxShadow: `0 10px 40px rgba(0,0,0,0.3)`,
                  }}
                >
                  <div
                    className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                    style={{ background: arch.color }}
                  />
                  <div className="relative z-[1]">
                    <span className="text-2xl sm:text-3xl block mb-2 sm:mb-3">{arch.emoji}</span>
                    <h3 className="text-[16px] sm:text-xl font-black mb-1 sm:mb-2" style={{ color: arch.color }}>{arch.name}</h3>
                    <p className="text-white/50 text-[12px] sm:text-sm font-medium leading-relaxed">{arch.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2 sm:mt-3">
                      {arch.traits.map((trait, ti) => (
                        <span
                          key={ti}
                          className="px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider"
                          style={{ backgroundColor: `${arch.color}15`, color: arch.color }}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─────── QUIZ EXPERIENCE ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-10" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
              {results ? (
                /* ── RESULTS ── */
                <div ref={resultRef} className="space-y-6 sm:space-y-10">
                  {/* Score */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4 sm:mb-6">
                      <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                      Your Flirting Personality
                    </div>
                    <div className="mb-3 sm:mb-4 flex justify-center">
                      <CircularMeter percentage={results.percentages[results.primaryArchetype.id]} color={results.primaryArchetype.color} size={160} />
                    </div>
                    <div className="inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.01] border border-white/[0.08] backdrop-blur-xl mb-3 sm:mb-4">
                      <span className="text-2xl sm:text-3xl">{results.primaryArchetype.emoji}</span>
                      <h3
                        className="text-[18px] sm:text-[32px] leading-none font-black"
                        style={{ color: results.primaryArchetype.color }}
                      >
                        {results.primaryArchetype.name}
                      </h3>
                    </div>
                    <p className="text-white/60 text-[12px] sm:text-sm leading-relaxed max-w-md mx-auto font-medium mt-1 sm:mt-2 px-2 sm:px-0">
                      {results.primaryArchetype.fullDescription}
                    </p>
                  </div>

                  {/* Signature Traits */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em] mb-4">
                      <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                      Signature Traits
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                      {results.primaryArchetype.traits.map((trait, ti) => (
                        <span
                          key={ti}
                          className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider"
                          style={{ backgroundColor: `${results.primaryArchetype.color}15`, color: results.primaryArchetype.color, border: `1px solid ${results.primaryArchetype.color}30` }}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Personality Visualization */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-fuchsia-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                        Personality Visualization
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <RadarChart scores={results.primaryArchetype.strengthScores} size={240} />
                    </div>
                  </GlassCard>

                  {/* Attraction Style Analysis */}
                  <div>
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Compass className="w-3 h-3 sm:w-4 sm:h-4" />
                        Attraction Style Analysis
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {attractionStyles.map((style, si) => (
                        <div
                          key={si}
                          className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300 group"
                        >
                          <div
                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-2 sm:mb-3 transition-transform duration-300 group-hover:scale-110"
                            style={{ backgroundColor: `${style.color}15`, color: style.color }}
                          >
                            {style.icon}
                          </div>
                          <h4 className="text-[13px] sm:text-base font-bold text-white/80 mb-1">{style.title}</h4>
                          <p className="text-white/40 text-[11px] sm:text-xs leading-relaxed">{style.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Strength Analysis */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-emerald-500/10 via-transparent to-transparent">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Crown className="w-3 h-3 sm:w-4 sm:h-4" />
                        Strength Analysis
                      </div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      {Object.entries(results.primaryArchetype.strengthScores).map(([key, val]) => {
                        const labels: Record<string, { label: string; icon: string }> = {
                          confidence: { label: "Confidence", icon: "💪" },
                          humor: { label: "Humor", icon: "😄" },
                          emotionalDepth: { label: "Emotional Depth", icon: "💖" },
                          charm: { label: "Charm", icon: "✨" },
                          curiosity: { label: "Curiosity", icon: "🔍" },
                          warmth: { label: "Warmth", icon: "🌞" },
                        };
                        return (
                          <AnimatedBar
                            key={key}
                            label={labels[key]?.label || key}
                            value={val}
                            color={results.primaryArchetype.color}
                            icon={labels[key]?.icon || "⭐"}
                          />
                        );
                      })}
                    </div>
                  </GlassCard>

                  {/* Other Types */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-fuchsia-500/8 via-pink-500/5 to-amber-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                        Other Flirting Archetypes
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      {ARCHETYPES.filter(a => a.id !== results.primaryArchetype.id).map((arch, ai) => (
                        <div
                          key={ai}
                          className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all duration-300"
                        >
                          <span className="text-xl sm:text-2xl">{arch.emoji}</span>
                          <div>
                            <span className="text-[12px] sm:text-sm font-bold text-white/70 block" style={{ color: arch.color }}>{arch.name}</span>
                            <span className="text-[9px] sm:text-[10px] text-white/40">{arch.traits.slice(0, 2).join(" · ")}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Growth Recommendations */}
                  <GlassCard className="p-4 sm:p-10" glowColor="from-amber-500/8 via-fuchsia-500/5 to-pink-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Lightbulb className="w-3 h-3 sm:w-4 sm:h-4" />
                        Growth Recommendations
                      </div>
                    </div>
                    <div className="space-y-2 sm:space-y-3">
                      {[
                        `Your ${results.primaryArchetype.name.toLowerCase()} style naturally ${results.primaryArchetype.id === "charmer" ? "draws people in with your magnetic energy" : results.primaryArchetype.id === "romantic" ? "creates deep emotional bonds" : results.primaryArchetype.id === "playful" ? "brings joy and laughter to connections" : results.primaryArchetype.id === "intellectual" ? "fascinates others with your depth" : results.primaryArchetype.id === "mysterious" ? "intrigues and captivates others" : "makes others feel safe and valued"}.`,
                        `To grow, try incorporating elements from the ${results.secondaryArchetype.name} style — ${results.secondaryArchetype.description.toLowerCase()}`,
                        `Practice expressing your interest more directly in situations where you feel comfortable.`,
                        `Remember that authentic connection comes from being true to your natural style while remaining open to growth.`,
                      ].map((tip, i) => (
                        <div key={i} className="flex items-start gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-400 flex items-center justify-center text-[10px] sm:text-xs text-white font-black shrink-0 mt-0.5">{i + 1}</span>
                          <span className="text-white/60 text-xs sm:text-sm font-medium">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  {/* Compatibility Matches */}
                  <GlassCard className="p-4 sm:p-8" glowColor="from-fuchsia-500/10 via-pink-500/5 to-amber-500/5">
                    <div className="text-center mb-4 sm:mb-6">
                      <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-5 sm:py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-[10px] sm:text-xs font-black uppercase tracking-[0.12em] sm:tracking-[0.18em]">
                        <Heart className="w-3 h-3 sm:w-4 sm:h-4" />
                        Compatibility Matches
                      </div>
                    </div>
                    <div className="space-y-3 sm:space-y-4">
                      <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-fuchsia-500/10 to-pink-500/10 border border-fuchsia-500/20">
                        <p className="text-[10px] sm:text-xs font-bold text-fuchsia-300 uppercase tracking-wider mb-1">Best Match</p>
                        <p className="text-[14px] sm:text-lg font-black text-white">
                          {results.primaryArchetype.name} + {ARCHETYPES.find(a => a.id === results.primaryArchetype.match[0])?.name}
                        </p>
                      </div>
                      <div className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                        <p className="text-[10px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Strong Match</p>
                        <p className="text-[14px] sm:text-lg font-black text-white">
                          {results.primaryArchetype.name} + {ARCHETYPES.find(a => a.id === results.primaryArchetype.match[1])?.name}
                        </p>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Share and Reset */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <button onClick={shareResult} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 w-full sm:w-auto shadow-[0_10px_30px_rgba(217,70,239,0.2)]">
                      {copied ? <><Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Copied!</> : <><Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />Share Result</>}
                    </button>
                    <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-10 h-[44px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:bg-white/[0.06] hover:text-white transition-all duration-300 w-full sm:w-auto">
                      <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      Take Quiz Again
                    </button>
                  </div>

                  {/* Share Card */}
                  <GlassCard className="p-5 sm:p-12 text-center" glowColor="from-fuchsia-500/15 via-pink-500/10 to-amber-500/5">
                    <p className="text-fuchsia-300 text-[10px] sm:text-sm font-black tracking-[0.18em] sm:tracking-[0.25em] uppercase mb-3 sm:mb-6">
                      <Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-fuchsia-300 mr-0.5 sm:mr-1" />
                      LOVEVERSE
                      <Diamond className="inline-block w-3 h-3 sm:w-4 sm:h-4 fill-fuchsia-300 ml-0.5 sm:ml-1" />
                    </p>
                    <p className="text-white/40 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase mb-2 sm:mb-3">Flirting Style Quiz</p>
                    <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 sm:mb-4">
                      <span className="text-3xl sm:text-5xl">{results.primaryArchetype.emoji}</span>
                      <p className="text-[32px] sm:text-[64px] leading-none font-black bg-gradient-to-r from-fuchsia-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">{results.percentages[results.primaryArchetype.id]}%</p>
                    </div>
                    <div
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-sm font-bold mb-2 sm:mb-4"
                      style={{ backgroundColor: `${results.primaryArchetype.color}15`, color: results.primaryArchetype.color, border: `1px solid ${results.primaryArchetype.color}30` }}
                    >
                      {results.primaryArchetype.name}
                    </div>
                    <p className="text-white/25 text-[10px] sm:text-xs font-mono tracking-[0.15em] sm:tracking-[0.2em] uppercase">myloveverse.com</p>
                  </GlassCard>
                </div>
              ) : showIntro ? (
                /* ── INTRO ── */
                <div className="text-center space-y-5 sm:space-y-8">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                    <Wand2 className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                  </div>
                  <div>
                    <h2 className="text-[20px] sm:text-[32px] font-black mb-3 sm:mb-4">
                      Discover Your{" "}
                      <span className="bg-gradient-to-r from-fuchsia-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">
                        Flirting Personality
                      </span>
                    </h2>
                    <p className="text-white/50 text-[13px] sm:text-base leading-relaxed max-w-7xl mx-auto px-2 sm:px-0">
                      This psychology-based assessment reveals how you naturally express attraction, build chemistry, and connect with others. Answer 20 questions to discover your unique flirting archetype.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-sm mx-auto">
                    {[
                      { icon: "🎯", label: "20 Questions" },
                      { icon: "⏱️", label: "5 Minutes" },
                      { icon: "🧠", label: "Psychology Based" },
                      { icon: "📊", label: "Detailed Results" },
                      { icon: "💡", label: "Growth Tips" },
                      { icon: "🤝", label: "Compatibility" },
                    ].map((item, i) => (
                      <div key={i} className="rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] p-2 sm:p-3 text-center">
                        <span className="text-lg sm:text-2xl block mb-0.5">{item.icon}</span>
                        <span className="text-[7px] sm:text-[9px] text-white/50 font-bold leading-tight block">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setShowIntro(false)} className="inline-flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-12 h-[50px] sm:h-[60px] rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 text-white font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-xs sm:text-sm hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-[0_10px_30px_rgba(217,70,239,0.25)]">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
                    Start Personality Assessment
                  </button>
                </div>
              ) : (
                /* ── QUESTIONS ── */
                <div>
                  {/* Progress */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold uppercase tracking-wider">Question {currentQuestion + 1} of {QUESTIONS.length}</span>
                      <span className="text-white/40 text-[10px] sm:text-xs font-bold">{getQuestionsAnswered()}/{QUESTIONS.length}</span>
                    </div>
                    <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/[0.04] overflow-hidden border border-white/[0.06]">
                      <div
                        className="h-full rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progressPercent}%`, background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.secondary}, ${COLORS.accent})` }}
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <div className="mb-4 sm:mb-8">
                    <h3 className="text-[16px] sm:text-[24px] font-black leading-tight text-center px-2 sm:px-0">
                      {QUESTIONS[currentQuestion].text}
                    </h3>
                  </div>

                  {/* Answers */}
                  <div className="space-y-2 sm:space-y-3">
                    {QUESTIONS[currentQuestion].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(String(idx))}
                        className="w-full text-left p-3 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.08] hover:border-fuchsia-500/30 active:scale-[0.98] group"
                      >
                        <div className="flex items-center gap-3 sm:gap-4">
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:border-fuchsia-400/30 group-hover:bg-fuchsia-500/10 transition-all duration-300">
                            <span className="text-xs sm:text-sm font-bold text-white/40 group-hover:text-fuchsia-300 transition-colors duration-300">{idx + 1}</span>
                          </div>
                          <span className="block text-[14px] sm:text-lg font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-fuchsia-200 group-hover:to-pink-200 transition-all duration-300">
                            {opt.text}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Navigation */}
                  <div className="flex items-center justify-between mt-6 sm:mt-10">
                    <button
                      onClick={handleBack}
                      disabled={currentQuestion === 0}
                      className="px-4 sm:px-6 h-[42px] sm:h-[52px] rounded-full border border-white/[0.12] text-white/50 font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[10px] sm:text-xs disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.04] hover:text-white/80 transition-all duration-300"
                    >
                      Back
                    </button>
                    <span className="text-white/20 text-[11px] sm:text-xs font-medium">{currentQuestion + 1} / {QUESTIONS.length}</span>
                    <div className="w-[60px] sm:w-[88px]" />
                  </div>
                </div>
              )}
            </GlassCard>
          </div>
        </section>

        {/* ─────── SEO SECTION: What Is A Flirting Style? ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-fuchsia-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">What Is A Flirting Style?</h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>A <strong className="text-white/80">flirting style</strong> is the unique way you naturally express romantic interest, build chemistry, and communicate attraction. It's influenced by your personality, communication habits, confidence levels, emotional intelligence, and social experiences. Understanding your flirting style is a powerful tool for improving your romantic connections and dating life.</p>
                <p><strong className="text-white/80">Attraction psychology</strong> reveals that people have distinct patterns in how they express interest. Some are naturally confident and direct, while others build connection through emotional depth or intellectual stimulation. Your flirting style reflects your authentic self and how you navigate romantic interactions.</p>
                <p><strong className="text-white/80">Communication styles</strong> play a crucial role in flirting. Whether you're playful and teasing, warm and sincere, or subtle and intriguing, your communication approach shapes how others perceive your interest. Understanding your style helps you express yourself more authentically and recognize when someone is interested in you.</p>
                <p><strong className="text-white/80">Dating behavior</strong> is deeply connected to your flirting style. How you approach first conversations, express affection, and build chemistry all stem from your natural tendencies. By understanding your style, you can play to your strengths while developing new ways to connect.</p>
                <p><strong className="text-white/80">Romantic personality</strong> encompasses more than just flirting—it includes how you express love, handle conflict, and build lasting connections. Your flirting style is one aspect of your romantic personality, offering insights into how you approach relationships as a whole.</p>
                <p><strong className="text-white/80">Emotional intelligence</strong> influences your flirting style significantly. Those with high emotional intelligence often read social cues better, adapt their approach to different situations, and create more meaningful connections. Self-awareness about your flirting style is a form of emotional intelligence that can enhance your dating life.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ─────── SEO SECTION: Different Types of Flirting Styles ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-pink-500/5 via-transparent to-transparent">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">Different Types of Flirting Styles</h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>Understanding the different types of flirting styles can help you recognize your own patterns and better understand the people you're connecting with. Each style has unique strengths and approaches to building romantic chemistry.</p>

                <div className="mb-4 sm:mb-8 mt-4 sm:mt-6">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl" style={{ color: COLORS.primary }}>✨</span>
                    <span style={{ color: COLORS.primary }}>The Charmer</span>
                  </h3>
                  <p>The Charmer flirting style is naturally confident, socially magnetic, and energetically engaging. Charmers know how to make others feel special and seen. They lead conversations with charisma, use body language effectively, and create an inviting atmosphere. Their natural confidence draws people in, making interactions feel exciting and dynamic. Charmers excel at first impressions and have a gift for making anyone feel like the center of attention.</p>
                </div>

                <div className="mb-4 sm:mb-8">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl" style={{ color: COLORS.secondary }}>❤️</span>
                    <span style={{ color: COLORS.secondary }}>The Romantic</span>
                  </h3>
                  <p>The Romantic flirting style builds attraction through emotional depth, thoughtful gestures, and meaningful connection. Romantics value authenticity and genuine chemistry over superficial interactions. They create intimacy through vulnerability, emotional expression, and heartfelt communication. Their approach is patient and nurturing, focusing on building a foundation of trust and understanding. Romantics excel at creating deep, lasting bonds that grow stronger over time.</p>
                </div>

                <div className="mb-4 sm:mb-8">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl" style={{ color: COLORS.accent }}>😄</span>
                    <span style={{ color: COLORS.accent }}>The Playful Flirt</span>
                  </h3>
                  <p>The Playful Flirt uses humor, wit, and spontaneity to create chemistry. Their playful nature makes interactions feel light, fun, and exciting. They use teasing, inside jokes, and shared laughter to build rapport. Playful flirts know how to keep the spark alive by finding joy in every interaction. Their approach is spontaneous and creative, making every conversation an adventure. They excel at creating memorable, fun-filled connections that feel effortless and natural.</p>
                </div>

                <div className="mb-4 sm:mb-8">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl" style={{ color: "#60A5FA" }}>🧠</span>
                    <span style={{ color: "#60A5FA" }}>The Intellectual</span>
                  </h3>
                  <p>The Intellectual connects through meaningful conversation, shared ideas, and mental stimulation. Mental chemistry is essential—they're drawn to curiosity, insight, and depth. Intellectuals use thoughtful questions, interesting observations, and stimulating dialogue to build attraction. Their conversations are engaging and substantive, creating bonds through shared intellectual exploration. They excel at forming connections based on mutual respect, curiosity, and the joy of discovery.</p>
                </div>

                <div className="mb-4 sm:mb-8">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl" style={{ color: "#8B5CF6" }}>🌙</span>
                    <span style={{ color: "#8B5CF6" }}>The Mysterious One</span>
                  </h3>
                  <p>The Mysterious One creates attraction through intrigue, subtlety, and an air of mystery. Their reserved nature draws people in, making others curious to know more. They understand the power of anticipation and restraint, letting chemistry build naturally. Mysterious types are observant and selective, creating an aura of depth that invites exploration. They excel at maintaining interest and creating a sense of intrigue that keeps others engaged and curious.</p>
                </div>

                <div className="mb-4 sm:mb-8">
                  <h3 className="text-[16px] sm:text-[22px] leading-tight tracking-[-0.3px] sm:tracking-[-0.5px] font-black mb-2 sm:mb-3 flex items-center gap-2 sm:gap-3">
                    <span className="text-lg sm:text-2xl" style={{ color: "#34D399" }}>🌸</span>
                    <span style={{ color: "#34D399" }}>The Gentle Soul</span>
                  </h3>
                  <p>The Gentle Soul builds attraction through genuine warmth, kindness, and emotional safety. Their gentle approach makes others feel comfortable and valued from the very beginning. Trust and authentic connection are their greatest strengths. Gentle souls create a nurturing environment where relationships can flourish naturally. They excel at making others feel heard, understood, and appreciated, building relationships on a solid foundation of mutual respect and care.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ─────── WHAT YOUR FLIRTING STYLE SAYS ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-amber-500/5 via-fuchsia-500/5 to-pink-500/5">
              <h2 className="text-[20px] sm:text-[34px] leading-tight tracking-[-0.5px] sm:tracking-[-1px] font-black mb-4 sm:mb-6">What Your Flirting Style Says About You</h2>
              <div className="text-white/50 text-[13px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] space-y-3 sm:space-y-4">
                <p>Your flirting style reveals fascinating insights about your personality, emotional intelligence, and relationship patterns. Understanding what your flirting style says about you can help you build more authentic connections and navigate romantic situations with greater self-awareness.</p>

                <p><strong className="text-white/80">Attraction patterns</strong> are directly linked to your flirting style. Whether you're drawn to confident energy, emotional depth, intellectual stimulation, or gentle warmth, your approach to attraction reflects your values and what you prioritize in relationships. Your flirting style isn't just about how you express interest—it's a window into what you find most meaningful in connections.</p>

                <p><strong className="text-white/80">Communication habits</strong> revealed by your flirting style show how you naturally create rapport and build trust. Some people lead with conversation and humor, while others express interest through attentive listening and thoughtful gestures. Understanding your communication strengths helps you connect more effectively with different personality types.</p>

                <p><strong className="text-white/80">Personality traits</strong> influence your flirting style significantly. Extroverts often gravitate toward the Charmer or Playful styles, while introverts might find the Mysterious or Gentle styles more natural. Your style isn't better or worse than others—it's simply an expression of your authentic self.</p>

                <p><strong className="text-white/80">Emotional intelligence</strong> plays a key role in how you flirt. Those who read social cues well can adapt their style to different situations and partners. Self-awareness about your flirting style is itself a form of emotional intelligence that can enhance your romantic connections and help you build stronger relationships.</p>

                <p><strong className="text-white/80">Relationship patterns</strong> often reflect your flirting style. Whether you move quickly or take time to build trust, whether you express feelings openly or more cautiously—these patterns are closely connected to how you approach attraction. Understanding these patterns helps you make conscious choices about how you want to connect with others.</p>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* ─────── FAQ ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-6 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <GlassCard className="p-4 sm:p-14" glowColor="from-fuchsia-500/8 via-pink-500/5 to-amber-500/5">
              <div className="text-center mb-6 sm:mb-10">
                <h2 className="text-[24px] sm:text-[40px] leading-tight tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Questions</span>
                </h2>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {FAQ_DATA.map((faq, i) => (
                  <div key={i} className="rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/[0.06] overflow-hidden transition-all duration-300">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-3 sm:p-6 text-left hover:bg-white/[0.02] transition-all duration-300"
                    >
                      <span className="text-[13px] sm:text-base font-bold pr-3 sm:pr-4">{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 text-fuchsia-400 shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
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

        {/* ─────── RELATED TOOLS ─────── */}
        <section className="relative px-4 sm:px-6 lg:px-10 pb-8 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-[42px] bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.06] p-5 sm:p-14 text-center shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
              <div className="absolute inset-0 rounded-[inherit] p-[1px] pointer-events-none"><div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/15 via-white/5 to-transparent" /></div>
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-pink-500/5" />
              <div className="relative z-[1]">
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-fuchsia-600 to-pink-500 flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-[0_20px_50px_rgba(217,70,239,0.3)]">
                  <Sparkles className="w-6 h-6 sm:w-9 sm:h-9 text-white" />
                </div>
                <h2 className="text-[24px] sm:text-[48px] leading-[1.1] tracking-[-1.5px] sm:tracking-[-2px] font-black mb-3 sm:mb-4">
                  Explore More{" "}
                  <span className="bg-gradient-to-r from-fuchsia-200 via-pink-300 to-amber-200 bg-clip-text text-transparent">Love Tools</span>
                </h2>
                <p className="text-white/50 text-[13px] sm:text-[17px] max-w-7xl mx-auto mb-5 sm:mb-8 font-medium px-2 sm:px-0">
                  Discover more relationship tools to assess your connection, identify patterns, and build healthier partnerships.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
                  {[
                    { href: "/love-tools/love-language-quiz", label: "Love Language", icon: <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/crush-compatibility-test", label: "Crush Test", icon: <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/relationship-compatibility-test", label: "Compatibility", icon: <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/soulmate-calculator", label: "Soulmate Calc", icon: <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/zodiac-compatibility-calculator", label: "Zodiac", icon: <Gem className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/love-tools/green-flag-test", label: "Green Flags", icon: <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/attachment-style-test", label: "Attachment", icon: <Brain className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                    { href: "/quotes/relationship-quotes", label: "Quotes", icon: <Quote className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> },
                  ].map((link, i) => (
                    <Link
                      key={i}
                      href={link.href}
                      className="inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 h-[42px] sm:h-[56px] rounded-full border border-white/[0.15] text-white/70 font-black tracking-[0.06em] sm:tracking-[0.08em] uppercase text-[11px] sm:text-sm hover:bg-white/[0.06] hover:text-white hover:scale-[1.03] transition-all duration-300"
                    >
                      {link.icon}
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <SectionDivider />
      </main>

      <style jsx global>{`
        @keyframes float { 0%,100% { transform: translateY(0px) rotate(0deg); } 25% { transform: translateY(-12px) rotate(3deg); } 50% { transform: translateY(-20px) rotate(0deg); } 75% { transform: translateY(-8px) rotate(-3deg); } }
        @keyframes pulse-slow { 0%,100% { opacity: 0.4; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.1); } }
        @keyframes pulse-slow-delay { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.08); } }
        .animate-float { animation: float 8s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
        .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
      `}</style>
    </>
  );
}