import * as THREE from "three";

/**
 * GiftTypes.ts — Shared type definitions for the ThreeGift gift reveal system.
 *
 * Every exported interface is documented. The state machine progresses linearly
 * through the cinematic timeline: Countdown → Idle Breathing → Heartbeat →
 * Ribbon loosens → Ribbon slides off → Ribbon falls → Gift compresses →
 * Gift rebounds → Golden light leaks → Lid opens → Light burst → Camera enters
 * → Reveal content.
 */

/** Gift animation state machine phases */
export enum GiftState {
  /** Initial state, waiting */
  IDLE = "IDLE",
  /** Countdown breathing animation */
  COUNTDOWN = "COUNTDOWN",
  /** Heartbeat anticipation — gift shakes */
  HEARTBEAT = "HEARTBEAT",
  /** Ribbon loosens, unwraps, and slides off */
  RIBBON_RELEASE = "RIBBON_RELEASE",
  /** Gift compresses then rebounds */
  COMPRESS_REBOUND = "COMPRESS_REBOUND",
  /** Golden light leaks from lid seams */
  LIGHT_LEAK = "LIGHT_LEAK",
  /** Lid opens via pivot rotation */
  LID_OPEN = "LID_OPEN",
  /** Golden volumetric light burst */
  LIGHT_BURST = "LIGHT_BURST",
  /** Camera moves through opened gift */
  CAMERA_ENTER = "CAMERA_ENTER",
  /** Content reveal states */
  REVEAL = "REVEAL",
}

/** Legacy RevealPhase mapping for backward compatibility */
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

/** Maps GiftState to legacy RevealPhase for compatibility */
export function giftStateToRevealPhase(state: GiftState): RevealPhase {
  switch (state) {
    case GiftState.IDLE:
    case GiftState.COUNTDOWN:
      return RevealPhase.COUNTDOWN_ACTIVE;
    case GiftState.HEARTBEAT:
      return RevealPhase.COUNTDOWN_COMPLETE;
    case GiftState.RIBBON_RELEASE:
      return RevealPhase.RIBBON_RELEASE;
    case GiftState.COMPRESS_REBOUND:
    case GiftState.LIGHT_LEAK:
    case GiftState.LID_OPEN:
      return RevealPhase.BOX_OPENING;
    case GiftState.LIGHT_BURST:
      return RevealPhase.LIGHT_BLOOM;
    case GiftState.CAMERA_ENTER:
    case GiftState.REVEAL:
      return RevealPhase.READY_FOR_PHASE_2B;
    default:
      return RevealPhase.COUNTDOWN_ACTIVE;
  }
}

/** Camera target data produced by the animator */
export interface CameraTarget {
  /** Camera world position */
  position: [number, number, number];
  /** Camera look-at target */
  lookAt: [number, number, number];
  /** Field of view in degrees */
  fov: number;
}

/** Lighting intensity values produced by the animator */
export interface LightingState {
  interiorIntensity: number;
  burstIntensity: number;
  keyLightIntensity: number;
  fillLightIntensity: number;
}

/** Particle activation flags produced by the animator */
export interface ParticleState {
  goldSparkles: boolean;
  hearts: boolean;
  dust: boolean;
  glowEmbers: boolean;
}

/**
 * AnimationSnapshot — the single source of truth for all animated values.
 * Produced by GiftAnimator each frame, consumed by all other subsystems.
 */
export interface AnimationSnapshot {
  /** Current gift state */
  state: GiftState;
  /** Normalized progress within current state [0..1] */
  stateProgress: number;
  /** Master timeline time in seconds */
  masterTime: number;
  /** Delta time in seconds */
  delta: number;

  /** Camera target for this frame */
  camera: CameraTarget;
  /** Lid open angle in radians (0 = closed, max ~1.658 rad / 95°) */
  lidAngle: number;
  /** Gift group scale */
  giftScale: [number, number, number];
  /** Base mesh position offset */
  baseOffset: [number, number, number];
  /** Ribbon position offset from original */
  ribbonOffset: [number, number, number];
  /** Ribbon rotation offset from original */
  ribbonRotOffset: [number, number, number];

  /** Lighting values for this frame */
  lighting: LightingState;
  /** Particle activation flags for this frame */
  particles: ParticleState;
}

/**
 * Model refs exposed by GiftModel for the animator to manipulate.
 * The animator is the ONLY component that modifies these references.
 */
export interface ModelRefs {
  group: THREE.Group | null;
  base: THREE.Mesh | null;
  lidPivot: THREE.Group | null;
  ribbon: THREE.Mesh | null;
  /** Original ribbon world position (captured once on mount) */
  origRibbonPos: THREE.Vector3;
  /** Original ribbon world rotation (captured once on mount) */
  origRibbonRot: THREE.Euler;
}