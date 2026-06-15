"use client";

import { Sparkles } from "lucide-react";

export default function ProposalHero() {
  return (
    <div className="text-center">
      {/* BADGE */}
      <div className="inline-flex items-center gap-2 rounded-full border border-[#eadfe4] bg-white/80 px-5 py-2.5 text-sm font-bold text-[#8c2548] shadow-sm">
        <Sparkles size={16} />

        Luxury Romantic Proposal Ideas
      </div>

      {/* TITLE */}
      <h1 className="mx-auto mt-8 max-w-[1200px] text-[32px] sm:text-[52px] lg:text-[76px] font-black leading-[0.92] tracking-[-0.08em] text-[#24131d]">
        Romantic Proposal Ideas

        <span className="block bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] bg-clip-text text-transparent">
          For Every Love Story
        </span>
      </h1>

      {/* DESCRIPTION */}
      <p className="mx-auto mt-8 max-w-[1000px] text-[15px] sm:text-[18px] leading-[2] text-[#655560]">
        Explore luxury proposal inspiration,
        romantic surprise setups, rooftop
        moments and unforgettable cinematic
        experiences designed beautifully for
        modern love stories.
      </p>
    </div>
  );
}