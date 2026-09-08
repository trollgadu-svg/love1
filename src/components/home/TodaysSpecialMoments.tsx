"use client";

import { useState } from "react";
import { Sparkles, Heart } from "lucide-react";
import { featuredCelebrations } from "@/data/featuredMoments";
import type { FeaturedCelebration } from "@/data/featuredMoments";
import MomentHeroCard from "./MomentHeroCard";
import MomentModal from "./MomentModal";

export default function TodaysSpecialMoments() {
  const [selectedMoment, setSelectedMoment] = useState<FeaturedCelebration | null>(null);

  const todaysMoments = featuredCelebrations.filter((m) => m.featured).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
        {/* Luxury Editorial Background */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#faf7f5_0%,#ffffff_30%,#fcfbfa_70%,#faf7f5_100%)]" />

        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-pink-200/20 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-rose-200/20 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-purple-200/20 blur-[120px]" />

        <div className="relative w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">

          {/* Section Header */}
          <div className="text-center mb-4 sm:mb-6">

            {/* Badge */}
            <div className="flex justify-center mb-4 sm:mb-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-pink-100 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-500" />
                <span className="text-[10px] sm:text-xs font-black tracking-[0.18em] uppercase text-pink-600">
                  Featured Today
                </span>
              </div>
            </div>

            {/* Heading - refined mobile sizes */}
            <h2 className="font-black tracking-[-0.04em] leading-[0.92]">
              <span className="block text-[#09122C] text-[34px] sm:text-[58px] md:text-[74px] lg:text-[72px]">
                Today's Special
              </span>
              <span className="block bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent text-[40px] sm:text-[68px] md:text-[88px] lg:text-[80px]">
                Moments
              </span>
            </h2>

            {/* Premium Subtitle - editorial feel */}
            <p className="mt-5 sm:mt-7 max-w-6xl mx-auto text-[15px] sm:text-[18px] lg:text-[22px] leading-relaxed text-[#5B5565] font-medium">
              Every day, LoveVerse showcases three unforgettable moments —
              proposals, anniversaries and birthdays shared by couples from around the world.
            </p>

            {/* Luxury Stats Row */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 sm:gap-10">
              <div className="text-center">
                <div className="text-2xl sm:text-4xl font-black text-[#09122C]">
                  2,500+
                </div>
                <div className="text-xs uppercase tracking-widest text-[#7A8190]">
                  Moments Shared
                </div>
              </div>

              <div className="w-px bg-gray-200 hidden sm:block" />

              <div className="text-center">
                <div className="text-2xl sm:text-4xl font-black text-[#09122C]">
                  800+
                </div>
                <div className="text-xs uppercase tracking-widest text-[#7A8190]">
                  Proposals
                </div>
              </div>

              <div className="w-px bg-gray-200 hidden sm:block" />

              <div className="text-center">
                <div className="text-2xl sm:text-4xl font-black text-[#09122C]">
                  24h
                </div>
                <div className="text-xs uppercase tracking-widest text-[#7A8190]">
                  Featured Daily
                </div>
              </div>
            </div>

          </div>

          {/* Luxury Heart Divider */}
          <div className="flex items-center justify-center gap-4 my-14">
            <div className="w-20 sm:w-32 h-px bg-gradient-to-r from-transparent to-pink-300" />
            <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
            <div className="w-20 sm:w-32 h-px bg-gradient-to-l from-transparent to-pink-300" />
          </div>

          {/* Cards Grid - refined breakpoints */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-8 xl:gap-10 max-w-[1500px] mx-auto">
            {todaysMoments.map((moment) => (
              <MomentHeroCard
                key={moment.id}
                moment={moment}
                onViewStory={setSelectedMoment}
              />
            ))}
          </div>

          {/* Empty State */}
          {todaysMoments.length === 0 && (
            <div className="text-center py-16 sm:py-24">
              <Heart className="w-12 h-12 sm:w-16 sm:h-16 text-pink-300 mx-auto mb-4" />
              <p className="text-[#5d6472] text-lg sm:text-xl font-medium">
                No featured moments today.
              </p>
              <p className="text-[#7a8190] text-sm sm:text-base mt-2">
                Check back soon for new love stories!
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Modal */}
      <MomentModal
        moment={selectedMoment}
        onClose={() => setSelectedMoment(null)}
      />
    </>
  );
}