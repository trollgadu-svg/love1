"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Home,
  Building2,
  Sparkles,
  Crown,
  Waves,
  UtensilsCrossed,
} from "lucide-react";

const proposals = [
  {
    title: "Garden Proposal",
    href: "/proposal-ideas/garden-proposal-setup",
    icon: Sparkles,
  },
  {
    title: "Candlelight Dinner",
    href: "/proposal-ideas/candlelight-dinner-proposal",
    icon: UtensilsCrossed,
  },
  {
    title: "Luxury Hotel",
    href: "/proposal-ideas/luxury-hotel-room-proposal",
    icon: Crown,
  },
  {
    title: "Private Yacht",
    href: "/proposal-ideas/yacht-proposal",
    icon: Waves,
  },
];

export default function ProposalIdeasHomeSection() {
  return (
    <section className="py-14 sm:py-28 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center max-w-7xl mx-auto mb-10 sm:mb-20">

          <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em]">
            <Heart className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            Proposal Ideas
          </span>

          <h2 className="mt-4 sm:mt-8 text-[32px] sm:text-[38px] lg:text-[54px] xl:text-[62px] font-serif leading-tight bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Extraordinary Ways
            <br />
            To Ask Forever
          </h2>

          <p className="mt-3 sm:mt-8 text-[12px] sm:text-lg text-slate-600 leading-relaxed px-2 sm:px-0">
            Discover romantic proposal ideas, luxury experiences and
            unforgettable settings designed to create the perfect
            beginning to your forever.
          </p>

        </div>

        {/* Featured Layout */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8">

          {/* Main Featured */}
          <Link
            href="/proposal-ideas/beach-sunset-proposal"
            className="lg:col-span-2 relative overflow-hidden rounded-[20px] sm:rounded-[40px] min-h-[280px] sm:min-h-[550px] lg:min-h-[650px] group"
          >
            <div className="absolute inset-0">
              <SmartImage
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780858392/quino-al-mBQIfKlvowM-unsplash_d7gfr9.jpg"
                alt="Beach Sunset Proposal - Dreamy romantic proposal ideas on LoveVerse"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition duration-1000"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-12 text-white">

              <span className="inline-block uppercase tracking-[0.35em] text-[9px] sm:text-xs">
                Featured Collection
              </span>

              <h3 className="mt-2 sm:mt-5 text-[20px] sm:text-[40px] lg:text-[52px] font-serif">
                Beach Sunset Proposal
              </h3>

              <p className="mt-2 sm:mt-5 max-w-xl text-white/90 text-[11px] sm:text-base lg:text-lg line-clamp-2 sm:line-clamp-none">
                Golden skies, ocean waves and unforgettable romance.
                Create a magical proposal surrounded by breathtaking
                coastal beauty.
              </p>

              <div className="mt-3 sm:mt-8 flex items-center gap-2 text-[11px] sm:text-base">
                Explore Proposal
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>

            </div>
          </Link>

          {/* Side Cards */}
          <div className="flex flex-col gap-4 sm:gap-8">

            <Link
              href="/proposal-ideas/rooftop-candlelight-proposal"
              className="group bg-[#faf8f7] rounded-[20px] sm:rounded-[36px] p-4 sm:p-10 hover:-translate-y-1 transition"
            >
              <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center mb-3 sm:mb-6">
                <Building2 className="w-4 h-4 sm:w-6 sm:h-6 text-[#D16D8A]" />
              </div>

              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Luxury Proposal
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Rooftop Candlelight
              </h3>

              <p className="mt-2 sm:mt-5 text-[11px] sm:text-base text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-none">
                Luxury city skyline romance illuminated by candlelight
                and unforgettable views.
              </p>

              <div className="mt-3 sm:mt-6 flex items-center gap-2 text-[#09122C] text-[11px] sm:text-base">
                Explore
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </Link>

            <Link
              href="/proposal-ideas/home-decoration-proposal"
              className="group bg-[#faf8f7] rounded-[20px] sm:rounded-[36px] p-4 sm:p-10 hover:-translate-y-1 transition"
            >
              <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center mb-3 sm:mb-6">
                <Home className="w-4 h-4 sm:w-6 sm:h-6 text-[#D16D8A]" />
              </div>

              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Personal & Intimate
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Home Decoration
              </h3>

              <p className="mt-2 sm:mt-5 text-[11px] sm:text-base text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-none">
                Transform familiar spaces into unforgettable memories
                filled with warmth and emotion.
              </p>

              <div className="mt-3 sm:mt-6 flex items-center gap-2 text-[#09122C] text-[11px] sm:text-base">
                Explore
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </Link>

          </div>

        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-4 sm:mt-8">

          {proposals.map((proposal) => {
            const Icon = proposal.icon;

            return (
              <Link
                key={proposal.title}
                href={proposal.href}
                className="group bg-[#faf8f7] rounded-[20px] sm:rounded-[32px] p-4 sm:p-8 hover:-translate-y-1 transition shadow-[0_10px_40px_rgba(15,23,42,0.04)]"
              >
                <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center">
                  <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-[#D16D8A]" />
                </div>

                <h3 className="mt-3 sm:mt-6 text-base sm:text-2xl font-serif text-[#09122C] leading-snug">
                  {proposal.title}
                </h3>

                <p className="mt-2 sm:mt-4 text-[10px] sm:text-sm text-slate-600 line-clamp-2 sm:line-clamp-none">
                  Romantic inspiration and planning ideas for an
                  unforgettable proposal experience.
                </p>

                <div className="mt-3 sm:mt-6 flex items-center gap-2 text-[10px] sm:text-sm font-medium text-[#09122C]">
                  Explore
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </Link>
            );
          })}

        </div>

        {/* CTA */}
        <div className="text-center mt-10 sm:mt-20">

          <Link
            href="/proposal-ideas"
            className="inline-flex items-center gap-3 px-5 sm:px-8 h-10 sm:h-14 rounded-full bg-[#09122C] text-white text-[12px] sm:text-base font-medium hover:scale-105 transition"
          >
            Explore All Proposal Ideas
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>

        </div>

      </div>
    </section>
  );
}