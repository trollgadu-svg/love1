import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = process.env.HOME_AUDIT_ORIGIN || "http://localhost:3100";
const examples = [
  { slug: "golden-birthday", occasion: "birthday", name: "A little more sunshine" },
  { slug: "sunday-kind-of-love", occasion: "anniversary", name: "A Sunday kind of love" },
  { slug: "under-the-same-sky", occasion: "proposal", name: "Under the same sky" },
];
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 1000 } });
  await context.addInitScript(() => localStorage.setItem("loveverse-analytics-consent-v1", "declined"));
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await mkdir("docs/seo/previews", { recursive: true });
  const results = [];
  for (const example of examples) {
    console.log(`Checking ${example.slug}`);
    const path = `/create-surprise-page/examples/${example.slug}`;
    const response = await page.goto(origin + path, { waitUntil: "networkidle", timeout: 180000 });
    assert.equal(response.status(), 200);
    assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.myloveverse.com" + path);
    assert.equal(await page.getByRole("navigation", { name: "Homepage navigation", exact: true }).count(), 0);
    assert.equal(await page.locator("footer").count(), 0, "recipient preview has no marketing footer");
    assert(await page.getByText(/Fictional sample story/).isVisible());
    await page.locator("details summary").click();
    assert.equal(await page.locator("details[open]").count(), 1);
    if (example.occasion === "birthday") {
      await page.getByRole("button", { name: "Make my wish", exact: true }).click();
      assert(await page.getByText("Your wish is safe with you.").isVisible());
      await page.getByRole("button", { name: "Make another wish" }).click();
      assert(await page.getByRole("button", { name: "Make my wish", exact: true }).isVisible());
    } else if (example.occasion === "anniversary") {
      const buttons = page.getByRole("group", { name: "Choose a story chapter" }).getByRole("button");
      for (let i = 0; i < 3; i++) { await buttons.nth(i).click(); await page.waitForFunction(element => element.getAttribute("aria-pressed") === "true", await buttons.nth(i).elementHandle()); }
      const note = page.getByRole("button", { name: /Your coffee order/ });
      await note.click();
      assert.equal(await note.getAttribute("aria-expanded"), "true");
      assert(await note.getByText(/Oat milk, no sugar/).isVisible());
    } else {
      const buttons = page.getByRole("group", { name: "Choose a memory star" }).getByRole("button");
      for (let i = 0; i < 3; i++) { await buttons.nth(i).click(); await page.waitForFunction(element => element.getAttribute("aria-pressed") === "true", await buttons.nth(i).elementHandle()); }
      await page.getByRole("button", { name: "Open my question" }).click();
      const question = page.getByRole("heading", { name: "Will you marry me?" });
      await question.waitFor({ state: "visible" });
      await page.waitForFunction(element => document.activeElement === element, await question.elementHandle());
      await page.getByRole("button", { name: "I’d love that" }).click();
      assert.match(await page.getByRole("status").innerText(), /next chapter/);
      await page.getByRole("button", { name: "Let’s talk about it" }).click();
      assert.match(await page.getByRole("status").innerText(), /honest conversation/);
      await page.getByRole("button", { name: "Replay the reveal" }).click();
      await page.getByRole("button", { name: "Open my question" }).waitFor({ state: "visible" });
      await page.waitForFunction(element => document.activeElement === element, await page.getByRole("button", { name: "Open my question" }).elementHandle());
      await page.getByRole("button", { name: "Open my question" }).click();
    }
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${example.slug} document at ${width}`);
      const spill = await page.locator("#main-content h1,#main-content h2,#main-content h3,#main-content button,#main-content a,#main-content article").evaluateAll(elements => elements.filter(element => { const box = element.getBoundingClientRect(); return box.width > 0 && (box.left < -2 || box.right > innerWidth + 2); }).map(element => element.textContent.slice(0, 80)));
      assert.deepEqual(spill, [], `${example.slug} content at ${width}`);
    }
    for (const [label, width] of [["desktop", 1440], ["mobile", 390]]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.evaluate(() => window.scrollTo(0, 0));
      // Visit every image so native lazy loading also runs for off-screen chapters.
      for (const image of await page.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(element => element.decode());
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `docs/seo/previews/${example.slug}-${label}.png`, fullPage: true });
    }
    console.log(`${example.slug}: interactions, four widths and screenshots passed`);
    await page.getByRole("link", { name: "Request this surprise style" }).click();
    await page.waitForFunction(occasion => document.querySelector('[name="occasion"]')?.value === occasion, example.occasion);
    assert(await page.getByText(`Example style: ${example.name}.`, { exact: false }).isVisible());
    await page.getByLabel("Requested reveal date").fill("2027-05-17");
    await page.getByLabel("Recipient's time zone").fill("USA — America/New_York");
    await page.getByRole("button", { name: "Prepare my enquiry" }).click();
    const href = await page.getByRole("link", { name: "Open email draft" }).getAttribute("href");
    const brief = new URL(href).searchParams.get("body");
    assert(brief.includes(`Example style: ${example.name}`));
    assert(brief.includes(`Page: https://www.myloveverse.com${path}`));
    assert(brief.includes(`Occasion: ${example.occasion}`));
    results.push({ example: example.slug, viewports: [1440, 768, 390, 320], interactions: "passed", draft: "style, occasion and original source retained; no email sent" });
  }
  const missing = await context.request.get(origin + "/create-surprise-page/examples/not-a-template", { timeout: 180000 });
  assert.equal(missing.status(), 404);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ status: "passed", results, invalidTemplate: 404, runtimeErrors: errors }, null, 2));
} finally { await browser.close(); }

