"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LUXURY_GOLD, GOLD_BORDER, GOLD_GLOW, GOLD_GLOW_STRONG } from "./constants";
import { Gift } from "lucide-react";
import { createSeededRandom, seededRange } from "./utils/deterministic";
import { motionPresets } from "./constants/motionPresets";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

function Sparkles() {
  const shouldReduceMotion = useReducedMotion();

  const sparkles: Sparkle[] = useMemo(() => {
    const random = createSeededRandom("luxury-gift-sparkles");

    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: seededRange(random, 10, 90),
      y: seededRange(random, 10, 90),
      size: seededRange(random, 2, 5),
      duration: seededRange(random, 3, 7),
      delay: seededRange(random, 0, 2),
    }));
  }, []);

  return (
    <>
      {sparkles.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            backgroundColor: LUXURY_GOLD,
          }}
          animate={{
            opacity: shouldReduceMotion ? 0.35 : [0, 0.8, 0],
            scale: shouldReduceMotion ? 1 : [0, 1, 0],
          }}
          transition={{
            duration: s.duration,
            repeat: shouldReduceMotion ? 0 : Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
}

export default function LuxuryGift() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[500px]">
      {/* Pedestal glow */}
      <motion.div
        className="absolute bottom-[15%] w-[200px] h-[60px] rounded-full"
        style={{
          background: `radial-gradient(ellipse, ${GOLD_GLOW_STRONG} 0%, transparent 70%)`,
        }}
        animate={{
          scale: shouldReduceMotion ? 1 : [1, 1.1, 1],
          opacity: shouldReduceMotion ? 0.6 : [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      />

      {/* Gift box container */}
      <motion.div
        className="relative"
        animate={{ scale: shouldReduceMotion ? 1 : [1, 1.015, 1] }}
        transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      >
        {/* Warm spotlight above */}
        <motion.div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[200px] h-[100px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(ellipse, ${GOLD_GLOW} 0%, transparent 70%)`,
          }}
          animate={{
            opacity: shouldReduceMotion ? 0.45 : [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />

        {/* Ribbon bow - top */}
        <motion.div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-10"
          animate={{
            y: shouldReduceMotion ? 0 : [0, -2, 0],
            rotate: shouldReduceMotion ? 0 : [-1, 1, -1],
          }}
          transition={{ duration: 5, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        >
          <svg width="48" height="40" viewBox="0 0 48 40" fill="none" aria-hidden="true">
            {/* Left bow */}
            <motion.path
              d="M24 20 C16 10, 4 12, 4 20 C4 28, 16 30, 24 20Z"
              fill={LUXURY_GOLD}
              opacity={0.8}
              animate={{ scale: shouldReduceMotion ? 1 : [1, 1.03, 1] }}
              transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
            />
            {/* Right bow */}
            <motion.path
              d="M24 20 C32 10, 44 12, 44 20 C44 28, 32 30, 24 20Z"
              fill={LUXURY_GOLD}
              opacity={0.8}
              animate={{ scale: shouldReduceMotion ? 1 : [1, 1.03, 1] }}
              transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.5 }}
            />
            {/* Center knot */}
            <circle cx="24" cy="20" r="4" fill={LUXURY_GOLD} />
          </svg>
        </motion.div>

        {/* Gift box */}
        <motion.div
          className="relative w-[148px] h-[130px] sm:w-[200px] sm:h-[175px] rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(145deg, rgba(38, 34, 28, 0.98), rgba(17, 17, 17, 0.99) 54%, rgba(9, 9, 9, 1))",
            border: `1px solid ${GOLD_BORDER}`,
            boxShadow: `0 24px 70px rgba(0,0,0,0.45), 0 0 44px ${GOLD_GLOW}, inset 0 1px 0 rgba(255, 238, 178, 0.2), inset 0 -24px 44px rgba(0,0,0,0.28)`,
          }}
          whileHover={{ y: -4, rotateX: 2, transition: motionPresets.hover }}
        >
          <div
            className="absolute inset-x-4 top-3 h-px"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(255,238,178,0.45), transparent)",
            }}
          />

          {/* Embossed LoveVerse emblem */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="flex flex-col items-center gap-2"
              style={{ opacity: 0.15 }}
            >
              <Gift size={32} style={{ color: LUXURY_GOLD }} />
              <span
                className="text-[10px] font-semibold tracking-[0.15em] uppercase"
                style={{ color: LUXURY_GOLD }}
              >
                LoveVerse
              </span>
            </div>
          </div>

          {/* Horizontal ribbon */}
          <div
            className="absolute top-1/2 left-0 right-0 h-[12px] -translate-y-1/2"
            style={{
              background: `linear-gradient(90deg, #8D6D1D, ${LUXURY_GOLD}, #F1D985, ${LUXURY_GOLD}, #8D6D1D)`,
              opacity: 0.86,
            }}
          />

          {/* Vertical ribbon */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-[12px] -translate-x-1/2"
            style={{
              background: `linear-gradient(180deg, #8D6D1D, ${LUXURY_GOLD}, #F1D985, ${LUXURY_GOLD}, #8D6D1D)`,
              opacity: 0.86,
            }}
          />

          {/* Lid line - top highlight */}
          <div
            className="absolute top-[25%] left-[10%] right-[10%] h-[1px]"
            style={{
              background: `linear-gradient(90deg, transparent, ${GOLD_BORDER}, transparent)`,
            }}
          />

          {/* Bottom highlight */}
          <div
            className="absolute bottom-[15%] left-[20%] right-[20%] h-[1px]"
            style={{
              background: `linear-gradient(90deg, transparent, rgba(201, 168, 76, 0.08), transparent)`,
            }}
          />
        </motion.div>

        {/* Soft reflection below */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[140px] h-[20px] rounded-full"
          style={{
            background: `radial-gradient(ellipse, ${GOLD_GLOW} 0%, transparent 70%)`,
          }}
        />

        {/* Sparkles */}
        <Sparkles />
      </motion.div>
    </div>
  );
}
