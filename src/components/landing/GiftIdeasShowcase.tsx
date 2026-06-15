"use client";

import Image from "next/image";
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
    <section className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="text-center max-w-7xl mx-auto mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[10px] sm:text-xs uppercase tracking-[0.3em]">
            <Gift className="w-3 h-3" />
            Gift Guides
          </span>

          <h2 className="mt-6 sm:mt-8 text-[26px] sm:text-[38px] lg:text-[54px] xl:text-[62px] font-serif leading-tight bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Thoughtful Gifts
            <br />
            For Every Chapter Of Love
          </h2>

          <p className="mt-5 sm:mt-8 text-[15px] sm:text-lg text-slate-600 leading-relaxed">
            Discover meaningful gift ideas curated for anniversaries,
            proposals, weddings and life's most romantic milestones.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">

          <Link
            href="/gifts/luxury-romantic-gifts"
            className="lg:col-span-2 relative overflow-hidden rounded-[28px] sm:rounded-[40px] min-h-[400px] sm:min-h-[620px] group"
          >
            <div className="absolute inset-0">
              <Image
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780856927/nina-mercado-CnrDuY0tFrg-unsplash_mw0tne.jpg"
                alt="Luxury Romantic Gifts - Thoughtful gift ideas for couples on LoveVerse"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition duration-1000"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 text-white">
              <span className="inline-block uppercase tracking-[0.35em] text-[10px] sm:text-xs">
                Featured Collection
              </span>

              <h3 className="mt-3 sm:mt-5 text-[28px] sm:text-[40px] lg:text-[52px] font-serif">
                Luxury Romantic Gifts
              </h3>

              <p className="mt-3 sm:mt-5 max-w-xl text-white/90 text-sm sm:text-base lg:text-lg">
                Extraordinary gifts designed to create unforgettable
                moments and lasting memories.
              </p>
            </div>
          </Link>

          <div className="flex flex-col gap-6 sm:gap-8">

            <Link
              href="/gifts/gifts-for-girlfriend"
              className="bg-[#faf8f7] rounded-[28px] sm:rounded-[36px] p-6 sm:p-10"
            >
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                For Her
              </span>

              <h3 className="mt-3 sm:mt-4 text-[28px] sm:text-4xl font-serif text-[#09122C]">
                Gifts For Girlfriend
              </h3>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600">
                Elegant surprises she'll treasure forever.
              </p>
            </Link>

            <Link
              href="/gifts/gifts-for-boyfriend"
              className="bg-[#faf8f7] rounded-[28px] sm:rounded-[36px] p-6 sm:p-10"
            >
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                For Him
              </span>

              <h3 className="mt-3 sm:mt-4 text-[28px] sm:text-4xl font-serif text-[#09122C]">
                Gifts For Boyfriend
              </h3>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600">
                Meaningful gifts designed to create lasting memories.
              </p>
            </Link>

          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-6 sm:mt-8">

          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="bg-[#faf8f7] rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 hover:-translate-y-1 transition"
              >
                <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#D16D8A]" />

                <h3 className="mt-4 sm:mt-5 text-xl sm:text-2xl font-serif text-[#09122C]">
                  {item.title}
                </h3>

                <div className="mt-3 sm:mt-4 flex items-center gap-2 text-xs sm:text-sm">
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}