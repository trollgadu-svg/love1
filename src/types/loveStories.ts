export interface StorySection {
  title: string;
  image?: string;
  content: string;
}

export interface LoveStory {
  slug: string;
  category: string;
  title: string;
  image: string;
  excerpt: string;
  readingTime: string;
  views?: string;
  provenance?: string;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  sections?: StorySection[];
  content?: string;
  /** ISO date string for when the story was first published */
  datePublished?: string;
  /** ISO date string for when the story was last modified */
  dateModified?: string;
  /** Tags/keywords specific to this story */
  tags?: string[];
  /** Word count for the story */
  wordCount?: number;
  /** Whether the story is editor's choice */
  editorChoice?: boolean;
  /** Whether the story contains mature themes */
  mature?: boolean;
  /** 150-250 word introduction for SEO/engagement before the story begins */
  storyIntroduction?: string;
  /** Theme categories for this story (e.g. "Lost Love", "Long Distance") */
  themes?: string[];
  /** Emotional intensity rating (1-5) */
  emotionalIntensity?: number;
  /** Mood of the story */
  mood?: string;
  /** Story-specific FAQs, included only when they add genuine value */
  faqs?: FAQItem[];
  /** Best paired with recommendation */
  bestReadWith?: string;
  /** Reading playlist suggestion */
  readingPlaylist?: string;
  /** Reader reaction emojis/counts */
  readerReactions?: Record<string, number>;
  /** Notable quote from the story */
  favoriteQuote?: string;
  /** Engagement question to prompt reader interaction */
  engagementQuestion?: string;
  /** Image alt text for the hero image */
  imageAlt?: string;
}

export interface LoveStoryCategory {
  name: string;
  slug: string;
  description?: string;
  count?: number;
}

export interface CollectionLink {
  name: string;
  count: string;
  slug: string;
}

export interface DestinationLink {
  name: string;
  tagline: string;
  image: string;
  slug: string;
}

export interface BreadcrumbItem {
  name: string;
  item: string;
  position: number;
}

export interface InternalLinkSection {
  title: string;
  links: Array<{
    name: string;
    href: string;
    description?: string;
  }>;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type SortStrategy = "editorial" | "alphabetical" | "random";

/** Gallery image type used by editorial components */
export interface GalleryImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/** Previous/Next story navigation */
export interface StoryNavigation {
  prev: LoveStory | null;
  next: LoveStory | null;
}