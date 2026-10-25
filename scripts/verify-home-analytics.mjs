import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.SITE_URL || 'http://localhost:3000';
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  // This deterministic frontend check verifies consent/configuration/coverage.
  // The real tag's delayed automatic history events were checked separately.
  // Stub the download so tests cannot send traffic to the live GA property.
  await context.route('https://www.googletagmanager.com/gtag/js?*', route => route.fulfill({
    contentType: 'application/javascript', body: '/* Analytics frontend integration test */',
  }));
  const page = await context.newPage();
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const tag = page.locator('script[src*="gtag/js"]');
  async function configured() {
    await page.waitForFunction(() => (window.dataLayer || []).some(c => c[0] === 'config'));
    assert.equal(await tag.count(), 1);
    const configs = await page.evaluate(() => (window.dataLayer || []).filter(c => c[0] === 'config').map(c => [c[1], c[2]]));
    assert.equal(configs.length, 1, 'Configure GA once per document');
    assert.equal(configs[0][0], 'G-EHG2B1TK40');
    assert.notEqual(configs[0][1].send_page_view, false, 'Preserve automatic page views');
    assert.equal(await page.evaluate(() => window['ga-disable-G-EHG2B1TK40']), false);
  }
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).waitFor();
  await configured();
  const desktop = await page.evaluate(() => ({
    heroPadding: getComputedStyle(document.querySelector('#main-content section')).paddingTop,
    mainCount: document.querySelectorAll('main').length,
    sectionPaddings: [...document.querySelectorAll('#main-content section')].filter(s => s.querySelector('h2')).map(s => ({ heading: s.querySelector('h2').textContent.slice(0, 35), padding: getComputedStyle(s).paddingBlock })),
  }));
  assert.equal(desktop.heroPadding, '48px');
  assert.equal(desktop.mainCount, 1);
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).click();
  await configured();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'docs/home-desktop.png' });
  await page.goto(`${base}/privacy-policy`, { waitUntil: "domcontentloaded", timeout: 180000 });
  await configured();
  console.log('PASS: Analytics configured once on the homepage and privacy page');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await configured();
  const mobile = await page.evaluate(() => ({
    heroPadding: getComputedStyle(document.querySelector('#main-content section')).paddingTop,
    width: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  assert.equal(mobile.heroPadding, '32px');
  assert.equal(mobile.scrollWidth, mobile.width);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'docs/home-mobile.png' });
  await page.goto(`${base}/quotes/anniversary-quotes`, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await configured();
  await page.getByRole('button', { name: 'Turn off analytics cookies', exact: true }).click();
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).waitFor();
  await configured();
  assert.equal(await page.evaluate(() => document.cookie.split(';').some(c => c.trim().startsWith('_ga'))), false);
  assert.equal(await page.evaluate(() => localStorage.getItem('loveverse-analytics-consent-v1')), 'declined');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).waitFor();
  await configured();
  console.log(JSON.stringify({ desktop, mobile, errors }, null, 2));
  assert.deepEqual(errors, []);
  console.log('PASS: frontend consent/revocation, deep landing, desktop/mobile spacing and overflow');
} finally {
  await browser.close();
}
