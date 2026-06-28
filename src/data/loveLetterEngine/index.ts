// ─── Love Letter Engine ──────────────────────────────────────────────
// Modular composition engine for dynamic love letter generation

export { composeLetter, resetUsage } from "./composer";
export type {
  GeneratorInput,
  GenerationResult,
  Tone,
  Recipient,
  Occasion,
  Length,
  WritingStyle,
  BlockType,
  StructureId,
} from "./types";

// ─── AI Rewrite Engine ───────────────────────────────────────────────
export {
  rewriteLetter,
  changeTone,
  changeLength,
  rewriteParagraph,
  rewriteSentence,
  parseLetter,
  rebuildLetter,
} from "./rewriteEngine";
export type {
  RewriteMode,
  ToneMode,
  LengthMode,
  ParagraphAction,
  SentenceAction,
} from "./rewriteEngine";

// ─── AI Analysis Engine ──────────────────────────────────────────────
export {
  analyzeLetter,
  generateInsights,
  generateSmartSuggestions,
  qualityCheck,
  generateBadges,
  generateWarnings,
} from "./analysisEngine";
export type {
  QualityScores,
  WritingInsight,
  SmartSuggestion,
  QualityCheckResult,
  AIBadge,
  SmartWarning,
} from "./analysisEngine";

// ─── Version History & Favorites ─────────────────────────────────────
export {
  saveVersion,
  getVersions,
  restoreVersion,
  deleteVersion,
  clearVersions,
  saveLetter as saveToCollection,
  getSavedLetters,
  toggleFavorite,
  deleteSavedLetter,
  renameSavedLetter,
  getFavorites,
  getRecentlyGenerated,
  addToHistory,
  getHistory,
  clearHistory,
} from "./versionHistory";
export type {
  LetterVersion,
  SavedLetter,
} from "./versionHistory";

// ─── Copy & Export ───────────────────────────────────────────────────
export {
  copyLetter,
  downloadAsTxt,
  downloadAsPdf,
  printLetter,
  shareLetter,
  generateShareLink,
} from "./exportUtils";
export type {
  CopyMode,
  ExportFormat,
} from "./exportUtils";
