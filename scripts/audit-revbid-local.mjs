import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.REVBID_AUDIT_BASE || "http://127.0.0.1:3010";
const ids = [
  "revbid-mobile-3906",
  "revbid-square-16859",
  "revbid-square-16860",
  "revbid-leaderboard-12939",
];
const placementIds = {
  "revbid-mobile-3906": "revbid-mobile",
  "revbid-square-16859": "revbid-square",
  "revbid-square-16860": "revbid-square",
  "revbid-leaderboard-12939": "revbid-leaderboard",
};
const excluded = [
  "/", "/about", "/company", "/authors/loveverse-editorial-team",
  "/editorial-policy", "/affiliate-disclosure", "/contact",
  "/privacy-policy", "/terms-and-conditions", "/disclaimer", "/faq", "/sitemap",
];
const eligible = [
  "/quotes/romantic-love-quotes",
  "/love-stories/the-train-station-that-changed-my-life",
  "/love-games",
  "/proposal-ideas/beach-sunset-proposal",
  "/date-ideas",
];

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  // The supplied protocol-relative URL resolves to HTTP on this local HTTP server.
  // Remove only the local document CSP so the intercepted script can execute.
  await context.route(`${base}/**`, async (route) => {
    if (route.request().resourceType() !== "document") return route.continue();
    const response = await route.fetch();
    const headers = response.headers();
    delete headers["content-security-policy"];
    return route.fulfill({ response, headers });
  });
  // Prevent automated traffic from reaching RevBid auctions.
  await context.route("**/prebid.revbid.net/25006/revbid.js", (route) =>
    route.fulfill({ status: 200, contentType: "application/javascript", body: "window.__revBidAuditLoaded = true;" })
  );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  async function inspect(path, shouldShowAds) {
    await page.goto(`${base}${path}`, { waitUntil: "domcontentloaded" });
    await page.locator('script[src*="prebid.revbid.net/25006/revbid.js"]').waitFor({ state: "attached" });
    await page.waitForFunction(() => window.__revBidAuditLoaded === true);
    assert.equal(await page.locator('script[src*="prebid.revbid.net/25006/revbid.js"]').count(), 1, `${path}: script count`);
    assert.equal(await page.locator('head script[src*="prebid.revbid.net/25006/revbid.js"]').count(), 1, `${path}: script is not in head`);
    for (const id of ids) {
      const count = await page.locator(`#${id}`).count();
      assert.ok(count <= 1, `${path}: duplicate ${id}`);
      if (!shouldShowAds) assert.equal(count, 0, `${path}: excluded container ${id}`);
      if (count) assert.equal(await page.locator(`#${id}`).getAttribute("data-placement-id"), placementIds[id], `${path}: placement identifier ${id}`);
    }
    if (shouldShowAds) {
      assert.equal(await page.locator("#revbid-mobile-3906").count(), 1, `${path}: mobile slot`);
      assert.equal(await page.locator("#revbid-leaderboard-12939").count(), 1, `${path}: leaderboard slot`);
    }
  }

  for (const path of excluded) await inspect(path, false);
  for (const path of eligible) await inspect(path, true);
  for (const path of eligible.slice(0, 2).concat(eligible[3])) {
    await page.goto(`${base}${path}`, { waitUntil: "domcontentloaded" });
    assert.equal(await page.locator("#revbid-square-16859").count(), 1, `${path}: square 1`);
    assert.equal(await page.locator("#revbid-square-16860").count(), 1, `${path}: square 2`);
  }

  await page.goto(`${base}/quotes/romantic-love-quotes`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => { window.__revBidAuditSentinel = true; });
  await page.locator('a[href="/love-stories"]').first().evaluate((link) => link.click());
  await page.waitForURL("**/love-stories");
  assert.equal(await page.evaluate(() => window.__revBidAuditSentinel), true, "navigation was not client-side");
  assert.equal(await page.locator('script[src*="prebid.revbid.net/25006/revbid.js"]').count(), 1, "duplicate script after navigation");
  assert.equal(await page.locator("#revbid-mobile-3906").count(), 1, "missing mobile slot after navigation");
  await page.locator('a[href="/about"]').first().evaluate((link) => link.click());
  await page.waitForURL("**/about");
  for (const id of ids) assert.equal(await page.locator(`#${id}`).count(), 0, `excluded SPA navigation: ${id}`);
  assert.equal(await page.locator('script[src*="prebid.revbid.net/25006/revbid.js"]').count(), 1, "missing loader on excluded SPA route");
  await page.goBack();
  await page.waitForURL("**/love-stories");
  assert.equal(await page.locator("#revbid-mobile-3906").count(), 1, "missing mobile slot after returning to eligible route");
  assert.equal(await page.locator('script[src*="prebid.revbid.net/25006/revbid.js"]').count(), 1, "duplicate loader after return navigation");
  assert.deepEqual(errors, [], "page errors");

  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`${base}/quotes/romantic-love-quotes`, { waitUntil: "domcontentloaded" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    assert.equal(overflow, false, `horizontal overflow at ${width}px`);
    const mobileVisible = await page.locator("#revbid-mobile-3906").isVisible();
    const leaderboardVisible = await page.locator("#revbid-leaderboard-12939").isVisible();
    assert.equal(mobileVisible, width < 768, `mobile slot visibility at ${width}px`);
    assert.equal(leaderboardVisible, width >= 768, `leaderboard visibility at ${width}px`);
  }

  await browser.close();
  console.log("RevBid local audit passed: 12 exclusions, 5 eligible routes, SPA navigation, one loader, 3 viewports");
})().catch((error) => { console.error(error); process.exitCode = 1; });
