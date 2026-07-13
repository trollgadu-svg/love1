"use client";

import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react";

export default function FeaturedStory({
  story,
}: {
  story: any;
}) {

  return (
    <section className="relative px-4 sm:px-6 lg:px-10 py-24 bg-[#fff8fb] overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-pink-200/30 blur-[120px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-200/30 blur-[120px] rounded-full" />

      <div className="relative max-w-[1700px] mx-auto">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">

          <div>

            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-[11px] font-black tracking-[0.18em] uppercase shadow-sm mb-8">

              <Sparkles className="w-4 h-4" />

              Featured Love Story

            </div>

            <h2 className="
text-[34px]
sm:text-[52px]
md:text-[72px]
lg:text-[90px]
leading-[0.95]
tracking-[-2px]
sm:tracking-[-4px]
font-black
text-[#09122C]
">

              Stories That
              <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">

                Feel Cinematic

              </span>

            </h2>

          </div>

<p
  className="
  max-w-xl
  text-[#5b6270]
  text-[15px]
  sm:text-[18px]
  lg:text-[22px]
  leading-[1.8]
  font-medium
"
>
            Emotional journeys, soulmate moments and unforgettable love stories beautifully crafted for modern romance readers.

          </p>

        </div>

        {/* FEATURE CARD */}
        <div className="group relative overflow-hidden rounded-[28px]
sm:rounded-[40px]
lg:rounded-[52px] bg-[#09122C] shadow-[0_40px_120px_rgba(255,105,180,0.18)]">

          <div className="grid lg:grid-cols-2 items-stretch">

            {/* LEFT IMAGE */}
            <div className="relative min-h-[280px]
sm:min-h-[420px]
lg:min-h-[900px] overflow-hidden">

              <SmartImage
                src={story.image}
                alt={story.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/70 to-transparent" />

            </div>

            {/* RIGHT CONTENT */}
            <div className="relative flex items-center">

              <div className="p-6
sm:p-10
lg:p-20">

                {/* CATEGORY */}
                <div className="
inline-flex
items-center
gap-2
px-4
sm:px-5
py-2
rounded-full
bg-gradient-to-r
from-pink-500
to-rose-500
text-white
text-[10px]
sm:text-[11px]
font-black
tracking-[0.15em]
uppercase
shadow-lg
mb-6
sm:mb-10
">

                  <Heart className="w-4 h-4 fill-white" />

                  {story.category}

                </div>

                {/* TITLE */}
                <h3 className="
text-white
text-[28px]
sm:text-[42px]
md:text-[56px]
lg:text-[72px]
leading-[1]
tracking-[-2px]
sm:tracking-[-4px]
font-black
mb-5
sm:mb-8
">

                  {story.title}

                </h3>

                {/* EXCERPT */}
                <p className="
text-white/70
text-[15px]
sm:text-[18px]
lg:text-[24px]
leading-[1.8]
font-medium
mb-8
sm:mb-12
">

                  {story.excerpt}

                </p>

                {/* META */}
                <div className="
flex
flex-wrap
items-center
gap-3
sm:gap-6
text-white/60
text-[11px]
sm:text-sm
uppercase
tracking-[0.12em]
font-bold
mb-8
sm:mb-12
">
                  <span>{story.readingTime}</span>

                  <span>{story.views} Views</span>

                </div>

                {/* BUTTON */}
                <Link
                  href={`/love-stories/${story.slug}`}
                  className="group/button inline-flex items-center justify-center gap-4 px-12 pr-16 h-[78px] rounded-full bg-white text-[#09122C] font-black tracking-[0.12em] uppercase hover:scale-[1.03] transition-all duration-500 shadow-xl"
                >

                  Read Full Story

                  <ArrowRight
                    className="w-5 h-5 group-hover/button:translate-x-1 transition-transform duration-300"
                    strokeWidth={2.5}
                  />

                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}