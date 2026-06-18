"use client";

import { Heart, Gift, Quote, Plane, Ship, ArrowUpRight } from "lucide-react";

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

export default function DateIdeaInternalLinks() {
  return (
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
  );
}