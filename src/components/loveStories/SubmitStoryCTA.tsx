"use client";

import Link from "next/link";
import { Heart, Sparkles, ArrowRight } from "lucide-react";

export default function SubmitStoryCTA() {
  return (
    <section className="relative w-full overflow-hidden py-12 sm:py-20 bg-gradient-to-br from-[#fff6fb] via-[#fffaf7] to-[#fff1f7]">

      {/* BACKGROUND LIGHTS */}
      <div className="absolute inset-0 overflow-hidden">

        {/* LEFT GLOW */}
        <div className="absolute -left-24 top-0 h-64 w-64 sm:h-[500px] sm:w-[500px] rounded-full bg-pink-100/60 blur-[170px]" />

        {/* RIGHT GLOW */}
        <div className="absolute -right-24 bottom-0 h-64 w-64 sm:h-[500px] sm:w-[500px] rounded-full bg-rose-100/60 blur-[170px]" />

        {/* CENTER LIGHT */}
        <div className="absolute left-1/2 top-1/2 h-64 w-[600px] sm:h-[500px] sm:w-[1000px] -translate-x-1/2 -translate-y-1/2 bg-white/50 blur-[140px] pointer-events-none" />

      </div>

      {/* SVG LIQUID SHAPES */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="blur">
            <feGaussianBlur stdDeviation="50" />
          </filter>

          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,192,203,0.18)" />
            <stop offset="100%" stopColor="rgba(219,112,147,0.05)" />
          </linearGradient>

          <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,182,193,0.14)" />
            <stop offset="100%" stopColor="rgba(219,112,147,0.04)" />
          </linearGradient>
        </defs>

        <path
          d="M -200 200 Q 300 50, 600 100 T 1600 80 L 1600 420 Q 1200 320, 800 360 Q 400 400, -200 300 Z"
          fill="url(#grad1)"
          filter="url(#blur)"
        />

        <path
          d="M -100 700 Q 400 650, 800 700 T 1700 650 L 1700 1200 Q 1200 1100, 600 1120 Q 200 1150, -100 1050 Z"
          fill="url(#grad2)"
          filter="url(#blur)"
        />
      </svg>

      {/* FLOATING ICONS */}
      <div className="absolute right-12 top-16 opacity-20 animate-pulse">
        <Sparkles size={36} className="text-pink-400" />
      </div>

      <div
        className="absolute bottom-20 left-10 opacity-15 animate-pulse"
        style={{ animationDelay: "0.8s" }}
      >
        <Heart size={42} className="fill-pink-400 text-pink-400" />
      </div>

      {/* FULL WIDTH WRAPPER */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10">

        {/* TOP BADGE */}
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#eddde4] bg-white/80 px-4 py-2 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-[#8c2548] shadow-sm backdrop-blur-md">
            <Heart size={14} className="text-[#8c2548]" />
            Share Your Romance With The World
          </div>
        </div>

        {/* MAIN GLASS CARD */}
        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-center overflow-hidden rounded-3xl sm:rounded-[56px] border border-white/40 bg-white/65 px-6 py-12 sm:px-12 sm:py-20 shadow-[0_35px_120px_rgba(219,112,147,0.14)] backdrop-blur-2xl">

          {/* INNER BORDER */}
          <div className="pointer-events-none absolute inset-0 rounded-[56px] border border-white/30" />

          {/* CONTENT */}
          <div className="flex w-full max-w-6xl flex-col items-center justify-center text-center px-2 sm:px-0">

            {/* HEADING */}
            <h2
              className="text-center text-[clamp(36px,6vw,90px)] font-bold leading-tight tracking-[-0.05em] text-[#26131d]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Share Your

              <span className="mt-1 block bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#c45d80] bg-clip-text italic text-transparent">
                Love Story
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p
              className="mt-6 max-w-6xl text-center text-[clamp(16px,2.2vw,28px)] leading-relaxed tracking-[0.01em] text-[#6a5963]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Inspire couples through your soulmate journey, unforgettable
              proposal memory, heartbreak experience, or timeless romance.
              Let LoveVerse beautifully publish your story for readers
              across the world.
            </p>

            {/* FEATURES */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">

              <div className="flex items-center gap-3 text-[16px] sm:text-[17px] font-semibold text-[#6a5963]">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-rose-100">
                  <Heart size={16} className="text-[#8c2548]" />
                </div>

                Reach Global Readers
              </div>

              <div className="flex items-center gap-3 text-[17px] font-semibold text-[#6a5963]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-purple-100 to-pink-100">
                  <Sparkles size={18} className="text-[#8c2548]" />
                </div>

                Luxury Editorial Platform
              </div>

              <div className="flex items-center gap-3 text-[17px] font-semibold text-[#6a5963]">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-pink-100">
                  <Heart size={18} className="text-[#8c2548]" />
                </div>

                Inspire Millions
              </div>

            </div>

            {/* BUTTON */}
            <Link
              href="/share-your-story"
              className="mt-8 w-full sm:inline-flex sm:w-auto items-center justify-center gap-3 rounded-[34px] bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#c45d80] px-6 py-4 sm:px-12 sm:py-6 text-[18px] font-bold text-white shadow-[0_20px_60px_rgba(219,112,147,0.30)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_30px_90px_rgba(219,112,147,0.42)] max-w-6xl"
            >
              Start Your Story

              <ArrowRight size={20} />
            </Link>

            {/* FOOTNOTE */}
            <p className="mt-6 text-center text-sm italic text-[#8b7882]">
              Join thousands of couples already sharing unforgettable
              memories on LoveVerse.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}