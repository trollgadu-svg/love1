"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { CountdownTime } from "../types";

function calculateTimeLeft(targetDate: Date): CountdownTime {
  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function useCountdown(targetDate: Date): CountdownTime {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>(() =>
    calculateTimeLeft(targetDate)
  );
  const rafRef = useRef<number | null>(null);
  const lastSecondRef = useRef<number>(-1);

  const tick = useCallback(() => {
    const now = Date.now();
    const diff = targetDate.getTime() - now;

    if (diff <= 0) {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    const seconds = Math.floor(diff / 1000);
    if (seconds !== lastSecondRef.current) {
      lastSecondRef.current = seconds;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }

    rafRef.current = requestAnimationFrame(tick);
  }, [targetDate]);

  useEffect(() => {
    lastSecondRef.current = -1;
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [tick]);

  return timeLeft;
}