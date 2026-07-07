"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LUXURY_GOLD } from "./constants";
import { createSeededRandom, seededRange } from "./utils/deterministic";

interface FloatingParticlesProps {
  count?: number;
  variant?: "gold" | "dust" | "light" | "mixed";
}

export default function FloatingParticles({ count = 16, variant = "mixed" }: FloatingParticlesProps) {
  const shouldReduceMotion = useReducedMotion();

  const particles = useMemo(() => {
    const random = createSeededRandom(`floating-particles-${count}-${variant}`);

    return Array.from({ length: count }, (_, i) => {
      const isDust = variant === "dust" || (variant === "mixed" && i % 3 === 0);
      const isLight = variant === "light" || (variant === "mixed" && i % 3 === 1);
      const isGold = variant === "gold" || (variant === "mixed" && i % 3 === 2);

      return {
        id: i,
        x: seededRange(random, 2, 98),
        y: seededRange(random, 4, 96),
        size: isDust
          ? seededRange(random, 0.8, 2.2)
          : isLight
            ? seededRange(random, 2.5, 5.5)
            : seededRange(random, 1.5, 3.5),
        duration: seededRange(random, 12, 28),
        delay: seededRange(random, 0, 8),
        opacity: isDust
          ? seededRange(random, 0.04, 0.12)
          : isLight
            ? seededRange(random, 0.06, 0.18)
            : seededRange(random, 0.08, 0.22),
        driftX: seededRange(random, -18, 22),
        driftY: seededRange(random, -40, -20),
        blur: isDust ? seededRange(random, 2, 5) : seededRange(random, 0, 2),
        type: isDust ? "dust" : isLight ? "light" : "gold",
      };
    });
  }, [count, variant]);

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
            backgroundColor: p.type === "gold" ? LUXURY_GOLD : p.type === "light" ? "#FFF" : "#FFF9F5",
            filter: p.blur > 0 ? `blur(${p.blur}px)` : undefined,
            opacity: p.opacity,
            boxShadow: p.type === "light"
              ? `0 0 ${p.size * 2}px rgba(255,255,255,0.08), 0 0 ${p.size * 4}px rgba(255,255,255,0.04)`
              : p.type === "gold"
                ? `0 0 ${p.size}px rgba(201,168,76,0.06)`
                : undefined,
          }}
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, p.driftY, 0, Math.abs(p.driftY) * 0.45, 0],
                  x: [0, p.driftX, -p.driftX * 0.65, p.driftX * 0.35, 0],
                  opacity: [
                    p.opacity,
                    p.opacity * 1.6,
                    p.opacity,
                    p.opacity * 0.4,
                    p.opacity,
                  ],
                  scale: p.type === "dust"
                    ? [1, 1.2, 0.9, 1.1, 1]
                    : [1, 1.05, 0.98, 1.02, 1],
                }
          }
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