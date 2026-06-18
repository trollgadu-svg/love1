"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProposalCTA() {
  return (
    <section className="mt-40 relative overflow-hidden bg-[#171717]">
      {/* LUXURY GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
      <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
      <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 py-24 sm:py-32 lg:py-40 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
          Create Your Story
        </p>

        <h2 className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
          Ready To Create
          <span className="block italic text-[#B76E79]">Your Perfect Proposal?</span>
        </h2>

        <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
          Explore 200+ luxury proposal experiences, curated for modern couples who believe in extraordinary love stories.
        </p>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/proposal-ideas"
            className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
          >
            Explore Ideas
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}