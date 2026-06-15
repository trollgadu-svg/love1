
"use client";

import { Heart } from "lucide-react";

export default function DestinationQuote() {
  return (
    <section className="relative py-40 lg:py-52 overflow-hidden">

      {/* Luxury Glow */}

      <div className="absolute left-0 top-0 w-[700px] h-[700px] bg-pink-200/20 blur-[220px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[700px] h-[700px] bg-rose-200/20 blur-[220px] rounded-full" />

      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-10">

        <div className="text-center max-w-7xl mx-auto">

          {/* Quote Symbol */}

          <div
            className="
            text-[#ff2f7b]
            text-[clamp(72px,12vw,180px)]
            leading-none
            font-serif
            opacity-20
          "
          >
            "
          </div>

          {/* Quote */}

          <h2
            className="
            -mt-8
            text-[#09122C]
            font-black
            leading-tight
            tracking-tight
            text-[clamp(15px,3.5vw,70px)]
          "
          >
            The most beautiful journeys
            are the ones shared
            with someone you love.
          </h2>

          {/* Divider */}

          <div className="mt-16 flex justify-center">

            <div
              className="
              w-32
              h-[2px]
              bg-gradient-to-r
              from-transparent
              via-[#ff2f7b]
              to-transparent
            "
            />

          </div>

          {/* Signature */}

          <div className="mt-12">

            <div className="flex justify-center mb-5">

              <Heart
                fill="#ff2f7b"
                className="text-[#ff2f7b]"
                size={22}
              />

            </div>

            <p
              className="
              text-[#ff2f7b]
              uppercase
              tracking-[0.25em]
              text-xs
              font-black
            "
            >
              LoveVerse Travel Collection
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}