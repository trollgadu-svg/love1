"use client";

import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  Clock3,
  Heart,
} from "lucide-react";

export default function StoryCard({
  story,
}: {
  story: any;
}) {

  return (
    <Link
      href={`/love-stories/${story.slug}`}
      className="group block"
    >

<div className="relative overflow-hidden rounded-3xl sm:rounded-4xl lg:rounded-[42px] border border-white/60 bg-white/80 backdrop-blur-2xl shadow-[0_25px_90px_rgba(255,105,180,0.08)] hover:-translate-y-2 transition-all duration-700">
        {/* IMAGE */}
        <div className="relative h-65 sm:h-85 lg:h-105 overflow-hidden">

          <SmartImage
            src={story.image}
            alt={story.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-1800"
          />

          <div className="absolute inset-0 bg-linear-to-t from-[#09122C]/90 via-[#09122C]/20 to-transparent" />

          {/* CATEGORY */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6">

  <div className="px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/15 backdrop-blur-xl border border-white/10 text-white text-[9px] sm:text-[11px] font-black tracking-[0.12em] uppercase whitespace-nowrap">
    {story.category}
  </div>

</div>

          {/* CONTENT */}
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 lg:p-10">

            <h3 className="text-white text-[24px] sm:text-[34px] lg:text-[48px] leading-none tracking-[-1px] sm:tracking-[-2px] font-black mb-4 sm:mb-6"
  style={{
    fontFamily: "'Playfair Display', serif",
  }}
>{story.title}</h3>

            <p className="text-white/80 text-[22px] leading-[1.8] mb-8"
              style={{
                fontFamily:
                  "'Cormorant Garamond', serif",
              }}
            >

              {story.excerpt}

            </p>

            {/* STATS */}
           <div className="flex flex-wrap items-center gap-4 sm:gap-6">

              <div className="flex items-center gap-2 text-white/70">

                <Clock3 className="w-4 h-4" />

                <span
  className="text-[10px] sm:text-sm font-bold tracking-[0.08em] uppercase"
>
                  {story.readingTime}
                </span>

              </div>

              <div className="flex items-center gap-2 text-white/70">

                <Heart className="w-4 h-4 fill-current" />

                <span className="text-sm font-bold tracking-[0.08em] uppercase">

                  {story.category}

                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </Link>
  );
}