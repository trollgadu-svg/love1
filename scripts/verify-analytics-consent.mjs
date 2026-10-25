import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.env.SITE_URL || 'http://localhost:3000';
const realTag = process.env.REAL_GA === '1';
const browser = await chromium.launch();
try {
  const context = await browser.newContext();
  const hits = [];
  // No verification traffic reaches Google's collection endpoint.
  await context.route(/https:\/\/[^/]*google-analytics\.com\//, async route => {
    hits.push({ url: route.request().url(), body: route.request().postData() });
    await route.fulfill({ status: 204 });
  });
  if (!realTag) await context.route('https://www.googletagmanager.com/gtag/js?*', route => route.fulfill({ contentType: 'application/javascript', body: '/* consent integration test */' }));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const commands = () => page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command)));
  const cookieNames = () => page.evaluate(() => document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(n => n === '_ga' || n.startsWith('_ga_')));
  async function state(expected) {
    await page.waitForFunction(expected => {
      const commands = (window.dataLayer || []).filter(c => c[0] === 'consent');
      return commands.at(-1)?.[2]?.analytics_storage === expected;
    }, expected);
    const list = await commands();
    const configIndex = list.findIndex(c => c[0] === 'config');
    const defaultIndex = list.findIndex(c => c[0] === 'consent' && c[1] === 'default');
    assert.ok(defaultIndex >= 0 && defaultIndex < configIndex, 'Deny by default before GA config');
    assert.equal(list[defaultIndex][2].analytics_storage, 'denied');
    assert.equal(list.filter(c => c[0] === 'config').length, 1);
    for (const command of list.filter(c => c[0] === 'consent')) {
      for (const key of ['ad_storage', 'ad_user_data', 'ad_personalization']) {
        assert.notEqual(command[2][key], 'granted', 'Advertising must never be granted');
      }
    }
    assert.equal(await page.locator('script[src*="gtag/js"]').count(), 1);
  }
  await page.goto(`${base}/privacy-policy`, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await page.waitForFunction(() => (window.dataLayer || []).some(c => c[0] === 'config'));
  await state('denied');
  assert.deepEqual(await cookieNames(), []);
  if (realTag) {
    await page.waitForFunction(() => !!window.google_tag_manager?.['G-EHG2B1TK40'], null, { timeout: 60000 });
    const deadline = Date.now() + 30000;
    while (!hits.length && Date.now() < deadline) await page.waitForTimeout(250);
    assert.ok(hits.length, 'Real Google tag sends cookieless collection requests before acceptance');
    assert.deepEqual(await cookieNames(), []);
  }
  await page.getByRole('button', { name: 'Decline cookies', exact: true }).click();
  await state('denied');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => (window.dataLayer || []).some(c => c[0] === 'config'));
  await state('denied');
  assert.deepEqual(await cookieNames(), []);
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).click();
  await state('granted');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => (window.dataLayer || []).some(c => c[0] === 'config'));
  await state('granted');
  const accepted = await commands();
  assert.ok(accepted.findIndex(c => c[0] === 'consent' && c[1] === 'update' && c[2].analytics_storage === 'granted') < accepted.findIndex(c => c[0] === 'config'), 'Restore persisted acceptance before config');
  // Simulate existing GA cookies to verify revocation even with a stubbed tag.
  await page.evaluate(() => { document.cookie = '_ga=test; path=/'; document.cookie = '_ga_EHG2B1TK40=test; path=/'; });
  await page.getByRole('button', { name: 'Turn off analytics cookies', exact: true }).click();
  await state('denied');
  assert.deepEqual(await cookieNames(), []);
  // Native storage events in the other tab must also update Google consent.
  const other = await context.newPage();
  await other.goto(`${base}/privacy-policy`, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await other.evaluate(() => localStorage.setItem('loveverse-analytics-consent-v1', 'accepted'));
  await state('granted');
  await other.evaluate(() => localStorage.setItem('loveverse-analytics-consent-v1', 'declined'));
  await state('denied');
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ result: 'PASS', realTag, cookielessRequests: hits.length, checks: ['default denied before config', 'unknown and declined load GA without cookies', 'acceptance and persisted acceptance', 'revocation clears cookies and retains cookieless tag', 'cross-tab changes', 'advertising always denied'], errors }, null, 2));
} finally {
  await browser.close();
}
