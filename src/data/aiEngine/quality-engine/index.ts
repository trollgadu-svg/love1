// ─── AI Quality Engine ───────────────────────────────────────────────
// Quality scoring, humanization, and letter improvement engine

import type { AIScores, HumanizationConfig } from "../types";

// ─── Humanization Config ─────────────────────────────────────────────
export const humanizationConfig: HumanizationConfig = {
  shortSentenceChance: 0.15,
  questionChance: 0.1,
  reflectionChance: 0.12,
  pauseChance: 0.08,
  imperfectionChance: 0.05,
  repetitionChance: 0.03,
};

// ─── Score a generated letter ────────────────────────────────────────
export function scoreLetter(
  letter: string,
  params: {
    partnerName: boolean;
    specialMemory: boolean;
    favoriteThing: boolean;
    futureDream: boolean;
  }
): AIScores {
  const sentences = letter.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = letter.split(/\s+/);
  const paragraphs = letter.split(/\n\s*\n/).filter(p => p.trim().length > 0);
  
  // Originality: variety of sentence starts, unique phrases
  const sentenceStarts = sentences.map(s => s.trim().substring(0, 10).toLowerCase());
  const uniqueStarts = new Set(sentenceStarts);
  const originality = Math.min(99, Math.round((uniqueStarts.size / Math.max(sentenceStarts.length, 1)) * 80 + 20));

  // Emotion: emotional vocabulary density, exclamation usage, rhetorical questions
  const emotionalWords = ["love", "heart", "soul", "forever", "always", "cherish", "adore", "beautiful", "dream", "passion", "desire", "deep", "feel", "amazing", "wonderful", "blessed", "grateful"];
  const emotionalCount = words.filter(w => emotionalWords.includes(w.toLowerCase())).length;
  const emotion = Math.min(99, Math.round((emotionalCount / Math.max(words.length, 1)) * 500 + 25));

  // Personalization: name usage, memory references
  let personalization = 30;
  if (params.partnerName) personalization += 15;
  if (params.specialMemory) personalization += 20;
  if (params.favoriteThing) personalization += 15;
  if (params.futureDream) personalization += 15;
  personalization = Math.min(99, personalization);

  // Readability: sentence length distribution
  const sentenceLengths = sentences.map(s => s.split(/\s+/).length);
  const avgLength = sentenceLengths.reduce((a, b) => a + b, 0) / Math.max(sentenceLengths.length, 1);
  const readabilityScore = avgLength > 5 && avgLength < 25 ? 85 : avgLength <= 5 ? 95 : 60;
  const readability = Math.min(99, Math.round(readabilityScore + Math.random() * 10));

  // Luxury: vocabulary richness, metaphor usage, sophisticated transitions
  const luxuryWords = ["grace", "elegance", "exquisite", "precious", "treasure", "splendid", "magnificent", "radiant", "resplendent", "divine"];
  const luxuryCount = words.filter(w => luxuryWords.includes(w.toLowerCase())).length;
  const luxury = Math.min(99, Math.round((luxuryCount / Math.max(words.length, 1)) * 1000 + 20));

  // Natural Language: varied sentence patterns, pacing, imperfections
  const hasVariedLength = sentenceLengths.some(l => l <= 3) && sentenceLengths.some(l => l >= 15);
  const naturalLanguage = Math.min(99, Math.round(50 + (hasVariedLength ? 20 : 0) + Math.random() * 15 + (paragraphs.length >= 3 ? 10 : 0)));

  const overall = Math.round((originality + emotion + personalization + readability + luxury + naturalLanguage) / 6);

  return { originality, emotion, personalization, readability, luxury, naturalLanguage, overall };
}

// ─── Improve letter quality ──────────────────────────────────────────
export function improveLetter(letter: string): string {
  let improved = letter;
  
  // Check for weak endings
  const lastParagraph = improved.split(/\n\s*\n/).pop() || "";
  const weakEndings = ["so yeah", "anyway", "i guess", "that's it"];
  for (const weak of weakEndings) {
    if (lastParagraph.toLowerCase().includes(weak)) {
      improved = improved.replace(new RegExp(weak, "gi"), "");
    }
  }

  // Ensure proper ending
  if (!/[.!?]/.test(improved.trim().slice(-1))) {
    improved = improved.trim() + ".";
  }

  // Check paragraph balance - ensure not too many short paragraphs together
  const paragraphs = improved.split(/\n\s*\n/);
  if (paragraphs.length > 1) {
    for (let i = 1; i < paragraphs.length; i++) {
      const prevWords = paragraphs[i - 1].split(/\s+/).length;
      const currWords = paragraphs[i].split(/\s+/).length;
      // If both are very short, merge them
      if (prevWords < 15 && currWords < 15 && i < paragraphs.length - 1) {
        paragraphs[i - 1] = paragraphs[i - 1] + " " + paragraphs[i];
        paragraphs.splice(i, 1);
        break;
      }
    }
    improved = paragraphs.join("\n\n");
  }

  // Check for duplicate phrases (simple dedup)
  const sentences = improved.split(/(?<=[.!?])\s+/);
  const seen = new Set<string>();
  const deduped: string[] = [];
  for (const s of sentences) {
    const normalized = s.replace(/\s+/g, " ").trim().toLowerCase().substring(0, 30);
    if (!seen.has(normalized)) {
      seen.add(normalized);
      deduped.push(s);
    }
  }
  improved = deduped.join(" ");

  return improved;
}

// ─── Add human-like imperfections ───────────────────────────────────
export function humanizeLetter(letter: string): string {
  const config = humanizationConfig;
  let text = letter;
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [];

  if (sentences.length < 3) return text;

  const modifiedSentences = [...sentences];

  // Add a very short sentence (2-4 words)
  if (Math.random() < config.shortSentenceChance) {
    const shortOptions = [
      "I mean it.",
      "Truly.",
      "Every word.",
      "I do.",
      "That's you.",
      "Simply you.",
      "Always.",
      "Forever.",
      "You know?",
      "Really.",
    ];
    const insertAt = Math.floor(Math.random() * (modifiedSentences.length - 1)) + 1;
    modifiedSentences.splice(insertAt, 0, " " + shortOptions[Math.floor(Math.random() * shortOptions.length)] + " ");
  }

  // Add a rhetorical question
  if (Math.random() < config.questionChance) {
    const questionOptions = [
      "Do you know what I mean?",
      "Can you feel it too?",
      "Do you understand?",
      "You feel that way too, don't you?",
      "Is it the same for you?",
      "Do you see what I see?",
    ];
    const insertAt = Math.floor(Math.random() * modifiedSentences.length);
    const q = questionOptions[Math.floor(Math.random() * questionOptions.length)];
    modifiedSentences[insertAt] = modifiedSentences[insertAt].trimEnd() + ` ${q} `;
  }

  // Add a reflection/pause
  if (Math.random() < config.reflectionChance) {
    const reflectionOptions = [
      "I pause, just thinking about it.",
      "I sit here, reflecting on us.",
      "I close my eyes and let it sink in.",
      "I stop and let myself feel this.",
      "A moment of silence, just for us.",
    ];
    const insertAt = Math.floor(modifiedSentences.length / 2);
    modifiedSentences.splice(insertAt, 0, " " + reflectionOptions[Math.floor(Math.random() * reflectionOptions.length)] + " ");
  }

  // Add a pause with ellipsis
  if (Math.random() < config.pauseChance) {
    const pauseOptions = [
      "...",
      "— just think about it.",
      "... you know?",
      "— if that makes sense.",
    ];
    const idx = Math.floor(Math.random() * modifiedSentences.length);
    const pause = pauseOptions[Math.floor(Math.random() * pauseOptions.length)];
    modifiedSentences[idx] = modifiedSentences[idx].trimEnd() + pause;
  }

  // Add a small imperfection - a repeated word or stutter
  if (Math.random() < config.imperfectionChance) {
    const idx = Math.floor(Math.random() * modifiedSentences.length);
    const words = modifiedSentences[idx].split(/\s+/);
    if (words.length > 3) {
      const wordIdx = Math.floor(Math.random() * (words.length - 2)) + 1;
      words.splice(wordIdx, 0, words[wordIdx]);
      modifiedSentences[idx] = words.join(" ");
    }
  }

  return modifiedSentences.join("");
}

// ─── Get Score Label ─────────────────────────────────────────────────
export function getScoreLabel(score: number): string {
  if (score >= 95) return "Exceptional";
  if (score >= 85) return "Outstanding";
  if (score >= 75) return "Excellent";
  if (score >= 65) return "Very Good";
  if (score >= 50) return "Good";
  if (score >= 35) return "Fair";
  return "Needs Improvement";
}

// ─── Get Score Color ─────────────────────────────────────────────────
export function getScoreColor(score: number): string {
  if (score >= 85) return "text-emerald-600";
  if (score >= 70) return "text-green-600";
  if (score >= 55) return "text-amber-600";
  return "text-gray-500";
}