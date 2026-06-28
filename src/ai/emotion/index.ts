// ─── LoveVerse Emotion Engine ─────────────────────────────────────────
// Dedicated module for emotional tone, intensity, and vocabulary.
// The UI never knows how emotion is computed.

import type { EmotionTone } from "../types";

// ─── Emotion Configurations ───────────────────────────────────────────
export interface EmotionConfig {
  sentenceRhythm: "steady" | "flowing" | "staccato" | "varied";
  paragraphSize: "short" | "medium" | "long" | "mixed";
  metaphorStyle: "nature" | "cosmic" | "artistic" | "intimate" | "philosophical";
  vocabularyHeat: number;
  punctuationStyle: "traditional" | "dramatic" | "minimal";
  pauseFrequency: number;
}

const emotionConfigs: Record<EmotionTone, EmotionConfig> = {
  "very-soft": {
    sentenceRhythm: "steady",
    paragraphSize: "short",
    metaphorStyle: "nature",
    vocabularyHeat: 0.2,
    punctuationStyle: "minimal",
    pauseFrequency: 0.3,
  },
  warm: {
    sentenceRhythm: "flowing",
    paragraphSize: "medium",
    metaphorStyle: "intimate",
    vocabularyHeat: 0.5,
    punctuationStyle: "traditional",
    pauseFrequency: 0.4,
  },
  deep: {
    sentenceRhythm: "varied",
    paragraphSize: "long",
    metaphorStyle: "philosophical",
    vocabularyHeat: 0.6,
    punctuationStyle: "traditional",
    pauseFrequency: 0.5,
  },
  heartbreaking: {
    sentenceRhythm: "staccato",
    paragraphSize: "short",
    metaphorStyle: "nature",
    vocabularyHeat: 0.7,
    punctuationStyle: "dramatic",
    pauseFrequency: 0.7,
  },
  passionate: {
    sentenceRhythm: "flowing",
    paragraphSize: "mixed",
    metaphorStyle: "intimate",
    vocabularyHeat: 0.9,
    punctuationStyle: "dramatic",
    pauseFrequency: 0.3,
  },
  soulmate: {
    sentenceRhythm: "varied",
    paragraphSize: "long",
    metaphorStyle: "cosmic",
    vocabularyHeat: 0.8,
    punctuationStyle: "traditional",
    pauseFrequency: 0.4,
  },
  dreamy: {
    sentenceRhythm: "flowing",
    paragraphSize: "medium",
    metaphorStyle: "artistic",
    vocabularyHeat: 0.5,
    punctuationStyle: "minimal",
    pauseFrequency: 0.5,
  },
  hopeful: {
    sentenceRhythm: "steady",
    paragraphSize: "medium",
    metaphorStyle: "nature",
    vocabularyHeat: 0.6,
    punctuationStyle: "traditional",
    pauseFrequency: 0.3,
  },
  healing: {
    sentenceRhythm: "steady",
    paragraphSize: "medium",
    metaphorStyle: "nature",
    vocabularyHeat: 0.4,
    punctuationStyle: "minimal",
    pauseFrequency: 0.5,
  },
};

// ─── Public API ───────────────────────────────────────────────────────
export function getEmotionConfig(tone: EmotionTone): EmotionConfig {
  return emotionConfigs[tone] || emotionConfigs.warm;
}

export function getVocabularyHeat(tone: EmotionTone): number {
  return getEmotionConfig(tone).vocabularyHeat;
}

export function getMetaphorStyle(tone: EmotionTone): string {
  return getEmotionConfig(tone).metaphorStyle;
}

export function getPunctuationStyle(tone: EmotionTone): string {
  return getEmotionConfig(tone).punctuationStyle;
}

// ─── Map UI tone to emotion tone ──────────────────────────────────────
export function mapToneToEmotion(tone: string): EmotionTone {
  const mapping: Record<string, EmotionTone> = {
    romantic: "warm",
    sweet: "very-soft",
    deep: "deep",
    playful: "warm",
    heartfelt: "deep",
    elegant: "warm",
    poetic: "dreamy",
    passionate: "passionate",
    supportive: "hopeful",
    comforting: "healing",
    nostalgic: "deep",
    grateful: "warm",
    hopeful: "hopeful",
  };
  return mapping[tone] || "warm";
}

// ─── Metaphor Templates ───────────────────────────────────────────────
const metaphorTemplates: Record<string, string[]> = {
  nature: [
    "like a flower blooming in the first light of spring",
    "like the gentle rain that nourishes the earth",
    "like the ocean tide, always returning to shore",
    "like leaves dancing in the autumn wind",
    "like the first snowflake of winter — pure and unique",
  ],
  cosmic: [
    "like stars that have waited millennia to align",
    "like the moon pulling the tides of my soul",
    "like galaxies colliding in a beautiful explosion of light",
    "like constellations written in the sky of our destiny",
    "like the universe expanding with every heartbeat",
  ],
  artistic: [
    "like a masterpiece painted with the colors of dawn",
    "like a symphony that only our hearts can hear",
    "like poetry written in the language of touch",
    "like a dance where every step is perfectly choreographed",
    "like a sculpture carved from the marble of dreams",
  ],
  intimate: [
    "like the warmth of skin against skin in the quiet morning",
    "like a whispered secret that only we share",
    "like the space between breaths when you're near",
    "like the comfort of a familiar embrace",
    "like the softness of a kiss that says everything",
  ],
  philosophical: [
    "like the answer to a question I've been asking my whole life",
    "like the meaning hidden between the lines of existence",
    "like a truth that transcends the boundaries of time",
    "like the reason behind every beautiful coincidence",
    "like the wisdom that only love can teach",
  ],
};

export function getMetaphor(style: string): string {
  const templates = metaphorTemplates[style] || metaphorTemplates.nature;
  return templates[Math.floor(Math.random() * templates.length)];
}

// ─── Emotional Vocabulary ─────────────────────────────────────────────
export const emotionalVocabulary: Record<string, string[]> = {
  love: ["adore", "cherish", "treasure", "worship", "idolize"],
  beautiful: ["radiant", "stunning", "breathtaking", "exquisite", "magnificent"],
  forever: ["eternally", "endlessly", "always", "perpetually", "unceasingly"],
  heart: ["soul", "spirit", "core", "essence", "being"],
  miss: ["long for", "yearn for", "ache for", "pine for", "crave"],
};

export function getEmotionalWord(category: string): string {
  const words = emotionalVocabulary[category];
  if (!words) return category;
  return words[Math.floor(Math.random() * words.length)];
}