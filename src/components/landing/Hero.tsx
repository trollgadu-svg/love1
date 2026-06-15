"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Sparkles,
  Wand2,
  ChevronRight,
} from "lucide-react";


export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#fcfcfd] min-h-screen pt-16 sm:pt-24 lg:pt-32 pb-10 sm:pb-14">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-180px] left-[-160px] w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-pink-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-180px] right-[-160px] w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-rose-100/40 rounded-full blur-[120px]" />

    <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-[0.92fr_1fr] gap-8 lg:gap-12 items-center">
          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1 text-center lg:text-left">

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 shadow-sm mx-auto lg:mx-0">

              <Heart
                size={12}
                className="fill-pink-500 text-pink-500"
              />

              <span className="text-sm font-semibold text-pink-600">
                Romantic Experiences Platform
              </span>

            </div>

            {/* TITLE */}
            <h1 className="mt-5 text-[#0F172A] font-black leading-[0.92] tracking-[-0.05em] text-[32px] sm:text-[48px] lg:text-[68px] xl:text-[76px]">

              Craft unforgettable

              <br />

              <span className="bg-gradient-to-r from-[#ff2670] via-[#ff4d8d] to-[#ff6aa2] bg-clip-text text-transparent">

                love experiences

              </span>

              <br />

              that feel magical

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-5 text-[#475569] text-[15px] sm:text-[16px] lg:text-[17px] leading-[1.7] max-w-[540px] mx-auto lg:mx-0">

              Create elegant proposal pages,
              romantic surprises, countdowns,
              memories and immersive love
              experiences designed to make every
              moment unforgettable.

            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 mx-auto lg:mx-0 max-w-[400px] sm:max-w-none">

              {/* PRIMARY BUTTON */}
              <Link
                href="/contact-us-surprise"
                className="group flex items-center justify-between gap-4 h-[64px] sm:h-[72px] px-6 rounded-2xl bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white shadow-[0_15px_35px_rgba(255,77,141,0.25)] hover:scale-[1.02] transition duration-300"
              >

                <div className="flex items-center gap-4">

                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/15 flex items-center justify-center">

                    <Wand2 size={18} className="sm:w-5 sm:h-5" />

                  </div>

                  <div>

                    <p className="text-base sm:text-lg font-bold">
                      Create a Surprise
                    </p>

                    <p className="text-xs sm:text-sm text-white/80">
                      Design a personalized surprise for your loved one
                    </p>

                  </div>

                </div>

                <ChevronRight size={18} className="sm:w-5 sm:h-5" />

              </Link>

              {/* SECONDARY BUTTON */}
              <Link
                href="/share-your-story"
                className="group flex items-center justify-between gap-4 h-[64px] sm:h-[72px] px-6 rounded-2xl bg-white border border-[#edf0f3] shadow-sm hover:border-pink-200 transition duration-300"
              >

                <div className="flex items-center gap-4">

                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600">

                    <Sparkles size={18} className="sm:w-5 sm:h-5" />

                  </div>

                  <div>

                    <p className="text-base sm:text-lg font-bold text-[#0F172A]">
                      submit your love story
                    </p>

                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Share your love story and get featured on our platform
                    </p>

                  </div>

                </div>

                <ChevronRight
                  size={18}
                  className="sm:w-5 sm:h-5 text-[#94A3B8]"
                />

              </Link>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative order-1 lg:order-2">

        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] border border-pink-100 bg-white shadow-[0_20px_55px_rgba(255,77,141,0.16)] max-w-[760px] ml-auto">
              {/* IMAGE */}
              <div className="relative w-full h-auto">
                <Image
                  src="/proposal.png"
                  alt="Romantic proposal love experience on LoveVerse"
                  width={760}
                  height={540}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />
{/* YES / NO */}
<div className="absolute top-[58%] sm:top-[56%] left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-5 z-20">

  {/* YES BUTTON */}
  <button className="w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white shadow-[0_10px_24px_rgba(255,77,141,0.22)] backdrop-blur-xl">

    <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">

      <Heart
        size={14}
        className="fill-white sm:w-[20px] sm:h-[20px]"
      />

      <div className="text-left leading-tight">

        <p className="font-black text-[9px] sm:text-lg">
          YES
        </p>

        <p className="text-[5px] sm:text-xs text-white/80">
          forever together
        </p>

      </div>

    </div>

  </button>

  {/* NO BUTTON */}
  <button className="w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] bg-white/95 backdrop-blur-xl border border-white text-[#0F172A] shadow-lg">

    <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">

      <Heart
        size={10}
        className="text-gray-300 sm:w-[20px] sm:h-[20px]"
      />

      <div className="text-left leading-tight">

        <p className="font-black text-[9px] sm:text-lg">
          NO
        </p>

        <p className="text-[5px] sm:text-xs text-gray-500">
          maybe later
        </p>

      </div>

    </div>

  </button>

</div>
            </div>

            {/* BOTTOM GLOW */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-pink-200/30 blur-3xl -z-10" />

          </div>

        </div>

      </div>

    </section>
  );
}