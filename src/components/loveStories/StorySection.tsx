"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import StoryCard from "./StoryCard";

interface Props {
  title?: string;
  description?: string;
  stories: any[];
  href?: string;
}

export default function StorySection({
  title,
  description,
  stories,
  href,
}: Props) {

  return (
    <section className="relative py-12 sm:py-16 overflow-hidden bg-[#fff8fb]">

      {/* BACKGROUND GLOW */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-65 h-65 sm:top-0 sm:left-0 sm:translate-x-0 sm:w-125 sm:h-125 bg-pink-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="absolute -bottom-20 right-1/2 translate-x-1/2 w-65 h-65 sm:bottom-0 sm:right-0 sm:translate-x-0 sm:w-125 sm:h-125 bg-rose-100/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-425 mx-auto px-4 sm:px-6 lg:px-10">

        {/* OPTIONAL HEADER */}
        {(title || description || href) && (
          <div className="flex flex-col gap-8 mb-12 lg:flex-row lg:items-end lg:justify-between lg:mb-14">

            {/* LEFT CONTENT */}
            <div className="max-w-3xl">

              {title && (
                <h2
                  className="
                    text-[#09122C]
                    text-[28px]
                    sm:text-[40px]
                    lg:text-[64px]
                    leading-none
                    tracking-[-2px]
                    mb-5
                  "
                  style={{
                    fontFamily: "'Playfair Display', serif",
                  }}
                >
                  {title}
                </h2>
              )}

              {description && (
                <p
                  className="
                    text-[#5f6675]
                    text-[18px]
                    sm:text-[22px]
                    leading-[1.9]
                  "
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {description}
                </p>
              )}

            </div>

            {/* BUTTON */}
            {href && (
              <div className="flex justify-start lg:justify-end">

                <Link
                  href={href}
                  className="
                    group
                    inline-flex
                    w-full
                    max-w-full
                    justify-center
                    items-center
                    gap-3
                    px-6
                    sm:px-8
                    pr-10
                    h-14
                    sm:h-16
                    rounded-full
                    bg-linear-to-r
                    from-pink-500
                    to-rose-500
                    text-white
                    text-sm
                    font-bold
                    tracking-[0.14em]
                    uppercase
                    shadow-[0_20px_70px_rgba(255,105,180,0.18)]
                    hover:scale-[1.03]
                    transition-all
                    duration-500
                  "
                >

                  Explore Stories

                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                    strokeWidth={2.5}
                  />

                </Link>

              </div>
            )}

          </div>
        )}

        {/* STORIES CONTAINER */}
        <div
          className="
            relative
            overflow-hidden
            rounded-[40px]
            border
            border-white/60
            bg-white/60
            backdrop-blur-2xl
            shadow-[0_30px_100px_rgba(255,105,180,0.08)]
            p-6
            sm:p-8
            lg:p-10
          "
        >

          {/* INNER GLOW */}
          <div className="absolute top-0 right-0 w-65 h-65 sm:w-100 sm:h-100 bg-pink-200/20 blur-[120px] rounded-full" />

          {/* STORIES GRID */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">

            {stories.slice(0, 3).map((story) => (
              <StoryCard
                key={story.slug}
                story={story}
              />
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}