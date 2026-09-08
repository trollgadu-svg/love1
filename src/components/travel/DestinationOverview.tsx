"use client";

import { TravelDestination } from "@/types/travel";
import {
  Heart,
  CalendarDays,
  Wallet,
} from "lucide-react";

interface Props {
  destination: TravelDestination;
}

export default function DestinationOverview({
  destination,
}: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Luxury Glow */}

      <div className="absolute left-0 top-0 w-80 h-80 sm:w-100 sm:h-100 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-275 mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center">

          <span
            className="
            inline-block
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            text-xs
            font-black
          "
          >
            Destination Overview
          </span>

          <h2
            className="
            mt-4
            text-[#09122C]
            font-black
            leading-[1.05]
            tracking-tight
            text-[clamp(28px,4.5vw,48px)]
          "
          >
            Why Couples Love
            <span className="block">
              {destination.title}
            </span>
          </h2>

        </div>

        {/* Luxury Stats */}

        <div
          className="
          mt-12
          grid
          grid-cols-1
          sm:grid-cols-3
          gap-4
          sm:gap-5
        "
        >

          {/* Romance */}

          <div
            className="
            bg-white/70
            backdrop-blur-xl
            border
            border-pink-100
            rounded-3xl
            p-6
            text-center
          "
          >
            <div className="flex justify-center">
              <Heart
                className="text-[#ff2f7b]"
                size={24}
              />
            </div>

            <div className="mt-4 text-[11px] uppercase tracking-[0.15em] font-black text-[#ff2f7b]">
              Romance Score
            </div>

            <div className="mt-3 text-[clamp(26px,4vw,44px)] font-black text-[#09122C]">
              {destination.romanceScore}
              <span className="text-[clamp(14px,2vw,22px)]">/10</span>
            </div>

          </div>

          {/* Best Time */}

          <div
            className="
            bg-white/70
            backdrop-blur-xl
            border
            border-pink-100
            rounded-3xl
            p-6
            text-center
          "
          >
            <div className="flex justify-center">
              <CalendarDays
                className="text-[#ff2f7b]"
                size={24}
              />
            </div>

            <div className="mt-4 text-[11px] uppercase tracking-[0.15em] font-black text-[#ff2f7b]">
              Best Time To Visit
            </div>

            <div className="mt-3 text-[clamp(18px,3vw,28px)] font-black text-[#09122C] leading-tight">
              {destination.bestTime}
            </div>

          </div>

          {/* Budget */}

          <div
            className="
            bg-white/70
            backdrop-blur-xl
            border
            border-pink-100
            rounded-3xl
            p-6
            text-center
          "
          >
            <div className="flex justify-center">
              <Wallet
                className="text-[#ff2f7b]"
                size={24}
              />
            </div>

            <div className="mt-4 text-[11px] uppercase tracking-[0.15em] font-black text-[#ff2f7b]">
              Travel Budget
            </div>

            <div className="mt-3 text-[clamp(18px,3vw,28px)] font-black text-[#09122C]">
              {destination.budget}
            </div>

          </div>

        </div>

        {/* Editorial Intro */}

        <div
          className="
          mt-16
          max-w-6xl
          mx-auto
          text-center
        "
        >

          <p
            className="
            text-[#09122C]
            text-[clamp(16px,2.2vw,28px)]
            font-semibold
            leading-relaxed
          "
          >
            {destination.excerpt}
          </p>

          <p
            className="
            mt-8
            text-[#5d6475]
            text-base
            sm:text-lg
            leading-[1.8]
          "
          >
            Discover breathtaking scenery,
            unforgettable experiences,
            world-class luxury stays,
            romantic dining,
            and extraordinary moments
            designed for couples seeking memories
            that last a lifetime.
          </p>

        </div>

      </div>
    </section>
  );
}