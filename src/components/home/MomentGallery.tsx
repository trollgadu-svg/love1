"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import type { FeaturedCelebration } from "@/data/featuredMoments";

interface MomentGalleryProps {
  moments: FeaturedCelebration[];
  onSelect: (moment: FeaturedCelebration) => void;
}

export default function MomentGallery({ moments, onSelect }: MomentGalleryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
      {moments.map((moment) => (
        <button
          key={moment.id}
          onClick={() => onSelect(moment)}
          className="w-full text-left group"
        >
          <div className="relative overflow-hidden rounded-[24px] bg-white/50 backdrop-blur-[20px] border border-white/60 shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all duration-500 hover:shadow-[0_30px_80px_rgba(0,0,0,0.1)] hover:-translate-y-0.5">
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[20px] m-2 bg-[#f8f6f4]">
              <Image
                src={moment.coverImage}
                alt={moment.title}
                fill
                className="object-contain transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="px-4 pb-4 -mt-1">
              <h4 className="text-[#09122C] text-base font-bold tracking-[-0.02em] truncate">
                {moment.title}
              </h4>
              <p className="text-pink-500 text-xs font-semibold mt-0.5 truncate">
                {moment.couple}
              </p>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}