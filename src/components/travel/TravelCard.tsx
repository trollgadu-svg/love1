
"use client";

import Image from "next/image";
import Link from "next/link";
import { TravelDestination } from "@/types/travel";
import {
  ArrowRight,
  Heart,
  MapPin,
} from "lucide-react";

interface Props {
  destination: TravelDestination;
}

export default function TravelCard({
  destination,
}: Props) {
  return (
    <Link
     href={
  destination.category === "romantic-destination"
    ? `/travel/romantic-destinations/${destination.slug}`

    : destination.category === "proposal-destination"
    ? `/travel/proposal-destinations/${destination.slug}`

    : `/travel/honeymoon-destinations/${destination.slug}`
}
      className="group block"
    >
      <article
        className="
        overflow-hidden
        rounded-[40px]
        bg-white
        border
        border-pink-100
        hover:border-pink-200
        transition-all
        duration-700
        hover:-translate-y-2
        hover:shadow-2xl
      "
      >

        {/* IMAGE */}

        <div className="relative overflow-hidden">

          <div className="relative w-full h-48 sm:h-52 md:h-72 lg:h-80 overflow-hidden">
            <Image
              src={destination.image}
              alt={`Romantic travel in ${destination.title}, ${destination.country}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="
                w-full
                h-full
                object-cover
                transition
                duration-1000
                group-hover:scale-110
              "
            />
          </div>

          {/* Overlay */}

          <div
            className="
            absolute inset-0
            bg-linear-to-t
            from-black/50
            via-black/10
            to-transparent
          "
          />

          {/* Country */}

          <div className="absolute top-6 left-6">

            <div
              className="
              px-5
              py-3
              rounded-full
              bg-white/90
              backdrop-blur-xl
              text-xs
              font-black
              uppercase
              tracking-[0.15em]
            "
            >
              {destination.country}
            </div>

          </div>

          {/* Romance Score */}

          <div className="absolute bottom-6 right-6">

            <div
              className="
              flex
              items-center
              gap-2
              px-4
              py-2
              rounded-full
              bg-black/30
              backdrop-blur-xl
              text-white
              font-black
              text-sm
            "
            >
              <Heart
                size={14}
                fill="white"
              />

              {destination.romanceScore}/10

            </div>

          </div>

        </div>

        {/* CONTENT */}

        <div className="p-6 sm:p-8">

          <h3
            className="
            text-[#09122C]
            text-xl
            sm:text-2xl
            md:text-[30px]
            font-black
            leading-[1.15]
          "
          >
            {destination.title}
          </h3>

          <p
            className="
            mt-4
            text-[#5d6475]
            leading-[1.8]
            text-base
          "
          >
            {destination.excerpt}
          </p>

          {/* Meta */}

          <div
            className="
            mt-8
            flex
            items-center
            gap-3
            text-[#ff2f7b]
            font-bold
          "
          >

            <MapPin size={18} />

            {destination.bestTime}

          </div>

          {/* CTA */}

          <div
            className="
            mt-10
            flex
            items-center
            justify-between
          "
          >

            <span
              className="
              text-[#09122C]
              font-black
              text-base
            "
            >
              Explore Destination
            </span>

            <div
              className="
              w-12
              h-12
              rounded-full
              bg-[#fff1f7]
              flex
              items-center
              justify-center
              group-hover:bg-[#ff2f7b]
              transition
            "
            >
              <ArrowRight
                size={18}
                className="
                text-[#ff2f7b]
                group-hover:text-white
                group-hover:translate-x-1
                transition
              "
              />
            </div>

          </div>

        </div>

      </article>
    </Link>
  );
}