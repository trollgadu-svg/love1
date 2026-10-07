
export interface Highlight {
  title: string;
  description: string;
}

export interface Experience {
  title: string;
  description: string;
  price?: string;
}

export interface Hotel {
  name: string;
  description: string;
  priceRange: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TravelDestination {
  /*
  --------------------------------
  BASIC INFO
  --------------------------------
  */
  slug: string;
  title: string;
  country: string;

  image: string;

  excerpt: string;

  category:
  | "romantic-destination"
  | "honeymoon-destination"
  | "proposal-destination"
  | "romantic-experience";

  featured?: boolean;

  /*
  --------------------------------
  RATINGS & INFO
  --------------------------------
  */
  romanceScore: number;

  bestTime: string;

  budget: string;
  averageCoupleBudget?: string;

  budgetGuide?: {
    backpackerCouple?: string;
    budgetCouple?: string;
    midRangeCouple?: string;
    luxuryCouple?: string;
    honeymoonLuxury?: string;
  };

  /*
  --------------------------------
  SEO
  --------------------------------
  */
  seoTitle: string;

  seoDescription: string;

  /*
  --------------------------------
  STEP 7
  --------------------------------
  */
  highlights?: Highlight[];

  experiences?: Experience[];

  hotels?: Hotel[];

  tips?: string[];

  /*
  --------------------------------
  STEP 10
  --------------------------------
  */

  gallery?: string[];

  faqs?: FAQ[];

  storyIntro?: string;

  richContent?: {
    title: string;
    content: string;
  }[];

  sources?: {
    label: string;
    url: string;
  }[];

  quote?: string;

  proposalIdeas?: {
    title: string;
    description: string;
  }[];

}