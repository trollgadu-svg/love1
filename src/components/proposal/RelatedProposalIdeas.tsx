"use client";

import type { ProposalIdea } from "@/data/proposalIdeas";
import ProposalCard from "./ProposalCard";

export default function RelatedProposalIdeas({
  ideas,
}: {
  ideas: ProposalIdea[];
}) {
  return (
    <div className="mt-28">
      <h2
        className="text-[32px] sm:text-[40px] font-black tracking-[-0.05em] text-[#24131d]"
      >
        Related Proposal Ideas
      </h2>

      <div
        className="mt-10 grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
      >
        {ideas.slice(0, 3).map((item, index) => (
          <ProposalCard
            key={index}
            item={item}
          />
        ))}
      </div>
    </div>
  );
}
