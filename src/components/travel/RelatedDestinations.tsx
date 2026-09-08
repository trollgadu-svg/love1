
"use client";

import TravelCard from "./TravelCard";
import { ArrowRight } from "lucide-react";

interface Props {
  destinations: any[];
}

export default function RelatedDestinations({
  destinations,
}: Props) {
  if (!destinations?.length) return null;

  return (
    <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">

      {/* Luxury Glow */}

      <div className="absolute -left-16 top-0 w-52 h-52 sm:w-72 sm:h-72 bg-pink-200/20 blur-[120px] rounded-full" />

      <div className="absolute -right-16 bottom-0 w-52 h-52 sm:w-72 sm:h-72 bg-rose-200/20 blur-[120px] rounded-full" />

      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center max-w-6xl mx-auto">

          <span className="text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            Continue Exploring
          </span>

          <h2 className="mt-6 text-[#09122C] font-black leading-[1.02] tracking-tight text-[clamp(36px,6vw,80px)]">
            Discover More
            <span className="block">Romantic Destinations</span>
          </h2>

          <p className="mt-8 text-[#5d6475] text-[clamp(15px,2vw,18px)] leading-relaxed max-w-6xl mx-auto px-2 sm:px-0">
            Every love story deserves a different backdrop. Explore more breathtaking destinations, unforgettable honeymoon escapes, and dream journeys for couples.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {destinations.map((item) => (
            <TravelCard
              key={item.slug}
              destination={item}
            />
          ))}
        </div>

        {/* Bottom Link */}

        <div className="mt-16 flex justify-center">

          <a
            href="/travel"
            className="inline-flex items-center gap-3 text-[#ff2f7b] font-black text-base sm:text-lg hover:gap-4 transition-all"
          >
            Explore All Travel Guides
            <ArrowRight size={20} />
          </a>

        </div>

      </div>

    </section>
  );
}