import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.env.HOME_AUDIT_ORIGIN || "http://localhost:3000";
const browser = await chromium.launch({
  headless: true,
  args: ["--host-resolver-rules=MAP fonts.googleapis.com ~NOTFOUND, MAP fonts.gstatic.com ~NOTFOUND, MAP www.googletagmanager.com ~NOTFOUND"],
});
try {
  // Keep browser HTTP caching enabled: request routing would disable it and hide
  // the stale development bundle problem this check is intended to catch.
  const context = await browser.newContext();
  await context.addInitScript(() => localStorage.setItem("loveverse-analytics-consent-v1", "declined"));
  const page = await context.newPage();
  const errors = [];
  const scripts = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    const url = new URL(response.url());
    if (url.origin === origin && url.pathname.startsWith("/_next/static/") && url.pathname.endsWith(".js")) {
      scripts.push({ path: url.pathname, status: response.status(), cache: response.headers()["cache-control"] || "" });
    }
  });
  for (const occasion of ["birthday", "anniversary", "proposal", "birthday"]) {
    const response = await page.goto(`${origin}/${occasion}-surprise`, { waitUntil: "domcontentloaded", timeout: 180000 });
    assert.equal(response.status(), 200);
    await page.waitForFunction(id => Object.keys(document.getElementById(id) || {}).some(key => key.startsWith("__reactProps$")), `${occasion}-demo-name`, { timeout: 60000 });
    const open = page.getByRole("button", { name: "Open your surprise", exact: true });
    await open.click({ timeout: 60000 });
    await page.getByRole("button", { name: "Memory 02", exact: true }).waitFor();
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(id => Object.keys(document.getElementById(id) || {}).some(key => key.startsWith("__reactProps$")), `${occasion}-demo-name`, { timeout: 60000 });
    await open.click({ timeout: 60000 });
    await page.getByRole("button", { name: "Memory 02", exact: true }).waitFor();
    console.log(`${occasion}: component loads and responds after navigation and reload`);
  }
  assert(scripts.some(script => script.path.includes("birthday-surprise")));
  for (const script of scripts) {
    assert.equal(script.status, 200, script.path);
    assert.match(script.cache, /no-store/, `${script.path} must not retain a stale development module`);
  }
  assert.deepEqual(errors, [], "client runtime errors");
  console.log(`${scripts.length} development JavaScript responses use no-store; no client runtime errors.`);
} finally { await browser.close(); }
