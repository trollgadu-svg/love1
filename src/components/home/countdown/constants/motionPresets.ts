import type { Transition } from "framer-motion";

/** Premium spring presets for single-target motion. */
export const springs = {
  FAST: { type: "spring" as const, stiffness: 300, damping: 20, mass: 0.5 },
  NORMAL: { type: "spring" as const, stiffness: 200, damping: 18, mass: 0.8 },
  LUXURY: { type: "spring" as const, stiffness: 120, damping: 22, mass: 1 },
  SLOW: { type: "spring" as const, stiffness: 60, damping: 25, mass: 1.2 },
  ELASTIC: { type: "spring" as const, stiffness: 150, damping: 10, mass: 0.8 },
  GENTLE: { type: "spring" as const, stiffness: 80, damping: 30, mass: 1.5 },
} as const;

/** Easing curves for tweened/keyframed motion. */
export const easings = {
  LUXURY: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  SMOOTH: [0.16, 1, 0.3, 1] as [number, number, number, number],
  GENTLE_OUT: [0, 0.55, 0.45, 1] as [number, number, number, number],
  SLOW_IN: [0.55, 0, 1, 0.45] as [number, number, number, number],
  BOUNCE: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
} as const;

/** Duration presets */
export const durations = {
  INSTANT: 0.15,
  FAST: 0.3,
  NORMAL: 0.5,
  LUXURY: 0.7,
  SLOW: 1,
  REVEAL: 1.2,
  BLOOM: 1.5,
} as const;

/** Opacity presets */
export const opacity = {
  HIDDEN: 0,
  SUBTLE: 0.3,
  HALF: 0.5,
  VISIBLE: 0.8,
  FULL: 1,
} as const;

/** Scale presets */
export const scale = {
  MICRO: 0.97,
  HOVER: 1.02,
  LIFT: 1.05,
  ENTER: 1.08,
  EXIT: 0.95,
} as const;

/** Y-offset presets */
export const yOffset = {
  MICRO: 2,
  SMALL: 8,
  MEDIUM: 15,
  LARGE: 30,
  ENTER: 40,
} as const;

export const motionPresets = {
  fast: { type: "tween", duration: durations.FAST, ease: easings.SMOOTH },
  medium: { type: "tween", duration: durations.NORMAL, ease: easings.LUXURY },
  slow: { type: "tween", duration: durations.SLOW, ease: easings.LUXURY },
  luxury: { type: "tween", duration: durations.LUXURY, ease: easings.LUXURY },
  hero: { type: "tween", duration: durations.REVEAL, ease: easings.SMOOTH },
  reveal: { type: "tween", duration: durations.REVEAL, ease: easings.SMOOTH },
  hover: springs.FAST,
  exit: { type: "tween", duration: durations.FAST, ease: easings.LUXURY },
} satisfies Record<string, Transition>;

export const luxuryVariants = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: motionPresets.medium },
    exit: { opacity: 0, transition: motionPresets.exit },
  },
  rise: {
    hidden: { opacity: 0, y: yOffset.LARGE, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: motionPresets.luxury },
    exit: { opacity: 0, y: -yOffset.SMALL, scale: 0.98, transition: motionPresets.exit },
  },
  reveal: {
    hidden: { opacity: 0, y: yOffset.ENTER, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: motionPresets.reveal },
    exit: { opacity: 0, y: -yOffset.MEDIUM, filter: "blur(8px)", transition: motionPresets.exit },
  },
} as const;

export const luxuryInteractions = {
  lift: {
    y: -3,
    scale: scale.HOVER,
    transition: motionPresets.hover,
  },
  tap: {
    scale: scale.MICRO,
  },
} as const;
