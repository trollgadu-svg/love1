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
