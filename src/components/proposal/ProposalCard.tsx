"use client";

import Image from "next/image";
import Link from "next/link";

import type { ProposalIdea } from "@/data/proposalIdeas";

import {
  ArrowRight,
  Star,
} from "lucide-react";

interface ProposalCardProps {
  item: ProposalIdea;
}

export default function ProposalCard({
  item,
}: ProposalCardProps) {
  return (
    <Link href={`/proposal-ideas/${item.slug}`} className="group relative overflow-hidden rounded-[34px] border border-white/60 bg-white/75 shadow-[0_10px_40px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2">
      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <div className="relative h-[260px] sm:h-[320px] overflow-hidden">
          <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

        {/* CATEGORY */}
        <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#8c2548]">
          {item.category}
        </div>
      </div>

      {/* CONTENT */}
        <div className="p-6 sm:p-7">
        <div className="flex items-center gap-2">
          <Star
            size={15}
            className="fill-[#8c2548] text-[#8c2548]"
          />

          <span className="text-sm font-semibold text-[#8c2548]">
            Premium Proposal Idea
          </span>
        </div>

        <h3 className="mt-4 text-[28px] sm:text-[32px] md:text-[36px] font-black leading-[1.05] tracking-[-0.05em] text-[#24131d]">
          {item.title}
        </h3>

        <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.9] text-[#655560]">
          {item.description}
        </p>

        {/* CTA */}
        <div className="mt-8 inline-flex items-center gap-3 text-[15px] font-bold text-[#8c2548]">
          Explore Proposal Idea

          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}