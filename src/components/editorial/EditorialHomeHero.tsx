"use client";

import { SmartImage } from "@/components/ui/SmartImage";

export default function EditorialHomeHero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-[#171717]">
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <SmartImage
          src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781890580/pexels-borishamer-13983807_zqkaqr.jpg"
          alt="LoveVerse"
          className="object-cover"
          priority
          variant="hero"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/60 to-[#171717]/20" />
      </div>

      {/* CONTENT */}
      <div className="relative w-full pb-24 sm:pb-32 lg:pb-40 pt-40 sm:pt-48 lg:pt-56 px-6 sm:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          {/* BRAND */}
          <span className="text-white/40 text-[11px] sm:text-[13px] font-bold tracking-[0.25em] uppercase font-[Poppins]">
            LoveVerse
          </span>

          {/* TITLE */}
          <h1
            className="text-white text-[48px] sm:text-[72px] md:text-[90px] lg:text-[100px] leading-[0.9] tracking-[-0.03em] font-black mt-6 max-w-[1000px]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Stories Of Love,
            <span className="block">
              Soulmates &
            </span>
            <span className="block">
              Forever Memories
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="text-white/60 text-[16px] sm:text-[18px] lg:text-[20px] leading-[1.7] max-w-[500px] mt-6 font-[Poppins] font-light">
            Read the world's most emotional romantic stories and journeys.
          </p>

          {/* SCROLL INDICATOR */}
          <div className="mt-12 sm:mt-16 flex items-center gap-4 text-white/30">
            <span className="w-8 h-px bg-white/20" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase font-[Poppins]">
              Scroll
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}