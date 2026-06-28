// ─── LoveVerse AI Engine ─────────────────────────────────────────────
// Enterprise-grade AI generation architecture.
// Single entry point for all AI operations.
//
// Usage:
//   import { aiEngine, generateLoveLetter } from "@/ai";
//
//   const response = await aiEngine.generate({
//     recipient: "girlfriend",
//     tone: "romantic",
//     occasion: "anniversary",
//     style: "classic-romance",
//     length: "medium",
//     partnerName: "Sarah",
//     ...
//   });

// ─── Core Engine ──────────────────────────────────────────────────────
export { aiEngine, generateLoveLetter, AIEngineError } from "./engine";
export type { AIEngineConfig } from "./engine";

// ─── Types ────────────────────────────────────────────────────────────
export type {
  LoveLetterRequest,
  LoveLetterResponse,
  GenerationMetadata,
  GenerationProvider,
  ProviderCapability,
  RewriteRequest,
  QualityScore,
  ValidationResult,
  ValidationError,
  ValidationWarning,
  WritingStyle,
  EmotionTone,
  Occasion,
} from "./types";

export {
  WRITING_STYLES,
  STYLE_LABELS,
  EMOTION_TONES,
  VALID_OCCASIONS,
  VALID_TONES,
  PROVIDER_NAMES,
  AI_ENGINE_VERSION,
} from "./types";

// ─── Providers ────────────────────────────────────────────────────────
export {
  LocalGenerationProvider,
  OpenAIProvider,
  GeminiProvider,
  ClaudeProvider,
  GroqProvider,
  providerRegistry,
} from "./providers";
export type { ProviderName } from "./providers";

// ─── Validators ───────────────────────────────────────────────────────
export { validateRequest, sanitizeRequest, isValidRequest } from "./validators";

// ─── Quality Engine ───────────────────────────────────────────────────
export { analyzeQuality, autoFix, scoreQuality, getScoreLabel } from "./quality";
export type { QualityIssue, QualityIssueType } from "./quality";

// ─── Emotion Engine ───────────────────────────────────────────────────
export {
  getEmotionConfig,
  getVocabularyHeat,
  getMetaphorStyle,
  mapToneToEmotion,
  getMetaphor,
  getEmotionalWord,
  emotionalVocabulary,
} from "./emotion";
export type { EmotionConfig } from "./emotion";

// ─── Style Engine ─────────────────────────────────────────────────────
export { getStyleConfig, getMetaphorDensity, getVocabularyLevel, getStructureType, getStyleQuirks, mapStyle } from "./styles";
export type { StyleConfig } from "./styles";

// ─── Personalization Engine ───────────────────────────────────────────
export {
  personalize,
  buildContext,
  injectPartnerName,
  injectNickname,
  weaveMemory,
  weaveFutureDream,
  injectFavoriteThing,
} from "./personalization";
export type { PersonalizationContext } from "./personalization";

// ─── Generator ────────────────────────────────────────────────────────
export { generate } from "./generator";

// ─── Rewriter ─────────────────────────────────────────────────────────
export { rewrite, TONE_PRESETS, LENGTH_PRESETS } from "./rewriter";

// ─── Cache ────────────────────────────────────────────────────────────
export { sessionCache } from "./cache";