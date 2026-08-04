/**
 * IndexNow Automatic Notification Hooks
 *
 * In a static deployment (Vercel), content changes are detected at build time,
 * not at runtime. This module provides reusable notification functions that
 * can be called after content generation to automatically notify IndexNow
 * whenever pages change.
 *
 * Usage:
 *   import { notifyContentChanged } from "@/lib/indexnow-notify";
 *
 *   // After generating/updating content:
 *   await notifyContentChanged("blog", ["/blog/my-new-post"]);
 */

import { submitIndexNow, type IndexNowResult } from "./indexnow";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Content types that can trigger IndexNow notifications */
export type ContentType =
  | "blog"
  | "quote"
  | "proposal"
  | "relationship"
  | "message"
  | "seo";

/** Mapping of content types to their base URL paths */
const CONTENT_TYPE_PATHS: Record<ContentType, string> = {
  blog: "/blog",
  quote: "/quotes",
  proposal: "/proposal-ideas",
  relationship: "/relationship-advice",
  message: "/messages",
  seo: "",
};

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Notifies IndexNow that content has changed.
 *
 * @param contentType - The type of content that changed
 * @param paths - The specific page paths that changed (e.g. ["/quotes/romantic-love-quotes"])
 * @returns The IndexNow submission result
 */
export async function notifyContentChanged(
  contentType: ContentType,
  paths: string[]
): Promise<IndexNowResult> {
  const basePath = CONTENT_TYPE_PATHS[contentType];
  const urls = paths.map((path) => {
    // If the path is already absolute, use it as-is
    if (path.startsWith("http://") || path.startsWith("https://")) {
      return path;
    }
    // If the path already includes the base path, use it as-is
    if (basePath && path.startsWith(basePath)) {
      return `https://www.myloveverse.com${path}`;
    }
    // Otherwise prepend the base path
    return `https://www.myloveverse.com${basePath}${path.startsWith("/") ? path : `/${path}`}`;
  });

  return submitIndexNow(urls);
}

/**
 * Notifies IndexNow that a blog page changed.
 *
 * @param paths - The blog page paths that changed
 * @returns The IndexNow submission result
 */
export async function notifyBlogChanged(paths: string[]): Promise<IndexNowResult> {
  return notifyContentChanged("blog", paths);
}

/**
 * Notifies IndexNow that a quote page changed.
 *
 * @param paths - The quote page paths that changed
 * @returns The IndexNow submission result
 */
export async function notifyQuoteChanged(paths: string[]): Promise<IndexNowResult> {
  return notifyContentChanged("quote", paths);
}

/**
 * Notifies IndexNow that a proposal page changed.
 *
 * @param paths - The proposal page paths that changed
 * @returns The IndexNow submission result
 */
export async function notifyProposalChanged(paths: string[]): Promise<IndexNowResult> {
  return notifyContentChanged("proposal", paths);
}

/**
 * Notifies IndexNow that a relationship article changed.
 *
 * @param paths - The relationship article paths that changed
 * @returns The IndexNow submission result
 */
export async function notifyRelationshipChanged(
  paths: string[]
): Promise<IndexNowResult> {
  return notifyContentChanged("relationship", paths);
}

/**
 * Notifies IndexNow that a message page changed.
 *
 * @param paths - The message page paths that changed
 * @returns The IndexNow submission result
 */
export async function notifyMessageChanged(paths: string[]): Promise<IndexNowResult> {
  return notifyContentChanged("message", paths);
}

/**
 * Notifies IndexNow that an SEO page changed.
 *
 * @param paths - The SEO page paths that changed
 * @returns The IndexNow submission result
 */
export async function notifySeoChanged(paths: string[]): Promise<IndexNowResult> {
  return notifyContentChanged("seo", paths);
}