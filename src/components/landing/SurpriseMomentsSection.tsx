"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Heart } from "lucide-react";

export default function WantToSurpriseSection() {
  const features = [
    "Romantic Surprise Pages",
    "Proposal Stories",
    "Anniversary Wishes",
    "Birthday Messages",
    "Love Letters",
    "Forever Memories",
  ];

  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fff7fa] via-[#fffbfd] to-white" />

      {/* Glow Effects */}
      <div className="absolute -top-20 -left-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="absolute -bottom-20 -right-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-rose-200/30 blur-[120px]" />

      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* Badge */}
        <div className="flex justify-center mb-5 sm:mb-8">

          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-pink-100 shadow-sm max-w-[95%]">

            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-pink-500 flex-shrink-0" />

            <span className="text-[8px] sm:text-xs font-black tracking-[0.18em] uppercase text-pink-600 text-center whitespace-nowrap">
              Publish Your Love Story On LoveVerse
            </span>

          </div>

        </div>

        {/* Heading */}
        <div className="max-w-7xl mx-auto text-center">

          <h2 className="font-black tracking-[-0.04em] leading-[0.92]">

            <span
              className="block text-[#09122C] text-[28px] sm:text-[50px] md:text-[78px] lg:text-[92px] xl:text-[80px]"
            >
              Want To Surprise
            </span>

            <span
              className="block bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent text-[34px] sm:text-[58px] md:text-[90px] lg:text-[105px] xl:text-[80px]"
            >
              Someone Special?
            </span>

          </h2>

        </div>

        {/* Description */}
        <div className="w-full max-w-[1400px] mx-auto text-center mt-5 sm:mt-10 px-2 sm:px-6">

          <p
            className="text-[#5d6472] text-[14px] sm:text-[18px] lg:text-[22px] leading-[1.75] sm:leading-[1.9] font-medium"
          >
            <span className="hidden sm:inline">
              Create unforgettable moments with
              <span className="font-bold text-[#09122C]">
                {" "}birthday surprises, anniversary wishes,
                marriage proposals, romantic letters,
                love stories, and personalized messages
              </span>
              {" "}beautifully published on LoveVerse.

              Share your story and transform it into a timeless digital memory
              your loved one can discover, cherish, and revisit forever.
            </span>

            <span className="sm:hidden">
              Create beautiful proposals, anniversary wishes,
              love letters, birthday surprises, and romantic memories
              that your special someone can cherish forever.
            </span>
          </p>

        </div>

        {/* Features */}
        <div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-[1400px] mx-auto mt-6 sm:mt-10"
        >

          {features.map((item) => (
            <div
              key={item}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-full bg-white border border-pink-100 shadow-sm hover:shadow-md transition-all"
            >
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-pink-500 fill-pink-500" />

              <span className="text-[10px] sm:text-sm font-semibold text-[#09122C]">
                {item}
              </span>

            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="w-full flex justify-center items-center mt-8 sm:mt-12">

          <Link
            href="/contact-us-surprise"
            className="group inline-flex items-center justify-center gap-2 h-[48px] sm:h-[64px] px-8 sm:px-10 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 text-white text-[10px] sm:text-sm font-black uppercase tracking-[0.14em] shadow-[0_15px_45px_rgba(255,105,180,0.25)] transition-all duration-300 hover:scale-[1.02]"
          >
            Create My Surprise

            <ArrowRight
              className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
              strokeWidth={2.5}
            />
          </Link>

        </div>

        {/* SEO Text */}
        <div className="w-full max-w-[1400px] mx-auto mt-10 sm:mt-20 text-center px-2 sm:px-6">

          <p
            className="text-[14px] sm:text-[18px] leading-[1.8] text-[#7a8190]"
          >

            <span className="hidden sm:inline">
              LoveVerse helps couples create unforgettable romantic surprises,
              proposal ideas, anniversary wishes, birthday messages,
              personalized love letters, and beautiful digital love stories.

              Whether you are planning a surprise proposal, celebrating a special
              occasion, or expressing your feelings through a heartfelt message,
              LoveVerse transforms emotions into timeless memories that can be
              cherished forever.
            </span>

            <span className="sm:hidden">
              LoveVerse helps couples create romantic surprises,
              proposal stories, love letters, anniversary wishes,
              and timeless digital memories.
            </span>

          </p>

        </div>

      </div>

    </section>
  );
}