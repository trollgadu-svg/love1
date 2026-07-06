export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface CountdownCardProps {
  value: number;
  label: string;
  ariaLabel: string;
  delay?: number;
}

export interface LuxuryBadgeProps {
  text: string;
  icon?: React.ReactNode;
}

export interface TrustBadge {
  icon: React.ReactNode;
  label: string;
}

export interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}