"use client";

import Link from "next/link";

const categories = [
  { name: "Soulmate", slug: "/love-stories/soulmate-stories" },
  { name: "Proposal", slug: "/love-stories/proposal-stories" },
  { name: "Heartbreak", slug: "/love-stories/heartbreak-stories" },
  { name: "College Love", slug: "/love-stories/college-love-stories" },
  { name: "Long Distance", slug: "/love-stories/long-distance-love-stories" },
  { name: "Romantic", slug: "/love-stories/romantic-love-stories" },
  { name: "Real Love", slug: "/love-stories/real-love-stories" },
  { name: "Emotional", slug: "/love-stories/emotional-love-stories" },
];

export default function StoryCategories() {
  return (
    <section className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Explore By Emotion
        </span>
        <h2
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Categories
        </h2>

        {/* CATEGORIES */}
        <div className="mt-14 sm:mt-16 lg:mt-20 grid grid-cols-2 sm:grid-cols-4 gap-x-8 sm:gap-x-12 gap-y-6 sm:gap-y-8">
          {categories.map((cat, index) => (
            <Link
              key={index}
              href={cat.slug}
              className="group border-b border-[rgba(23,23,23,0.08)] pb-3"
            >
              <span className="text-[#171717] text-[18px] sm:text-[24px] lg:text-[28px] leading-[1.1] font-black tracking-[-0.02em] font-[Playfair Display] group-hover:text-[#B76E79] transition-colors duration-500">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}