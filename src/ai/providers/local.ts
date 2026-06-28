// ─── LocalGenerationProvider ──────────────────────────────────────────
// Wraps the existing LoveVerse composition engine as a GenerationProvider.
// This is the default provider — works entirely client-side.

import type {
  GenerationProvider,
  LoveLetterRequest,
  LoveLetterResponse,
  RewriteRequest,
  QualityScore,
  ValidationResult,
} from "../types";
import { AI_ENGINE_VERSION, PROVIDER_NAMES } from "../types";
import { composeLetter, resetUsage } from "@/data/loveLetterEngine";
import { validateRequest, sanitizeRequest } from "../validators";
import { scoreQuality, autoFix } from "../quality";
import { personalize, buildContext } from "../personalization";
import { mapStyle } from "../styles";
import { mapToneToEmotion } from "../emotion";

export class LocalGenerationProvider implements GenerationProvider {
  readonly name = PROVIDER_NAMES.LOCAL;
  readonly version = AI_ENGINE_VERSION;
  readonly capabilities = ["generate", "rewrite", "score"] as const;

  async generate(request: LoveLetterRequest): Promise<LoveLetterResponse> {
    const validation = this.validate(request);
    if (!validation.valid) {
      throw new Error(
        `Validation failed: ${validation.errors.map((e) => e.message).join(", ")}`
      );
    }

    const safe = sanitizeRequest(request);
    const startTime = performance.now();

    // Map request fields to legacy composer format
    const result = composeLetter({
      recipient: safe.recipient as any,
      occasion: safe.occasion as any,
      tone: safe.tone as any,
      length: safe.length,
      writingStyle: safe.style as any,
      partnerName: safe.partnerName,
      yourName: safe.yourName,
      specialMemory: safe.memory,
      favoriteThing: safe.favoriteThing,
      futureDream: safe.futureDream,
      enableFuture: !!safe.futureDream,
    });

    let content = result.letter;

    // Apply personalization
    const personalizationCtx = buildContext(safe);
    content = personalize(content, personalizationCtx);

    // Quality check and auto-fix
    content = autoFix(content);

    // Score the result
    const qualityScore = scoreQuality(content, {
      hasPartnerName: !!safe.partnerName,
      hasMemory: !!safe.memory,
      hasFavoriteThing: !!safe.favoriteThing,
      hasFutureDream: !!safe.futureDream,
    });

    const generationTime = Math.round(performance.now() - startTime);
    const wordCount = content.split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    // Build title
    const title = `A Love Letter for ${safe.partnerName || safe.recipient || "You"}`;

    return {
      title,
      content,
      readingTime,
      wordCount,
      qualityScore: qualityScore.overall,
      emotionScore: qualityScore.emotion,
      personalizationScore: qualityScore.personalization,
      metadata: {
        generationTime,
        provider: this.name,
        version: this.version,
        writingStyle: safe.style,
        emotion: safe.tone,
        readingTime,
      },
    };
  }

  async rewrite(request: RewriteRequest): Promise<LoveLetterResponse> {
    let content = request.content;

    // Try to use the existing rewrite engine if available
    try {
      const { rewriteLetter } = await import("@/data/loveLetterEngine");
      if (request.tone || request.length || request.instructions) {
        const mode = (request.tone ? `more-${request.tone}` : "more-romantic") as any;
        content = rewriteLetter(content, mode, {
          recipient: "",
          occasion: "",
          partnerName: "",
          yourName: "",
          specialMemory: "",
          favoriteThing: "",
          futureDream: "",
          tone: request.tone || "romantic",
          writingStyle: request.style || "romantic",
        });
      }
    } catch {
      // Fallback: use content as-is
    }

    // Quality check
    content = autoFix(content);

    const wordCount = content.split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));
    const qualityScore = scoreQuality(content, {
      hasPartnerName: true,
      hasMemory: false,
      hasFavoriteThing: false,
      hasFutureDream: false,
    });

    return {
      title: "Rewritten Love Letter",
      content,
      readingTime,
      wordCount,
      qualityScore: qualityScore.overall,
      emotionScore: qualityScore.emotion,
      personalizationScore: qualityScore.personalization,
      metadata: {
        generationTime: 0,
        provider: this.name,
        version: this.version,
        writingStyle: request.style || "romantic",
        emotion: request.tone || "warm",
        readingTime,
      },
    };
  }

  async score(content: string): Promise<QualityScore> {
    return scoreQuality(content, {
      hasPartnerName: false,
      hasMemory: false,
      hasFavoriteThing: false,
      hasFutureDream: false,
    });
  }

  validate(request: LoveLetterRequest): ValidationResult {
    return validateRequest(request);
  }
}