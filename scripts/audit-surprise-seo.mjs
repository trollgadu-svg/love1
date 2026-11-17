import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.SURPRISE_AUDIT_ORIGIN || "http://localhost:3100";
const paths = [
  "/create-surprise-page", "/birthday-surprise", "/anniversary-surprise",
  "/proposal-surprise", "/contact-us-surprise", "/contact",
  "/gifts/romantic-surprise-box-ideas", "/proposal-ideas/surprise-proposals",
  "/proposal-ideas/airport-surprise-proposal", "/proposal-ideas/cafe-surprise-proposal",
  "/proposal-ideas/surprise-ring-box-proposal",
];
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  await context.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  const results = [];
  let birthdayPlanHref;
  for (const path of paths) {
    const response = await context.request.get(origin + path);
    assert.equal(response.status(), 200, path);
    const html = await response.text();
    const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/u)?.[1];
    assert.equal(canonical, "https://www.myloveverse.com" + path, path);
    assert.equal((html.match(/<h1[\s>]/gu) || []).length, 1, `${path}: one H1`);
    assert(!/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/u.test(html), `${path}: indexable`);
    const title = html.match(/<title>(.*?)<\/title>/su)?.[1];
    assert(title, `${path}: title`);
    const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gsu)].map(match => JSON.parse(match[1]));
    const service = schema.find(item => item["@type"] === "Service");
    if (paths.indexOf(path) < 4) {
      assert(service, `${path}: service schema`);
      const offers = service.hasOfferCatalog?.itemListElement || [service.offers];
      assert(offers.some(offer => offer.price === 399 && offer.priceCurrency === "INR"), `${path}: approved INR starting price`);
      for (const oldPrice of ["₹999", "₹2,499", "₹4,999", "$9.99", "$19.99", "$39.99"]) assert(!html.includes(oldPrice), `${path}: stale ${oldPrice}`);
      for (const value of ["US $4.24", "US $8.50", "US $12.76"]) assert(html.replaceAll("<!-- -->", "").includes(value), `${path}: ${value}`);
      const hrefs = [...html.matchAll(/href="([^"\s]+)"/gu)].map(match => match[1].replaceAll("&amp;", "&"));
      const plans = hrefs.filter(href => href.startsWith("/contact?") && href.includes("plan="));
      assert.equal(plans.length, path === "/birthday-surprise" ? 3 : 4, `${path}: each package has an enquiry`);
      if (path === "/birthday-surprise") birthdayPlanHref = plans.find(href => href.includes("plan=Premium"));
    }
    results.push({ path, status: response.status(), canonical, title });
  }

  // Validate the actual hydrated enquiry flow without sending an email.
  await context.addInitScript(() => localStorage.setItem("loveverse-analytics-consent-v1", "declined"));
  assert(birthdayPlanHref);
  await page.goto(origin + birthdayPlanHref, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector('[name="plan"]')?.value === "Premium");
  assert.equal(await page.locator('[name="occasion"]').inputValue(), "birthday");
  assert.equal(await page.locator('form').evaluate(form => form.checkValidity()), false, "empty required fields block preparation");
  await page.getByLabel("Requested reveal date").fill("2026-12-25");
  await page.getByLabel("Recipient's time zone").fill("New York (Eastern)");
  await page.getByLabel("What would you like to create?").fill("A birthday page with three shared memories.");
  await page.getByRole("button", { name: "Prepare my enquiry" }).click();
  const emailLink = page.getByRole("link", { name: "Open email draft" });
  const href = await emailLink.getAttribute("href");
  assert(href?.startsWith("mailto:loveverse.support@gmail.com?"));
  const email = new URL(href);
  const body = email.searchParams.get("body");
  for (const expected of ["birthday", "Premium (INR 799)", "2026-12-25", "New York (Eastern)", "three shared memories", "/birthday-surprise"]) assert(body?.includes(expected), expected);
  assert(await page.getByText("Nothing has been sent yet.", { exact: false }).isVisible());
  await emailLink.evaluate(element => element.addEventListener("click", event => event.preventDefault()));
  await page.evaluate(() => {
    window.__enquiryEvents = [];
    window.gtag = (...args) => window.__enquiryEvents.push(args);
  });
  await emailLink.click();
  assert.equal(await page.evaluate(() => window.__enquiryEvents.length), 0, "declined consent sends no enquiry event");
  await page.evaluate(() => localStorage.setItem("loveverse-analytics-consent-v1", "accepted"));
  await emailLink.click();
  const events = await page.evaluate(() => window.__enquiryEvents);
  assert.deepEqual(events, [["event", "surprise_enquiry_email_opened", { source: "birthday-surprise" }]], "email intent contains no personal data");
  await page.getByLabel("What would you like to create?").fill("Updated brief for the birthday page.");
  assert.equal(await page.getByRole("link", { name: "Open email draft" }).count(), 0, "changing inputs clears an outdated draft");
  await page.getByRole("button", { name: "Prepare my enquiry" }).click();
  const updatedHref = await emailLink.getAttribute("href");
  assert(new URL(updatedHref).searchParams.get("body").includes("Updated brief"));
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true, "mobile has no horizontal overflow");
  await page.setViewportSize({ width: 1440, height: 1000 });
  assert(await emailLink.isVisible(), "desktop enquiry remains available");
  const noJsContext = await browser.newContext({ javaScriptEnabled: false });
  await noJsContext.route("**/*", route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(origin + "/contact#surprise-enquiry", { waitUntil: "domcontentloaded" });
  assert(await noJsPage.locator('#surprise-enquiry button[type="submit"]').isDisabled(), "fallback cannot submit private fields into a URL");
  assert(await noJsPage.locator('#surprise-enquiry noscript a[href="mailto:loveverse.support@gmail.com"]').isVisible(), "direct email works without JavaScript");
  console.log(JSON.stringify({ routes: results, enquiry: { prefill: "pass", requiredFields: "pass", emailDraft: "pass", draftRefresh: "pass", consent: "pass", personalDataExcludedFromAnalytics: "pass", mobile: "pass", desktop: "pass", noJavaScriptFallback: "pass", emailsSent: 0 } }, null, 2));
} finally {
  await browser.close();
}
