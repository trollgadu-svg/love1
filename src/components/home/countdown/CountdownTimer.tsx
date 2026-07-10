"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import CountdownCard from "./CountdownCard";
import { useCountdown } from "./hooks/useCountdown";
import { COUNTDOWN_LABELS, LUXURY_GOLD } from "./constants";

interface CountdownTimerProps {
  targetDate: Date;
  onComplete?: () => void;
}

function CountdownTimer({ targetDate, onComplete }: CountdownTimerProps) {
  const [isMounted, setIsMounted] = useState(false);
  const time = useCountdown(targetDate);
  const hasTriggered = useRef(false);

  // Ensure hydration mismatch doesn't happen by only rendering timer on client
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isZero = useMemo(
    () => time.days === 0 && time.hours === 0 && time.minutes === 0 && time.seconds === 0,
    [time]
  );

  useEffect(() => {
    if (isZero && !hasTriggered.current) {
      hasTriggered.current = true;
      onComplete?.();
    }
  }, [isZero, onComplete]);

  // Don't render during SSR to avoid hydration mismatch
  if (!isMounted) {
    // Return a placeholder with the same structure to avoid layout shifts
    return (
      <div
        className="grid grid-cols-[auto_auto_auto_auto_auto_auto_auto] items-center gap-x-1 sm:inline-flex sm:gap-3"
        role="group"
        aria-label="Countdown timer"
        suppressHydrationWarning
      >
        {COUNTDOWN_LABELS.map((item, index) => (
          <div key={item.key} className="contents sm:flex sm:items-center">
            <CountdownCard
              value={time[item.key]}
              label={item.label}
              ariaLabel={item.ariaLabel}
              delay={0.3 + index * 0.1}
            />
            {index < COUNTDOWN_LABELS.length - 1 && (
              <span
                className="mx-0.5 sm:mx-2 text-base sm:text-xl font-light"
                style={{ color: `${LUXURY_GOLD}66` }}
                aria-hidden="true"
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (isZero) {
    return null;
  }

  return (
    <motion.div
      className="grid grid-cols-[auto_auto_auto_auto_auto_auto_auto] items-center gap-x-1 sm:inline-flex sm:gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      role="group"
      aria-label="Countdown timer"
      suppressHydrationWarning
    >
      {COUNTDOWN_LABELS.map((item, index) => (
        <div key={item.key} className="contents sm:flex sm:items-center">
          <CountdownCard
            value={time[item.key]}
            label={item.label}
            ariaLabel={item.ariaLabel}
            delay={0.3 + index * 0.1}
          />
          {index < COUNTDOWN_LABELS.length - 1 && (
            <motion.span
              className="mx-0.5 sm:mx-2 text-base sm:text-xl font-light"
              style={{ color: `${LUXURY_GOLD}66` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              aria-hidden="true"
            >
              :
            </motion.span>
          )}
        </div>
      ))}
    </motion.div>
  );
}

export default CountdownTimer;
