"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import ReactConfetti from "react-confetti";
import {
  Heart,
  Sparkles,
  Wand2,
  ChevronRight,
  X,
  Star,
  Zap,
  BookOpen,
  Users,
  MessageCircle,
  Shield,
  Sparkle,
} from "lucide-react";

/* ========== CINEMATIC DESIGN TOKENS ========== */
const colors = {
  luxuryRose: "#C44F78",
  deepBurgundy: "#7D314C",
  dustyRose: "#D76B91",
  warmIvory: "#FFF9F8",
  pearlWhite: "#FFFDFB",
  charcoal: "#2C2330",
  champagneGold: "#C9A84C",
  warmBlush: "#FCE8EE",
};

/* Luxury cubic-bezier easings */
const CINEMATIC_EASE = [0.65, 0, 0.35, 1] as const;
const GOLDEN_EASE = [0.25, 0.46, 0.45, 0.94] as const;
const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

/* ---------- CINEMATIC LIGHT LAYER ---------- */
function LuxuryLightLayer() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Key light - warm champagne top-left */}
      <motion.div
        className="absolute top-[-140px] left-[-100px] w-[600px] sm:w-[750px] h-[600px] sm:h-[750px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(201,168,76,0.08) 0%, rgba(255,143,181,0.04) 40%, transparent 70%)`,
        }}
        animate={{
          x: [0, 35, -25, 12, 0],
          y: [0, -24, 18, -12, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Fill light - warm white top-right */}
      <motion.div
        className="absolute top-[-100px] right-[-80px] w-[500px] sm:w-[650px] h-[500px] sm:h-[650px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.1) 25%, transparent 60%)`,
        }}
        animate={{
          x: [0, -30, 18, -8, 0],
          y: [0, 18, -28, 8, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Backlight - soft rose bottom */}
      <motion.div
        className="absolute bottom-[-120px] left-[25%] w-[500px] sm:w-[650px] h-[400px] sm:h-[500px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(196,79,120,0.06) 0%, transparent 60%)`,
        }}
        animate={{
          x: [0, 20, -30, 12, 0],
          y: [0, -12, 24, -18, 0],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Edge light - gold accent */}
      <motion.div
        className="absolute top-[20%] right-[5%] w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 60%)`,
        }}
        animate={{
          x: [0, -18, 22, -12, 0],
          y: [0, 18, -12, 6, 0],
          opacity: [0.4, 0.7, 0.4, 0.6, 0.4],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* ---------- NOISE TEXTURE OVERLAY ---------- */
function NoiseTexture() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.02] mix-blend-multiply"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "256px 256px",
      }}
      aria-hidden="true"
    />
  );
}

/* ---------- FLOATING HEARTS ---------- */
function FloatingHearts({ active }: { active: boolean }) {
  if (!active) return null;
  const hearts = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    x: 20 + Math.random() * 60,
    delay: Math.random() * 0.8,
    scale: 0.4 + Math.random() * 0.6,
    duration: 1.2 + Math.random() * 1.2,
    size: 12 + Math.random() * 20,
  }));
  return (
    <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-[20%]"
          style={{ left: `${h.x}%` }}
          initial={{ opacity: 0, y: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0.6, 0],
            y: -600 - Math.random() * 400,
            x: [0, (Math.random() - 0.5) * 120],
            scale: [0, h.scale, h.scale * 0.8, 0],
          }}
          transition={{ duration: h.duration, delay: h.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill="none" style={{ filter: `drop-shadow(0 2px 6px ${colors.luxuryRose}44)` }}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill={`hsl(${340 + h.id * 3}, ${50 + h.id * 2}%, ${58 + h.id * 1.5}%)`} />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- CONFETTI ---------- */
function ConfettiEffect({ active }: { active: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;
  return (
    <ReactConfetti
      run={active} recycle={false} numberOfPieces={120}
      width={window.innerWidth} height={window.innerHeight}
      colors={[colors.luxuryRose, colors.dustyRose, colors.deepBurgundy, "#e8a0b8", "#f0c4d0"]}
      tweenDuration={2000}
      confettiSource={{ x: window.innerWidth / 2, y: window.innerHeight * 0.4, w: 0, h: 0 }}
    />
  );
}

/* ---------- LUXURY MODAL ---------- */
function LuxuryModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => { if (e.key === "Escape") onClose(); }, [onClose]);
  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);
  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div key="luxury-modal" className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-8"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
          role="dialog" aria-modal="true" aria-labelledby="hero-modal-title"
        >
          <motion.div key="luxury-backdrop" className="absolute inset-0 bg-[#2C2330]/70 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}
          />
          <motion.div key="luxury-card" className="relative w-full max-w-[400px]"
            initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }} transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <button onClick={onClose} className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center transition-colors" aria-label="Close modal"><X size={14} className="text-white" /></button>
              <div className="px-6 pt-14 pb-10 text-center bg-gradient-to-br from-[#C44F78] via-[#D76B91] to-[#C44F78]">
                <motion.div className="inline-flex mb-4" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 350, damping: 14, delay: 0.15 }}>
                  <div className="w-[68px] h-[68px] rounded-full bg-white/20 flex items-center justify-center border-2 border-white/30"><Heart className="fill-white text-white" size={28} /></div>
                </motion.div>
                <motion.h2 id="hero-modal-title" className="text-[26px] sm:text-[30px] font-black text-white leading-[1.15]"
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }}
                >
                  Congratulations!<br /><span className="text-white/90 text-[20px] sm:text-[24px] font-bold">You said YES to Love ❤️</span>
                </motion.h2>
              </div>
              <div className="px-6 pt-5 pb-6 text-center bg-white">
                <motion.p className="text-[#475569] text-[14px] leading-relaxed mb-5"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }}
                >
                  Every unforgettable love story begins with a magical moment. Create proposal pages, romantic surprises and featured celebrations on LoveVerse.
                </motion.p>
                <motion.div className="flex flex-col sm:flex-row gap-2.5"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.4 }}
                >
                  <Link href="/contact-us-surprise" className="flex-1 h-[48px] rounded-xl bg-gradient-to-r from-[#C44F78] to-[#7D314C] text-white font-bold text-[14px] flex items-center justify-center shadow-[0_4px_12px_rgba(196,79,120,0.2)] hover:shadow-[0_6px_16px_rgba(196,79,120,0.3)] hover:-translate-y-[1px] transition-all duration-200 active:translate-y-0">Create My Surprise</Link>
                  <Link href="/" className="flex-1 h-[48px] rounded-xl bg-white border border-[#f0e4e8] text-[#2C2330] font-bold text-[14px] flex items-center justify-center hover:border-[#D76B91]/40 hover:bg-[#FFF9F8] transition-all duration-200 active:scale-[0.98]">Explore LoveVerse</Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- TYPING INDICATOR ---------- */
function TypingDots() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1 h-1 rounded-full inline-block"
          style={{ backgroundColor: `${colors.luxuryRose}66` }}
          animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -2, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ========== MAIN HERO COMPONENT ========== */
export default function Hero() {
  const [yesPressed, setYesPressed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [noPhase, setNoPhase] = useState<"initial" | "maybe" | "loveverse" | "yes">("initial");

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  useEffect(() => {
    if (noPhase === "maybe") {
      const t = setTimeout(() => setNoPhase("loveverse"), 2000);
      return () => clearTimeout(t);
    }
  }, [noPhase]);

  const handleYes = useCallback(() => {
    if (yesPressed) return;
    setYesPressed(true);
    setShowHearts(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3500);
    setTimeout(() => setShowHearts(false), 4500);
    setTimeout(() => setModalOpen(true), 1200);
  }, [yesPressed]);

  const handleNo = useCallback(() => {
    if (yesPressed) return;
    if (noPhase === "initial") setNoPhase("maybe");
    else if (noPhase === "loveverse") handleYes();
  }, [yesPressed, noPhase, handleYes]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden min-h-screen pt-20 sm:pt-24 lg:pt-32 pb-0"
      style={{ background: "linear-gradient(180deg, #FFFDFE 0%, #FFF9FB 50%, #FFFFFF 100%)" }}
    >
      {/* Luxury light layer + noise texture */}
      <LuxuryLightLayer />
      <NoiseTexture />

      {/* Content with gentle parallax */}
      <motion.div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8" style={{ y: parallaxY }}>
        <div className="grid lg:grid-cols-[minmax(0,620px)_1fr] gap-12 lg:gap-20 items-start">
          {/* ===== LEFT CONTENT ===== */}
          <div className="order-1 lg:order-1 text-center lg:text-left max-w-[620px]">
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border mx-auto lg:mx-0"
              style={{ backgroundColor: colors.pearlWhite, borderColor: `${colors.dustyRose}22`, boxShadow: `0 1px 4px ${colors.charcoal}06` }}
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Heart size={10} style={{ fill: colors.luxuryRose, color: colors.luxuryRose }} />
              <span className="text-xs font-semibold" style={{ color: colors.luxuryRose }}>Trusted by 500K+ Couples Worldwide</span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              className="mt-8 mx-auto max-w-[420px] sm:max-w-[580px] lg:max-w-none text-center lg:text-left font-black leading-[0.9] tracking-[-0.04em] text-[clamp(2.5rem,9vw,4rem)]"
              style={{ color: colors.charcoal }}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            >
              Create Unforgettable<br />
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.dustyRose}, ${colors.luxuryRose})` }}>Memories Together</span>
            </motion.h1>

            {/* Supporting subtitle */}
            <motion.p
              className="mt-4 mx-auto max-w-[420px] sm:max-w-[580px] lg:max-w-none text-center lg:text-left text-sm font-medium tracking-wide"
              style={{ color: "#9B8B9B" }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            >
              Proposal Pages &middot; Love Letters &middot; Surprises
            </motion.p>

            {/* Paragraph — wider at 560px */}
            <motion.p
              className="mt-6 mx-auto max-w-[480px] lg:max-w-[560px] px-2 text-center lg:text-left leading-[1.9] text-[15px] sm:text-[16px]"
              style={{ color: "#6B5B6B" }}
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              LoveVerse helps you express what words alone can't capture. From surprise proposals to anniversary celebrations, create beautiful moments that tell your unique love story.
            </motion.p>

            {/* Premium quote block */}
            <motion.div
              className="mt-6 mx-auto lg:mx-0 inline-flex items-start gap-3 max-w-[480px] lg:max-w-[560px]"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            >
              <span className="text-[32px] leading-none font-serif select-none hidden sm:block" style={{ color: `${colors.luxuryRose}55` }} aria-hidden="true">&ldquo;</span>
              <p className="text-[14px] leading-relaxed" style={{ color: "#8B7B8B" }}>Every unforgettable relationship deserves unforgettable memories.</p>
            </motion.div>

            {/* Trust row — AI Powered highlighted */}
            <motion.div
              className="mt-10 mx-auto lg:mx-0 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2"
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
              <div className="flex items-center gap-1.5">
                <div className="flex">{[1,2,3,4,5].map((s) => (<Star key={s} size={14} className="fill-[#D4B06A] text-[#D4B06A]" />))}</div>
                <span className="text-sm font-bold" style={{ color: colors.charcoal }}>4.9</span>
              </div>
              <div className="w-px h-3.5" style={{ backgroundColor: `${colors.dustyRose}1a` }} />
              <div className="flex items-center gap-1.5">
                <Heart size={11} style={{ color: colors.luxuryRose }} />
                <span className="text-sm" style={{ color: "#6B5B6B" }}>500K+ Memories</span>
              </div>
              <div className="w-px h-3.5" style={{ backgroundColor: `${colors.dustyRose}1a` }} />
              <div className="flex items-center gap-1.5">
                <Users size={11} style={{ color: colors.luxuryRose }} />
                <span className="text-sm" style={{ color: "#6B5B6B" }}>100K+ Readers</span>
              </div>
              <div className="w-px h-3.5" style={{ backgroundColor: `${colors.dustyRose}1a` }} />
              <div className="flex items-center gap-1.5" style={{ backgroundColor: `${colors.luxuryRose}0d`, padding: "2px 8px", borderRadius: "999px", border: `1px solid ${colors.luxuryRose}1a` }}>
                <Zap size={11} style={{ color: colors.luxuryRose }} />
                <span className="text-sm font-semibold" style={{ color: colors.luxuryRose }}>AI Powered</span>
              </div>
            </motion.div>

            {/* Buttons */}
            <motion.div
              className="mt-10 flex flex-col lg:flex-row items-center lg:items-start gap-5 w-full"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
            >
              <motion.div whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 15 } }} whileTap={{ scale: 0.98 }}>
                <Link href="/contact-us-surprise"
                  className="group flex items-center justify-between gap-4 h-[68px] sm:h-[76px] px-6 sm:px-7 rounded-2xl text-white w-auto min-w-0 max-w-[360px] lg:w-[300px] lg:max-w-[300px] mx-auto lg:mx-0 flex-shrink-0"
                  style={{ backgroundImage: `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.deepBurgundy})`, boxShadow: `0 4px 16px ${colors.luxuryRose}22, 0 1px 4px ${colors.luxuryRose}11` }}
                >
                  <div className="flex items-center gap-3 sm:gap-4 w-full min-w-0">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0"><Wand2 size={15} className="sm:w-5 sm:h-5" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm sm:text-lg font-bold leading-tight">Create Your Surprise</p>
                      <p className="text-[11px] sm:text-sm text-white/75 leading-relaxed line-clamp-2">Start your love story in minutes</p>
                    </div>
                  </div>
                  <ChevronRight size={15} className="sm:w-5 sm:h-5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 15 } }} whileTap={{ scale: 0.98 }}>
                <Link href="/share-your-story"
                  className="group flex items-center justify-center gap-2 h-[56px] sm:h-[60px] px-5 rounded-2xl w-auto min-w-0 max-w-[280px] lg:w-[200px] lg:max-w-[200px] mx-auto lg:mx-0 flex-shrink-0"
                  style={{ border: `1px solid ${colors.dustyRose}22`, color: colors.charcoal }}
                >
                  <Sparkles size={14} className="sm:w-4 sm:h-4 flex-shrink-0" style={{ color: colors.luxuryRose }} />
                  <span className="text-sm font-semibold">Share Story</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* AI chips — Apple-like premium tags with increased spacing */}
            <motion.div
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            >
              {[
                { label: "AI Love Letters", icon: BookOpen },
                { label: "Relationship Advisor", icon: Heart },
                { label: "Proposal Builder", icon: Wand2 },
                { label: "Love Stories", icon: Users },
              ].map((chip) => (
                <motion.span
                  key={chip.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-medium"
                  style={{
                    backgroundColor: `${colors.luxuryRose}06`,
                    border: `1px solid ${colors.dustyRose}11`,
                    color: "#6B5B6B",
                    backdropFilter: "blur(6px)",
                  }}
                  whileHover={{
                    scale: 1.05,
                    y: -1,
                    borderColor: `${colors.luxuryRose}44`,
                    backgroundColor: `${colors.luxuryRose}0d`,
                    boxShadow: `0 4px 16px ${colors.luxuryRose}0d`,
                    transition: { type: "spring", stiffness: 400, damping: 12 },
                  }}
                >
                  <chip.icon size={10} style={{ color: colors.luxuryRose }} />
                  {chip.label}
                </motion.span>
              ))}
            </motion.div>

            {/* Editorial trust strip — replaces empty whitespace */}
            <motion.div
              className="mt-12 pt-6 border-t w-full"
              style={{ borderColor: `${colors.dustyRose}11` }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3">
                {[
                  { icon: Heart, label: "Relationship AI", desc: "Intelligent love guidance" },
                  { icon: Sparkle, label: "Personalized Experiences", desc: "Tailored to your story" },
                  { icon: Shield, label: "Private & Secure", desc: "Your moments, protected" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${colors.luxuryRose}0a` }}
                    >
                      <item.icon size={12} style={{ color: colors.luxuryRose }} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-semibold" style={{ color: colors.charcoal }}>{item.label}</p>
                      <p className="text-[10px]" style={{ color: "#9B8B9B" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ===== RIGHT — LIVING PROPOSAL PREVIEW ===== */}
          <div className="relative order-2 lg:order-2 mt-6 sm:mt-8 lg:-mt-6 w-full">
            {/* Mobile preview */}
            <div className="lg:hidden overflow-hidden rounded-[24px] sm:rounded-[30px]">
              <div className="relative h-[420px] sm:h-[520px] overflow-hidden rounded-[28px]"
                style={{ backgroundColor: colors.pearlWhite, boxShadow: `0 2px 12px ${colors.luxuryRose}0d, 0 0 0 1px ${colors.dustyRose}11` }}
              >
                <SmartImage src="/proposal.png" alt="LoveVerse proposal page" fill className="object-cover object-top" priority sizes="(max-width: 1024px) 100vw, 50vw" />
                {/* Fade at bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" style={{ background: "linear-gradient(to top, #FFFFFF, transparent)" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/4 via-transparent to-white/4" />
                {/* YES / NO buttons */}
                <div className="absolute top-[58%] sm:top-[56%] left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-5 z-20">
                  <motion.button onClick={handleYes} disabled={yesPressed} whileTap={yesPressed ? undefined : { scale: 0.92 }}
                    animate={yesPressed ? { scale: [1, 1.15, 1.05], transition: { type: "keyframes", ease: [0.34, 1.56, 0.64, 1], duration: 0.5 } } : { scale: 1 }}
                    className="w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] text-white transition-shadow duration-300"
                    style={{ backgroundImage: `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.deepBurgundy})`, boxShadow: yesPressed ? `0 0 24px ${colors.luxuryRose}44` : `0 2px 10px ${colors.luxuryRose}1a` }}
                    aria-label={yesPressed ? "She Said YES" : "Proposal yes button"}
                  >
                    <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">
                      <Heart size={yesPressed ? 16 : 14} className={`${yesPressed ? "fill-white animate-pulse" : "fill-white"} sm:w-[20px] sm:h-[20px]`} />
                      <div className="text-left leading-tight">
                        <p className="font-black text-[9px] sm:text-lg whitespace-nowrap">{yesPressed ? "She Said" : "YES"}</p>
                        <p className="text-[5px] sm:text-xs text-white/80 whitespace-nowrap">{yesPressed ? "YES! 💍" : "forever together"}</p>
                      </div>
                    </div>
                  </motion.button>
                  {!yesPressed && (
                    <motion.button onClick={handleNo} whileTap={{ scale: 0.92 }} layout
                      className={`w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] backdrop-blur-xl border transition-colors duration-500 ${noPhase === "maybe" ? "text-[#C44F78]" : noPhase === "loveverse" || noPhase === "yes" ? "text-white border-transparent" : "text-[#2C2330]"}`}
                      style={{
                        backgroundColor: noPhase === "loveverse" || noPhase === "yes" ? undefined : noPhase === "maybe" ? `${colors.dustyRose}1a` : `${colors.pearlWhite}88`,
                        backgroundImage: noPhase === "loveverse" || noPhase === "yes" ? `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.deepBurgundy})` : undefined,
                        borderColor: noPhase === "maybe" ? colors.dustyRose : noPhase === "loveverse" || noPhase === "yes" ? "transparent" : `${colors.dustyRose}1a`,
                        boxShadow: noPhase === "loveverse" || noPhase === "yes" ? `0 2px 10px ${colors.luxuryRose}1a` : undefined,
                      }}
                      aria-label={noPhase === "yes" ? "Yes button" : "Proposal no button"}
                    >
                      <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">
                        {noPhase === "loveverse" || noPhase === "yes" ? (<Heart size={14} className="fill-white sm:w-[20px] sm:h-[20px]" />) : (<Heart size={10} className={`sm:w-[20px] sm:h-[20px] ${noPhase === "maybe" ? "text-[#C44F78]" : "text-[#D4B06A]/30"}`} />)}
                        <div className="text-left leading-tight">
                          <p className="font-black text-[9px] sm:text-lg whitespace-nowrap">{noPhase === "maybe" ? "Maybe not" : noPhase === "loveverse" || noPhase === "yes" ? "YES" : "NO"}</p>
                          <p className="text-[5px] sm:text-xs whitespace-nowrap text-inherit opacity-80">{noPhase === "maybe" ? "today... ❤️" : noPhase === "loveverse" ? "❤️" : noPhase === "yes" ? "❤️" : "maybe later"}</p>
                        </div>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>

            {/* Desktop preview — Living Preview */}
            <div className="hidden lg:block overflow-hidden rounded-[30px] w-full relative"
              style={{ backgroundColor: colors.pearlWhite, boxShadow: `0 2px 16px ${colors.luxuryRose}08, 0 0 0 1px ${colors.dustyRose}11` }}
            >
              {/* Glowing border */}
              <motion.div className="absolute inset-0 rounded-[30px] pointer-events-none z-10"
                style={{ boxShadow: `0 0 0 1px ${colors.dustyRose}1a` }}
                animate={{ boxShadow: [`0 0 0 1px ${colors.dustyRose}1a`, `0 0 8px ${colors.luxuryRose}1a, 0 0 0 1px ${colors.dustyRose}33`, `0 0 0 1px ${colors.dustyRose}1a`] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Live Preview badge */}
              <motion.div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide uppercase"
                style={{ backgroundColor: `${colors.pearlWhite}dd`, border: `1px solid ${colors.dustyRose}1a`, color: colors.luxuryRose, backdropFilter: "blur(8px)" }}
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }}
              >
                <motion.span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: colors.luxuryRose }}
                  animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }}
                />
                Live Preview
              </motion.div>

              {/* Live Interaction status — replaces "Interactive Demo" */}
              <motion.div className="absolute bottom-4 left-4 z-20 flex items-center gap-2"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.6 }}
              >
                <motion.span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: colors.luxuryRose }}
                  animate={{ opacity: [1, 0.3, 1], scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-[10px] font-medium" style={{ color: "#8B7B8B" }}>Live Interaction</span>
              </motion.div>

              {/* Floating interaction hint */}
              <motion.div className="absolute bottom-4 right-4 z-20"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.6 }}
              >
                <motion.div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[10px] font-medium"
                  style={{ backgroundColor: `${colors.pearlWhite}cc`, border: `1px solid ${colors.dustyRose}1a`, color: "#6B5B6B", backdropFilter: "blur(8px)" }}
                  animate={{ y: [0, -3, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <MessageCircle size={11} style={{ color: colors.luxuryRose }} />
                  Interactive Experience
                </motion.div>
              </motion.div>

              {/* LoveVerse AI Assistant — miniature conversation */}
              <motion.div className="absolute bottom-[110px] right-[24px] z-20 max-w-[195px]"
                initial={{ opacity: 0, y: 15, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.6, ease: "easeOut" }}
              >
                <motion.div className="px-3 py-2.5 rounded-xl"
                  style={{ backgroundColor: `${colors.pearlWhite}e6`, border: `1px solid ${colors.dustyRose}1a`, backdropFilter: "blur(12px)", boxShadow: `0 4px 16px ${colors.charcoal}0a` }}
                  animate={{ y: [0, -3, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 8 }}
                >
                  {/* Header */}
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.deepBurgundy})` }}
                    >
                      <Sparkles size={8} className="text-white" />
                    </div>
                    <span className="text-[10px] font-bold" style={{ color: colors.charcoal }}>LoveVerse AI</span>
                  </div>
                  {/* Greeting */}
                  <p className="text-[10px] leading-relaxed mb-1.5" style={{ color: "#6B5B6B" }}>
                    Hi 👋<br />What would you like to create today?
                  </p>
                  {/* Options */}
                  <div className="flex flex-wrap gap-1 mb-1.5">
                    {["Proposal Page", "Love Letter", "+ More"].map((opt) => (
                      <span key={opt} className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                        style={{ backgroundColor: `${colors.luxuryRose}08`, border: `1px solid ${colors.dustyRose}11`, color: "#6B5B6B" }}
                      >
                        {opt}
                      </span>
                    ))}
                  </div>
                  {/* Typing indicator */}
                  <TypingDots />
                </motion.div>
              </motion.div>

              {/* Subtle ambient motion elements */}
              <motion.div className="absolute top-[30%] left-[20%] z-20 pointer-events-none"
                animate={{ opacity: [0, 0.3, 0], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              >
                <Star size={6} className="fill-[#D4B06A] text-[#D4B06A]" />
              </motion.div>
              <motion.div className="absolute top-[50%] right-[25%] z-20 pointer-events-none"
                animate={{ opacity: [0, 0.2, 0], scale: [0.6, 1, 0.6] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
              >
                <Star size={4} className="fill-[#D4B06A] text-[#D4B06A]" />
              </motion.div>
              <motion.div className="absolute top-[15%] right-[40%] z-20 pointer-events-none"
                animate={{ opacity: [0, 0.15, 0], y: [0, -8, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.luxuryRose }} />
              </motion.div>
              <motion.div className="absolute top-[60%] left-[30%] z-20 pointer-events-none"
                animate={{ opacity: [0, 0.15, 0], y: [0, -6, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 6 }}
              >
                <div className="w-0.5 h-0.5 rounded-full" style={{ backgroundColor: colors.dustyRose }} />
              </motion.div>

              {/* Heart pulse on the preview */}
              <motion.div className="absolute top-[40%] left-[45%] z-20 pointer-events-none"
                animate={{ scale: [1, 1.08, 1], opacity: [0.06, 0.12, 0.06] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
              >
                <Heart size={40} className="fill-[#C44F78] text-[#C44F78]" />
              </motion.div>

              {/* Fade at bottom of preview */}
              <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10"
                style={{ background: "linear-gradient(to top, #FFFFFF, transparent)" }}
              />

              <div className="relative lg:h-[500px] xl:h-[560px] 2xl:h-[600px] w-full">
                <SmartImage src="/proposal.png" alt="LoveVerse proposal page" fill className="object-cover object-top" priority sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/4 via-transparent to-white/4" />

                {/* Subtle cursor */}
                <motion.div className="absolute top-[45%] left-[38%] z-20 pointer-events-none"
                  animate={{ x: [0, 6, 0, -4, 0], y: [0, -4, 0, 2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <svg width="18" height="26" viewBox="0 0 20 28" fill="none" className="opacity-30">
                    <path d="M2 2L2 24L7 19L12 26L15 24L10 17L18 15L2 2Z" fill={colors.charcoal} />
                  </svg>
                </motion.div>

                {/* YES / NO buttons */}
                <div className="absolute top-[58%] sm:top-[56%] left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-5 z-20">
                  <motion.button onClick={handleYes} disabled={yesPressed} whileTap={yesPressed ? undefined : { scale: 0.92 }}
                    animate={yesPressed ? { scale: [1, 1.15, 1.05], transition: { type: "keyframes", ease: [0.34, 1.56, 0.64, 1], duration: 0.5 } } : { scale: 1 }}
                    className="w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] text-white transition-shadow duration-300"
                    style={{ backgroundImage: `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.deepBurgundy})`, boxShadow: yesPressed ? `0 0 24px ${colors.luxuryRose}44` : `0 2px 10px ${colors.luxuryRose}1a` }}
                    aria-label={yesPressed ? "She Said YES" : "Proposal yes button"}
                  >
                    <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">
                      <Heart size={yesPressed ? 16 : 14} className={`${yesPressed ? "fill-white animate-pulse" : "fill-white"} sm:w-[20px] sm:h-[20px]`} />
                      <div className="text-left leading-tight">
                        <p className="font-black text-[9px] sm:text-lg whitespace-nowrap">{yesPressed ? "She Said" : "YES"}</p>
                        <p className="text-[5px] sm:text-xs text-white/80 whitespace-nowrap">{yesPressed ? "YES! 💍" : "forever together"}</p>
                      </div>
                    </div>
                  </motion.button>
                  {!yesPressed && (
                    <motion.button onClick={handleNo} whileTap={{ scale: 0.92 }} layout
                      className={`w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] backdrop-blur-xl border transition-colors duration-500 ${noPhase === "maybe" ? "text-[#C44F78]" : noPhase === "loveverse" || noPhase === "yes" ? "text-white border-transparent" : "text-[#2C2330]"}`}
                      style={{
                        backgroundColor: noPhase === "loveverse" || noPhase === "yes" ? undefined : noPhase === "maybe" ? `${colors.dustyRose}1a` : `${colors.pearlWhite}88`,
                        backgroundImage: noPhase === "loveverse" || noPhase === "yes" ? `linear-gradient(135deg, ${colors.luxuryRose}, ${colors.deepBurgundy})` : undefined,
                        borderColor: noPhase === "maybe" ? colors.dustyRose : noPhase === "loveverse" || noPhase === "yes" ? "transparent" : `${colors.dustyRose}1a`,
                        boxShadow: noPhase === "loveverse" || noPhase === "yes" ? `0 2px 10px ${colors.luxuryRose}1a` : undefined,
                      }}
                      aria-label={noPhase === "yes" ? "Yes button" : "Proposal no button"}
                    >
                      <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">
                        {noPhase === "loveverse" || noPhase === "yes" ? (<Heart size={14} className="fill-white sm:w-[20px] sm:h-[20px]" />) : (<Heart size={10} className={`sm:w-[20px] sm:h-[20px] ${noPhase === "maybe" ? "text-[#C44F78]" : "text-[#D4B06A]/30"}`} />)}
                        <div className="text-left leading-tight">
                          <p className="font-black text-[9px] sm:text-lg whitespace-nowrap">{noPhase === "maybe" ? "Maybe not" : noPhase === "loveverse" || noPhase === "yes" ? "YES" : "NO"}</p>
                          <p className="text-[5px] sm:text-xs whitespace-nowrap text-inherit opacity-80">{noPhase === "maybe" ? "today... ❤️" : noPhase === "loveverse" ? "❤️" : noPhase === "yes" ? "❤️" : "maybe later"}</p>
                        </div>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <FloatingHearts active={showHearts} />
      <ConfettiEffect active={showConfetti} />
      <LuxuryModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <AnimatePresence>
        {noPhase === "loveverse" && (
          <motion.div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <div className="px-5 py-2.5 rounded-2xl"
              style={{ backgroundColor: `${colors.pearlWhite}e6`, backdropFilter: "blur(8px)", border: `1px solid ${colors.dustyRose}1a`, boxShadow: `0 2px 12px ${colors.charcoal}08` }}
            >
              <p className="text-sm sm:text-base font-semibold text-center" style={{ color: "#6B5B6B" }}>LoveVerse believes in happy endings</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}