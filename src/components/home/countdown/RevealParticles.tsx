"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";
import { RevealPhase } from "./types/RevealState";
import { createSeededRandom, seededRange } from "./utils/deterministic";

interface RevealParticlesProps {
  phase: RevealPhase;
  count?: number;
}

export default function RevealParticles({ phase, count = 20 }: RevealParticlesProps) {
  const shouldReduceMotion = useReducedMotion();
  const isActive = phase === RevealPhase.LIGHT_BLOOM || phase === RevealPhase.READY_FOR_PHASE_2B;

  const particles = useMemo(() => {
    const random = createSeededRandom(`reveal-particles-${count}`);

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: seededRange(random, 35, 65),
      y: seededRange(random, 35, 65),
      size: seededRange(random, 1.5, 4.5),
      duration: seededRange(random, 6, 14),
      delay: seededRange(random, 0, 3),
      driftX: seededRange(random, -20, 20),
      driftY: -seededRange(random, 20, 60),
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: LUXURY_GOLD,
            filter: `blur(${p.size > 2.5 ? 1 : 0}px)`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={
            isActive
              ? {
                  opacity: shouldReduceMotion ? 0.25 : [0, 0.6, 0.3, 0],
                  scale: shouldReduceMotion ? 1 : [0, 1, 0.8, 0],
                  x: shouldReduceMotion ? 0 : [0, p.driftX * 0.3, p.driftX * 0.6, p.driftX],
                  y: shouldReduceMotion ? 0 : [0, p.driftY * 0.3, p.driftY * 0.6, p.driftY],
                }
              : { opacity: 0, scale: 0 }
          }
          transition={{
            type: "tween",
            duration: p.duration,
            repeat: shouldReduceMotion ? 0 : Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
