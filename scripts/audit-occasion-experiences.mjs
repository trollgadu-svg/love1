import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const origin = process.env.HOME_AUDIT_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const results = [];
try {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 1000 } });
  await context.addInitScript(() => localStorage.setItem("loveverse-analytics-consent-v1", "declined"));
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await mkdir("docs/seo/previews", { recursive: true });
  for (const occasion of ["birthday", "anniversary", "proposal"]) {
    console.log(`Checking ${occasion} surprise`);
    const response = await page.goto(`${origin}/${occasion}-surprise`, { waitUntil: "networkidle", timeout: 240000 });
    assert.equal(response.status(), 200);
    assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://www.myloveverse.com/${occasion}-surprise`);
    assert(!/noindex/.test(await page.locator('meta[name="robots"]').getAttribute("content")));
    assert.equal(await page.locator("main").count(), 1);
    await page.waitForFunction(id => Object.keys(document.getElementById(id) || {}).some(key => key.startsWith("__reactProps$")), `${occasion}-demo-name`);
    const experience = page.getByRole("region", { name: new RegExp(`${occasion === "proposal" ? "Love proposal" : occasion} surprise websites`, "i") });
    const chapters = experience.getByRole("navigation", { name: `${occasion} surprise chapters` }).getByRole("button");
    assert.equal(await chapters.count(), 5);
    await experience.getByLabel("Imagine it with their name").fill("Jamie");
    await experience.getByText(/FOR Jamie/i).waitFor({ state: "visible" });
    await experience.getByRole("button", { name: "Open your surprise", exact: true }).click();
    assert.equal(await chapters.nth(1).getAttribute("aria-current"), "step");
    await experience.getByRole("button", { name: "Memory 02", exact: true }).click();
    assert.equal(await experience.getByRole("button", { name: "Memory 02", exact: true }).getAttribute("aria-pressed"), "true");
    const memoryImage = experience.locator("figure img");
    await memoryImage.evaluate(image => image.decode());
    assert(await memoryImage.evaluate(image => image.naturalWidth > 0));
    await chapters.nth(2).click();
    const video = experience.locator("video");
    await video.evaluate(async element => { await element.play(); });
    await page.waitForFunction(element => element.currentTime > 1 && element.videoWidth > 0, await video.elementHandle(), { timeout: 20000 });
    const duration = await video.evaluate(element => { element.pause(); return element.duration; });
    assert(duration > 11 && duration < 15, `${occasion} film duration ${duration}`);
    await experience.getByText("Read the film", { exact: true }).click();
    assert(await experience.locator("details[open] p").isVisible());
    await chapters.nth(3).click();
    await experience.getByRole("button", { name: "Unfold the letter" }).click();
    const letter = experience.getByRole("article", { name: "Personal sample letter" });
    assert(await letter.isVisible());
    assert.match(await letter.innerText(), /Dear Jamie/);
    await page.waitForFunction(element => document.activeElement === element, await letter.elementHandle());
    await chapters.nth(4).click();
    if (occasion === "birthday") {
      await experience.getByRole("button", { name: "Make my wish", exact: true }).click();
      assert.match(await experience.getByRole("status").innerText(), /wish is safe/);
      await experience.getByRole("button", { name: "Light the candle again" }).click();
      assert(await experience.getByRole("button", { name: "Make my wish", exact: true }).isVisible());
    } else if (occasion === "anniversary") {
      for (let i = 0; i < 3; i++) {
        const note = experience.getByRole("button", { name: new RegExp(`Promise 0${i + 1}`) });
        await note.click();
        assert.equal(await note.getAttribute("aria-expanded"), "true");
      }
    } else {
      await experience.getByRole("button", { name: "Reveal the question" }).click();
      assert(await experience.getByText(/will you marry me/).isVisible());
      await experience.getByRole("button", { name: "I'd love to", exact: true }).click();
      assert.match(await experience.getByRole("status").innerText(), /beautiful beginning/);
      await experience.getByRole("button", { name: "Let's talk", exact: true }).click();
      assert.match(await experience.getByRole("status").innerText(), /honest conversation/);
      await experience.getByRole("button", { name: "A first date", exact: true }).click();
      await experience.getByRole("button", { name: "Reveal the question" }).click();
      assert(await experience.getByText(/would you go on a date with me/).isVisible());
    }
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      for (let step = 0; step < 5; step++) {
        await chapters.nth(step).click();
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${occasion} page overflow at ${width}`);
        const clipped = await experience.locator("h1,h2,h3,button,input,a,video").evaluateAll(elements => elements.filter(element => { const box = element.getBoundingClientRect(); return box.width > 0 && (box.left < -1 || box.right > innerWidth + 1); }).map(element => element.textContent.slice(0, 80)));
        assert.deepEqual(clipped, [], `${occasion} step ${step} overflow at ${width}`);
      }
    }
    for (const [label, width] of [["desktop", 1440], ["mobile", 390]]) {
      await page.setViewportSize({ width, height: 1000 });
      await experience.getByRole("button", { name: "Restart", exact: true }).click();
      await page.waitForFunction(element => element.getAttribute("aria-current") === "step", await chapters.nth(0).elementHandle());
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `docs/seo/previews/${occasion}-experience-${label}.png`, fullPage: false });
      if (width === 1440) await experience.screenshot({ path: `docs/seo/previews/${occasion}-experience-${label}-section.png` });
      else {
        await experience.locator('[aria-label$="surprise chapters"]').evaluate(element => element.parentElement.scrollIntoView({ block: "start", behavior: "instant" }));
        await page.screenshot({ path: `docs/seo/previews/${occasion}-experience-mobile-demo.png` });
      }
    }
    const brokenAnchors = await page.locator('#main-content a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute("href")).filter(href => href.length > 1 && !document.getElementById(decodeURIComponent(href.slice(1)))));
    assert.deepEqual(brokenAnchors, [], `${occasion} missing in-page targets`);
    const enquiry = new URL(await experience.getByRole("link", { name: "Make their surprise", exact: true }).getAttribute("href"), origin);
    assert.equal(enquiry.searchParams.get("occasion"), occasion);
    assert.equal(enquiry.searchParams.get("source"), `${occasion}-surprise`);
    assert(enquiry.searchParams.get("template"));
    results.push({ occasion, filmDuration: duration, widths: [1440, 1024, 768, 390, 320], chapters: 5, enquiry: enquiry.pathname + enquiry.search });
    console.log(`${occasion}: all five chapters, video playback, personalization, finale, five widths and enquiry passed`);
  }
  assert.deepEqual(errors, [], "runtime errors");
  await writeFile("docs/seo/previews/occasion-experiences-audit.json", JSON.stringify({ results, runtimeErrors: errors }, null, 2));
} finally { await browser.close(); }
