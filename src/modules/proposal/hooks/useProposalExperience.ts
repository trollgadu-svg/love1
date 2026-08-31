"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseProposalExperienceOptions {
  /** Total scenes in the sequence. */
  total: number;
  /** How long each auto-advanced scene stays (ms). */
  stepMs?: number;
}

/**
 * Shared controller for the interactive proposal demos:
 * play / pause / restart / manual step, plus auto-advance while playing.
 * Auto-advance stops at the final scene so the moment lingers.
 */
export function useProposalExperience({ total, stepMs = 3200 }: UseProposalExperienceOptions) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  const clearTimer = useCallback(() => {
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    setPlaying(false);
    clearTimer();
  }, [clearTimer]);

  const play = useCallback(() => {
    setPlaying(true);
  }, []);

  const restart = useCallback(() => {
    clearTimer();
    setIndex(0);
    setPlaying(false);
  }, [clearTimer]);

  const next = useCallback(() => {
    setIndex((i) => (i >= total - 1 ? i : i + 1));
  }, [total]);

  const prev = useCallback(() => {
    clearTimer();
    setIndex((i) => (i > 0 ? i - 1 : 0));
  }, [clearTimer]);

  const goTo = useCallback(
    (i: number) => {
      clearTimer();
      setIndex(Math.max(0, Math.min(total - 1, i)));
    },
    [clearTimer, total],
  );

  // Auto-advance. Playback stops when the final scene is reached.
  useEffect(() => {
    if (!playing) return;
    clearTimer();
    timer.current = setInterval(() => {
      if (indexRef.current >= total - 1) {
        clearTimer();
        setPlaying(false);
        return;
      }
      setIndex(indexRef.current + 1);
    }, stepMs);
    return clearTimer;
  }, [playing, stepMs, total, clearTimer]);

  const progress = ((index + 1) / total) * 100;
  const isFinal = index === total - 1;

  return {
    index,
    playing,
    isFinal,
    progress,
    play,
    pause,
    toggle: playing ? pause : play,
    restart,
    next,
    prev,
    goTo,
  };
}