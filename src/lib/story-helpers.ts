import type { LoveStory, GalleryImage, StoryNavigation } from "@/types/loveStories";

/* ------------------------------------------------------------------ */
/*  RELATED STORIES (deterministic)                                    */
/* ------------------------------------------------------------------ */

/**
 * Get related stories with deterministic ordering:
 * 1. Same category
 * 2. Featured stories first
 * 3. Editor's choice next
 * 4. Slug alphabetical as the neutral tie-breaker
 */
export function getRelatedStories(
  allStories: LoveStory[],
  currentStory: LoveStory,
  count: number = 3
): LoveStory[] {
  return allStories
    .filter((item) => item.slug !== currentStory.slug)
    .filter((item) => item.category === currentStory.category)
    .sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;

      if (a.editorChoice && !b.editorChoice) return -1;
      if (!a.editorChoice && b.editorChoice) return 1;

      return a.slug.localeCompare(b.slug);
    })
    .slice(0, count);
}

/* ------------------------------------------------------------------ */
/*  QUOTE EXTRACTOR                                                    */
/* ------------------------------------------------------------------ */

/**
 * Extract a sample quote from story sections for pull quote display.
 * Returns the first good quote candidate or null.
 */
export function extractSampleQuote(story: LoveStory): string | null {
  if (!story.sections?.length) return null;

  for (const section of story.sections) {
    if (!section.content) continue;

    const lines = section.content
      .split("\n")
      .map((l) => l.replace(/^["""\u201C\u201D]|["""\u201C\u201D]$/g, "").trim())
      .filter((l) => l.length > 30 && l.length < 200);

    if (lines.length > 0) {
      return lines[0];
    }
  }

  return null;
}

/* ------------------------------------------------------------------ */
/*  GALLERY BUILDER                                                    */
/* ------------------------------------------------------------------ */

/**
 * Build gallery images from story sections that contain images.
 */
export function buildGalleryImages(story: LoveStory, max: number = 3): GalleryImage[] {
  if (!story.sections?.length) return [];

  return story.sections
    .filter((s): s is typeof s & { image: string } => !!s.image)
    .slice(0, max)
    .map((s) => ({
      src: s.image!,
      alt: s.title,
    }));
}

/* ------------------------------------------------------------------ */
/*  LESSON GENERATOR                                                   */
/* ------------------------------------------------------------------ */

/**
 * Generate contextual love lessons based on story category and content.
 */
export function generateLoveLessons(story: LoveStory): string[] {
  const category = story.category.toLowerCase();
  const content = story.sections?.map((s) => s.content).join(" ") ?? "";

  const lessons: string[] = [];

  // Category-specific lessons
  if (category.includes("long distance")) {
    lessons.push("Distance is just a test of how far love can travel.");
    lessons.push("Trust grows stronger when you're apart and still choose each other.");
    lessons.push("Every reunion reminds you why the wait was worth it.");
  } else if (category.includes("heartbreak")) {
    lessons.push("Healing is not linear, but every step forward matters.");
    lessons.push("Heartbreak teaches you what you truly deserve.");
    lessons.push("Some endings are actually beginnings in disguise.");
  } else if (category.includes("proposal")) {
    lessons.push("The best proposals come from the heart, not a script.");
    lessons.push("Love is about finding the right moment to ask forever.");
    lessons.push("A proposal is not just a question — it's a promise.");
  } else if (category.includes("college")) {
    lessons.push("Young love can be just as real and lasting as any other.");
    lessons.push("Growing together is the greatest adventure of all.");
    lessons.push("Some of the best love stories start when you least expect them.");
  } else if (category.includes("soulmate")) {
    lessons.push("Soulmates are not found — they are recognized.");
    lessons.push("The deepest connections transcend time and distance.");
    lessons.push("When you know, you simply know.");
  } else {
    // Default love lessons
    lessons.push("Trust grows slowly, but breaks in a moment.");
    lessons.push("Communication is the bridge between two hearts.");
    lessons.push("Love is choosing the same person every single day.");
  }

  // Content-based custom lesson if there's something unique
  if (content.includes("rain") || content.includes("storm")) {
    lessons.push("Sometimes the hardest storms lead to the clearest skies.");
  }
  if (content.includes("letter") || content.includes("note") || content.includes("wrote")) {
    lessons.push("Written words have the power to outlast any moment.");
  }

  // Return unique lessons, limit to 4
  return [...new Set(lessons)].slice(0, 4);
}

/* ------------------------------------------------------------------ */
/*  PREVIOUS / NEXT NAVIGATION                                        */
/* ------------------------------------------------------------------ */

/**
 * Get previous and next stories within the same category.
 */
export function getStoryNavigation(
  allStories: LoveStory[],
  currentStory: LoveStory
): StoryNavigation {
  const sameCategory = allStories
    .filter((s) => s.category === currentStory.category)
    .sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return a.slug.localeCompare(b.slug);
    });

  const currentIndex = sameCategory.findIndex((s) => s.slug === currentStory.slug);

  return {
    prev: currentIndex > 0 ? sameCategory[currentIndex - 1] : null,
    next: currentIndex < sameCategory.length - 1 ? sameCategory[currentIndex + 1] : null,
  };
}

/* ------------------------------------------------------------------ */
/*  READING TIME HELPER                                                */
/* ------------------------------------------------------------------ */

/**
 * Calculate reading time in minutes from story content.
 */
export function calculateReadingTimeMinutes(story: LoveStory): number {
  const content = story.sections?.map((s) => s.content).join(" ") ?? story.content ?? "";
  const wordCount = content.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}