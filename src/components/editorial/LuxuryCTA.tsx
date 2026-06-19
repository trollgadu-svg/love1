"use client";

import Link from "next/link";

interface LuxuryCTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function LuxuryCTA({
  title = "Love Stories\nThat Stay With You",
  description = "Continue Exploring",
  buttonText = "Explore More Stories",
  buttonHref = "/love-stories",
}: LuxuryCTAProps) {
  return (
    <section className="bg-[#171717] py-24 sm:py-32 lg:py-40 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1000px] mx-auto text-center">
        {/* TOP LINE */}
        <div className="text-[#B76E79] text-[14px] font-bold tracking-[0.3em] mb-16 font-[Poppins]">
          ━━━━━━━━━━━━━━━━━━
        </div>

        {/* LABEL */}
        <span className="text-white/50 text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          {description}
        </span>

        {/* TITLE */}
        <h2
          className="text-white text-[40px] sm:text-[64px] lg:text-[90px] leading-[0.95] tracking-[-0.03em] font-black mt-6 whitespace-pre-line"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>

        {/* BUTTON */}
        <div className="mt-12 sm:mt-16">
          <Link
            href={buttonHref}
            className="inline-flex items-center gap-4 px-10 py-4 border border-white/20 text-white font-bold tracking-[0.12em] uppercase text-[12px] font-[Poppins] hover:bg-white hover:text-[#171717] transition-all duration-500"
          >
            {buttonText}
          </Link>
        </div>

        {/* BOTTOM LINE */}
        <div className="text-[#B76E79] text-[14px] font-bold tracking-[0.3em] mt-16 font-[Poppins]">
          ━━━━━━━━━━━━━━━━━━
        </div>
      </div>
    </section>
  );
}