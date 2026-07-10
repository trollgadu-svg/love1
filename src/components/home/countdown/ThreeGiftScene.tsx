"use client";

/**
 * ThreeGiftScene — Compatibility wrapper for the 3D Gift Scene.
 *
 * Maps legacy RevealPhase to the new GiftState state machine.
 * The actual 3D implementation uses a clean architecture in ThreeGift/.
 */

import GiftScene from "./ThreeGift/GiftScene";
import { GiftState, RevealPhase } from "./ThreeGift/GiftTypes";

interface ThreeGiftSceneProps {
  phase: RevealPhase;
  onReady?: () => void;
  /** Called when the 3D gift finishes opening */
  onRevealStart?: () => void;
}

/** Maps legacy RevealPhase to GiftState */
function mapPhaseToGiftState(phase: RevealPhase): GiftState {
  switch (phase) {
    case RevealPhase.COUNTDOWN_ACTIVE:
      return GiftState.COUNTDOWN;
    case RevealPhase.COUNTDOWN_COMPLETE:
      return GiftState.HEARTBEAT;
    case RevealPhase.RIBBON_RELEASE:
      return GiftState.RIBBON_RELEASE;
    case RevealPhase.BOX_OPENING:
    case RevealPhase.BOX_AWAKENING:
      return GiftState.LID_OPEN;
    case RevealPhase.LIGHT_BLOOM:
      return GiftState.LIGHT_BURST;
    case RevealPhase.READY_FOR_PHASE_2B:
      return GiftState.REVEAL;
    default:
      return GiftState.COUNTDOWN;
  }
}

export default function ThreeGiftScene({ phase, onReady, onRevealStart }: ThreeGiftSceneProps) {
  return (
    <GiftScene
      initialGiftState={mapPhaseToGiftState(phase)}
      onReady={onReady}
      onRevealStart={onRevealStart}
    />
  );
}

export { GiftState, RevealPhase } from "./ThreeGift/GiftTypes";