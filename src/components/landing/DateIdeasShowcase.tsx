"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Sparkles,
  Plane,
  Home,
  Snowflake,
  Waves,
} from "lucide-react";

const dateIdeas = [
  {
    title: "Romantic Date Ideas",
    description:
      "Timeless experiences designed to deepen connection and create unforgettable memories.",
    href: "/date-ideas/romantic-date-ideas",
    icon: Heart,
  },
  {
    title: "Beach Date Ideas",
    description:
      "Sunset walks, seaside picnics and dreamy coastal adventures.",
    href: "/date-ideas/beach-date-ideas",
    icon: Waves,
  },
  {
    title: "Winter Date Ideas",
    description:
      "Cozy escapes, snowy adventures and magical seasonal moments.",
    href: "/date-ideas/winter-date-ideas",
    icon: Snowflake,
  },
  {
    title: "At Home Date Ideas",
    description:
      "Romantic experiences that transform ordinary evenings into cherished memories.",
    href: "/date-ideas/at-home-date-ideas",
    icon: Home,
  },
  {
    title: "Long Distance Date Ideas",
    description:
      "Creative ways to stay connected no matter how many miles separate you.",
    href: "/date-ideas/long-distance-date-ideas",
    icon: Plane,
  },
];

export default function DateIdeasShowcase() {
  return (
    <section className="py-10 sm:py-14 lg:py-16 bg-[#faf8f7] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center max-w-6xl mx-auto mb-10 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white border border-slate-200 text-[#A67C52] text-[9px] sm:text-xs uppercase tracking-[0.3em] font-medium">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            Curated Experiences
          </span>

          <h2 className="mt-4 sm:mt-8 text-[32px] sm:text-[38px] lg:text-[54px] xl:text-[62px] font-serif leading-tight bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Date Ideas Designed
            <br />
            For Every Love Story
          </h2>

          <p className="mt-3 sm:mt-8 text-[12px] sm:text-lg text-slate-600 leading-relaxed">
            Whether you are planning a first date, celebrating an anniversary,
            enjoying a romantic getaway or creating memories from home,
            discover thoughtfully curated experiences crafted to bring you
            closer together.
          </p>
        </div>

        {/* Featured Layout */}
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8">

          {/* Luxury Featured */}
          <Link
            href="/date-ideas/luxury-date-ideas"
            className="lg:col-span-2 relative overflow-hidden rounded-[20px] sm:rounded-[40px] min-h-[280px] sm:min-h-[600px] group"
          >
            <div className="absolute inset-0">
              <SmartImage
                src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2000"
                alt="Luxury Date Ideas - Romantic experiences for couples on LoveVerse"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition duration-1000"
                variant="hero"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-10 lg:p-14 text-white">
              <span className="inline-block text-[9px] sm:text-xs uppercase tracking-[0.4em]">
                Featured Collection
              </span>

              <h3 className="mt-2 sm:mt-5 text-[20px] sm:text-[48px] lg:text-[60px] font-serif">
                Luxury Date Ideas
              </h3>

              <p className="mt-2 sm:mt-5 max-w-xl text-white/85 text-[11px] sm:text-base lg:text-lg leading-relaxed line-clamp-2 sm:line-clamp-none">
                Discover extraordinary experiences including private yacht
                evenings, rooftop dining, luxury escapes, fine dining,
                helicopter adventures and unforgettable romantic celebrations.
              </p>

              <div className="mt-3 sm:mt-8 inline-flex items-center gap-3 text-[9px] sm:text-sm uppercase tracking-[0.2em]">
                Explore Collection
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </div>
          </Link>

          {/* Side Cards */}
          <div className="flex flex-col gap-4 sm:gap-8">

            <Link
              href="/date-ideas/first-date-ideas"
              className="group bg-white rounded-[20px] sm:rounded-[36px] p-4 sm:p-10 shadow-[0_20px_50px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition"
            >
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#A67C52]">
                First Impressions
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                First Date Ideas
              </h3>

              <p className="mt-2 sm:mt-5 text-[11px] sm:text-base text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-none">
                Thoughtful experiences designed to spark conversation,
                chemistry and meaningful connections.
              </p>

              <div className="mt-3 sm:mt-8 flex items-center gap-2 text-[#09122C] font-medium text-[11px] sm:text-base">
                Explore
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </Link>

            <Link
              href="/date-ideas/anniversary-date-ideas"
              className="group bg-white rounded-[20px] sm:rounded-[36px] p-4 sm:p-10 shadow-[0_20px_50px_rgba(15,23,42,0.08)] hover:-translate-y-1 transition"
            >
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#A67C52]">
                Milestones
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Anniversary Ideas
              </h3>

              <p className="mt-2 sm:mt-5 text-[11px] sm:text-base text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-none">
                Celebrate your journey together with romantic moments worthy
                of your most treasured memories.
              </p>

              <div className="mt-3 sm:mt-8 flex items-center gap-2 text-[#09122C] font-medium text-[11px] sm:text-base">
                Explore
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </Link>

          </div>
        </div>

        {/* Secondary Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-6 mt-4 sm:mt-10">

          {dateIdeas.map((idea) => {
            const Icon = idea.icon;

            return (
              <Link
                key={idea.title}
                href={idea.href}
                className="group bg-white rounded-[16px] sm:rounded-[32px] p-3 sm:p-8 shadow-[0_10px_40px_rgba(15,23,42,0.06)] hover:-translate-y-1 transition"
              >
                <div className="w-9 h-9 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#faf8f7] flex items-center justify-center">
                  <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-[#09122C]" />
                </div>

                <h3 className="mt-2 sm:mt-6 text-[11px] sm:text-2xl font-serif text-[#09122C] leading-snug">
                  {idea.title}
                </h3>

                <p className="mt-1 sm:mt-4 text-[10px] sm:text-sm text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {idea.description}
                </p>

                <div className="mt-2 sm:mt-6 flex items-center gap-1 sm:gap-2 text-[9px] sm:text-sm font-medium text-[#09122C]">
                  Read Guide
                  <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-20 text-center">
          <Link
            href="/date-ideas"
            className="inline-flex items-center gap-3 px-5 sm:px-8 h-10 sm:h-14 rounded-full bg-[#09122C] text-white text-[12px] sm:text-base font-medium hover:scale-105 transition"
          >
            Explore All Date Ideas
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}