
"use client";

import {
  Heart,
  Hotel,
  Sparkles,
} from "lucide-react";

import { TravelDestination } from "@/types/travel";

interface Props {
  destination: TravelDestination;
}

export default function DestinationHotels({
  destination,
}: Props) {
  if (!destination.hotels?.length) return null;

  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Glow Effects */}

      <div className="absolute left-0 top-0 w-80 h-80 sm:w-100 sm:h-100 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-275 mx-auto px-4 sm:px-6 lg:px-10">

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
            Romantic Stays
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Stay Ideas For
            <span className="block">Couples & Honeymooners</span>
          </h2>

          <p className="mt-6 text-[#5d6475] text-[clamp(14px,1.9vw,18px)] leading-relaxed max-w-6xl mx-auto">
            Handpicked romantic resorts, luxury retreats, beachfront villas, and unforgettable stays designed for couples seeking extraordinary memories.
          </p>

        </div>

        <p className="mt-6 text-center text-sm leading-7 text-[#5d6475]">These are accommodation ideas to investigate, not verified availability or reviewed stays. Confirm the exact room, inclusions, access and cancellation terms directly with the property.</p>

        {/* Hotels */}

        <div className="mt-12 sm:mt-16 space-y-8">

          {destination.hotels.map((hotel, index) => (

            <div
              key={hotel.name}
              className="bg-white/70 backdrop-blur-xl border border-pink-100 rounded-4xl p-6 lg:p-10 text-center lg:text-left"
            >

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* Left */}

                <div className="flex gap-4 items-start">

                  <div
                    className="
                    w-16
                    h-16
                    rounded-full
                    bg-[#fff1f7]
                    flex
                    items-center
                    justify-center
                      shrink-0
                  "
                  >
                    <Hotel
                      size={28}
                      className="text-[#ff2f7b]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center gap-3 mb-3 justify-center lg:justify-start">
                      <span className="text-[#ff2f7b] text-xs uppercase tracking-[0.15em] font-black">Romantic Stay #{index + 1}</span>
                    </div>

                    <h3 className="text-[#09122C] font-black text-[clamp(20px,3vw,34px)] leading-tight">{hotel.name}</h3>

                    <p className="mt-4 text-[#5d6475] text-[clamp(15px,2vw,18px)] leading-[1.8] max-w-3xl mx-auto lg:mx-0">{hotel.description}</p>

                  </div>

                </div>

                {/* Price */}

                <div className="lg:min-w-64 flex flex-col items-center lg:items-end">

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fff1f7] text-[#ff2f7b] font-black">
                    <Sparkles size={16} />

                    Check current rates with the property
                  </div>

                  <div className="mt-4 flex items-center gap-1 justify-center lg:justify-end">
                    <Heart
                      size={16}
                      fill="#ff2f7b"
                      className="text-[#ff2f7b]"
                    />
                    <Heart
                      size={16}
                      fill="#ff2f7b"
                      className="text-[#ff2f7b]"
                    />
                    <Heart
                      size={16}
                      fill="#ff2f7b"
                      className="text-[#ff2f7b]"
                    />
                    <Heart
                      size={16}
                      fill="#ff2f7b"
                      className="text-[#ff2f7b]"
                    />
                    <Heart
                      size={16}
                      fill="#ff2f7b"
                      className="text-[#ff2f7b]"
                    />
                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Closing Quote */}

        <div className="mt-24 max-w-6xl mx-auto text-center">

          <p
            className="
            text-[#09122C]
            italic
            text-[20px]
            lg:text-[28px]
              leading-normal
            font-medium
          "
          >
            The perfect destination creates memories.
            The perfect hotel turns them into unforgettable moments.
          </p>

        </div>

      </div>

    </section>
  );
}