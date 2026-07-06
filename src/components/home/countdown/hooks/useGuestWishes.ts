"use client";

import { useState, useMemo } from "react";
import type { GuestWish } from "../types/GuestWish";

interface UseGuestWishesOptions {
  wishes: GuestWish[];
  initialVisibleCount?: number;
}

export function useGuestWishes({ wishes, initialVisibleCount = 4 }: UseGuestWishesOptions) {
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const featured = useMemo(() => wishes.find((w) => w.featured), [wishes]);
  const nonFeatured = useMemo(() => wishes.filter((w) => !w.featured), [wishes]);

  const visibleWishes = nonFeatured.slice(0, visibleCount);
  const hasMore = visibleCount < nonFeatured.length;

  const showMore = () => setVisibleCount((prev) => Math.min(prev + 4, nonFeatured.length));
  const showAll = () => setVisibleCount(nonFeatured.length);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isExpanded = (id: string) => expandedIds.has(id);

  return {
    featured,
    visibleWishes,
    hasMore,
    showMore,
    showAll,
    toggleExpanded,
    isExpanded,
  };
}