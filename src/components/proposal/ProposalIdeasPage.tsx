"use client";

import { proposalIdeas } from "@/data/proposalIdeas";

import ProposalHero from "./ProposalHero";
import FeaturedProposal from "./FeaturedProposal";
import ProposalCategories from "./ProposalCategories";
import ProposalGrid from "./ProposalGrid";
import ProposalCollections from "./ProposalCollections";
import ProposalPagination from "./ProposalPagination";
import ProposalCTA from "./ProposalCTA";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProposalIdeasPage({
  currentPage = 1,
}: {
  currentPage?: number;
}) {
  const itemsPerPage = 12;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedIdeas = proposalIdeas.slice(startIndex, startIndex + itemsPerPage);
  const featuredProposal = proposalIdeas[0];
  const trendingIdeas = proposalIdeas.slice(1, 4);

  return (
    <section className="bg-[#FFFDF9] pb-32 pt-[140px]">
      {/* HERO */}
      <ProposalHero />

      {/* FEATURED PROPOSAL - Magazine editorial style */}
      <FeaturedProposal proposal={featuredProposal} />

      {/* CATEGORIES - Minimal border-b style */}
      <ProposalCategories />

      {/* EDITORIAL GRID */}
      <div className="mt-24 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Latest Stories
            </p>
            <h2 className="font-['Playfair_Display'] mt-4 text-[32px] sm:text-[42px] font-bold leading-[0.95] tracking-[-0.03em] text-[#171717]">
              Editorial
              <span className="block italic text-[#B76E79]">Selection</span>
            </h2>
          </div>
          <p className="max-w-[360px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            Curated proposal stories with a magazine feel — image-first, minimal text, maximum impact.
          </p>
        </div>
      </div>

      <ProposalGrid ideas={paginatedIdeas} />

      {/* PROPOSAL COLLECTIONS */}
      <ProposalCollections ideas={trendingIdeas} />

      {/* TRENDING PROPOSALS */}
      <section className="mt-40 max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Trending Now
            </p>
            <h2 className="font-['Playfair_Display'] mt-4 text-[32px] sm:text-[42px] lg:text-[52px] font-bold leading-[0.95] tracking-[-0.03em] text-[#171717]">
              Most
              <span className="block italic text-[#B76E79]">Loved Ideas</span>
            </h2>
          </div>
          <p className="max-w-[400px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
            The proposals that resonate most with our community — discover what makes them special.
          </p>
        </div>

        <div className="mt-12 grid gap-1 sm:grid-cols-3">
          {trendingIdeas.map((idea, index) => (
            <Link
              key={idea.slug}
              href={`/proposal-ideas/${idea.slug}`}
              className="group block relative aspect-[3/4] overflow-hidden bg-[#F6EEE7]"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                style={{ backgroundImage: `url(${idea.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/90 via-[#171717]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]">
                  0{index + 1}
                </span>
                <h3 className="font-['Playfair_Display'] mt-3 text-[22px] font-bold text-white">
                  {idea.title}
                </h3>
                <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60 transition-colors duration-300 group-hover:text-white">
                  View Story
                  <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PAGINATION */}
      <div className="mt-28">
        <ProposalPagination currentPage={currentPage} />
      </div>

      {/* CTA - Full width dark luxury */}
      <ProposalCTA />
    </section>
  );
}