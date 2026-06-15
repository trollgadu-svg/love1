
"use client";

import Link from "next/link";
import {
  Heart,
  Plane,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function TravelHero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-[#fff8fb] via-[#fffafc] to-[#fff1f7]" />

      {/* Luxury Glow */}

      <div className="absolute top-[-250px] left-[-200px] w-[800px] h-[800px] bg-pink-200/30 blur-[220px] rounded-full" />

      <div className="absolute right-[-250px] top-[50px] w-[700px] h-[700px] bg-rose-200/30 blur-[220px] rounded-full" />

      <div className="relative max-w-[1600px] mx-auto px-6 lg:px-10">

        <div className="min-h-[60vh] sm:min-h-[75vh] lg:min-h-[85vh] flex items-center">

          <div className="max-w-6xl mx-auto text-center">

            {/* Badge */}

            <div
              className="
              inline-flex
              items-center
              gap-3
              px-5
              py-3
              rounded-full
              bg-white
              border
              border-pink-100
              text-[#ff2f7b]
              text-xs
              font-black
              tracking-[0.22em]
              uppercase
            "
            >
              <Sparkles size={14} />

              LoveVerse Travel Collection

            </div>

            {/* Heading */}

            <h1
              className="
              mt-10
              text-[#09122C]
              font-black
              leading-[1.05]
              tracking-tight
              text-[clamp(34px,6vw,72px)]
              text-center
              max-w-[1200px]
              mx-auto
            "
            >
              <span className="block text-[#ff2f7b]">
                Romantic Destinations
              </span>

              <span className="block">
                For Every Love Story
              </span>

            </h1>

            {/* Description */}

            <p
              className="
              mt-8
              text-[#5d6475]
              text-[14px]
              sm:text-base
              lg:text-xl
              leading-relaxed
              max-w-6xl
              mx-auto
            "
            >
              Discover breathtaking destinations,
              unforgettable honeymoon escapes,
              luxury resorts, romantic experiences,
              and dream journeys curated for couples
              around the world.
            </p>

            {/* Buttons */}

            <div
              className="
              flex
              flex-col
              lg:flex-row
              gap-5
              justify-center
              mt-14
            "
            >

              <Link
                href="/travel/romantic-destinations"
                className="
                h-[72px]
                px-12
                rounded-full
                bg-[#ff2f7b]
                text-white
                font-black
                flex
                items-center
                justify-center
                gap-3
                hover:scale-[1.03]
                transition
              "
              >
                Explore Destinations

                <ArrowRight size={18} />
              </Link>

              <Link
                href="/travel/honeymoon-destinations"
                className="
                h-[72px]
                px-12
                rounded-full
                bg-white
                border
                border-pink-100
                text-[#09122C]
                font-black
                flex
                items-center
                justify-center
                gap-3
                hover:bg-pink-50
                transition
              "
              >
                Honeymoon Guides

                <Heart size={18} />
              </Link>

            </div>

            {/* Stats */}

            <div
              className="
              mt-20
              flex
              flex-wrap
              justify-center
              gap-10
            "
            >

              <div className="text-center">

                <div className="text-[clamp(32px,4vw,48px)] font-black text-[#09122C]">
                  50+
                </div>

                <div className="text-[#6b7280] text-sm sm:text-base">
                  Romantic Destinations
                </div>

              </div>

              <div className="text-center">

                <div className="text-[clamp(32px,4vw,48px)] font-black text-[#09122C]">
                  100+
                </div>

                <div className="text-[#6b7280] text-sm sm:text-base">
                  Travel Guides
                </div>

              </div>

              <div className="text-center">

                <div className="text-[clamp(32px,4vw,48px)] font-black text-[#09122C]">
                  Endless
                </div>

                <div className="text-[#6b7280] text-sm sm:text-base">
                  Romantic Memories
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}