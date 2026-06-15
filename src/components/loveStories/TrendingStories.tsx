"use client";

import StoryCard from "./StoryCard";

export default function TrendingStories({
  stories,
}: {
  stories: any[];
}) {

  return (
    <section className="relative px-4 sm:px-6 lg:px-10 py-24 bg-[#fff8fb] overflow-hidden">

      {/* GLOW */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-100 blur-[140px] rounded-full opacity-50" />

      <div className="relative max-w-[1700px] mx-auto">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">

          <div>

            <div className="inline-flex items-center px-5 py-2 rounded-full bg-white border border-pink-100 text-pink-600 text-[11px] font-black tracking-[0.18em] uppercase shadow-sm mb-8">

              🔥 Trending Love Stories

            </div>

            <h2 className="text-[54px] sm:text-[92px] leading-[0.9] tracking-[-5px] font-black text-[#09122C]">

              Readers Are
              <span className="block text-pink-500">

                Loving These

              </span>

            </h2>

          </div>

          <p className="max-w-xl text-[#5f6673] text-[18px] sm:text-[22px] leading-[2] font-medium">

            Explore the most emotional, viral and unforgettable romantic stories trending on LoveVerse this week.

          </p>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {stories.map((story, index) => (
            <StoryCard
              key={index}
              story={story}
            />
          ))}

        </div>

      </div>

    </section>
  );
}