"use client";

import Link from "next/link";
import { proposalIdeas } from "@/data/proposalIdeas";
import ProposalCard from "@/components/proposal/ProposalCard";
import { ArrowLeft, Sparkle } from "lucide-react";

const filtered = proposalIdeas.filter(
  (p) =>
    p.category.toLowerCase().includes("surprise") ||
    p.category.toLowerCase().includes("memory") ||
    p.category.toLowerCase().includes("creative") ||
    p.category.toLowerCase().includes("viral") ||
    p.category.toLowerCase().includes("cinema") ||
    p.category.toLowerCase().includes("cafe") ||
    p.category.toLowerCase().includes("modern") ||
    p.category.toLowerCase().includes("night")
);

export default function SurpriseProposalsPage() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#faf7f5_0%,#fcfbfa_30%,#f7f6fb_60%,#ffffff_100%)] pt-[140px] pb-32 min-h-screen">
      <div className="absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-[#ead8df]/30 blur-[140px]" />
      <div className="absolute bottom-[-120px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[#ddd8e7]/30 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-14">
        <Link
          href="/proposal-ideas"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9b5c72] hover:text-[#8c2548] transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to all proposal ideas
        </Link>

        <div className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#ff2f7b]/20 bg-white/80 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#ff2f7b] backdrop-blur-sm mb-6">
            <Sparkle size={14} />
            Surprise Proposals
          </div>
          <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-black tracking-[-0.06em] text-[#09122C] leading-[1.05]">
            Surprise Proposal Ideas
          </h1>
          <p className="mt-5 max-w-[680px] text-[17px] leading-[1.9] text-[#655560]">
            From creative setups to unexpected moments, explore unique ways to pop the question with a memorable surprise.
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item, index) => (
              <ProposalCard key={index} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-[#655560]">No surprise proposal ideas found.</p>
          </div>
        )}
      </div>
    </section>
  );
}