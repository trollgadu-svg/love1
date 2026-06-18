"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ReactConfetti from "react-confetti";
import {
  Heart,
  Sparkles,
  Wand2,
  ChevronRight,
  X,
} from "lucide-react";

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
            opacity: [0, 1, 0.8, 0],
            y: -600 - Math.random() * 400,
            x: [0, (Math.random() - 0.5) * 120],
            scale: [0, h.scale, h.scale * 0.8, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill="none"
            className="drop-shadow-[0_2px_8px_rgba(255,38,112,0.35)]"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={`hsl(${340 + h.id * 5}, 100%, ${65 + h.id * 1.5}%)`}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- LIGHTWEIGHT CONFETTI (wraps react-confetti) ---------- */
function ConfettiEffect({ active }: { active: boolean }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <ReactConfetti
      run={active}
      recycle={false}
      numberOfPieces={180}
      width={window.innerWidth}
      height={window.innerHeight}
      colors={[
        "#ff2670",
        "#ff4d8d",
        "#ff6aa2",
        "#ff8bbd",
        "#ffb3d0",
        "#ffd700",
        "#ff69b4",
      ]}
      tweenDuration={2000}
      confettiSource={{
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.4,
        w: 0,
        h: 0,
      }}
    />
  );
}

/* ---------- LUXURY MODAL ---------- */
function LuxuryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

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
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hero-modal-title"
        >
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="relative w-full max-w-[440px] bg-white rounded-3xl shadow-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.7, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 60 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 22,
              mass: 1,
            }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              aria-label="Close modal"
            >
              <X size={18} className="text-gray-500" />
            </button>

            <div className="bg-gradient-to-r from-[#ff2670] via-[#ff4d8d] to-[#ff6aa2] px-6 pt-12 pb-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 14,
                  delay: 0.15,
                }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-5">
                  <Heart className="fill-white text-white" size={34} />
                </div>
              </motion.div>

              <motion.h2
                id="hero-modal-title"
                className="text-3xl sm:text-4xl font-black text-white tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
              >
                Congratulations ❤️
              </motion.h2>
            </div>

            <div className="px-6 pt-6 pb-8 text-center">
              <motion.p
                className="text-[#475569] text-[15px] leading-relaxed mb-8 max-w-[360px] mx-auto"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.4 }}
              >
                Every unforgettable love story begins with a magical moment.
                Create proposal pages, romantic surprises and featured
                celebrations on LoveVerse.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
              >
                <Link
                  href="/contact-us-surprise"
                  className="flex-1 h-[54px] rounded-2xl bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white font-bold text-base flex items-center justify-center shadow-[0_10px_25px_rgba(255,77,141,0.25)] hover:scale-[1.02] transition-transform"
                >
                  Create My Surprise
                </Link>
                <Link
                  href="/"
                  className="flex-1 h-[54px] rounded-2xl bg-white border border-[#edf0f3] text-[#0F172A] font-bold text-base flex items-center justify-center hover:border-pink-200 transition-colors"
                >
                  Explore LoveVerse
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ========== MAIN HERO COMPONENT ========== */
export default function Hero() {
  const [yesPressed, setYesPressed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [noPhase, setNoPhase] = useState<
    "initial" | "maybe" | "loveverse" | "yes"
  >("initial");
  const [noTimerDone, setNoTimerDone] = useState(false);

  useEffect(() => {
    if (noPhase === "maybe") {
      const t = setTimeout(() => {
        setNoPhase("loveverse");
      }, 2000);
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
    if (noPhase === "initial") {
      setNoPhase("maybe");
    } else if (noPhase === "loveverse") {
      handleYes();
    }
  }, [yesPressed, noPhase, handleYes]);

  useEffect(() => {
    if (noPhase === "loveverse" && !noTimerDone) {
      setNoTimerDone(true);
    }
  }, [noPhase, noTimerDone]);

  return (
    <section className="relative overflow-hidden bg-[#fcfcfd] min-h-screen pt-20 sm:pt-24 lg:pt-32 pb-0">
      <div className="absolute top-[-180px] left-[-160px] w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-pink-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-180px] right-[-160px] w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] bg-rose-100/40 rounded-full blur-[120px]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[minmax(0,560px)_1fr] gap-8 lg:gap-12 items-center lg:items-start">
          {/* LEFT CONTENT — first on mobile */}
          <div className="order-1 lg:order-1 text-center lg:text-left max-w-[560px]">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 shadow-sm mx-auto lg:mx-0 mb-2">
              <Heart size={12} className="fill-pink-500 text-pink-500" />
              <span className="text-sm font-semibold text-pink-600">
                Romantic Experiences Platform
              </span>
            </div>

            <h1
              className="mt-4 mx-auto max-w-[320px] sm:max-w-[520px] lg:max-w-none text-center lg:text-left font-black leading-[0.9] tracking-[-0.04em] text-[clamp(2.5rem,9vw,4rem)] text-[#0F172A]"
            >
              Create Proposal Pages,
              <br />
              <span className="bg-gradient-to-r from-[#ff2670] via-[#ff4d8d] to-[#ff6aa2] bg-clip-text text-transparent">
                Love Surprises &
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#ff2670] via-[#ff4d8d] to-[#ff6aa2] bg-clip-text text-transparent">
                Featured Celebrations
              </span>
            </h1>

            <p
              className="mt-5 mx-auto max-w-[350px] px-2 text-center lg:text-left text-[#475569] text-[16px] leading-[1.8]"
            >
              Design proposal pages, anniversary surprises, birthday wishes, countdowns and premium featured celebrations for the people who matter most.
            </p>

            <div
              className="mt-8 flex flex-col lg:flex-row gap-4 w-full"
            >
              <Link
                href="/contact-us-surprise"
                className="group flex items-center justify-between gap-4 h-[64px] sm:h-[72px] px-6 rounded-2xl bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white shadow-[0_15px_35px_rgba(255,77,141,0.25)] hover:scale-[1.02] transition duration-300 w-full max-w-[340px] lg:w-[270px] lg:max-w-[270px] mx-auto lg:mx-0 flex-shrink-0"
              >
                <div className="flex items-center gap-4 w-full min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Wand2 size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-base sm:text-lg font-bold leading-tight">Create a Surprise</p>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">Design a personalized surprise for your loved one</p>
                  </div>
                </div>
                <ChevronRight size={18} className="sm:w-5 sm:h-5" />
              </Link>

              <Link
                href="/share-your-story"
                className="group flex items-center justify-between gap-4 h-[64px] sm:h-[72px] px-6 rounded-2xl bg-white border border-[#edf0f3] shadow-sm hover:border-pink-200 transition duration-300 w-full max-w-[340px] lg:w-[270px] lg:max-w-[270px] mx-auto lg:mx-0 flex-shrink-0"
              >
                <div className="flex items-center gap-4 w-full min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center text-pink-600 flex-shrink-0">
                    <Sparkles size={18} className="sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-base sm:text-lg font-bold leading-tight text-[#0F172A]">Feature Your Celebration</p>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed line-clamp-2">Share your love story and get featured on our platform</p>
                  </div>
                </div>
                <ChevronRight size={18} className="sm:w-5 sm:h-5 text-[#94A3B8]" />
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE — second on mobile */}
          <div className="relative order-2 lg:order-2 mt-6 sm:mt-8 lg:-mt-6 w-full">
            {/* Mobile: h-[260px] / tablet: sm:h-[340px] */}
            <div className="lg:hidden overflow-hidden rounded-[24px] sm:rounded-[30px]">
              <div className="relative h-[420px] sm:h-[520px] overflow-hidden rounded-[28px] border border-pink-100 bg-white shadow-[0_20px_55px_rgba(255,77,141,0.16)]">
                <Image
                  src="/proposal.png"
                  alt="LoveVerse proposal page"
                  fill
                  className="object-cover object-top"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />

                <div className="absolute top-[58%] sm:top-[56%] left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-5 z-20">
                  {/* YES */}
                  <motion.button
                    onClick={handleYes}
                    disabled={yesPressed}
                    whileTap={yesPressed ? undefined : { scale: 0.92 }}
                    animate={
                      yesPressed
                        ? { scale: [1, 1.15, 1.05], transition: { type: "spring", stiffness: 400, damping: 10 } }
                        : { scale: 1 }
                    }
                    className={`w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white shadow-[0_10px_24px_rgba(255,77,141,0.22)] backdrop-blur-xl transition-shadow duration-300 ${
                      yesPressed ? "shadow-[0_0_40px_rgba(255,77,141,0.5)]" : "hover:shadow-[0_0_30px_rgba(255,77,141,0.35)]"
                    }`}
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

                  {/* NO */}
                  {!yesPressed && (
                    <motion.button
                      onClick={handleNo}
                      whileTap={{ scale: 0.92 }}
                      layout
                      className={`w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] backdrop-blur-xl border shadow-lg transition-colors duration-500 ${
                        noPhase === "maybe"
                          ? "bg-pink-50 border-pink-200 text-pink-600"
                          : noPhase === "loveverse" || noPhase === "yes"
                          ? "bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white border-transparent shadow-[0_10px_24px_rgba(255,77,141,0.22)]"
                          : "bg-white/95 border-white text-[#0F172A]"
                      }`}
                      aria-label={noPhase === "yes" ? "Yes button" : "Proposal no button"}
                    >
                      <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">
                        {noPhase === "loveverse" || noPhase === "yes" ? (
                          <Heart size={14} className="fill-white sm:w-[20px] sm:h-[20px]" />
                        ) : (
                          <Heart size={10} className={`sm:w-[20px] sm:h-[20px] ${noPhase === "maybe" ? "text-pink-400" : "text-gray-300"}`} />
                        )}
                        <div className="text-left leading-tight">
                          <p className="font-black text-[9px] sm:text-lg whitespace-nowrap">
                            {noPhase === "maybe" ? "Maybe not" : noPhase === "loveverse" || noPhase === "yes" ? "YES" : "NO"}
                          </p>
                          <p className="text-[5px] sm:text-xs whitespace-nowrap text-inherit opacity-80">
                            {noPhase === "maybe" ? "today... ❤️" : noPhase === "loveverse" ? "❤️" : noPhase === "yes" ? "❤️" : "maybe later"}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>

            {/* Desktop: h-[420px] / xl:h-[500px] */}
            <div className="hidden lg:block overflow-hidden rounded-[24px] sm:rounded-[30px] border border-pink-100 bg-white shadow-[0_20px_55px_rgba(255,77,141,0.16)] max-w-[760px] ml-auto">
              <div className="relative h-[420px] xl:h-[500px] w-full">
                <Image
                  src="/proposal.png"
                  alt="LoveVerse proposal page"
                  fill
                  className="object-cover object-center"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/10" />

                <div className="absolute top-[58%] sm:top-[56%] left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-5 z-20">
                  {/* YES */}
                  <motion.button
                    onClick={handleYes}
                    disabled={yesPressed}
                    whileTap={yesPressed ? undefined : { scale: 0.92 }}
                    animate={
                      yesPressed
                        ? { scale: [1, 1.15, 1.05], transition: { type: "spring", stiffness: 400, damping: 10 } }
                        : { scale: 1 }
                    }
                    className={`w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white shadow-[0_10px_24px_rgba(255,77,141,0.22)] backdrop-blur-xl transition-shadow duration-300 ${
                      yesPressed ? "shadow-[0_0_40px_rgba(255,77,141,0.5)]" : "hover:shadow-[0_0_30px_rgba(255,77,141,0.35)]"
                    }`}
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

                  {/* NO */}
                  {!yesPressed && (
                    <motion.button
                      onClick={handleNo}
                      whileTap={{ scale: 0.92 }}
                      layout
                      className={`w-[96px] sm:w-[165px] h-[44px] sm:h-[74px] rounded-[16px] sm:rounded-[24px] backdrop-blur-xl border shadow-lg transition-colors duration-500 ${
                        noPhase === "maybe"
                          ? "bg-pink-50 border-pink-200 text-pink-600"
                          : noPhase === "loveverse" || noPhase === "yes"
                          ? "bg-gradient-to-r from-[#ff2670] to-[#ff5c97] text-white border-transparent shadow-[0_10px_24px_rgba(255,77,141,0.22)]"
                          : "bg-white/95 border-white text-[#0F172A]"
                      }`}
                      aria-label={noPhase === "yes" ? "Yes button" : "Proposal no button"}
                    >
                      <div className="flex items-center justify-center gap-2 sm:gap-3 h-full">
                        {noPhase === "loveverse" || noPhase === "yes" ? (
                          <Heart size={14} className="fill-white sm:w-[20px] sm:h-[20px]" />
                        ) : (
                          <Heart size={10} className={`sm:w-[20px] sm:h-[20px] ${noPhase === "maybe" ? "text-pink-400" : "text-gray-300"}`} />
                        )}
                        <div className="text-left leading-tight">
                          <p className="font-black text-[9px] sm:text-lg whitespace-nowrap">
                            {noPhase === "maybe" ? "Maybe not" : noPhase === "loveverse" || noPhase === "yes" ? "YES" : "NO"}
                          </p>
                          <p className="text-[5px] sm:text-xs whitespace-nowrap text-inherit opacity-80">
                            {noPhase === "maybe" ? "today... ❤️" : noPhase === "loveverse" ? "❤️" : noPhase === "yes" ? "❤️" : "maybe later"}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <FloatingHearts active={showHearts} />
      <ConfettiEffect active={showConfetti} />
      <LuxuryModal open={modalOpen} onClose={() => setModalOpen(false)} />

      <AnimatePresence>
        {noPhase === "loveverse" && (
          <motion.div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          >
            <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-pink-100">
              <p className="text-[#475569] text-sm sm:text-base font-semibold text-center">
                LoveVerse believes in happy endings
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}