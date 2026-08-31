export type SurpriseType = "birthday" | "anniversary" | "proposal" | "custom";

export type PersonalityType =
  | "storyteller"
  | "romantic"
  | "celebrator"
  | "dreamer"
  | "minimalist"
  | "dramatic";

export interface ExperienceData {
  id: SurpriseType;
  theme: string;
  heading: string;
  subheading: string;
  description: string;
  visualTheme: string;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    surface: string;
    text: string;
    muted: string;
  };
  cta: string;
  route: string;
  demoLabel: string;
}

export interface DemoStep {
  id: string;
  content: React.ReactNode | string;
  duration?: number;
  animation?: string;
}

export interface PersonalityTrait {
  id: PersonalityType;
  name: string;
  tagline: string;
  description: string;
  recommendation: SurpriseType;
  why: string;
  accent: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface UseCase {
  icon: string;
  title: string;
  description: string;
  route?: string;
}

export interface PackageTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
  icon: string;
}