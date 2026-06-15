"use client";

import React from "react";
import Link from "next/link";
import {
  Heart,
  Gem,
  HeartCrack,
  Plane,
  Flower2,
  Sparkles,
  BookHeart,
  ArrowRight,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";

const categories = [
  {
    title: "First Love",
    href: "/love-stories/real-love-stories",
    icon: Heart,
    gradient: "from-pink-500 to-rose-500",
  },

  {
    title: "Proposal Stories",
    href: "/love-stories/proposal-stories",
    icon: Gem,
    gradient: "from-rose-500 to-pink-500",
  },

  {
    title: "Heartbreak Stories",
    href: "/love-stories/heartbreak-stories",
    icon: HeartCrack,
    gradient: "from-[#09122C] to-[#1f2942]",
  },

  {
    title: "Long Distance",
    href: "/love-stories/long-distance-love-stories",
    icon: Plane,
    gradient: "from-fuchsia-500 to-pink-500",
  },

  {
    title: "Soulmate Stories",
    href: "/love-stories/soulmate-stories",
    icon: Heart,
    gradient: "from-pink-500 to-red-500",
  },

  {
    title: "College Romance",
    href: "/love-stories/college-love-stories",
    icon: GraduationCap,
    gradient: "from-violet-500 to-fuchsia-500",
  },

  {
    title: "Romantic Stories",
    href: "/love-stories/romantic-love-stories",
    icon: Flower2,
    gradient: "from-rose-500 to-orange-400",
  },

  {
    title: "Emotional Stories",
    href: "/love-stories/emotional-love-stories",
    icon: Sparkles,
    gradient: "from-pink-400 to-rose-500",
  },
];

export default function StoryCategories() {

  return (
    <section
  className="
  relative
  px-4
  sm:px-6
  lg:px-10
  py-14
  sm:py-20
  lg:py-28
  bg-[#fff8fb]
  overflow-hidden
"
>

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[250px]
h-[250px]
sm:w-[500px]
sm:h-[500px] bg-pink-100/50 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-rose-100/50 blur-[140px] rounded-full" />

      <div className="relative max-w-[1700px] mx-auto">

        {/* HEADER */}
        <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6
lg:gap-10
mb-10
sm:mb-16
lg:mb-20">

          {/* LEFT */}
          <div className="max-w-4xl">

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-[10px]
sm:text-[11px] font-black tracking-[0.18em] uppercase shadow-sm mb-5
sm:mb-8">

              <Sparkles className="w-4 h-4" />

              Romantic Story Collections

            </div>

            {/* TITLE */}
            <h2 className="
text-[34px]
sm:text-[54px]
md:text-[72px]
lg:text-[92px]
leading-[0.95]
tracking-[-2px]
sm:tracking-[-4px]
font-black
text-[#09122C]
mb-5
sm:mb-8
">

              Explore Stories
              <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">

                By Emotion

              </span>

            </h2>

            {/* DESCRIPTION */}
            <p className="
text-[#5d6472]
text-[15px]
sm:text-[18px]
lg:text-[24px]
leading-[1.8]
font-medium
max-w-3xl
">

              Dive into emotional love journeys, soulmate connections,
              proposal memories, heartbreak moments and unforgettable romantic experiences.

            </p>

          </div>

          {/* RIGHT */}
          <div className="hidden xl:flex items-center gap-3 text-pink-500 font-black uppercase tracking-[0.14em]">

            <BookHeart className="w-5 h-5" />

            LoveVerse Editorial

          </div>

        </div>

        {/* CATEGORY WRAPPER */}
        <div className="relative overflow-hidden rounded-[24px]
sm:rounded-[40px]
lg:rounded-[52px] border border-white/60 bg-white/60 backdrop-blur-2xl shadow-[0_30px_100px_rgba(255,105,180,0.08)] p-4 sm:p-6 lg:p-10">

          {/* INNER LIGHT */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-200/30 blur-[120px] rounded-full" />

          {/* GRID */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4
sm:gap-6
lg:gap-8">

            {categories.map((category, index) => (

              <Link
                key={index}
                href={category.href}
                className="group relative overflow-hidden  rounded-[20px]
sm:rounded-[28px]
lg:rounded-[38px]
min-h-[190px]
sm:min-h-[240px]
lg:min-h-[280px]
p-5
sm:p-6
lg:p-8 flex flex-col justify-between  bg-[#09122C] hover:-translate-y-3 transition-all duration-700 shadow-[0_20px_70px_rgba(0,0,0,0.10)]"
              >

                {/* BACKGROUND */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-90`} />

                {/* HOVER LIGHT */}
                <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-white/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* TOP */}
                <div className="relative flex items-start justify-between">

                  <div className=" w-12
h-12
sm:w-14
sm:h-14
lg:w-16
lg:h-16
text-xl
sm:text-2xl
lg:text-3xl rounded-2xl bg-white/15 backdrop-blur-xl border border-white/20 flex items-center justify-center  shadow-xl">

                    {React.createElement(category.icon, {
                      className: "w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8",
                    })}

                  </div>

                  <Heart className="w-5 h-5 text-white/50 group-hover:text-white fill-white/10 group-hover:fill-white transition-all duration-500" />

                </div>

                {/* CONTENT */}
                <div className="relative">

                  <h3 className="
text-white
text-[22px]
sm:text-[28px]
lg:text-[34px]
leading-[1]
tracking-[-1px]
sm:tracking-[-2px]
font-black
mb-4
sm:mb-6
">

                    {category.title}

                  </h3>

                  <div className="inline-flex items-center text-[11px]
sm:text-[13px]
gap-2
sm:gap-3 text-white/80 font-black uppercase tracking-[0.12em] ">

                    Explore Stories

                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                      strokeWidth={2.5}
                    />

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}