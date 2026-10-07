import type { LoveStory, SortStrategy } from "@/types/loveStories";

export function sortStories(
  stories: LoveStory[],
  strategy: SortStrategy = "editorial"
): LoveStory[] {
  const sorted = [...stories];

  switch (strategy) {
    case "alphabetical":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case "editorial":
    default:
      return sorted.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.slug.localeCompare(b.slug);
      });
  }
}

export function getFeaturedStory(stories: LoveStory[]): LoveStory {
  return stories.find((s) => s.featured) || stories[0];
}

export function getEditorsPicks(
  ...storyGroups: LoveStory[][]
): LoveStory[] {
  const pool = storyGroups.flat();
  return sortStories(pool).slice(0, 3);
}

export function getCuratedStories(
  stories: LoveStory[],
  count: number = 4
): LoveStory[] {
  return sortStories(stories).slice(0, count);
}

export function getStoriesByCategory(
  stories: LoveStory[],
  category: string
): LoveStory[] {
  return stories.filter(
    (s) => s.category.toLowerCase() === category.toLowerCase()
  );
}

export function getUniqueCategories(stories: LoveStory[]): string[] {
  return [...new Set(stories.map((s) => s.category))];
}

export function buildCanonicalUrl(path: string = "/love-stories"): string {
  return `https://www.myloveverse.com${path}`;
}