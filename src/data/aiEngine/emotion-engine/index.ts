// ─── AI Emotion Engine ───────────────────────────────────────────────
// Emotional intensity engine that changes sentence rhythm, paragraph size, metaphors, vocabulary

import type { EmotionIntensity, EmotionConfig } from "../types";

// ─── Emotion Intensity Configurations ────────────────────────────────
export const emotionConfigs: Record<EmotionIntensity, EmotionConfig> = {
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

// ─── Get Emotion Config ──────────────────────────────────────────────
export function getEmotionConfig(intensity: EmotionIntensity): EmotionConfig {
  return emotionConfigs[intensity] || emotionConfigs.warm;
}

// ─── Get Sentence Rhythm ─────────────────────────────────────────────
export function getSentenceRhythm(intensity: EmotionIntensity): string {
  return getEmotionConfig(intensity).sentenceRhythm;
}

// ─── Get Paragraph Size ──────────────────────────────────────────────
export function getParagraphSize(intensity: EmotionIntensity): string {
  return getEmotionConfig(intensity).paragraphSize;
}

// ─── Get Metaphor Style ──────────────────────────────────────────────
export function getMetaphorStyle(intensity: EmotionIntensity): string {
  return getEmotionConfig(intensity).metaphorStyle;
}

// ─── Get Vocabulary Heat ─────────────────────────────────────────────
export function getVocabularyHeat(intensity: EmotionIntensity): number {
  return getEmotionConfig(intensity).vocabularyHeat;
}

// ─── Get Punctuation Style ───────────────────────────────────────────
export function getPunctuationStyle(intensity: EmotionIntensity): string {
  return getEmotionConfig(intensity).punctuationStyle;
}

// ─── Get Pause Frequency ─────────────────────────────────────────────
export function getPauseFrequency(intensity: EmotionIntensity): number {
  return getEmotionConfig(intensity).pauseFrequency;
}

// ─── Map old tone to emotion intensity ───────────────────────────────
export function mapToneToIntensity(tone: string): EmotionIntensity {
  const mapping: Record<string, EmotionIntensity> = {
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

// ─── Metaphor templates by style ─────────────────────────────────────
export const metaphorTemplates: Record<string, string[]> = {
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

// ─── Get Metaphor by Style ───────────────────────────────────────────
export function getMetaphor(style: string): string {
  const templates = metaphorTemplates[style] || metaphorTemplates.nature;
  return templates[Math.floor(Math.random() * templates.length)];
}