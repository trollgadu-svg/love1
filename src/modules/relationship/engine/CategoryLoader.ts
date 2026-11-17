/**
 * LoveVerse — Category Engine Data Loader
 *
 * Pure function that loads all data needed for a category page
 * from the existing data layer. No React dependencies — safe for
 * Server Components.
 */

import type { CategoryContext, CategoryLoaderParams } from "./CategoryContext";
import {
  getCategoryBySlug,
  getArticlesByCategory,
  getPopularArticles,
  getLatestArticles,
  getAllCategories,
  getAllArticles,
} from "../data";
import { breadcrumbs as breadcrumbBuilder } from "../data/seo";

/** Trending = most recently updated articles across the hub */
export function getTrendingArticles(limit = 6) {
  return [...getAllArticles()]
    .filter((a) => a.publishedAt)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, limit);
}

/** Related category slugs mapped per category. */
const RELATED_MAP: Record<string, string[]> = {
  "red-flags": ["green-flags", "boundaries", "dating-tips"],
  "green-flags": ["red-flags", "communication", "trust"],
  "communication": ["trust", "conflict-resolution", "emotional-intimacy"],
  "trust": ["communication", "green-flags", "boundaries"],
  "dating-tips": ["red-flags", "green-flags", "self-love"],
  "breakups": ["self-love", "first-relationships", "attachment-styles"],
  "long-distance": ["trust", "communication", "marriage"],
  "marriage": ["communication", "trust", "conflict-resolution"],
  "emotional-intimacy": ["communication", "trust", "self-love"],
  "self-love": ["boundaries", "emotional-intimacy", "first-relationships"],
  "first-relationships": ["self-love", "attachment-styles", "boundaries"],
  "attachment-styles": ["self-love", "first-relationships", "emotional-intimacy"],
  "boundaries": ["self-love", "family-relationships", "communication"],
  "conflict-resolution": ["communication", "trust", "marriage"],
  "family-relationships": ["boundaries", "communication", "marriage"],
  "healthy-relationships": ["relationship-health", "green-flags", "communication"],
  "relationship-health": ["healthy-relationships", "red-flags", "boundaries"],
  "maintenance": ["communication", "emotional-intimacy", "marriage"],
  "problem-solving": ["conflict-resolution", "trust", "communication"],
  "love-and-attraction": ["dating-tips", "emotional-intimacy", "healthy-relationships"],
};

/**
 * Load all data for a category page in one call.
 * Throws if the category slug is unknown.
 */
export function loadCategoryContext(params: CategoryLoaderParams): CategoryContext {
  const { slug, hubFaqs } = params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    throw new Error(`[CategoryEngine] Unknown category slug: "${slug}"`);
  }

  const articles = getArticlesByCategory(slug);
  const relatedSlugs = RELATED_MAP[slug] ?? [];
  const categoryFaqs = articles.flatMap((article) => article.content.faqs ?? []).filter(
    (faq, index, list) => list.findIndex((item) => item.question === faq.question) === index
  ).slice(0, 4);

  return {
    category,
    articles,
    popular: getPopularArticles(6),
    latest: getLatestArticles(4),
    trending: getTrendingArticles(6),
    faqs: categoryFaqs.length ? categoryFaqs : hubFaqs,
    breadcrumbs: breadcrumbBuilder.category(category),
    relatedCategorySlugs: relatedSlugs,
  };
}

/** Get resolved related category objects. */
export function loadRelatedCategories(slugs: string[]) {
  return slugs
    .map((s) => getCategoryBySlug(s))
    .filter(Boolean);
}

/** Get all category slugs for generateStaticParams. */
export function getAllCategorySlugs(): string[] {
  return getAllCategories().map((c) => c.slug);
}
