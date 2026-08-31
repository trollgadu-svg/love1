export type DemoStep =
  | "envelope"
  | "gift"
  | "letter"
  | "music"
  | "timeline"
  | "gallery"
  | "video"
  | "fireworks"
  | "celebration";

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
  emoji: string;
}

export interface GalleryItem {
  emoji: string;
  label: string;
  gradient: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface PackagePlan {
  name: string;
  price: string;
  yearlyPrice: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
  anniversary: string;
  emoji: string;
  gradient: string;
}

export interface ShowcaseTemplate {
  id: string;
  name: string;
  tagline: string;
  gradient: string;
  accent: string;
  font: string;
  badges: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}