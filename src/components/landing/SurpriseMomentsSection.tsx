"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Heart } from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"] });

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
    <section className="relative overflow-hidden py-10 sm:py-14 lg:py-16 bg-white">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f7] via-white to-[#faf8f7]" />

      {/* Glow Effects */}
      <div className="absolute -top-20 -left-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="absolute -bottom-20 -right-20 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-rose-200/30 blur-[120px]" />

      <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">

        {/* Badge */}
        <div className="flex justify-center mb-5 sm:mb-8">

          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em]">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
            <span className="font-black text-center whitespace-nowrap">
              Publish Your Love Story On LoveVerse
            </span>
          </div>

        </div>

        {/* Heading */}
        <div className="max-w-6xl mx-auto text-center">

          <h2 className={`${playfair.className} leading-[0.95] tracking-[-0.03em]`}>

            <span
              className="block text-[#09122C] text-[clamp(2.2rem,8vw,3.2rem)] sm:text-[50px] md:text-[78px] lg:text-[92px] xl:text-[80px]"
            >
              Want To Surprise
            </span>

            <span
              className="block bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent text-[clamp(2.6rem,9vw,3.8rem)] sm:text-[58px] md:text-[90px] lg:text-[105px] xl:text-[80px]"
            >
              Someone Special?
            </span>

          </h2>

        </div>

        {/* Description */}
        <div className="w-full max-w-[1400px] mx-auto text-center mt-5 sm:mt-10 px-2 sm:px-6">

          <p
            className="text-slate-600 text-[15px] sm:text-[18px] lg:text-[21px] leading-[1.75] sm:leading-[1.9] font-medium tracking-[-0.01em]"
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
              className="flex items-center gap-1.5 px-4 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#faf8f7] border border-[#f0e6e9] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-[#D16D8A]" />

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
            className="group inline-flex items-center justify-center gap-3 px-5 sm:px-8 h-10 sm:h-14 rounded-full bg-[#09122C] text-white text-[12px] sm:text-base font-medium hover:scale-105 transition"
          >
            Create My Surprise

            <ArrowRight
              className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform"
              strokeWidth={2.5}
            />
          </Link>

        </div>

        {/* SEO Text — hidden on mobile */}
        <div className="w-full max-w-[1400px] mx-auto mt-10 sm:mt-20 text-center px-2 sm:px-6 hidden sm:block">

          <p
            className="text-[13px] sm:text-[16px] leading-[2] text-[#7a8190] font-medium"
          >
            LoveVerse helps couples create unforgettable romantic surprises,
            proposal ideas, anniversary wishes, birthday messages,
            personalized love letters, and beautiful digital love stories.
            Whether you are planning a surprise proposal, celebrating a special
            occasion, or expressing your feelings through a heartfelt message,
            LoveVerse transforms emotions into timeless memories that can be
            cherished forever.
          </p>

        </div>

      </div>

    </section>
  );
}