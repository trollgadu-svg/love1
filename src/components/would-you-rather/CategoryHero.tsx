"use client";

import { Sparkles, Heart, ArrowRight } from "lucide-react";

interface CategoryHeroProps {
  emoji: string;
  title: string;
  subtitle: string;
  questionCount: number;
  features: string[];
  gradient?: string;
}

export default function CategoryHero({
  emoji,
  title,
  subtitle,
  questionCount,
  features,
  gradient = "from-pink-500 via-rose-400 to-amber-400",
}: CategoryHeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A] via-[#111827] to-[#1E293B]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(217,70,239,0.15), transparent), radial-gradient(ellipse 60% 50% at 80% 40%, rgba(251,191,36,0.1), transparent), radial-gradient(ellipse 60% 50% at 20% 60%, rgba(168,85,247,0.1), transparent)",
        }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 animate-float"
            style={{
              width: `${40 + Math.random() * 80}px`,
              height: `${40 + Math.random() * 80}px`,
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${8 + i * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-20 text-center">
        {/* Emoji */}
        <div className="text-5xl sm:text-6xl mb-6">{emoji}</div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05] mb-4 text-white">
          {title}
        </h1>

        {/* Gold underline accent */}
        <div className="w-24 h-1 bg-gradient-to-r rounded-full mx-auto mb-6" style={{ background: `linear-gradient(to right, #D4AF37, #FBBF24, #D4AF37)` }} />

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-8 leading-relaxed">
          {subtitle}
        </p>

        {/* Stats */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm font-medium mb-10 backdrop-blur-xl">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span>{questionCount.toLocaleString()} Questions</span>
          <span className="text-white/20">•</span>
          <Heart className="w-4 h-4 text-pink-400" />
          <span>Couples Edition</span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-12">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm"
            >
              <ArrowRight className="w-3 h-3 text-[#D4AF37]" />
              {feature}
            </div>
          ))}
        </div>

        {/* Table of Contents */}
        <div className="max-w-2xl mx-auto bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 sm:p-6 backdrop-blur-xl">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-white/50 text-sm font-semibold uppercase tracking-wider">On This Page</span>
          </div>
          <div className="grid gap-2 text-sm text-center sm:text-left">
            <a href="#questions" className="flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors rounded-xl bg-white/[0.02] px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              All {title.split(" ").slice(0, 2).join(" ")} Questions
            </a>
            <a href="#benefits" className="flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors rounded-xl bg-white/[0.02] px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
              Why These Questions Matter
            </a>
            <a href="#tips" className="flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors rounded-xl bg-white/[0.02] px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Tips for Best Experience
            </a>
            <a href="#related" className="flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors rounded-xl bg-white/[0.02] px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              More Love Games
            </a>
            <a href="#faq" className="flex items-center justify-center sm:justify-start gap-2 text-white/70 hover:text-white transition-colors rounded-xl bg-white/[0.02] px-3 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Frequently Asked Questions
            </a>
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
        .animate-float { animation: float 10s ease-in-out infinite; }
      `}</style>
    </section>
  );
}