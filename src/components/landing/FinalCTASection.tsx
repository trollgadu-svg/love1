"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });

export default function FinalCTASection() {
  return (
    <section className="relative overflow-hidden mt-10 sm:mt-16 lg:mt-24 py-16 sm:py-28 lg:py-36">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#09122C] via-[#0D1630] to-[#09122C]" />

      {/* GLOW */}
      <div className="absolute top-0 left-[-150px] h-[500px] w-[500px] rounded-full bg-[#D16D8A]/10 blur-[160px]" />
      <div className="absolute bottom-0 right-[-150px] h-[500px] w-[500px] rounded-full bg-[#B76E79]/10 blur-[160px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">

        {/* BADGE */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl px-5 py-2.5">
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D16D8A]" />
            <span className="text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase text-white/60">
              Ready To Begin Your Story?
            </span>
          </div>
        </div>

        {/* HEADING */}

        <h2
          className={`${playfair.className} mt-8 sm:mt-10 text-center leading-[0.92] tracking-[-0.04em] text-white text-[clamp(2rem,7vw,4.5rem)]`}
        >
          Ready To Create
          <span className="block bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Your Forever Story?
          </span>
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-6 sm:mt-8 max-w-[1340px] mx-auto text-center text-white/50 text-[15px] sm:text-[18px] leading-[1.9]">
          Create proposal pages, romantic surprises and unforgettable memories for the one you love.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row justify-center items-center gap-4 mx-auto">

          <Link
            href="/contact-us-surprise"
            className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-10 py-4 text-[#09122C] font-semibold text-sm sm:text-base shadow-lg transition-all duration-300 hover:scale-105 min-w-[180px]"
          >
            Create Story
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/proposal-ideas/page/1"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[0.04] backdrop-blur-xl px-10 py-4 text-white/80 font-semibold text-sm sm:text-base transition-all duration-300 hover:bg-white/10 hover:text-white min-w-[180px]"
          >
            Proposal Ideas
            <ArrowRight className="w-4 h-4" />
          </Link>

        </div>

        {/* BOTTOM STATS */}
        <div className="mt-14 sm:mt-16 grid grid-cols-3 gap-8 max-w-[600px] mx-auto text-center">
          <div>
            <p className="text-white font-black text-[28px] sm:text-[38px]">500+</p>
            <p className="mt-1 text-white/40 text-xs sm:text-sm">Ideas</p>
          </div>
          <div>
            <p className="text-white font-black text-[28px] sm:text-[38px]">2000+</p>
            <p className="mt-1 text-white/40 text-xs sm:text-sm">Quotes</p>
          </div>
          <div>
            <p className="text-white font-black text-[28px] sm:text-[38px]">100+</p>
            <p className="mt-1 text-white/40 text-xs sm:text-sm">Experiences</p>
          </div>
        </div>

      </div>

    </section>
  );
}