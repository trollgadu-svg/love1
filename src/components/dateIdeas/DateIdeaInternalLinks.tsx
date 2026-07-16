"use client";

import { Heart, Gift, Quote, Plane, Ship, ArrowUpRight, Sun, Umbrella, Home, Sparkles, Star } from "lucide-react";

const internalLinks = [
  {
    title: "Proposal Ideas",
    description: "Find the perfect way to ask the big question.",
    href: "/proposal-ideas",
    icon: Heart,
  },
  {
    title: "Romantic Gifts",
    description: "Curated gifts for every occasion and budget.",
    href: "/gifts",
    icon: Gift,
  },
  {
    title: "Love Quotes",
    description: "Express your feelings with heartfelt words.",
    href: "/quotes",
    icon: Quote,
  },
  {
    title: "Romantic Destinations",
    description: "Plan your dream getaway with our travel guides.",
    href: "/travel",
    icon: Plane,
  },
  {
    title: "Honeymoon Destinations",
    description: "Discover the most romantic honeymoon spots.",
    href: "/travel/honeymoon-destinations",
    icon: Ship,
  },
];

const dateIdeaLinks = [
  {
    title: "Picnic Date Ideas",
    description: "Romantic outdoor dining experiences for couples.",
    href: "/date-ideas/outdoor-date-ideas",
    icon: Sun,
  },
  {
    title: "Beach Date Ideas",
    description: "Sun, sand and seaside romance for two.",
    href: "/date-ideas/beach-date-ideas",
    icon: Umbrella,
  },
  {
    title: "Home Date Ideas",
    description: "Cozy and intimate date nights without leaving home.",
    href: "/date-ideas/at-home-date-ideas",
    icon: Home,
  },
  {
    title: "Rainy Day Date Ideas",
    description: "Indoor romance for gloomy weather days.",
    href: "/date-ideas/rainy-day-date-ideas",
    icon: Umbrella,
  },
  {
    title: "First Date Ideas",
    description: "Make a memorable first impression with confidence.",
    href: "/date-ideas/first-date-ideas",
    icon: Sparkles,
  },
  {
    title: "Anniversary Date Ideas",
    description: "Celebrate your love story in style.",
    href: "/date-ideas/anniversary-date-ideas",
    icon: Star,
  },
  {
    title: "Romantic Date Ideas",
    description: "Classic romantic experiences every couple should try.",
    href: "/date-ideas/romantic-date-ideas",
    icon: Heart,
  },
];

export default function DateIdeaInternalLinks() {
  return (
    <>
      {/* Site-wide internal links section */}
      <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
        {/* Dark background with ambient glow */}
        <div className="absolute inset-0 bg-[#0a0a0f]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/[0.02] rounded-full blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-6 lg:px-10">
          <div className="text-center mb-8 md:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/10 bg-white/[0.02] px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-amber-400/70 font-medium">
                Explore More
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="bg-gradient-to-r from-white via-amber-100 to-amber-200 bg-clip-text text-transparent">
                Plan Your Complete Love Story
              </span>
            </h2>

            <p className="mt-3 md:mt-4 max-w-2xl mx-auto text-xs md:text-base leading-6 md:leading-7 text-white/40">
              From proposals to getaways, discover everything you need to create unforgettable romantic moments.
            </p>
          </div>

          <div className="grid gap-3 md:gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 max-w-6xl mx-auto">
            {internalLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.title}
                  href={link.href}
                  className="group rounded-xl md:rounded-2xl border border-white/5 bg-white/[0.02] p-4 md:p-6 transition-all duration-300 hover:border-amber-500/20 hover:bg-white/[0.04] hover:-translate-y-1"
                >
                  <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 transition-colors group-hover:bg-amber-500/20">
                    <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-3 md:mt-4 text-sm md:text-base font-bold text-white/80 group-hover:text-white transition-colors">{link.title}</h3>
                  <p className="mt-1 md:mt-1.5 text-[10px] md:text-sm leading-4 md:leading-5 text-white/40">{link.description}</p>
                  <div className="mt-3 md:mt-4 inline-flex items-center gap-1 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-amber-400 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Explore <ArrowUpRight className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" strokeWidth={2} />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Date idea specific internal links */}
      <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#F6EEE7]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-rose-500/[0.03] rounded-full blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-6 lg:px-10">
          <div className="text-center mb-8 md:mb-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/10 bg-white/80 px-3 py-1.5 md:px-4 md:py-2 mb-4 md:mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              <span className="text-[9px] md:text-xs uppercase tracking-[0.35em] text-rose-500/70 font-medium">
                More Date Ideas
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              <span className="bg-gradient-to-r from-rose-600 via-rose-500 to-rose-400 bg-clip-text text-transparent">
                Explore More Date Ideas
              </span>
            </h2>

            <p className="mt-3 md:mt-4 max-w-2xl mx-auto text-xs md:text-base leading-6 md:leading-7 text-rose-900/50">
              Discover even more ways to create meaningful memories together.
            </p>
          </div>

          <div className="grid gap-3 md:gap-4 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-6xl mx-auto">
            {dateIdeaLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.title}
                  href={link.href}
                  className="group rounded-xl md:rounded-2xl border border-rose-500/10 bg-white/90 p-4 md:p-5 transition-all duration-300 hover:border-rose-500/30 hover:bg-white hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-full bg-rose-500/10 text-rose-500 transition-colors group-hover:bg-rose-500/20">
                    <Icon className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-3 text-sm md:text-base font-bold text-rose-950 group-hover:text-rose-700 transition-colors">{link.title}</h3>
                  <p className="mt-1 text-[10px] md:text-xs leading-4 md:leading-5 text-rose-800/50">{link.description}</p>
                  <div className="mt-2 md:mt-3 inline-flex items-center gap-1 text-[9px] md:text-xs font-bold uppercase tracking-[0.2em] text-rose-500 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    Explore <ArrowUpRight className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" strokeWidth={2} />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}