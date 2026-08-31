"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface DemoStepDef {
  id: string;
  durationMs: number;
}

/**
 * Controller for the interactive surprise demos.
 * Owns the current step, play/pause state, auto-advance timing and
 * progress. Reduced-motion callers disable the auto-advance via
 * `autoAdvance` so every step stays reachable through the controls.
 */
export function useSurpriseExperience<T extends DemoStepDef>(
  steps: T[],
  autoAdvance = true
) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const advance = useCallback(() => {
    setIndex((current) => {
      if (current >= steps.length - 1) {
        setFinished(true);
        clearTimer();
        return current;
      }
      return current + 1;
    });
  }, [steps.length, clearTimer]);

  const goTo = useCallback(
    (nextIndex: number) => {
      const clamped = Math.min(Math.max(0, nextIndex), steps.length - 1);
      setIndex(clamped);
      if (clamped >= steps.length - 1) {
        // Still finished only if the final step reaches the end naturally
        setFinished(false);
      }
    },
    [steps.length]
  );

  useEffect(() => {
    if (!playing || finished || !autoAdvance) return;
    const step = steps[index];
    if (!step) return;
    timerRef.current = setTimeout(advance, step.durationMs);
    return clearTimer;
  }, [
    index,
    playing,
    finished,
    autoAdvance,
    steps,
    advance,
    clearTimer,
  ]);

  const next = useCallback(() => {
    clearTimer();
    setIndex((current) => {
      if (current >= steps.length - 1) {
        setFinished(true);
        return current;
      }
      return current + 1;
    });
  }, [steps.length, clearTimer]);

  const back = useCallback(() => {
    clearTimer();
    setFinished(false);
    setIndex((current) => Math.max(0, current - 1));
  }, [clearTimer]);

  const replay = useCallback(() => {
    clearTimer();
    setFinished(false);
    setIndex(0);
    setPlaying(true);
  }, [clearTimer]);

  const togglePlaying = useCallback(() => {
    setPlaying((p) => {
      if (p) return false;
      setFinished(false);
      return true;
    });
  }, []);

  const pause = useCallback(() => setPlaying(false), []);
  const play = useCallback(() => {
    setFinished(false);
    setPlaying(true);
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  return {
    index,
    step: steps[index],
    total: steps.length,
    playing,
    finished,
    next,
    back,
    replay,
    pause,
    play,
    togglePlaying,
    goTo,
    progress: steps.length > 0 ? ((index + 1) / steps.length) * 100 : 0,
  };
}