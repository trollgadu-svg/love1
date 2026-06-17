"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, Heart, Diamond, Sparkles, Star, ChevronLeft, ChevronRight } from "lucide-react";
import type { FeaturedCelebration } from "@/data/featuredMoments";

interface MomentModalProps {
  moment: FeaturedCelebration | null;
  onClose: () => void;
}

const typeConfig: Record<string, { icon: React.ReactNode; label: string; bg: string; border: string }> = {
  Proposal: {
    icon: <Heart className="w-3.5 h-3.5 fill-current" />,
    label: "PROPOSAL SPOTLIGHT",
    bg: "from-rose-500 to-pink-500",
    border: "border-rose-200",
  },
  Anniversary: {
    icon: <Diamond className="w-3.5 h-3.5" />,
    label: "ANNIVERSARY SPOTLIGHT",
    bg: "from-purple-500 to-violet-500",
    border: "border-purple-200",
  },
  Birthday: {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    label: "BIRTHDAY SPOTLIGHT",
    bg: "from-amber-500 to-yellow-500",
    border: "border-amber-200",
  },
};

export default function MomentModal({ moment, onClose }: MomentModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (moment) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [moment, handleKeyDown]);

  if (!moment) return null;

  const config = typeConfig[moment.type] || typeConfig.Proposal;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

      {/* Modal */}
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-[40px] shadow-2xl border border-white/20 animate-in fade-in zoom-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-lg hover:bg-white transition-colors"
        >
          <X className="w-5 h-5 text-[#09122C]" />
        </button>

        {/* Hero Image */}
        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-[40px] bg-[#f8f6f4]">
          <div className={`absolute inset-0 bg-gradient-to-br ${config.bg} opacity-20 z-10`} />
          <Image
            src={moment.coverImage}
            alt={moment.title}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />

          {/* Premium Badge */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-xl border border-white/50 shadow-lg">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="text-xs font-black tracking-[0.15em] text-[#09122C]">
                LOVEVERSE SPOTLIGHT
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 sm:px-10 pb-8 sm:pb-12 -mt-2">
          {/* Type Badge */}
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className={`bg-gradient-to-r ${config.bg} px-4 py-2 rounded-full shadow-lg`}>
              <span className="text-white text-xs sm:text-sm font-black tracking-[0.12em]">
                {config.icon} {config.label}
              </span>
            </div>
            <span className="text-[#5d6472] text-xs sm:text-sm font-medium">
              {moment.date}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-[#09122C] text-2xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.1] mb-3">
            {moment.title}
          </h2>

          {/* Couple */}
          <p className="text-pink-500 text-lg sm:text-xl font-bold mb-4 sm:mb-6">
            {moment.couple}
          </p>

          {/* Description */}
          <p className="text-[#5d6472] text-base sm:text-lg leading-[1.8] mb-6 sm:mb-8 max-w-3xl">
            {moment.description}
          </p>

          {/* Gallery */}
          {moment.gallery.length > 0 && (
            <div className="mb-6 sm:mb-8">
              <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4">
                Gallery Moments
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {moment.gallery.map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#f8f6f4] group cursor-pointer"
                  >
                    <Image
                      src={img}
                      alt={`${moment.title} - Photo ${i + 1}`}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video */}
          {moment.videos.length > 0 && (
            <div className="mb-6 sm:mb-8">
              <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4">
                Video Moment
              </h3>
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#f5f5f5]">
                <video
                  controls
                  autoPlay
                  muted
                  playsInline
                  loop
                  className="w-full h-full object-contain bg-[#f8f6f4]"
                  poster={moment.coverImage}
                >
                  <source src={moment.videos[0]} type="video/mp4" />
                </video>
              </div>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="flex items-center gap-3 pt-4 sm:pt-6 border-t border-[#f0f0f0]">
            <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />
            <span className="text-[#5d6472] text-sm">
              Share this beautiful moment with someone you love
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}