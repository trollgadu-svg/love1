"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { ProposalIdea } from "@/data/proposalIdeas";

interface ProposalCardProps {
  item: ProposalIdea;
}

export default function ProposalCard({ item }: ProposalCardProps) {
  return (
    <Link
      href={`/proposal-ideas/${item.slug}`}
      className="group block"
    >
      {/* IMAGE */}
      <div className="aspect-[4/5] overflow-hidden bg-[#F6EEE7]">
        <SmartImage
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
          width={800}
          height={1000}
        />
      </div>

      {/* CONTENT */}
      <div className="mt-5 space-y-2">
        <h3 className="font-['Playfair_Display'] text-[22px] sm:text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
          {item.title}
        </h3>
        <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.15em] text-[#B76E79]/60">
          <Clock size={12} />
          <span>7 min read</span>
        </div>
        <div className="inline-flex items-center gap-2 pt-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-[#171717]/40 transition-colors duration-300 group-hover:text-[#B76E79]">
          Read Story
          <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}