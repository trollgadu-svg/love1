"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  X, Heart, Diamond, Sparkles, Star, Crown, BadgeCheck,
  Globe, Share2, ChevronLeft, ChevronRight, Play, Pause,
  Clock, CalendarDays, Quote, Link, Instagram, MessageCircle,
} from "lucide-react";
import type { FeaturedCelebration } from "@/data/featuredMoments";
import { useCountdown } from "@/hooks/useCountdown";

interface FeaturedCelebrationModalProps {
  celebration: FeaturedCelebration | null;
  onClose: () => void;
}

const typeConfig: Record<string, { icon: React.ReactNode; label: string; bg: string; border: string; accent: string }> = {
  Proposal: {
    icon: <Heart className="w-3.5 h-3.5 fill-current" />,
    label: "PROPOSAL PREMIUM",
    bg: "from-rose-600 to-pink-500",
    border: "border-rose-200",
    accent: "text-rose-500",
  },
  Anniversary: {
    icon: <Diamond className="w-3.5 h-3.5" />,
    label: "ANNIVERSARY GOLD",
    bg: "from-amber-500 to-yellow-500",
    border: "border-amber-200",
    accent: "text-amber-500",
  },
  Birthday: {
    icon: <Sparkles className="w-3.5 h-3.5" />,
    label: "BIRTHDAY LUXE",
    bg: "from-fuchsia-500 to-pink-500",
    border: "border-fuchsia-200",
    accent: "text-fuchsia-500",
  },
  "Love Dedication": {
    icon: <Crown className="w-3.5 h-3.5" />,
    label: "LOVE DEDICATION",
    bg: "from-sky-500 to-blue-500",
    border: "border-sky-200",
    accent: "text-sky-500",
  },
  Engagement: {
    icon: <Diamond className="w-3.5 h-3.5" />,
    label: "ENGAGEMENT ELITE",
    bg: "from-violet-500 to-purple-500",
    border: "border-violet-200",
    accent: "text-violet-500",
  },
};

export default function FeaturedCelebrationModal({ celebration, onClose }: FeaturedCelebrationModalProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const countdown = useCountdown(celebration?.featuredUntil ?? null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (celebration) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
      setGalleryIndex(0);
      setIsVideoPlaying(false);
      setShowShareMenu(false);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [celebration, handleKeyDown]);

  if (!celebration) return null;

  const config = typeConfig[celebration.type] || typeConfig.Proposal;
  const hasMultipleGallery = celebration.gallery.length > 1;

  const handleShare = async (platform?: string) => {
    const celebrationUrl = typeof window !== "undefined" 
      ? `${window.location.origin}/featured/${celebration.celebrationId}` 
      : `https://www.myloveverse.com/featured/${celebration.celebrationId}`;
    
    const shareTitle = `LoveVerse Celebration: ${celebration.title}`;
    const shareText = `Check out this ${celebration.type.toLowerCase()} featured on LoveVerse! ${celebration.title}`;

    if (platform === "whatsapp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} - ${celebrationUrl}`)}`, "_blank");
    } else if (platform === "instagram") {
      await navigator.clipboard.writeText(celebrationUrl);
      setShowShareMenu(false);
    } else if (platform === "copy") {
      await navigator.clipboard.writeText(celebrationUrl);
      setShowShareMenu(false);
    } else if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share({ title: shareTitle, text: shareText, url: celebrationUrl }); } catch {}
    }
  };

  const getFeaturedDate = () => {
    const target = new Date(celebration.featuredUntil);
    return target.toLocaleDateString("en-US", { 
      month: "long", 
      day: "numeric", 
      year: "numeric" 
    });
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 lg:p-8"
      onClick={onClose}
    >
      {/* Backdrop with premium blur */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal - Luxury Editorial Layout */}
      <div
        className="relative w-full max-w-5xl max-h-[95vh] overflow-y-auto bg-white rounded-[32px] shadow-2xl border border-white/10 animate-in fade-in zoom-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[100] w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-xl hover:bg-white transition-all duration-200 border border-white/50"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#09122C]" />
        </button>

        {/* ===== TOP SECTION: Featured On LoveVerse + Verified + Premium + Countdown ===== */}
        <div className="px-5 sm:px-8 lg:px-10 pt-5 sm:pt-8 lg:pt-10 pb-4 sm:pb-6">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* FEATURED ON LOVEVERSE */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200/60 shadow-sm">
              <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-[10px] sm:text-xs font-black tracking-[0.1em] text-[#09122C] whitespace-nowrap">
                FEATURED ON LOVEVERSE
              </span>
            </div>

            {/* VERIFIED CELEBRATION */}
            {celebration.verifiedCelebration && (
              <div className="flex items-center gap-1 px-3 py-1.5 sm:px-3 sm:py-2 rounded-full bg-sky-500/90 backdrop-blur-sm border border-sky-400/50 shadow-sm">
                <BadgeCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                <span className="text-[9px] sm:text-[10px] font-black tracking-[0.08em] text-white">VERIFIED CELEBRATION</span>
              </div>
            )}

            {/* PREMIUM PLACEMENT */}
            {celebration.premiumPlacement && (
              <div className="flex items-center gap-1 px-3 py-1.5 sm:px-3 sm:py-2 rounded-full bg-gradient-to-r from-amber-500/90 to-rose-500/90 backdrop-blur-sm border border-amber-400/50 shadow-sm">
                <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                <span className="text-[9px] sm:text-[10px] font-black tracking-[0.08em] text-white">PREMIUM PLACEMENT</span>
              </div>
            )}

            {/* Countdown Timer */}
            {!countdown.isExpired && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-rose-500/10 border border-rose-200/60 ml-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-[9px] sm:text-[10px] font-black tracking-[0.05em] text-rose-600">{countdown.formatted}</span>
              </div>
            )}
          </div>
        </div>

        {/* ===== HERO IMAGE SECTION ===== */}
        <div className="relative w-full min-h-[450px] sm:min-h-[550px] lg:min-h-[700px] overflow-hidden bg-[#f8f6f4] flex items-center justify-center mx-5 sm:mx-8 lg:mx-10 rounded-2xl sm:rounded-3xl">
          <div className={`absolute inset-0 bg-gradient-to-br ${config.bg} opacity-10 z-10`} />

          <SmartImage
            src={celebration.coverImage}
            alt={celebration.title}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
          />

          {/* Bottom Gradient */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 via-black/20 to-transparent z-10" />

          {/* Celebration Title Overlay */}
          <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 right-3 sm:right-5 z-20">
            <h2 className="text-white text-xl sm:text-3xl lg:text-4xl font-black tracking-[-0.02em] leading-[1.1] drop-shadow-xl">
              {celebration.title}
            </h2>
          </div>

          {/* Type Badge */}
          <div className="absolute top-3 sm:top-5 right-3 sm:right-5 z-20">
            <div className={`bg-gradient-to-r ${config.bg} px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg`}>
              <span className="text-white text-[9px] sm:text-[10px] font-black tracking-[0.12em] flex items-center gap-1">
                {config.icon} {config.label}
              </span>
            </div>
          </div>
        </div>

        {/* ===== CONTENT AREA ===== */}
        <div className="px-5 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-12">

          {/* From / To + Duration + Featured Until */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pt-4 sm:pt-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[#5d6472] text-xs sm:text-sm font-medium">From</span>
                <span className="text-rose-500 text-sm sm:text-base font-bold">{celebration.fromName}</span>
              </div>
              <span className="text-[#9CA3AF] text-lg sm:text-xl">→</span>
              <div className="flex items-center gap-2">
                <span className="text-[#5d6472] text-xs sm:text-sm font-medium">To</span>
                <span className="text-rose-500 text-sm sm:text-base font-bold">{celebration.toName} ❤️</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[#9CA3AF] text-xs sm:text-sm font-medium">
                <CalendarDays className="w-3.5 h-3.5" />
                {celebration.duration}
              </span>
              <span className="flex items-center gap-1.5 text-[#9CA3AF] text-xs sm:text-sm font-medium">
                <Globe className="w-3.5 h-3.5 text-emerald-500" />
                {celebration.audience}
              </span>
            </div>
          </div>

          {/* Featured Until Date */}
          <div className="flex items-center gap-2 mb-6 sm:mb-8 p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-rose-50/80 to-pink-50/80 border border-rose-100">
            <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 shrink-0" />
            <span className="text-[#09122C] text-sm sm:text-base font-bold">
              {countdown.isExpired 
                ? "Featured Celebration Ended" 
                : `Featured Until ${getFeaturedDate()}`
              }
            </span>
            {!countdown.isExpired && (
              <span className="text-rose-600 text-xs sm:text-sm font-black ml-auto">
                {countdown.formatted}
              </span>
            )}
          </div>

          {/* ===== DEDICATION SECTION ===== */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4 flex items-center gap-2">
              <Quote className="w-5 h-5 text-rose-400" />
              Dedicated With Love
            </h3>
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-amber-50/60 via-rose-50/40 to-amber-50/60 border border-amber-100/50">
              {/* Large Romantic Typography */}
              <div className="text-center mb-4 sm:mb-6">
                <p className="text-[#5d6472] text-sm sm:text-base font-medium mb-2">Message from:</p>
                <p className="text-rose-500 text-xl sm:text-2xl font-black tracking-[-0.02em]">{celebration.fromName}</p>
              </div>
              <div className="flex justify-center mb-4 sm:mb-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
              </div>
              <div className="text-center mb-4 sm:mb-6">
                <p className="text-[#5d6472] text-sm sm:text-base font-medium mb-2">For:</p>
                <p className="text-rose-500 text-xl sm:text-2xl font-black tracking-[-0.02em]">{celebration.toName} ❤️</p>
              </div>
              <div className="flex justify-center mb-5 sm:mb-6">
                <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent" />
              </div>
              <blockquote className="text-center">
                <p className="text-[#09122C] text-lg sm:text-2xl lg:text-3xl font-bold italic leading-[1.4] tracking-[-0.01em]">
                  &ldquo;{celebration.dedicationMessage}&rdquo;
                </p>
              </blockquote>
            </div>
          </div>

          {/* ===== CELEBRATION STORY ===== */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              The Celebration
            </h3>
            <div className="max-w-3xl">
              <p className="text-[#5d6472] text-sm sm:text-base lg:text-lg leading-[1.9] tracking-[0.01em]">
                {celebration.description}
              </p>
            </div>
          </div>

          {/* ===== CELEBRATION MEMORIES (Gallery) ===== */}
          {celebration.gallery.length > 0 && (
            <div className="mb-8 sm:mb-10">
              <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-400" />
                Celebration Memories
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {celebration.gallery.map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#f8f6f4] group cursor-pointer"
                  >
                  <div className="relative w-full h-full bg-[#f8f6f4] flex items-center justify-center">
                    <SmartImage
                      src={img}
                      alt={`${celebration.title} - Photo ${i + 1}`}
                      fill
                      className="object-contain p-2"
                      sizes="(max-width: 640px) 50vw, 33vw"
                    />
                  </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    
                    {/* Photo counter overlay */}
                    <div className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/50 backdrop-blur-sm">
                      <span className="text-white text-[10px] font-medium">Photo {i + 1} of {celebration.gallery.length}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== CELEBRATION FILM (Video) ===== */}
          {celebration.videos.length > 0 && (
            <div className="mb-8 sm:mb-10">
              <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4 flex items-center gap-2">
                <Play className="w-5 h-5 text-rose-400" />
                Celebration Film
              </h3>
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-[#f5f5f5] group shadow-[0_8px_30px_-8px_rgba(0,0,0,0.15)]">
                {/* Glassmorphism frame */}
                <div className="absolute inset-0 border border-white/20 rounded-2xl pointer-events-none z-10" />
                <div className="absolute inset-[2px] border border-white/10 rounded-2xl pointer-events-none z-10" />
                
                <video
                  ref={videoRef}
                  controls
                  autoPlay
                  muted
                  playsInline
                  loop
                  className="w-full h-full object-contain bg-[#f8f6f4]"
                  poster={celebration.coverImage}
                  onPlay={() => setIsVideoPlaying(true)}
                  onPause={() => setIsVideoPlaying(false)}
                >
                  <source src={celebration.videos[0]} type="video/mp4" />
                </video>

                {/* Custom Play Overlay */}
                {!isVideoPlaying && (
                  <button
                    onClick={() => {
                      if (videoRef.current) {
                        videoRef.current.play();
                      }
                    }}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-2xl">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 text-rose-500 fill-rose-500 ml-0.5" />
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ===== SHARE SECTION ===== */}
          <div className="mb-8 sm:mb-10">
            <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-rose-400" />
              Share This Celebration
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleShare("copy")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#e5e7eb] text-[#374151] text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-gray-50 hover:border-gray-300 shadow-sm"
              >
                <Link className="w-3.5 h-3.5" />
                Copy Link
              </button>
              <button
                onClick={() => handleShare("whatsapp")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:bg-[#20bd5a] shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Share To WhatsApp
              </button>
              <button
                onClick={() => handleShare("instagram")}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:opacity-90 shadow-sm"
              >
                <Instagram className="w-3.5 h-3.5" />
                Share To Instagram
              </button>
              <button
                onClick={() => handleShare()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:from-rose-600 hover:to-pink-600 shadow-sm"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share With Loved Ones
              </button>
            </div>
          </div>

          {/* ===== PRESTIGE SECTION ===== */}
          <div className="mb-8 sm:mb-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#faf7f5] to-[#f5f0ed] border border-amber-100/40">
            <h3 className="text-[#09122C] text-lg sm:text-xl font-black tracking-[-0.02em] mb-4 flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-500" />
              Officially Featured On LoveVerse
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
              {/* Premium Celebration ID */}
              <div className="text-center p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-amber-100/30">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold mb-1">Celebration ID</p>
                <p className="text-[#09122C] text-[11px] sm:text-xs font-black">{celebration.celebrationId}</p>
              </div>

              {/* Featured Duration */}
              <div className="text-center p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-amber-100/30">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold mb-1">Featured Duration</p>
                <p className="text-[#09122C] text-[11px] sm:text-xs font-black">{celebration.duration}</p>
              </div>

              {/* Verification Badge */}
              <div className="text-center p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-amber-100/30">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold mb-1">Verification</p>
                <p className="text-emerald-600 text-[11px] sm:text-xs font-black flex items-center justify-center gap-1">
                  <BadgeCheck className="w-3 h-3" />
                  {celebration.verificationBadge ? "Verified" : "Standard"}
                </p>
              </div>

              {/* Placement Status */}
              <div className="text-center p-3 rounded-xl bg-white/60 backdrop-blur-sm border border-amber-100/30">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[#7A8190] font-semibold mb-1">Placement Status</p>
                <p className={`text-[11px] sm:text-xs font-black flex items-center justify-center gap-1 ${
                  celebration.placementStatus === "Featured" ? "text-rose-600" : 
                  celebration.placementStatus === "Ending Soon" ? "text-amber-600" : "text-emerald-600"
                }`}>
                  {celebration.placementStatus === "Featured" && <Star className="w-3 h-3 fill-current" />}
                  {celebration.placementStatus}
                </p>
              </div>
            </div>
          </div>

          {/* ===== TRUST & ACTION BAR ===== */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-5 sm:pt-6 border-t border-[#f0f0f0]">
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-1.5 text-emerald-600">
                <Globe className="w-4 h-4" />
                <span className="text-xs sm:text-sm font-semibold">{celebration.audience}</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-xs sm:text-sm font-semibold">{celebration.celebrationTag}</span>
              </div>
            </div>

            {/* Share Button */}
            <button
              onClick={() => handleShare()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:from-rose-600 hover:to-pink-600 hover:scale-[1.02] shadow-[0_4px_20px_-4px_rgba(225,29,72,0.3)]"
            >
              <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Share This Celebration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}