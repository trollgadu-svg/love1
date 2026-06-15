
"use client";

import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react";

export default function DestinationCTA() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">

      {/* Luxury Background */}

      <div className="absolute inset-0 bg-gradient-to-b from-[#fff8fb] via-[#fff1f7] to-[#ffe7f2]" />

      <div className="absolute left-0 top-0 w-[700px] h-[700px] bg-pink-300/20 blur-[220px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[700px] h-[700px] bg-rose-300/20 blur-[220px] rounded-full" />

      <div className="relative max-w-[1600px] mx-auto px-6 lg:px-10">

        <div
          className="
          relative
          overflow-hidden
          rounded-[60px]
          bg-[#09122C]
          px-8
          py-20
          sm:px-16
          lg:px-24
          lg:py-28
        "
        >

          {/* Decorative Glow */}

          <div className="absolute left-[-150px] top-[-150px] w-[400px] h-[400px] bg-pink-500/20 blur-[180px] rounded-full" />

          <div className="absolute right-[-150px] bottom-[-150px] w-[400px] h-[400px] bg-rose-500/20 blur-[180px] rounded-full" />

          <div className="relative max-w-5xl mx-auto text-center">

            <div
              className="
              inline-flex
              items-center
              gap-3
              px-5
              py-3
              rounded-full
              bg-white/10
              border
              border-white/10
              text-white
              text-xs
              font-black
              tracking-[0.2em]
              uppercase
            "
            >
              <Sparkles size={14} />

              LoveVerse Experiences

            </div>

            <h2
              className="
              mt-10
              text-white
              font-black
              leading-tight
              tracking-tight
              text-[clamp(32px,6.5vw,120px)]
            "
            >
              Turn Your Love Story
              <span className="block text-[#ff7db3]">
                Into A Memory Forever
              </span>
            </h2>

            <p
              className="
              mt-10
              max-w-3xl
              mx-auto
              text-white/75
              text-xl
              lg:text-2xl
              leading-relaxed
            "
            >
              Explore romantic destinations,
              discover unforgettable proposal ideas,
              celebrate anniversaries,
              and create extraordinary moments
              together with LoveVerse.
            </p>

            {/* CTA Buttons */}

            <div
              className="
              mt-14
              flex
              flex-col
              lg:flex-row
              gap-5
              justify-center
            "
            >

              <Link
                href="/travel"
                className="
                h-[72px]
                px-12
                rounded-full
                bg-white
                text-[#09122C]
                font-black
                flex
                items-center
                justify-center
                gap-3
                hover:scale-[1.03]
                transition
              "
              >
                Explore Travel Guides

                <ArrowRight size={18} />
              </Link>

              <Link
                href="/proposal-ideas"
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
                Proposal Ideas

                <Heart size={18} />
              </Link>

            </div>

            {/* Trust Row */}

            <div
              className="
              mt-14
              flex
              flex-wrap
              justify-center
              gap-8
              text-white/60
              text-sm
              font-medium
            "
            >

              <span>
                Romantic Destinations
              </span>

              <span>
                Proposal Planning
              </span>

              <span>
                Anniversary Ideas
              </span>

              <span>
                Love Stories
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}