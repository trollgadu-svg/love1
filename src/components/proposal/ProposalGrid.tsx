"use client";

import type { ProposalIdea } from "@/data/proposalIdeas";
import ProposalCard from "./ProposalCard";

export default function ProposalGrid({
  ideas,
}: {
  ideas: ProposalIdea[];
}) {
  return (
    <div className="mt-24 grid gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {ideas.map((item, index) => (
        <ProposalCard
          key={index}
          item={item}
        />
      ))}
    </div>
  );
}