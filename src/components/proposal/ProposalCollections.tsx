"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProposalIdea } from "@/data/proposalIdeas";

interface ProposalCollectionsProps {
  ideas: ProposalIdea[];
}

export default function ProposalCollections({ ideas }: ProposalCollectionsProps) {
  const collections = [
    {
      title: "Luxury Beach",
      description: "Private shores, sunset views, and oceanfront romance",
      image: ideas[0]?.image ?? "",
      slug: ideas[0]?.slug ?? "",
    },
    {
      title: "Rooftop Romance",
      description: "Skyline proposals with city lights and starlit skies",
      image: ideas[1]?.image ?? "",
      slug: ideas[1]?.slug ?? "",
    },
    {
      title: "Intimate Home",
      description: "Personal, meaningful moments in the comfort of home",
      image: ideas[2]?.image ?? "",
      slug: ideas[2]?.slug ?? "",
    },
  ];

  return (
    <section className="mt-40 max-w-[1400px] mx-auto px-4 sm:px-6">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
            Curated Collections
          </p>
          <h2 className="font-['Playfair_Display'] mt-4 text-[32px] sm:text-[42px] lg:text-[52px] font-bold leading-[0.95] tracking-[-0.03em] text-[#171717]">
            Proposal
            <span className="block italic text-[#B76E79]">Collections</span>
          </h2>
        </div>
        <p className="max-w-[400px] text-[14px] leading-[1.8] text-[#4a4a4a]/70">
          Carefully grouped by mood, setting, and experience level for effortless discovery.
        </p>
      </div>

      {/* COLLECTIONS GRID */}
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {collections.map((collection, index) => (
          <Link
            key={collection.title}
            href={`/proposal-ideas/${collection.slug}`}
            className="group relative block h-[420px] overflow-hidden bg-[#F6EEE7]"
          >
            <SmartImage
              src={collection.image}
              alt={collection.title}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              variant="featured"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.3em] text-white/50">
                0{index + 1}
              </span>
              <h3 className="font-['Playfair_Display'] mt-3 text-[26px] font-bold text-white">
                {collection.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-white/60">
                {collection.description}
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 group-hover:text-white">
                Explore Collection
                <ArrowRight size={12} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}