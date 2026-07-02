"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export type SortOption = "newest" | "popular" | "reading-time" | "alpha" | "trending" | "recently-updated";

export interface CategoryFilters {
  search: string;
  sort: SortOption;
}

const DEBOUNCE_MS = 250;

export function useCategoryFilter(initial: CategoryFilters = { search: "", sort: "newest" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category") || "";

  const readStateFromURL = useCallback((): CategoryFilters => {
    const q = searchParams.get("q") || "";
    const sort = (searchParams.get("sort") as SortOption) || initial.sort;
    return { search: q, sort: sort && ["newest", "popular", "reading-time", "alpha", "trending", "recently-updated"].includes(sort) ? sort : initial.sort };
  }, [searchParams, initial.sort]);

  const [filters, setFilters] = useState<CategoryFilters>(readStateFromURL);
  const [debouncedSearch, setDebouncedSearch] = useState(searchParams.get("q") || "");

  useEffect(() => {
    const state = readStateFromURL();
    setFilters(state);
    setDebouncedSearch(state.search);
  }, [searchParams, readStateFromURL]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(filters.search), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [filters.search]);

  const updateFilter = useCallback((patch: Partial<CategoryFilters>) => {
    setFilters((prev) => {
      const next = { ...prev, ...patch };
      const params = new URLSearchParams(searchParams.toString());
      if (patch.search !== undefined) {
        if (patch.search) params.set("q", patch.search);
        else params.delete("q");
      }
      if (patch.sort !== undefined) params.set("sort", patch.sort);
      if (categorySlug) params.set("category", categorySlug);
      router.push(`?${params.toString()}`, { scroll: false });
      return next;
    });
  }, [router, searchParams, categorySlug]);

  const reset = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    params.delete("sort");
    if (categorySlug) params.set("category", categorySlug);
    router.push(`?${params.toString()}`, { scroll: false });
    setFilters(initial);
    setDebouncedSearch("");
  }, [router, searchParams, categorySlug, initial]);

  return { filters, debouncedSearch, updateFilter, reset };
}

export function sortArticles<T extends { readingTime: number; title: string; updatedAt: string; publishedAt: string }>(
  items: T[],
  sort: SortOption
): T[] {
  const sorted = [...items];
  switch (sort) {
    case "newest":
      return sorted.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    case "popular":
      return sorted.sort((a, b) => b.readingTime - a.readingTime);
    case "reading-time":
      return sorted.sort((a, b) => a.readingTime - b.readingTime);
    case "alpha":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "trending":
      return sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    case "recently-updated":
      return sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    default:
      return sorted;
  }
}

export function filterBySearch<T extends { title: string; excerpt?: string; tags?: string[] }>(
  items: T[],
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) => {
    const haystack = [item.title, item.excerpt ?? "", ...(item.tags ?? [])].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}