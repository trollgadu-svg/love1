import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const base = process.env.GSC_TEST_BASE_URL || 'http://127.0.0.1:3100';
const browser = await chromium.launch({ headless: true });
const checks = [];
try {
  const context = await browser.newContext();
  let analyticsRequests = 0;
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.hostname === 'www.googletagmanager.com') {
      analyticsRequests++;
      return route.fulfill({ contentType: 'application/javascript', body: 'window.__analyticsTestLoaded = true;' });
    }
    if (url.origin !== base) return route.abort();
    return route.continue();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(120000);
  page.setDefaultNavigationTimeout(120000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`${base}/privacy-policy`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('region', { name: 'Analytics preferences' }).waitFor();
  assert.equal(analyticsRequests, 0, 'No analytics before consent');
  await page.getByRole('button', { name: 'Decline analytics', exact: true }).click();
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).waitFor();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).waitFor();
  assert.equal(analyticsRequests, 0, 'No analytics after declining/reloading');
  assert.equal(await page.getByRole('region', { name: 'Analytics preferences' }).count(), 0);
  console.log('Consent decline verified');
  checks.push('GA remains unloaded before consent and after persisted decline');
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).click();
  await page.waitForFunction(() => window.__analyticsTestLoaded === true);
  assert.equal(analyticsRequests, 1);
  assert.equal(await page.evaluate(() => window['ga-disable-G-EHG2B1TK40']), false);
  await context.addCookies([{ name: '_ga', value: 'consent-test', url: base }]);
  await page.getByRole('button', { name: 'Turn off analytics cookies', exact: true }).click();
  await page.waitForLoadState('domcontentloaded');
  await page.getByRole('button', { name: 'Allow analytics cookies', exact: true }).waitFor();
  assert.equal(analyticsRequests, 1, 'No additional GA request after revocation');
  assert.equal((await context.cookies()).filter(c => c.name === '_ga').length, 0);
  console.log('Consent opt-in and revocation verified');
  checks.push('Opt-in loads GA once; revocation clears accessible cookies and persists decline');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/quotes`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Choose a love quote that fits the moment' }).waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
  console.log('Mobile quotes guide verified');
  checks.push('Quotes guide is visible on mobile without horizontal overflow');
  assert.deepEqual(errors, [], 'No uncaught browser errors');
  for (const route of ['/relationship-advice/communication', '/relationship-advice/trust', '/relationship-advice/dating-tips']) {
    const response = await context.request.get(base + route);
    const html = await response.text();
    assert.equal(response.status(), 200);
    const initial = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    assert.match(initial, /<h1\b/);
    assert.match(initial, /aria-label="Guides"/);
    checks.push(`${route}: initial HTML includes heading and guide links`);
  }
  const redirects = [
    ['/gifts/gifts-for-girlfriend-Dating','/gifts/gifts-for-girlfriend'],
    ['/gifts/proposal-gifts-Engagement','/gifts/proposal-gifts'],
    ['/gifts/anniversary-gifts-Anniversary','/gifts/anniversary-gifts'],
    ['/gifts/gifts-for-wife-Marriage','/gifts/gifts-for-wife'],
    ['/gifts/luxury-romantic-gifts-Luxury','/gifts/luxury-romantic-gifts'],
    ['/gifts/gifts-for-birthday','/gifts/birthday-gifts'],
    ['/gifts/gifts-for-proposal','/gifts/proposal-gifts'],
    ['/gifts/gifts-for-luxury','/gifts/luxury-romantic-gifts'],
    ['/terms','/terms-and-conditions'], ['/about/editorial-team','/authors/loveverse-editorial-team'],
    ['/love-tools/kiss-calculator','/love-tools/first-kiss-calculator'], ['/date-night-ideas','/date-ideas/date-night-ideas'],
    ['/quotes/quotes-for-wife/7','/quotes/quotes-for-wife/6'],
    ['/quotes/short-anniversary-captions/5','/quotes/short-anniversary-captions/4']
  ];
  for (const [from,to] of redirects) {
    const response = await context.request.get(base + from, { maxRedirects: 0 });
    assert.equal(response.status(), 308, from);
    assert.equal(new URL(response.headers().location, base).pathname, to);
    assert.equal((await context.request.get(base+to)).status(), 200, to);
  }
  checks.push(`${redirects.length} permanent redirects resolve directly to existing 200 pages`);
  for (const route of ['/messages/paragraphs-for-girlfriend/1.5','/quotes/sad-love-quotes/2.5','/gifts/unknown-gift-gsc-test']) {
    assert.equal((await context.request.get(base+route)).status(),404,route);
  }
  checks.push('Fractional pagination and unknown content return 404');
  const xml = await (await context.request.get(base+'/sitemap.xml')).text();
  assert.ok(!xml.includes('<lastmod>'));
  assert.ok(!xml.includes('opengraph-image'));
  const locs=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  assert.equal(locs.length,new Set(locs).size);
  assert.ok(locs.every(url=>url.startsWith('https://www.myloveverse.com')));
  checks.push(`Sitemap has ${locs.length} unique canonical URLs and no fabricated modification dates`);
  fs.writeFileSync('docs/gsc-runtime-validation.json',JSON.stringify({ base, checks, browserErrors:errors },null,2)+'\n');
  console.log(JSON.stringify(checks,null,2));
} finally { await browser.close(); }
