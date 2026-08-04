import type { LoveStory, GalleryImage, FAQItem, StoryNavigation } from "@/types/loveStories";
import { parseViewCount } from "./story-utils";

/* ------------------------------------------------------------------ */
/*  RELATED STORIES (deterministic)                                    */
/* ------------------------------------------------------------------ */

/**
 * Get related stories with deterministic ordering:
 * 1. Same category
 * 2. Featured stories first
 * 3. Editor's choice next
 * 4. Higher popularity (views)
 * 5. Newest (by slug as proxy)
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
      // Featured stories first
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;

      // Editor's choice next
      if (a.editorChoice && !b.editorChoice) return -1;
      if (!a.editorChoice && b.editorChoice) return 1;

      // By popularity (views)
      const viewsDiff = parseViewCount(b.views) - parseViewCount(a.views);
      if (viewsDiff !== 0) return viewsDiff;

      // Deterministic fallback: slug alphabetical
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
  const title = story.title.toLowerCase();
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
      // Stabilize sort: featured first, then views, then alpha
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      const viewsDiff = parseViewCount(b.views) - parseViewCount(a.views);
      if (viewsDiff !== 0) return viewsDiff;
      return a.slug.localeCompare(b.slug);
    });

  const currentIndex = sameCategory.findIndex((s) => s.slug === currentStory.slug);

  return {
    prev: currentIndex > 0 ? sameCategory[currentIndex - 1] : null,
    next: currentIndex < sameCategory.length - 1 ? sameCategory[currentIndex + 1] : null,
  };
}

/* ------------------------------------------------------------------ */
/*  CONTEXTUAL FAQ GENERATOR                                           */
/* ------------------------------------------------------------------ */

/**
 * Generate 6-8 contextual FAQ items for any love story.
 */
export function generateStoryFAQs(story: LoveStory): FAQItem[] {
  const category = story.category;
  const categoryLower = category.toLowerCase();

  const faqs: FAQItem[] = [
    {
      question: `What is "${story.title}" about?`,
      answer: `"${story.title}" is a ${categoryLower} love story published on LoveVerse. It explores themes of love, connection, and emotional growth through a deeply personal narrative that resonates with readers seeking authentic relationship experiences.`,
    },
    {
      question: `Is "${story.title}" a true story?`,
      answer: `Yes. At LoveVerse, every story we publish is a genuine submission from a real person. "${story.title}" has been reviewed by our editorial team for authenticity and emotional truth, ensuring it reflects a real relationship experience.`,
    },
  ];

  // Category-specific FAQs
  if (categoryLower.includes("long distance")) {
    faqs.push(
      {
        question: "How do long distance love stories help couples?",
        answer: "Long distance love stories provide hope, practical insights, and emotional reassurance for couples navigating separation. Reading about others who maintained love across distances can strengthen commitment and offer communication strategies that work in real relationships.",
      },
      {
        question: "What challenges do long distance couples face?",
        answer: "Long distance couples commonly face challenges including time zone differences, limited physical intimacy, communication gaps, loneliness, and the financial and emotional cost of travel. Stories like this one show how real couples overcome these obstacles through trust, creativity, and unwavering commitment.",
      }
    );
  } else if (categoryLower.includes("heartbreak")) {
    faqs.push(
      {
        question: "Can reading heartbreak stories help with healing?",
        answer: "Yes. Reading heartbreak stories can be profoundly therapeutic. They help readers feel less alone in their pain, provide perspective on the healing process, and offer hope that recovery is possible. Many readers find comfort in knowing others have survived similar emotional experiences.",
      },
      {
        question: "How do I know when I've healed from heartbreak?",
        answer: "Healing from heartbreak is a personal journey that looks different for everyone. Common signs include being able to think about the past without intense pain, rediscovering joy in daily life, feeling open to new possibilities, and having a clearer understanding of what you want in future relationships.",
      }
    );
  } else if (categoryLower.includes("proposal")) {
    faqs.push(
      {
        question: "What makes a love proposal story memorable?",
        answer: "A memorable proposal story combines personal significance with genuine emotion. The best proposals reflect the couple's unique journey, incorporate meaningful locations or details, and capture the element of surprise. This story demonstrates how authenticity matters more than elaborate planning.",
      },
      {
        question: "How should I plan my own proposal?",
        answer: "Start by considering what matters most to you and your partner — whether that's a private intimate moment or a celebration with loved ones. Choose a location that holds meaning, personalize your words, and consider involving a photographer if you want to capture the moment. Most importantly, speak from the heart.",
      }
    );
  } else if (categoryLower.includes("college")) {
    faqs.push(
      {
        question: "Do college romances really last?",
        answer: "Yes, many college romances develop into lifelong partnerships. While young relationships face unique challenges — including personal growth, career changes, and evolving identities — the bonds formed during these formative years can be incredibly strong. This story is a testament to love that grows alongside personal development.",
      },
      {
        question: "How can college couples balance love and studies?",
        answer: "Successful college couples prioritize communication, set realistic expectations, and support each other's academic goals. Creating a schedule that includes dedicated study time and quality time together helps maintain balance. The key is growing together rather than apart during these transformative years.",
      }
    );
  } else {
    faqs.push(
      {
        question: `What can readers learn from "${story.title}"?`,
        answer: `Readers can gain insights into authentic love, emotional vulnerability, and the beauty of real human connection. "${story.title}" offers a window into the transformative power of love and reminds us that the most meaningful relationships often begin when we least expect them.`,
      },
      {
        question: "Why do people share their love stories on LoveVerse?",
        answer: "People share their love stories on LoveVerse to preserve their memories, inspire others, and celebrate the beauty of real relationships. Many contributors find that writing their story helps them appreciate their journey even more, while readers find hope, comfort, and connection in these shared experiences.",
      }
    );
  }

  // Generic closing FAQs
  faqs.push(
    {
      question: "How can I share my own love story on LoveVerse?",
      answer: "You can share your love story by visiting our Share Your Story page at www.myloveverse.com/share-your-story. Our editorial team reviews every submission and works with contributors to publish stories that align with our mission of celebrating authentic love in all its forms.",
    },
    {
      question: "How often does LoveVerse publish new love stories?",
      answer: "LoveVerse publishes new stories regularly as submissions are reviewed and approved by our editorial team. We strive to maintain a diverse collection that represents all aspects of love — from romantic and soulmate connections to heartbreak and healing journeys.",
    }
  );

  return faqs.slice(0, 8);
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