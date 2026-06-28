// ─── LoveVerse Rewriter ──────────────────────────────────────────────
// Content rewriting engine. Can adjust tone, style, and length.
// Works with any provider that supports rewrite.

import type { LoveLetterResponse, RewriteRequest, GenerationProvider } from "../types";
import { autoFix } from "../quality";

export async function rewrite(
  provider: GenerationProvider,
  request: RewriteRequest
): Promise<LoveLetterResponse> {
  // Delegate to provider
  const response = await provider.rewrite(request);

  // Post-process: quality check
  const fixedContent = autoFix(response.content);

  return {
    ...response,
    content: fixedContent,
  };
}

// ─── Tone presets for quick rewrites ──────────────────────────────────
export const TONE_PRESETS = [
  { id: "romantic", label: "More Romantic" },
  { id: "sweet", label: "Sweeter" },
  { id: "deep", label: "Deeper & More Emotional" },
  { id: "playful", label: "More Playful" },
  { id: "poetic", label: "More Poetic" },
  { id: "elegant", label: "More Elegant" },
] as const;

// ─── Length presets ───────────────────────────────────────────────────
export const LENGTH_PRESETS = [
  { id: "short", label: "Make Shorter" },
  { id: "medium", label: "Medium Length" },
  { id: "long", label: "Make Longer" },
  { id: "very-long", label: "Make Very Long" },
] as const;