"use client";

/**
 * Explicit animation states for the gift opening cinematic.
 * Every state transitions only after the previous finishes.
 */
export enum GiftState {
  IDLE = "IDLE",
  COUNTDOWN = "COUNTDOWN",
  SHAKE = "SHAKE",
  RIBBON_RELEASE = "RIBBON_RELEASE",
  LID_OPEN = "LID_OPEN",
  LIGHT_BURST = "LIGHT_BURST",
  CAMERA_ENTER = "CAMERA_ENTER",
  PHOTO = "PHOTO",
  LETTER = "LETTER",
  VIDEO = "VIDEO",
  WISHES = "WISHES",
  TIMELINE = "TIMELINE",
  GALLERY = "GALLERY",
  FINISH = "FINISH",
}

/**
 * Legacy RevealPhase enum kept for backward compatibility
 * Maps to the new GiftState system
 */
export enum RevealPhase {
  COUNTDOWN_ACTIVE = "COUNTDOWN_ACTIVE",
  COUNTDOWN_COMPLETE = "COUNTDOWN_COMPLETE",
  PREPARE_REVEAL = "PREPARE_REVEAL",
  BOX_AWAKENING = "BOX_AWAKENING",
  RIBBON_RELEASE = "RIBBON_RELEASE",
  BOX_OPENING = "BOX_OPENING",
  LIGHT_BLOOM = "LIGHT_BLOOM",
  READY_FOR_PHASE_2B = "READY_FOR_PHASE_2B",
}

/** Map GiftState to legacy RevealPhase for compatibility */
export function giftStateToRevealPhase(state: GiftState): RevealPhase {
  switch (state) {
    case GiftState.IDLE:
    case GiftState.COUNTDOWN:
      return RevealPhase.COUNTDOWN_ACTIVE;
    case GiftState.SHAKE:
      return RevealPhase.COUNTDOWN_COMPLETE;
    case GiftState.RIBBON_RELEASE:
      return RevealPhase.RIBBON_RELEASE;
    case GiftState.LID_OPEN:
      return RevealPhase.BOX_OPENING;
    case GiftState.LIGHT_BURST:
      return RevealPhase.LIGHT_BLOOM;
    case GiftState.CAMERA_ENTER:
    case GiftState.PHOTO:
    case GiftState.LETTER:
    case GiftState.VIDEO:
    case GiftState.WISHES:
    case GiftState.TIMELINE:
    case GiftState.GALLERY:
    case GiftState.FINISH:
      return RevealPhase.READY_FOR_PHASE_2B;
    default:
      return RevealPhase.COUNTDOWN_ACTIVE;
  }
}

export interface RevealState {
  phase: RevealPhase;
  progress: number;
  isAnimating: boolean;
  isComplete: boolean;
}

export interface RevealSequenceCallbacks {
  onPhaseChange?: (phase: RevealPhase) => void;
  onComplete?: () => void;
}

export interface RevealSequenceController {
  state: RevealState;
  phase: RevealPhase;
  startReveal: () => void;
  advanceToNext: () => void;
  skipToEnd: () => void;
  reset: () => void;
}