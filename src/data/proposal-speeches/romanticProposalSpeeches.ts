export type SpeechCategory =
  | "short"
  | "classic"
  | "deep"
  | "luxury"
  | "beach"
  | "long-distance"
  | "soulmate"
  | "forever";

export interface ProposalSpeech {
  id: number;
  title: string;
  category: SpeechCategory;
  time: string;
  wordCount: number;
  text: string;
}

export interface SpeechCategoryInfo {
  id: SpeechCategory;
  label: string;
  description: string;
  count: number;
}

export const speechCategories: SpeechCategoryInfo[] = [
  {
    id: "short",
    label: "Short Romantic Proposal Speeches",
    description: "Brief, heartfelt words that say everything in under a minute.",
    count: 10,
  },
  {
    id: "classic",
    label: "Classic Romantic Speeches",
    description: "Timeless, elegant words for a traditional proposal moment.",
    count: 10,
  },
  {
    id: "deep",
    label: "Deep Emotional Speeches",
    description: "Raw, vulnerable words that come straight from the heart.",
    count: 10,
  },
  {
    id: "luxury",
    label: "Luxury Proposal Speeches",
    description: "Perfect for rooftop, yacht, fine dining and destination proposals.",
    count: 10,
  },
  {
    id: "beach",
    label: "Beach Proposal Speeches",
    description: "Sun, sand and words that match the rhythm of the waves.",
    count: 10,
  },
  {
    id: "long-distance",
    label: "Long Distance Proposal Speeches",
    description: "For the miles between you and the moment you close the gap.",
    count: 8,
  },
  {
    id: "soulmate",
    label: "Soulmate Proposal Speeches",
    description: "For the person you knew was meant for you from the start.",
    count: 8,
  },
  {
    id: "forever",
    label: "Forever Love Speeches",
    description: "Words that promise a lifetime, not just a moment.",
    count: 9,
  },
];

export const romanticProposalSpeeches: ProposalSpeech[] = [];