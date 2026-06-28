// ─── AI Style Engine ─────────────────────────────────────────────────
// Writing personality engine that completely changes writing style

import type { WritingPersonality, PersonalityConfig } from "../types";

// ─── Personality Configurations ──────────────────────────────────────
export const personalityConfigs: Record<WritingPersonality, PersonalityConfig> = {
  "classic-romantic": {
    sentenceLength: "medium",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.4,
    emotionExpression: "moderate",
    structure: "traditional",
    quirks: ["uses endearments like 'my love' and 'my darling'", "balanced paragraphs", "timeless romantic phrases"],
  },
  elegant: {
    sentenceLength: "long",
    vocabularyLevel: "rich",
    metaphorDensity: 0.5,
    emotionExpression: "subtle",
    structure: "traditional",
    quirks: ["refined vocabulary", "graceful transitions", "sophisticated imagery", "poised expressions"],
  },
  luxury: {
    sentenceLength: "long",
    vocabularyLevel: "luxury",
    metaphorDensity: 0.6,
    emotionExpression: "moderate",
    structure: "traditional",
    quirks: ["opulent vocabulary", "exquisite metaphors", "precious imagery", "grand declarations"],
  },
  poetic: {
    sentenceLength: "mixed",
    vocabularyLevel: "rich",
    metaphorDensity: 0.8,
    emotionExpression: "intense",
    structure: "poetic",
    quirks: ["nature metaphors", "cosmic imagery", "rhythmic prose", "lyrical descriptions"],
  },
  minimal: {
    sentenceLength: "short",
    vocabularyLevel: "simple",
    metaphorDensity: 0.1,
    emotionExpression: "subtle",
    structure: "free",
    quirks: ["short sentences", "simple words", "direct expression", "no fluff"],
  },
  cute: {
    sentenceLength: "short",
    vocabularyLevel: "simple",
    metaphorDensity: 0.2,
    emotionExpression: "moderate",
    structure: "free",
    quirks: ["playful endearments", "sweet expressions", "lighthearted tone", "adorable metaphors"],
  },
  funny: {
    sentenceLength: "short",
    vocabularyLevel: "simple",
    metaphorDensity: 0.2,
    emotionExpression: "moderate",
    structure: "free",
    quirks: ["humorous observations", "playful teasing", "witty remarks", "lighthearted confessions"],
  },
  "deep-emotional": {
    sentenceLength: "long",
    vocabularyLevel: "rich",
    metaphorDensity: 0.7,
    emotionExpression: "intense",
    structure: "narrative",
    quirks: ["profound reflections", "emotional depth", "philosophical insights", "raw vulnerability"],
  },
  "old-fashioned": {
    sentenceLength: "long",
    vocabularyLevel: "rich",
    metaphorDensity: 0.5,
    emotionExpression: "moderate",
    structure: "traditional",
    quirks: ["formal salutations", "old-world charm", "courteous expressions", "timeless romance"],
  },
  modern: {
    sentenceLength: "short",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.2,
    emotionExpression: "moderate",
    structure: "free",
    quirks: ["contemporary language", "casual tone", "direct expressions", "relatable references"],
  },
  shakespeare: {
    sentenceLength: "long",
    vocabularyLevel: "luxury",
    metaphorDensity: 0.9,
    emotionExpression: "intense",
    structure: "poetic",
    quirks: ["thee/thou language", "dramatic metaphors", "sonnet-like rhythm", "grand declarations"],
  },
  storytelling: {
    sentenceLength: "mixed",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.4,
    emotionExpression: "moderate",
    structure: "narrative",
    quirks: ["narrative flow", "scene setting", "character moments", "story arc structure"],
  },
  "hopeless-romantic": {
    sentenceLength: "medium",
    vocabularyLevel: "rich",
    metaphorDensity: 0.6,
    emotionExpression: "intense",
    structure: "traditional",
    quirks: ["grand romantic gestures", "idealized love", "passionate declarations", "fairy tale references"],
  },
  gentle: {
    sentenceLength: "medium",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.3,
    emotionExpression: "subtle",
    structure: "traditional",
    quirks: ["soft tone", "tender expressions", "caring language", "warmth and comfort"],
  },
  passionate: {
    sentenceLength: "mixed",
    vocabularyLevel: "rich",
    metaphorDensity: 0.6,
    emotionExpression: "intense",
    structure: "free",
    quirks: ["fiery language", "intense declarations", "sensual imagery", "unrestrained emotion"],
  },
};

// ─── Get Personality Config ──────────────────────────────────────────
export function getPersonalityConfig(personality: WritingPersonality): PersonalityConfig {
  return personalityConfigs[personality] || personalityConfigs["classic-romantic"];
}

// ─── Get Sentence Length Modifier ────────────────────────────────────
export function getSentenceLengthModifier(personality: WritingPersonality): number {
  const config = getPersonalityConfig(personality);
  const map = { short: 0.6, medium: 1.0, long: 1.5, mixed: 1.0 };
  return map[config.sentenceLength] || 1.0;
}

// ─── Get Vocabulary Level ────────────────────────────────────────────
export function getVocabularyLevel(personality: WritingPersonality): string {
  return getPersonalityConfig(personality).vocabularyLevel;
}

// ─── Get Metaphor Density ────────────────────────────────────────────
export function getMetaphorDensity(personality: WritingPersonality): number {
  return getPersonalityConfig(personality).metaphorDensity;
}

// ─── Get Emotion Expression ──────────────────────────────────────────
export function getEmotionExpression(personality: WritingPersonality): string {
  return getPersonalityConfig(personality).emotionExpression;
}

// ─── Get Structure Type ──────────────────────────────────────────────
export function getStructureType(personality: WritingPersonality): string {
  return getPersonalityConfig(personality).structure;
}

// ─── Get Personality Quirks ──────────────────────────────────────────
export function getPersonalityQuirks(personality: WritingPersonality): string[] {
  return getPersonalityConfig(personality).quirks;
}

// ─── Map old writing style to new personality ────────────────────────
export function mapWritingStyle(style: string): WritingPersonality {
  const mapping: Record<string, WritingPersonality> = {
    "classic-romance": "classic-romantic",
    "royal-romance": "elegant",
    poetic: "poetic",
    vintage: "old-fashioned",
    luxury: "luxury",
    modern: "modern",
    soulmate: "hopeless-romantic",
  };
  return mapping[style] || "classic-romantic";
}