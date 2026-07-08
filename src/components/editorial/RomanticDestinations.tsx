"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";

const destinations = [
  {
    name: "Paris",
    tagline: "City Of Love",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80",
    slug: "/travel/proposal-destinations/paris-proposal-guide",
  },
  {
    name: "Santorini",
    tagline: "Golden Sunset Romance",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80",
    slug: "/travel/honeymoon-destinations/santorini-honeymoon-guide",
  },
  {
    name: "Maldives",
    tagline: "Private Island Luxury",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    slug: "/travel/best-romantic-destinations",
  },
];

export default function RomanticDestinations() {
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Inspired By Love
        </span>
        <h2
          className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Romantic Destinations
        </h2>

        {/* DESTINATIONS */}
        <div className="mt-14 sm:mt-16 lg:mt-20 space-y-0">
          {destinations.map((dest, index) => (
            <Link
              key={index}
              href={dest.slug}
              className="group block"
            >
              <div className="relative h-[250px] sm:h-[320px] lg:h-[380px] overflow-hidden">
                <SmartImage
                  src={dest.image}
                  alt={dest.name}
                  className="object-cover group-hover:scale-105 transition-transform duration-1000"
                  aspectRatio="4/3"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-[#171717]/40 group-hover:bg-[#171717]/30 transition-colors duration-700" />

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-14">
                  <h3
                    className="text-white text-[40px] sm:text-[56px] lg:text-[72px] leading-[0.9] tracking-[-0.03em] font-black"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {dest.name}
                  </h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-white/80 text-[15px] sm:text-[18px] lg:text-[20px] font-light font-[Poppins]">
                      {dest.tagline}
                    </span>
                    <span className="text-white/60 text-[12px] font-bold tracking-[0.15em] uppercase font-[Poppins] group-hover:translate-x-2 transition-transform duration-500">
                      Explore →
                    </span>
                  </div>
                </div>
              </div>
              {index < destinations.length - 1 && (
                <div className="text-[#B76E79] text-[12px] font-bold tracking-[0.25em] text-center py-3 sm:py-4 font-[Poppins]">
                  ━━━━━━━━━━━━━━━━━━
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}