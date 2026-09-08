/**
 * LoveVerse — Relationship Advice Hub
 * Global constants, brand tokens, and routing helpers.
 *
 * The Relationship Advice Hub lives under `/relationship-advice`.
 * All internal links and canonical URLs are derived from these constants
 * so the routing layer stays consistent and refactor-safe.
 */

export const SITE_URL = "https://www.myloveverse.com" as const;
export const SITE_NAME = "LoveVerse" as const;

/** Base path for the entire Relationship Advice Hub. */
export const HUB_BASE_PATH = "/relationship-advice" as const;

/** Absolute hub URL. */
export const HUB_URL = `${SITE_URL}${HUB_BASE_PATH}` as const;

/** Default Open Graph / social share image for the hub. */
export const HUB_OG_IMAGE = "/og/loveverse-og.jpg" as const;

/** Public-facing brand description used as a sensible meta fallback. */
export const HUB_DESCRIPTION =
  "editorially reviewed relationship advice on red flags, communication, trust, dating, breakups, marriage and more — curated by the LoveVerse Relationship Editorial Team." as const;

/** Reading speed used to estimate article reading time (words per minute). */
export const WORDS_PER_MINUTE = 200 as const;

/** Brand palette tokens mapped to Tailwind-compatible utility values. */
export const BRAND = {
  rose: "#ff4d8d",
  pink: "#ff8fb1",
  gold: "#fba81f",
  purple: "#a855f7",
  white: "#ffffff",
  ink: "#0a0a0f",
} as const;

/**
 * Category accent themes.
 * Each accent maps to a curated Tailwind class set so every category page,
 * card and badge renders with a consistent, premium gradient identity.
 */
export type AccentKey =
  | "rose"
  | "gold"
  | "purple"
  | "emerald"
  | "sky"
  | "amber";

export interface AccentTheme {
  text: string;
  textSoft: string;
  bgSoft: string;
  border: string;
  ring: string;
  gradient: string;
  glow: string;
}

export const ACCENTS: Record<AccentKey, AccentTheme> = {
  rose: {
    text: "text-rose-400",
    textSoft: "text-rose-300/80",
    bgSoft: "bg-rose-500/10",
    border: "border-rose-500/20",
    ring: "hover:border-rose-500/30",
    gradient: "from-rose-400 to-pink-400",
    glow: "bg-rose-500/10",
  },
  gold: {
    text: "text-amber-400",
    textSoft: "text-amber-300/80",
    bgSoft: "bg-amber-500/10",
    border: "border-amber-500/20",
    ring: "hover:border-amber-500/30",
    gradient: "from-amber-400 to-rose-400",
    glow: "bg-amber-500/10",
  },
  purple: {
    text: "text-purple-400",
    textSoft: "text-purple-300/80",
    bgSoft: "bg-purple-500/10",
    border: "border-purple-500/20",
    ring: "hover:border-purple-500/30",
    gradient: "from-purple-400 to-fuchsia-400",
    glow: "bg-purple-500/10",
  },
  emerald: {
    text: "text-emerald-400",
    textSoft: "text-emerald-300/80",
    bgSoft: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    ring: "hover:border-emerald-500/30",
    gradient: "from-emerald-400 to-teal-400",
    glow: "bg-emerald-500/10",
  },
  sky: {
    text: "text-sky-400",
    textSoft: "text-sky-300/80",
    bgSoft: "bg-sky-500/10",
    border: "border-sky-500/20",
    ring: "hover:border-sky-500/30",
    gradient: "from-sky-400 to-indigo-400",
    glow: "bg-sky-500/10",
  },
  amber: {
    text: "text-amber-400",
    textSoft: "text-amber-300/80",
    bgSoft: "bg-amber-500/10",
    border: "border-amber-500/20",
    ring: "hover:border-amber-500/30",
    gradient: "from-amber-400 to-yellow-400",
    glow: "bg-amber-500/10",
  },
};

export function getAccent(key: string): AccentTheme {
  return ACCENTS[(key as AccentKey)] ?? ACCENTS.rose;
}

/** Build an absolute URL for the hub home, a category or an article. */
export const hubPath = {
  home: () => HUB_BASE_PATH,
  category: (slug: string) => `${HUB_BASE_PATH}/${slug}`,
  article: (categorySlug: string, articleSlug: string) =>
    `${HUB_BASE_PATH}/${categorySlug}/${articleSlug}`,
};

export const hubUrl = {
  home: () => HUB_URL,
  category: (slug: string) => `${HUB_URL}/${slug}`,
  article: (categorySlug: string, articleSlug: string) =>
    `${HUB_URL}/${categorySlug}/${articleSlug}`,
};

/** Cross-hub internal links surfaced on every article for topical authority. */
export const RELATED_LOVEVERSE_LINKS = [
  { label: "Love Tools", href: "/love-tools", description: "Quizzes & compatibility tests" },
  { label: "Attachment Style Test", href: "/attachment-style-test", description: "Discover your attachment style" },
  { label: "Love Letters", href: "/love-letters", description: "Heartfelt letters for every moment" },
  { label: "Date Ideas", href: "/date-ideas", description: "150+ curated date experiences" },
  { label: "Quotes", href: "/quotes", description: "Romantic quotes & captions" },
  { label: "Messages", href: "/messages", description: "Messages for every occasion" },
] as const;
