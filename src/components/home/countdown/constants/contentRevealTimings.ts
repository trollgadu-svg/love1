export const CONTENT_REVEAL = {
  /** Delay after box fully opens before content starts */
  INITIAL_DELAY_MS: 600,

  /** Photo frame fade-in duration */
  PHOTO_FADE_MS: 1000,

  /** Photo blur-to-clear duration */
  PHOTO_UNBLUR_MS: 1200,

  /** Badge slide in */
  BADGE_MS: 600,

  /** Title fade up */
  TITLE_MS: 800,

  /** Couple names reveal */
  NAMES_MS: 700,

  /** Per-paragraph stagger delay */
  MESSAGE_PARAGRAPH_GAP_MS: 400,

  /** Signature reveal */
  SIGNATURE_MS: 600,

  /** Envelope appear delay after message */
  LETTER_DELAY_MS: 500,

  /** Envelope open animation */
  LETTER_OPEN_MS: 800,

  /** Memory cards stagger */
  MEMORY_CARD_GAP_MS: 150,

  /** Buttons stagger */
  BUTTON_GAP_MS: 200,

  /** Gap between major sections */
  SECTION_GAP_MS: 300,
} as const;