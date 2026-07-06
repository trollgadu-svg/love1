"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LUXURY_GOLD, WARM_WHITE, GOLD_BORDER, GOLD_GLOW } from "@/components/home/countdown/constants";
import { Heart, Lock, Users, Music, Camera, Gift, Shield, Star, Play, ArrowRight, Globe, Sparkles, Clock } from "lucide-react";
import BackgroundGlow from "@/components/home/countdown/BackgroundGlow";
import FloatingParticles from "@/components/home/countdown/FloatingParticles";
import LuxuryGift from "@/components/home/countdown/LuxuryGift";
import CountdownSection from "@/components/home/countdown/CountdownSection";
import type { RevealContent } from "@/components/home/countdown/types/RevealContent";
import type { SurpriseConfig } from "@/data/surprise/types/SurpriseConfig";

// Demo data configuration
const DEMO_CONFIG: SurpriseConfig = {
  active: true,
  type: "proposal",
  countdown: {
    enabled: true,
    date: new Date(Date.now() + 86400000).toISOString(),
    timezone: "UTC",
  },
  hero: {
    title: "A Special Moment",
    subtitle: "Wait for it...",
    description: "Something magical is coming",
    badge: "LoveVerse",
    revealTitle: "Surprise!",
    revealDescription: "This is just the beginning of your love story",
  },
  couple: {
    partnerOne: "Alex",
    partnerTwo: "Jordan",
  },
  cover: {
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&h=800&fit=crop",
  },
  music: {
    enabled: false,
    autoplayAfterInteraction: false,
    loop: false,
    volume: 0.5,
    src: "",
  },
  letter: {
    enabled: true,
    title: "My Dearest Love",
    subtitle: "A love letter just for you",
    content: "Every moment with you feels like a gift. Today, I want to give you something special—a surprise filled with all the love, memories, and dreams we share. This is just a glimpse of the beautiful journey we're on together.",
    author: "Forever Yours",
    signature: "With all my love",
  },
  buttons: {
    share: true,
    download: true,
    replay: true,
  },
  seo: {
    title: "A Special Surprise",
    description: "A love surprise waiting for you",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1200&h=800&fit=crop",
  },
  analytics: {
    enabled: false,
    provider: "",
    events: {
      countdownViewed: false,
      revealCompleted: false,
      replayClicked: false,
      galleryOpened: false,
      videoPlayed: false,
      letterOpened: false,
      shareClicked: false,
      downloadClicked: false,
    },
  },
  closingQuote: {
    text: "Love is not about how many days, weeks, or months you've been together, but about how much you love each other every day.",
    signature: "Unknown",
  },
  gallery: [
    {
      id: "1",
      src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&h=600&fit=crop",
      caption: "Our first date",
      alt: "Romantic couple moment",
    },
    {
      id: "2",
      src: "https://images.unsplash.com/photo-1522673607200-1645062cd958?w=800&h=600&fit=crop",
      caption: "Sunset together",
      alt: "Couple at sunset",
    },
    {
      id: "3",
      src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop",
      caption: "Forever begins now",
      alt: "Couple holding hands",
    },
  ],
  videos: [],
  voiceMessages: [],
  timeline: [
    {
      id: "1",
      date: new Date("2023-02-14"),
      title: "First Valentine's Day",
      description: "The day we officially became us",
      image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&h=600&fit=crop",
    },
    {
      id: "2",
      date: new Date("2023-06-15"),
      title: "First Trip Together",
      description: "Adventure called and we answered",
      image: "https://images.unsplash.com/photo-1522673607200-1645062cd958?w=800&h=600&fit=crop",
    },
    {
      id: "3",
      date: new Date("2024-01-01"),
      title: "New Year, Same Us",
      description: "Starting another year together",
      image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=600&fit=crop",
    },
  ],
  guestWishes: [
    {
      id: "1",
      name: "Sarah",
      relationship: "Best Friend",
      message: "Wishing you both a lifetime of love and happiness!",
      date: new Date("2024-12-01"),
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      id: "2",
      name: "Michael",
      relationship: "Brother",
      message: "So happy to celebrate this special moment with you both!",
      date: new Date("2024-12-02"),
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
    {
      id: "3",
      name: "Emma",
      relationship: "Cousin",
      message: "Love is in the air! Congratulations on this beautiful surprise!",
      date: new Date("2024-12-03"),
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
  ],
};

// Premium highlights - only the strongest
const PREMIUM_HIGHLIGHTS = [
  {
    icon: Clock,
    title: "Cinematic Countdown",
    description: "An elegant timer that builds anticipation",
  },
  {
    icon: Heart,
    title: "Love Letter",
    description: "Words revealed with grace",
  },
  {
    icon: Camera,
    title: "Memories",
    description: "Photos that tell your story",
  },
  {
    icon: Music,
    title: "Your Music",
    description: "The soundtrack to your moment",
  },
];

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-sm font-serif font-bold mb-0.5" style={{ color: WARM_WHITE }}>
        {value}
      </div>
      <div className="text-[10px] font-light tracking-wide" style={{ color: "rgba(245,240,235,0.4)" }}>
        {label}
      </div>
    </motion.div>
  );
}

export default function MarketingMode() {
  const [showDemo, setShowDemo] = useState(false);
  const [demoComplete, setDemoComplete] = useState(false);

  const handleDemoStart = () => {
    setShowDemo(true);
    setDemoComplete(false);
  };

  const handleDemoComplete = () => {
    setShowDemo(false);
    setDemoComplete(true);
  };

  const handleReplay = () => {
    setDemoComplete(false);
    setShowDemo(true);
  };

  const handleCreateSurprise = () => {
    window.location.href = "/contact";
  };

  useEffect(() => {
    if (demoComplete) {
      const timer = setTimeout(() => setDemoComplete(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [demoComplete]);

  // Demo mode - shows actual production components
  if (showDemo) {
    return (
      <section className="relative" style={{ backgroundColor: "#0F0F0F" }} aria-label="Live Demo">
        <CountdownSection
          targetDate={new Date(DEMO_CONFIG.countdown.date)}
          revealContent={
            DEMO_CONFIG.letter.enabled
              ? {
                  photo: DEMO_CONFIG.cover.image,
                  title: DEMO_CONFIG.hero.revealTitle,
                  message: [DEMO_CONFIG.hero.revealDescription],
                  signature: DEMO_CONFIG.couple.partnerOne || undefined,
                  coupleNames: DEMO_CONFIG.couple.partnerTwo
                    ? `${DEMO_CONFIG.couple.partnerOne} ❤️ ${DEMO_CONFIG.couple.partnerTwo}`
                    : undefined,
                  letter: {
                    subject: DEMO_CONFIG.letter.title,
                    content: DEMO_CONFIG.letter.content,
                  },
                }
              : undefined
          }
          media={{
            videos: DEMO_CONFIG.videos,
            voiceMessages: DEMO_CONFIG.voiceMessages,
          }}
          timeline={DEMO_CONFIG.timeline}
          wishes={DEMO_CONFIG.guestWishes}
        />
      </section>
    );
  }

  // Demo complete - show CTA
  if (demoComplete) {
    return (
      <section
        className="relative overflow-hidden py-12 sm:py-16"
        style={{
          backgroundColor: "#0F0F0F",
          backgroundImage: `
            radial-gradient(ellipse at 20% 30%, rgba(201, 168, 76, 0.06) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(201, 168, 76, 0.05) 0%, transparent 50%)
          `,
        }}
        aria-label="Demo Complete"
      >
        <BackgroundGlow />
        <FloatingParticles count={12} />

        <motion.div
          className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center text-center gap-6"
          >
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-5xl mb-2"
            >
              💝
            </motion.div>

            <h2
              className="font-serif font-bold leading-[1.1] tracking-tight"
              style={{
                color: WARM_WHITE,
                fontSize: "clamp(1.75rem, 4.5vw, 2.5rem)",
              }}
            >
              Ready to create your own<br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${LUXURY_GOLD}, #D4B06A, ${LUXURY_GOLD})`,
                }}
              >
                unforgettable surprise?
              </span>
            </h2>

            <p
              className="text-sm sm:text-base leading-relaxed font-light max-w-md"
              style={{ color: "rgba(245, 240, 235, 0.6)" }}
            >
              Design a private or public celebration that will touch their heart forever
            </p>

            <motion.div
              className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider relative overflow-hidden w-full sm:w-auto justify-center"
                style={{
                  background: `linear-gradient(135deg, ${LUXURY_GOLD}, #D4B06A)`,
                  color: "#0F0F0F",
                  boxShadow: `0 6px 25px rgba(201,168,76,0.25)`,
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 10px 35px rgba(201,168,76,0.35)`,
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Create My Surprise
                  <ArrowRight className="w-4 h-4" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/25"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.a>

              <motion.button
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold tracking-wider w-full sm:w-auto justify-center"
                style={{
                  border: `1px solid ${GOLD_BORDER}`,
                  color: LUXURY_GOLD,
                  backgroundColor: "rgba(201, 168, 76, 0.02)",
                }}
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "rgba(201, 168, 76, 0.06)",
                  borderColor: "rgba(201, 168, 76, 0.4)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-3.5 h-3.5" />
                Replay Demo
              </motion.button>
            </motion.div>

            <motion.div
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-light"
              style={{ color: "rgba(245, 240, 235, 0.35)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {["Private or Public", "Works on Mobile", "Delivered by LoveVerse"].map(
                (text, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: LUXURY_GOLD }} />
                    {text}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    );
  }

  // Marketing view
  return (
    <section
      className="relative overflow-hidden py-12 sm:py-16"
      style={{
        backgroundColor: "#0F0F0F",
        backgroundImage: `
          radial-gradient(ellipse at 20% 30%, rgba(201, 168, 76, 0.06) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 70%, rgba(201, 168, 76, 0.05) 0%, transparent 50%)
        `,
      }}
      aria-label="Create a LoveVerse Surprise"
    >
      <BackgroundGlow />
      <FloatingParticles count={12} />

      <motion.div
        className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-14 items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* LEFT - Gift */}
          <motion.div
            className="order-2 lg:order-1 flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative">
              {/* Soft glow */}
              <motion.div
                className="absolute inset-0 blur-3xl"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                style={{
                  background: `radial-gradient(circle, ${GOLD_GLOW} 0%, transparent 70%)`,
                }}
              />

              {/* Gift with subtle hover */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative"
              >
                <LuxuryGift />
              </motion.div>

              {/* Floating sparkles */}
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute pointer-events-none"
                  style={{
                    top: `${15 + (i * 25)}%`,
                    left: `${10 + (i * 20)}%`,
                  }}
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 4 + i * 0.5,
                    delay: i * 0.8,
                  }}
                >
                  <Sparkles className="w-2.5 h-2.5" style={{ color: LUXURY_GOLD }} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT - Content */}
          <motion.div
            className="order-1 lg:order-2 flex flex-col items-center lg:items-start text-center lg:text-left"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(201, 168, 76, 0.06)",
                border: "1px solid rgba(201, 168, 76, 0.2)",
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Sparkles className="w-3 h-3" style={{ color: LUXURY_GOLD }} />
              <span
                className="text-[10px] font-semibold tracking-[0.12em] uppercase"
                style={{ color: LUXURY_GOLD }}
              >
                Luxury Surprise Experience
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="font-serif font-bold leading-[1.1] tracking-tight mb-4"
              style={{
                color: WARM_WHITE,
                fontSize: "clamp(1.75rem, 4.5vw, 2.5rem)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Create Moments They'll
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${LUXURY_GOLD}, #D4B06A, ${LUXURY_GOLD})`,
                }}
              >
                Never Forget
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-sm sm:text-base leading-relaxed font-light mb-6 max-w-md"
              style={{ color: "rgba(245, 240, 235, 0.6)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Design private surprises or public celebrations—cinematic countdowns, love letters,
              and cherished memories crafted with elegance.
            </motion.p>

            {/* Private vs Public Cards */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 w-full max-w-lg"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              {/* Private Card */}
              <motion.div
                className="relative p-5 rounded-2xl overflow-hidden group cursor-default"
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(201, 168, 76, 0.15)",
                  backdropFilter: "blur(10px)",
                }}
                whileHover={{
                  y: -3,
                  borderColor: "rgba(201, 168, 76, 0.35)",
                }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 60%)",
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: "rgba(201, 168, 76, 0.1)", border: "1px solid rgba(201, 168, 76, 0.2)" }}>
                    <Lock className="w-4 h-4" style={{ color: LUXURY_GOLD }} />
                  </div>
                  <h3
                    className="text-xs font-semibold tracking-wide mb-1"
                    style={{ color: WARM_WHITE }}
                  >
                    Private Surprise
                  </h3>
                  <p
                    className="text-[11px] font-light leading-relaxed"
                    style={{ color: "rgba(245, 240, 235, 0.5)" }}
                  >
                    Only one special person accesses this moment. Intimate, personal, unforgettable.
                  </p>
                </div>
              </motion.div>

              {/* Public Card */}
              <motion.div
                className="relative p-5 rounded-2xl overflow-hidden group cursor-default"
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(201, 168, 76, 0.15)",
                  backdropFilter: "blur(10px)",
                }}
                whileHover={{
                  y: -3,
                  borderColor: "rgba(201, 168, 76, 0.35)",
                }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.08) 0%, transparent 60%)",
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: "rgba(201, 168, 76, 0.1)", border: "1px solid rgba(201, 168, 76, 0.2)" }}>
                    <Globe className="w-4 h-4" style={{ color: LUXURY_GOLD }} />
                  </div>
                  <h3
                    className="text-xs font-semibold tracking-wide mb-1"
                    style={{ color: WARM_WHITE }}
                  >
                    Public Homepage
                  </h3>
                  <p
                    className="text-[11px] font-light leading-relaxed"
                    style={{ color: "rgba(245, 240, 235, 0.5)" }}
                  >
                    A beautiful public celebration page. Collect wishes from everyone who matters.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Premium Highlights */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-6 w-full max-w-lg"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
            >
              {PREMIUM_HIGHLIGHTS.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <motion.div
                    key={highlight.title}
                    className="relative p-4 rounded-xl text-center"
                    style={{
                      background: "rgba(255, 255, 255, 0.02)",
                      border: "1px solid rgba(201, 168, 76, 0.08)",
                    }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.95 + index * 0.05 }}
                    whileHover={{
                      y: -2,
                      borderColor: "rgba(201, 168, 76, 0.25)",
                    }}
                  >
                    <motion.div
                      className="mx-auto mb-2"
                      animate={{ y: [0, -2, 0] }}
                      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    >
                      <Icon className="w-4 h-4 mx-auto" style={{ color: LUXURY_GOLD }} />
                    </motion.div>
                    <h4
                      className="text-[11px] font-semibold tracking-wide mb-1"
                      style={{ color: WARM_WHITE }}
                    >
                      {highlight.title}
                    </h4>
                    <p
                      className="text-[10px] font-light leading-snug"
                      style={{ color: "rgba(245, 240, 235, 0.45)" }}
                    >
                      {highlight.description}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-3 mb-5 w-full max-w-md"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold tracking-wider relative overflow-hidden w-full sm:w-auto justify-center"
                style={{
                  background: `linear-gradient(135deg, ${LUXURY_GOLD}, #D4B06A)`,
                  color: "#0F0F0F",
                  boxShadow: `0 6px 25px rgba(201,168,76,0.25)`,
                }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 10px 35px rgba(201,168,76,0.35)`,
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Create My Surprise
                  <ArrowRight className="w-4 h-4" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-white/25"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.a>

              <motion.button
                onClick={handleDemoStart}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs font-semibold tracking-wider w-full sm:w-auto justify-center"
                style={{
                  border: `1px solid ${GOLD_BORDER}`,
                  color: LUXURY_GOLD,
                  backgroundColor: "rgba(201, 168, 76, 0.02)",
                }}
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "rgba(201, 168, 76, 0.06)",
                  borderColor: "rgba(201, 168, 76, 0.4)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Play className="w-3.5 h-3.5" />
                Watch Live Experience
              </motion.button>
            </motion.div>

            {/* Reassurance */}
            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-[11px] font-light"
              style={{ color: "rgba(245, 240, 235, 0.35)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              {["Private or Public", "Works on Mobile", "Delivered by LoveVerse"].map(
                (text, i) => (
                  <span key={i} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full" style={{ backgroundColor: LUXURY_GOLD }} />
                    {text}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}