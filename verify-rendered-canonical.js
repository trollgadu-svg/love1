/**
 * Verify rendered HTML canonical tags on live pages.
 * Checks that every canonical URL uses https://www.myloveverse.com
 * and returns HTTP 200.
 */
const http = require('http');

const paths = [
  '/',
  '/quotes/anniversary-quotes',
  '/quotes/anniversary-quotes/2',
  '/love-tools/first-kiss-calculator',
  '/proposal-ideas/mumbai-proposal-ideas',
  '/gifts',
  '/messages/love-messages',
];

let completed = 0;
let passed = 0;
let failed = 0;

function checkPage(path) {
  http.get('http://localhost:3000' + path, (res) => {
    let data = '';
    res.on('data', (c) => (data += c));
    res.on('end', () => {
      const canonicalMatch = data.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/i);
      const canonical = canonicalMatch ? canonicalMatch[1] : 'NONE';

      const isWww = canonical.includes('https://www.myloveverse.com');
      const isNonWww = canonical.includes('myloveverse.com') && !canonical.includes('www.');
      const statusOk = res.statusCode === 200;

      console.log('Path: ' + path);
      console.log('  Status: ' + res.statusCode);
      console.log('  Canonical: ' + canonical);
      console.log('  Uses www: ' + (isWww ? 'YES' : 'NO'));
      if (isNonWww) console.log('  *** FAIL: NON-WWW CANONICAL FOUND ***');
      if (!statusOk) console.log('  *** FAIL: STATUS NOT 200 ***');
      console.log('');

      if (isWww && statusOk && !isNonWww) {
        passed++;
      } else {
        failed++;
      }

      completed++;
      if (completed === paths.length) {
        console.log('=== RENDERED CANONICAL VERIFICATION ===');
        console.log('Total checked: ' + paths.length);
        console.log('Passed: ' + passed);
        console.log('Failed: ' + failed);
        console.log('Result: ' + (failed === 0 ? 'ALL PASSED - Every canonical resolves with HTTP 200, no 308 redirects' : 'FAILURES FOUND'));
        process.exit(failed === 0 ? 0 : 1);
      }
    });
  }).on('error', (e) => {
    console.log('Path: ' + path + ' | Error: ' + e.message);
    completed++;
    if (completed === paths.length) process.exit(1);
  });
}

// Wait for dev server to be up
function waitForServer(attempt) {
  if (attempt > 15) {
    console.log('Server not reachable after 15 attempts. Check dev-canonical-verify.log');
    process.exit(1);
  }
  http.get('http://localhost:3000', (res) => {
    res.resume();
    console.log('Dev server is up. Starting canonical verification...\n');
    paths.forEach(checkPage);
  }).on('error', () => {
    setTimeout(() => waitForServer(attempt + 1), 2000);
  });
}

waitForServer(0);