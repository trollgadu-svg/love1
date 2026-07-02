"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import type { SortOption, CategoryFilters } from "@/modules/relationship/hooks/useCategoryFilter";

interface CategoryFilterBarProps {
  filters: CategoryFilters;
  onFilterChange: (patch: Partial<CategoryFilters>) => void;
  onReset: () => void;
  resultCount: number;
  suggestions?: string[];
}

const SORT_OPTIONS: { value: SortOption; label: string; ariaLabel: string }[] = [
  { value: "newest", label: "Newest", ariaLabel: "Sort by newest" },
  { value: "popular", label: "Popular", ariaLabel: "Sort by most popular" },
  { value: "reading-time", label: "Reading Time", ariaLabel: "Sort by reading time" },
  { value: "alpha", label: "A-Z", ariaLabel: "Sort alphabetically" },
];

export function CategoryFilterBar({
  filters,
  onFilterChange,
  onReset,
  resultCount,
  suggestions = [],
}: CategoryFilterBarProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  const hasActiveFilters = filters.search !== "" || filters.sort !== "newest";

  useEffect(() => {
    setActiveIndex(-1);
    setShowSuggestions(false);
  }, [filters.search]);

  useEffect(() => {
    if (activeIndex >= 0 && listboxRef.current) {
      const activeItem = listboxRef.current.children[activeIndex] as HTMLElement | undefined;
      activeItem?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const handleSearchChange = (value: string) => {
    onFilterChange({ search: value });
    setShowSuggestions(value.length > 0 && suggestions.length > 0);
    setActiveIndex(-1);
  };

  const handleSuggestionSelect = (value: string) => {
    onFilterChange({ search: value });
    setShowSuggestions(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || !suggestions.length) {
      if (e.key === "Escape") {
        inputRef.current?.blur();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) => Math.max(prev - 1, -1));
        break;
      case "Enter":
        e.preventDefault();
        if (activeIndex >= 0) {
          handleSuggestionSelect(suggestions[activeIndex]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setActiveIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const filteredSuggestions = useMemo(() => {
    if (!filters.search) return suggestions;
    return suggestions.filter((s) => s.toLowerCase().includes(filters.search.toLowerCase()));
  }, [suggestions, filters.search]);

  return (
    <div className="mb-6 space-y-3">
      {/* Filter controls row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-sm text-white/40" aria-live="polite">
          {resultCount} {resultCount === 1 ? "guide" : "guides"} found
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="ml-3 text-xs text-rose-400 hover:text-rose-300 underline underline-offset-2 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500/50 rounded"
              aria-label="Reset all filters"
            >
              Reset filters
            </button>
          )}
        </p>

        <div className="relative">
          <label htmlFor="sort-select" className="sr-only">
            Sort guides
          </label>
          <select
            id="sort-select"
            value={filters.sort}
            onChange={(e) => onFilterChange({ sort: e.target.value as SortOption })}
            className="appearance-none rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 pr-8 text-sm text-white/70 focus:outline-none focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/10 transition-all cursor-pointer"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value} className="bg-[#0a0a0f]">
                {option.label}
              </option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15 12 18.75 15.75 15m-7.5-7.5L12 5.25l3.75 3.75" />
          </svg>
        </div>
      </div>

      {/* Search input with autocomplete */}
      <div className="relative">
        <label htmlFor="guide-search" className="sr-only">
          Search guides
        </label>
        <input
          ref={inputRef}
          id="guide-search"
          type="search"
          value={filters.search}
          onChange={(e) => handleSearchChange(e.target.value)}
          onFocus={() => filters.search && suggestions.length > 0 && setShowSuggestions(true)}
          onBlur={() => {
            setTimeout(() => setShowSuggestions(false), 150);
          }}
          onKeyDown={handleSearchKeyDown}
          placeholder="Search guides..."
          role="combobox"
          aria-expanded={showSuggestions && filteredSuggestions.length > 0}
          aria-autocomplete="list"
          aria-controls="suggestions-listbox"
          aria-activedescendant={
            activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined
          }
          className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-rose-500/50 focus:ring-2 focus:ring-rose-500/10 transition-all"
        />

        {showSuggestions && filteredSuggestions.length > 0 && (
          <ul
            ref={listboxRef}
            id="suggestions-listbox"
            role="listbox"
            className="absolute z-20 mt-1 w-full rounded-lg border border-white/10 bg-[#0f0f14] shadow-2xl overflow-hidden"
          >
            {filteredSuggestions.map((suggestion, index) => (
              <li
                key={suggestion}
                id={`suggestion-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleSuggestionSelect(suggestion);
                }}
                className={`cursor-pointer px-4 py-2.5 text-sm transition-colors ${
                  index === activeIndex
                    ? "bg-rose-500/20 text-white"
                    : "text-white/70 hover:bg-white/5"
                }`}
              >
                {suggestion}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
