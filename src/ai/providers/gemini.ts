// ─── Gemini Provider (Stub) ──────────────────────────────────────────
// Architecture placeholder for Google Gemini integration.

import type {
  GenerationProvider,
  LoveLetterRequest,
  LoveLetterResponse,
  RewriteRequest,
  QualityScore,
  ValidationResult,
} from "../types";
import { AI_ENGINE_VERSION, PROVIDER_NAMES } from "../types";
import { validateRequest } from "../validators";

export class GeminiProvider implements GenerationProvider {
  readonly name = PROVIDER_NAMES.GEMINI;
  readonly version = AI_ENGINE_VERSION;
  readonly capabilities = ["generate", "rewrite", "score", "stream"] as const;

  async generate(_request: LoveLetterRequest): Promise<LoveLetterResponse> {
    throw new Error("Gemini provider is not yet implemented.");
  }

  async rewrite(_request: RewriteRequest): Promise<LoveLetterResponse> {
    throw new Error("Gemini rewrite is not yet implemented.");
  }

  async score(_content: string): Promise<QualityScore> {
    throw new Error("Gemini scoring is not yet implemented.");
  }

  validate(request: LoveLetterRequest): ValidationResult {
    return validateRequest(request);
  }
}