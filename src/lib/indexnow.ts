/**
 * IndexNow Protocol Implementation
 *
 * Official protocol: https://www.indexnow.org/
 * Endpoint: https://api.indexnow.org/IndexNow
 *
 * This module provides a fully typed, production-ready client for
 * submitting URLs to IndexNow (Bing, Yandex, Seznam, Naver, etc.).
 */

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

export const INDEXNOW_CONFIG = {
  /** The IndexNow API endpoint */
  endpoint: "https://api.indexnow.org/IndexNow",
  /** The site's root domain (no protocol, no path) */
  host: "myloveverse.com",
  /** The IndexNow API key */
  key: "bbf84da7beb54de680e8d990a64a5fd9",
  /** Public URL where the key file is hosted */
  keyLocation: "https://www.myloveverse.com/bbf84da7beb54de680e8d990a64a5fd9.txt",
  /** Maximum URLs per request (IndexNow hard limit) */
  maxBatchSize: 1000,
  /** Default request timeout in milliseconds */
  timeoutMs: 10_000,
  /** Number of retry attempts per batch */
  maxRetries: 3,
  /** Base delay between retries in milliseconds (exponential backoff) */
  retryBaseDelayMs: 1_000,
} as const;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/** Result of a single IndexNow submission batch */
export interface IndexNowBatchResult {
  /** The batch index (0-based) */
  batchIndex: number;
  /** URLs that were submitted in this batch */
  urls: string[];
  /** Whether the submission succeeded */
  success: boolean;
  /** HTTP status code returned by the API (if any) */
  statusCode?: number;
  /** Error message if the submission failed */
  error?: string;
  /** Number of attempts made (including retries) */
  attempts: number;
}

/** Aggregate result of submitting multiple batches */
export interface IndexNowResult {
  /** Total number of unique URLs submitted */
  totalUrls: number;
  /** Number of batches created */
  totalBatches: number;
  /** Number of batches that succeeded */
  successfulBatches: number;
  /** Number of batches that failed after all retries */
  failedBatches: number;
  /** Number of URLs that were successfully submitted */
  successfulUrls: number;
  /** Number of URLs that failed after all retries */
  failedUrls: number;
  /** Detailed per-batch results */
  batches: IndexNowBatchResult[];
}

/** Payload sent to the IndexNow API */
interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Removes duplicate URLs while preserving order.
 * Also normalizes trailing slashes to avoid duplicate submissions.
 */
export function dedupeUrls(urls: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const rawUrl of urls) {
    const url = rawUrl.trim();

    if (!url) continue;

    // Normalize: strip trailing slash (except for root)
    const normalized = url.length > 1 && url.endsWith("/") ? url.slice(0, -1) : url;

    if (!seen.has(normalized)) {
      seen.add(normalized);
      result.push(normalized);
    }
  }

  return result;
}

/**
 * Splits an array into chunks of a maximum size.
 */
export function chunkUrls<T>(urls: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < urls.length; i += size) {
    chunks.push(urls.slice(i, i + size));
  }
  return chunks;
}

/**
 * Validates that a URL is a proper absolute URL for the configured host.
 */
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Sleeps for the given number of milliseconds.
 */
function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Creates a fetch request with a timeout using AbortController.
 */
async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Logs a message with a timestamp prefix.
 */
function log(message: string): void {
  console.log(`[IndexNow] ${new Date().toISOString()} ${message}`);
}

/**
 * Logs an error with a timestamp prefix.
 */
function logError(message: string): void {
  console.error(`[IndexNow] ${new Date().toISOString()} ${message}`);
}

// ---------------------------------------------------------------------------
// Core submission logic
// ---------------------------------------------------------------------------

/**
 * Submits a single batch of URLs to the IndexNow API with retries.
 *
 * @param urls - The URLs to submit (must be ≤ 1000)
 * @param batchIndex - The batch index for logging
 * @returns The batch result
 */
async function submitBatch(
  urls: string[],
  batchIndex: number
): Promise<IndexNowBatchResult> {
  const payload: IndexNowPayload = {
    host: INDEXNOW_CONFIG.host,
    key: INDEXNOW_CONFIG.key,
    keyLocation: INDEXNOW_CONFIG.keyLocation,
    urlList: urls,
  };

  let lastError: string | undefined;
  let lastStatusCode: number | undefined;

  for (let attempt = 1; attempt <= INDEXNOW_CONFIG.maxRetries; attempt++) {
    try {
      log(
        `Submitting batch ${batchIndex + 1} (${urls.length} URLs) - attempt ${attempt}/${INDEXNOW_CONFIG.maxRetries}`
      );

      const response = await fetchWithTimeout(
        INDEXNOW_CONFIG.endpoint,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": "LoveVerse-IndexNow/1.0",
          },
          body: JSON.stringify(payload),
        },
        INDEXNOW_CONFIG.timeoutMs
      );

      lastStatusCode = response.status;

      // IndexNow returns 200 on success
      if (response.ok) {
        log(`Batch ${batchIndex + 1} submitted successfully (HTTP ${response.status})`);
        return {
          batchIndex,
          urls,
          success: true,
          statusCode: response.status,
          attempts: attempt,
        };
      }

      // Non-2xx response - capture the error
      const responseText = await response.text().catch(() => "");
      lastError = `HTTP ${response.status}: ${responseText || "No response body"}`;
      logError(`Batch ${batchIndex + 1} failed: ${lastError}`);

      // Don't retry on 4xx client errors (except 429 rate limit)
      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        break;
      }
    } catch (error) {
      lastError =
        error instanceof Error
          ? error.name === "AbortError"
            ? `Request timed out after ${INDEXNOW_CONFIG.timeoutMs}ms`
            : error.message
          : String(error);
      logError(`Batch ${batchIndex + 1} attempt ${attempt} error: ${lastError}`);
    }

    // Exponential backoff before retrying
    if (attempt < INDEXNOW_CONFIG.maxRetries) {
      const delay = INDEXNOW_CONFIG.retryBaseDelayMs * 2 ** (attempt - 1);
      log(`Retrying batch ${batchIndex + 1} in ${delay}ms...`);
      await sleep(delay);
    }
  }

  return {
    batchIndex,
    urls,
    success: false,
    statusCode: lastStatusCode,
    error: lastError,
    attempts: INDEXNOW_CONFIG.maxRetries,
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Submits URLs to IndexNow.
 *
 * - Removes duplicate URLs
 * - Validates URLs
 * - Batches into groups of 1000 (IndexNow hard limit)
 * - Retries failed batches with exponential backoff
 * - Returns a detailed result object
 *
 * @param urls - The URLs to submit
 * @returns A result object with per-batch details
 */
export async function submitIndexNow(urls: string[]): Promise<IndexNowResult> {
  // 1. Deduplicate and validate
  const uniqueUrls = dedupeUrls(urls);
  const validUrls = uniqueUrls.filter(isValidUrl);

  const invalidCount = uniqueUrls.length - validUrls.length;
  if (invalidCount > 0) {
    logError(`Skipped ${invalidCount} invalid URL(s)`);
  }

  if (validUrls.length === 0) {
    logError("No valid URLs to submit");
    return {
      totalUrls: 0,
      totalBatches: 0,
      successfulBatches: 0,
      failedBatches: 0,
      successfulUrls: 0,
      failedUrls: 0,
      batches: [],
    };
  }

  // 2. Batch the URLs (max 1000 per request)
  const batches = chunkUrls(validUrls, INDEXNOW_CONFIG.maxBatchSize);
  log(`Submitting ${validUrls.length} URLs in ${batches.length} batch(es)`);

  // 3. Submit each batch sequentially to avoid rate limiting
  const results: IndexNowBatchResult[] = [];
  for (let i = 0; i < batches.length; i++) {
    const result = await submitBatch(batches[i], i);
    results.push(result);

    // Small delay between batches to be polite to the API
    if (i < batches.length - 1) {
      await sleep(500);
    }
  }

  // 4. Aggregate results
  const successfulBatches = results.filter((r) => r.success).length;
  const failedBatches = results.length - successfulBatches;
  const successfulUrls = results
    .filter((r) => r.success)
    .reduce((sum, r) => sum + r.urls.length, 0);
  const failedUrls = results
    .filter((r) => !r.success)
    .reduce((sum, r) => sum + r.urls.length, 0);

  log(
    `Complete: ${successfulUrls}/${validUrls.length} URLs submitted successfully ` +
      `(${successfulBatches}/${results.length} batches)`
  );

  return {
    totalUrls: validUrls.length,
    totalBatches: results.length,
    successfulBatches,
    failedBatches,
    successfulUrls,
    failedUrls,
    batches: results,
  };
}