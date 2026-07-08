"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";

interface FeaturedStoryProps {
  story: any;
}

export default function FeaturedStory({ story }: FeaturedStoryProps) {
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* LABEL */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Editor's Pick
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-10 sm:gap-12 lg:gap-16 mt-8 items-center">
          {/* IMAGE */}
          <div className="relative h-[350px] sm:h-[450px] lg:h-[500px] overflow-hidden">
            <SmartImage
              src={story.image}
              alt={story.title}
              className="object-cover"
              priority
              variant="hero"
            />
          </div>

          {/* CONTENT */}
          <div>
            <h2
              className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.02em] font-black"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Story That Touched
              <span className="block text-[#B76E79]">Thousands Of Hearts</span>
            </h2>

            <p className="text-[#5A5552] text-[15px] sm:text-[16px] leading-[1.8] mt-6 font-[Poppins] font-light max-w-[450px]">
              {story.excerpt}
            </p>

            <div className="mt-8">
              <Link
                href={`/love-stories/${story.slug}`}
                className="inline-flex items-center gap-3 text-[#171717] font-bold tracking-[0.12em] uppercase text-[11px] font-[Poppins] group"
              >
                Read Story →
                <span className="block h-px w-0 group-hover:w-12 bg-[#171717] transition-all duration-500" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}