"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import {
  Clock3,
  Eye,
  Heart,
} from "lucide-react";

export default function StoryDetailHero({
  story,
}: {
  story: any;
}) {
  return (
    <section className="relative bg-[#fff8fb] pt-6
sm:pt-10
lg:pt-16
pb-10
sm:pb-14
lg:pb-16 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-[-120px] w-[220px]
h-[220px]
sm:w-[350px]
sm:h-[350px]
lg:w-[500px]
lg:h-[500px] bg-pink-100 blur-[160px] rounded-full opacity-50" />

        <div className="absolute bottom-0 right-[-120px] w-[500px] h-[500px] bg-rose-100 blur-[160px] rounded-full opacity-50" />

      </div>

      <div className="relative max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10">

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8
lg:gap-12 items-center">

          {/* LEFT */}
          <div>

            {/* CATEGORY */}
            <div className="inline-flex items-center px-4
sm:px-5
py-2
text-[9px]
sm:text-[11px]
mb-5
sm:mb-10 gap-2  rounded-full bg-white border border-pink-100 shadow-sm text-pink-500  font-black tracking-[0.18em] uppercase ">

              ❤️ {story.category}

            </div>

            {/* TITLE */}
            <h1
              className="
                text-[#09122C]
               text-[34px]
sm:text-[54px]
md:text-[72px]
lg:text-[96px]
xl:text-[110px]
                leading-[0.88]
                tracking-[-0.03em]
sm:tracking-[-0.05em]
                font-black
                mb-8
              "
              style={{
                fontFamily:
                  "'Playfair Display', serif",
              }}
            >

              {story.title}

            </h1>

            {/* SUBTITLE */}
            <p
              className="
                text-[#5f6675]
               text-[16px]
sm:text-[22px]
lg:text-[30px]
                leading-[1.7]
sm:leading-[1.8]
                max-w-[720px]
                mb-10
              "
              style={{
                fontFamily:
                  "'Cormorant Garamond', serif",
              }}
            >

              {story.excerpt}

            </p>

            {/* STATS */}
            <div className="flex flex-wrap gap-3 sm:gap-5">

              <div className="flex items-center gap-3 h-[50px]
sm:h-[60px]
lg:h-[72px]
px-4
sm:px-6
lg:px-7 rounded-full bg-white border border-pink-100 shadow-sm">

                <Clock3 className="w-5 h-5 text-pink-500" />

                <span className="text-[#09122C] font-black tracking-[0.08em] uppercase text-[11px]
sm:text-sm">

                  {story.readingTime}

                </span>

              </div>

              <div className="flex items-center gap-3 px-7 h-[72px] rounded-full bg-white border border-pink-100 shadow-sm">

                <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />

                <span className="text-[#09122C] font-black tracking-[0.08em] uppercase text-sm">

                  {story.category}

                </span>

              </div>

              <div className="flex items-center gap-3 px-7 h-[72px] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg">

                <Heart className="w-5 h-5 fill-white" />

                <span className="font-black tracking-[0.08em] uppercase text-sm">

                  Emotional Story

                </span>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div>

            <div className="relative overflow-hidden rounded-[24px]
sm:rounded-[36px]
lg:rounded-[48px] shadow-[0_30px_120px_rgba(0,0,0,0.18)]">

              <div className="relative h-[320px]
sm:h-[500px]
lg:h-[760px]">

                <SmartImage
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#09122C]/80 via-[#09122C]/20 to-transparent" />

                {/* QUOTE CARD */}
                <div className="absolute bottom-4
left-4
right-4
sm:bottom-8
sm:left-8
sm:right-8
lg:bottom-10
lg:left-10
lg:right-10">

                  <div className="rounded-[34px] border border-white/10 bg-black/40 backdrop-blur-2xl p-4
sm:p-6
lg:p-8">

                    <p
                      className="
                        text-white
                       text-[18px]
sm:text-[28px]
lg:text-[44px]
                        leading-[1.3]
                        tracking-[-0.5px]
sm:tracking-[-1px]
                        font-bold
                      "
                      style={{
                        fontFamily:
                          "'Playfair Display', serif",
                      }}
                    >

                      “Some people enter our lives quietly...
                      and end up changing our entire world forever.”

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}