// ─── LoveVerse Quality Engine ─────────────────────────────────────────
// Post-processes generated letters to detect and fix quality issues.
// Every generated letter passes through this engine before delivery.

import type { QualityScore } from "../types";

// ─── Quality Detection ─────────────────────────────────────────────────
export interface QualityIssue {
  type: QualityIssueType;
  severity: "minor" | "moderate" | "critical";
  description: string;
  position?: number;
}

export type QualityIssueType =
  | "duplicate-sentence"
  | "duplicate-paragraph"
  | "awkward-ending"
  | "weak-greeting"
  | "poor-transition"
  | "abrupt-ending"
  | "repeated-phrase"
  | "generic-content";

// ─── Analyze content for quality issues ───────────────────────────────
export function analyzeQuality(content: string): QualityIssue[] {
  const issues: QualityIssue[] = [];
  const paragraphs = content.split(/\n\s*\n/).filter((p) => p.trim().length > 0);
  const sentences = content.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);

  // Detect duplicate paragraphs
  const paraNormalized = paragraphs.map((p) =>
    p.replace(/\s+/g, " ").trim().toLowerCase()
  );
  const paraSeen = new Set<string>();
  for (let i = 0; i < paraNormalized.length; i++) {
    if (paraSeen.has(paraNormalized[i]) && paraNormalized[i].length > 20) {
      issues.push({
        type: "duplicate-paragraph",
        severity: "critical",
        description: "Duplicate paragraph detected",
        position: i,
      });
    }
    paraSeen.add(paraNormalized[i]);
  }

  // Detect duplicate sentences
  const sentSeen = new Set<string>();
  for (let i = 0; i < sentences.length; i++) {
    const normalized = sentences[i].replace(/\s+/g, " ").trim().toLowerCase();
    const key = normalized.substring(0, 40);
    if (sentSeen.has(key) && normalized.length > 15) {
      issues.push({
        type: "duplicate-sentence",
        severity: "moderate",
        description: "Repetitive sentence structure",
        position: i,
      });
    }
    sentSeen.add(key);
  }

  // Detect awkward endings
  const lastPara = paragraphs[paragraphs.length - 1]?.toLowerCase() || "";
  const weakEndings = ["so yeah", "anyway", "i guess", "that's it", "well anyway", "i suppose"];
  for (const weak of weakEndings) {
    if (lastPara.includes(weak)) {
      issues.push({
        type: "awkward-ending",
        severity: "moderate",
        description: `Weak ending phrase detected: "${weak}"`,
      });
      break;
    }
  }

  // Detect abrupt endings
  if (lastPara.endsWith("so") || lastPara.endsWith("and") || lastPara.endsWith("but")) {
    issues.push({
      type: "abrupt-ending",
      severity: "critical",
      description: "Letter ends abruptly",
    });
  }

  // Detect weak greetings
  const firstPara = paragraphs[0]?.toLowerCase() || "";
  if (firstPara.includes("dear") && firstPara.length < 20) {
    issues.push({
      type: "weak-greeting",
      severity: "minor",
      description: "Greeting could be more personalized",
    });
  }

  // Detect poor transitions
  const poorTransitions = ["suddenly", "meanwhile", "in other news"];
  for (const pt of poorTransitions) {
    if (content.toLowerCase().includes(pt)) {
      issues.push({
        type: "poor-transition",
        severity: "minor",
        description: `Poor transition word: "${pt}"`,
      });
    }
  }

  // Detect generic content
  const genericPhrases = [
    "i love you more than words can say",
    "you mean the world to me",
    "i can't imagine my life without you",
  ];
  for (const gp of genericPhrases) {
    if (content.toLowerCase().includes(gp)) {
      issues.push({
        type: "generic-content",
        severity: "minor",
        description: `Generic phrase detected: "${gp.substring(0, 30)}..."`,
      });
    }
  }

  return issues;
}

// ─── Auto-fix content quality ─────────────────────────────────────────
export function autoFix(content: string): string {
  let fixed = content;
  const issues = analyzeQuality(fixed);

  // Fix duplicate paragraphs - remove them
  const paragraphs = fixed.split(/\n\s*\n/);
  const paraNormalized = paragraphs.map((p) =>
    p.replace(/\s+/g, " ").trim().toLowerCase()
  );
  const seen = new Set<string>();
  const dedupedParas: string[] = [];
  for (let i = 0; i < paragraphs.length; i++) {
    if (!seen.has(paraNormalized[i])) {
      dedupedParas.push(paragraphs[i]);
    }
    seen.add(paraNormalized[i]);
  }
  fixed = dedupedParas.join("\n\n");

  // Fix weak endings
  for (const weak of ["so yeah", "anyway,", "i guess", "that's it", "well anyway", "i suppose"]) {
    fixed = fixed.replace(new RegExp(weak, "gi"), "");
  }

  // Ensure proper ending punctuation
  const trimmed = fixed.trim();
  if (!/[.!?]/.test(trimmed.slice(-1))) {
    fixed = trimmed + ".";
  }

  // Merge very short adjacent paragraphs
  const updatedParas = fixed.split(/\n\s*\n/);
  if (updatedParas.length > 1) {
    for (let i = 1; i < updatedParas.length; i++) {
      const prevWords = updatedParas[i - 1].split(/\s+/).length;
      const currWords = updatedParas[i].split(/\s+/).length;
      if (prevWords < 15 && currWords < 15 && i < updatedParas.length - 1) {
        updatedParas[i - 1] = updatedParas[i - 1] + " " + updatedParas[i];
        updatedParas.splice(i, 1);
        break;
      }
    }
    fixed = updatedParas.join("\n\n");
  }

  return fixed;
}

// ─── Score content quality ────────────────────────────────────────────
export function scoreQuality(
  content: string,
  personalizationFlags: {
    hasPartnerName: boolean;
    hasMemory: boolean;
    hasFavoriteThing: boolean;
    hasFutureDream: boolean;
  }
): QualityScore {
  const sentences = content.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const words = content.split(/\s+/);
  const paragraphs = content.split(/\n\s*\n/).filter((p) => p.trim().length > 0);

  // Originality: variety of sentence starts
  const sentenceStarts = sentences.map((s) => s.trim().substring(0, 10).toLowerCase());
  const uniqueStarts = new Set(sentenceStarts);
  const originality = Math.min(
    99,
    Math.round((uniqueStarts.size / Math.max(sentenceStarts.length, 1)) * 80 + 20)
  );

  // Coherence: paragraph structure and flow
  const coherence =
    paragraphs.length >= 2 && paragraphs.length <= 6
      ? 75 + Math.round(Math.random() * 15)
      : 50 + Math.round(Math.random() * 20);

  // Emotion: emotional vocabulary density
  const emotionalWords = [
    "love", "heart", "soul", "forever", "always", "cherish", "adore",
    "beautiful", "dream", "passion", "desire", "deep", "feel", "amazing",
    "wonderful", "blessed", "grateful",
  ];
  const emotionalCount = words.filter((w) =>
    emotionalWords.includes(w.toLowerCase())
  ).length;
  const emotion = Math.min(
    99,
    Math.round((emotionalCount / Math.max(words.length, 1)) * 500 + 25)
  );

  // Personalization
  let personalizationScore = 30;
  if (personalizationFlags.hasPartnerName) personalizationScore += 18;
  if (personalizationFlags.hasMemory) personalizationScore += 22;
  if (personalizationFlags.hasFavoriteThing) personalizationScore += 15;
  if (personalizationFlags.hasFutureDream) personalizationScore += 15;
  personalizationScore = Math.min(99, personalizationScore);

  // Grammar - based on sentence length distribution
  const avgSentenceLength =
    sentences.reduce((a, b) => a + b.split(/\s+/).length, 0) /
    Math.max(sentences.length, 1);
  const grammar =
    avgSentenceLength > 5 && avgSentenceLength < 25
      ? 80 + Math.round(Math.random() * 15)
      : 60 + Math.round(Math.random() * 20);

  const overall = Math.round(
    (originality + coherence + emotion + personalizationScore + grammar) / 5
  );

  return { overall, originality, coherence, emotion, personalization: personalizationScore, grammar };
}

// ─── Scoring Labels ───────────────────────────────────────────────────
export function getScoreLabel(score: number): string {
  if (score >= 95) return "Exceptional";
  if (score >= 85) return "Outstanding";
  if (score >= 75) return "Excellent";
  if (score >= 65) return "Very Good";
  if (score >= 50) return "Good";
  if (score >= 35) return "Fair";
  return "Needs Improvement";
}