"use client";

import { Quote } from "lucide-react";

interface Props {
  quote: string;
}

export default function DateIdeaQuote({ quote }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-28 overflow-hidden">
      {/* Dark background with ambient glow */}
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/[0.03] rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-6 lg:px-10">
        <blockquote className="text-center">
          {/* Decorative quote mark */}
          <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full border border-amber-500/10 bg-white/[0.02] mb-6 md:mb-8">
            <Quote className="w-5 h-5 md:w-7 md:h-7 text-amber-400/60" strokeWidth={1.5} />
          </div>

          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-[1.2] tracking-tight text-white/90">
            &ldquo;{quote}&rdquo;
          </p>

          {/* Decorative divider */}
          <div className="mt-8 md:mt-12 flex items-center justify-center gap-3">
            <div className="h-px w-8 md:w-16 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400/40" />
            <div className="h-px w-8 md:w-16 bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
          </div>
        </blockquote>
      </div>
    </section>
  );
}