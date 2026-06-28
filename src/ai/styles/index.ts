// ─── LoveVerse Style Engine ──────────────────────────────────────────
// Separated writing styles module. Each style has unique characteristics.
// The UI selects a style by name only — the engine handles implementation.

import type { WritingStyle } from "../types";

// ─── Style Configuration ──────────────────────────────────────────────
export interface StyleConfig {
  sentenceLength: "short" | "medium" | "long" | "mixed";
  vocabularyLevel: "simple" | "moderate" | "rich" | "luxury";
  metaphorDensity: number;
  emotionExpression: "subtle" | "moderate" | "intense";
  structure: "traditional" | "narrative" | "poetic" | "free";
  quirks: string[];
}

const styleConfigs: Record<WritingStyle, StyleConfig> = {
  romantic: {
    sentenceLength: "medium",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.4,
    emotionExpression: "moderate",
    structure: "traditional",
    quirks: [
      "uses endearments like 'my love' and 'my darling'",
      "balanced paragraphs",
      "timeless romantic phrases",
    ],
  },
  poetic: {
    sentenceLength: "mixed",
    vocabularyLevel: "rich",
    metaphorDensity: 0.8,
    emotionExpression: "intense",
    structure: "poetic",
    quirks: [
      "nature metaphors",
      "cosmic imagery",
      "rhythmic prose",
      "lyrical descriptions",
    ],
  },
  luxury: {
    sentenceLength: "long",
    vocabularyLevel: "luxury",
    metaphorDensity: 0.6,
    emotionExpression: "moderate",
    structure: "traditional",
    quirks: [
      "opulent vocabulary",
      "exquisite metaphors",
      "precious imagery",
      "grand declarations",
    ],
  },
  elegant: {
    sentenceLength: "long",
    vocabularyLevel: "rich",
    metaphorDensity: 0.5,
    emotionExpression: "subtle",
    structure: "traditional",
    quirks: [
      "refined vocabulary",
      "graceful transitions",
      "sophisticated imagery",
      "poised expressions",
    ],
  },
  playful: {
    sentenceLength: "short",
    vocabularyLevel: "simple",
    metaphorDensity: 0.2,
    emotionExpression: "moderate",
    structure: "free",
    quirks: [
      "playful endearments",
      "sweet expressions",
      "lighthearted tone",
      "adorable metaphors",
    ],
  },
  deep: {
    sentenceLength: "long",
    vocabularyLevel: "rich",
    metaphorDensity: 0.7,
    emotionExpression: "intense",
    structure: "narrative",
    quirks: [
      "profound reflections",
      "emotional depth",
      "philosophical insights",
      "raw vulnerability",
    ],
  },
  classic: {
    sentenceLength: "medium",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.3,
    emotionExpression: "moderate",
    structure: "traditional",
    quirks: [
      "timeless expressions",
      "formal yet warm",
      "balanced composition",
    ],
  },
  modern: {
    sentenceLength: "short",
    vocabularyLevel: "moderate",
    metaphorDensity: 0.2,
    emotionExpression: "moderate",
    structure: "free",
    quirks: [
      "contemporary language",
      "casual tone",
      "direct expressions",
      "relatable references",
    ],
  },
};

// ─── Public API ───────────────────────────────────────────────────────
export function getStyleConfig(style: WritingStyle): StyleConfig {
  return styleConfigs[style] || styleConfigs.romantic;
}

export function getMetaphorDensity(style: WritingStyle): number {
  return getStyleConfig(style).metaphorDensity;
}

export function getVocabularyLevel(style: WritingStyle): string {
  return getStyleConfig(style).vocabularyLevel;
}

export function getStructureType(style: WritingStyle): string {
  return getStyleConfig(style).structure;
}

export function getStyleQuirks(style: WritingStyle): string[] {
  return getStyleConfig(style).quirks;
}

// ─── Map UI writing style to new style system ─────────────────────────
export function mapStyle(oldStyle: string): WritingStyle {
  const mapping: Record<string, WritingStyle> = {
    "classic-romance": "romantic",
    "royal-romance": "elegant",
    poetic: "poetic",
    vintage: "classic",
    luxury: "luxury",
    modern: "modern",
    soulmate: "deep",
  };
  return mapping[oldStyle] || "romantic";
}