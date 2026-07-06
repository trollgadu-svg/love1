"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import { LUXURY_GOLD, GOLD_GLOW, GOLD_BORDER_HOVER } from "../constants";

interface HoverGlowConfig {
  /** Border color on hover */
  borderColor?: string;
  /** Box shadow on hover */
  boxShadow?: string;
  /** Y offset on hover */
  yOffset?: number;
}

export function useHoverGlow(config: HoverGlowConfig = {}) {
  const prefersReduced = useReducedMotion();

  const {
    borderColor = GOLD_BORDER_HOVER,
    boxShadow = `0 8px 30px ${GOLD_GLOW}`,
    yOffset = -2,
  } = config;

  const hover = useMemo(() => {
    if (prefersReduced) return {};

    return {
      y: yOffset,
      borderColor,
      boxShadow,
      transition: { type: "spring" as const, stiffness: 300, damping: 15 },
    };
  }, [prefersReduced, borderColor, boxShadow, yOffset]);

  const tap = useMemo(() => {
    if (prefersReduced) return {};

    return {
      scale: 0.98,
      transition: { type: "spring" as const, stiffness: 400, damping: 10 },
    };
  }, [prefersReduced]);

  return { hover, tap };
}