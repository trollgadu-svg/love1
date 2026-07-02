/**
 * LoveVerse — Relationship Advice Hub
 * Pure utility helpers. No React, no side effects — safe for both
 * server components and client components.
 */

import { WORDS_PER_MINUTE } from "../constants";
import type { Article, ArticleContent, Section, TableOfContents } from "../types";

/** Strip basic markdown / inline emphasis markers to count plain words. */
export function stripInline(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

type CountableContent = ArticleContent | Section[] | Section | string | null | undefined;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function wordCountFromString(value: string): number {
  return stripInline(value).trim().split(/\s+/).filter(Boolean).length;
}

/**
 * Count words across article content, including quick answers, nested sections,
 * FAQs, tips, tables, checklist items, references, and future structured blocks.
 */
export function countWords(content: CountableContent): number {
  const seen = new WeakSet<object>();

  const walk = (value: unknown): number => {
    if (!value) return 0;
    if (typeof value === "string") return wordCountFromString(value);
    if (typeof value === "number" || typeof value === "boolean") return 0;
    if (Array.isArray(value)) return value.reduce((sum, item) => sum + walk(item), 0);
    if (!isRecord(value)) return 0;
    if (seen.has(value)) return 0;
    seen.add(value);

    return Object.entries(value).reduce((sum, [key, entry]) => {
      if (
        key === "id" ||
        key === "slug" ||
        key === "href" ||
        key === "url" ||
        key === "src" ||
        key === "alt" ||
        key === "type" ||
        key === "checked" ||
        key === "width" ||
        key === "height"
      ) {
        return sum;
      }
      return sum + walk(entry);
    }, 0);
  };

  return walk(content);
}

/** Estimate reading time in minutes (minimum 1). */
export function estimateReadingTime(content: CountableContent): number {
  const words = countWords(content);
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/**
 * Build a nested Table of Contents from an article's sections.
 * Top-level sections are level 2 (h2); nested sections continue down to h6.
 */
export function buildTableOfContents(content: ArticleContent | Section[]): TableOfContents[] {
  const sections = Array.isArray(content) ? content : content.sections;
  const usedIds = new Map<string, number>();

  const uniqueId = (section: Section): string => {
    const base = section.id || slugify(section.title);
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  const walk = (list: Section[], level: number): TableOfContents[] =>
    list.map((section) => {
      const children = [...(section.subsections ?? []), ...(section.sections ?? [])];
      return {
        id: uniqueId(section),
        title: section.title,
        level: Math.min(level, 6),
        children: children.length ? walk(children, Math.min(level + 1, 6)) : undefined,
      };
    });

  return walk(sections, 2);
}

/** Human-readable date, e.g. "March 14, 2026". */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** Machine-readable ISO date (YYYY-MM-DD) for schema & <time> tags. */
export function isoDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toISOString().split("T")[0];
}

/** Slugify arbitrary text for ids / anchors. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Render a lightweight markdown subset (bold, italic, inline code, links)
 * to an array of React-safe tokens. We avoid adding a markdown dependency.
 * Returned HTML is escaped except for the supported tags.
 */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Convert the supported inline markdown subset into safe HTML. */
export function inlineMarkdownToHtml(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g,
    (_m, label: string, href: string) =>
      `<a href="${href}" class="text-rose-400 hover:text-rose-300 underline underline-offset-4 decoration-rose-500/30 transition-colors">${label}</a>`
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em]">$1</code>'
  );
  return html;
}

/** Split paragraph content on blank lines into discrete paragraphs. */
export function splitParagraphs(content: string): string[] {
  return content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/** Resolve related article objects from an article's relatedArticles ids. */
export function resolveRelated(article: Article, all: Article[]): Article[] {
  if (!article.relatedArticles.length) {
    return all
      .filter(
        (a) => a.id !== article.id && a.category.slug === article.category.slug
      )
      .slice(0, 3);
  }
  const byId = new Map(all.map((a) => [a.id, a]));
  const resolved = article.relatedArticles
    .map((id) => byId.get(id))
    .filter((a): a is Article => Boolean(a) && a!.id !== article.id);
  return resolved.slice(0, 4);
}

/** Compute previous / next articles within the same category (by publish date). */
export function getAdjacentArticles(
  article: Article,
  all: Article[]
): { previous: Article | null; next: Article | null } {
  const siblings = all
    .filter((a) => a.category.slug === article.category.slug)
    .sort(
      (a, b) =>
        new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
    );
  const index = siblings.findIndex((a) => a.id === article.id);
  return {
    previous: index > 0 ? siblings[index - 1] : null,
    next: index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null,
  };
}
