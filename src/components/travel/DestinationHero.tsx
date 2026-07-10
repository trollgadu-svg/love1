"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import {
  MapPin,
  Heart,
  CalendarDays,
} from "lucide-react";

import { TravelDestination } from "@/types/travel";

interface Props {
  destination: TravelDestination;
}

export default function DestinationHero({
  destination,
}: Props) {
  return (
    <section className="relative overflow-hidden">

      {/* HERO IMAGE */}

      <div className="relative h-[50vh] sm:h-[65vh] lg:h-[75vh] min-h-105 sm:min-h-135">

        <div className="absolute inset-0">
          <SmartImage
            src={destination.image}
            alt={destination.title}
            className="
              w-full h-full
              object-cover
              scale-[1.02]
            "
            aspectRatio="16/9"
            sizes="100vw"
          />
        </div>

        {/* Luxury Overlay */}

        <div
          className="
          absolute inset-0
          bg-linear-to-b
          from-black/30
          via-black/45
          to-[#fff8fb]
        "
        />

        {/* Glow */}

        <div
          className="
          absolute
          -left-15
          -top-15
          w-80
          h-80
          sm:left-0
          sm:top-0
          sm:w-130
          sm:h-130
          bg-pink-500/10
          blur-[180px]
          rounded-full
        "
        />

        <div
          className="
          absolute
          -right-15
          -bottom-15
          w-80
          h-80
          sm:right-0
          sm:bottom-0
          sm:w-130
          sm:h-130
          bg-rose-500/10
          blur-[180px]
          rounded-full
        "
        />

        {/* CONTENT */}

        <div
          className="
          relative
          h-full
          max-w-300
          mx-auto
          px-4
          sm:px-6
          lg:px-10
          flex
          items-center
          justify-center
          pb-12
          sm:pb-20
        "
        >

          <div className="max-w-3xl text-center">

            {/* Badge */}

            <div
              className="
              inline-flex
              items-center
              gap-3
              px-4
              py-2.5
              rounded-full
              bg-white/10
              backdrop-blur-xl
              border
              border-white/20
              text-white
              text-[11px]
              font-black
              uppercase
              tracking-[0.2em]
              mb-8
            "
            >
              <Heart size={14} />

              LoveVerse Travel Collection

            </div>

            {/* Title */}

            <h1
              className="
              text-white
              font-black
              leading-[1.02]
              tracking-tight
              text-[clamp(34px,6vw,56px)]
            "
            >
              {destination.title}
            </h1>

            {/* Subtitle */}

            <p
              className="
              mt-6
              max-w-2xl
              mx-auto
              text-white/90
              text-[clamp(14px,2vw,18px)]
              leading-relaxed
            "
            >
              {destination.excerpt}
            </p>

            {/* Metadata */}

            <div
              className="
              mt-8
              flex
              flex-wrap
              gap-4
              justify-center
            "
            >

              <div
                className="
                flex items-center gap-2
                px-4 py-3
                rounded-full
                bg-white/10
                backdrop-blur-xl
                border border-white/10
                text-white
                text-sm
              "
              >
                <MapPin size={18} />

                {destination.country}

              </div>

              <div
                className="
                flex items-center gap-2
                px-4 py-3
                rounded-full
                bg-white/10
                backdrop-blur-xl
                border border-white/10
                text-white
                text-sm
              "
              >
                <Heart size={18} />

                Romance Score {destination.romanceScore}/10

              </div>

              <div
                className="
                flex items-center gap-2
                px-4 py-3
                rounded-full
                bg-white/10
                backdrop-blur-xl
                border border-white/10
                text-white
                text-sm
              "
              >
                <CalendarDays size={18} />

                {destination.bestTime}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}