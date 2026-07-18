"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  MapPinned,
  Heart,
  Plane,
  Sparkles,
} from "lucide-react";

const destinations = [
  {
    title: "Romantic Destinations",
    href: "/travel/romantic-destinations",
    icon: Heart,
    description:
      "Discover breathtaking destinations designed for romance.",
  },
  {
    title: "Proposal Destinations",
    href: "/travel/proposal-destinations",
    icon: Sparkles,
    description:
      "The world's most unforgettable places to propose.",
  },
  {
    title: "Honeymoon Destinations",
    href: "/travel/honeymoon-destinations",
    icon: Plane,
    description:
      "Luxury escapes for celebrating your next chapter together.",
  },
];

export default function TravelShowcase() {
  return (
    <section className="py-14 sm:py-28 lg:py-36 bg-[#faf8f7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center max-w-7xl mx-auto mb-10 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em]">
            <MapPinned className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            Romantic Travel
          </span>

          <h2 className="mt-4 sm:mt-8 text-[32px] sm:text-[38px] lg:text-[54px] xl:text-[62px] font-serif leading-tight bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Romantic Destinations
            <br />
            Worth Falling In Love With
          </h2>

          <p className="mt-3 sm:mt-8 text-[12px] sm:text-lg text-slate-600 leading-relaxed max-w-7xl mx-auto px-2 sm:px-0">
            From overwater villas in the Maldives to sunset proposals in
            Santorini, discover the world's most romantic destinations
            for unforgettable memories.
          </p>
        </div>

        {/* Featured Layout */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8">

          <Link
            href="/travel/best-romantic-destinations"
            className="lg:col-span-2 relative overflow-hidden rounded-[20px] sm:rounded-[40px] min-h-[280px] sm:min-h-[550px] lg:min-h-[650px] group"
          >
            <div className="absolute inset-0">
              <SmartImage
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780857649/azrul-aziz-DsvY9NRykRg-unsplash_ttbkjt.jpg"
                alt="Best Romantic Destinations - Dreamy travel experiences for couples on LoveVerse"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition duration-1000"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-12 text-white">
              <span className="inline-block uppercase tracking-[0.35em] text-[9px] sm:text-xs">
                Featured Collection
              </span>

              <h3 className="mt-2 sm:mt-5 text-[20px] sm:text-[40px] lg:text-[52px] font-serif">
                Best Romantic Destinations
              </h3>

              <p className="mt-2 sm:mt-5 max-w-xl text-white/90 text-[11px] sm:text-base lg:text-lg line-clamp-2 sm:line-clamp-none">
                Explore breathtaking destinations where romance,
                adventure and unforgettable memories come together.
              </p>

              <div className="mt-3 sm:mt-8 flex items-center gap-2 text-[11px] sm:text-base">
                Explore Collection
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </div>
          </Link>

          <div className="flex flex-col gap-4 sm:gap-8">

            <Link
              href="/travel/best-proposal-destinations"
              className="bg-white rounded-[20px] sm:rounded-[36px] p-4 sm:p-10 shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
            >
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Most Popular
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Best Proposal Destinations
              </h3>

              <p className="mt-2 sm:mt-4 text-[11px] sm:text-base text-slate-600 line-clamp-2 sm:line-clamp-none">
                Extraordinary places to ask the most important question.
              </p>
            </Link>

            <Link
              href="/travel/best-honeymoon-destinations"
              className="bg-white rounded-[20px] sm:rounded-[36px] p-4 sm:p-10 shadow-[0_20px_50px_rgba(15,23,42,0.08)]"
            >
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Luxury Escapes
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Best Honeymoon Destinations
              </h3>

              <p className="mt-2 sm:mt-4 text-[11px] sm:text-base text-slate-600 line-clamp-2 sm:line-clamp-none">
                Luxury destinations designed for unforgettable beginnings.
              </p>
            </Link>

          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 mt-4 sm:mt-8">

          {destinations.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="bg-white rounded-[20px] sm:rounded-[32px] p-4 sm:p-8 shadow-[0_10px_40px_rgba(15,23,42,0.06)] hover:-translate-y-1 transition"
              >
                <Icon className="w-5 h-5 sm:w-8 sm:h-8 text-[#D16D8A]" />

                <h3 className="mt-3 sm:mt-5 text-lg sm:text-3xl font-serif text-[#09122C]">
                  {item.title}
                </h3>

                <p className="mt-2 sm:mt-4 text-[10px] sm:text-base text-slate-600 line-clamp-2 sm:line-clamp-none">
                  {item.description}
                </p>

                <div className="mt-3 sm:mt-6 flex items-center gap-2 text-[11px] sm:text-base">
                  Explore
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}