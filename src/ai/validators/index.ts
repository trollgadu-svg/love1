// ─── LoveVerse Request Validator ──────────────────────────────────────
// Validates incoming generation requests before they reach any provider.
// Rejects invalid inputs early with clear error messages.

import type {
  LoveLetterRequest,
  ValidationResult,
  ValidationError,
  ValidationWarning,
} from "../types";
import { VALID_OCCASIONS } from "../types";

// ─── Valid Tones (local copy to avoid import issues) ──────────────────
const VALID_TONES_LIST = [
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

// ─── Main Validation ──────────────────────────────────────────────────
export function validateRequest(request: LoveLetterRequest): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];

  // Required: recipient
  if (!request.recipient || request.recipient.trim().length === 0) {
    errors.push({
      field: "recipient",
      code: "MISSING_RECIPIENT",
      message: "Recipient is required. Who is this letter for?",
    });
  }

  // Required: tone
  if (!request.tone || request.tone.trim().length === 0) {
    errors.push({
      field: "tone",
      code: "MISSING_TONE",
      message: "Tone is required. Select a tone for the letter.",
    });
  } else if (!VALID_TONES_LIST.includes(request.tone)) {
    warnings.push({
      field: "tone",
      code: "INVALID_TONE",
      message: `"${request.tone}" is not a recognized tone. Falling back to "romantic".`,
    });
  }

  // Required: occasion
  if (!request.occasion || request.occasion.trim().length === 0) {
    errors.push({
      field: "occasion",
      code: "MISSING_OCCASION",
      message: "Occasion is required. What is the occasion for this letter?",
    });
  } else if (!(VALID_OCCASIONS as readonly string[]).includes(request.occasion)) {
    warnings.push({
      field: "occasion",
      code: "UNSUPPORTED_OCCASION",
      message: `"${request.occasion}" is not a standard occasion. Using "just-because" as fallback.`,
    });
  }

  // Required: style
  if (!request.style || request.style.trim().length === 0) {
    warnings.push({
      field: "style",
      code: "MISSING_STYLE",
      message: "No writing style specified. Using default style.",
    });
  }

  // Validate length
  const validLengths = ["short", "medium", "long", "very-long"];
  if (request.length && !validLengths.includes(request.length)) {
    warnings.push({
      field: "length",
      code: "INVALID_LENGTH",
      message: `"${request.length}" is not valid. Using "medium".`,
    });
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

// ─── Sanitize Request ─────────────────────────────────────────────────
// Returns a safe version of the request with defaults for missing fields.
export function sanitizeRequest(request: Partial<LoveLetterRequest>): LoveLetterRequest {
  return {
    recipient: request.recipient || "",
    tone: request.tone || "romantic",
    occasion: request.occasion || "just-because",
    style: request.style || "classic-romance",
    length: request.length || "medium",
    partnerName: request.partnerName || "",
    nickname: request.nickname || "",
    memory: request.memory || "",
    futureDream: request.futureDream || "",
    relationshipLength: request.relationshipLength || "",
    language: request.language || "en",
    yourName: request.yourName || "",
    favoriteThing: request.favoriteThing || "",
  };
}

// ─── Quick Validation Check ───────────────────────────────────────────
export function isValidRequest(request: LoveLetterRequest): boolean {
  return validateRequest(request).valid;
}