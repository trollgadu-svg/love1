"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";
import { RevealPhase } from "./types/RevealState";
import { motionPresets } from "./constants/motionPresets";

interface LuxuryRibbonProps {
  phase: RevealPhase;
}

export default function LuxuryRibbon({ phase }: LuxuryRibbonProps) {
  const isRibbonActive = phase === RevealPhase.RIBBON_RELEASE || phase === RevealPhase.BOX_OPENING || phase === RevealPhase.LIGHT_BLOOM || phase === RevealPhase.READY_FOR_PHASE_2B;
  const isRibbonGone = phase === RevealPhase.BOX_OPENING || phase === RevealPhase.LIGHT_BLOOM || phase === RevealPhase.READY_FOR_PHASE_2B;
  const isRibbonLoosening = phase === RevealPhase.RIBBON_RELEASE;

  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
      {/* Horizontal ribbon with silk gradient */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 h-[14px] -translate-y-1/2"
        style={{
          background: "linear-gradient(90deg, #8D6D1D, #C9A84C, #F1D985, #C9A84C, #8D6D1D)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          transformOrigin: "center center",
        }}
        animate={
          isRibbonGone
            ? {
                scaleX: 0,
                opacity: 0,
                x: 80,
              }
            : isRibbonLoosening
            ? {
                scaleX: [1, 1.06, 0.95],
                opacity: [0.88, 0.6, 0.88],
                y: [0, 1, -1, 0],
              }
            : {
                scaleX: 1,
                opacity: 0.88,
                x: 0,
                y: 0,
              }
        }
        transition={isRibbonLoosening
          ? { duration: 2, ease: "easeInOut", times: [0, 0.3, 1] }
          : { ...motionPresets.reveal, duration: 1.5 }
        }
      />

      {/* Vertical ribbon with silk gradient */}
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-[14px] -translate-x-1/2"
        style={{
          background: "linear-gradient(180deg, #8D6D1D, #C9A84C, #F1D985, #C9A84C, #8D6D1D)",
          boxShadow: "1px 0 3px rgba(0,0,0,0.2)",
          transformOrigin: "center center",
        }}
        animate={
          isRibbonGone
            ? {
                scaleY: 0,
                opacity: 0,
                y: -50,
              }
            : isRibbonLoosening
            ? {
                scaleY: [1, 1.06, 0.95],
                opacity: [0.88, 0.6, 0.88],
                x: [0, -1, 1, 0],
              }
            : {
                scaleY: 1,
                opacity: 0.88,
                y: 0,
                x: 0,
              }
        }
        transition={isRibbonLoosening
          ? { duration: 2, ease: "easeInOut", times: [0, 0.3, 1] }
          : { ...motionPresets.reveal, duration: 1.5 }
        }
      />

      {/* Bow - top with silk animation */}
      <motion.div
        className="absolute -top-4 left-1/2 -translate-x-1/2"
        style={{ transformOrigin: "center bottom" }}
        animate={
          isRibbonGone
            ? {
                scale: 0,
                opacity: 0,
                y: -25,
                rotate: 20,
              }
            : isRibbonLoosening
            ? {
                scale: [1, 1.08, 0.92],
                opacity: [0.9, 0.7, 0.9],
                rotate: [0, -3, 2, 0],
                y: [0, -2, 1, 0],
              }
            : {
                scale: 1,
                opacity: 0.9,
                y: 0,
                rotate: 0,
              }
        }
        transition={isRibbonLoosening
          ? { duration: 2.5, ease: "easeInOut" }
          : { ...motionPresets.reveal, duration: 1.2 }
        }
      >
        <svg width="56" height="46" viewBox="0 0 56 46" fill="none">
          <defs>
            <linearGradient id="bowLeftRb" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F1D985" />
              <stop offset="50%" stopColor={LUXURY_GOLD} />
              <stop offset="100%" stopColor="#8D6D1D" />
            </linearGradient>
            <linearGradient id="bowRightRb" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F1D985" />
              <stop offset="50%" stopColor={LUXURY_GOLD} />
              <stop offset="100%" stopColor="#8D6D1D" />
            </linearGradient>
          </defs>
          <path
            d="M28 22 C18 8, 2 10, 2 22 C2 34, 18 36, 28 22Z"
            fill="url(#bowLeftRb)"
            opacity={0.9}
          />
          <path
            d="M28 22 C38 8, 54 10, 54 22 C54 34, 38 36, 28 22Z"
            fill="url(#bowRightRb)"
            opacity={0.9}
          />
          <circle cx="28" cy="22" r="5" fill={LUXURY_GOLD} />
        </svg>
      </motion.div>
    </div>
  );
}