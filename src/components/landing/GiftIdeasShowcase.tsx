"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import {
  ArrowRight,
  Gift,
  Heart,
  Gem,
  Sparkles,
  Plane,
  Flower2,
  Diamond,
} from "lucide-react";

const categories = [
  {
    title: "Anniversary Gifts",
    href: "/gifts/anniversary-gifts",
    icon: Heart,
  },
  {
    title: "Proposal Gifts",
    href: "/gifts/proposal-gifts",
    icon: Diamond,
  },
  {
    title: "Wedding Gifts",
    href: "/gifts/wedding-gifts",
    icon: Gift,
  },
  {
    title: "Valentine's Gifts",
    href: "/gifts/valentines-day-gifts",
    icon: Flower2,
  },
  {
    title: "Personalized Gifts",
    href: "/gifts/personalized-romantic-gifts",
    icon: Sparkles,
  },
  {
    title: "Experience Gifts",
    href: "/gifts/experience-gifts-for-couples",
    icon: Plane,
  },
  {
    title: "Soulmate Gifts",
    href: "/gifts/soulmate-gifts",
    icon: Heart,
  },
  {
    title: "Surprise Boxes",
    href: "/gifts/romantic-surprise-box-ideas",
    icon: Gift,
  },
];

export default function GiftIdeasShowcase() {
  return (
    <section className="py-14 sm:py-28 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="text-center max-w-7xl mx-auto mb-10 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em]">
            <Gift className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            Gift Guides
          </span>

          <h2 className="mt-4 sm:mt-8 text-[32px] sm:text-[38px] lg:text-[54px] xl:text-[62px] font-serif leading-tight bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Thoughtful Gifts
            <br />
            For Every Chapter Of Love
          </h2>

          <p className="mt-3 sm:mt-8 text-[12px] sm:text-lg text-slate-600 leading-relaxed px-2 sm:px-0">
            Discover meaningful gift ideas curated for anniversaries,
            proposals, weddings and life's most romantic milestones.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8">

          <Link
            href="/gifts/luxury-romantic-gifts"
            className="lg:col-span-2 relative overflow-hidden rounded-[20px] sm:rounded-[40px] min-h-[280px] sm:min-h-[620px] group"
          >
            <div className="absolute inset-0">
              <SmartImage
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780856927/nina-mercado-CnrDuY0tFrg-unsplash_mw0tne.jpg"
                alt="Luxury Romantic Gifts - Thoughtful gift ideas for couples on LoveVerse"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition duration-1000"
                variant="hero"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-12 text-white">
              <span className="inline-block uppercase tracking-[0.35em] text-[9px] sm:text-xs">
                Featured Collection
              </span>

              <h3 className="mt-2 sm:mt-5 text-[20px] sm:text-[40px] lg:text-[52px] font-serif">
                Luxury Romantic Gifts
              </h3>

              <p className="mt-2 sm:mt-5 max-w-xl text-white/90 text-[11px] sm:text-base lg:text-lg line-clamp-2 sm:line-clamp-none">
                Extraordinary gifts designed to create unforgettable
                moments and lasting memories.
              </p>
            </div>
          </Link>

          <div className="flex flex-col gap-4 sm:gap-8">

            <Link
              href="/gifts/gifts-for-girlfriend"
              className="bg-[#faf8f7] rounded-[20px] sm:rounded-[36px] p-4 sm:p-10"
            >
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                For Her
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Gifts For Girlfriend
              </h3>

              <p className="mt-2 sm:mt-4 text-[11px] sm:text-base text-slate-600 line-clamp-2 sm:line-clamp-none">
                Elegant surprises she'll treasure forever.
              </p>
            </Link>

            <Link
              href="/gifts/gifts-for-boyfriend"
              className="bg-[#faf8f7] rounded-[20px] sm:rounded-[36px] p-4 sm:p-10"
            >
              <span className="text-[9px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                For Him
              </span>

              <h3 className="mt-2 sm:mt-4 text-xl sm:text-4xl font-serif text-[#09122C]">
                Gifts For Boyfriend
              </h3>

              <p className="mt-2 sm:mt-4 text-[11px] sm:text-base text-slate-600 line-clamp-2 sm:line-clamp-none">
                Meaningful gifts designed to create lasting memories.
              </p>
            </Link>

          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-4 sm:mt-8">

          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="bg-[#faf8f7] rounded-[16px] sm:rounded-[32px] p-3 sm:p-8 hover:-translate-y-1 transition"
              >
                <Icon className="w-4 h-4 sm:w-8 sm:h-8 text-[#D16D8A]" />

                <h3 className="mt-2 sm:mt-5 text-[11px] sm:text-2xl font-serif text-[#09122C]">
                  {item.title}
                </h3>

                <div className="mt-2 sm:mt-4 flex items-center gap-1 sm:gap-2 text-[9px] sm:text-sm">
                  Explore
                  <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}