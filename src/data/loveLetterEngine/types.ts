// ─── LoveLetter Engine Types ───────────────────────────────────────────

export type Tone =
  | "romantic"
  | "sweet"
  | "deep"
  | "playful"
  | "heartfelt"
  | "elegant"
  | "poetic"
  | "passionate"
  | "supportive"
  | "comforting"
  | "nostalgic"
  | "grateful"
  | "hopeful";

export type Recipient =
  | "girlfriend"
  | "boyfriend"
  | "wife"
  | "husband"
  | "crush"
  | "soulmate"
  | "long-distance"
  | "fiance"
  | "ex-girlfriend"
  | "ex-boyfriend"
  | "future-wife"
  | "future-husband"
  | "best-friend"
  | "secret-crush";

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
  | "military"
  | "christmas"
  | "new-year"
  | "graduation";

export type Length = "short" | "medium" | "long" | "very-long";

export type WritingStyle =
  | "classic-romance"
  | "royal-romance"
  | "poetic"
  | "vintage"
  | "luxury"
  | "modern"
  | "soulmate";

export type BlockType =
  | "opening"
  | "memory"
  | "emotion"
  | "admiration"
  | "story"
  | "compliment"
  | "short-story"
  | "gratitude"
  | "promise"
  | "future"
  | "dream"
  | "closing"
  | "signature"
  | "direct-love";

export type StructureId =
  | "structure-a"
  | "structure-b"
  | "structure-c"
  | "structure-d"
  | "structure-e";

export interface StructureDefinition {
  id: StructureId;
  blocks: BlockType[];
  name: string;
}

export interface GeneratorInput {
  recipient: Recipient | null;
  occasion: Occasion | null;
  tone: Tone | null;
  length: Length;
  writingStyle: WritingStyle;
  partnerName: string;
  yourName: string;
  specialMemory: string;
  favoriteThing: string;
  futureDream: string;
  enableFuture: boolean;
}

export interface TrackedUsage {
  openings: string[];
  closings: string[];
  structures: string[];
  memories: string[];
  emotions: string[];
  vocab: string[];
}

export interface GenerationResult {
  letter: string;
  usedOpening: string;
  usedClosing: string;
  usedStructure: string;
  usedStyle: string;
  paragraphCount: number;
  wordCount: number;
}