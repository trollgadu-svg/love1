// ─── Template Provider ───────────────────────────────────────────────
// Local template-based generation provider (can be replaced with LLM)

import type {
  GenerationProvider,
  GenerationInput,
  GenerationOutput,
  RewriteInput,
  AIScores,
} from "../types";
import { composeLetter } from "@/data/loveLetterEngine";
import { mapOccasion } from "../context-engine";
import { mapWritingStyle } from "../style-engine";
import { mapToneToIntensity } from "../emotion-engine";
import { scoreLetter, improveLetter, humanizeLetter } from "../quality-engine";

export const templateProvider: GenerationProvider = {
  name: "LoveVerse Template Engine",
  supports: ["letter"],

  async generate(input: GenerationInput): Promise<GenerationOutput> {
    const { memory, context, memories } = input;

    // Use the existing love letter engine but enhanced with AI engine context
    const result = composeLetter({
      recipient: null,
      occasion: context.occasion as any,
      tone: "romantic",
      length: "medium",
      writingStyle: "classic-romance",
      partnerName: memory.partnerName,
      yourName: memory.yourName,
      specialMemory: memory.importantMemory || memories[0] || "",
      favoriteThing: memory.favoriteThing,
      futureDream: memory.futureDream,
      enableFuture: !!memory.futureDream,
    });

    // Improve quality
    let letter = result.letter;

    // Insert personalized memories naturally
    if (memory.importantMemory) {
      letter = letter.replace(
        /I'll never forget/i,
        `I'll never forget ${memory.importantMemory}`
      );
    }

    // Humanize
    letter = humanizeLetter(letter);
    letter = improveLetter(letter);

    // Score
    const scores: AIScores = scoreLetter(letter, {
      partnerName: !!memory.partnerName,
      specialMemory: !!memory.importantMemory,
      favoriteThing: !!memory.favoriteThing,
      futureDream: !!memory.futureDream,
    });

    return {
      letter,
      scores,
      improvements: [
        "Enhanced paragraph structure",
        "Added natural language rhythm",
        "Applied human-like imperfections",
        memory.partnerName ? "Personalized with partner details" : "",
        memory.importantMemory ? "Woven memories into narrative" : "",
      ].filter(Boolean),
      usedMemory: [memory.importantMemory, memory.favoritePlace, memory.firstMeeting].filter(Boolean),
    };
  },

  async rewrite(input: RewriteInput): Promise<string> {
    let letter = input.letter;

    if (input.personality) {
      // Adjust tone based on personality
      const personalityMap: Record<string, string> = {
        elegant: "elegant",
        luxury: "elegant",
        poetic: "poetic",
        "deep-emotional": "deep",
        passionate: "passionate",
        "hopeless-romantic": "romantic",
        gentle: "heartfelt",
      };
      const tone = personalityMap[input.personality] || "romantic";

      // Re-generate with new tone using the existing engine
      const { changeTone } = await import("@/data/loveLetterEngine");
      try {
        letter = changeTone(letter, tone as any, "medium" as any);
      } catch {
        // Fallback: keep original letter
      }
    }

    letter = humanizeLetter(letter);
    letter = improveLetter(letter);

    return letter;
  },
};

function parseBasicLetter(letter: string): { opening: string; body: string; closing: string } | null {
  const lines = letter.split("\n").filter(l => l.trim());
  if (lines.length < 3) return null;
  return {
    opening: lines[0],
    body: lines.slice(1, -2).join("\n"),
    closing: lines.slice(-2).join("\n"),
  };
}

// ─── Provider Registry ──────────────────────────────────────────────
const providers: Map<string, GenerationProvider> = new Map();
providers.set("template", templateProvider);

export function getProvider(name: string = "template"): GenerationProvider {
  return providers.get(name) || templateProvider;
}

export function registerProvider(name: string, provider: GenerationProvider): void {
  providers.set(name, provider);
}

export const availableProviders = {
  template: templateProvider,
};