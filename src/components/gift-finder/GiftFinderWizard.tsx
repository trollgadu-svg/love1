'use client';

import { useState, useCallback, useMemo, memo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles, ArrowRight, RefreshCw, Heart, Star,
  Check, Award, Share2, Search, Wallet, Flower2, Trophy
} from 'lucide-react';
import {
  QUESTIONS, GIFT_DATABASE,
  ROMANTIC_PLAN_STEPS, BUDGET_GUIDES, RELATIONSHIP_GUIDES,
  PERSONALITY_GUIDES, LOVE_LANGUAGE_GUIDES, COMPARISON_GIFTS,
  LOVE_STORIES, FAQS, RELATED_GUIDES, HERO_STATS, TRUST_STATS, QUICK_CATEGORIES,
  getRecommendations, getBestMatch, getTopMatches,
  getEditorsChoice, getAlternatives
} from '@/data/gift-finder/giftDatabase';
import type { GiftItem, ScoredGiftItem } from '@/data/gift-finder/giftDatabase';

/* ────────────────────────────────────────────────
   REDUCED MOTION HOOK
──────────────────────────────────────────────── */

function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return prefersReduced;
}

/* ────────────────────────────────────────────────
   LOADING SCREEN — with advancing steps
──────────────────────────────────────────────── */

const LoadingAnimation = memo(function LoadingAnimation() {
  const [step, setStep] = useState(0);
  const prefersReduced = usePrefersReducedMotion();
  const steps = [
    { text: 'Finding your perfect gift...', icon: <Search className="w-5 h-5" /> },
    { text: 'Matching personality', icon: <Heart className="w-5 h-5" /> },
    { text: 'Matching budget', icon: <Wallet className="w-5 h-5" /> },
    { text: 'Finding romantic ideas', icon: <Flower2 className="w-5 h-5" /> },
    { text: 'Building your experience', icon: <Sparkles className="w-5 h-5" /> },
  ];

  useEffect(() => {
    if (prefersReduced) {
      setStep(steps.length - 1);
      return;
    }
    const interval = setInterval(() => {
      setStep((s) => (s < steps.length - 1 ? s + 1 : s));
    }, 500);
    return () => clearInterval(interval);
  }, [prefersReduced, steps.length]);

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative mb-8">
        <div className={`w-20 h-20 rounded-full bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 flex items-center justify-center ${prefersReduced ? '' : 'animate-pulse'}`}>
          <Heart className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -top-2 -right-2">
          <Sparkles className={`w-6 h-6 text-amber-400 ${prefersReduced ? '' : 'animate-spin'}`} />
        </div>
      </div>
      <div className="space-y-3 text-center">
        {steps.map((s, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 transition-all duration-500 ${
              i === step
                ? 'opacity-100 translate-x-0 text-white'
                : i < step
                ? 'opacity-60 text-emerald-300'
                : 'opacity-20 translate-x-4 text-white/40'
            }`}
          >
            {i < step ? (
              <Check className="w-5 h-5 text-emerald-400" />
            ) : i === step ? (
              <div className={`w-5 h-5 border-2 border-rose-400 border-t-transparent rounded-full ${prefersReduced ? '' : 'animate-spin'}`} />
            ) : (
              <div className="w-5 h-5" />
            )}
            <span className={`text-lg ${i === step ? 'font-semibold' : ''}`}>{s.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

/* ────────────────────────────────────────────────
   PROGRESS BAR
──────────────────────────────────────────────── */

const ProgressBar = memo(function ProgressBar({ step, total, stages }: {
  step: number;
  total: number;
  stages: string[];
}) {
  const progress = (step / total) * 100;

  return (
    <div className="mb-8" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Question progress">
      <div className="flex justify-between mb-2">
        {stages.map((stage, i) => (
          <span
            key={stage}
            aria-current={i === step ? 'step' : undefined}
            className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-colors ${
              i <= step ? 'text-rose-300' : 'text-white/30'
            }`}
          >
            {stage}
          </span>
        ))}
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-rose-400 via-pink-400 to-amber-400 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
});

/* ────────────────────────────────────────────────
   QUESTION CARD
──────────────────────────────────────────────── */

const QuestionCard = memo(function QuestionCard({
  question,
  questionNum,
  total,
  onAnswer,
}: {
  question: { id: number; question: string; options: { label: string; value: string; emoji: string; sublabel?: string }[] };
  questionNum: number;
  total: number;
  onAnswer: (value: string) => void;
}) {
  return (
    <div className="motion-safe:animate-fadeIn">
      <p className="text-sm font-semibold text-rose-300 mb-1">
        Question {questionNum} of {total}
      </p>
      <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
        {question.question}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-4 py-5 text-center text-white transition-all hover:bg-white/15 hover:border-rose-400/50 hover:shadow-lg motion-safe:hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <span className="text-3xl" aria-hidden="true">{opt.emoji}</span>
            <span className="font-medium text-sm">{opt.label}</span>
            {opt.sublabel && (
              <span className="text-[10px] text-white/50 uppercase tracking-wider">{opt.sublabel}</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
});

/* ────────────────────────────────────────────────
   BEST MATCH HERO CARD
──────────────────────────────────────────────── */

const BestMatchCard = memo(function BestMatchCard({ gift, reasons }: {
  gift: GiftItem;
  reasons: string[];
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-600 via-pink-600 to-rose-700 border border-rose-400/30 shadow-2xl">
      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2 border border-white/20">
        <Trophy className="w-5 h-5 text-amber-400" aria-hidden="true" />
        <span className="text-white font-bold text-sm">{gift.matchScore}% Perfect Match</span>
      </div>

      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="relative w-full sm:w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0">
            <Image
              src={gift.image}
              alt={gift.name}
              fill
              sizes="(max-width: 640px) 100vw, 192px"
              className="object-cover"
              priority
            />
            {gift.isEditorsChoice && (
              <div className="absolute top-2 left-2 bg-amber-400 text-amber-900 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                <Award className="w-3 h-3" aria-hidden="true" /> Editor's Choice
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs text-rose-200 uppercase tracking-wider">{gift.category}</span>
              <span className="text-rose-300" aria-hidden="true">•</span>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" aria-hidden="true" />
                <span className="text-sm text-amber-200">{gift.rating}</span>
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{gift.name}</h3>
            <p className="text-rose-100/80 mb-4">{gift.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-rose-200 text-[10px] uppercase tracking-wider">Price</p>
                <p className="text-white font-bold">{gift.priceINR}</p>
                <p className="text-rose-200/60 text-xs">{gift.priceUSD}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-rose-200 text-[10px] uppercase tracking-wider">Difficulty</p>
                <p className="text-white font-bold">{gift.difficulty}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-rose-200 text-[10px] uppercase tracking-wider">Romance</p>
                <p className="text-white font-bold">{gift.romanceScore}/10</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3 text-center">
                <p className="text-rose-200 text-[10px] uppercase tracking-wider">Rating</p>
                <div className="flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
                  <p className="text-white font-bold">{gift.rating}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 rounded-xl p-4 mb-4">
              <p className="text-rose-200 text-xs uppercase tracking-wider mb-2">Why This Gift?</p>
              <div className="flex flex-wrap gap-2">
                {reasons.map((r, i) => (
                  <span key={i} className="inline-flex items-center gap-1 text-xs bg-white/10 text-rose-100 px-3 py-1 rounded-full">
                    <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" /> {r}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-emerald-300 text-xs uppercase tracking-wider mb-2">Pros</p>
                <ul className="space-y-1">
                  {gift.pros.map((p, i) => (
                    <li key={i} className="flex items-center gap-1.5 text-sm text-rose-100/70">
                      <Check className="w-3 h-3 text-emerald-400 flex-shrink-0" aria-hidden="true" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-amber-300 text-xs uppercase tracking-wider mb-2">Cons</p>
                <ul className="space-y-1">
                  {gift.cons.map((c, i) => (
                    <li key={i} className="flex items-center gap-1.5 text-sm text-rose-100/70">
                      <span className="w-1 h-1 rounded-full bg-amber-400 flex-shrink-0" aria-hidden="true" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={gift.href}
                className="inline-flex items-center gap-2 bg-white text-rose-700 font-bold px-6 py-3 rounded-xl hover:bg-rose-50 transition-all hover:shadow-lg"
              >
                View Gift Details <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <button
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.share) {
                    navigator.share({ title: gift.name, text: `Check out this gift: ${gift.name}`, url: window.location.href });
                  }
                }}
                className="inline-flex items-center gap-2 bg-white/10 text-white font-semibold px-4 py-3 rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                aria-label={`Share ${gift.name}`}
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

/* ────────────────────────────────────────────────
   TOP MATCHES GRID
──────────────────────────────────────────────── */

const TopMatchesGrid = memo(function TopMatchesGrid({ gifts }: { gifts: GiftItem[] }) {
  if (gifts.length === 0) return null;

  return (
    <div>
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Star className="w-5 h-5 text-amber-400 fill-amber-400" aria-hidden="true" /> Top Matches
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gifts.slice(0, 6).map((gift) => (
          <Link
            key={gift.id}
            href={gift.href}
            className="group rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 overflow-hidden hover:bg-white/15 hover:border-rose-400/30 transition-all motion-safe:hover:-translate-y-1"
          >
            <div className="relative h-40 overflow-hidden">
              <Image
                src={gift.image}
                alt={gift.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover motion-safe:group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute top-2 right-2 bg-rose-600/80 text-white text-xs font-bold px-2 py-1 rounded-full">
                {gift.matchScore}% Match
              </div>
              {gift.isEditorsChoice && (
                <div className="absolute top-2 left-2 bg-amber-400 text-amber-900 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                  <Award className="w-3 h-3" aria-hidden="true" /> Pick
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-rose-300 uppercase tracking-wider">{gift.category}</span>
                <div className="flex items-center gap-0.5">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" aria-hidden="true" />
                  <span className="text-xs text-amber-300">{gift.rating}</span>
                </div>
              </div>
              <h4 className="font-semibold text-white group-hover:text-rose-200 transition-colors">{gift.name}</h4>
              <div className="flex items-center justify-between mt-2">
                <span className="text-rose-200 text-sm">{gift.priceINR}</span>
                <span className="text-rose-300/60 text-xs">{gift.difficulty}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
});

/* ────────────────────────────────────────────────
   RESULTS SECTION
──────────────────────────────────────────────── */

const ResultsSection = memo(function ResultsSection({
  bestMatch,
  recommendations,
  onReset,
}: {
  bestMatch: GiftItem;
  recommendations: ScoredGiftItem[];
  onReset: () => void;
}) {
  const topMatches = useMemo(() => recommendations.slice(0, 10) as GiftItem[], [recommendations]);
  const alternatives = useMemo(() => getAlternatives(bestMatch), [bestMatch]);

  return (
    <div className="space-y-12">
      <BestMatchCard
        gift={bestMatch}
        reasons={recommendations[0]?.reasons || ['Perfect for your recipient', 'Ideal for this occasion', 'Within your budget']}
      />

      {topMatches.length > 0 && <TopMatchesGrid gifts={topMatches} />}

      {alternatives.length > 0 && (
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Alternative Gifts You Might Love</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {alternatives.map((gift) => (
              <Link
                key={gift.id}
                href={gift.href}
                className="group rounded-xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition-all"
              >
                <div className="relative h-24 overflow-hidden">
                  <Image src={gift.image} alt={gift.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover motion-safe:group-hover:scale-105 transition-transform" loading="lazy" />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-white truncate">{gift.name}</p>
                  <p className="text-xs text-rose-200">{gift.priceINR} &bull; {gift.romanceScore}/10</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl border border-white/20 transition-all"
        >
          <RefreshCw className="w-4 h-4" aria-hidden="true" /> Try Again
        </button>
        <button
          onClick={() => {
            if (typeof navigator !== 'undefined' && navigator.share) {
              navigator.share({ title: 'LoveVerse Gift Finder', text: 'Find the perfect romantic gift!', url: window.location.href });
            }
          }}
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl border border-white/20 transition-all"
          aria-label="Share recommendations"
        >
          <Share2 className="w-4 h-4" aria-hidden="true" /> Share
        </button>
      </div>
    </div>
  );
});

/* ────────────────────────────────────────────────
   EMPTY STATE
──────────────────────────────────────────────── */

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Heart className="w-16 h-16 text-rose-400 mb-4" />
      <h3 className="text-2xl font-bold text-white mb-2">No Recommendations Found</h3>
      <p className="text-rose-100/60 max-w-md mb-6">
        We couldn't find a perfect match for your criteria. Try different selections and we'll find something great.
      </p>
      <button
        onClick={onReset}
        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl border border-white/20 transition-all"
      >
        <RefreshCw className="w-4 h-4" aria-hidden="true" /> Start Over
      </button>
    </div>
  );
}

/* ────────────────────────────────────────────────
   MAIN GIFT FINDER WIZARD
──────────────────────────────────────────────── */

export const GiftFinderWizard = memo(function GiftFinderWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showLoading, setShowLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<ScoredGiftItem[]>([]);

  const totalQuestions = QUESTIONS.length;
  const currentQuestion = QUESTIONS[step];
  const stages = ['Recipient', 'Occasion', 'Budget', 'Relationship', 'Personality'];
  const isComplete = showResults;

  // Build natural language summary
  const answerLabels: Record<string, Record<string, string>> = {
    '1': { 'girlfriend': 'Girlfriend', 'boyfriend': 'Boyfriend', 'wife': 'Wife', 'husband': 'Husband', 'fiance': 'Fiancé', 'fiancee': 'Fiancée', 'couple': 'Couple' },
    '2': { 'anniversary': 'Anniversary', 'birthday': 'Birthday', 'proposal': 'Proposal', 'valentine': "Valentine's", 'christmas': 'Christmas', 'wedding': 'Wedding', 'apology': 'Apology', 'just-because': 'Just Because' },
    '3': { '₹500': 'Under ₹500', '₹1000': 'Under ₹1K', '₹3000': 'Under ₹3K', '₹5000': 'Under ₹5K', '₹10000': 'Under ₹10K', 'unlimited': 'Unlimited' },
    '4': { 'dating': 'Dating', '6-months': '6 Months', '1-year': '1 Year', '2-years': '2 Years', '5-years': '5+ Years', 'married': 'Married', 'long-distance': 'Long Distance' },
    '5': { 'romantic': 'Romantic', 'luxury': 'Luxury', 'funny': 'Funny', 'minimalist': 'Minimalist', 'adventure': 'Adventure', 'foodie': 'Foodie', 'traveler': 'Traveler', 'creative': 'Creative', 'book-lover': 'Book Lover', 'music-lover': 'Music Lover' },
  };

  const summaryParts = Object.entries(answers).map(([qId, val]) => {
    const labels = answerLabels[qId];
    return labels?.[val] || val;
  });
  const summaryText = summaryParts.length === 5
    ? summaryParts.join(' • ')
    : '';

  const handleAnswer = useCallback((value: string) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    setAnswers(updated);

    if (step < totalQuestions - 1) {
      setStep((prev) => prev + 1);
    } else {
      setShowLoading(true);
      setTimeout(() => {
        const results = getRecommendations(updated) as ScoredGiftItem[];
        setRecommendations(results);
        setShowLoading(false);
        setShowResults(true);
      }, 2500);
    }
  }, [answers, currentQuestion?.id, step, totalQuestions]);

  const handleReset = useCallback(() => {
    setStep(0);
    setAnswers({});
    setShowLoading(false);
    setShowResults(false);
    setRecommendations([]);
  }, []);

  if (showLoading) {
    return (
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0f0c29] via-[#1a0533] to-[#2d0a45]">
        <div className="max-w-2xl mx-auto">
          <LoadingAnimation />
        </div>
      </section>
    );
  }

  if (isComplete) {
    const bestMatch = getBestMatch(recommendations);
    // Empty state if no real match found
    if (!bestMatch || recommendations.length === 0) {
      return (
        <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0f0c29] via-[#1a0533] to-[#2d0a45]">
          <div className="max-w-2xl mx-auto">
            <EmptyState onReset={handleReset} />
          </div>
        </section>
      );
    }
    return (
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0f0c29] via-[#1a0533] to-[#2d0a45]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-300 mb-3">Your Perfect Match</p>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white">
              We Found Your Perfect Gift
            </h2>
            <p className="mt-4 text-rose-100/60 max-w-2xl mx-auto">
              Based on your answers, here's the ideal romantic gift &mdash; plus more options to explore.
            </p>
            {summaryText && (
              <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/20 px-5 py-3 backdrop-blur-sm">
                <span className="text-xs text-rose-300 uppercase tracking-wider font-semibold">You chose:</span>
                {summaryParts.map((part, i) => (
                  <span key={i} className="inline-flex items-center gap-1">
                    <span className="text-white text-sm font-medium">{part}</span>
                    {i < summaryParts.length - 1 && <span className="text-rose-400/40 text-xs" aria-hidden="true">•</span>}
                  </span>
                ))}
              </div>
            )}
          </div>
          <ResultsSection
            bestMatch={bestMatch}
            recommendations={recommendations}
            onReset={handleReset}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0f0c29] via-[#1a0533] to-[#2d0a45]" aria-label="Gift Finder">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-300 mb-3">LoveVerse Gift Finder</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white">Find the Perfect Romantic Gift</h2>
          <p className="mt-4 text-rose-100/80">
            Answer 5 quick questions and we'll recommend the perfect gift.
          </p>
        </div>

        <ProgressBar step={step} total={totalQuestions} stages={stages} />

        <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-2xl">
          {currentQuestion && (
            <QuestionCard
              question={currentQuestion}
              questionNum={step + 1}
              total={totalQuestions}
              onAnswer={handleAnswer}
            />
          )}
        </div>
      </div>
    </section>
  );
});