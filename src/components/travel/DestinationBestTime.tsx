"use client";

import { CalendarDays } from "lucide-react";
import { TravelDestination } from "@/types/travel";

interface Props {
  destination: TravelDestination;
}

export default function DestinationBestTime({
  destination,
}: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 overflow-hidden">

      {/* Luxury Glow */}

      <div className="absolute top-0 left-0 w-80 h-80 sm:w-100 sm:h-100 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center">

          <span
            className="
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            text-xs
            font-black
          "
          >
            Best Time To Visit
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">When To Visit
            <span className="block">{destination.title}</span>
          </h2>

        </div>

        {/* Main Card */}

        <div className="mt-12 sm:mt-14 flex justify-center">
          <div className="w-full max-w-3xl bg-transparent backdrop-blur-xl ring-1 ring-pink-50/30 shadow-lg rounded-4xl p-6 sm:p-8 lg:p-12">

          <div className="flex justify-center">

            <div className="w-20 h-20 rounded-full bg-linear-to-br from-[#fff4f9] to-[#fff1f7] flex items-center justify-center shadow-sm">
              <CalendarDays
                size={36}
                className="text-[#ff2f7b]"
              />
            </div>

          </div>

          <div className="text-center mt-8">

            <h3 className="text-[#ff2f7b] font-black text-[clamp(28px,6vw,44px)] tracking-tight">{destination.bestTime}</h3>

            <p className="mt-6 text-[#5d6475] text-[clamp(15px,1.9vw,18px)] leading-relaxed max-w-2xl mx-auto">These months typically offer the most pleasant weather, breathtaking scenery, fewer travel disruptions, and the perfect atmosphere for couples, honeymooners, anniversary celebrations and romantic escapes.</p>

          </div>

          </div>
        </div>

        {/* Bottom Quote */}

        <div className="mt-16 text-center max-w-6xl mx-auto">

          <p className="text-[#09122C] italic text-[clamp(18px,2.2vw,28px)] leading-relaxed font-medium">The right season can transform a beautiful destination into an unforgettable love story.</p>

        </div>

      </div>

    </section>
  );
}