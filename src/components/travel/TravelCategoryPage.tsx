
"use client";

import TravelCard from "./TravelCard";
import TravelPlanningChooser from "./TravelPlanningChooser";
import { TravelDestination } from "@/types/travel";
import {
  Heart,
  Plane,
  Sparkles,
} from "lucide-react";

interface Props {
  title: string;
  description: string;
  destinations: TravelDestination[];
}

export default function TravelCategoryPage({
  title,
  description,
  destinations,
}: Props) {
  return (
    <main className="bg-[#fff8fb] min-h-screen overflow-hidden">

      {/* HERO */}

      <section className="relative py-12 sm:py-16 lg:py-20">

        {/* Glow */}

        <div className="absolute left-0 top-0 w-[600px] h-[600px] bg-pink-200/20 blur-[200px] rounded-full" />

        <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-rose-200/20 blur-[200px] rounded-full" />

        <div className="relative max-w-[1500px] mx-auto px-6 lg:px-10">

          <div className="max-w-6xl mx-auto text-center">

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
              font-black
              text-xs
              tracking-[0.2em]
              uppercase
            "
            >
              <Sparkles size={14} />

              LoveVerse Travel Collection

            </div>

            <h1
              className="
              mt-8
              text-[#09122C]
              font-black
              leading-[1.05]
              tracking-tight
              text-[clamp(32px,4.5vw,54px)]
              text-center
            "
            >
              {title}
            </h1>

            <p
              className="
              mt-8
              max-w-6xl
              mx-auto
              text-[#5d6475]
              text-base
              sm:text-lg
              leading-relaxed
            "
            >
              {description}
            </p>

            {/* Stats */}

            <div
              className="
              mt-10
              flex
              flex-col
              sm:flex-row
              flex-wrap
              justify-center
              gap-3
            "
            >

              <div
                className="
                px-5
                py-3
                rounded-full
                bg-white
                border
                border-pink-100
                flex
                items-center
                gap-3
                justify-center
              "
              >
                <Heart
                  size={18}
                  className="text-[#ff2f7b]"
                />

                <span className="font-black text-[#09122C]">
                  Romantic Escapes
                </span>
              </div>

              <div
                className="
                px-5
                py-3
                rounded-full
                bg-white
                border
                border-pink-100
                flex
                items-center
                gap-3
                justify-center
              "
              >
                <Plane
                  size={18}
                  className="text-[#ff2f7b]"
                />

                <span className="font-black text-[#09122C]">
                  Luxury Experiences
                </span>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* DESTINATIONS */}

      <section className="pb-24">

        <div className="max-w-[1100px] mx-auto px-4 lg:px-10">

          <div className="mb-12 text-center">

            <span
              className="
              text-[#ff2f7b]
              uppercase
              tracking-[0.2em]
              text-xs
              font-black
            "
            >
              Curated Collection
            </span>

            <h2
              className="
              mt-4
              text-[#09122C]
              font-semibold
              text-[clamp(28px,4vw,42px)]
              leading-[1.05]
              tracking-tight
            "
            >
              Explore Destinations
            </h2>

          </div>

          <div
            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-3
            gap-6
          "
          >
            {destinations.map((item) => (
              <TravelCard
                key={item.slug}
                destination={item}
              />
            ))}
          </div>

        </div>

      </section>

      <TravelPlanningChooser intent={destinations[0]?.category === "honeymoon-destination" ? "honeymoon" : destinations[0]?.category === "proposal-destination" ? "proposal" : "romantic"} />
    </main>
  );
}