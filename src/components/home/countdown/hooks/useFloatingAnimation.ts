"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";

interface FloatingConfig {
  /** Y-axis float distance in px */
  yDistance?: number;
  /** Duration in seconds */
  duration?: number;
  /** Delay in seconds */
  delay?: number;
}

export function useFloatingAnimation(config: FloatingConfig = {}) {
  const prefersReduced = useReducedMotion();
  const {
    yDistance = 6,
    duration = 4,
    delay = 0,
  } = config;

  const animate = useMemo(() => {
    if (prefersReduced) return {};

    return {
      y: [0, -yDistance, 0],
      transition: {
        duration,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      },
    };
  }, [prefersReduced, yDistance, duration, delay]);

  return animate;
}