/**
 * LoveVerse — Relationship Advice Hub
 * Data aggregation layer. This is the single import surface for all
 * relationship data. It hydrates derived fields (reading time, article
 * counts) once at module load and exposes typed query helpers used by
 * pages and components.
 */

import type { Article, Category } from "../types";
import { articles as rawArticles } from "./articles";
import { categories as rawCategories, getCategory } from "./categories";
import { estimateReadingTime } from "../utils";
import { hubUrl } from "../constants";

/** Articles with computed reading time. */
export const articles: Article[] = rawArticles.map((article) => ({
  ...article,
  readingTime:
    article.readingTime > 0
      ? article.readingTime
      : estimateReadingTime(article.content),
}));

/** Categories with live article counts derived from articles. */
export const categories: Category[] = rawCategories.map((category) => ({
  ...category,
  articleCount: articles.filter((a) => a.category.slug === category.slug).length,
}));

const categoryMap = new Map(categories.map((c) => [c.slug, c]));
const articleMap = new Map(articles.map((a) => [a.slug, a]));

validateArticleRegistry(articles, categories);

/* ------------------------------------------------------------------ */
/* Category queries                                                    */
/* ------------------------------------------------------------------ */

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categoryMap.get(slug);
}

export function getFeaturedCategories(): Category[] {
  return categories.filter((c) => c.featured);
}

/* ------------------------------------------------------------------ */
/* Article queries                                                     */
/* ------------------------------------------------------------------ */

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articleMap.get(slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return articles
    .filter((a) => a.category.slug === categorySlug)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

/** Most recently updated articles, newest first. */
export function getLatestArticles(limit = 6): Article[] {
  return [...articles]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, limit);
}

/**
 * "Popular" articles. Until analytics-backed popularity is wired in,
 * we use a deterministic heuristic (reading depth proxy: longer, fact
 * checked guides surface first) so output is stable across builds.
 */
export function getPopularArticles(limit = 6): Article[] {
  return [...articles]
    .sort((a, b) => {
      const score = (x: Article) =>
        (x.factChecked ? 100 : 0) + x.readingTime + x.content.sections.length;
      return score(b) - score(a);
    })
    .slice(0, limit);
}

/** A single hero/featured article for the hub home page. */
export function getFeaturedArticle(): Article | undefined {
  return getPopularArticles(1)[0];
}

/** Resolve an article's previous/next siblings within its category. */
export function getAdjacent(article: Article): {
  previous: Article | null;
  next: Article | null;
} {
  const siblings = getArticlesByCategory(article.category.slug)
    .slice()
    .sort(
      (a, b) =>
        new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
    );
  const index = siblings.findIndex((a) => a.id === article.id);
  return {
    previous: index > 0 ? siblings[index - 1] : null,
    next:
      index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null,
  };
}

/** Resolve related articles, falling back to same-category articles. */
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const explicit = article.relatedArticles
    .map((id) => articles.find((a) => a.id === id))
    .filter((a): a is Article => Boolean(a) && a!.id !== article.id);

  if (explicit.length >= limit) return explicit.slice(0, limit);

  const fillers = getArticlesByCategory(article.category.slug).filter(
    (a) => a.id !== article.id && !explicit.some((e) => e.id === a.id)
  );

  return [...explicit, ...fillers].slice(0, limit);
}

/** Lightweight full-text search across title, excerpt and tags. */
export function searchArticles(query: string): Article[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return articles.filter((a) => {
    const haystack = [
      a.title,
      a.subtitle ?? "",
      a.excerpt,
      a.category.name,
      ...a.tags,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export { getCategory };
export { allAuthors, getAuthor } from "./authors";
export { hubFaqs } from "./faqs";
export {
  topicClusters,
  getCluster,
  getClusterByArticleSlug,
  getPillarClusters,
  getClusterArticles,
  getRelatedClusterArticles,
  clusterMap,
  clusterByPillar,
} from "./clusters";
export type { TopicCluster, SearchIntent, Difficulty, ReadingLevel } from "./clusters";

function validateArticleRegistry(allArticles: Article[], allCategories: Category[]) {
  const ids = new Map<string, Article>();
  const slugs = new Map<string, Article>();
  const categorySlugs = new Set(allCategories.map((category) => category.slug));

  for (const article of allArticles) {
    assertField(article.id, `Article is missing id: ${article.title}`);
    assertField(article.slug, `Article "${article.id}" is missing slug`);

    const duplicateId = ids.get(article.id);
    if (duplicateId) {
      throw new Error(
        `[relationship] Duplicate article id "${article.id}" in "${duplicateId.title}" and "${article.title}"`
      );
    }
    ids.set(article.id, article);

    const duplicateSlug = slugs.get(article.slug);
    if (duplicateSlug) {
      throw new Error(
        `[relationship] Duplicate article slug "${article.slug}" in "${duplicateSlug.title}" and "${article.title}"`
      );
    }
    slugs.set(article.slug, article);

    if (!categorySlugs.has(article.category.slug)) {
      throw new Error(
        `[relationship] Article "${article.id}" uses unknown category "${article.category.slug}"`
      );
    }

    if (!article.author?.id || !article.author.name) {
      throw new Error(`[relationship] Article "${article.id}" has an invalid author`);
    }

    validateSeo(article);
    validateReferences(article);
    validateContentIds(article);
  }

  for (const article of allArticles) {
    for (const relatedId of article.relatedArticles) {
      if (!ids.has(relatedId)) {
        throw new Error(
          `[relationship] Article "${article.id}" references missing related article "${relatedId}"`
        );
      }
    }
  }
}

function validateSeo(article: Article) {
  const { seo } = article;
  assertField(seo?.title, `Article "${article.id}" is missing SEO title`);
  assertField(seo?.description, `Article "${article.id}" is missing SEO description`);
  assertField(seo?.canonical, `Article "${article.id}" is missing canonical URL`);
  assertField(seo?.ogImage, `Article "${article.id}" is missing OG image`);
  assertField(seo?.ogImageAlt, `Article "${article.id}" is missing OG image alt text`);
  if (!seo.keywords?.length) {
    throw new Error(`[relationship] Article "${article.id}" is missing SEO keywords`);
  }

  const expectedCanonical = hubUrl.article(article.category.slug, article.slug);
  if (seo.canonical !== expectedCanonical) {
    throw new Error(
      `[relationship] Article "${article.id}" canonical "${seo.canonical}" should be "${expectedCanonical}"`
    );
  }
}

function validateReferences(article: Article) {
  const references = [...(article.references ?? []), ...(article.content.references ?? [])];
  const ids = new Set<string>();

  for (const reference of references) {
    assertField(reference.id, `Article "${article.id}" has a reference without id`);
    assertField(reference.title, `Article "${article.id}" reference "${reference.id}" missing title`);
    assertField(reference.source, `Article "${article.id}" reference "${reference.id}" missing source`);
    assertField(reference.publishedAt, `Article "${article.id}" reference "${reference.id}" missing date`);

    if (ids.has(reference.id)) {
      throw new Error(`[relationship] Article "${article.id}" has duplicate reference id "${reference.id}"`);
    }
    ids.add(reference.id);

    try {
      new URL(reference.url);
    } catch {
      throw new Error(`[relationship] Article "${article.id}" reference "${reference.id}" has invalid URL`);
    }
  }
}

function validateContentIds(article: Article) {
  const ids = new Set<string>();

  const walk = (value: unknown) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }

    const record = value as Record<string, unknown>;
    if (typeof record.id === "string" && record.id) {
      if (ids.has(record.id)) {
        throw new Error(`[relationship] Article "${article.id}" has duplicate content id "${record.id}"`);
      }
      ids.add(record.id);
    }

    Object.values(record).forEach(walk);
  };

  walk(article.content);
  walk(article.references);
}

function assertField(value: unknown, message: string): asserts value {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`[relationship] ${message}`);
  }
}
