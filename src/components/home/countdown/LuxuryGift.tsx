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
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: seededRange(random, 5, 95),
      y: seededRange(random, 5, 95),
      size: seededRange(random, 1.5, 4),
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
            boxShadow: `0 0 ${s.size * 2}px ${LUXURY_GOLD}`,
          }}
          animate={{
            opacity: shouldReduceMotion ? 0.35 : [0, 0.9, 0],
            scale: shouldReduceMotion ? 1 : [0, 1.2, 0],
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
    <div
      className="relative flex items-center justify-center w-full h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[500px]"
      style={{ perspective: "1400px" }}
    >
      {/* Pedestal glow */}
      <motion.div
        className="absolute bottom-[15%] w-[220px] h-[60px] rounded-full"
        style={{
          background: `radial-gradient(ellipse, ${GOLD_GLOW_STRONG} 0%, transparent 70%)`,
        }}
        animate={{
          scale: shouldReduceMotion ? 1 : [1, 1.12, 1],
          opacity: shouldReduceMotion ? 0.6 : [0.4, 0.8, 0.4],
        }}
        transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      />

      {/* 3D Gift container with camera-like floating */}
      <motion.div
        className="relative"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          scale: shouldReduceMotion ? 1 : [1, 1.012, 1],
          rotateY: shouldReduceMotion ? 0 : [0, 1, 0, -1, 0],
          rotateX: shouldReduceMotion ? 0 : [0.5, 0, -0.5, 0, 0.5],
        }}
        transition={{
          duration: 6,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Warm spotlight above */}
        <motion.div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[240px] h-[120px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(ellipse, ${GOLD_GLOW} 0%, transparent 70%)`,
          }}
          animate={{
            opacity: shouldReduceMotion ? 0.45 : [0.25, 0.55, 0.25],
            scale: shouldReduceMotion ? 1 : [1, 1.08, 1],
          }}
          transition={{ duration: 3, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />

        {/* Ribbon bow - top with silk-like float */}
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            y: shouldReduceMotion ? 0 : [0, -3, 0],
            rotateZ: shouldReduceMotion ? 0 : [-1.5, 1.5, -1.5],
            rotateX: shouldReduceMotion ? 0 : [2, -2, 2],
          }}
          transition={{ duration: 5, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        >
          <svg width="56" height="46" viewBox="0 0 56 46" fill="none" aria-hidden="true">
            {/* Left bow with silk gradient */}
            <defs>
              <linearGradient id="bowLeft" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F1D985" />
                <stop offset="50%" stopColor={LUXURY_GOLD} />
                <stop offset="100%" stopColor="#8D6D1D" />
              </linearGradient>
              <linearGradient id="bowRight" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F1D985" />
                <stop offset="50%" stopColor={LUXURY_GOLD} />
                <stop offset="100%" stopColor="#8D6D1D" />
              </linearGradient>
            </defs>
            <motion.path
              d="M28 22 C18 8, 2 10, 2 22 C2 34, 18 36, 28 22Z"
              fill="url(#bowLeft)"
              opacity={0.9}
              animate={{ scale: shouldReduceMotion ? 1 : [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
              style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}
            />
            <motion.path
              d="M28 22 C38 8, 54 10, 54 22 C54 34, 38 36, 28 22Z"
              fill="url(#bowRight)"
              opacity={0.9}
              animate={{ scale: shouldReduceMotion ? 1 : [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.3 }}
              style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))" }}
            />
            {/* Center knot */}
            <circle cx="28" cy="22" r="5" fill={LUXURY_GOLD} style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.3))" }} />
            {/* Highlight on knot */}
            <circle cx="26" cy="20" r="1.5" fill="rgba(255,255,255,0.4)" />
          </svg>
        </motion.div>

        {/* Gift box with 3D depth */}
        <motion.div
          className="relative w-[148px] h-[130px] sm:w-[200px] sm:h-[175px]"
          style={{ transformStyle: "preserve-3d" }}
          whileHover={{ y: -6, rotateX: 3, transition: motionPresets.hover }}
        >
          {/* Main box body */}
          <div
            className="absolute inset-0 rounded-2xl overflow-hidden"
            style={{
              background: "linear-gradient(160deg, rgba(42, 38, 32, 0.99), rgba(17, 17, 17, 1) 50%, rgba(9, 9, 9, 1))",
              border: `1px solid ${GOLD_BORDER}`,
              boxShadow: `
                0 24px 70px rgba(0,0,0,0.5),
                0 0 44px ${GOLD_GLOW},
                inset 0 1px 0 rgba(255, 238, 178, 0.2),
                inset 0 -24px 44px rgba(0,0,0,0.3)
              `,
              transform: "translateZ(0)",
            }}
          >
            {/* Silk wrapping paper texture */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(201,168,76,0.1) 4px, rgba(201,168,76,0.1) 5px),
                  repeating-linear-gradient(-45deg, transparent, transparent 4px, rgba(201,168,76,0.08) 4px, rgba(201,168,76,0.08) 5px)
                `,
              }}
            />

            {/* Top edge reflection */}
            <div
              className="absolute inset-x-4 top-3 h-px"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,238,178,0.5), transparent)",
              }}
            />

            {/* Embossed LoveVerse emblem */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2" style={{ opacity: 0.12 }}>
                <Gift size={32} style={{ color: LUXURY_GOLD }} />
                <span
                  className="text-[10px] font-semibold tracking-[0.15em] uppercase"
                  style={{ color: LUXURY_GOLD }}
                >
                  LoveVerse
                </span>
              </div>
            </div>

            {/* Horizontal ribbon with silk gradient */}
            <div
              className="absolute top-1/2 left-0 right-0 h-[14px] -translate-y-1/2"
              style={{
                background: "linear-gradient(90deg, #8D6D1D, #C9A84C, #F1D985, #C9A84C, #8D6D1D)",
                opacity: 0.88,
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }}
            />

            {/* Vertical ribbon with silk gradient */}
            <div
              className="absolute left-1/2 top-0 bottom-0 w-[14px] -translate-x-1/2"
              style={{
                background: "linear-gradient(180deg, #8D6D1D, #C9A84C, #F1D985, #C9A84C, #8D6D1D)",
                opacity: 0.88,
                boxShadow: "1px 0 3px rgba(0,0,0,0.2)",
              }}
            />

            {/* Lid separation line */}
            <div
              className="absolute top-[25%] left-[8%] right-[8%] h-[1px]"
              style={{
                background: `linear-gradient(90deg, transparent, ${GOLD_BORDER}, transparent)`,
              }}
            />

            {/* Bottom edge highlight */}
            <div
              className="absolute bottom-[12%] left-[15%] right-[15%] h-[1px]"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(201, 168, 76, 0.1), transparent)",
              }}
            />

            {/* Subtle side reflections */}
            <div className="absolute left-0 top-[10%] bottom-[10%] w-px"
              style={{ background: "linear-gradient(180deg, transparent, rgba(255,238,178,0.08), transparent)" }}
            />
            <div className="absolute right-0 top-[10%] bottom-[10%] w-px"
              style={{ background: "linear-gradient(180deg, transparent, rgba(255,238,178,0.05), transparent)" }}
            />
          </div>

          {/* 3D depth layers - subtle edge shadows for thickness */}
          <div
            className="absolute -bottom-[2px] left-[3px] right-[3px] h-[4px] rounded-b-2xl"
            style={{
              background: "linear-gradient(180deg, rgba(0,0,0,0.1), rgba(0,0,0,0.3))",
              transform: "translateZ(-2px)",
            }}
          />
          <div
            className="absolute -right-[2px] top-[3px] bottom-[3px] w-[4px] rounded-r-2xl"
            style={{
              background: "linear-gradient(90deg, rgba(0,0,0,0.05), rgba(0,0,0,0.2))",
              transform: "translateZ(-1px)",
            }}
          />
        </motion.div>

        {/* Soft reflection below */}
        <motion.div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[160px] h-[24px] rounded-full"
          style={{
            background: `radial-gradient(ellipse, ${GOLD_GLOW} 0%, transparent 70%)`,
          }}
          animate={{
            scale: shouldReduceMotion ? 1 : [1, 1.08, 1],
            opacity: shouldReduceMotion ? 0.5 : [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 3, repeat: shouldReduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        />

        {/* Sparkles */}
        <Sparkles />
      </motion.div>
    </div>
  );
}