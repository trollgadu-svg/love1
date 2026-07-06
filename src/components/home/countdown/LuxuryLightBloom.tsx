"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { LUXURY_GOLD, GOLD_GLOW, GOLD_GLOW_STRONG } from "./constants";
import { RevealPhase } from "./types/RevealState";
import { createSeededRandom, seededRange } from "./utils/deterministic";
import { motionPresets } from "./constants/motionPresets";

interface LuxuryLightBloomProps {
  phase: RevealPhase;
}

export default function LuxuryLightBloom({ phase }: LuxuryLightBloomProps) {
  const isVisible = phase === RevealPhase.LIGHT_BLOOM || phase === RevealPhase.READY_FOR_PHASE_2B;
  const isFull = phase === RevealPhase.READY_FOR_PHASE_2B;

  const rays = useMemo(() => {
    const random = createSeededRandom("luxury-light-bloom-rays");

    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      angle: (i * 45) + seededRange(random, -4, 6),
      delay: seededRange(random, 0, 0.3),
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Inner bloom */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120px] h-[120px] rounded-full"
        style={{
          background: `radial-gradient(circle, ${LUXURY_GOLD} 0%, ${GOLD_GLOW_STRONG} 30%, transparent 70%)`,
        }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={
          isVisible
            ? {
                opacity: isFull ? 0.9 : 0.6,
                scale: isFull ? 2.5 : 1.5,
              }
            : { opacity: 0, scale: 0.5 }
        }
        transition={{ ...motionPresets.reveal, duration: 1.5 }}
      />

      {/* Soft rays */}
      {rays.map((ray) => (
        <motion.div
          key={ray.id}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: 2,
            height: isFull ? 200 : 120,
            background: `linear-gradient(to top, ${GOLD_GLOW_STRONG}, transparent)`,
            transformOrigin: "bottom center",
            rotate: `${ray.angle}deg`,
          }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={
            isVisible
              ? {
                  opacity: isFull ? 0.4 : 0.2,
                  scaleY: 1,
                }
              : { opacity: 0, scaleY: 0 }
          }
          transition={{ ...motionPresets.reveal, duration: 1.2, delay: ray.delay }}
        />
      ))}

      {/* Warm ambient glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${GOLD_GLOW} 0%, transparent 60%)`,
        }}
        initial={{ opacity: 0 }}
        animate={
          isVisible
            ? { opacity: isFull ? 0.5 : 0.3 }
            : { opacity: 0 }
        }
        transition={{ ...motionPresets.reveal, duration: 1.5 }}
      />

      {/* Edge illumination */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          boxShadow: `inset 0 0 60px ${GOLD_GLOW_STRONG}`,
        }}
        initial={{ opacity: 0 }}
        animate={
          isVisible
            ? { opacity: isFull ? 0.6 : 0.3 }
            : { opacity: 0 }
        }
        transition={{ ...motionPresets.reveal, duration: 1.2 }}
      />
    </div>
  );
}
