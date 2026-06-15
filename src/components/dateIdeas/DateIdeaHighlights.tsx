"use client";

import { DateHighlight } from "@/types/dateIdea";

interface Props {
  highlights: DateHighlight[];
}

export default function DateIdeaHighlights({ highlights }: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-pink-50/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            Key Moments
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Signature Highlights
          </h2>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((highlight) => (
            <div
              key={highlight.title}
              className="group bg-white/70 backdrop-blur-md rounded-2xl border border-white/40 p-6 sm:p-8 hover:border-pink-200 hover:bg-white/90 transition-all duration-300"
            >
              <h3 className="text-[#09122C] font-black text-lg sm:text-xl mb-3 group-hover:text-pink-500 transition-colors">
                {highlight.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
