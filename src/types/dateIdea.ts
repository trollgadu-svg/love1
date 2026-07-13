export interface DateIdea {
  slug: string;

  title: string;

  category: string;

  image: string;

  excerpt: string;

  romanceScore: number;

  budget: string;

  duration: string;

  bestTime: string;

  seoTitle: string;

  seoDescription: string;

  gallery: string[];

  timeline: DateTimeline[];

  highlights: DateHighlight[];

  tips: string[];

  faqs: DateFaq[];

  storyIntro: string;

  richContent: DateContent[];

  quote: string;

  /** Optional: what occasions this date is perfect for */
  perfectFor?: string[];

  /** Optional: budget tiers for this date idea */
  budgetGuide?: BudgetTier[];

  /** Editorial block explaining why this date creates lasting memories */
  lastingMemories?: string;

  /** How-to-plan guide content */
  howToPlan?: string;

  /** Quick ideas list shown before the detailed guide */
  quickIdeas?: string[];

  /** Budget comparison table data */
  comparisonTable?: ComparisonRow[];

  /** People Also Ask — short answer Q&A distinct from FAQs */
  peopleAlsoAsk?: PeopleAlsoAskItem[];

  /** EEAT credibility note */
  eeatNote?: string;

  /** Table of Contents sections with anchor IDs */
  tocSections?: TocSection[];
}

export interface ComparisonRow {
  budget: string;
  bestIdea: string;
  time: string;
}

export interface PeopleAlsoAskItem {
  question: string;
  answer: string;
}

export interface TocSection {
  id: string;
  label: string;
}

export interface BudgetTier {
  tier: string;
  range: string;
  description: string;
  icon: string;
}

export interface DateTimeline {
  time: string;
  activity: string;
}

export interface DateHighlight {
  title: string;
  description: string;
}

export interface DateFaq {
  question: string;
  answer: string;
}

export interface DateContent {
  title: string;
  content: string;
}