"use client";

import Image from "next/image";
import { Play, Heart, Diamond, Sparkles, Star } from "lucide-react";
import type { FeaturedCelebration } from "@/data/featuredMoments";

interface MomentHeroCardProps {
  moment: FeaturedCelebration;
  onViewStory: (moment: FeaturedCelebration) => void;
}

const typeConfig: Record<string, { icon: React.ReactNode; label: string; gradient: string; badgeBg: string; accent: string }> = {
  Proposal: {
    icon: <Heart className="w-3.5 h-3.5 fill-current" />,
    label: "PROPOSAL SPOTLIGHT",
    gradient: "from-rose-300/20 via-pink-200/20 to-rose-100/20",
    badgeBg: "bg-gradient-to-r from-rose-500 to-pink-500",
    accent: "text-rose-600",
  },
  Anniversary: {
    icon: <Diamond className="w-3.5 h-3.5" />,
    label: "ANNIVERSARY SPOTLIGHT",
    gradient: "from-purple-300/20 via-violet-200/20 to-purple-100/20",
    badgeBg: "bg-gradient-to-r from-purple-500 to-violet-500",
    accent: "text-purple-600",
  },
  Birthday: {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    label: "BIRTHDAY SPOTLIGHT",
    gradient: "from-amber-300/20 via-yellow-200/20 to-amber-100/20",
    badgeBg: "bg-gradient-to-r from-amber-500 to-yellow-500",
    accent: "text-amber-600",
  },
};

export default function MomentHeroCard({ moment, onViewStory }: MomentHeroCardProps) {
  const config = typeConfig[moment.type] || typeConfig.Proposal;

  return (
    <div className="group relative w-full">
      <div className="relative overflow-hidden rounded-[40px] bg-white/60 backdrop-blur-[30px] border border-white/70 shadow-[0_40px_120px_rgba(0,0,0,0.08)] transition-all duration-500 hover:shadow-[0_60px_180px_rgba(0,0,0,0.12)] hover:-translate-y-1">
        
        {/* Image Container */}
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[32px] m-3 sm:m-4 bg-[#f8f6f4]">
          <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-60 z-10`} />
          
          <Image
            src={moment.coverImage}
            alt={moment.title}
            fill
            className="object-contain transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            loading={moment.id === 1 ? "eager" : "lazy"}
          />

          {/* Premium Badge - Top Left */}
          <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20">
            <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white/50 shadow-lg">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-500 text-yellow-500" />
              <span className="text-[9px] sm:text-xs font-black tracking-[0.15em] text-[#09122C]">
                LOVEVERSE SPOTLIGHT
              </span>
            </div>
          </div>

          {/* Countdown - Top Right */}
          <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-20">
            <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/80 backdrop-blur-xl border border-white/50 shadow-lg">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-pink-500 animate-pulse" />
              <span className="text-[9px] sm:text-xs font-black tracking-[0.05em] text-[#09122C]">
                Featured Today · 23h Remaining
              </span>
            </div>
          </div>

          {/* Play Button Overlay for moments with videos */}
          {moment.videos.length > 0 && (
            <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-2xl">
                <Play className="w-6 h-6 sm:w-8 sm:h-8 text-pink-500 fill-pink-500 ml-0.5" />
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="px-4 sm:px-8 pb-6 sm:pb-10 -mt-2">
          
          {/* Type Badge */}
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            <div className={`${config.badgeBg} px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg`}>
              <span className="text-white text-[10px] sm:text-xs font-black tracking-[0.12em]">
                {config.icon} {config.label}
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-[#09122C] text-xl sm:text-3xl lg:text-4xl font-black tracking-[-0.03em] leading-[1.1] mb-2 sm:mb-3">
            {moment.title}
          </h3>

          {/* Couple */}
          <p className="text-pink-500 text-sm sm:text-lg font-bold mb-3 sm:mb-4">
            {moment.couple}
          </p>

          {/* Description */}
          <p className="text-[#5d6472] text-sm sm:text-base leading-[1.7] mb-5 sm:mb-7 line-clamp-2">
            {moment.description}
          </p>

          {/* View Story Button */}
          <button
            onClick={() => onViewStory(moment)}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#09122C] text-white text-xs sm:text-sm font-black uppercase tracking-[0.12em] transition-all duration-300 hover:bg-[#1a2a4a] hover:scale-[1.02] shadow-lg"
          >
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-pink-400 text-pink-400" />
            View Story
          </button>
        </div>
      </div>
    </div>
  );
}