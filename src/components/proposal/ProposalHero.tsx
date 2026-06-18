"use client";

import { Sparkles, Users } from "lucide-react";

export default function ProposalHero() {
  return (
    <div className="text-center max-w-[1200px] mx-auto px-4 sm:px-6">
      {/* TRUST BADGE */}
      <div className="inline-flex items-center gap-2 border-b border-[#B76E79]/20 pb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]">
        <Users size={14} />
        <span>12,000+ couples inspired</span>
      </div>

      {/* TITLE */}
      <h1 className="font-['Playfair_Display'] mt-10 text-[44px] sm:text-[64px] lg:text-[88px] font-bold leading-[0.92] tracking-[-0.03em] text-[#171717]">
        Proposal
        <span className="block italic text-[#B76E79]">Ideas</span>
      </h1>

      {/* SUBTITLE */}
      <p className="font-['Poppins'] mt-6 text-[17px] sm:text-[19px] leading-[1.8] text-[#4a4a4a] max-w-[640px] mx-auto">
        Luxury proposal inspiration for modern couples. Beach, rooftop, travel, and intimate home experiences thoughtfully curated.
      </p>

      {/* STATS */}
      <div className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-4 text-[13px] font-medium uppercase tracking-[0.2em] text-[#B76E79]/70">
        <span>Beach</span>
        <span className="w-px h-4 bg-[#B76E79]/20" />
        <span>Rooftop</span>
        <span className="w-px h-4 bg-[#B76E79]/20" />
        <span>Luxury Travel</span>
        <span className="w-px h-4 bg-[#B76E79]/20" />
        <span>Home</span>
        <span className="w-px h-4 bg-[#B76E79]/20" />
        <span>Adventure</span>
      </div>
    </div>
  );
}