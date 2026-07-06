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

  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
      {/* Horizontal ribbon */}
      <motion.div
        className="absolute top-1/2 left-0 right-0 h-[12px] -translate-y-1/2"
        style={{ backgroundColor: LUXURY_GOLD, opacity: 0.7 }}
        animate={
          isRibbonGone
            ? {
                scaleX: 0,
                opacity: 0,
                x: 60,
              }
            : isRibbonActive
            ? {
                scaleX: [1, 1.05, 0.98, 0],
                opacity: [0.7, 0.5, 0.3, 0],
                x: [0, 5, 10, 40],
              }
            : {
                scaleX: 1,
                opacity: 0.7,
                x: 0,
              }
        }
        transition={{ ...motionPresets.reveal, duration: 1.35 }}
      />

      {/* Vertical ribbon */}
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-[12px] -translate-x-1/2"
        style={{ backgroundColor: LUXURY_GOLD, opacity: 0.7 }}
        animate={
          isRibbonGone
            ? {
                scaleY: 0,
                opacity: 0,
                y: -40,
              }
            : isRibbonActive
            ? {
                scaleY: [1, 1.05, 0.98, 0],
                opacity: [0.7, 0.5, 0.3, 0],
                y: [0, -5, -10, -30],
              }
            : {
                scaleY: 1,
                opacity: 0.7,
                y: 0,
              }
        }
        transition={{ ...motionPresets.reveal, duration: 1.35 }}
      />

      {/* Bow - top */}
      <motion.div
        className="absolute -top-3 left-1/2 -translate-x-1/2"
        animate={
          isRibbonGone
            ? {
                scale: 0,
                opacity: 0,
                y: -20,
                rotate: 15,
              }
            : isRibbonActive
            ? {
                scale: [1, 1.1, 0.8, 0],
                opacity: [0.8, 0.6, 0.3, 0],
                y: [0, -3, -8, -15],
                rotate: [0, -3, 5, 10],
              }
            : {
                scale: 1,
                opacity: 0.8,
                y: 0,
                rotate: 0,
              }
        }
        transition={{ ...motionPresets.reveal, duration: 1.1 }}
      >
        <svg width="48" height="40" viewBox="0 0 48 40" fill="none">
          <path
            d="M24 20 C16 10, 4 12, 4 20 C4 28, 16 30, 24 20Z"
            fill={LUXURY_GOLD}
            opacity={0.8}
          />
          <path
            d="M24 20 C32 10, 44 12, 44 20 C44 28, 32 30, 24 20Z"
            fill={LUXURY_GOLD}
            opacity={0.8}
          />
          <circle cx="24" cy="20" r="4" fill={LUXURY_GOLD} />
        </svg>
      </motion.div>
    </div>
  );
}
