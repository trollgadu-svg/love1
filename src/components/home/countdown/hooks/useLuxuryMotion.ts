"use client";

import { useMemo } from "react";
import { useReducedMotion } from "framer-motion";
import { springs, easings, durations, opacity, scale, yOffset } from "../constants/motionPresets";

interface LuxuryMotionOptions {
  /** Spring preset to use */
  spring?: keyof typeof springs;
  /** Easing preset to use */
  ease?: keyof typeof easings;
  /** Duration in seconds */
  duration?: number;
  /** Whether to disable animations */
  disabled?: boolean;
}

export function useLuxuryMotion(options: LuxuryMotionOptions = {}) {
  const prefersReduced = useReducedMotion();
  const shouldReduce = prefersReduced || options.disabled;

  const transition = useMemo(() => {
    if (shouldReduce) {
      return { duration: 0.01 };
    }

    const spring = options.spring ? springs[options.spring] : undefined;
    const ease = options.ease ? easings[options.ease] : undefined;
    const duration = options.duration;

    if (spring) return spring;
    if (ease && duration) return { duration, ease };
    if (duration) return { duration, ease: easings.LUXURY };
    return springs.NORMAL;
  }, [shouldReduce, options.spring, options.ease, options.duration]);

  const fadeIn = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition },
    exit: { opacity: 0, transition: { ...transition, duration: (transition as any).duration ?? 0.3 } },
  }), [transition]);

  const slideUp = useMemo(() => ({
    hidden: { opacity: 0, y: yOffset.MEDIUM },
    visible: { opacity: 1, y: 0, transition },
    exit: { opacity: 0, y: yOffset.SMALL, transition: { ...transition, duration: (transition as any).duration ?? 0.3 } },
  }), [transition]);

  const scaleIn = useMemo(() => ({
    hidden: { opacity: 0, scale: scale.EXIT },
    visible: { opacity: 1, scale: 1, transition },
    exit: { opacity: 0, scale: scale.EXIT, transition: { ...transition, duration: (transition as any).duration ?? 0.3 } },
  }), [transition]);

  const stagger = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
        ...transition,
      },
    },
  }), [transition]);

  return {
    transition,
    fadeIn,
    slideUp,
    scaleIn,
    stagger,
    shouldReduce,
  };
}