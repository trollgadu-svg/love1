import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const origin = process.env.HOME_AUDIT_ORIGIN || "http://localhost:3100";
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
  await context.addInitScript(() => localStorage.setItem("loveverse-analytics-consent-v1", "declined"));
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const response = await page.goto(origin, { waitUntil: "networkidle", timeout: 180000 });
  assert.equal(response.status(), 200);
  assert.match(await page.title(), /Digital Surprises.*LoveVerse/);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.myloveverse.com");
  assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
  assert.match(await page.getByRole("heading", { level: 1 }).innerText(), /Digital surprises/);
  assert.equal(await page.locator("#home-title").evaluate(element => getComputedStyle(element).color), "rgb(9, 18, 44)", "homepage headings match the original navy");
  const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts => scripts.flatMap(script => { const data = JSON.parse(script.textContent); return data["@graph"] || [data]; }));
  const service = schema.find(item => item["@type"] === "Service");
  assert.deepEqual(service.hasOfferCatalog.itemListElement.map(item => item.price), [399, 799, 1199]);
  const faq = schema.find(item => item["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, await page.locator("#surprise-faq details").count());
  for (const item of faq.mainEntity) assert(await page.locator("#surprise-faq").textContent().then(text => text.includes(item.acceptedAnswer.text)));
  assert.equal(await page.locator('#main-content a[href="/relationship-advice"], #main-content a[href="/quotes"], #main-content a[href="/travel"], #main-content a[href="/love-tools"]').count(), 0);
  const artworkSources = await page.locator("#main-content img").evaluateAll(images => images.map(image => image.getAttribute("src")));
  assert(artworkSources.length >= 6 && artworkSources.every(src => src.includes("-art.webp") || src.includes("surprise-examples")), "homepage uses only the original generated images");
  assert.equal(await page.locator('#complete-examples article').count(), 3);
  for (const name of ["Anvash", "Amani", "Mahesh"]) assert(await page.getByRole("heading", { name, exact: true }).isVisible());

  await page.getByRole("button", { name: "Anniversary", exact: true }).click();
  assert(await page.getByRole("heading", { name: "Another year. Still you." }).isVisible());
  await page.getByRole("button", { name: "Open your little surprise" }).click();
  assert(await page.getByRole("region", { name: "Sample personal letter" }).isVisible());
  await page.getByRole("link", { name: "Explore this experience" }).getAttribute("href").then(href => assert.equal(href, "/create-surprise-page/examples/sunday-kind-of-love"));
  await page.getByRole("button", { name: "Close the letter" }).click();
  await page.getByRole("button", { name: "Proposal", exact: true }).click();
  assert(await page.getByRole("heading", { name: "My favorite future is you." }).isVisible());
  await page.getByRole("button", { name: "Birthday", exact: true }).click();
  await page.locator("#surprise-faq summary").first().click();
  assert(await page.locator("#surprise-faq details").first().getAttribute("open") !== null);

  const viewportChecks = [];
  for (const width of [1920, 1440, 1024, 768, 640, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.evaluate(() => window.scrollTo(0, 0));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, `no document overflow at ${width}`);
    const spill = await page.locator('#main-content h1, #main-content h2, #main-content h3, #main-content article, #main-content a, header').evaluateAll(elements => elements.filter(element => { const box = element.getBoundingClientRect(); return box.width > 0 && (box.left < -2 || box.right > innerWidth + 2); }).map(element => element.textContent.slice(0, 80)));
    assert.deepEqual(spill, [], `content stays in view at ${width}`);
    const section = await page.locator("#experiences").evaluate(element => { const box = element.getBoundingClientRect(); return { left: box.left, width: box.width, gutter: parseFloat(getComputedStyle(element).paddingLeft) }; });
    assert(Math.abs(section.left) < 1 && Math.abs(section.width - width) < 1, `section fills viewport at ${width}`);
    assert(section.gutter >= 12 && section.gutter <= 40, `consistent side padding at ${width}`);
    const galleryGutter = await page.locator("#complete-examples > div").evaluate(element => parseFloat(getComputedStyle(element).paddingLeft));
    assert(Math.abs(galleryGutter - section.gutter) < 1, `gallery aligns with homepage at ${width}`);
    const looseSections = await page.locator("#main-content > div > section").evaluateAll(elements => elements.filter(element => { const style = getComputedStyle(element); return parseFloat(style.paddingTop) > 44 || parseFloat(style.paddingBottom) > 44; }).map(element => element.id || element.getAttribute("aria-labelledby")));
    assert.deepEqual(looseSections, [], `section spacing stays compact at ${width}`);
    if (width > 900) {
      const topGap = await page.locator("#preview").evaluate(element => element.getBoundingClientRect().top - document.querySelector("header").getBoundingClientRect().bottom);
      assert(topGap >= 0 && topGap <= 24, `right preview sits close to header at ${width}`);
    }
    const exampleLink = page.getByRole("link", { name: "Open the complete example", exact: true });
    await exampleLink.scrollIntoViewIfNeeded();
    assert(await exampleLink.evaluate(element => { const box = element.getBoundingClientRect(); return box.height >= 40 && getComputedStyle(element).textDecorationLine === "none" && document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest("a") === element; }), `example button is clear and clickable at ${width}`);
    viewportChecks.push({ width, overflow: false });
  }
  assert.equal(await page.locator('header img[alt="LoveVerse"]').count(), 1, "homepage uses original logo and navigation");
  assert.equal(await page.locator("footer").getByRole("heading", { name: "LoveVerse", exact: true }).count(), 1, "homepage uses original footer");
  const menu = page.getByRole("button", { name: "Open menu", exact: true });
  await menu.click();
  const navigation = page.getByRole("dialog", { name: "Site navigation" });
  await navigation.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await navigation.waitFor({ state: "hidden" });
  await menu.click();
  await navigation.getByRole("button", { name: "Close navigation menu" }).click();
  await navigation.waitFor({ state: "hidden" });

  await mkdir("docs/seo/previews", { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: "docs/seo/previews/digital-surprises-home-desktop.png" });
  await page.setViewportSize({ width: 390, height: 1000 });
  await page.screenshot({ path: "docs/seo/previews/digital-surprises-home-mobile.png" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: "docs/seo/previews/digital-surprises-home-full-desktop.png", fullPage: true });

  await page.getByRole("link", { name: "Open the complete example", exact: true }).click();
  await page.waitForURL("**/create-surprise-page/examples/golden-birthday");
  await page.locator("#example-title").waitFor({ state: "visible" });
  assert.match(await page.locator("#example-title").innerText(), /The world got/);
  await page.goto(origin, { waitUntil: "networkidle", timeout: 180000 });

  const enquiry = page.getByRole("link", { name: "Enquire about Premium" });
  const href = await enquiry.getAttribute("href");
  assert(href.includes("source=home") && href.includes("plan=Premium"));
  await enquiry.click();
  await page.waitForFunction(() => document.querySelector('[name="plan"]')?.value === "Premium");
  await page.getByLabel("Requested reveal date").fill("2026-12-25");
  await page.getByLabel("Recipient's time zone").fill("India (IST)");
  await page.getByRole("button", { name: "Prepare my enquiry" }).click();
  const emailHref = await page.getByRole("link", { name: "Open email draft" }).getAttribute("href");
  const brief = new URL(emailHref).searchParams.get("body");
  assert(brief.includes("Premium (INR 799)"));
  assert(brief.includes("Page: https://www.myloveverse.com/"));
  assert(!brief.includes("myloveverse.com/home"));
  assert(!await page.getByRole("navigation", { name: "Homepage navigation", exact: true }).count(), "other routes retain original navigation");

  const relatedRoutes = process.env.HOME_AUDIT_SKIP_RELATED === "1" ? "not checked" : "passed";
  if (relatedRoutes === "passed") for (const path of ["/birthday-surprise", "/anniversary-surprise", "/proposal-surprise", "/create-surprise-page", "/sitemap"]) assert.equal((await context.request.get(origin + path, { timeout: 180000 })).status(), 200, path);
  assert.deepEqual(errors, [], "no client runtime errors");
  console.log(JSON.stringify({ status: "passed", viewportChecks, preview: "interactive", artwork: "original generated images only", faq: "matches schema", prices: [399, 799, 1199], enquiry: "Premium prefilled; root source correct; no email sent", relatedRoutes, runtimeErrors: errors }, null, 2));
} finally { await browser.close(); }
