"use client";

import type { ProposalIdea } from "@/data/proposalIdeas";
import ProposalCard from "./ProposalCard";

export default function ProposalGrid({
  ideas,
}: {
  ideas: ProposalIdea[];
}) {
  return (
    <div className="mt-16 grid gap-12 sm:gap-14 grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr_1fr]">
      {ideas.map((item, index) => (
        <ProposalCard key={index} item={item} />
      ))}
    </div>
  );
}