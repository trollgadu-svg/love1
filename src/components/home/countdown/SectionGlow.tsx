"use client";

import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_GLOW, GOLD_GLOW_STRONG } from "./constants";
import { RevealPhase } from "./types/RevealState";

interface SectionGlowProps {
  phase: RevealPhase;
}

export default function SectionGlow({ phase }: SectionGlowProps) {
  const isRevealing = phase !== RevealPhase.COUNTDOWN_ACTIVE;
  const isWarm = phase === RevealPhase.LIGHT_BLOOM || phase === RevealPhase.READY_FOR_PHASE_2B;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Background gradient shift */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${GOLD_GLOW} 0%, transparent 60%)`,
        }}
        animate={{
          opacity: isWarm ? 0.4 : isRevealing ? 0.2 : 0,
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {/* Warm vignette */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, transparent 30%, rgba(201, 168, 76, 0.03) 60%, rgba(15, 15, 15, 0.4) 100%)`,
        }}
        animate={{
          opacity: isWarm ? 1 : isRevealing ? 0.6 : 0.3,
        }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />

      {/* Glass reflection shimmer */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${GOLD_GLOW_STRONG}, transparent)`,
        }}
        animate={{
          opacity: isRevealing ? [0, 0.5, 0] : 0,
          x: isRevealing ? ["-100%", "100%"] : "-100%",
        }}
        transition={{
          duration: 3,
          repeat: isRevealing ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}