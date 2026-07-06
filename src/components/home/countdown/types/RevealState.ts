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

export interface RevealState {
  phase: RevealPhase;
  progress: number; // 0-1 overall progress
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