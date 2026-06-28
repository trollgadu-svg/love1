// ─── AI Engine Core Types ─────────────────────────────────────────────
// Extended type system for the intelligent AI writing assistant

// ─── Personality Types ────────────────────────────────────────────────
export type WritingPersonality =
  | "classic-romantic"
  | "elegant"
  | "luxury"
  | "poetic"
  | "minimal"
  | "cute"
  | "funny"
  | "deep-emotional"
  | "old-fashioned"
  | "modern"
  | "shakespeare"
  | "storytelling"
  | "hopeless-romantic"
  | "gentle"
  | "passionate";

// ─── Emotion Intensity ────────────────────────────────────────────────
export type EmotionIntensity =
  | "very-soft"
  | "warm"
  | "deep"
  | "heartbreaking"
  | "passionate"
  | "soulmate"
  | "dreamy"
  | "hopeful"
  | "healing";

// ─── Relationship Stages ──────────────────────────────────────────────
export type RelationshipStage =
  | "crush"
  | "dating"
  | "new-relationship"
  | "boyfriend"
  | "girlfriend"
  | "engaged"
  | "married"
  | "long-distance"
  | "after-marriage";

// ─── Generation Mode ──────────────────────────────────────────────────
export type GenerationMode = "letter" | "story" | "poetry";

// ─── Occasion Categories ──────────────────────────────────────────────
export type OccasionCategory =
  | "birthday"
  | "anniversary"
  | "apology"
  | "proposal"
  | "missing-you"
  | "long-distance"
  | "wedding"
  | "good-morning"
  | "good-night"
  | "valentine"
  | "christmas"
  | "new-year"
  | "just-because"
  | "engagement"
  | "first-date"
  | "promise"
  | "thank-you"
  | "get-well-soon"
  | "graduation";

// ─── User Memory ──────────────────────────────────────────────────────
export interface UserMemory {
  partnerName: string;
  nickname: string;
  yourName: string;
  relationshipLength: string;
  anniversaryDate: string;
  favoritePlace: string;
  importantMemory: string;
  futureDream: string;
  writingStyle: WritingPersonality;
  preferredTone: EmotionIntensity;
  favoriteThing: string;
  sharedHobby: string;
  firstMeeting: string;
}

// ─── Memory Snapshot ──────────────────────────────────────────────────
export interface MemorySnapshot {
  id: string;
  timestamp: number;
  memory: UserMemory;
  lastOccasion: OccasionCategory | null;
  generatedCount: number;
}

export type PersistedMemorySnapshot = Partial<MemorySnapshot>;

// ─── Context Profile ──────────────────────────────────────────────────
export interface ContextProfile {
  occasion: OccasionCategory;
  personality: WritingPersonality;
  intensity: EmotionIntensity;
  stage: RelationshipStage;
  generationMode: GenerationMode;
}

// ─── Quality Scores ───────────────────────────────────────────────────
export interface AIScores {
  originality: number;
  emotion: number;
  personalization: number;
  readability: number;
  luxury: number;
  naturalLanguage: number;
  overall: number;
}

// ─── Generation Provider Interface ────────────────────────────────────
export interface GenerationProvider {
  name: string;
  supports: GenerationMode[];
  generate(input: GenerationInput): Promise<GenerationOutput>;
  rewrite(input: RewriteInput): Promise<string>;
}

export interface GenerationInput {
  memory: UserMemory;
  context: ContextProfile;
  memories: string[];
  customPrompt?: string;
}

export interface GenerationOutput {
  letter: string;
  scores: AIScores;
  improvements: string[];
  usedMemory: string[];
}

export interface RewriteInput {
  letter: string;
  personality?: WritingPersonality;
  intensity?: EmotionIntensity;
  mode?: GenerationMode;
}

// ─── Occasion Config ──────────────────────────────────────────────────
export interface OccasionConfig {
  greetings: string[];
  vocabulary: string[];
  emotion: string[];
  paragraphFlow: string[];
  endings: string[];
}

// ─── Personality Config ───────────────────────────────────────────────
export interface PersonalityConfig {
  sentenceLength: "short" | "medium" | "long" | "mixed";
  vocabularyLevel: "simple" | "moderate" | "rich" | "luxury";
  metaphorDensity: number; // 0-1
  emotionExpression: "subtle" | "moderate" | "intense";
  structure: "traditional" | "narrative" | "poetic" | "free";
  quirks: string[];
}

// ─── Emotion Config ───────────────────────────────────────────────────
export interface EmotionConfig {
  sentenceRhythm: "steady" | "flowing" | "staccato" | "varied";
  paragraphSize: "short" | "medium" | "long" | "mixed";
  metaphorStyle: "nature" | "cosmic" | "artistic" | "intimate" | "philosophical";
  vocabularyHeat: number; // 0-1 warmth of language
  punctuationStyle: "traditional" | "dramatic" | "minimal";
  pauseFrequency: number; // 0-1
}

// ─── Relationship Stage Config ────────────────────────────────────────
export interface StageConfig {
  formality: number; // 0-1
  intimacy: number; // 0-1
  futureFocus: number; // 0-1
  memoryFocus: number; // 0-1
  promiseWeight: number; // 0-1
  vocabularyFilter: string[];
}

// ─── Humanization Config ──────────────────────────────────────────────
export interface HumanizationConfig {
  shortSentenceChance: number;
  questionChance: number;
  reflectionChance: number;
  pauseChance: number;
  imperfectionChance: number;
  repetitionChance: number;
}

// ─── Collection ───────────────────────────────────────────────────────
export interface LetterCollection {
  id: string;
  name: string;
  description: string;
  createdAt: number;
  updatedAt: number;
  letterIds: string[];
  coverEmoji: string;
}

// ─── Saved Letter (Extended) ──────────────────────────────────────────
export interface ExtendedSavedLetter {
  id: string;
  title: string;
  content: string;
  recipient: string;
  occasion: OccasionCategory;
  personality: WritingPersonality;
  intensity: EmotionIntensity;
  stage: RelationshipStage;
  mode: GenerationMode;
  scores: AIScores;
  createdAt: number;
  updatedAt: number;
  isFavorite: boolean;
  collections: string[];
  tags: string[];
}

// ─── Default Memories ─────────────────────────────────────────────────
export const DEFAULT_MEMORY: UserMemory = {
  partnerName: "",
  nickname: "",
  yourName: "",
  relationshipLength: "",
  anniversaryDate: "",
  favoritePlace: "",
  importantMemory: "",
  futureDream: "",
  writingStyle: "classic-romantic",
  preferredTone: "warm",
  favoriteThing: "",
  sharedHobby: "",
  firstMeeting: "",
};

// ─── Type mappings ────────────────────────────────────────────────────
export const PERSONALITY_LABELS: Record<WritingPersonality, string> = {
  "classic-romantic": "Classic Romantic",
  elegant: "Elegant",
  luxury: "Luxury",
  poetic: "Poetic",
  minimal: "Minimal",
  cute: "Cute",
  funny: "Funny",
  "deep-emotional": "Deep Emotional",
  "old-fashioned": "Old Fashioned",
  modern: "Modern",
  shakespeare: "Shakespeare Inspired",
  storytelling: "Storytelling",
  "hopeless-romantic": "Hopeless Romantic",
  gentle: "Gentle",
  passionate: "Passionate",
};

export const EMOTION_LABELS: Record<EmotionIntensity, string> = {
  "very-soft": "Very Soft",
  warm: "Warm",
  deep: "Deep",
  heartbreaking: "Heartbreaking",
  passionate: "Passionate",
  soulmate: "Soulmate",
  dreamy: "Dreamy",
  hopeful: "Hopeful",
  healing: "Healing",
};

export const STAGE_LABELS: Record<RelationshipStage, string> = {
  crush: "Crush",
  dating: "Dating",
  "new-relationship": "New Relationship",
  boyfriend: "Boyfriend",
  girlfriend: "Girlfriend",
  engaged: "Engaged",
  married: "Married",
  "long-distance": "Long Distance",
  "after-marriage": "After Marriage",
};