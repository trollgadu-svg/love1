"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";
import { createSeededRandom, seededRange } from "./utils/deterministic";

interface FloatingParticlesProps {
  count?: number;
}

export default function FloatingParticles({ count = 12 }: FloatingParticlesProps) {
  const shouldReduceMotion = useReducedMotion();

  const particles = useMemo(() => {
    const random = createSeededRandom(`floating-particles-${count}`);

    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: seededRange(random, 4, 96),
      y: seededRange(random, 6, 94),
      size: seededRange(random, 1.5, 4.5),
      duration: seededRange(random, 10, 20),
      delay: seededRange(random, 0, 5),
      opacity: seededRange(random, 0.1, 0.28),
      driftX: seededRange(random, -10, 16),
      driftY: seededRange(random, -34, -18),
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
            opacity: p.opacity,
          }}
          animate={{
            y: shouldReduceMotion ? 0 : [0, p.driftY, 0, Math.abs(p.driftY) * 0.45, 0],
            x: shouldReduceMotion ? 0 : [0, p.driftX, -p.driftX * 0.65, p.driftX * 0.35, 0],
            opacity: shouldReduceMotion
              ? p.opacity
              : [p.opacity, p.opacity * 1.5, p.opacity, p.opacity * 0.5, p.opacity],
          }}
          transition={{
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
