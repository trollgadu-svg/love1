import type { LoveStory, SortStrategy } from "@/types/loveStories";

/**
 * Parse a views string like "84K" or "1.2M" to a numeric value for sorting.
 */
export function parseViewCount(views: string): number {
  if (!views) return 0;
  const cleaned = views.replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned) || 0;
  if (views.includes("M")) return num * 1_000_000;
  if (views.includes("K")) return num * 1_000;
  return num;
}

/**
 * Sort stories by a given strategy.
 */
export function sortStories(
  stories: LoveStory[],
  strategy: SortStrategy = "editorial"
): LoveStory[] {
  const sorted = [...stories];
  switch (strategy) {
    case "views":
      return sorted.sort(
        (a, b) => parseViewCount(b.views) - parseViewCount(a.views)
      );
    case "alphabetical":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "editorial":
    default:
      // Featured stories first, then by views descending
      return sorted.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return parseViewCount(b.views) - parseViewCount(a.views);
      });
  }
}

/**
 * Get the featured story from a collection.
 */
export function getFeaturedStory(stories: LoveStory[]): LoveStory {
  return stories.find((s) => s.featured) || stories[0];
}

/**
 * Get editor's picks: deterministic selection from specified story arrays.
 * Uses a stable seed based on story slugs to ensure consistent ordering.
 */
export function getEditorsPicks(
  ...storyGroups: LoveStory[][]
): LoveStory[] {
  const pool = storyGroups.flat();
  // Deterministic: sort by views descending, then take top 3
  return sortStories(pool, "views").slice(0, 3);
}

/**
 * Get popular stories: top N by view count.
 */
export function getPopularStories(
  stories: LoveStory[],
  count: number = 4
): LoveStory[] {
  return sortStories(stories, "views").slice(0, count);
}

/**
 * Get stories by category.
 */
export function getStoriesByCategory(
  stories: LoveStory[],
  category: string
): LoveStory[] {
  return stories.filter(
    (s) => s.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get all unique categories from a collection of stories.
 */
export function getUniqueCategories(stories: LoveStory[]): string[] {
  return [...new Set(stories.map((s) => s.category))];
}

/**
 * Build a canonical URL for a love stories page.
 */
export function buildCanonicalUrl(path: string = "/love-stories"): string {
  return `https://www.myloveverse.com${path}`;
}