"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { RevealPhase } from "../types/RevealState";
import type { RevealState, RevealSequenceCallbacks } from "../types/RevealState";
import { REVEAL_TIMINGS } from "../constants/revealTimings";

const PHASE_ORDER: RevealPhase[] = [
  RevealPhase.COUNTDOWN_ACTIVE,
  RevealPhase.COUNTDOWN_COMPLETE,
  RevealPhase.PREPARE_REVEAL,
  RevealPhase.BOX_AWAKENING,
  RevealPhase.RIBBON_RELEASE,
  RevealPhase.BOX_OPENING,
  RevealPhase.LIGHT_BLOOM,
  RevealPhase.READY_FOR_PHASE_2B,
];

const PHASE_DURATIONS: Record<RevealPhase, number> = {
  [RevealPhase.COUNTDOWN_ACTIVE]: Infinity,
  [RevealPhase.COUNTDOWN_COMPLETE]: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS,
  [RevealPhase.PREPARE_REVEAL]: REVEAL_TIMINGS.PREPARE_REVEAL_MS,
  [RevealPhase.BOX_AWAKENING]: REVEAL_TIMINGS.BOX_AWAKENING_MS,
  [RevealPhase.RIBBON_RELEASE]: REVEAL_TIMINGS.RIBBON_RELEASE_MS,
  [RevealPhase.BOX_OPENING]: REVEAL_TIMINGS.BOX_OPENING_MS,
  [RevealPhase.LIGHT_BLOOM]: REVEAL_TIMINGS.LIGHT_BLOOM_MS,
  [RevealPhase.READY_FOR_PHASE_2B]: REVEAL_TIMINGS.FINAL_HOLD_MS,
};

function getPhaseIndex(phase: RevealPhase): number {
  return PHASE_ORDER.indexOf(phase);
}

export function useRevealSequence(callbacks?: RevealSequenceCallbacks) {
  const [state, setState] = useState<RevealState>({
    phase: RevealPhase.COUNTDOWN_ACTIVE,
    progress: 0,
    isAnimating: false,
    isComplete: false,
  });

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, []);

  const advanceToPhase = useCallback((newPhase: RevealPhase) => {
    setState((prev) => {
      const newProgress = getPhaseIndex(newPhase) / (PHASE_ORDER.length - 1);
      const updated: RevealState = {
        phase: newPhase,
        progress: Math.min(newProgress, 1),
        isAnimating: newPhase !== RevealPhase.COUNTDOWN_ACTIVE && newPhase !== RevealPhase.READY_FOR_PHASE_2B,
        isComplete: newPhase === RevealPhase.READY_FOR_PHASE_2B,
      };
      return updated;
    });
    callbacksRef.current?.onPhaseChange?.(newPhase);
  }, []);

  const startReveal = useCallback(() => {
    // Start from COUNTDOWN_COMPLETE
    advanceToPhase(RevealPhase.COUNTDOWN_COMPLETE);

    // Schedule each phase with proper delays
    const schedule = [
      {
        phase: RevealPhase.PREPARE_REVEAL,
        delay: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS,
      },
      {
        phase: RevealPhase.BOX_AWAKENING,
        delay: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS + REVEAL_TIMINGS.PREPARE_REVEAL_MS - REVEAL_TIMINGS.PHASE_OVERLAP_MS,
      },
      {
        phase: RevealPhase.RIBBON_RELEASE,
        delay: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS + REVEAL_TIMINGS.PREPARE_REVEAL_MS + REVEAL_TIMINGS.BOX_AWAKENING_MS - REVEAL_TIMINGS.PHASE_OVERLAP_MS,
      },
      {
        phase: RevealPhase.BOX_OPENING,
        delay: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS + REVEAL_TIMINGS.PREPARE_REVEAL_MS + REVEAL_TIMINGS.BOX_AWAKENING_MS + REVEAL_TIMINGS.RIBBON_RELEASE_MS - REVEAL_TIMINGS.PHASE_OVERLAP_MS,
      },
      {
        phase: RevealPhase.LIGHT_BLOOM,
        delay: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS + REVEAL_TIMINGS.PREPARE_REVEAL_MS + REVEAL_TIMINGS.BOX_AWAKENING_MS + REVEAL_TIMINGS.RIBBON_RELEASE_MS + REVEAL_TIMINGS.BOX_OPENING_MS - REVEAL_TIMINGS.PHASE_OVERLAP_MS,
      },
      {
        phase: RevealPhase.READY_FOR_PHASE_2B,
        delay: REVEAL_TIMINGS.COUNTDOWN_FREEZE_MS + REVEAL_TIMINGS.PREPARE_REVEAL_MS + REVEAL_TIMINGS.BOX_AWAKENING_MS + REVEAL_TIMINGS.RIBBON_RELEASE_MS + REVEAL_TIMINGS.BOX_OPENING_MS + REVEAL_TIMINGS.LIGHT_BLOOM_MS,
      },
    ];

    schedule.forEach(({ phase, delay }) => {
      const timer = setTimeout(() => {
        advanceToPhase(phase);
        if (phase === RevealPhase.READY_FOR_PHASE_2B) {
          callbacksRef.current?.onComplete?.();
        }
      }, delay);
      timersRef.current.push(timer);
    });
  }, [advanceToPhase]);

  const skipToEnd = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    advanceToPhase(RevealPhase.READY_FOR_PHASE_2B);
    callbacksRef.current?.onComplete?.();
  }, [advanceToPhase]);

  const reset = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setState({
      phase: RevealPhase.COUNTDOWN_ACTIVE,
      progress: 0,
      isAnimating: false,
      isComplete: false,
    });
  }, []);

  const isPhaseActive = useCallback(
    (phase: RevealPhase) => getPhaseIndex(state.phase) >= getPhaseIndex(phase),
    [state.phase]
  );

  const isPhaseComplete = useCallback(
    (phase: RevealPhase) => getPhaseIndex(state.phase) > getPhaseIndex(phase),
    [state.phase]
  );

  return {
    state,
    phase: state.phase,
    startReveal,
    advanceToNext: () => {
      const currentIdx = getPhaseIndex(state.phase);
      if (currentIdx < PHASE_ORDER.length - 1) {
        advanceToPhase(PHASE_ORDER[currentIdx + 1]);
      }
    },
    skipToEnd,
    reset,
    isPhaseActive,
    isPhaseComplete,
  };
}