// ─── LoveVerse AI Engine - Core Types ─────────────────────────────────
// Enterprise-grade type system for the AI generation pipeline.
// All providers, validators, and engines share these types.

// ─── Request Model ────────────────────────────────────────────────────
export interface LoveLetterRequest {
  recipient: string;
  tone: string;
  occasion: string;
  style: string;
  length: "short" | "medium" | "long" | "very-long";
  partnerName: string;
  nickname: string;
  memory: string;
  futureDream: string;
  relationshipLength: string;
  language: string;
  yourName: string;
  favoriteThing: string;
}

// ─── Response Model ───────────────────────────────────────────────────
export interface LoveLetterResponse {
  title: string;
  content: string;
  readingTime: number;
  wordCount: number;
  qualityScore: number;
  emotionScore: number;
  personalizationScore: number;
  metadata: GenerationMetadata;
}

// ─── Generation Metadata ──────────────────────────────────────────────
export interface GenerationMetadata {
  generationTime: number;
  provider: string;
  version: string;
  writingStyle: string;
  emotion: string;
  readingTime: number;
  model?: string;
}

// ─── Provider Interface ───────────────────────────────────────────────
// Every AI provider implements this interface.
// The UI never knows which provider is behind the scenes.
export interface GenerationProvider {
  readonly name: string;
  readonly version: string;
  readonly capabilities: readonly ProviderCapability[];

  generate(request: LoveLetterRequest): Promise<LoveLetterResponse>;
  rewrite(request: RewriteRequest): Promise<LoveLetterResponse>;
  score(content: string): Promise<QualityScore>;
  validate(request: LoveLetterRequest): ValidationResult;
}

export type ProviderCapability =
  | "generate"
  | "rewrite"
  | "score"
  | "stream"
  | "batch"
  | "custom-model";

// ─── Rewrite Request ──────────────────────────────────────────────────
export interface RewriteRequest {
  content: string;
  tone?: string;
  style?: string;
  length?: "short" | "medium" | "long" | "very-long";
  instructions?: string;
}

// ─── Quality Score ────────────────────────────────────────────────────
export interface QualityScore {
  overall: number;
  originality: number;
  coherence: number;
  emotion: number;
  personalization: number;
  grammar: number;
}

// ─── Validation ───────────────────────────────────────────────────────
export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  field: string;
  code: string;
  message: string;
}

export interface ValidationWarning {
  field: string;
  code: string;
  message: string;
}

// ─── Writing Styles ───────────────────────────────────────────────────
export type WritingStyle =
  | "romantic"
  | "poetic"
  | "luxury"
  | "elegant"
  | "playful"
  | "deep"
  | "classic"
  | "modern";

export const WRITING_STYLES: WritingStyle[] = [
  "romantic",
  "poetic",
  "luxury",
  "elegant",
  "playful",
  "deep",
  "classic",
  "modern",
];

export const STYLE_LABELS: Record<WritingStyle, string> = {
  romantic: "Classic Romantic",
  poetic: "Poetic",
  luxury: "Luxury",
  elegant: "Elegant",
  playful: "Playful",
  deep: "Deep Emotional",
  classic: "Classic",
  modern: "Modern",
};

// ─── Emotion Types ────────────────────────────────────────────────────
export type EmotionTone =
  | "very-soft"
  | "warm"
  | "deep"
  | "heartbreaking"
  | "passionate"
  | "soulmate"
  | "dreamy"
  | "hopeful"
  | "healing";

export const EMOTION_TONES: EmotionTone[] = [
  "very-soft",
  "warm",
  "deep",
  "heartbreaking",
  "passionate",
  "soulmate",
  "dreamy",
  "hopeful",
  "healing",
];

// ─── Occasion Types ───────────────────────────────────────────────────
export type Occasion =
  | "just-because"
  | "birthday"
  | "anniversary"
  | "valentines-day"
  | "apology"
  | "missing-you"
  | "good-morning"
  | "good-night"
  | "engagement"
  | "first-date"
  | "long-distance"
  | "wedding"
  | "promise"
  | "thank-you"
  | "get-well-soon"
  | "christmas"
  | "new-year"
  | "graduation";

export const VALID_OCCASIONS: Occasion[] = [
  "just-because",
  "birthday",
  "anniversary",
  "valentines-day",
  "apology",
  "missing-you",
  "good-morning",
  "good-night",
  "engagement",
  "first-date",
  "long-distance",
  "wedding",
  "promise",
  "thank-you",
  "get-well-soon",
  "christmas",
  "new-year",
  "graduation",
];

// ─── Valid Tones ──────────────────────────────────────────────────────
export const VALID_TONES = [
  "romantic",
  "sweet",
  "deep",
  "playful",
  "heartfelt",
  "elegant",
  "poetic",
  "passionate",
  "supportive",
  "comforting",
  "nostalgic",
  "grateful",
  "hopeful",
] as const;

// ─── Provider Names ───────────────────────────────────────────────────
export const PROVIDER_NAMES = {
  LOCAL: "LoveVerse Local Engine",
  OPENAI: "OpenAI",
  GEMINI: "Gemini",
  CLAUDE: "Claude",
  GROQ: "Groq",
} as const;

// ─── AI Engine Version ────────────────────────────────────────────────
export const AI_ENGINE_VERSION = "2.0.0";