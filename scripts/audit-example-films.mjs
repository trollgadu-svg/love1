import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.HOME_AUDIT_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 390, height: 1000 } });
  await context.addInitScript(() => localStorage.setItem("loveverse-analytics-consent-v1", "declined"));
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push({ url: page.url(), message: error.message, stack: error.stack }));
  for (const [occasion, slug] of [["birthday", "golden-birthday"], ["anniversary", "sunday-kind-of-love"], ["proposal", "under-the-same-sky"]]) {
    await page.goto(`${origin}/${occasion}-surprise`, { waitUntil: "networkidle", timeout: 180000 });
    // Let React attach the SSR input's handlers before screenshot caret styling runs.
    await page.waitForFunction(id => Object.keys(document.getElementById(id) || {}).some(key => key.startsWith("__reactProps$")), `${occasion}-demo-name`);
    await page.getByRole("navigation", { name: `${occasion} surprise chapters` }).evaluate(element => element.parentElement.scrollIntoView({ block: "start", behavior: "instant" }));
    await page.screenshot({ path: `docs/seo/previews/${occasion}-experience-mobile-demo.png` });
    const response = await page.goto(`${origin}/create-surprise-page/examples/${slug}`, { waitUntil: "networkidle", timeout: 180000 });
    assert.equal(response.status(), 200);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator("h1").count(), 1);
    const video = page.locator("video");
    assert.equal(await video.count(), 1);
    await video.evaluate(async element => { await element.play(); });
    await page.waitForFunction(element => element.currentTime > .5 && element.videoWidth > 0, await video.elementHandle());
    await video.evaluate(element => element.pause());
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 1000 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await video.evaluate(element => element.closest("section").scrollIntoView({ block: "start", behavior: "instant" }));
      await page.screenshot({ path: `docs/seo/previews/${occasion}-example-film-${width}.png` });
    }
    console.log(`${slug}: film playback, noindex, heading and responsive layout passed`);
  }
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
