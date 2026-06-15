"use client";

import Link from "next/link";

import {
  Heart,
} from "lucide-react";

export default function ProposalCTA() {
  return (
    <div className="mt-28 text-center px-4 sm:px-0">
      <h2 className="text-[32px] sm:text-[42px] font-black leading-[1.05] tracking-[-0.06em] text-[#24131d]">
        Your Proposal Deserves

        <span className="block bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] bg-clip-text text-transparent">A Beautiful Story</span>
      </h2>

      <p className="mx-auto mt-8 max-w-[760px] text-[16px] sm:text-[18px] leading-[2] text-[#655560]">Create elegant proposal memories, cinematic romantic experiences and premium storytelling pages.</p>

      <Link href="/share-your-story" className="mx-auto mt-12 inline-flex items-center gap-3 rounded-[22px] bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] px-6 py-4 text-base sm:px-9 sm:py-5 text-white font-bold">
        Start Your Love Story

        <Heart size={18} />
      </Link>
    </div>
  );
}