/**
 * IndexNow Submission Script
 *
 * Reads sitemap.xml, extracts all URLs, and submits them to IndexNow.
 *
 * Usage:
 *   npm run indexnow
 *
 * The script:
 *   - Reads sitemap.xml from the production domain
 *   - Extracts every URL
 *   - Submits all URLs to IndexNow in batches of 1000
 *   - Displays progress
 *   - Displays success count
 *   - Displays failed count
 *   - Retries failed batches
 */

import { submitIndexNow, INDEXNOW_CONFIG } from "../src/lib/indexnow";

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const SITEMAP_URL = "https://www.myloveverse.com/sitemap.xml";
const MAX_RETRIES = 3;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Fetches the sitemap XML from the production domain.
 */
async function fetchSitemap(): Promise<string> {
  const response = await fetch(SITEMAP_URL, {
    headers: {
      "User-Agent": "LoveVerse-IndexNow/1.0",
    },
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${response.status}`);
  }

  return response.text();
}

/**
 * Extracts all URLs from sitemap XML.
 */
function extractUrls(xml: string): string[] {
  const urlRegex = /<loc>\s*([^<]+?)\s*<\/loc>/g;
  const urls: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = urlRegex.exec(xml)) !== null) {
    urls.push(match[1].trim());
  }

  return urls;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  console.log("==========================================");
  console.log("IndexNow Submission Script");
  console.log("==========================================");
  console.log(`Host: ${INDEXNOW_CONFIG.host}`);
  console.log(`Key: ${INDEXNOW_CONFIG.key}`);
  console.log(`Key Location: ${INDEXNOW_CONFIG.keyLocation}`);
  console.log(`Sitemap: ${SITEMAP_URL}`);
  console.log("");

  try {
    // 1. Fetch and parse sitemap
    console.log("Fetching sitemap...");
    const xml = await fetchSitemap();
    const urls = extractUrls(xml);

    if (urls.length === 0) {
      console.error("ERROR: No URLs found in sitemap.");
      process.exit(1);
    }

    console.log(`Found ${urls.length} URLs in sitemap.`);
    console.log("");

    // 2. Submit all URLs
    console.log("Submitting URLs to IndexNow...");
    console.log("");

    const result = await submitIndexNow(urls);

    // 3. Display results
    console.log("");
    console.log("==========================================");
    console.log("Submission Results");
    console.log("==========================================");
    console.log(`Total URLs: ${result.totalUrls}`);
    console.log(`Total Batches: ${result.totalBatches}`);
    console.log(`Successful Batches: ${result.successfulBatches}`);
    console.log(`Failed Batches: ${result.failedBatches}`);
    console.log(`Successful URLs: ${result.successfulUrls}`);
    console.log(`Failed URLs: ${result.failedUrls}`);
    console.log("");

    // 4. Retry failed batches
    const failedBatches = result.batches.filter((b) => !b.success);
    if (failedBatches.length > 0) {
      console.log(`Retrying ${failedBatches.length} failed batch(es)...`);
      console.log("");

      for (let retry = 1; retry <= MAX_RETRIES; retry++) {
        const failedUrls = failedBatches.flatMap((b) => b.urls);
        console.log(`Retry attempt ${retry}/${MAX_RETRIES} (${failedUrls.length} URLs)...`);

        const retryResult = await submitIndexNow(failedUrls);

        const stillFailed = retryResult.batches.filter((b) => !b.success);
        console.log(
          `  Retry ${retry}: ${retryResult.successfulUrls} succeeded, ` +
            `${retryResult.failedUrls} failed`
        );

        if (stillFailed.length === 0) {
          console.log("All URLs submitted successfully after retry!");
          break;
        }

        if (retry < MAX_RETRIES) {
          const delay = 2_000 * 2 ** (retry - 1);
          console.log(`  Waiting ${delay}ms before next retry...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }

    // 5. Final summary
    console.log("");
    console.log("==========================================");
    console.log("Final Summary");
    console.log("==========================================");

    const allBatches = result.batches;
    const finalSuccess = allBatches.filter((b) => b.success).length;
    const finalFail = allBatches.length - finalSuccess;

    if (finalFail === 0) {
      console.log("✅ All URLs submitted successfully!");
    } else {
      console.log(`⚠️  ${finalFail} batch(es) failed after all retries.`);
      console.log("Check the error messages above for details.");
    }

    console.log("");
    console.log("Done.");
  } catch (error) {
    console.error("");
    console.error("ERROR: Submission failed.");
    console.error(
      error instanceof Error ? error.message : String(error)
    );
    process.exit(1);
  }
}

// Run the script
main();