"use client";

import { TravelDestination } from "@/types/travel";

interface Props {
  destination: TravelDestination;
}

export default function DestinationStoryIntro({
  destination,
}: Props) {
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Luxury Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 sm:w-100 sm:h-100 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-80 h-80 sm:w-100 sm:h-100 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-275 mx-auto px-4 sm:px-6 lg:px-10">

        {/* Small Label */}

        <div className="text-center">

          <span
            className="
            inline-block
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            font-black
            text-xs
          "
          >
            LoveVerse Experience
          </span>

        </div>

        {/* Editorial Heading */}

        <div className="mt-6 sm:mt-8 max-w-7xl mx-auto text-center">

            <h2
              className="
              text-[#09122C]
              font-black
              leading-[1.05]
              tracking-tight
              text-[clamp(28px,4.5vw,48px)]
            "
            >
              Why {destination.title}
              <span className="block ">
                Feels So Romantic
              </span>
            </h2>

        </div>

        {/* Luxury Intro */}

        <div className="mt-12 sm:mt-14 max-w-7xl mx-auto text-center">

          <p
            className="
            text-[hsl(323,99%,51%)]
            text-[clamp(18px,2.5vw,28px)]
            font-semibold
            leading-[1.6]
          "
          >
            Some destinations are beautiful.
            Others become unforgettable.
          </p>

        </div>

        {/* Editorial Story */}

        <div
          className="
          mt-12 sm:mt-14
          max-w-7xl
          mx-auto
          text-center
          space-y-8 sm:space-y-10
        "
        >

          <p
            className="
            text-[#5d6475]
            text-[clamp(16px,2vw,20px)]
            leading-[1.7]
          "
          >
            {destination.title} belongs to the second category.
            This is a place where ordinary moments feel cinematic,
            where sunsets linger a little longer,
            and where couples naturally slow down to enjoy every
            moment together.
          </p>

          <p
            className="
            text-[#5d6475]
            text-[clamp(16px,2vw,20px)]
            leading-[1.7]
          "
          >
            Whether you're planning a honeymoon,
            celebrating an anniversary,
            preparing the perfect proposal,
            or simply escaping everyday life,
            this destination creates the kind of memories
            that stay with you forever.
          </p>

          <p
            className="
            text-[#5d6475]
            text-[clamp(16px,2vw,20px)]
            leading-[1.7]
          "
          >
            Luxury experiences, breathtaking scenery,
            intimate dinners, hidden viewpoints,
            and unforgettable adventures combine to create
            something much more meaningful than a vacation.
          </p>

          <p
            className="
            text-[#5d6475]
            text-[clamp(16px,2vw,20px)]
            leading-[1.7]
          "
          >
            Every corner feels designed for romance,
            every sunset feels like a movie scene,
            and every day becomes a story worth remembering.
          </p>

        </div>

        {/* Luxury Divider */}

        <div className="mt-16 sm:mt-20 flex justify-center">

          <div
            className="
            w-24 sm:w-32
            h-0.5
            bg-linear-to-r
            from-transparent
            via-[#ff2f7b]
            to-transparent
          "
          />

        </div>

      </div>
    </section>
  );
}