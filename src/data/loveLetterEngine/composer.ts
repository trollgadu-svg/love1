// ─── Love Letter Composition Engine ─────────────────────────────────
// Dynamic letter composer that assembles letters from modular content blocks

import type {
  GeneratorInput,
  Tone,
  Length,
  BlockType,
  StructureDefinition,
  TrackedUsage,
  GenerationResult,
} from "./types";
import { openings } from "./openings";
import { closings, signaturePrefixes } from "./closings";
import {
  memoryBlocks,
  emotionBlocks,
  admirationBlocks,
  futureBlocks,
  promiseBlocks,
  gratitudeBlocks,
  storyBlocks,
  directLoveBlocks,
  complimentBlocks,
  shortStoryBlocks,
  occasionHooks,
  loveVocabulary,
  rhetoricalQuestions,
  transitions,
  shortSentences,
  mediumSentences,
  longSentences,
} from "./contentBlocks";
import { letterStructures, extendedBlocks, lengthConfig } from "./structures";

// ─── Tone mapping for fallback ────────────────────────────────────────
const toneFallback: Tone[] = [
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
];

// ─── Tracked usage (shared across generations) ────────────────────────
let globalUsage: TrackedUsage = {
  openings: [],
  closings: [],
  structures: [],
  memories: [],
  emotions: [],
  vocab: [],
};

const MAX_TRACKED = 15;

export function resetUsage(): void {
  globalUsage = {
    openings: [],
    closings: [],
    structures: [],
    memories: [],
    emotions: [],
    vocab: [],
  };
}

function getUsage(): TrackedUsage {
  return globalUsage;
}

function trackItem(category: keyof TrackedUsage, item: string): void {
  const list = globalUsage[category] as string[];
  list.push(item);
  if (list.length > MAX_TRACKED) {
    list.shift();
  }
}

// ─── Random helpers ───────────────────────────────────────────────────
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickRandomExclude<T>(arr: T[], exclude: T[]): T {
  const filtered = arr.filter((item) => !exclude.includes(item));
  if (filtered.length === 0) return pickRandom(arr);
  return pickRandom(filtered);
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ─── Block content getters ───────────────────────────────────────────
function getBlockContent(
  blockType: BlockType,
  tone: Tone,
  input: GeneratorInput,
  usedBlocks: string[]
): string[] {
  const toneKey = toneFallback.includes(tone) ? tone : "romantic";
  const sentences: string[] = [];

  switch (blockType) {
    case "opening":
      // Opening is handled separately, returns empty
      return [];
    case "memory":
      return pickRandomParagraphs(memoryBlocks[toneKey] || memoryBlocks.romantic, usedBlocks);
    case "emotion":
      return pickRandomParagraphs(emotionBlocks[toneKey] || emotionBlocks.romantic, usedBlocks);
    case "admiration":
      return pickRandomParagraphs(admirationBlocks[toneKey] || admirationBlocks.romantic, usedBlocks);
    case "future":
      if (input.futureDream || input.enableFuture) {
        const base = pickRandomParagraphs(futureBlocks[toneKey] || futureBlocks.romantic, usedBlocks);
        if (input.futureDream && base.length > 0) {
          base[0] = weaveFutureDream(base[0], input.futureDream);
        }
        return base;
      }
      return pickRandomParagraphs(emotionBlocks[toneKey] || emotionBlocks.romantic, usedBlocks);
    case "promise":
      return pickRandomParagraphs(promiseBlocks[toneKey] || promiseBlocks.romantic, usedBlocks);
    case "gratitude":
      return pickRandomParagraphs(gratitudeBlocks[toneKey] || gratitudeBlocks.romantic, usedBlocks);
    case "story":
      return pickRandomParagraphs(storyBlocks[toneKey] || storyBlocks.romantic, usedBlocks);
    case "compliment":
      return pickRandomParagraphs(complimentBlocks[toneKey] || complimentBlocks.romantic, usedBlocks);
    case "short-story":
      return pickRandomParagraphs(shortStoryBlocks[toneKey] || shortStoryBlocks.romantic, usedBlocks);
    case "direct-love":
      return pickRandomParagraphs(directLoveBlocks[toneKey] || directLoveBlocks.romantic, usedBlocks);
    case "dream":
      return pickRandomParagraphs(futureBlocks[toneKey] || futureBlocks.romantic, usedBlocks);
    case "closing":
      return [];
    case "signature":
      return [];
    default:
      return pickRandomParagraphs(emotionBlocks.romantic, usedBlocks);
  }
}

function pickRandomParagraphs(
  blocks: string[],
  usedBlocks: string[]
): string[] {
  const available = blocks.filter((b) => !usedBlocks.includes(b));
  const source = available.length > 0 ? available : blocks;
  const paragraph = pickRandom(source);
  return [paragraph];
}

// ─── Personalization helpers ─────────────────────────────────────────
function weaveMemory(text: string, memory: string): string {
  if (!memory) return text;
  const templates = [
    `I'll never forget ${memory}. ${text.charAt(0).toLowerCase() + text.slice(1)}`,
    `${memory} — it's a moment I carry with me always. ${text}`,
    `When I think back to ${memory}, ${text.charAt(0).toLowerCase() + text.slice(1)}`,
    `${memory}. That memory, like so many others, reminds me that ${text.charAt(0).toLowerCase() + text.slice(1)}`,
    `I close my eyes and remember ${memory}. And in that memory, ${text.charAt(0).toLowerCase() + text.slice(1)}`,
  ];
  return pickRandom(templates);
}

function weaveFutureDream(text: string, dream: string): string {
  if (!dream) return text;
  const templates = [
    `I dream of ${dream} with you. ${text}`,
    `${text} And when I imagine ${dream}, my heart fills with so much hope.`,
    `I see us ${dream} — it's one of the futures I want most. ${text}`,
    `${text} The thought of ${dream} with you makes everything feel possible.`,
  ];
  return pickRandom(templates);
}

function weaveFavoriteThing(text: string, thing: string): string {
  if (!thing) return text;
  const templates = [
    `One of my favorite things about you is ${thing}. ${text}`,
    `${text} And I absolutely love ${thing} about you — it's just one of the countless reasons I adore you.`,
    `${thing} — it's just one of the things that makes you so incredibly special to me. ${text}`,
  ];
  return pickRandom(templates);
}

function addNamePersonalization(
  text: string,
  name: string,
  position: "start" | "middle" | "end"
): string {
  if (!name) return text;
  const nameLower = name.toLowerCase();
  if (text.toLowerCase().includes(nameLower)) return text;
  if (Math.random() > 0.4) return text;

  if (position === "start") {
    return `${name}, ${text.charAt(0).toLowerCase() + text.slice(1)}`;
  } else if (position === "end") {
    return `${text} You mean everything to me, ${name}.`;
  } else {
    const insertPoints = [
      `my love`,
      `my darling`,
      `sweetheart`,
      `beautiful`,
    ];
    const target = pickRandom(insertPoints);
    if (text.toLowerCase().includes(target)) {
      return text.replace(new RegExp(target, "i"), `${name}`);
    }
    return text;
  }
}

function addRhetoricalQuestion(text: string): string {
  if (Math.random() > 0.35) return text;
  const question = pickRandom(rhetoricalQuestions);
  return `${question} ${text}`;
}

function addShortSentence(text: string): string {
  if (Math.random() > 0.4) return text;
  const sentence = pickRandom(shortSentences);
  return `${text} ${sentence}`;
}

function addTransition(text: string): string {
  if (Math.random() > 0.25) return text;
  const transition = pickRandom(transitions);
  return `${transition} ${text.charAt(0).toLowerCase() + text.slice(1)}`;
}

function rotateVocabulary(text: string): string {
  const patterns = [
    /I love you/gi,
    /I adore you/gi,
    /you mean everything/gi,
    /you are my everything/gi,
  ];

  // Try to replace one instance of "I love you" with a rotated phrase
  for (const pattern of patterns) {
    if (pattern.test(text)) {
      if (Math.random() > 0.5) {
        const replacement = pickRandomExclude(loveVocabulary, globalUsage.vocab);
        trackItem("vocab", replacement);
        return text.replace(pattern, replacement.toLowerCase());
      }
    }
  }
  return text;
}

function varySentenceLength(text: string): string {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const varied: string[] = [];

  for (let i = 0; i < sentences.length; i++) {
    const sentence = sentences[i].trim();
    if (!sentence) continue;

    const words = sentence.split(/\s+/);

    // Short sentences stay short
    if (words.length <= 5) {
      varied.push(sentence);
      continue;
    }

    // 20% chance to add a long sentence after medium ones
    if (words.length >= 8 && words.length <= 15 && Math.random() < 0.15) {
      varied.push(sentence);
      varied.push(pickRandom(longSentences));
      continue;
    }

    varied.push(sentence);
  }

  return varied.join(" ");
}

function ensureNaturalEnding(text: string): string {
  const lastChar = text.trim().slice(-1);
  if (![".", "!", "?"].includes(lastChar)) {
    return text.trim() + ".";
  }
  return text;
}

// ─── Quality validation ──────────────────────────────────────────────
function validateLetter(
  paragraphs: string[],
  opening: string,
  closing: string
): boolean {
  if (paragraphs.length < 2) return false;

  // Check for duplicate paragraphs
  const seen = new Set<string>();
  for (const p of paragraphs) {
    const normalized = p.replace(/\s+/g, " ").trim().toLowerCase();
    if (seen.has(normalized)) return false;
    seen.add(normalized);
  }

  // Check for duplicate sentences
  const allSentences = paragraphs.flatMap((p) =>
    p.split(/(?<=[.!?])\s+/).map((s) => s.replace(/\s+/g, " ").trim().toLowerCase())
  );
  const sentenceSet = new Set<string>();
  for (const s of allSentences) {
    if (sentenceSet.has(s) && s.length > 10) return false;
    sentenceSet.add(s);
  }

  // Check no repeated greetings
  if (opening.toLowerCase().includes("dear") && paragraphs[0]?.toLowerCase().includes("dear")) {
    return false;
  }

  // Check no awkward transitions
  const awkwardEndings = ["so yeah", "anyway", "well anyway", "i guess"];
  for (const p of paragraphs) {
    const lower = p.toLowerCase();
    for (const awk of awkwardEndings) {
      if (lower.includes(awk)) return false;
    }
  }

  // Check no abrupt ending
  const lastPara = paragraphs[paragraphs.length - 1]?.toLowerCase() || "";
  if (lastPara.endsWith("so") || lastPara.endsWith("and") || lastPara.endsWith("but")) {
    return false;
  }

  return true;
}

// ─── Main generation function ─────────────────────────────────────────
export function composeLetter(input: GeneratorInput): GenerationResult {
  const tone: Tone = input.tone && toneFallback.includes(input.tone)
    ? input.tone
    : "romantic";
  const length: Length = input.length || "medium";
  const name = input.partnerName || "";
  const memory = input.specialMemory || "";
  const favThing = input.favoriteThing || "";

  // 1. Pick structure (avoiding recently used)
  const usedStructs = getUsage().structures;
  const availableStructs = letterStructures.filter(
    (s) => !usedStructs.includes(s.id)
  );
  const chosenStructure =
    availableStructs.length > 0
      ? pickRandom(availableStructs)
      : pickRandom(letterStructures);
  trackItem("structures", chosenStructure.id);

  // 2. Pick opening (avoiding recently used)
  const usedOpenings = getUsage().openings;
  const toneOpenings = openings[tone] || openings.romantic;
  const opening = pickRandomExclude(toneOpenings, usedOpenings as string[]);
  trackItem("openings", opening);

  // Personalize opening with name
  let personalizedOpening = opening;
  if (name && Math.random() > 0.3) {
    // Replace "My Love" or "My Darling" etc. with the name directly
    const patterns = [
      /My Dearest Love/i,
      /My Dearest Heart/i,
      /My Dearest/i,
      /My Darling/i,
      /My Beloved/i,
      /My Everything/i,
      /My Muse/i,
      /My Starlight/i,
      /My Sweetest Love/i,
      /Sweetheart/i,
    ];
    let replaced = false;
    for (const pattern of patterns) {
      if (pattern.test(personalizedOpening)) {
        if (Math.random() > 0.5) {
          personalizedOpening = personalizedOpening.replace(pattern, name);
          replaced = true;
          break;
        }
      }
    }
    // If we didn't replace a pattern, try to add name at the end of opening
    if (!replaced && Math.random() > 0.5) {
      personalizedOpening = personalizedOpening.replace(/,$/, ` ${name},`);
    }
  }

  // 3. Get occasion hook
  const hook = occasionHooks[input.occasion || "just-because"];
  const occasionText = hook ? pickRandom(hook) : "";
  const occasionPara = memory
    ? weaveMemory(occasionText, memory)
    : occasionText;

  // 4. Build block paragraphs
  const config = lengthConfig[length] || lengthConfig.medium;
  const targetParagraphs = randomInt(config.minParagraphs, config.maxParagraphs);

  const usedBlocks: string[] = [];
  const paragraphs: string[] = [];
  const addedBlockTypes = new Set<string>();

  // Add occasion paragraph first (always)
  if (occasionPara) {
    paragraphs.push(ensureNaturalEnding(occasionPara));
  }

  // Determine which blocks from the structure to use
  const baseBlocks = [...chosenStructure.blocks];

  // For longer letters, extend the structure
  let expandedBlocks: string[] = [];
  if (length === "long" || length === "very-long") {
    const extensions = extendedBlocks[chosenStructure.id] || [];
    expandedBlocks = [...baseBlocks];
    for (const ext of extensions) {
      const idx = expandedBlocks.indexOf(ext.insertedAfter);
      if (idx !== -1) {
        expandedBlocks.splice(idx + 1, 0, ...ext.blocks);
      }
    }
  } else {
    expandedBlocks = baseBlocks;
  }

  // Filter out opening/closing/signature from blocks (they're handled separately)
  const contentBlocks = expandedBlocks.filter(
    (b) => b !== "opening" && b !== "closing" && b !== "signature"
  );

  // Shuffle but keep order within reason
  const orderedBlocks = contentBlocks;

  // Generate content for each block
  let nameCount = 0;
  for (const blockType of orderedBlocks) {
    if (paragraphs.length >= targetParagraphs + 2) break; // +2 for opening and closing
    
    const blockTexts = getBlockContent(
      blockType as BlockType,
      tone,
      input,
      usedBlocks
    );
    
    for (const rawText of blockTexts) {
      if (paragraphs.length >= targetParagraphs + 2) break;

      let text = rawText;

      // Weave memory into first block if user provided one (unless already used)
      if (memory && !addedBlockTypes.has("memory_used") && (blockType === "memory" || Math.random() > 0.5)) {
        text = weaveMemory(text, memory);
        addedBlockTypes.add("memory_used");
      }

      // Weave favorite thing
      if (favThing && Math.random() > 0.6) {
        text = weaveFavoriteThing(text, favThing);
      }

      // Name personalization
      if (name && (nameCount < 2 || Math.random() > 0.6)) {
        const positions: ("start" | "middle" | "end")[] =
          nameCount === 0
            ? ["start"]
            : nameCount === 1
            ? ["middle"]
            : ["end", "middle"];
        text = addNamePersonalization(text, name, pickRandom(positions));
        nameCount++;
      }

      // Writing enhancements
      text = addRhetoricalQuestion(text);
      text = addShortSentence(text);
      text = addTransition(text);
      text = rotateVocabulary(text);
      text = varySentenceLength(text);

      paragraphs.push(ensureNaturalEnding(text));
      usedBlocks.push(rawText);
    }
  }

  // If we don't have enough paragraphs, add more
  while (paragraphs.length < targetParagraphs) {
    const defaultBlock = pickRandom([
      emotionBlocks,
      admirationBlocks,
      gratitudeBlocks,
      promiseBlocks,
    ]);
    const toneKey = toneFallback.includes(tone) ? tone : "romantic";
    const block = pickRandom(defaultBlock[toneKey] || defaultBlock.romantic);
    
    let text = block;
    text = addRhetoricalQuestion(text);
    text = addShortSentence(text);
    text = addTransition(text);
    text = rotateVocabulary(text);
    
    paragraphs.push(ensureNaturalEnding(text));
  }

  // 5. Pick closing (avoiding recently used)
  const usedClosings = getUsage().closings;
  const toneClosings = closings[tone] || closings.romantic;
  const closing = pickRandomExclude(toneClosings, usedClosings as string[]);
  trackItem("closings", closing);

  // 6. Pick signature prefix
  const signatureLine = pickRandom(signaturePrefixes);

  // 7. Validate and rebuild if needed
  if (!validateLetter(paragraphs, personalizedOpening, closing)) {
    // Regenerate with fresh blocks
    return composeLetter(input);
  }

  // 8. Assemble final letter
  const yourName = input.yourName || (name ? `Your ${name}` : "Your Love");
  
  const letterParts: string[] = [];
  letterParts.push(personalizedOpening);
  letterParts.push("");
  letterParts.push(...paragraphs);
  letterParts.push("");
  letterParts.push(closing);
  if (signatureLine) {
    letterParts.push(signatureLine);
  }
  letterParts.push(yourName);

  const letter = letterParts.join("\n");

  return {
    letter,
    usedOpening: personalizedOpening,
    usedClosing: closing,
    usedStructure: chosenStructure.id,
    usedStyle: input.writingStyle || "classic-romance",
    paragraphCount: paragraphs.length,
    wordCount: letter.split(/\s+/).length,
  };
}