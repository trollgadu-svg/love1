/**
 * GiftConstants.ts — Configuration constants for the ThreeGift gift reveal system.
 *
 * All magic numbers are centralized here. No hardcoded values in components.
 */

/** Maximum lid open angle in radians (95°) */
export const MAX_LID_ANGLE = (95 * Math.PI) / 180;

/** Camera framing constants */
export const CAMERA = {
  /** Safety margin for bounding sphere framing */
  SAFETY_MARGIN: 2.5,
  /** Desktop three-quarter horizontal angle (degrees) */
  DESKTOP_HORIZONTAL_ANGLE: 20,
  /** Desktop three-quarter vertical angle (degrees) */
  DESKTOP_VERTICAL_ANGLE: 10,
  /** Vertical offset to lower gift visually */
  VERTICAL_OFFSET_FACTOR: 0.08,
  /** Near clip plane */
  NEAR: 0.01,
  /** Far clip plane multiplier (cameraDistance * FAR_MULTIPLIER) */
  FAR_MULTIPLIER: 5,
  /** Lerp speed for camera interpolation */
  LERP_SPEED: 0.04,
} as const;

/** Viewport-specific FOV values */
export const VIEWPORT_FOV = {
  MOBILE: 24,
  TABLET: 22,
  SMALL_DESKTOP: 20,
  DESKTOP: 18,
} as const;

/** Viewport width breakpoints */
export const BREAKPOINTS = {
  MOBILE: 480,
  TABLET: 768,
  SMALL_DESKTOP: 1024,
} as const;

/** Viewport percent for bounding sphere calculation */
export function getViewportPercent(w: number): number {
  if (w < BREAKPOINTS.MOBILE) return 0.18;
  if (w < BREAKPOINTS.TABLET) return 0.24;
  if (w < BREAKPOINTS.SMALL_DESKTOP) return 0.20;
  return 0.18;
}

/** Timeline durations (seconds) */
export const DURATIONS = {
  /** Heartbeat/shake phase */
  HEARTBEAT: 2.0,
  /** Ribbon loosen phase */
  RIBBON_LOOSEN: 0.8,
  /** Ribbon unwrap phase */
  RIBBON_UNWRAP: 1.0,
  /** Ribbon slide/fall phase */
  RIBBON_SLIDE: 1.2,
  /** Compress phase */
  COMPRESS: 0.15,
  /** Rebound phase */
  REBOUND: 0.15,
  /** Shake before lid open */
  PRE_LID_SHAKE: 0.3,
  /** Light leak phase */
  LIGHT_LEAK: 0.3,
  /** Lid open animation */
  LID_OPEN: 3.5,
  /** Light burst phase */
  LIGHT_BURST: 2.0,
  /** Camera enter phase */
  CAMERA_ENTER: 3.0,
} as const;

/** Particle system limits */
export const PARTICLES = {
  MAX_TOTAL: 300,
  DUST_COUNT: 80,
  SPARKLE_COUNT: 60,
  BOKEH_COUNT: 25,
  EMBER_COUNT: 40,
  HEART_COUNT: 15,
} as const;

/** Lighting defaults */
export const LIGHTING = {
  AMBIENT_INTENSITY: 0.25,
  KEY_INTENSITY: 1.5,
  FILL_INTENSITY: 0.5,
  RIM_INTENSITY: 0.6,
  TOP_ACCENT_INTENSITY: 0.5,
  BACK_ACCENT_INTENSITY: 0.3,
  UNDER_GLOW_INTENSITY: 0.2,
  CONTACT_SHADOW_OPACITY: 0.35,
  CONTACT_SHADOW_SCALE: 3.5,
  CONTACT_SHADOW_BLUR: 3.5,
} as const;

/** Easing functions — no spring implementations, no overshoot */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export function easeOutQuint(t: number): number {
  return 1 - Math.pow(1 - t, 5);
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/** Smooth interpolation factor for frame-rate-independent lerp */
export function lerpFactor(lerpSpeed: number, delta: number): number {
  return 1 - Math.pow(1 - lerpSpeed, delta * 60);
}