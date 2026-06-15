"use client";

import Image from "next/image";
import { DateIdea } from "@/types/dateIdea";

interface Props {
  idea: DateIdea;
}

export default function DateIdeaDetailHero({ idea }: Props) {
  return (
    <section className="relative min-h-[90vh] flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={idea.image}
          alt={idea.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-12 sm:pb-16 lg:pb-24 w-full">
        <span className="inline-block text-white/70 uppercase tracking-[0.4em] text-xs font-semibold mb-4 sm:mb-6">
          Romantic Date Idea
        </span>

        <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-4 sm:mb-6">
          {idea.title}
        </h1>

        <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-3xl leading-relaxed mb-8 sm:mb-10">
          {idea.excerpt}
        </p>

        <div className="flex flex-wrap gap-3 sm:gap-4">
          <span className="rounded-full bg-white/10 backdrop-blur px-4 py-2 text-white text-sm sm:text-base font-semibold">
            ❤️ {idea.romanceScore}/10
          </span>

          <span className="rounded-full bg-white/10 backdrop-blur px-4 py-2 text-white text-sm sm:text-base font-semibold">
            {idea.budget}
          </span>

          <span className="rounded-full bg-white/10 backdrop-blur px-4 py-2 text-white text-sm sm:text-base font-semibold">
            {idea.duration}
          </span>
        </div>
      </div>
    </section>
  );
}
