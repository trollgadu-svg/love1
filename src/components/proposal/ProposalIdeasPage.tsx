"use client";

import {
  proposalIdeas,
} from "@/data/proposalIdeas";

import ProposalHero from "./ProposalHero";

import ProposalGrid from "./ProposalGrid";

import ProposalCategories from "./ProposalCategories";

import ProposalPagination from "./ProposalPagination";

import ProposalCTA from "./ProposalCTA";

export default function ProposalIdeasPage({
  currentPage = 1,
}: {
  currentPage?: number;
}) {

  const itemsPerPage = 12;

  const startIndex =
    (currentPage - 1) * itemsPerPage;

  const paginatedIdeas =
    proposalIdeas.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#faf7f5_0%,#fcfbfa_25%,#f7f6fb_50%,#f9f8f6_75%,#ffffff_100%)] pt-[110px] pb-24 sm:pt-[140px] sm:pb-32">

      {/* BACKGROUND */}
      <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] rounded-full bg-[#d9ccd1]/20 blur-[120px]" />

      <div className="absolute bottom-[-160px] right-[-120px] w-[480px] h-[480px] rounded-full bg-[#d8d6df]/20 blur-[140px]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#d8d1cb_1px,transparent_1px),linear-gradient(to_bottom,#d8d1cb_1px,transparent_1px)] bg-[size:90px_90px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-14">

        {/* HERO */}
        <ProposalHero />

        {/* CATEGORIES */}
        <ProposalCategories />

        {/* GRID */}
        <ProposalGrid
          ideas={paginatedIdeas}
        />

        {/* PAGINATION */}
        <ProposalPagination
          currentPage={currentPage}
        />

        {/* CTA */}
        <ProposalCTA />

      </div>

    </section>
  );
}