"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  CheckCircle2,
  Copy,
  Star,
  MessageCircle,
  Gem,
  Wand2,
  ArrowRight,
  Clock,
  Shield,
  Zap,
  Globe,
  BookOpen,
  Feather,
  Brain,
  Users,
} from "lucide-react";

// ─── Floating label chips ─────────────────────────────────────────────────
const floatingChips = [
  { label: "Romantic", icon: Heart, color: "from-pink-500/30 to-rose-500/10" },
  { label: "Personalized", icon: Sparkles, color: "from-amber-500/30 to-yellow-500/10" },
  { label: "Anniversary", icon: Gem, color: "from-purple-500/30 to-violet-500/10" },
  { label: "Long Distance", icon: MessageCircle, color: "from-blue-500/30 to-cyan-500/10" },
];

// ─── Multiple sample letters (rotated for freshness) ──────────────────────
const LETTER_SAMPLES = [
  {
    name: "romantic",
    lines: [
      "Dear Emily,",
      "",
      "Every sunrise reminds me of the way",
      "your smile lights up the world. There",
      "are no words that could truly capture",
      "what you mean to me, but I'll spend",
      "a lifetime trying to show you.",
      "",
      "You are my today and all of my",
      "tomorrows. Every moment with you",
      "feels like a beautiful dream I never",
      "want to wake up from.",
      "",
      "Forever yours,",
      "Alex",
    ],
  },
  {
    name: "anniversary",
    lines: [
      "My Dearest Sarah,",
      "",
      "Five years ago today, I stood beside",
      "you and made the best promise of my",
      "life. Every day since has been a",
      "gift I never knew I deserved.",
      "",
      "Through every season, every laugh,",
      "every challenge — your love has been",
      "the anchor that keeps me steady.",
      "",
      "Here's to forever.",
      "",
      "With all my love,",
      "James",
    ],
  },
  {
    name: "apology",
    lines: [
      "My Love,",
      "",
      "I've been sitting here trying to find",
      "the right words, and I realize there",
      "are no perfect words — only the truth.",
      "",
      "I was wrong, and I'm sorry. Not just",
      "for what I did, but for the hurt it",
      "caused you. You deserve better, and",
      "I'm committed to being better.",
      "",
      "Forever,",
      "Michael",
    ],
  },
  {
    name: "long-distance",
    lines: [
      "My Darling,",
      "",
      "Three thousand miles away, and yet",
      "I feel you beside me every moment.",
      "Distance has a way of making the",
      "heart grow fonder — and mine aches",
      "for you endlessly.",
      "",
      "Until we're together again, know",
      "that every sunset I watch, I think",
      "of you watching the same sky.",
      "",
      "Yours across the miles,",
      "David",
    ],
  },
  {
    name: "proposal",
    lines: [
      "My Jessica,",
      "",
      "I've imagined this moment a thousand",
      "times, and every time my heart races",
      "as if it were the first. You are",
      "my best friend, my greatest love,",
      "and my favorite person in the world.",
      "",
      "I want to wake up next to you for",
      "the rest of my life.",
      "",
      "Will you marry me?",
      "",
      "All my love,",
      "Ryan",
    ],
  },
];

// ─── Pre-typing thinking messages (fast, ~1 sec total) ────────────────────
const THINKING_MESSAGES = [
  "Thinking...",
  "Analyzing relationship",
  "Understanding tone",
  "Choosing writing style",
  "Generating",
];

// ─── Feature strip data ───────────────────────────────────────────────────
const featureStrip = [
  { label: "AI Personalized", icon: Wand2, hero: true },
  { label: "Human-like Writing", icon: Feather },
  { label: "Private & Secure", icon: Shield },
  { label: "Instant Copy", icon: Copy },
];

// ─── Statistics data ──────────────────────────────────────────────────────
const statistics = [
  { value: "500K+", label: "Love Letters Generated" },
  { value: "18", label: "Letter Categories" },
  { value: "4.9", label: "Average Rating", suffix: "★" },
];

// ─── Social proof stats (replaces quick links) ────────────────────────────
const socialProofStats = [
  { value: "500K+", label: "Letters Written", icon: Heart },
  { value: "18", label: "Categories", icon: BookOpen },
  { value: "4.9", label: "Rating", icon: Star, suffix: "★" },
  { value: "100%", label: "Private AI", icon: Shield },
];

// ─── Quick benefits ───────────────────────────────────────────────────────
const quickBenefits = [
  { icon: Zap, text: "Free to use, no sign-up required" },
  { icon: Shield, text: "Private & secure" },
  { icon: Globe, text: "Multiple relationship types" },
];

// ─── Selections data ──────────────────────────────────────────────────────
const AI_SELECTIONS = [
  { label: "Recipient", value: "Girlfriend", icon: Heart },
  { label: "Tone", value: "Romantic", icon: Star },
  { label: "Occasion", value: "Anniversary", icon: Gem },
  { label: "Writing Style", value: "Elegant", icon: Feather },
];

// ─── JSON-LD structured data ──────────────────────────────────────────────
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "LoveVerse AI Love Letter Generator",
      url: "https://loveverse.com/love-letter-generator",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      description:
        "AI-powered love letter generator that creates personalized, heartfelt letters for any relationship or occasion.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How does the AI love letter generator work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choose your recipient, tone, and occasion, and our AI crafts a unique, personalized love letter tailored to your relationship.",
          },
        },
        {
          "@type": "Question",
          name: "Is the AI love letter generator free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, LoveVerse's AI love letter generator is completely free to use with no sign-up required.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://loveverse.com" },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI Love Letter Generator",
          item: "https://loveverse.com/love-letter-generator",
        },
      ],
    },
    {
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://loveverse.com",
      logo: "https://loveverse.com/logo.png",
      description:
        "LoveVerse helps couples express their feelings with AI-powered love letters, messages, and relationship tools.",
    },
    {
      "@type": "WebSite",
      name: "LoveVerse",
      url: "https://loveverse.com",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://loveverse.com/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

// ─── Check if user prefers reduced motion ─────────────────────────────────
function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return prefersReducedMotion;
}

// ─── Check if device is touch ─────────────────────────────────────────────
function useIsTouchDevice() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setIsTouch(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isTouch;
}

// ─── Typing animation component ───────────────────────────────────────────
function TypingAnimation({ reducedMotion }: { reducedMotion: boolean }) {
  const [phase, setPhase] = useState<"thinking" | "typing" | "done">("thinking");
  const [thinkingIndex, setThinkingIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pick a random sample letter
  const [sampleIndex] = useState(() =>
    Math.floor(Math.random() * LETTER_SAMPLES.length)
  );
  const TYPING_LINES = LETTER_SAMPLES[sampleIndex].lines;

  // Pre-typing thinking phase (faster: ~250ms per message, ~1 sec total)
  useEffect(() => {
    if (phase !== "thinking") return;
    if (reducedMotion) {
      setPhase("typing");
      return;
    }

    if (thinkingIndex < THINKING_MESSAGES.length - 1) {
      const timeout = setTimeout(() => {
        setThinkingIndex((prev) => prev + 1);
      }, 500);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setPhase("typing");
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [thinkingIndex, phase, reducedMotion]);

  // Typing effect
  useEffect(() => {
    if (phase !== "typing") return;
    if (reducedMotion) {
      setVisibleLines(TYPING_LINES.length);
      setPhase("done");
      return;
    }

    if (visibleLines >= TYPING_LINES.length) {
      setPhase("done");
      return;
    }

    const line = TYPING_LINES[visibleLines];
    if (!line || currentChar >= line.length) {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
        setCurrentChar(0);
      }, 180);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setCurrentChar((prev) => prev + 1);
    }, 18 + Math.random() * 12);

    return () => clearTimeout(timeout);
  }, [visibleLines, currentChar, phase, reducedMotion, TYPING_LINES]);

  // Blinking cursor
  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  // Auto-scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleLines, currentChar, thinkingIndex, phase]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[180px] max-h-[260px] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent pr-2"
    >
      {/* Paper texture background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)'/%3E%3C/svg%3E")`,
          backgroundSize: "400px 400px",
        }}
      />

      {/* Paper watermark */}
      <div
        className="absolute inset-0 pointer-events-none select-none flex items-center justify-center opacity-[0.02]"
        aria-hidden="true"
      >
        <span className="text-[120px] sm:text-[180px] font-serif font-bold text-white tracking-widest">
          LV
        </span>
      </div>

      {/* Thinking phase */}
      {phase === "thinking" && (
        <div className="space-y-1.5">
          {THINKING_MESSAGES.slice(0, thinkingIndex + 1).map((msg, i) => (
            <div
              key={msg}
              className="flex items-center gap-2 text-sm sm:text-base text-white/60 font-light"
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400/70 animate-pulse" />
              {msg}
            </div>
          ))}
        </div>
      )}

      {/* Typing phase */}
      {phase === "typing" && (
        <>
          {TYPING_LINES.slice(0, visibleLines).map((line, i) => (
            <div
              key={i}
              className="text-sm sm:text-base leading-8 sm:leading-9 text-white/80 font-light"
            >
              {line || "\u00A0"}
            </div>
          ))}

          {visibleLines < TYPING_LINES.length && (
            <div className="text-sm sm:text-base leading-8 sm:leading-9 text-white/80 font-light">
              {TYPING_LINES[visibleLines]?.slice(0, currentChar) || ""}
              <span
                className={`inline-block w-[2px] h-[18px] sm:h-[22px] bg-white align-middle ml-0.5 transition-opacity ${
                  showCursor ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  boxShadow: showCursor
                    ? "0 0 6px rgba(255,255,255,0.6), 0 0 12px rgba(255,255,255,0.3)"
                    : "none",
                }}
              />
            </div>
          )}
        </>
      )}

      {/* Done phase */}
      {phase === "done" && (
        <>
          {TYPING_LINES.map((line, i) => (
            <div
              key={i}
              className="text-sm sm:text-base leading-8 sm:leading-9 text-white/80 font-light"
            >
              {line || "\u00A0"}
            </div>
          ))}
        </>
      )}

      {/* Status indicator */}
      <div className="mt-3 flex items-center gap-2 text-[11px] sm:text-xs font-mono">
        {phase === "thinking" && (
          <span className="flex items-center gap-1.5 text-white/40">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Thinking...
          </span>
        )}
        {phase === "typing" && (
          <span className="flex items-center gap-1.5 text-white/40">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Generating...
          </span>
        )}
        {phase === "done" && (
          <span className="flex items-center gap-1.5 text-emerald-400/60 font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Completed
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────
export default function LoveLetterGeneratorSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [checkmarkVisible, setCheckmarkVisible] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const isTouch = useIsTouchDevice();

  // Sequential checkmark animation
  useEffect(() => {
    if (!isVisible) return;
    if (reducedMotion) {
      setCheckmarkVisible(4);
      return;
    }
    const t1 = setTimeout(() => setCheckmarkVisible(1), 300);
    const t2 = setTimeout(() => setCheckmarkVisible(2), 600);
    const t3 = setTimeout(() => setCheckmarkVisible(3), 900);
    const t4 = setTimeout(() => setCheckmarkVisible(4), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isVisible, reducedMotion]);

  // Throttled parallax glow effect
  const rafRef = useRef<number | null>(null);
  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isTouch || reducedMotion) return;
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        if (!sectionRef.current) {
          rafRef.current = null;
          return;
        }
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
        rafRef.current = null;
      });
    },
    [isTouch, reducedMotion]
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#0F0F14] py-12 sm:py-24 lg:py-36"
    >
      {/* ─── JSON-LD STRUCTURED DATA ─── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ─── LUXURY BACKGROUND LAYERS ─── */}

      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F14] via-[#14111A] to-[#0F0F14]" />

      {/* Radial amber glow - follows mouse (disabled on touch) */}
      {!isTouch && !reducedMotion && (
        <div
          className="absolute pointer-events-none transition-all duration-700 ease-out"
          style={{
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div className="h-[500px] w-[500px] sm:h-[700px] sm:w-[700px] rounded-full bg-[#D16D8A]/8 blur-[120px]" />
        </div>
      )}

      {/* Soft burgundy glow - fixed */}
      <div className="absolute top-[-200px] right-[-200px] h-[600px] w-[600px] rounded-full bg-[#5D2333]/20 blur-[150px]" />
      <div className="absolute bottom-[-300px] left-[-200px] h-[500px] w-[500px] rounded-full bg-[#B76E79]/10 blur-[140px]" />

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "256px 256px",
        }}
      />
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main content wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* ═══ LEFT COLUMN: HERO TEXT ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {/* Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-xl px-3.5 py-1.5 mb-5 sm:mb-6">
              <Wand2 className="w-3 h-3 text-[#D16D8A]" aria-hidden="true" />
              <span className="text-[10px] sm:text-xs text-white/50 font-semibold tracking-[0.15em] uppercase">
                AI Writing Studio
              </span>
            </div>

            {/* Section heading */}
            <h2 className="text-white font-serif text-[2rem] sm:text-[2.5rem] lg:text-[3.3rem] leading-[1.15] tracking-[-0.03em] mb-4 sm:mb-5">
              Love Letters That Feel
              <br />
              <span className="bg-gradient-to-r from-[#D16D8A] via-[#E8929A] to-[#D16D8A] bg-clip-text text-transparent">
                Personal, Not Generated.
              </span>
            </h2>

            {/* Description */}
            <p className="text-white/50 text-[13px] sm:text-[15px] leading-8 sm:leading-9 max-w-xl mb-6 sm:mb-7">
              Tell your story with AI that understands your relationship. Choose
              your recipient, tone, and occasion — then watch as your unique love
              letter writes itself.
            </p>

            {/* Floating chips (moved below heading) */}
            <div className="flex gap-2 sm:gap-3 mb-6 sm:mb-8 flex-wrap justify-center lg:justify-start">
              {floatingChips.map((chip, i) => {
                const Icon = chip.icon;
                return (
                  <motion.div
                    key={chip.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl px-3 py-1.5 sm:px-4 sm:py-2 snap-start shrink-0"
                  >
                    <Icon className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#D16D8A]" aria-hidden="true" />
                    <span className="text-[10px] sm:text-xs text-white/70 font-medium whitespace-nowrap">
                      {chip.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 mb-6 sm:mb-8">
              {statistics.map((stat) => (
                <div key={stat.label}>
                  <div className="text-white font-semibold text-lg sm:text-xl tracking-tight">
                    {stat.value}
                    {stat.suffix && (
                      <span className="text-amber-400/80 ml-0.5">{stat.suffix}</span>
                    )}
                  </div>
                  <div className="text-white/40 text-[10px] sm:text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTAs - Primary + Secondary */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-5 sm:mb-6">
              <Link
                href="/love-letter-generator"
                aria-label="Generate your personalized AI love letter"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D16D8A] to-[#B76E79] hover:from-[#D16D8A]/90 hover:to-[#B76E79]/90 text-white text-sm sm:text-base font-medium px-5 sm:px-6 py-2.5 sm:py-3 transition-all duration-200 shadow-lg shadow-[#D16D8A]/20 hover:shadow-[#D16D8A]/30"
              >
                Generate My Letter
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/love-letters"
                aria-label="Explore love letter examples and inspiration"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] hover:border-white/[0.2] bg-white/[0.04] hover:bg-white/[0.08] text-white/70 hover:text-white text-sm sm:text-base font-medium px-5 sm:px-6 py-2.5 sm:py-3 transition-all duration-200"
              >
                <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                Explore Love Letters
              </Link>
            </div>

            {/* Quick Benefits */}
            <div className="space-y-2">
              {quickBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.text} className="flex items-center gap-2">
                    <Icon className="w-3 h-3 text-[#D16D8A]/60" aria-hidden="true" />
                    <span className="text-white/40 text-[11px] sm:text-xs">{benefit.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ═══ RIGHT COLUMN: AI EDITOR CARD ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="relative w-full max-w-[620px] mx-auto rounded-2xl sm:rounded-3xl border border-[#D16D8A]/12 bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:shadow-[0_30px_80px_rgba(0,0,0,0.4)] overflow-hidden">
              {/* Inner glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] w-[80%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Card header with macOS window controls */}
              <div className="px-4 sm:px-5 md:px-6 lg:px-7 pt-5 sm:pt-7 pb-4 sm:pb-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  {/* macOS-style window controls */}
                  <div className="flex items-center gap-1.5 mr-1" aria-hidden="true">
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F57]" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FEBC2E]" />
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#28C840]" />
                  </div>
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#D16D8A]/20 to-[#B76E79]/10 border border-white/10">
                    <Wand2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D16D8A]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-semibold text-sm sm:text-base truncate">LoveVerse AI</h3>
                    <p className="text-white/30 text-[10px] sm:text-xs">Emotion Engine v2</p>
                  </div>
                  {/* AI model indicator */}
                  <div className="hidden sm:flex items-center gap-1.5 ml-auto mr-2 px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.06]">
                    <Brain className="w-2.5 h-2.5 text-[#D16D8A]/70" aria-hidden="true" />
                    <span className="text-[9px] text-white/35 font-mono tracking-tight whitespace-nowrap">
                      Emotion AI
                    </span>
                  </div>
                  {/* Status dot */}
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400/80 animate-pulse" />
                    <span className="text-[10px] sm:text-xs text-white/40">Ready</span>
                  </div>
                </div>
              </div>

              {/* Card body - Selections with sequential checkmarks */}
              <div className="px-4 sm:px-5 md:px-6 lg:px-7 py-4 sm:py-5 space-y-3 sm:space-y-4">
                {AI_SELECTIONS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex flex-col sm:flex-row items-start sm:items-center gap-2 rounded-xl bg-white/[0.04] border border-white/[0.06] px-3.5 sm:px-4 py-2.5 sm:py-3"
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D16D8A]" aria-hidden="true" />
                        <span className="text-white/50 text-[11px] sm:text-sm">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span className="text-white text-[11px] sm:text-sm font-medium">{item.value}</span>
                        <AnimatePresence mode="wait">
                          {checkmarkVisible > idx && (
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ type: "spring", stiffness: 300, damping: 15 }}
                            >
                              <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400/80" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="mx-4 sm:mx-5 md:mx-6 lg:mx-7 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* Typing animation area */}
              <div className="px-4 sm:px-5 md:px-6 lg:px-7 py-4 sm:py-6">
                <TypingAnimation reducedMotion={reducedMotion} />
              </div>

              {/* Bottom bar */}
              <div className="px-4 sm:px-5 md:px-6 lg:px-7 py-3 sm:py-4 border-t border-white/[0.06] bg-white/[0.02]">
                <div className="flex items-center justify-between text-[10px] sm:text-xs text-white/30">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    AI-powered • Private
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    ≈ 2 min read
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-3 h-3 text-[#D16D8A]/60" aria-hidden="true" />
                    LoveVerse
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ═══ BOTTOM FEATURE STRIP ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-4 gap-3 sm:gap-0 sm:divide-x divide-white/[0.06]"
        >
          {featureStrip.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.label}
                className={`flex items-center gap-2.5 sm:gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl sm:rounded-none sm:border-0 sm:first:rounded-l-2xl sm:last:rounded-r-2xl justify-center ${
                  feature.hero
                    ? "ring-1 ring-[#D16D8A]/25 px-3 sm:px-5 py-3 sm:py-4"
                    : "px-3 sm:px-5 py-3 sm:py-4"
                }`}
              >
                <div
                  className={`flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-lg border ${
                    feature.hero
                      ? "bg-gradient-to-br from-[#D16D8A]/25 to-[#B76E79]/10 border-[#D16D8A]/20"
                      : "bg-white/[0.04] border-white/5"
                  }`}
                >
                  <Icon
                    className={`w-3 h-3 sm:w-4 sm:h-4 ${
                      feature.hero ? "text-[#D16D8A]" : "text-white/40"
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className={`text-[11px] sm:text-sm font-medium ${
                    feature.hero ? "text-white" : "text-white/40"
                  }`}
                >
                  {feature.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* ─── SEO EDITORIAL CONTENT ─── */}
      <div className="relative z-10 mt-16 sm:mt-24 lg:mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-white/[0.06] pt-12 sm:pt-16 lg:pt-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-white font-serif text-[clamp(1.4rem,3vw,2.4rem)] leading-tight mb-5 sm:mb-8 tracking-[-0.02em]">
              AI Love Letter Generator
            </h2>
            <div className="space-y-4 sm:space-y-6 text-white/40 text-[13px] sm:text-[15px] leading-[1.9]">
              <p>
                LoveVerse is the most thoughtful{" "}
                <Link href="/love-letter-generator" className="text-[#D16D8A]/80 hover:text-[#D16D8A] underline underline-offset-2 transition-colors">
                  AI love letter generator
                </Link>{" "}
                designed to help you express your deepest feelings with authenticity
                and grace. Whether you're crafting romantic notes, anniversary
                letters, or heartfelt apologies, our AI creates messages that feel
                personal and true to your voice.
              </p>
              <p>
                Choose your recipient, tone, and occasion, and let our{" "}
                <Link href="/love-letter-generator" className="text-[#D16D8A]/80 hover:text-[#D16D8A] underline underline-offset-2 transition-colors">
                  love letter generator
                </Link>{" "}
                create something uniquely yours in seconds. Every letter is private,
                secure, and completely free. Whether you're celebrating an
                anniversary, saying sorry, or reminding someone how much they mean to
                you — LoveVerse helps you find the perfect words every time.
              </p>
            </div>

            {/* Trusted by couples worldwide */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 sm:mt-14"
            >
              <h3 className="text-white/50 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase mb-5 sm:mb-7 text-center">
                Trusted by couples worldwide
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {socialProofStats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-4 sm:py-5 backdrop-blur-xl"
                    >
                      <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#D16D8A]/15 to-[#B76E79]/5 border border-white/5">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D16D8A]" aria-hidden="true" />
                      </div>
                      <div className="text-center">
                        <div className="text-white font-semibold text-sm sm:text-base tracking-tight">
                          {stat.value}
                          {stat.suffix && (
                            <span className="text-amber-400/80 ml-0.5">{stat.suffix}</span>
                          )}
                        </div>
                        <div className="text-white/40 text-[10px] sm:text-xs mt-0.5">{stat.label}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10 sm:mt-14 text-center"
            >
              <Link
                href="/love-letter-generator"
                aria-label="Create your personalized AI love letter"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D16D8A] to-[#B76E79] hover:from-[#D16D8A]/90 hover:to-[#B76E79]/90 text-white text-sm sm:text-base font-medium px-6 sm:px-8 py-3 sm:py-3.5 transition-all duration-200 shadow-lg shadow-[#D16D8A]/20 hover:shadow-[#D16D8A]/30"
              >
                Write Your Love Letter
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Version footer */}
      <div className="relative z-10 mt-12 sm:mt-16 text-center">
        <span className="text-white/[0.03] text-[10px] sm:text-xs font-mono tracking-widest select-none">
          LoveVerse AI v2
        </span>
      </div>
    </section>
  );
}