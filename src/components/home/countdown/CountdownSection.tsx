"use client";

import { useRef, useMemo, useCallback, useEffect, useState } from "react";
import { motion, useScroll, useTransform, LazyMotion, domAnimation, AnimatePresence } from "framer-motion";
import { Download, RotateCcw, Share2 } from "lucide-react";
import dynamic from "next/dynamic";
import BackgroundGlow from "./BackgroundGlow";
import FloatingParticles from "./FloatingParticles";
import LuxuryGift from "./LuxuryGift";
import LuxuryBadge from "./LuxuryBadge";
import CountdownTimer from "./CountdownTimer";
import CountdownCTA from "./CountdownCTA";
import TrustBadges from "./TrustBadges";
import LuxuryRibbon from "./LuxuryRibbon";
import LuxuryGiftDoors from "./LuxuryGiftDoors";
import LuxuryLightBloom from "./LuxuryLightBloom";
import RevealParticles from "./RevealParticles";
import SectionGlow from "./SectionGlow";

const LazyThreeGift = dynamic(() => import("./LazyThreeGift"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] flex items-center justify-center">
      <div
        className="w-12 h-12 rounded-full animate-spin"
        style={{
          border: "2px solid rgba(201,168,76,0.15)",
          borderTopColor: "#C9A84C",
        }}
      />
    </div>
  ),
});
import { useRevealSequence } from "./hooks/useRevealSequence";
import { RevealPhase } from "./types/RevealState";
import { GOLD_BORDER, GOLD_GLOW, LUXURY_GOLD, WARM_WHITE, CAMERA_BREATH, MICRO_MOTIONS, LUXURY_EASING, CINEMATIC_EASING } from "./constants";
import { sceneTransitions, cameraMotions, microAnimations } from "./constants/motionPresets";
import type { RevealContent as RevealContentData } from "./types/RevealContent";
import LoveLetterEnvelope from "./LoveLetterEnvelope";
import type { MediaCollection } from "./types/MediaItem";
import type { GalleryImageData } from "./types/GalleryImage";
import type { TimelineEvent } from "./types/TimelineEvent";
import type { GuestWish } from "./types/GuestWish";

interface CountdownHeroContent {
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  revealTitle: string;
  revealDescription: string;
  ctaLabel?: string;
  ctaHelperText?: string;
}

interface QuoteContent {
  text: string;
  signature: string;
}

interface CountdownSectionProps {
  targetDate?: Date;
  hero?: CountdownHeroContent;
  /** Phase 2B data - when provided, content reveals after box opens */
  revealContent?: RevealContentData;
  /** Photo gallery memories */
  gallery?: GalleryImageData[];
  /** Phase 1 media - shown after countdown section */
  media?: Partial<MediaCollection>;
  /** Phase 3C - timeline events */
  timeline?: TimelineEvent[];
  /** Phase 3C - guest wishes */
  wishes?: GuestWish[];
  /** Closing quote */
  closingQuote?: QuoteContent;
}

type MemorySceneId = "photo" | "letter" | "video" | "wishes" | "timeline" | "gallery" | "finish";

interface MemoryScene {
  id: MemorySceneId;
  label: string;
  emotionalLabel: string;
  eyebrow: string;
  subtitle: string;
  title: string;
  durationMs: number;
  /** Cinematic mood for scene lighting */
  mood: "warm" | "golden" | "cool" | "intimate" | "celebratory";
}

/* Cinematic scene definitions with emotional storytelling titles */
const MEMORY_SCENES: MemoryScene[] = [
  {
    id: "photo",
    label: "Photo",
    emotionalLabel: "A Precious Memory",
    eyebrow: "Chapter I",
    subtitle: "The first time I saw you",
    title: "A Precious Memory",
    durationMs: 5000,
    mood: "warm",
  },
  {
    id: "letter",
    label: "Letter",
    emotionalLabel: "Words From My Heart",
    eyebrow: "Chapter II",
    subtitle: "What I've always wanted to say",
    title: "Words From My Heart",
    durationMs: 15000,
    mood: "intimate",
  },
  {
    id: "video",
    label: "Video",
    emotionalLabel: "A Memory Comes Alive",
    eyebrow: "Chapter III",
    subtitle: "The moment becomes motion",
    title: "A Memory Comes Alive",
    durationMs: 0,
    mood: "golden",
  },
  {
    id: "wishes",
    label: "Wishes",
    emotionalLabel: "Voices Of Love",
    eyebrow: "Chapter IV",
    subtitle: "Love arrives from everyone",
    title: "Voices Of Love",
    durationMs: 20000,
    mood: "warm",
  },
  {
    id: "timeline",
    label: "Timeline",
    emotionalLabel: "Our Journey",
    eyebrow: "Chapter V",
    subtitle: "The story finds its rhythm",
    title: "Our Journey",
    durationMs: 20000,
    mood: "golden",
  },
  {
    id: "gallery",
    label: "Gallery",
    emotionalLabel: "A Keepsake of Moments",
    eyebrow: "Chapter VI",
    subtitle: "Fragments of forever",
    title: "A Keepsake of Moments",
    durationMs: 15000,
    mood: "celebratory",
  },
  {
    id: "finish",
    label: "Finish",
    emotionalLabel: "Forever Begins Here",
    eyebrow: "Epilogue",
    subtitle: "A little forever",
    title: "Forever Begins Here",
    durationMs: 8000,
    mood: "golden",
  },
];

const DEFAULT_TARGET = new Date();
DEFAULT_TARGET.setDate(DEFAULT_TARGET.getDate() + 7);

interface MemoryStageProps {
  content: RevealContentData;
  hero: CountdownHeroContent;
  gallery?: GalleryImageData[];
  media: MediaCollection;
  timeline?: TimelineEvent[];
  wishes?: GuestWish[];
  closingQuote?: QuoteContent;
}

function MemoryStage({
  content,
  hero,
  gallery = [],
  media,
  timeline = [],
  wishes = [],
  closingQuote,
}: MemoryStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isStageVisible, setIsStageVisible] = useState(true);
  const activeScene = MEMORY_SCENES[activeIndex];
  const activeGalleryImage = gallery[galleryIndex] || gallery[0];
  const featuredVideo = media.videos[0];
  const hasGallery = gallery.length > 0;
  const hasVideo = !!featuredVideo;
  const visibleWishes = wishes.slice(0, 3);
  const sceneRail = useMemo(
    () => [
      { label: "Gift", sceneIndex: null },
      ...MEMORY_SCENES.map((scene, index) => ({ label: scene.emotionalLabel, sceneIndex: index })),
    ],
    []
  );
  const activeRailIndex = activeIndex + 1;
  const remainingMsRef = useRef<number | null>(null);
  const timerStartedAtRef = useRef<number | null>(null);
  const activeTimerRef = useRef<number | null>(null);

  const advanceScene = useCallback(() => {
    remainingMsRef.current = null;
    setActiveIndex((current) => Math.min(current + 1, MEMORY_SCENES.length - 1));
  }, []);

  // Offscreen detection with pause/resume
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStageVisible(entry.isIntersecting && entry.intersectionRatio >= 0.24);
      },
      { threshold: [0, 0.24, 0.5, 0.8] }
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Pause/resume video when offscreen
  useEffect(() => {
    const video = videoRef.current;
    if (!video || activeScene.id !== "video") return;

    if (isStageVisible) {
      void video.play().catch(() => undefined);
    } else {
      video.pause();
    }
  }, [activeScene.id, isStageVisible]);

  // Scene timer with pause/resume support
  useEffect(() => {
    remainingMsRef.current = activeScene.durationMs;
    timerStartedAtRef.current = null;
  }, [activeScene.id, activeScene.durationMs]);

  useEffect(() => {
    if (activeTimerRef.current) {
      window.clearTimeout(activeTimerRef.current);
      activeTimerRef.current = null;
    }

    if (!isStageVisible || activeIndex >= MEMORY_SCENES.length - 1 || activeScene.id === "video") {
      return;
    }

    const remaining = remainingMsRef.current ?? activeScene.durationMs;
    timerStartedAtRef.current = Date.now();
    activeTimerRef.current = window.setTimeout(advanceScene, remaining);

    return () => {
      if (!activeTimerRef.current) return;

      window.clearTimeout(activeTimerRef.current);
      activeTimerRef.current = null;

      if (remainingMsRef.current !== null && timerStartedAtRef.current !== null) {
        const elapsed = Date.now() - timerStartedAtRef.current;
        remainingMsRef.current = Math.max(0, remaining - elapsed);
      }
    };
  }, [activeIndex, activeScene.durationMs, activeScene.id, advanceScene, isStageVisible]);

  // Gallery rotation with offscreen pause
  useEffect(() => {
    if (!isStageVisible || activeScene.id !== "gallery" || gallery.length <= 1) return;

    const interval = window.setInterval(() => {
      setGalleryIndex((current) => (current + 1) % gallery.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [activeScene.id, gallery.length, isStageVisible]);

  const goToScene = (index: number) => {
    remainingMsRef.current = MEMORY_SCENES[index]?.durationMs ?? null;
    setActiveIndex(index);
  };

  const shareSurprise = async () => {
    const shareData = {
      title: document.title || "A LoveVerse Surprise",
      text: "Open this LoveVerse surprise.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Sharing can be cancelled; the reveal should keep flowing.
    }
  };

  const replayStage = () => {
    setActiveIndex(0);
    setGalleryIndex(0);
  };

  /* ===== CINEMATIC MOOD-BASED LIGHTING ===== */
  const sceneLighting = useMemo(() => {
    switch (activeScene.mood) {
      case "warm":
        return {
          ambient: "rgba(201,168,76,0.18)",
          accent: "rgba(255,220,150,0.12)",
          vignette: "rgba(0,0,0,0.58)",
        };
      case "golden":
        return {
          ambient: "rgba(201,168,76,0.22)",
          accent: "rgba(255,248,222,0.16)",
          vignette: "rgba(0,0,0,0.54)",
        };
      case "intimate":
        return {
          ambient: "rgba(183,110,121,0.14)",
          accent: "rgba(255,236,182,0.14)",
          vignette: "rgba(0,0,0,0.62)",
        };
      case "cool":
        return {
          ambient: "rgba(92,123,180,0.12)",
          accent: "rgba(201,168,76,0.12)",
          vignette: "rgba(0,0,0,0.66)",
        };
      case "celebratory":
        return {
          ambient: "rgba(201,168,76,0.24)",
          accent: "rgba(255,244,214,0.18)",
          vignette: "rgba(0,0,0,0.5)",
        };
      default:
        return {
          ambient: "rgba(201,168,76,0.15)",
          accent: "rgba(255,255,255,0.08)",
          vignette: "rgba(0,0,0,0.58)",
        };
    }
  }, [activeScene.mood]);

  const renderPhotoFrame = () => (
    <motion.div
      layoutId="memory-media-frame"
      className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] p-2.5 sm:p-3 lg:p-4"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.024) 52%, rgba(201,168,76,0.055))",
        boxShadow: `0 24px 80px ${GOLD_GLOW}, inset 0 1px 0 rgba(255,255,255,0.14)`,
      }}
    >
      <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-white/35" />
      <div className="relative h-full min-h-[300px] overflow-hidden rounded-[1.25rem] bg-black/30 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
        <motion.img
          src={content.photo || activeGalleryImage?.src}
          alt={content.photoAlt || activeGalleryImage?.alt || "LoveVerse memory"}
          className="h-full w-full object-cover"
          initial={{ scale: 1.08, filter: "blur(16px)" }}
          animate={{ scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-white/10" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.13)_42%,transparent_58%)] opacity-45" />
        <motion.div
          className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-xs uppercase tracking-[0.28em]" style={{ color: LUXURY_GOLD }}>
            {content.coupleNames || "LoveVerse"}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/78">
            {hero.revealDescription}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderGalleryFrame = () => (
    <motion.div
      layoutId="memory-media-frame"
      className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] p-2.5 sm:p-3 lg:p-4"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.024) 52%, rgba(201,168,76,0.055))",
        boxShadow: `0 24px 80px ${GOLD_GLOW}, inset 0 1px 0 rgba(255,255,255,0.14)`,
      }}
    >
      {activeGalleryImage ? (
        <div className="relative h-full min-h-[300px] overflow-hidden rounded-[1.25rem] bg-black/30 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeGalleryImage.id}
              src={activeGalleryImage.src}
              alt={activeGalleryImage.alt || activeGalleryImage.title || "Gallery memory"}
              className="h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.08, filter: "blur(18px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.98, filter: "blur(12px)" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.12)_44%,transparent_60%)] opacity-45" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em]" style={{ color: LUXURY_GOLD }}>
                Memory Gallery
              </p>
              <h3 className="mt-2 font-serif text-2xl text-white">{activeGalleryImage.title}</h3>
              {activeGalleryImage.caption && (
                <p className="mt-1 text-sm text-white/65">{activeGalleryImage.caption}</p>
              )}
            </div>
            <div className="hidden sm:flex gap-2">
              {gallery.slice(0, 4).map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  className="h-12 w-12 overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
                  style={{
                    border: index === galleryIndex ? `1px solid ${LUXURY_GOLD}` : "1px solid rgba(255,255,255,0.16)",
                    opacity: index === galleryIndex ? 1 : 0.58,
                  }}
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Show ${image.title || "gallery image"}`}
                >
                  <img src={image.thumbnail || image.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        renderPhotoFrame()
      )}
    </motion.div>
  );

  const renderTimelineFrame = () => (
    <motion.div
      layoutId="memory-media-frame"
      className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] p-2.5 sm:p-3 lg:p-4"
      style={{
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: `0 24px 80px ${GOLD_GLOW}, inset 0 1px 0 rgba(255,255,255,0.14)`,
        background:
          "radial-gradient(circle at 30% 20%, rgba(201,168,76,0.18), transparent 34%), linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.025))",
      }}
    >
      <div className="relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-[1.25rem] px-5 py-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] sm:px-6 sm:py-7">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent,rgba(255,255,255,0.08),transparent)] opacity-60" />
        <div className="relative w-full max-w-md">
          <div className="absolute left-6 top-7 bottom-7 w-px bg-[#C9A84C]/30" />
          {timeline.slice(0, 4).map((event, index) => (
            <motion.div
              key={event.id}
              className="relative mb-7 flex gap-5 last:mb-0"
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.14 }}
            >
              <div
                className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                style={{
                  backgroundColor: "rgba(15,15,15,0.86)",
                  border: `1px solid ${LUXURY_GOLD}`,
                  color: LUXURY_GOLD,
                }}
              >
                {event.emoji || String(index + 1).padStart(2, "0")}
              </div>
              <div className="pt-1">
                <h4 className="font-serif text-lg text-white">{event.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-white/58">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderVideoFrame = () => {
    if (!featuredVideo) return renderPhotoFrame();

    const isEmbedUrl = /player\.cloudinary\.com\/embed|youtube\.com\/embed|youtu\.be|vimeo\.com/i.test(featuredVideo.src);

    if (isEmbedUrl) {
      return (
        <motion.div
          layoutId="memory-media-frame"
          className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] p-2.5 sm:p-3 lg:p-4"
          style={{
            border: `1px solid ${GOLD_BORDER}`,
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.024) 52%, rgba(201,168,76,0.055))",
            boxShadow: `0 24px 80px ${GOLD_GLOW}, inset 0 1px 0 rgba(255,255,255,0.14)`,
          }}
        >
          <div className="relative h-full min-h-[300px] overflow-hidden rounded-[1.25rem] bg-black/50 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
            <iframe
              src={featuredVideo.src}
              title={featuredVideo.title || "Video memory"}
              className="h-full w-full"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </motion.div>
      );
    }

    return (
      <motion.div
        layoutId="memory-media-frame"
        className="relative h-full min-h-[320px] overflow-hidden rounded-[1.75rem] p-2.5 sm:p-3 lg:p-4"
        style={{
          border: `1px solid ${GOLD_BORDER}`,
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.024) 52%, rgba(201,168,76,0.055))",
          boxShadow: `0 24px 80px ${GOLD_GLOW}, inset 0 1px 0 rgba(255,255,255,0.14)`,
        }}
      >
        <div className="relative h-full min-h-[300px] overflow-hidden rounded-[1.25rem] bg-black/50 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
          <video
            ref={videoRef}
            src={featuredVideo.src}
            poster={featuredVideo.poster || content.photo}
            className="h-full w-full object-cover"
            autoPlay={isStageVisible}
            muted
            playsInline
            controls
            onEnded={advanceScene}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-white/5" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.1)_44%,transparent_60%)] opacity-35" />
          <div className="pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
            <p className="text-xs uppercase tracking-[0.28em]" style={{ color: LUXURY_GOLD }}>
              A Memory Comes Alive
            </p>
            {featuredVideo.title && <h3 className="mt-2 font-serif text-2xl text-white">{featuredVideo.title}</h3>}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderMedia = () => {
    if (activeScene.id === "video" && hasVideo) return renderVideoFrame();
    if (activeScene.id === "gallery" && hasGallery) return renderGalleryFrame();
    if (activeScene.id === "timeline") return renderTimelineFrame();
    return renderPhotoFrame();
  };

  const renderWishes = () => (
    <div className="relative min-h-[290px]">
      {visibleWishes.map((wish, index) => (
        <motion.div
          key={wish.id}
          className="absolute left-0 right-0 rounded-2xl p-5"
          style={{
            top: index * 64,
            zIndex: visibleWishes.length - index,
            rotate: `${index === 1 ? -1.4 : index === 2 ? 1.2 : 0}deg`,
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.085), rgba(255,255,255,0.035) 58%, rgba(201,168,76,0.045))",
            border: `1px solid ${GOLD_BORDER}`,
            boxShadow: "0 18px 50px rgba(0,0,0,0.22)",
          }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.58, delay: index * 0.16 }}
        >
          <div className="flex items-start gap-4">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
              style={{
                backgroundColor: "rgba(201,168,76,0.13)",
                border: "1px solid rgba(201,168,76,0.28)",
                color: LUXURY_GOLD,
              }}
            >
              {wish.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold m-0 text-white">{wish.name}</h4>
                <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                  {wish.relationship}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/66">{wish.message}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderTimelineStory = () => (
    <div className="space-y-4">
      {timeline.slice(0, 4).map((event, index) => (
        <motion.div
          key={event.id}
          className="rounded-2xl p-4"
          style={{
            backgroundColor: "rgba(255,255,255,0.035)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: index * 0.1 }}
        >
          <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: LUXURY_GOLD }}>
            {String(index + 1).padStart(2, "0")} {event.location}
          </p>
          <h4 className="mt-2 font-serif text-lg text-white">{event.title}</h4>
          <p className="mt-1 text-sm leading-relaxed text-white/58">{event.description}</p>
        </motion.div>
      ))}
    </div>
  );

  const renderFinishActions = () => {
    const actions = [
      { label: "Replay", icon: RotateCcw, onClick: replayStage, show: true },
      { label: "Share", icon: Share2, onClick: shareSurprise, show: content.buttons?.share },
      { label: "Download", icon: Download, onClick: () => window.print(), show: content.buttons?.download },
    ].filter((action) => action.show);

    return (
      <div className="mt-10 flex flex-wrap gap-3">
        {actions.map((action, index) => (
          <motion.button
            key={action.label}
            type="button"
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70"
            style={
              index === 0
                ? {
                    background: `linear-gradient(135deg, ${LUXURY_GOLD}, #B8942E, ${LUXURY_GOLD})`,
                    color: "#0F0F0F",
                  }
                : {
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: `1px solid ${GOLD_BORDER}`,
                    color: LUXURY_GOLD,
                  }
            }
            onClick={action.onClick}
            whileHover={{ y: -3, boxShadow: "0 8px 28px rgba(201,168,76,0.35)" }}
            whileTap={{ scale: 0.98 }}
          >
            <action.icon size={15} />
            {action.label}
          </motion.button>
        ))}
      </div>
    );
  };

  const renderStory = () => {
    if (activeScene.id === "letter" && content.letter) {
      return (
        <LoveLetterEnvelope
          subject={content.letter.subject}
          content={content.letter.content}
          visible={true}
          isOpen={true}
          onOpen={() => undefined}
        />
      );
    }

    if (activeScene.id === "wishes") return renderWishes();
    if (activeScene.id === "timeline") return renderTimelineStory();

    if (activeScene.id === "finish") {
      return (
        <div>
          {/* Cinematic divider */}
          <motion.div
            className="w-16 h-px mb-6"
            style={{ background: `linear-gradient(90deg, ${LUXURY_GOLD}, transparent)` }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
          {/* Closing quote with slow reveal */}
          <motion.p
            className="font-serif text-2xl leading-snug text-white sm:text-3xl"
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {closingQuote?.text || "Every memory becomes more beautiful when it is shared with you."}
          </motion.p>
          <motion.p
            className="mt-6 text-sm uppercase tracking-[0.28em]"
            style={{ color: LUXURY_GOLD }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {closingQuote?.signature || "- LoveVerse"}
          </motion.p>
          {renderFinishActions()}
        </div>
      );
    }

    return (
      <div>
        <h3 className="font-serif text-3xl leading-tight text-white sm:text-4xl">
          {content.title || hero.revealTitle}
        </h3>
        <div className="mt-5 space-y-4">
          {(content.message?.length ? content.message : [hero.revealDescription]).map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-white/62 sm:text-base">
              {paragraph}
            </p>
          ))}
        </div>
        {activeScene.id === "video" && featuredVideo?.caption && (
          <p className="mt-5 rounded-2xl border border-white/8 bg-white/[0.035] p-4 text-sm text-white/55">
            {featuredVideo.caption}
          </p>
        )}
      </div>
    );
  };

  return (
    <motion.div
      ref={stageRef}
      id="surprise-memory-stage"
      className="relative mx-auto w-full max-w-[1320px] overflow-hidden rounded-[2rem] p-4 sm:rounded-[2.25rem] sm:p-6 lg:p-8"
      style={{
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.075), rgba(255,255,255,0.026) 44%, rgba(201,168,76,0.04))",
        border: `1px solid ${GOLD_BORDER}`,
        boxShadow: "0 34px 130px rgba(0,0,0,0.38), 0 0 80px rgba(201,168,76,0.08), inset 0 1px 0 rgba(255,255,255,0.13)",
      }}
      initial={{ opacity: 0, y: 28, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.85, ease: "easeOut" }}
    >
      {/* Scene-specific cinematic lighting */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          background: `
            radial-gradient(circle at 24% 22%, ${sceneLighting.ambient}, transparent 38%),
            radial-gradient(circle at 76% 78%, ${sceneLighting.accent}, transparent 42%),
            radial-gradient(circle at 50% 50%, rgba(255,220,150,0.03), transparent 60%)
          `,
        }}
      />

      {/* Vignette overlay for cinematic depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, transparent 55%, ${sceneLighting.vignette} 100%)`,
        }}
      />

      <div className="relative mb-6 flex flex-col gap-6 sm:mb-8 lg:gap-7">
        <div className="px-1 sm:px-2 lg:px-3">
          <div>
            {/* Cinematic chapter eyebrow */}
            <motion.p
              className="text-xs uppercase tracking-[0.32em] font-light"
              style={{ color: `${LUXURY_GOLD}AA` }}
              key={`eyebrow-${activeScene.id}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {activeScene.eyebrow}
            </motion.p>
            {/* Emotional scene title */}
            <motion.h2
              className="mt-2 font-serif text-2xl text-white sm:text-3xl"
              key={`title-${activeScene.id}`}
              initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeScene.emotionalLabel}
            </motion.h2>
            {/* Scene subtitle */}
            {activeScene.subtitle && (
              <motion.p
                className="mt-1 text-sm font-light tracking-wide"
                style={{ color: "rgba(245,240,235,0.5)" }}
                key={`subtitle-${activeScene.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                {activeScene.subtitle}
              </motion.p>
            )}
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-[1080px] rounded-[1.35rem] px-4 pb-5 pt-6 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.018))",
            border: "1px solid rgba(255,255,255,0.075)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
          aria-label="Cinematic scene timeline"
        >
          <div className="pointer-events-none absolute left-4 right-4 top-2 h-[3px] opacity-60">
            <div
              className="h-full"
              style={{
                background:
                  "repeating-linear-gradient(90deg, rgba(201,168,76,0.45) 0 10px, transparent 10px 18px)",
              }}
            />
          </div>
          <div className="pointer-events-none absolute bottom-2 left-4 right-4 h-[3px] opacity-35">
            <div
              className="h-full"
              style={{
                background:
                  "repeating-linear-gradient(90deg, rgba(245,240,235,0.35) 0 10px, transparent 10px 18px)",
              }}
            />
          </div>

          <div className="relative pt-4">
            <div className="absolute left-[7%] right-[7%] top-[22px] hidden h-px bg-white/10 md:block" />
            <motion.div
              className="absolute left-[7%] top-[21px] hidden h-[2px] md:block"
              style={{
                width: "86%",
                background:
                  "linear-gradient(90deg, rgba(201,168,76,0.22), rgba(201,168,76,0.78), rgba(201,168,76,0.42))",
                boxShadow: "0 0 18px rgba(201,168,76,0.26)",
                transformOrigin: "left center",
              }}
              animate={{ scaleX: activeRailIndex / Math.max(sceneRail.length - 1, 1) }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
            <div className="relative grid grid-cols-4 gap-x-2 gap-y-5 md:grid-cols-8 md:gap-x-3">
              {sceneRail.map((scene, index) => {
                const isCurrent = index === activeRailIndex;
                const isComplete = index < activeRailIndex;
                const isFuture = index > activeRailIndex;

                return (
                  <button
                    key={scene.label}
                    type="button"
                    disabled={scene.sceneIndex === null}
                    onClick={() => {
                      if (scene.sceneIndex !== null) goToScene(scene.sceneIndex);
                    }}
                    className="group relative flex min-w-0 flex-col items-center gap-2.5 rounded-xl px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]/70 disabled:cursor-default"
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`${scene.label}${isCurrent ? ", now playing" : ""}`}
                  >
                    <motion.span
                      className="relative z-10 flex h-[16px] w-[16px] items-center justify-center rounded-full"
                      style={{
                        backgroundColor: isCurrent
                          ? "rgba(201,168,76,0.24)"
                          : isComplete
                            ? "rgba(201,168,76,0.13)"
                            : "rgba(245,240,235,0.055)",
                        border: `1px solid ${isFuture ? "rgba(245,240,235,0.18)" : "rgba(201,168,76,0.72)"}`,
                        boxShadow: isCurrent
                          ? "0 0 26px rgba(201,168,76,0.82), 0 0 0 8px rgba(201,168,76,0.1)"
                          : "0 0 0 4px rgba(15,15,15,0.82)",
                      }}
                      animate={isCurrent ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                      transition={{ duration: 1.8, repeat: isCurrent ? Infinity : 0, ease: "easeInOut" }}
                    >
                      <span
                        className="block h-[6px] w-[6px] rounded-full"
                        style={{
                          backgroundColor: isFuture ? "rgba(245,240,235,0.3)" : LUXURY_GOLD,
                        }}
                      />
                    </motion.span>
                    <span
                      className="w-full truncate text-center text-[9px] font-semibold uppercase tracking-[0.08em] sm:text-[10px] md:text-[11px]"
                      style={{
                        color: isCurrent ? WARM_WHITE : isComplete ? LUXURY_GOLD : "rgba(245,240,235,0.34)",
                      }}
                    >
                      {scene.label}
                    </span>
                    <span className="flex h-6 items-start justify-center">
                      {isCurrent && (
                        <motion.span
                          className="flex flex-col items-center whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.16em] sm:text-[9px]"
                          style={{ color: LUXURY_GOLD }}
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35 }}
                        >
                          <span className="mb-1 h-0 w-0 border-x-[4px] border-b-[5px] border-x-transparent border-b-[#C9A84C]" />
                          NOW PLAYING
                        </motion.span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main content grid with crossfade transitions */}
      <div className="relative grid gap-5 sm:gap-6 lg:min-h-[560px] lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
        <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`media-${activeScene.id}-${galleryIndex}`}
              className="h-full"
              initial={{ opacity: 0, scale: 0.985, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.012, filter: "blur(12px)" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderMedia()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          className="relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8 lg:p-10"
          style={{
            background:
              "linear-gradient(145deg, rgba(15,15,15,0.62), rgba(15,15,15,0.36)), linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.02))",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.09)",
          }}
        >
          <p className="text-xs uppercase tracking-[0.26em]" style={{ color: LUXURY_GOLD }}>
            {activeScene.eyebrow}
          </p>
          <AnimatePresence mode="wait">
            <motion.div
              key={`story-${activeScene.id}`}
              className="mt-6 sm:mt-7"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}
              transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderStory()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function CountdownSection({
  targetDate = DEFAULT_TARGET,
  hero = {
    title: "A Beautiful Moment",
    subtitle: "Is Almost Here",
    description: "Something extraordinary is being prepared with care and devotion. Every second brings us closer to a moment you will cherish forever.",
    revealTitle: "Something Beautiful",
    revealDescription: "A precious moment is revealing itself. The anticipation builds as something extraordinary emerges from within.",
    ctaLabel: "View Surprise Countdown",
    ctaHelperText: "Crafted exclusively for someone special",
  },
  revealContent,
  gallery,
  media,
  timeline,
  wishes,
  closingQuote,
}: CountdownSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [60, 0, 0, 60]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [0.95, 1]);

  const reveal = useRevealSequence({
    onComplete: useCallback(() => {
      // Phase 2B will hook into this
    }, []),
  });

  const isRevealing = reveal.phase !== RevealPhase.COUNTDOWN_ACTIVE;
  const isBoxOpen = reveal.phase === RevealPhase.BOX_OPENING ||
    reveal.phase === RevealPhase.LIGHT_BLOOM ||
    reveal.phase === RevealPhase.READY_FOR_PHASE_2B;

  const mediaCollection: MediaCollection = useMemo(
    () => ({
      videos: media?.videos || [],
      voiceMessages: media?.voiceMessages || [],
    }),
    [media]
  );

  const handleCountdownCta = useCallback(() => {
    document.getElementById("surprise-countdown-timer")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, []);

  const staggerItems = useMemo(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.12,
          delayChildren: 0.2,
        },
      },
    }),
    []
  );

  const fadeSlideUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  return (
    <LazyMotion features={domAnimation}>
      <section
        ref={sectionRef}
        id="surprise-countdown"
        className="relative min-h-screen overflow-hidden py-20 sm:py-24 lg:py-32"
        style={{ backgroundColor: "#0F0F0F" }}
        aria-label="Countdown Surprise Section"
      >
        {/* Background layers */}
        <BackgroundGlow />
        <SectionGlow phase={reveal.phase} />
        <FloatingParticles count={16} />

        {/* Reveal particles - only during/after box opening */}
        <RevealParticles phase={reveal.phase} count={24} />

        {/* Main content */}
        <motion.div
          className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8"
          style={{ opacity, y, scale }}
        >
          <AnimatePresence mode="wait">
            {revealContent && reveal.phase === RevealPhase.READY_FOR_PHASE_2B ? (
              <motion.div
                key="memory-stage"
                initial={{ opacity: 0, y: 24, filter: "blur(14px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(10px)" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <MemoryStage
                  content={revealContent}
                  hero={hero}
                  gallery={gallery}
                  media={mediaCollection}
                  timeline={timeline}
                  wishes={wishes}
                  closingQuote={closingQuote}
                />
              </motion.div>
            ) : (
              <motion.div
                key="gift-countdown"
                className="grid lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center"
                variants={staggerItems}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.5 }}
              >
                {/* LEFT - Luxury Gift */}
                <motion.div
                  className="order-2 lg:order-1 relative"
                  variants={fadeSlideUp}
                >
                  <div className="relative">
                    {/* Standard gift box (shown before reveal) */}
                    {!isRevealing && <LuxuryGift />}

                    {/* Awakening gift box (during reveal phases) */}
                    {isRevealing && (
                      <motion.div
                        className="relative flex items-center justify-center w-full h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px]"
                        animate={
                          reveal.phase === RevealPhase.BOX_AWAKENING
                            ? {
                                scale: [1, 1.02, 1],
                                rotate: [-0.5, 0.5, 0],
                              }
                            : isBoxOpen
                            ? { scale: 1, rotate: 0 }
                            : {}
                        }
                        transition={{ duration: 2, ease: "easeInOut" }}
                      >
                        {/* Pedestal glow */}
                        <motion.div
                          className="absolute bottom-[15%] w-[200px] h-[60px] rounded-full"
                          style={{
                            background: `radial-gradient(ellipse, rgba(201, 168, 76, 0.3) 0%, transparent 70%)`,
                          }}
                          animate={{
                            scale: [1, 1.15, 1],
                            opacity: [0.5, 0.9, 0.5],
                          }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        />

                        {/* Gift box with doors */}
                        <motion.div
                          className="relative w-[160px] h-[140px] sm:w-[200px] sm:h-[175px]"
                          animate={
                            reveal.phase === RevealPhase.BOX_AWAKENING
                              ? {
                                  scale: [1, 1.02, 1],
                                }
                              : {}
                          }
                          transition={{ duration: 2, ease: "easeInOut" }}
                        >
                          <LuxuryGiftDoors phase={reveal.phase}>
                            <LuxuryLightBloom phase={reveal.phase} />
                          </LuxuryGiftDoors>

                          {/* Ribbon overlay */}
                          <LuxuryRibbon phase={reveal.phase} />
                        </motion.div>

                        {/* Soft reflection */}
                        <motion.div
                          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[140px] h-[20px] rounded-full"
                          style={{
                            background: `radial-gradient(ellipse, rgba(201, 168, 76, 0.15) 0%, transparent 70%)`,
                          }}
                          animate={{ opacity: isBoxOpen ? 0.8 : 0.3 }}
                          transition={{ duration: 1 }}
                        />
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* RIGHT - Content */}
                <motion.div
                  className="order-1 lg:order-2 flex flex-col items-center lg:items-start text-center lg:text-left"
                  variants={fadeSlideUp}
                >
                  {/* Badge - hide during reveal */}
                  <AnimatePresence mode="wait">
                    {!isRevealing && (
                      <motion.div
                        key="badge"
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <LuxuryBadge text={hero.badge} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Heading */}
                  <motion.h2
                    className="mt-6 font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight"
                    style={{ color: WARM_WHITE }}
                    variants={fadeSlideUp}
                  >
                    {isRevealing ? hero.revealTitle : hero.title}
                    {!isRevealing && hero.subtitle && (
                      <>
                        <br />
                        <span
                          className="bg-clip-text text-transparent"
                          style={{
                            backgroundImage: `linear-gradient(135deg, ${LUXURY_GOLD}, #D4B06A, ${LUXURY_GOLD})`,
                          }}
                        >
                          {hero.subtitle}
                        </span>
                      </>
                    )}
                  </motion.h2>

                  {/* Description */}
                  <motion.p
                    className="mt-4 max-w-[480px] text-sm sm:text-base leading-relaxed font-light"
                    style={{ color: "rgba(245, 240, 235, 0.6)" }}
                    variants={fadeSlideUp}
                  >
                    {isRevealing ? hero.revealDescription : hero.description}
                  </motion.p>

                  {/* Countdown Timer - freeze when complete */}
                  <AnimatePresence mode="wait">
                    {!isRevealing && (
                      <motion.div
                        key="timer"
                        id="surprise-countdown-timer"
                        className="mt-8"
                        variants={fadeSlideUp}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.5 }}
                      >
                        <CountdownTimer
                          targetDate={targetDate}
                          onComplete={reveal.startReveal}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* CTA - hide during reveal */}
                  <AnimatePresence mode="wait">
                    {!isRevealing && (
                      <motion.div
                        key="cta"
                        className="mt-10"
                        variants={fadeSlideUp}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <CountdownCTA
                          label={hero.ctaLabel}
                          helperText={hero.ctaHelperText}
                          onClick={handleCountdownCta}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Trust Badges - hide during reveal */}
                  <AnimatePresence mode="wait">
                    {!isRevealing && (
                      <motion.div
                        key="trust"
                        className="mt-8"
                        variants={fadeSlideUp}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <TrustBadges />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: "linear-gradient(to top, #0F0F0F, transparent)",
          }}
        />
      </section>
    </LazyMotion>
  );
}