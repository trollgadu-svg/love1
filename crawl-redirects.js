const http = require('http');
const fs = require('fs');

const HOST = 'http://localhost:3000';

// All redirect sources from next.config.ts redirects() + pagination redirects
const redirectSources = [
  '/love-quotes',
  '/proposal-quotes',
  '/proposal-letters',
  '/soulmate-connection',
  '/marriage-quotes',
  '/honeymoon',
  '/travel/maldives-honeymoon-guide',
  '/travel/santorini-romantic-guide',
  '/travel/bali-romantic-guide',
  '/travel/paris-for-couples',
  '/travel/romantic-destinations/goa-romance-guide',
  '/travel/romantic-destinations/mumbai-romance-guide',
  '/travel/romantic-destinations/bangalore-romance-guide',
  '/travel/romantic-destinations/maldives-romance-guide',
  '/travel/romantic-destinations/bali-romance',
  '/travel/romantic-destinations/kashmir-romance',
  '/travel/proposal-destinations/switzerland-proposal-guide',
  '/travel/proposal-destinations/bora-bora-proposal-guide',
  '/travel/proposal-destinations/andaman-proposal-guide',
  '/love-tools/love-calculator',
  '/love-tools/attachment-style-quiz',
  '/love-tools/relationship-advice',
  '/love-tools/marriage-advice',
  '/love-tools/communication-tips',
  '/love-tools/trust-building',
  '/love-tools/couples-therapy',
  '/love-tools/communication-style-test',
  '/love-tools/anniversary-calculator',
  '/quotes/wedding-quotes/1',
  '/gifts/romantic-gifts',
  '/wedding-planning',
  '/bedtime-stories',
  '/reunion-ideas',
  '/date-ideas/virtual-date-ideas',
  '/love-stories/true-love-stories',
  '/love-tools/attachment-style-test',
  // Pagination page/1 → page
  '/quotes/anniversary-quotes/1',
  '/quotes/cute-love-quotes/1',
  '/quotes/deep-love-quotes/1',
  '/quotes/friendship-love-quotes/1',
  '/quotes/funny-anniversary-quotes/1',
  '/quotes/good-morning-love-quotes/1',
  '/quotes/heart-touching-love-quotes/1',
  '/quotes/i-love-you-quotes/1',
  '/quotes/instagram-anniversary-captions/1',
  '/quotes/instagram-captions/1',
  '/quotes/long-distance-love-quotes/1',
  '/quotes/love-proposal-quotes/1',
  '/quotes/marriage-quotes/1',
  '/quotes/missing-you-quotes/1',
  '/quotes/quotes-for-husband/1',
  '/quotes/quotes-for-wife/1',
  '/quotes/relationship-quotes/1',
  '/quotes/romantic-love-quotes/1',
  '/quotes/sad-love-quotes/1',
  '/quotes/short-anniversary-captions/1',
  '/quotes/short-love-quotes/1',
  '/quotes/soulmate-quotes/1',
  '/messages/anniversary-messages/1',
  '/messages/apology-messages/1',
  '/messages/appreciation-messages/1',
  '/messages/birthday-messages-for-boyfriend/1',
  '/messages/birthday-messages-for-girlfriend/1',
  '/messages/birthday-messages-for-husband/1',
  '/messages/birthday-messages-for-wife/1',
  '/messages/breakup-messages/1',
  '/messages/christmas-love-messages/1',
  '/messages/congratulations-messages/1',
  '/messages/cute-text-messages/1',
  '/messages/deep-love-messages/1',
  '/messages/emotional-love-messages/1',
  '/messages/engagement-messages/1',
  '/messages/flirty-text-messages/1',
  '/messages/get-well-soon-love-messages/1',
  '/messages/good-luck-messages/1',
  '/messages/good-morning-messages/1',
  '/messages/good-night-messages/1',
  '/messages/i-love-you-messages/1',
  '/messages/long-distance-messages/1',
  '/messages/love-messages/1',
  '/messages/marriage-wishes/1',
  '/messages/miss-you-messages/1',
  '/messages/morning-texts-for-her/1',
  '/messages/morning-texts-for-him/1',
  '/messages/new-year-love-messages/1',
  '/messages/night-texts-for-her/1',
  '/messages/night-texts-for-him/1',
  '/messages/paragraphs-for-boyfriend/1',
  '/messages/paragraphs-for-girlfriend/1',
  '/messages/paragraphs-for-husband/1',
  '/messages/paragraphs-for-wife/1',
  '/messages/proposal-messages/1',
  '/messages/relationship-messages/1',
  '/messages/romantic-messages/1',
  '/messages/sorry-messages/1',
  '/messages/soulmate-messages/1',
  '/messages/thank-you-love-messages/1',
  '/messages/thinking-of-you-messages/1',
  '/messages/valentine-messages/1',
  '/messages/wedding-anniversary-messages/1',
  '/messages/wedding-wishes/1',
];

function fetchUrl(url, callback, redirectCount = 0) {
  if (redirectCount > 5) {
    callback(url, 'LOOP', 0, redirectCount);
    return;
  }
  const req = http.get(url, res => {
    const { statusCode, headers } = res;
    if (statusCode >= 300 && statusCode < 400 && headers.location) {
      const location = headers.location.startsWith('http') ? headers.location : `http://localhost:3000${headers.location}`;
      fetchUrl(location, callback, redirectCount + 1);
      res.resume();
    } else {
      let body = '';
      res.on('data', d => body += d);
      res.on('end', () => callback(url, statusCode, body.length, redirectCount));
    }
  });
  req.on('error', e => callback(url, 'ERR', 0, redirectCount));
  req.end();
}

let completed = 0;
const results = [];
const startTime = Date.now();

console.log(`Starting crawl of ${redirectSources.length} redirect sources...\n`);

redirectSources.forEach((path, idx) => {
  setTimeout(() => {
    fetchUrl(`http://localhost:3000${path}`, (finalUrl, statusCode, bodyLen, hops) => {
      const isRedirect = hops > 0;
      const finalStatus = isRedirect ? `301→${statusCode}` : `${statusCode}`;
      const status = statusCode === 200 ? 'OK' : 
                     statusCode === 301 ? 'REDIRECT' :
                     statusCode === 404 ? 'BROKEN_404' :
                     statusCode === 500 ? 'ERROR_500' :
                     statusCode === 410 ? 'GONE_410' : 'UNKNOWN';
      
      const entry = {
        source: path,
        finalUrl: finalUrl.replace('http://localhost:3000', ''),
        status: finalStatus,
        statusCode,
        bodyLen,
        hops,
        healthy: statusCode === 200
      };
      
      results.push(entry);
      
      if (!entry.healthy) {
        console.log(`!! ${path} => ${entry.finalUrl} [${finalStatus}] ${status}`);
      } else if (entry.hops > 1) {
        console.log(`~ ${path} => ${entry.finalUrl} [${finalStatus}] ${hops} hops`);
      } else {
        process.stdout.write('.');
      }
      
      completed++;
      if (completed === redirectSources.length) {
        console.log('\n\n=== CRAWL COMPLETE ===\n');
        const healthy = results.filter(r => r.healthy);
        const broken = results.filter(r => !r.healthy);
        const multiHop = results.filter(r => r.healthy && r.hops > 1);
        
        console.log(`Sources tested: ${results.length}`);
        console.log(`HTTP 200: ${healthy.length}`);
        console.log(`Broken: ${broken.length}`);
        console.log(`Multi-hop: ${multiHop.length}`);
        console.log(`Time: ${((Date.now() - startTime)/1000).toFixed(1)}s\n`);
        
        if (broken.length > 0) {
          console.log('--- BROKEN ---');
          broken.forEach(r => console.log(`  ${r.source} => ${r.finalUrl} [${r.status}]`));
          console.log();
        }
        if (multiHop.length > 0) {
          console.log('--- MULTI-HOP ---');
          multiHop.forEach(r => console.log(`  ${r.source} => ${r.finalUrl} (${r.hops} hops)`));
          console.log();
        }
        
        // Update the report
        const report = JSON.parse(fs.readFileSync('broken-redirect-report.json', 'utf8'));
        report.verified_http200 = broken.length === 0;
        report.broken_redirects_after = broken.length;
        report.runtime_validation = {
          tested: results.length,
          http200: healthy.length,
          broken: broken.length,
          multiHop: multiHop.length,
          brokenDetails: broken.map(r => ({ source: r.source, finalUrl: r.finalUrl, status: r.status })),
          time_seconds: ((Date.now() - startTime)/1000).toFixed(1)
        };
        fs.writeFileSync('broken-redirect-report.json', JSON.stringify(report, null, 2));
        console.log('Report updated with runtime validation.');
      }
    });
  }, idx * 50); // stagger requests
});