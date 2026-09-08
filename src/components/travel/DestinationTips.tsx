
"use client";

import { TravelDestination } from "@/types/travel";
import {
  Compass,
  Sparkles,
} from "lucide-react";

interface Props {
  destination: TravelDestination;
}

export default function DestinationTips({
  destination,
}: Props) {
  if (!destination.tips?.length) return null;

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">

      {/* Luxury Glow */}

      <div className="absolute left-0 top-0 w-72 h-72 sm:w-96 sm:h-96 bg-pink-200/20 blur-[140px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-72 h-72 sm:w-96 sm:h-96 bg-rose-200/20 blur-[140px] rounded-full" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center max-w-6xl mx-auto">

          <span
            className="
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            text-xs
            font-black
          "
          >
            LoveVerse Travel Tips
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Insider Advice For
            <span className="block">A Perfect Romantic Escape</span>
          </h2>

          <p className="mt-6 text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-relaxed max-w-6xl mx-auto">
            Make the most of your journey with practical tips, romantic recommendations, and travel insights curated for couples.
          </p>

        </div>

        {/* Tips Timeline */}

        <div className="mt-20 space-y-4">

          {destination.tips.map((tip, index) => (

            <div
              key={index}
              className="flex flex-col gap-6 sm:gap-8 bg-[#fff4f9]/50 ring-1 ring-pink-50/50 shadow-sm rounded-4xl p-6 sm:p-8"
            >

              {/* Number */}

              <div className="w-16 h-16 rounded-full bg-[#fff4f9] flex items-center justify-center shrink-0 shadow-sm">

                <span
                  className="
                  text-[#ff2f7b]
                  font-black
                  text-xl
                "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>

              {/* Content */}

              <div className="flex-1">

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mb-4">
                  <Compass size={18} className="text-[#ff2f7b]" />
                  <span className="text-[#ff2f7b] uppercase tracking-[0.18em] text-xs font-black">Travel Tip</span>
                </div>

                <p className="text-[#09122C] text-[clamp(15px,2vw,18px)] leading-[1.8] font-medium text-center sm:text-left">
                  {tip}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* Closing Quote */}

        <div className="mt-16 max-w-6xl mx-auto text-center">

          <div className="flex justify-center mb-5">
            <Sparkles size={28} className="text-[#ff2f7b]" />
          </div>

          <p className="text-[#09122C] italic text-[clamp(18px,2.2vw,32px)] leading-relaxed font-medium">
            The best trips aren't measured by the places you visit, but by the moments you share together.
          </p>

        </div>

      </div>

    </section>
  );
}