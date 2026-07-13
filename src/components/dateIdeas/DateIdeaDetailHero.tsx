"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import { DateIdea } from "@/types/dateIdea";

interface Props {
  idea: DateIdea;
}

export default function DateIdeaDetailHero({ idea }: Props) {
  return (
    <section className="relative min-h-[75vh] sm:min-h-[85vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <SmartImage
          src={idea.image}
          alt={`Romantic ${idea.title} — a dreamy celebration for couples`}
          fill
          className="object-cover"
          variant="hero"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(244, 242, 237, 0.12),transparent_40%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-10 sm:pb-16 lg:pb-24 w-full">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-[8px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
            Romantic Date Idea
          </span>
        </span>

        <h1 className="text-white text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-3 md:mb-6">
          {idea.title}
        </h1>

        <p className="text-white/70 text-xs sm:text-base md:text-xl max-w-3xl leading-relaxed mb-3 md:mb-4 font-semibold">
          Discover 50 romantic birthday date ideas for every budget, personality, and relationship stage.
        </p>

        <p className="text-white/50 text-xs sm:text-base md:text-xl max-w-3xl leading-relaxed mb-6 md:mb-10">
          {idea.excerpt}
        </p>

        <div className="flex flex-wrap gap-2 sm:gap-4">
          <span className="rounded-full border border-amber-500/10 bg-amber-500/5 px-3 py-1.5 md:px-4 md:py-2 text-white/80 text-[9px] sm:text-sm md:text-base font-semibold">
            <span className="text-amber-400">❤️</span> {idea.romanceScore}/10
          </span>
          <span className="rounded-full border border-white/5 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 text-white/60 text-[9px] sm:text-sm md:text-base font-semibold">
            {idea.budget}
          </span>
          <span className="rounded-full border border-white/5 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 text-white/60 text-[9px] sm:text-sm md:text-base font-semibold">
            {idea.duration}
          </span>
        </div>
      </div>
    </section>
  );
}