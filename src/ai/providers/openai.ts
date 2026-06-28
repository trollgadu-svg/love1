// ─── OpenAI Provider (Stub) ───────────────────────────────────────────
// Architecture placeholder for OpenAI integration.
// Returns "Not Implemented" until API integration is added.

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

export class OpenAIProvider implements GenerationProvider {
  readonly name = PROVIDER_NAMES.OPENAI;
  readonly version = AI_ENGINE_VERSION;
  readonly capabilities = ["generate", "rewrite", "score", "stream"] as const;

  async generate(_request: LoveLetterRequest): Promise<LoveLetterResponse> {
    throw new Error(
      "OpenAI provider is not yet implemented. " +
      "To integrate: add your OpenAI API key and implement the generate() method " +
      "using the OpenAI SDK. See the GenerationProvider interface for details."
    );
  }

  async rewrite(_request: RewriteRequest): Promise<LoveLetterResponse> {
    throw new Error("OpenAI rewrite is not yet implemented.");
  }

  async score(_content: string): Promise<QualityScore> {
    throw new Error("OpenAI scoring is not yet implemented.");
  }

  validate(request: LoveLetterRequest): ValidationResult {
    return validateRequest(request);
  }
}