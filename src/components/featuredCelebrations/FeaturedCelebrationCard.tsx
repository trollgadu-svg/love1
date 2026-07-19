"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import { Heart, Diamond, Sparkles, Star, Play, Crown, BadgeCheck, Eye, Globe, Clock, Quote, CalendarDays } from "lucide-react";
import type { FeaturedCelebration } from "@/data/featuredMoments";
import { useCountdown } from "@/hooks/useCountdown";

interface FeaturedCelebrationCardProps {
  celebration: FeaturedCelebration;
  onView: (celebration: FeaturedCelebration) => void;
}

const typeConfig: Record<string, { icon: React.ReactNode; label: string; gradient: string; badgeBg: string; accent: string; ribbon: string }> = {
  Proposal: {
    icon: <Heart className="w-3.5 h-3.5 fill-current" />,
    label: "PROPOSAL",
    gradient: "from-rose-400/30 via-pink-300/20 to-rose-200/10",
    badgeBg: "bg-gradient-to-r from-rose-600 to-pink-500",
    accent: "text-rose-500",
    ribbon: "bg-gradient-to-r from-rose-500 to-pink-500",
  },
  Anniversary: {
    icon: <Diamond className="w-3.5 h-3.5" />,
    label: "ANNIVERSARY",
    gradient: "from-amber-400/30 via-yellow-200/20 to-amber-100/10",
    badgeBg: "bg-gradient-to-r from-amber-500 to-yellow-500",
    accent: "text-amber-500",
    ribbon: "bg-gradient-to-r from-amber-500 to-yellow-400",
  },
  Birthday: {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    label: "BIRTHDAY",
    gradient: "from-fuchsia-400/30 via-pink-200/20 to-fuchsia-100/10",
    badgeBg: "bg-gradient-to-r from-fuchsia-500 to-pink-500",
    accent: "text-fuchsia-500",
    ribbon: "bg-gradient-to-r from-fuchsia-500 to-pink-500",
  },
  "Love Dedication": {
    icon: <Crown className="w-3.5 h-3.5" />,
    label: "LOVE DEDICATION",
    gradient: "from-sky-400/30 via-blue-200/20 to-sky-100/10",
    badgeBg: "bg-gradient-to-r from-sky-500 to-blue-500",
    accent: "text-sky-500",
    ribbon: "bg-gradient-to-r from-sky-500 to-blue-500",
  },
  Engagement: {
    icon: <Diamond className="w-3.5 h-3.5" />,
    label: "ENGAGEMENT",
    gradient: "from-violet-400/30 via-purple-200/20 to-violet-100/10",
    badgeBg: "bg-gradient-to-r from-violet-500 to-purple-500",
    accent: "text-violet-500",
    ribbon: "bg-gradient-to-r from-violet-500 to-purple-500",
  },
};

function getCountdownLabel(celebration: FeaturedCelebration): string {
  const now = new Date();
  const target = new Date(celebration.featuredUntil);
  const diffMs = target.getTime() - now.getTime();
  
  if (diffMs <= 0) return "Featured Ended";
  
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  
  if (days > 0 && hours > 0) {
    return `${days} Days Remaining`;
  } else if (hours > 0) {
    return `${hours} Hours Left`;
  }
  return "Ending Soon";
}

function getFeaturedUntilLabel(celebration: FeaturedCelebration): string {
  const target = new Date(celebration.featuredUntil);
  const month = target.toLocaleString("en-US", { month: "long" });
  const day = target.getDate();
  return `Featured Until ${month} ${day}`;
}

export default function FeaturedCelebrationCard({ celebration, onView }: FeaturedCelebrationCardProps) {
  const config = typeConfig[celebration.type] || typeConfig.Proposal;
  const countdown = useCountdown(celebration.featuredUntil);
  const countdownLabel = getCountdownLabel(celebration);

  return (
    <div className="group relative w-full">
      {/* Premium Billboard Card */}
      <div className="relative overflow-hidden rounded-[32px] bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_20px_80px_-12px_rgba(255,105,180,0.15)] transition-all duration-500 hover:shadow-[0_40px_120px_-12px_rgba(255,105,180,0.35)] hover:-translate-y-1.5 hover:border-rose-300/80">

        {/* Hover Glow Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-rose-400/0 via-pink-400/0 to-amber-400/0 group-hover:from-rose-400/10 group-hover:via-pink-400/10 group-hover:to-amber-400/10 blur-2xl transition-all duration-500 rounded-[32px] -z-10" />

        {/* Gold/Rose Accent Border Top */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-rose-300 via-pink-400 to-amber-300 z-30" />

        {/* Luxury Card Border - subtle gold */}
        <div className="absolute inset-0 rounded-[32px] border border-amber-200/20 pointer-events-none z-20" />

        {/* Image Container - preserves full image visibility, no cropping */}
        <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[450px] overflow-hidden rounded-t-[32px] m-0 bg-[#f8f6f4] flex items-center justify-center">
          <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-50 z-10`} />

          <SmartImage
            src={celebration.coverImage}
            alt={celebration.title}
            fill
            className="object-contain p-0 transition-all duration-700"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Glassmorphism Overlay - Bottom gradient for readability */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-10" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/40 via-black/20 to-transparent z-10" />

          {/* ===== RIBBON STYLE: Featured On LoveVerse ===== */}
          {celebration.featuredOnLoveVerse && (
            <div className="absolute -left-[2px] top-8 z-20">
              <div className={`relative ${config.ribbon} px-4 py-1.5 pr-5 shadow-lg`}>
                <span className="text-white text-[9px] sm:text-[10px] font-black tracking-[0.12em] whitespace-nowrap">
                  ★ FEATURED ON LOVEVERSE
                </span>
                {/* Ribbon tail */}
                <div className="absolute right-[-10px] top-0 border-l-[10px] border-t-[14px] border-b-[14px] border-transparent"
                  style={{ borderLeftColor: celebration.type === "Proposal" ? '#e11d48' : celebration.type === "Anniversary" ? '#d97706' : '#d946ef' }}
                />
              </div>
            </div>
          )}

          {/* Premium Badges - Top Right */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex flex-col gap-2">
            {/* Premium Placement */}
            {celebration.premiumPlacement && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-amber-500/90 to-rose-500/90 backdrop-blur-xl border border-amber-400/50 shadow-lg self-end">
                <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                <span className="text-[8px] sm:text-[10px] font-black tracking-[0.08em] text-white whitespace-nowrap">
                  PREMIUM PLACEMENT
                </span>
              </div>
            )}

            {/* Verified Celebration */}
            {celebration.verifiedCelebration && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-sky-500/90 backdrop-blur-xl border border-sky-400/50 shadow-lg self-end">
                <BadgeCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                <span className="text-[8px] sm:text-[10px] font-black tracking-[0.08em] text-white whitespace-nowrap">
                  VERIFIED CELEBRATION
                </span>
              </div>
            )}

            {/* Live Now */}
            {celebration.liveNow && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-rose-500/90 backdrop-blur-xl border border-rose-400/50 shadow-lg self-end">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white animate-pulse" />
                <span className="text-[8px] sm:text-[10px] font-black tracking-[0.08em] text-white whitespace-nowrap">
                  LIVE NOW
                </span>
              </div>
            )}
          </div>

          {/* ===== COUNTDOWN BADGE - Bottom Left ===== */}
          <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-20">
            <div className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/60 backdrop-blur-xl border border-white/20 shadow-lg">
              <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300" />
              <span className="text-[9px] sm:text-[10px] font-black tracking-[0.05em] text-white">
                {countdown.isExpired ? "Featured Ended" : countdownLabel}
              </span>
            </div>
          </div>

          {/* Audience - Bottom Right */}
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/10">
              <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white/80" />
              <span className="text-[8px] sm:text-[10px] text-white/80 font-medium">{celebration.audience}</span>
            </div>
          </div>

          {/* Play Button Overlay for videos */}
          {celebration.videos.length > 0 && (
            <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-2xl">
                <Play className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500 ml-0.5" />
              </div>
            </div>
          )}
        </div>

        {/* ===== CONTENT AREA ===== */}
        <div className="px-5 sm:px-7 pb-6 sm:pb-8 pt-5 sm:pt-6">

          {/* Celebration Type Badge */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className={`${config.badgeBg} px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg`}>
              <span className="text-white text-[9px] sm:text-[10px] font-black tracking-[0.12em] flex items-center gap-1">
                {config.icon} {config.label}
              </span>
            </div>
            <span className="text-[#9CA3AF] text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
              {celebration.duration}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-[#09122C] text-xl sm:text-2xl lg:text-3xl font-black tracking-[-0.03em] leading-[1.1] mb-3">
            {celebration.title}
          </h3>

          {/* ===== DEDICATION SECTION ===== */}
          <div className="mb-4 sm:mb-5 p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-amber-50/60 to-rose-50/60 border border-amber-100/40">
            <div className="flex items-start gap-2">
              <Quote className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[#5d6472] text-[11px] sm:text-xs leading-relaxed italic font-medium line-clamp-2">
                  &ldquo;{celebration.dedicationMessage}&rdquo;
                </p>
                <div className="flex items-center gap-1.5 mt-1.5 text-[10px] sm:text-xs font-medium">
                  {celebration.dedicationType === "Dedicated To" && (
                    <>
                      <span className="text-rose-500 font-bold">From {celebration.fromName}</span>
                      <span className="text-[#9CA3AF]">→</span>
                      <span className="text-rose-500 font-bold">To {celebration.toName} ❤️</span>
                      <span className="text-[#9CA3AF] ml-1 text-[9px]">Dedicated To Someone Special</span>
                    </>
                  )}
                  {celebration.dedicationType === "From" && (
                    <>
                      <span className="text-rose-500 font-bold">From {celebration.fromName}</span>
                      <span className="text-[#9CA3AF]">→</span>
                      <span className="text-rose-500 font-bold">To {celebration.toName} ❤️</span>
                    </>
                  )}
                  {celebration.dedicationType === "To" && (
                    <>
                      <span className="text-rose-500 font-bold">To {celebration.toName} ❤️</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators Row */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-500" />
              <span className="text-[10px] sm:text-xs text-emerald-600 font-semibold">{celebration.audience}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-[10px] sm:text-xs text-amber-600 font-semibold">{celebration.celebrationTag}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CalendarDays className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-400" />
              <span className="text-[10px] sm:text-xs text-rose-600 font-semibold">{getFeaturedUntilLabel(celebration)}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#5d6472] text-sm sm:text-base leading-[1.7] mb-5 sm:mb-6 line-clamp-2">
            {celebration.description}
          </p>

          {/* View Celebration Button */}
          <button
            onClick={() => onView(celebration)}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs sm:text-sm font-black uppercase tracking-[0.12em] transition-all duration-300 hover:from-rose-600 hover:to-pink-600 hover:scale-[1.02] shadow-[0_8px_32px_-6px_rgba(225,29,72,0.3)] w-full sm:w-auto justify-center"
          >
            <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            View Celebration
          </button>
        </div>
      </div>
    </div>
  );
}

