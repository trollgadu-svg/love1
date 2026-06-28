// ─── Letter Structures ────────────────────────────────────────────────
// Multiple dynamic structures for varied letter composition

import type { StructureDefinition } from "./types";

export const letterStructures: StructureDefinition[] = [
  {
    id: "structure-a",
    name: "Classic Romantic",
    blocks: ["opening", "memory", "emotion", "future", "closing"],
  },
  {
    id: "structure-b",
    name: "Storytelling",
    blocks: ["opening", "story", "gratitude", "promise", "closing"],
  },
  {
    id: "structure-c",
    name: "Admiration Focus",
    blocks: ["opening", "compliment", "memory", "future", "closing"],
  },
  {
    id: "structure-d",
    name: "Deep Connection",
    blocks: ["opening", "short-story", "emotion", "promise", "closing"],
  },
  {
    id: "structure-e",
    name: "Direct & Passionate",
    blocks: ["direct-love", "future", "dream", "closing"],
  },
];

// These structures add extra blocks for longer letters
export const extendedBlocks: Record<string, { insertedAfter: string; blocks: string[] }[]> = {
  "structure-a": [
    { insertedAfter: "memory", blocks: ["emotion", "admiration"] },
    { insertedAfter: "emotion", blocks: ["gratitude"] },
  ],
  "structure-b": [
    { insertedAfter: "story", blocks: ["emotion"] },
    { insertedAfter: "gratitude", blocks: ["future", "admiration"] },
  ],
  "structure-c": [
    { insertedAfter: "compliment", blocks: ["emotion"] },
    { insertedAfter: "memory", blocks: ["gratitude"] },
  ],
  "structure-d": [
    { insertedAfter: "short-story", blocks: ["memory"] },
    { insertedAfter: "emotion", blocks: ["admiration"] },
  ],
  "structure-e": [
    { insertedAfter: "direct-love", blocks: ["emotion", "memory"] },
    { insertedAfter: "future", blocks: ["promise"] },
  ],
};

// Minimum paragraphs per length
export const lengthConfig: Record<string, { minParagraphs: number; maxParagraphs: number; sentencesPerBlock: [number, number] }> = {
  short: { minParagraphs: 3, maxParagraphs: 3, sentencesPerBlock: [1, 2] },
  medium: { minParagraphs: 4, maxParagraphs: 4, sentencesPerBlock: [2, 3] },
  long: { minParagraphs: 4, maxParagraphs: 5, sentencesPerBlock: [2, 4] },
  "very-long": { minParagraphs: 5, maxParagraphs: 6, sentencesPerBlock: [3, 5] },
};