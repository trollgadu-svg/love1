export type Category = "romantic" | "date" | "travel" | "adventure" | "memory" | "photo" | "challenge" | "seasonal";
export type Difficulty = "easy" | "medium" | "hard";
export type Duration = "weekend" | "month" | "six-months" | "year" | "lifetime";
export type BudgetTier = "free" | "low" | "medium" | "high";

export type LucideIcon = React.ComponentType<{ className?: string }>;

export type BucketItem = {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  duration: Duration;
  budget: BudgetTier;
  tags: string[];
  icon: string; // Lucide icon name, resolved at render time
};

export interface GeneratorInput {
  stage: string;
  budget: string;
  interests: string[];
  loveLanguage: string;
  timeAvailable: string;
  setting: string;
  adventureLevel: string;
  season: string;
}

export interface GeneratorResult {
  items: BucketItem[];
  score: number;
  bestRomantic: BucketItem | null;
  bestDate: BucketItem | null;
  bestTravel: BucketItem | null;
  bestAdventure: BucketItem | null;
  bestMemory: BucketItem | null;
  bestPhoto: BucketItem | null;
  bestChallenge: BucketItem | null;
  bestSeasonal: BucketItem | null;
}

export interface CategoryMeta {
  key: Category;
  label: string;
  description: string;
  icon: string;
}

export interface QuestionOption {
  value: string;
  label: string;
  icon: string;
  description: string;
}

export interface Question {
  id: string;
  question: string;
  multiple?: boolean;
  options: QuestionOption[];
}

export interface Badge {
  name: string;
  icon: string;
  desc: string;
}

export interface TimelineItem {
  period: string;
  count: number;
  icon: string;
}

export interface FAQItem {
  q: string;
  a: string;
}

export interface RelatedGuide {
  title: string;
  icon: string;
  href: string;
}