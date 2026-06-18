"use client";

import { DateHighlight } from "@/types/dateIdea";

interface Props {
  highlights: DateHighlight[];
}

export default function DateIdeaHighlights({ highlights }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute left-0 top-0 w-80 h-80 bg-amber-500/[0.03] rounded-full blur-[150px]" />
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-rose-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
              Key Moments
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
            <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
              Signature Highlights
            </span>
          </h2>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((highlight) => (
            <div
              key={highlight.title}
              className="group rounded-2xl md:rounded-3xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 transition-all duration-500 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
            >
              {/* Ambient glow */}
              <div className="absolute inset-0 bg-amber-500/[0.02] rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <h3 className="text-white/80 font-black text-lg sm:text-xl mb-3 group-hover:text-amber-400 transition-colors">
                {highlight.title}
              </h3>
              <p className="text-white/40 text-sm sm:text-base leading-relaxed group-hover:text-white/60 transition-colors">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}