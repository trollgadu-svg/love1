export const REVEAL_TIMINGS = {
  /** Countdown reaches zero → freeze pause */
  COUNTDOWN_FREEZE_MS: 500,

  /** Pause after freeze before awakening begins */
  PREPARE_REVEAL_MS: 800,

  /** Box awakening scale/breathing duration */
  BOX_AWAKENING_MS: 2000,

  /** Ribbon untie + unwrap duration */
  RIBBON_RELEASE_MS: 2200,

  /** Box doors opening duration */
  BOX_OPENING_MS: 1800,

  /** Light bloom fade-in duration */
  LIGHT_BLOOM_MS: 1500,

  /** Final hold before READY state */
  FINAL_HOLD_MS: 1000,

  /** Overlap between consecutive phases */
  PHASE_OVERLAP_MS: 200,
} as const;

