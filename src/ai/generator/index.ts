// ─── LoveVerse Generator ─────────────────────────────────────────────
// Orchestrates the generation pipeline: validate → generate → post-process → return.
// Delegates to the selected provider.

import type {
  LoveLetterRequest,
  LoveLetterResponse,
  GenerationProvider,
} from "../types";
import { sanitizeRequest } from "../validators";
import { sessionCache } from "../cache";

export async function generate(
  provider: GenerationProvider,
  request: LoveLetterRequest
): Promise<LoveLetterResponse> {
  // Check cache first
  const cached = sessionCache.get(request);
  if (cached) {
    return {
      ...cached,
      metadata: {
        ...cached.metadata,
        provider: `${cached.metadata.provider} (cached)`,
      },
    };
  }

  // Sanitize request
  const safe = sanitizeRequest(request);

  // Generate via provider
  const response = await provider.generate(safe);

  // Cache the result
  sessionCache.set(request, response);

  return response;
}