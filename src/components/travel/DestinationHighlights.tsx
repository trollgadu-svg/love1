
"use client";

import { Heart } from "lucide-react";
import { TravelDestination } from "@/types/travel";

interface Props {
  destination: TravelDestination;
}

export default function DestinationHighlights({
  destination,
}: Props) {
  if (!destination.highlights?.length) return null;

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">

      {/* Glow Effects */}

      <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-pink-200/20 blur-[180px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-rose-200/20 blur-[180px] rounded-full" />

      <div className="relative max-w-[1500px] mx-auto px-6 lg:px-10">

        {/* Header */}

        <div className="text-center max-w-5xl mx-auto">

          <span
            className="
            text-[#ff2f7b]
            uppercase
            tracking-[0.25em]
            text-xs
            font-black
          "
          >
            Romantic Highlights
          </span>

          <h2
            className="
            mt-6
            text-[#09122C]
            font-black
            leading-tight
            tracking-tight
            text-[clamp(32px,5.5vw,120px)]
          "
          >
            Places You'll Fall
            <span className="block">
              In Love With
            </span>
          </h2>

          <p
            className="
            mt-8
            text-[#5d6475]
            text-lg
            lg:text-xl
            leading-relaxed
          "
          >
            Discover the most unforgettable experiences,
            breathtaking views, romantic hideaways,
            and magical moments waiting for couples.
          </p>

        </div>

        {/* Luxury Highlight Timeline */}

        <div className="mt-28 max-w-6xl mx-auto">

          {destination.highlights.map((item, index) => (

            <div
              key={item.title}
              className="
              grid
              lg:grid-cols-[120px_1fr]
              gap-8
              lg:gap-12
              py-14
              border-b
              border-pink-100
              "
            >

              {/* Number */}

              <div className="flex items-start">

                <div
                  className="
                  w-20
                  h-20
                  rounded-full
                  bg-[#fff1f7]
                  flex
                  items-center
                  justify-center
                  "
                >

                  <span
                    className="
                    text-[#ff2f7b]
                    font-black
                    text-2xl
                  "
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

              </div>

              {/* Content */}

              <div>

                <div className="flex items-center gap-3">

                  <Heart
                    size={18}
                    className="text-[#ff2f7b]"
                  />

                  <span
                    className="
                    text-[#ff2f7b]
                    uppercase
                    tracking-[0.15em]
                    text-xs
                    font-black
                  "
                  >
                    Romantic Highlight
                  </span>

                </div>

                <h3
                  className="
                  mt-5
                  text-[#09122C]
                  font-black
                  leading-tight
                  text-[clamp(22px,3.5vw,46px)]
                "
                >
                  {item.title}
                </h3>

                <p
                  className="
                  mt-6
                  text-[#5d6475]
                  text-[clamp(15px,2.2vw,18px)]
                  lg:text-[clamp(16px,2.2vw,18px)]
                  leading-[1.9]
                  max-w-4xl
                "
                >
                  {item.description}
                </p>

              </div>

            </div>

          ))}

        </div>

        {/* Luxury Closing Quote */}

        <div className="mt-24 max-w-4xl mx-auto text-center">

          <p
            className="
            text-[#09122C]
            italic
            text-[clamp(20px,3.2vw,46px)]
            leading-[1.45]
            font-medium
          "
          >
            Some places are beautiful.
            The most romantic ones become part of your story forever.
          </p>

        </div>

      </div>

    </section>
  );
}