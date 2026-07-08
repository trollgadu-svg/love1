"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";

interface Destination {
  name: string;
  tagline: string;
  image: string;
  slug: string;
}

interface DestinationShowcaseProps {
  destinations?: Destination[];
}

const defaultDestinations: Destination[] = [
  {
    name: "Paris",
    tagline: "City Of Love",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80",
    slug: "/travel/proposal-destinations/paris-proposal-guide",
  },
  {
    name: "Santorini",
    tagline: "Sunset Romance",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80",
    slug: "/travel/honeymoon-destinations/santorini-honeymoon-guide",
  },
  {
    name: "Maldives",
    tagline: "Private Paradise",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    slug: "/travel/best-romantic-destinations",
  },
];

export default function DestinationShowcase({
  destinations = defaultDestinations,
}: DestinationShowcaseProps) {
  return (
    <section className="bg-[#FFFDF9] py-24 sm:py-32 lg:py-40 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <div className="mb-16 sm:mb-20 lg:mb-24">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Inspired By This Story
          </span>
          <h2
            className="text-[#171717] text-[40px] sm:text-[60px] lg:text-[80px] leading-[0.95] tracking-[-0.03em] font-black mt-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Romantic Destinations
          </h2>
        </div>

        {/* DESTINATIONS */}
        <div className="space-y-16 sm:space-y-20 lg:space-y-24">
          {destinations.map((dest, index) => (
            <Link
              key={index}
              href={dest.slug}
              className="group block"
            >
              <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] overflow-hidden">
                <SmartImage
                  src={dest.image}
                  alt={dest.name}
                  className="object-cover group-hover:scale-105 transition-transform duration-1000"
                  aspectRatio="3/4"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-[#171717]/40 group-hover:bg-[#171717]/30 transition-colors duration-700" />

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-16">
                  <h3
                    className="text-white text-[48px] sm:text-[72px] lg:text-[100px] leading-[0.9] tracking-[-0.03em] font-black"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {dest.name}
                  </h3>
                  <div className="flex items-center gap-6 mt-4">
                    <span className="text-white/80 text-[16px] sm:text-[20px] font-light font-[Poppins]">
                      {dest.tagline}
                    </span>
                    <span className="text-white/60 text-[12px] font-bold tracking-[0.15em] uppercase font-[Poppins] group-hover:translate-x-2 transition-transform duration-500">
                      Explore →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}