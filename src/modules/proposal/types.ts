export type DemoStep =
  | "landing"
  | "ringbox"
  | "memory"
  | "letter"
  | "question"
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
  tagline: string;
  description: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/* ---------------------------------------------------------------- */
/* Proposal Surprise — bespoke section data                          */
/* ---------------------------------------------------------------- */

export type ExperienceId = "memory-journey" | "secret-letter" | "midnight-proposal";

export interface DemoExperience {
  id: ExperienceId;
  index: string;
  name: string;
  tagline: string;
  description: string;
  label: string;
  accent: string;
  surface: string;
  chip: string;
}

export interface MomentStage {
  index: string;
  title: string;
  text: string;
}

export interface ProposalType {
  id: string;
  name: string;
  tagline: string;
  description: string;
  recommended: string;
  accent: string;
  preview: string[];
}

export interface DiscoverItem {
  index: string;
  title: string;
  blurb: string;
  caption: string;
}

export interface KitItem {
  icon: "link" | "photo" | "letter" | "music" | "video" | "clock" | "theme" | "mobile";
  label: string;
  note: string;
}

export interface ProposalStyle {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  purpose: string;
  surface: string;
  accent: string;
  copy: string;
  chip: string;
}
