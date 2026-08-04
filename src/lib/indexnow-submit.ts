/**
 * IndexNow Helper Methods
 *
 * Convenience wrappers around the core `submitIndexNow` function.
 * These helpers make it easy to submit individual URLs, groups of URLs,
 * the homepage, or all sitemap pages.
 */

import { submitIndexNow, type IndexNowResult } from "./indexnow";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const BASE_URL = "https://www.myloveverse.com";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Builds a full absolute URL from a path.
 * Accepts both "/path" and "https://www.myloveverse.com/path" formats.
 */
function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  return `${BASE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Submits a single URL to IndexNow.
 *
 * @param url - The URL or path to submit (e.g. "/quotes/romantic-love-quotes")
 * @returns The IndexNow submission result
 */
export async function submitSingleUrl(url: string): Promise<IndexNowResult> {
  return submitIndexNow([toAbsoluteUrl(url)]);
}

/**
 * Submits multiple URLs to IndexNow.
 *
 * @param urls - Array of URLs or paths to submit
 * @returns The IndexNow submission result
 */
export async function submitMultipleUrls(urls: string[]): Promise<IndexNowResult> {
  const absoluteUrls = urls.map(toAbsoluteUrl);
  return submitIndexNow(absoluteUrls);
}

/**
 * Submits the homepage to IndexNow.
 *
 * @returns The IndexNow submission result
 */
export async function submitHomepage(): Promise<IndexNowResult> {
  return submitIndexNow([BASE_URL]);
}

/**
 * Submits all pages from the sitemap to IndexNow.
 *
 * Reads the sitemap from the production domain and extracts all URLs.
 * Falls back to a curated list of key pages if the sitemap is unreachable.
 *
 * @returns The IndexNow submission result
 */
export async function submitSitemapPages(): Promise<IndexNowResult> {
  try {
    const response = await fetch(`${BASE_URL}/sitemap.xml`, {
      headers: {
        "User-Agent": "LoveVerse-IndexNow/1.0",
      },
      // 15 second timeout
      signal: AbortSignal.timeout(15_000),
    });

    if (!response.ok) {
      throw new Error(`Sitemap fetch failed with HTTP ${response.status}`);
    }

    const xml = await response.text();

    // Extract all <loc> elements from the sitemap
    const urlRegex = /<loc>\s*([^<]+?)\s*<\/loc>/g;
    const urls: string[] = [];
    let match: RegExpExecArray | null;

    while ((match = urlRegex.exec(xml)) !== null) {
      urls.push(match[1].trim());
    }

    if (urls.length === 0) {
      throw new Error("No URLs found in sitemap");
    }

    return submitIndexNow(urls);
  } catch (error) {
    // Fallback: submit the homepage and key section pages
    const fallbackUrls = [
      BASE_URL,
      "/quotes",
      "/messages",
      "/proposal-ideas",
      "/relationship-advice",
      "/love-stories",
      "/love-letters",
      "/date-ideas",
      "/gifts",
      "/love-tools",
    ];

    console.error(
      `[IndexNow] Failed to fetch sitemap: ${
        error instanceof Error ? error.message : String(error)
      }. Falling back to ${fallbackUrls.length} key pages.`
    );

    return submitIndexNow(fallbackUrls.map(toAbsoluteUrl));
  }
}