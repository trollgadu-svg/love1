"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

export default function FinalCTASection() {
  return (
<section className="relative overflow-hidden mt-10 sm:mt-16 lg:mt-24 py-14 sm:py-24 lg:py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#09122C] via-[#120A24] to-[#1A0D2E]" />

      {/* GLOW */}
      <div className="absolute top-0 left-[-150px] h-[400px] w-[400px] rounded-full bg-pink-500/20 blur-[140px]" />
      <div className="absolute bottom-0 right-[-150px] h-[400px] w-[400px] rounded-full bg-rose-500/20 blur-[140px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">

        {/* BADGE */}
        <div className="flex justify-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl px-4 sm:px-5 py-2 sm:py-3">

            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400 fill-pink-400" />

            <span className="text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase text-pink-300">
              Ready To Begin Your Story?
            </span>

          </div>

        </div>

        {/* HEADING */}
        <h2
  className="mt-6 sm:mt-8 text-center font-black leading-[0.95] tracking-[-0.04em] text-white text-[20px] sm:text-[34px] lg:text-[50px] xl:text-[72px]"
>
  Ready To Create

  <span className="block text-pink-400">
    Your Forever Story?
  </span>
</h2>

        {/* DESCRIPTION */}
       <p
  className="mt-5 sm:mt-6 max-w-[320px] sm:max-w-[1400px] mx-auto text-center text-white/70 text-[15px] sm:text-[20px] leading-[1.7]"
>
  Create proposal pages, romantic surprises
  and unforgettable memories for the one you love.
</p>

        {/* BUTTONS */}
        <div
  className="mt-8 sm:mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 mx-auto"
>

      <Link
  href="/create-story"
  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 px-7 sm:px-8 py-3 sm:py-3.5 text-white font-black text-xs sm:text-sm uppercase tracking-[0.05em] shadow-[0_12px_35px_rgba(236,72,153,0.3)] transition-all duration-300 hover:scale-[1.03] min-w-[160px] sm:min-w-[180px]"
>
  Create Story
  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
</Link>

<Link
  href="/proposal-ideas/page/1"
  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl px-7 sm:px-8 py-3 sm:py-3.5 text-white font-black text-xs sm:text-sm uppercase tracking-[0.05em] transition-all duration-300 hover:bg-white/10 min-w-[160px] sm:min-w-[180px]"
>
  Proposal Ideas
  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
</Link>

        </div>

        {/* BOTTOM STATS */}
        <div className="mt-10 sm:mt-12 grid grid-cols-3 gap-3 text-center">
  <div>
    <h3 className="text-white font-black text-[24px] sm:text-[34px]">
      500+
    </h3>
    <p className="mt-1 text-white/60 text-[11px] sm:text-sm">
      Ideas
    </p>
  </div>

  <div>
    <h3 className="text-white font-black text-[24px] sm:text-[34px]">
      2000+
    </h3>
    <p className="mt-1 text-white/60 text-[11px] sm:text-sm">
      Quotes
    </p>
  </div>

  <div>
    <h3 className="text-white font-black text-[24px] sm:text-[34px]">
      100+
    </h3>
    <p className="mt-1 text-white/60 text-[11px] sm:text-sm">
      Experiences
    </p>
  </div>
</div>

      </div>

    </section>
  );
}