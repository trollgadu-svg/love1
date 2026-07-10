"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProposalIdea } from "@/data/proposalIdeas";

interface FeaturedProposalProps {
  proposal: ProposalIdea;
}

export default function FeaturedProposal({ proposal }: FeaturedProposalProps) {
  return (
    <section className="mt-20 max-w-[1400px] mx-auto px-4 sm:px-6">
      <Link
        href={`/proposal-ideas/${proposal.slug}`}
        className="group relative block h-[500px] sm:h-[600px] lg:h-[650px] overflow-hidden"
      >
        {/* IMAGE */}
        <div className="absolute inset-0">
          <SmartImage
            src={proposal.image}
            alt={proposal.title}
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            variant="featured"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
        </div>

        {/* CONTENT */}
        <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-16">
          <div className="max-w-[680px]">
            <div className="inline-flex items-center gap-3 border-b border-white/30 pb-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-white/80">
              Featured Proposal Story
            </div>
            <h2 className="font-['Playfair_Display'] mt-6 text-[32px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
              {proposal.title}
            </h2>
            <p className="font-['Poppins'] mt-4 text-[15px] leading-[1.8] text-white/70 max-w-[560px]">
              {proposal.description}
            </p>
            <div className="mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-1 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 group-hover:border-white">
              Read Story
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}