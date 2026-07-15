"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Heart,
  Sparkles,
  Share2,
  RefreshCw,
  Play,
  Shuffle,
  HeartHandshake,
  Flame,
  Brain,
  MapPin,
  Trophy,
  ArrowLeft,
  Check,
  Copy,
  Twitter,
  Clock,
} from "lucide-react";
import { allQuestions, getQuestionsBySlug, type WYRQuestion } from "@/data/would-you-rather/questions";

/* ---- Types ---- */
type GamePhase = "landing" | "playing" | "results" | "questionList";

interface VoteMap {
  [questionId: number]: "A" | "B";
}

interface PersonalityResult {
  type: string;
  emoji: string;
  description: string;
  strengths: string[];
  traits: { label: string; score: number }[];
  shareColor: string;
}

/* ---- 12 Personality Types ---- */
const PERSONALITIES: PersonalityResult[] = [
  {
    type: "Adventure Couple",
    emoji: "🌍",
    description: "You're a powerhouse of excitement and spontaneity! Adventure fuels your relationship, and you're always planning the next thrilling experience together.",
    strengths: ["Spontaneous spirit", "Thrill-seeking", "Travel-ready", "Always surprising"],
    traits: [{ label: "Adventure", score: 95 }, { label: "Romance", score: 60 }, { label: "Playfulness", score: 75 }, { label: "Passion", score: 80 }],
    shareColor: "#34D399",
  },
  {
    type: "Soulmate Energy",
    emoji: "💎",
    description: "You've found your cosmic other half. Your connection feels destined, deep, and unshakeable. Every moment together feels like it was written in the stars.",
    strengths: ["Deep connection", "Spiritual bond", "Unconditional love", "Soul-deep understanding"],
    traits: [{ label: "Soulmate", score: 98 }, { label: "Depth", score: 90 }, { label: "Romance", score: 85 }, { label: "Trust", score: 92 }],
    shareColor: "#A78BFA",
  },
  {
    type: "Best Friends in Love",
    emoji: "🤝",
    description: "Your relationship is built on a foundation of genuine friendship. You laugh together, support each other, and truly enjoy being together above all else.",
    strengths: ["Unbreakable friendship", "Shared humor", "Emotional safety", "Teamwork mentality"],
    traits: [{ label: "Friendship", score: 95 }, { label: "Playfulness", score: 80 }, { label: "Loyalty", score: 88 }, { label: "Communication", score: 78 }],
    shareColor: "#60A5FA",
  },
  {
    type: "Passionate Pair",
    emoji: "🔥",
    description: "Fireworks and chemistry define your love. Your passion for each other is electric, and the spark between you only grows stronger with time.",
    strengths: ["Electric chemistry", "Magnetic attraction", "Intense romance", "Unforgettable moments"],
    traits: [{ label: "Passion", score: 95 }, { label: "Romance", score: 85 }, { label: "Spontaneity", score: 75 }, { label: "Adventure", score: 70 }],
    shareColor: "#F472B6",
  },
  {
    type: "Deep Connection Seekers",
    emoji: "🔮",
    description: "Surface-level love isn't enough for you. You crave meaningful conversations, emotional vulnerability, and a relationship that explores the depths of your souls.",
    strengths: ["Emotional intelligence", "Meaningful talks", "Authenticity", "Vulnerability"],
    traits: [{ label: "Depth", score: 95 }, { label: "Wisdom", score: 80 }, { label: "Romance", score: 70 }, { label: "Empathy", score: 88 }],
    shareColor: "#8B5CF6",
  },
  {
    type: "Dream Chasers",
    emoji: "⭐",
    description: "You and your partner are building an incredible future together. Every goal is shared, every dream is supported, and you're unstoppable as a team.",
    strengths: ["Ambition", "Shared vision", "Goal-oriented", "Mutual support"],
    traits: [{ label: "Ambition", score: 90 }, { label: "Teamwork", score: 85 }, { label: "Loyalty", score: 80 }, { label: "Growth", score: 88 }],
    shareColor: "#FBBF24",
  },
  {
    type: "Playful Romantics",
    emoji: "😂",
    description: "Love should be fun, and you make sure it is! You bring laughter, joy, and a sense of childlike wonder to your relationship. Every day is an adventure in happiness.",
    strengths: ["Great sense of humor", "Playful spirit", "Keeps things exciting", "Joyful energy"],
    traits: [{ label: "Playfulness", score: 95 }, { label: "Romance", score: 75 }, { label: "Spontaneity", score: 80 }, { label: "Creativity", score: 78 }],
    shareColor: "#34D399",
  },
  {
    type: "Heartfelt Partners",
    emoji: "💝",
    description: "Your love is genuine, warm, and deeply caring. You prioritize each other's happiness and build a relationship filled with tenderness and appreciation.",
    strengths: ["Genuine care", "Thoughtfulness", "Emotional warmth", "Appreciation"],
    traits: [{ label: "Heart", score: 92 }, { label: "Romance", score: 85 }, { label: "Kindness", score: 88 }, { label: "Loyalty", score: 82 }],
    shareColor: "#F472B6",
  },
  {
    type: "Hopeless Romantic",
    emoji: "💕",
    description: "You're a dreamer at heart! Grand gestures, candlelit dinners, and love notes are your love language. You believe in fairy-tale romance and make it real every day.",
    strengths: ["Emotional depth", "Affectionate nature", "Thoughtful gestures", "Romantic creativity"],
    traits: [{ label: "Romance", score: 98 }, { label: "Passion", score: 80 }, { label: "Sentiment", score: 85 }, { label: "Devotion", score: 90 }],
    shareColor: "#EC4899",
  },
  {
    type: "Balanced Lover",
    emoji: "⚖️",
    description: "You have a beautiful balance — romantic when it counts, playful in the moment, and deep when needed. A true all-round partner who brings completeness to the relationship.",
    strengths: ["Versatility", "Adaptability", "Emotional balance", "Surprising your partner"],
    traits: [{ label: "Balance", score: 92 }, { label: "Romance", score: 75 }, { label: "Playfulness", score: 75 }, { label: "Depth", score: 75 }],
    shareColor: "#D4AF37",
  },
  {
    type: "Fun-Loving Partner",
    emoji: "🎉",
    description: "You bring joy and laughter to the relationship. You believe love should be light-hearted, spontaneous, and full of happy moments that become treasured memories.",
    strengths: ["Great sense of humor", "Keeps things exciting", "Makes partner laugh", "Positive energy"],
    traits: [{ label: "Playfulness", score: 90 }, { label: "Adventure", score: 75 }, { label: "Romance", score: 65 }, { label: "Energy", score: 85 }],
    shareColor: "#FBBF24",
  },
  {
    type: "Deep Soul Connector",
    emoji: "🌊",
    description: "You crave meaningful conversations and emotional intimacy. Surface-level love isn't enough — you want to know and be known completely, down to the very core.",
    strengths: ["Emotional intelligence", "Deep conversations", "Authenticity", "Vulnerability"],
    traits: [{ label: "Depth", score: 95 }, { label: "Romance", score: 65 }, { label: "Wisdom", score: 85 }, { label: "Passion", score: 70 }],
    shareColor: "#6366F1",
  },
];

const floatingOrbs = [
  { className: "left-[6%] top-[12%] w-24 h-24", color: "bg-pink-500/10" },
  { className: "left-[78%] top-[18%] w-32 h-32", color: "bg-amber-500/10" },
  { className: "left-[16%] top-[68%] w-28 h-28", color: "bg-fuchsia-500/10" },
  { className: "left-[72%] top-[64%] w-20 h-20", color: "bg-purple-500/10" },
];

const floatingHearts = [
  { left: "8%", top: "22%", size: 18 },
  { left: "88%", top: "28%", size: 16 },
  { left: "18%", top: "82%", size: 20 },
  { left: "82%", top: "78%", size: 18 },
];

/* ---- Personality Analysis ---- */
function analyzePersonality(votes: VoteMap): PersonalityResult {
  const categories = new Map<string, number>();
  let romanticScore = 0;
  let funScore = 0;
  let deepScore = 0;
  let adventureScore = 0;

  Object.keys(votes).forEach((id) => {
    const q = allQuestions.find((q) => q.id === parseInt(id));
    if (!q) return;
    categories.set(q.category, (categories.get(q.category) || 0) + 1);
    if (q.category === "Romantic") romanticScore++;
    if (q.category === "Funny") funScore++;
    if (q.category === "Deep") deepScore++;
    if (q.category === "Spicy" || q.category === "Long Distance") adventureScore++;
  });

  const total = Object.keys(votes).length;
  if (total === 0) return PERSONALITIES[8]; // Default: Hopeless Romantic

  const rPct = (romanticScore / total) * 100;
  const fPct = (funScore / total) * 100;
  const dPct = (deepScore / total) * 100;
  const aPct = (adventureScore / total) * 100;

  // Determine primary and secondary dimensions
  const scores = [
    { type: "romantic", score: rPct },
    { type: "fun", score: fPct },
    { type: "deep", score: dPct },
    { type: "adventure", score: aPct },
  ].sort((a, b) => b.score - a.score);

  const primary = scores[0].type;
  const secondary = scores[1].score > 25 ? scores[1].type : null;

  // Map to personalities
  if (primary === "romantic" && secondary === "deep") return PERSONALITIES[8]; // Hopeless Romantic
  if (primary === "romantic" && secondary === "adventure") return PERSONALITIES[7]; // Heartfelt Partners
  if (primary === "romantic") return PERSONALITIES[5]; // Dream Chasers

  if (primary === "fun" && rPct > 30) return PERSONALITIES[6]; // Playful Romantics
  if (primary === "fun") return PERSONALITIES[10]; // Fun-Loving Partner

  if (primary === "deep" && rPct > 30) return PERSONALITIES[4]; // Deep Connection Seekers
  if (primary === "deep") return PERSONALITIES[11]; // Deep Soul Connector

  if (primary === "adventure" && rPct > 30) return PERSONALITIES[0]; // Adventure Couple
  if (primary === "adventure") return PERSONALITIES[1]; // Soulmate Energy

  // Default based on balance
  const topScore = Math.max(rPct, fPct, dPct, aPct);
  if (topScore < 35) return PERSONALITIES[9]; // Balanced Lover

  return PERSONALITIES[3]; // Passionate Pair
}

/* ---- Confetti Component ---- */
function Confetti({ active }: { active: boolean }) {
  if (!active) return null;

  const particles = useMemo(() =>
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      color: ["#D4AF37", "#EC4899", "#A78BFA", "#34D399", "#FBBF24", "#60A5FA"][i % 6],
      size: 6 + Math.random() * 10,
      rotation: Math.random() * 360,
    })),
  [active]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size * 1.5}px`,
            backgroundColor: p.color,
            borderRadius: "2px",
            animation: `confetti-fall ${p.duration}s ease-in-out ${p.delay}s forwards`,
            transform: `rotate(${p.rotation}deg)`,
            opacity: 1,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

/* ---- CountUp Number ---- */
function CountUp({ value, duration = 1500 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === 0) return;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value, duration]);

  return <>{display}</>;
}

/* ---- Compatibility Score ---- */
function getCompatibilityLabel(score: number) {
  if (score >= 90) return { label: "Soulmates!", emoji: "💎", color: "#D4AF37" };
  if (score >= 75) return { label: "Strong Connection", emoji: "💫", color: "#A78BFA" };
  if (score >= 60) return { label: "Growing Together", emoji: "🌱", color: "#34D399" };
  if (score >= 40) return { label: "Exploring Each Other", emoji: "🗺️", color: "#FBBF24" };
  return { label: "Love in Progress", emoji: "💝", color: "#F472B6" };
}

/* ---- Component ---- */
interface WYRGameClientProps {
  categorySlug?: string;
}

export default function WYRGameClient({ categorySlug }: WYRGameClientProps) {
  const [phase, setPhase] = useState<GamePhase>("landing");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [votes, setVotes] = useState<VoteMap>({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [copied, setCopied] = useState(false);
  const [totalQuestions, setTotalQuestions] = useState(30);

  const questions = useMemo(() => {
    if (categorySlug && categorySlug !== "would-you-rather-couples") {
      const slug = categorySlug.replace("would-you-rather-couples-", "").replace("would-you-rather-", "");
      return getQuestionsBySlug(slug);
    }
    return allQuestions;
  }, [categorySlug]);

  const shuffledQuestions = useMemo(() => {
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, [questions]);

  const currentQuestion = shuffledQuestions[currentIndex];
  const isLastQuestion = currentIndex >= totalQuestions - 1;
  const progress = Math.min((currentIndex / totalQuestions) * 100, 100);

  // Stats
  const totalVotes = Object.keys(votes).length;

  const personality = useMemo(() => analyzePersonality(votes), [votes]);
  const compatibility = getCompatibilityLabel(totalVotes);
  const compScore = Math.min(100, totalVotes * 3 + 40);

  const handleVote = useCallback(
    (option: "A" | "B") => {
      if (!currentQuestion) return;
      setVotes((prev) => ({ ...prev, [currentQuestion.id]: option }));
    },
    [currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setPhase("results");
      setTimeout(() => setShowConfetti(true), 300);
    }
  }, [currentIndex, totalQuestions]);

  const resetGame = useCallback(() => {
    setPhase("landing");
    setCurrentIndex(0);
    setVotes({});
    setShowConfetti(false);
  }, []);

  const handleRandomQuestion = useCallback(() => {
    setTotalQuestions(1);
    setPhase("playing");
    setVotes({});
    setCurrentIndex(0);
  }, []);

  const shareUrl = useCallback(() => {
    const baseUrl = window.location.href;
    const text = `I got "${personality.type}" on LoveVerse Would You Rather! 💕 Play now and discover your couple personality!`;
    return { url: baseUrl, text };
  }, [personality.type]);

  const copyShareLink = useCallback(async () => {
    const { url, text } = shareUrl();
    await navigator.clipboard.writeText(`${text}\n${url}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [shareUrl]);

  /* ---- Landing Phase ---- */
  if (phase === "landing") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#1E293B] relative overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 ${
                i % 2 === 0 ? "animate-float" : "animate-float-slow"
              }`}
              style={{
                width: `${60 + Math.random() * 120}px`,
                height: `${60 + Math.random() * 120}px`,
                left: `${10 + Math.random() * 80}%`,
                top: `${10 + Math.random() * 80}%`,
                animationDelay: `${i * 1.5}s`,
              }}
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <Heart
              key={`heart-${i}`}
              className={`absolute text-pink-500/20 ${
                i % 2 === 0 ? "animate-pulse-slow" : "animate-pulse-slow-delay"
              }`}
              style={{
                width: `${16 + Math.random() * 24}px`,
                height: `${16 + Math.random() * 24}px`,
                left: `${5 + Math.random() * 90}%`,
                top: `${5 + Math.random() * 90}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 pt-16 pb-24 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm font-medium mb-8 backdrop-blur-xl">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Couples Edition</span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">
            Would You Rather?
            <br />
            <span className="bg-gradient-to-r from-pink-300 via-amber-200 to-[#D4AF37] bg-clip-text text-transparent">
              Couples Edition
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
            Discover new things about your partner through hundreds of romantic, funny, and thought-provoking questions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16">
            <button
              onClick={() => setPhase("playing")}
              className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-bold text-base sm:text-lg shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:shadow-[0_20px_80px_rgba(217,70,239,0.4)] transition-all duration-500 hover:scale-[1.01]"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Play className="w-5 h-5 fill-white" />
                Start Playing
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            </button>
            <button
              onClick={handleRandomQuestion}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 px-8 py-4 sm:py-5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white/80 font-semibold text-base sm:text-lg hover:bg-white/10 transition-all duration-300"
            >
              <Shuffle className="w-5 h-5" />
              Random Question
            </button>
          </div>

          {/* Preview Card */}
          <div className="max-w-2xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-amber-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 sm:p-8 text-left">
                <div className="flex items-center gap-3 mb-6">
                  <Heart className="w-5 h-5 text-pink-400 fill-pink-400/30" />
                  <span className="text-white/40 text-sm font-medium">Question Preview</span>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white mb-2">Would You Rather...</p>
                  <div className="space-y-4 mt-6">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white text-lg font-medium">
                      Go on a surprise trip together
                    </div>
                    <div className="text-white/30 text-sm font-bold">OR</div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white text-lg font-medium">
                      Receive a dream gift?
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 sm:mt-16 flex flex-wrap justify-center gap-6 sm:gap-8 text-sm">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">{questions.length.toLocaleString()}+</div>
              <div className="text-white/40">Questions</div>
            </div>
            <div className="w-px h-12 bg-white/10 self-center" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">12</div>
              <div className="text-white/40">Personality Types</div>
            </div>
            <div className="w-px h-12 bg-white/10 self-center" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">100%</div>
              <div className="text-white/40">Free</div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            25% { transform: translateY(-12px) rotate(3deg); }
            50% { transform: translateY(-20px) rotate(0deg); }
            75% { transform: translateY(-8px) rotate(-3deg); }
          }
          @keyframes float-slow {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          @keyframes pulse-slow {
            0%, 100% { opacity: 0.2; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(1.1); }
          }
          @keyframes pulse-slow-delay {
            0%, 100% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.15); }
          }
          .animate-float { animation: float 8s ease-in-out infinite; }
          .animate-float-slow { animation: float-slow 10s ease-in-out infinite; }
          .animate-pulse-slow { animation: pulse-slow 6s ease-in-out infinite; }
          .animate-pulse-slow-delay { animation: pulse-slow-delay 8s ease-in-out infinite; }
        `}</style>
      </div>
    );
  }

  /* ---- Playing Phase ---- */
  if (phase === "playing") {
    const hasVoted = currentQuestion ? votes[currentQuestion.id] !== undefined : false;
    const selectedOption = currentQuestion ? votes[currentQuestion.id] : undefined;

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#1E293B] flex flex-col">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 backdrop-blur-xl bg-[#0F172A]/80 border-b border-white/5">
          <div className="max-w-2xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <button
                onClick={() => setPhase("landing")}
                className="text-white/40 hover:text-white/80 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-white/30" />
                <span className="text-white/50 text-sm font-medium">
                  {Math.min(currentIndex + 1, totalQuestions)} / {totalQuestions}
                </span>
              </div>
              <button
                onClick={() => { setPhase("results"); setTimeout(() => setShowConfetti(true), 300); }}
                className="text-sm text-white/40 hover:text-white/80 transition-colors"
              >
                Skip to Results
              </button>
            </div>
            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Area */}
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl mx-auto">
            {currentQuestion && (
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/10 via-amber-500/10 to-pink-500/10 rounded-3xl blur-xl opacity-50" />
                <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 sm:p-8">
                  {/* Category Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 uppercase tracking-wider">
                      {currentQuestion.category}
                    </span>
                  </div>

                  {/* Question */}
                  <h2 className="text-2xl sm:text-3xl font-bold text-white text-center my-6 sm:my-8 leading-snug">
                    Would You Rather...
                  </h2>

                  {/* Options */}
                  <div className="space-y-4">
                    <button
                      onClick={() => handleVote("A")}
                      className={`w-full p-5 rounded-2xl text-center text-lg font-semibold transition-all duration-300 border ${
                        selectedOption === "A"
                          ? "bg-gradient-to-r from-pink-600/20 to-rose-500/20 border-pink-500/50 text-white shadow-[0_0_30px_rgba(217,70,239,0.15)]"
                          : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {currentQuestion.optionA}
                      {hasVoted && selectedOption === "A" && (
                        <div className="mt-3 text-sm text-pink-300 font-medium">
                          ✓ Your Choice
                        </div>
                      )}
                    </button>

                    <div className="text-center text-white/20 font-bold text-sm">OR</div>

                    <button
                      onClick={() => handleVote("B")}
                      className={`w-full p-5 rounded-2xl text-center text-lg font-semibold transition-all duration-300 border ${
                        selectedOption === "B"
                          ? "bg-gradient-to-r from-amber-600/20 to-yellow-500/20 border-amber-500/50 text-white shadow-[0_0_30px_rgba(251,191,36,0.15)]"
                          : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10 hover:border-white/20"
                      }`}
                    >
                      {currentQuestion.optionB}
                      {hasVoted && selectedOption === "B" && (
                        <div className="mt-3 text-sm text-amber-300 font-medium">
                          ✓ Your Choice
                        </div>
                      )}
                    </button>
                  </div>

                  {/* Next Button */}
                  {hasVoted && (
                    <button
                      onClick={handleNext}
                      className="mt-6 w-full py-4 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-bold tracking-wider uppercase hover:opacity-90 transition-all duration-300 text-sm"
                    >
                      {isLastQuestion ? "See Your Results ✨" : "Next Question →"}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---- Results Phase ---- */
  if (phase === "results") {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#1E293B]">
        <Confetti active={showConfetti} />
        <div className="max-w-4xl mx-auto px-4 py-10 sm:py-12">
          {/* Results Header */}
          <div className="text-center mb-12">
            <div className="text-7xl mb-4 animate-bounce-in" style={{ animation: "bounceIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)" }}>
              {personality.emoji}
            </div>
            <h2 className="text-4xl font-black text-white mb-2">Your Couple Personality</h2>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm">
              <Trophy className="w-4 h-4 text-[#D4AF37]" />
              <span>
                <CountUp value={totalVotes} /> Questions Answered
              </span>
            </div>
          </div>

          {/* Personality Type - Share Card Style */}
          <div className="relative group mb-8">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-amber-500/20 to-pink-500/20 rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8 text-center">
              <div className="text-5xl mb-4">{personality.emoji}</div>
              <div className="text-3xl font-black text-white mb-3" style={{ color: personality.shareColor }}>{personality.type}</div>
              <div className="w-16 h-1 rounded-full mx-auto mb-4" style={{ backgroundColor: personality.shareColor }} />
              <p className="text-white/60 leading-relaxed max-w-lg mx-auto">{personality.description}</p>
            </div>
          </div>

          {/* Compatibility Score */}
          <div className="relative group mb-8">
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Compatibility Score</h3>
                <span className="text-2xl">{compatibility.emoji}</span>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-5xl font-black text-white" style={{ color: compatibility.color }}>
                  <CountUp value={compScore} />%
                </span>
                <span className="text-white/40 text-sm mb-2">{compatibility.label}</span>
              </div>
            </div>
          </div>

          {/* Personality Traits */}
          <div className="relative group mb-8">
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Your Love Traits</h3>
              <div className="space-y-4">
                {personality.traits.map((trait) => (
                  <div key={trait.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-white/70">{trait.label}</span>
                      <span className="text-white/50 font-bold">
                        <CountUp value={trait.score} />%
                      </span>
                    </div>
                    <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 rounded-full transition-all duration-1000"
                        style={{ width: `${trait.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strengths */}
          <div className="relative group mb-8">
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8">
              <h3 className="text-xl font-bold text-white mb-4">Relationship Strengths</h3>
              <div className="grid grid-cols-2 gap-3">
                {personality.strengths.map((s, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm font-medium"
                  >
                    <span className="mr-1.5" style={{ color: personality.shareColor }}>✦</span> {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Share Card Preview */}
          <div className="relative group mb-8">
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5" style={{ background: `radial-gradient(circle, ${personality.shareColor}, transparent)` }} />
              <h3 className="text-sm font-bold text-white/40 uppercase tracking-wider mb-3">Share Your Result</h3>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-4xl">{personality.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-bold text-lg">{personality.type}</div>
                  <div className="text-white/40 text-sm">
                    <CountUp value={compScore} />% Compatibility
                  </div>
                </div>
                <div className="bg-gradient-to-r from-pink-500 to-amber-500 text-white text-xs font-bold px-3 py-2 rounded-full whitespace-nowrap">
                  LoveVerse
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            {/* Share */}
            <div className="flex gap-3">
              <button
                onClick={copyShareLink}
                className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 text-white/70 font-semibold hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                {copied ? "Copied!" : "Copy Share Link"}
              </button>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I got "${personality.type}" on LoveVerse Would You Rather! 💕 Play now!`)}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <button
                onClick={resetGame}
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-bold hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                Play Again
              </button>
            </div>
          </div>

          {/* Question History Stats */}
          <div className="mt-8 text-center">
            <p className="text-white/30 text-sm">
              You answered <span className="text-white/60 font-bold"><CountUp value={totalVotes} /></span> questions
            </p>
          </div>
        </div>

        <style jsx>{`
          @keyframes bounceIn {
            0% { transform: scale(0); opacity: 0; }
            50% { transform: scale(1.2); }
            70% { transform: scale(0.9); }
            100% { transform: scale(1); opacity: 1; }
          }
        `}</style>
      </div>
    );
  }

  return null;
}