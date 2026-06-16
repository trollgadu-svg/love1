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
  Stars,
  Flame,
  Brain,
  MapPin,
  PartyPopper,
  Laugh,
  Clock,
  Trophy,
  ArrowLeft,
  Check,
  Copy,
  Twitter,
  Facebook,
  Moon,
  Sun,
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
}

/* ---- Personality Analysis ---- */
function analyzePersonality(votes: VoteMap): PersonalityResult {
  const categories = new Map<string, number>();
  let romanticScore = 0;
  let funScore = 0;
  let deepScore = 0;

  Object.keys(votes).forEach((id) => {
    const q = allQuestions.find((q) => q.id === parseInt(id));
    if (!q) return;
    categories.set(q.category, (categories.get(q.category) || 0) + 1);
    if (q.category === "Romantic") romanticScore++;
    if (q.category === "Funny") funScore++;
    if (q.category === "Deep" || q.category === "Spicy") deepScore++;
  });

  const total = Object.keys(votes).length;
  const rPct = total > 0 ? (romanticScore / total) * 100 : 0;
  const fPct = total > 0 ? (funScore / total) * 100 : 0;
  const dPct = total > 0 ? (deepScore / total) * 100 : 0;

  if (rPct >= 50)
    return {
      type: "Hopeless Romantic",
      emoji: "💕",
      description: "You're a dreamer at heart! You value deep emotional connections, grand gestures, and the magic of love.",
      strengths: ["Emotional depth", "Affectionate nature", "Thoughtful gestures", "Romantic creativity"],
      traits: [
        { label: "Romance", score: Math.min(100, Math.round(rPct + 20)) },
        { label: "Adventure", score: Math.max(10, Math.round(100 - rPct)) },
        { label: "Depth", score: Math.round(dPct) },
        { label: "Playfulness", score: Math.round(fPct) },
      ],
    };
  if (fPct >= 50)
    return {
      type: "Fun-Loving Partner",
      emoji: "😂",
      description: "You bring joy and laughter to the relationship. You believe love should be fun, light-hearted, and full of happy moments.",
      strengths: ["Great sense of humor", "Keeps things exciting", "Makes partner laugh", "Positive energy"],
      traits: [
        { label: "Romance", score: Math.round(rPct) },
        { label: "Adventure", score: Math.round(fPct + 10) },
        { label: "Depth", score: Math.round(dPct) },
        { label: "Playfulness", score: Math.min(100, Math.round(fPct + 20)) },
      ],
    };
  if (dPct >= 50)
    return {
      type: "Deep Soul Connector",
      emoji: "🔮",
      description: "You crave meaningful conversations and emotional intimacy. Surface-level love isn't enough — you want to know and be known completely.",
      strengths: ["Emotional intelligence", "Deep conversations", "Authenticity", "Vulnerability"],
      traits: [
        { label: "Romance", score: Math.round(rPct) },
        { label: "Depth", score: Math.min(100, Math.round(dPct + 20)) },
        { label: "Wisdom", score: Math.min(100, Math.round(dPct + 10)) },
        { label: "Passion", score: Math.round(fPct) },
      ],
    };

  return {
    type: "Balanced Lover",
    emoji: "⚖️",
    description: "You have a beautiful balance — romantic when it counts, playful in the moment, and deep when needed. A true all-round partner!",
    strengths: ["Versatility", "Adaptability", "Emotional balance", "Surprising your partner"],
    traits: [
      { label: "Romance", score: Math.round(rPct + 15) },
      { label: "Playfulness", score: Math.round(fPct + 15) },
      { label: "Depth", score: Math.round(dPct + 15) },
      { label: "Passion", score: Math.min(100, Math.round((rPct + dPct) / 2 + 10)) },
    ],
  };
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
  const [questionHistory, setQuestionHistory] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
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
  const voteCountA = Object.values(votes).filter((v) => v === "A").length;
  const voteCountB = Object.values(votes).filter((v) => v === "B").length;
  const pctA = totalVotes > 0 ? Math.round((voteCountA / totalVotes) * 100) : 0;
  const pctB = totalVotes > 0 ? Math.round((voteCountB / totalVotes) * 100) : 0;

  const personality = useMemo(() => analyzePersonality(votes), [votes]);
  const compatibility = getCompatibilityLabel(totalVotes);

  const handleVote = useCallback(
    (option: "A" | "B") => {
      if (!currentQuestion) return;
      setVotes((prev) => ({ ...prev, [currentQuestion.id]: option }));
      setQuestionHistory((prev) => [...prev, currentQuestion.id]);
    },
    [currentQuestion]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setPhase("results");
    }
  }, [currentIndex, totalQuestions]);

  const resetGame = useCallback(() => {
    setPhase("landing");
    setCurrentIndex(0);
    setVotes({});
    setQuestionHistory([]);
    setShowResults(false);
  }, []);

  const handleRandomQuestion = useCallback(() => {
    setTotalQuestions(1);
    setPhase("playing");
    setVotes({});
    setQuestionHistory([]);
    setCurrentIndex(0);
  }, []);

  const shareUrl = useCallback(() => {
    const baseUrl = window.location.href;
    const text = `I just played Would You Rather Couples Edition! My score: ${totalVotes} questions answered. Play now! ❤️`;
    return { url: baseUrl, text };
  }, [totalVotes]);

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
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6 text-white">
            Would You Rather?
            <br />
            <span className="bg-gradient-to-r from-pink-300 via-amber-200 to-[#D4AF37] bg-clip-text text-transparent">
              Couples Edition
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Discover new things about your partner through hundreds of romantic, funny, and thought-provoking questions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => setPhase("playing")}
              className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-bold text-lg shadow-[0_20px_60px_rgba(217,70,239,0.25)] hover:shadow-[0_20px_80px_rgba(217,70,239,0.4)] transition-all duration-500 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Play className="w-5 h-5 fill-white" />
                Start Playing
              </span>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            </button>
            <button
              onClick={handleRandomQuestion}
              className="inline-flex items-center gap-3 px-8 py-5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white/80 font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              <Shuffle className="w-5 h-5" />
              Random Question
            </button>
          </div>

          {/* Preview Card */}
          <div className="max-w-lg mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-amber-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8 text-left">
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
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">{questions.length.toLocaleString()}+</div>
              <div className="text-white/40">Questions</div>
            </div>
            <div className="w-px h-12 bg-white/10 self-center" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-1">7</div>
              <div className="text-white/40">Categories</div>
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
                onClick={() => setPhase("results")}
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
          <div className="w-full max-w-lg mx-auto">
            {currentQuestion && (
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/10 via-amber-500/10 to-pink-500/10 rounded-3xl blur-xl opacity-50" />
                <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8">
                  {/* Category Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/50 uppercase tracking-wider">
                      {currentQuestion.category}
                    </span>
                  </div>

                  {/* Question */}
                  <h2 className="text-2xl sm:text-3xl font-bold text-white text-center my-8 leading-snug">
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
                        <div className="mt-3 h-2 bg-pink-500/30 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all duration-1000"
                            style={{ width: `${pctA}%` }}
                          />
                        </div>
                      )}
                      {hasVoted && selectedOption === "A" && (
                        <div className="mt-2 text-sm text-pink-300 font-medium">
                          {pctA}% chose this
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
                        <div className="mt-3 h-2 bg-amber-500/30 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-1000"
                            style={{ width: `${pctB}%` }}
                          />
                        </div>
                      )}
                      {hasVoted && selectedOption === "B" && (
                        <div className="mt-2 text-sm text-amber-300 font-medium">
                          {pctB}% chose this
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
        <div className="max-w-2xl mx-auto px-4 py-12">
          {/* Results Header */}
          <div className="text-center mb-12">
            <div className="text-6xl mb-4">{personality.emoji}</div>
            <h2 className="text-4xl font-black text-white mb-2">Your Couple Personality</h2>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm">
              <Trophy className="w-4 h-4 text-[#D4AF37]" />
              <span>{totalVotes} Questions Answered</span>
            </div>
          </div>

          {/* Personality Type */}
          <div className="relative group mb-8">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-500/20 via-amber-500/20 to-pink-500/20 rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl border border-white/[0.08] rounded-3xl p-8 text-center">
              <div className="text-3xl font-black text-white mb-2">{personality.type}</div>
              <p className="text-white/60 leading-relaxed">{personality.description}</p>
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
                  {Math.min(100, totalVotes * 3 + 40)}%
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
                      <span className="text-white/50 font-bold">{trait.score}%</span>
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
                    ✨ {s}
                  </div>
                ))}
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
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`I got "${personality.type}" on Would You Rather Couples Edition! 💕 Play now!`)}&url=${encodeURIComponent(window.location.href)}`}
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
              You answered <span className="text-white/60 font-bold">{totalVotes}</span> questions
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}