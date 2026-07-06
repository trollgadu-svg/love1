export type SurpriseType =
  | "proposal"
  | "anniversary"
  | "birthday"
  | "wedding"
  | "valentine"
  | "first-meeting"
  | "graduation"
  | "congratulations"
  | "baby-shower"
  | "friendship"
  | "custom";

export interface ThemeColors {
  primary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  glow: string;
}

export interface ThemeTypography {
  headingFont: string;
  bodyFont: string;
  badgeFont: string;
}

export interface ThemeAnimations {
  spring: { stiffness: number; damping: number };
  transition: { duration: number; ease: number[] };
  stagger: { children: number; delay: number };
}

export interface ThemeParticles {
  color: string;
  count: number;
  speed: number;
  opacity: number;
}

export interface ThemeConfig {
  id: SurpriseType;
  label: string;
  icon: string;
  colors: ThemeColors;
  typography: ThemeTypography;
  animations: ThemeAnimations;
  particles: ThemeParticles;
  badge: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaSubtext: string;
  closingQuote: string;
}