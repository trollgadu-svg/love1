"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import { Clock3 } from "lucide-react";

import type { LoveStory } from "@/types/loveStories";

interface EditorialHeroProps {
  story: LoveStory;
}

export default function EditorialHero({ story }: EditorialHeroProps) {
  return (
    <section className="relative bg-[#FFFDF9] min-h-[60vh] sm:min-h-[70vh] flex items-center overflow-hidden">
      {/* LARGE BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <SmartImage
          src={story.image}
          alt={story.title}
          className="object-cover"
          priority
          variant="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/40 to-[#171717]/10" />
      </div>

      {/* CONTENT */}
      <div className="relative w-full py-12 sm:py-16 lg:py-20 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          {/* CATEGORY + READING TIME */}
          <div className="flex items-center gap-6 mb-6">
            <span className="text-white/80 text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
              {story.category}
            </span>
            <span className="w-px h-5 bg-white/20" />
            <div className="flex items-center gap-2 text-white/60">
              <Clock3 className="w-4 h-4" />
              <span className="text-[11px] sm:text-[13px] font-bold tracking-[0.12em] uppercase font-[Poppins]">
                {story.readingTime}
              </span>
            </div>
          </div>

          {/* TITLE */}
          <h1
            className="text-white text-[40px] sm:text-[64px] md:text-[80px] lg:text-[88px] leading-[0.95] tracking-[-0.03em] font-black max-w-[1000px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {story.title}
          </h1>

          {/* DESCRIPTION */}
          <p
            className="text-white/70 text-[18px] sm:text-[20px] lg:text-[22px] leading-[1.7] max-w-[650px] mt-8 font-[Poppins] font-light"
          >
            {story.excerpt}
          </p>

          {/* SCROLL INDICATOR */}
          <div className="mt-12 sm:mt-16 flex items-center gap-4 text-white/40">
            <span className="w-8 h-px bg-white/30" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase font-[Poppins]">
              Scroll
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}