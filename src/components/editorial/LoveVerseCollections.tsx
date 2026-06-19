"use client";

import Link from "next/link";

const collections = [
  {
    name: "Proposal Stories",
    count: "45 Stories",
    slug: "/love-stories/proposal-stories",
  },
  {
    name: "Soulmate Stories",
    count: "62 Stories",
    slug: "/love-stories/soulmate-stories",
  },
  {
    name: "Heartbreak Stories",
    count: "38 Stories",
    slug: "/love-stories/heartbreak-stories",
  },
];

export default function LoveVerseCollections() {
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Collections
        </span>
        <h2
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          LoveVerse Collections
        </h2>

        {/* COLLECTIONS */}
        <div className="mt-14 sm:mt-16 lg:mt-20 space-y-8 sm:space-y-10 lg:space-y-12">
          {collections.map((col, index) => (
            <Link
              key={index}
              href={col.slug}
              className="group flex items-center justify-between border-b border-[rgba(23,23,23,0.08)] pb-4 sm:pb-6"
            >
              <div>
                <span
                  className="text-[#171717] text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.1] font-black tracking-[-0.02em] group-hover:text-[#B76E79] transition-colors duration-500"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {col.name}
                </span>
              </div>
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="text-[#5A5552] text-[13px] sm:text-[14px] font-[Poppins] font-light">
                  {col.count}
                </span>
                <span className="text-[#B76E79] text-[16px] sm:text-[18px] group-hover:translate-x-2 transition-transform duration-500">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}