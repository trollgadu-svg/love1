"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Sparkles,
  Globe,
  BookHeart,
  GraduationCap,
  HeartHandshake,
  HeartCrack,
} from "lucide-react";

const storyCategories = [
  {
    title: "Romantic Stories",
    href: "/love-stories/romantic-love-stories",
    icon: Heart,
    description: "Beautiful stories filled with passion and unforgettable moments.",
  },
  {
    title: "Proposal Stories",
    href: "/love-stories/proposal-stories",
    icon: Sparkles,
    description: "Real proposal journeys that changed lives forever.",
  },
  {
    title: "Soulmate Stories",
    href: "/love-stories/soulmate-stories",
    icon: HeartHandshake,
    description: "When two people find the person they were meant to meet.",
  },
  {
    title: "Long Distance",
    href: "/love-stories/long-distance-love-stories",
    icon: Globe,
    description: "Love that survived miles, borders and time zones.",
  },
  {
    title: "College Love",
    href: "/love-stories/college-love-stories",
    icon: GraduationCap,
    description: "Young love stories that turned into forever.",
  },
  {
    title: "Heartbreak Stories",
    href: "/love-stories/heartbreak-stories",
    icon: HeartCrack,
    description: "Lessons, healing and growth through love.",
  },
];

export default function LoveStoriesSection() {
  return (
    <section className="py-20 sm:py-28 lg:py-36 bg-[#faf8f7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center max-w-7xl mx-auto">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#F7D7E1] text-[#D16D8A] text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium">
            <BookHeart className="w-3 h-3" />
            Stories Of Love
          </div>

          <h2 className="mt-6 sm:mt-8 text-[30px] sm:text-[48px] lg:text-[64px] xl:text-[62px] font-serif leading-tight bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
            Stories That Made
            <br />
            Forever Possible
          </h2>

          <p className="mt-5 sm:mt-8 text-[14px] sm:text-lg text-slate-600 leading-relaxed max-w-7xl mx-auto">
            Real journeys, unforgettable proposals, soulmates who found
            each other and stories that prove love is still the greatest
            adventure of all.
          </p>

        </div>

        {/* Luxury Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-14 mb-12 sm:mb-20">

          <div className="bg-white rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 text-center shadow-sm">
            <p className="text-2xl sm:text-3xl font-serif text-[#B76E79]">
              10K+
            </p>
            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
              Love Stories Shared
            </p>
          </div>

          <div className="bg-white rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 text-center shadow-sm">
            <p className="text-2xl sm:text-3xl font-serif text-[#B76E79]">
              500+
            </p>
            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
              Proposal Journeys
            </p>
          </div>

          <div className="bg-white rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 text-center shadow-sm">
            <p className="text-2xl sm:text-3xl font-serif text-[#B76E79]">
              120+
            </p>
            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
              Countries
            </p>
          </div>

          <div className="bg-white rounded-[20px] sm:rounded-[28px] p-4 sm:p-6 text-center shadow-sm">
            <p className="text-2xl sm:text-3xl font-serif text-[#B76E79]">
              Millions
            </p>
            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-slate-600">
              Inspired Readers
            </p>
          </div>

        </div>

        {/* Featured Layout */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">

          {/* Featured Story */}
          <Link
            href="/love-stories/real-love-stories"
            className="lg:col-span-2 relative overflow-hidden rounded-[28px] sm:rounded-[40px] min-h-[400px] sm:min-h-[550px] lg:min-h-[650px] group"
          >
            <div className="absolute inset-0">
              <Image
                src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780859181/debby-hudson-DR31squbFoA-unsplash_mlxg10.jpg"
                alt="Featured Love Story - Real couples sharing their romantic journey on LoveVerse"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition duration-1000"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 lg:p-12 text-white">
              <span className="inline-block uppercase tracking-[0.35em] text-[10px] sm:text-xs">
                Featured Story
              </span>

              <h3 className="mt-3 sm:mt-5 text-[28px] sm:text-[40px] lg:text-[52px] font-serif leading-tight">
                The Proposal She
                Never Saw Coming
              </h3>

              <p className="mt-3 sm:mt-5 text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl">
                A breathtaking journey of friendship, distance,
                sacrifice and a proposal that changed everything.
              </p>

              <div className="mt-5 sm:mt-8 flex items-center gap-2 text-sm sm:text-base">
                Read Story
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          {/* Editorial Cards */}
          <div className="flex flex-col gap-4 sm:gap-6">

            <Link
              href="/love-stories/proposal-stories"
              className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:-translate-y-1 transition"
            >
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Featured Category
              </span>

              <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-serif text-[#09122C]">
                Proposal Stories
              </h3>

              <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-600">
                Extraordinary moments that became unforgettable memories.
              </p>
            </Link>

            <Link
              href="/love-stories/soulmate-stories"
              className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:-translate-y-1 transition"
            >
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Most Loved
              </span>

              <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-serif text-[#09122C]">
                Soulmate Stories
              </h3>

              <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-600">
                Real stories of people finding the one they were meant to meet.
              </p>
            </Link>

            <Link
              href="/love-stories/long-distance-love-stories"
              className="bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:-translate-y-1 transition"
            >
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#D16D8A]">
                Worldwide Love
              </span>

              <h3 className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-serif text-[#09122C]">
                Long Distance Stories
              </h3>

              <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-600">
                Inspiring journeys of couples who overcame distance.
              </p>
            </Link>

          </div>

        </div>

        {/* Story Categories */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">

          {storyCategories.map((story) => {
            const Icon = story.icon;

            return (
              <Link
                key={story.title}
                href={story.href}
                className="group bg-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 shadow-sm hover:-translate-y-1 transition"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FFF5F8] flex items-center justify-center">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#D16D8A]" />
                </div>

                <h3 className="mt-4 sm:mt-6 text-2xl sm:text-3xl font-serif text-[#09122C]">
                  {story.title}
                </h3>

                <p className="mt-2 sm:mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {story.description}
                </p>

                <div className="mt-4 sm:mt-6 flex items-center gap-2 text-[#09122C] text-sm sm:text-base">
                  Explore Stories
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quote Banner */}
        <div className="mt-8 sm:mt-12 bg-gradient-to-r from-[#FFF5F8] via-white to-[#FFF5F8] rounded-[28px] sm:rounded-[40px] p-6 sm:p-12 text-center border border-[#F7D7E1]">
          <p className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#B76E79] leading-relaxed max-w-7xl mx-auto">
            &ldquo;Every love story is beautiful,
            but some become unforgettable.&rdquo;
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-20">
          <Link
            href="/love-stories"
            className="inline-flex items-center gap-3 px-6 sm:px-8 h-12 sm:h-14 rounded-full bg-[#09122C] text-white text-sm sm:text-base font-medium hover:scale-105 transition"
          >
            Explore All Love Stories
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}