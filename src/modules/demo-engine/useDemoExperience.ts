"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DemoController, DemoStepDef } from "./types";

export function useDemoExperience(
  steps: DemoStepDef[],
  autoAdvance: boolean,
  onCompleted?: () => void,
): DemoController {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const completedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const markCompleted = useCallback(() => {
    setFinished(true);
    setPlaying(false);
    clearTimer();
    if (!completedRef.current) {
      completedRef.current = true;
      onCompleted?.();
    }
  }, [clearTimer, onCompleted]);

  const goTo = useCallback(
    (nextIndex: number) => {
      clearTimer();
      setFinished(false);
      const clamped = Math.min(Math.max(0, nextIndex), steps.length - 1);
      setIndex(clamped);
    },
    [clearTimer, steps.length],
  );

  const next = useCallback(() => {
    clearTimer();
    setIndex((current) => {
      if (current >= steps.length - 1) {
        markCompleted();
        return current;
      }
      return current + 1;
    });
  }, [clearTimer, markCompleted, steps.length]);

  const back = useCallback(() => {
    clearTimer();
    setFinished(false);
    setIndex((current) => Math.max(0, current - 1));
  }, [clearTimer]);

  const replay = useCallback(() => {
    clearTimer();
    completedRef.current = false;
    setFinished(false);
    setPlaying(false);
    setIndex(0);
  }, [clearTimer]);

  const pause = useCallback(() => {
    clearTimer();
    setPlaying(false);
  }, [clearTimer]);

  const play = useCallback(() => {
    setFinished(false);
    setPlaying(true);
  }, []);

  const togglePlaying = useCallback(() => {
    setPlaying((current) => !current);
  }, []);

  useEffect(() => {
    if (!playing || finished || !autoAdvance) return;
    const step = steps[index];
    if (!step) return;
    timerRef.current = setTimeout(() => {
      if (index >= steps.length - 1) {
        markCompleted();
        return;
      }
      setIndex(index + 1);
    }, step.durationMs);

    return clearTimer;
  }, [autoAdvance, clearTimer, finished, index, markCompleted, playing, steps]);

  useEffect(() => {
    if (index === steps.length - 1 && !completedRef.current) {
      completedRef.current = true;
      setFinished(true);
      setPlaying(false);
      onCompleted?.();
    }
  }, [index, onCompleted, steps.length]);

  useEffect(() => () => clearTimer(), [clearTimer]);

  return {
    index,
    total: steps.length,
    progress: steps.length > 0 ? ((index + 1) / steps.length) * 100 : 0,
    playing,
    finished,
    step: steps[index] ?? steps[0],
    next,
    back,
    replay,
    pause,
    play,
    togglePlaying,
    goTo,
  };
}
