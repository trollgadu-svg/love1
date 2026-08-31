export interface ExperienceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  accentColor: string;
  icon: string;
  previewLabel: string;
  ctaLabel: string;
}

export interface MemoryFilmStep {
  chapter: string;
  title: string;
  description: string;
  year?: string;
  emoji: string;
}

export interface LiveDemoStory {
  coupleName: string;
  years: string;
  timeline: LiveDemoYear[];
  finalMessage: string;
}

export interface LiveDemoYear {
  year: string;
  title: string;
  description: string;
  imageGradient: string;
  emoji: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  gradient: string;
  icon: string;
}

export interface AnniversaryStyle {
  id: string;
  name: string;
  description: string;
  gradient: string;
  accentClass: string;
  fontPair: string;
  vibe: string;
}

export interface PackagePlan {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
  popular?: boolean;
  cta: string;
}

export interface TestimonialItem {
  name: string;
  relationship: string;
  duration: string;
  experience: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface CustomizationOption {
  label: string;
  options: string[];
}

export interface ParticlesConfig {
  count: number;
  color: string;
  speed: number;
}