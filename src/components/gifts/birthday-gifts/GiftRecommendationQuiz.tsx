'use client';
import { useState, useCallback, memo } from 'react';
import { QUIZ_QUESTIONS, getQuizResult } from '@/data/birthday-gifts/data';
import Link from 'next/link';
import { ArrowRight, Sparkles, RefreshCw } from 'lucide-react';

type Answers = Record<number, string>;

const progressStages = ['Recipient', 'Budget', 'Love Language', 'Relationship', 'Personality'];

export const GiftRecommendationQuiz = memo(function GiftRecommendationQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showResult, setShowResult] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const currentQuestion = QUIZ_QUESTIONS[step];
  const totalQuestions = QUIZ_QUESTIONS.length;

  const handleAnswer = useCallback((value: string) => {
    const updated = { ...answers, [currentQuestion.id]: value };
    setAnswers(updated);
    if (step < totalQuestions - 1) {
      setStep(prev => prev + 1);
    } else {
      setShowResult(true);
    }
  }, [answers, currentQuestion?.id, step, totalQuestions]);

  const result = showResult ? getQuizResult(answers) : null;

  const resetQuiz = useCallback(() => {
    setStep(0);
    setAnswers({});
    setShowResult(false);
    setIsVisible(true);
  }, []);

  if (!isVisible) return null;

  const progressPercent = showResult ? 100 : ((step) / totalQuestions) * 100;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#1C1B20] via-[#3E0E54] to-[#C32F75]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-rose-300 mb-3">LoveVerse Gift Finder</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white">Birthday Gift Recommendation</h2>
          <p className="mt-4 text-rose-100/80">Answer 5 quick questions and we'll find the perfect birthday gift.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {progressStages.map((stage, i) => (
              <span
                key={stage}
                className={`text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-colors ${
                  i <= step || (showResult && i === totalQuestions - 1)
                    ? 'text-rose-300'
                    : 'text-white/30'
                }`}
              >
                {stage}
              </span>
            ))}
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-400 to-amber-400 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Quiz Card */}
        <div className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-2xl">
          {!showResult && currentQuestion && (
            <div className="animate-fadeIn">
              <p className="text-sm font-semibold text-rose-300 mb-1">
                Question {step + 1} of {totalQuestions}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                {currentQuestion.question}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(opt.value)}
                    className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-5 py-4 text-left text-white transition-all hover:bg-white/15 hover:border-rose-400/50 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-rose-400"
                  >
                    <span className="text-2xl flex-shrink-0">{opt.emoji}</span>
                    <span className="font-medium">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {showResult && result && (
            <div className="text-center animate-fadeIn">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 border border-amber-400/30 px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span className="text-sm font-semibold text-amber-200">LoveVerse Recommendation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">{result.title}</h3>
              <p className="text-rose-100/80 mb-2">{result.description}</p>
              <div className="inline-block rounded-full bg-gradient-to-r from-rose-500/20 to-amber-500/20 border border-rose-400/30 px-4 py-2 mb-6">
                <span className="text-sm font-bold text-amber-200">{result.loveverseScore}</span>
              </div>
              <p className="text-rose-100/70 text-sm mb-8 max-w-lg mx-auto">{result.recommendation}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href={result.href}
                  className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-rose-700 shadow-lg hover:bg-rose-50 transition-all hover:shadow-xl"
                >
                  See Gift Options <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <button
                  onClick={resetQuiz}
                  className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  <RefreshCw className="mr-2 h-4 w-4" /> Retake Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
});