export const LUXURY_GOLD = "#C9A84C";
export const ROSE_GOLD = "#B76E79";
export const NEAR_BLACK = "#0F0F0F";
export const WARM_WHITE = "#F5F0EB";
export const CHARCOAL = "#1A1A1A";
export const GOLD_GLOW = "rgba(201, 168, 76, 0.15)";
export const GOLD_GLOW_STRONG = "rgba(201, 168, 76, 0.3)";
export const GOLD_BORDER = "rgba(201, 168, 76, 0.2)";
export const GOLD_BORDER_HOVER = "rgba(201, 168, 76, 0.4)";
export const GLASS_BG = "rgba(255, 255, 255, 0.03)";
export const GLASS_BORDER = "rgba(255, 255, 255, 0.06)";

export const TRUST_BADGE_LABELS = [
  "Private",
  "Secure",
  "Crafted with Love",
  "Made by LoveVerse",
] as const;

export const COUNTDOWN_LABELS = [
  { key: "days" as const, label: "Days", ariaLabel: "Days remaining" },
  { key: "hours" as const, label: "Hours", ariaLabel: "Hours remaining" },
  { key: "minutes" as const, label: "Minutes", ariaLabel: "Minutes remaining" },
  { key: "seconds" as const, label: "Seconds", ariaLabel: "Seconds remaining" },
];

export const SCROLL_VARIANTS = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      delay,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export const BREATHING_ANIMATION = {
  scale: [1, 1.015, 1] as const,
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const LUXURY_EASING = [0.16, 1, 0.3, 1] as const;
export const CINEMATIC_EASING = [0.65, 0, 0.35, 1] as const;
export const GOLDEN_EASING = [0.25, 0.46, 0.45, 0.94] as const;

export const SCENE_LIGHTING = {
  gift: {
    ambient: "rgba(201,168,76,0.18)",
    accent: "rgba(255,220,150,0.2)",
    spotlight: "rgba(255,244,214,0.16)",
    vignette: "rgba(0,0,0,0.68)",
  },
  photo: {
    ambient: "rgba(183,110,121,0.14)",
    accent: "rgba(201,168,76,0.16)",
    spotlight: "rgba(255,255,255,0.1)",
    vignette: "rgba(0,0,0,0.58)",
  },
  letter: {
    ambient: "rgba(201,168,76,0.16)",
    accent: "rgba(255,248,222,0.16)",
    spotlight: "rgba(255,236,182,0.18)",
    vignette: "rgba(0,0,0,0.54)",
  },
  video: {
    ambient: "rgba(92,123,180,0.14)",
    accent: "rgba(201,168,76,0.15)",
    spotlight: "rgba(255,255,255,0.14)",
    vignette: "rgba(0,0,0,0.7)",
  },
  wishes: {
    ambient: "rgba(183,110,121,0.15)",
    accent: "rgba(201,168,76,0.14)",
    spotlight: "rgba(255,232,214,0.12)",
    vignette: "rgba(0,0,0,0.58)",
  },
  timeline: {
    ambient: "rgba(255,174,96,0.13)",
    accent: "rgba(201,168,76,0.18)",
    spotlight: "rgba(255,213,156,0.13)",
    vignette: "rgba(0,0,0,0.6)",
  },
  gallery: {
    ambient: "rgba(201,168,76,0.2)",
    accent: "rgba(255,244,214,0.16)",
    spotlight: "rgba(255,255,255,0.12)",
    vignette: "rgba(0,0,0,0.62)",
  },
  finish: {
    ambient: "rgba(201,168,76,0.22)",
    accent: "rgba(255,248,222,0.2)",
    spotlight: "rgba(255,255,255,0.16)",
    vignette: "rgba(0,0,0,0.58)",
  },
} as const;

export type SceneLightingKey = keyof typeof SCENE_LIGHTING;

export const MICRO_MOTIONS = {
  float: {
    y: [0, -6, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut" },
  },
  gentlePulse: {
    scale: [1, 1.02, 1],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  },
  subtleShift: {
    x: [0, 3, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
  lightFlicker: {
    opacity: [0.6, 0.9, 0.5, 0.8, 0.6],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
  ribbonDrift: {
    y: [0, -2, 0],
    rotate: [0, 1, 0, -1, 0],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
} as const;

/* Slow drifting camera movement */
export const CAMERA_BREATH = {
  y: [0, -4, 0],
  scale: [1, 1.005, 1],
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut",
  },
};