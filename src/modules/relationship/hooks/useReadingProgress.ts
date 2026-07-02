"use client";

/**
 * LoveVerse — Relationship Advice Hub
 * Tracks vertical reading progress of a target element (or the document)
 * as a 0–100 percentage. Used by the ReadingProgress bar and analytics.
 */

import { useEffect, useState } from "react";

export function useReadingProgress(
  targetRef?: React.RefObject<HTMLElement | null>
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const compute = () => {
      const el = targetRef?.current;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;

      if (el) {
        const start = el.offsetTop;
        const total = el.offsetHeight - window.innerHeight;
        const scrolled = scrollTop - start;
        const pct = total > 0 ? (scrolled / total) * 100 : 0;
        setProgress(Math.min(100, Math.max(0, pct)));
      } else {
        const total =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = total > 0 ? (scrollTop / total) * 100 : 0;
        setProgress(Math.min(100, Math.max(0, pct)));
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(compute);
        ticking = true;
      }
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetRef]);

  return progress;
}
