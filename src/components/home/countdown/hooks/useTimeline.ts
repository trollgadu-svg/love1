"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { TimelineEvent } from "../types/TimelineEvent";

interface UseTimelineOptions {
  events: TimelineEvent[];
  initialVisibleCount?: number;
}

export function useTimeline({ events, initialVisibleCount = 3 }: UseTimelineOptions) {
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const visibleEvents = events.slice(0, visibleCount);
  const hasMore = visibleCount < events.length;

  const showMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + 3, events.length));
  }, [events.length]);

  const showAll = useCallback(() => {
    setVisibleCount(events.length);
  }, [events.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            if (!isNaN(index)) {
              setActiveIndex(index);
            }
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px" }
    );

    const nodes = containerRef.current?.querySelectorAll("[data-index]");
    nodes?.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [visibleEvents]);

  return {
    visibleEvents,
    hasMore,
    activeIndex,
    containerRef,
    showMore,
    showAll,
  };
}