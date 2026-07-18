const fs = require('fs');
const https = require('https');
const http = require('http');

// Load all unique image URLs
const allData = JSON.parse(fs.readFileSync('all-images-found.json', 'utf8'));
const uniqueMap = {};
allData.forEach(item => {
  const key = item.url;
  if (!uniqueMap[key]) {
    uniqueMap[key] = { url: item.url, files: [] };
  }
  if (!uniqueMap[key].files.find(f => f.file === item.file)) {
    uniqueMap[key].files.push({ file: item.file, line: item.line });
  }
});
const uniqueUrls = Object.values(uniqueMap);
console.log(`Total unique image URLs to verify: ${uniqueUrls.length}`);

const results = {
  verified: [],
  broken: [],
  total: uniqueUrls.length,
  checked: 0
};

function checkUrl(url) {
  return new Promise((resolve) => {
    const isHttps = url.startsWith('https');
    const client = isHttps ? https : http;
    
    const timeout = setTimeout(() => {
      resolve({ url, status: 'TIMEOUT', error: 'Request timed out after 15s' });
    }, 15000);

    try {
      const parsedUrl = new URL(url);
      const options = {
        hostname: parsedUrl.hostname,
        path: parsedUrl.pathname + parsedUrl.search,
        method: 'HEAD',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; LoveverseBot/1.0)',
          'Accept': 'image/webp,image/*,*/*;q=0.8'
        },
        rejectUnauthorized: false,
        timeout: 15000
      };

      const req = client.request(options, (res) => {
        clearTimeout(timeout);
        const status = res.statusCode;
        
        if (status === 200 || status === 301 || status === 302 || status === 304) {
          resolve({ url, status, error: null });
        } else if (status === 404) {
          resolve({ url, status, error: 'HTTP 404 Not Found' });
        } else if (status === 403) {
          resolve({ url, status, error: 'HTTP 403 Forbidden' });
        } else if (status === 429) {
          resolve({ url, status, error: 'HTTP 429 Rate Limited' });
        } else {
          resolve({ url, status, error: 'HTTP ' + status });
        }
        res.resume();
      });

      req.on('error', (e) => {
        clearTimeout(timeout);
        resolve({ url, status: 'ERROR', error: e.message });
      });

      req.on('timeout', () => {
        req.destroy();
        clearTimeout(timeout);
        resolve({ url, status: 'TIMEOUT', error: 'Request timeout' });
      });

      req.end();
    } catch (e) {
      clearTimeout(timeout);
      resolve({ url, status: 'INVALID_URL', error: e.message });
    }
  });
}

async function processAll() {
  const BATCH_SIZE = 10;
  
  for (let i = 0; i < uniqueUrls.length; i += BATCH_SIZE) {
    const batch = uniqueUrls.slice(i, i + BATCH_SIZE);
    const promises = batch.map(item => checkUrl(item.url));
    const batchResults = await Promise.all(promises);
    
    for (const result of batchResults) {
      const img = uniqueMap[result.url];
      
      if (result.error) {
        results.broken.push(result);
        console.log('BROKEN: ' + result.status + ' ' + result.url.substring(0, 100));
        console.log('  Files: ' + (img ? img.files.map(f => f.file + ':' + f.line).join(', ') : 'unknown'));
      } else {
        results.verified.push(result);
      }
    }
    
    results.checked += batch.length;
    console.log('Progress: ' + results.checked + '/' + uniqueUrls.length + ' (' + Math.round(results.checked/uniqueUrls.length*100) + '%) - Verified: ' + results.verified.length + ', Broken: ' + results.broken.length);
    
    await new Promise(r => setTimeout(r, 200));
  }
  
  const report = {
    scan_date: new Date().toISOString(),
    images_scanned: uniqueUrls.length,
    verified_http200: results.verified.length,
    broken_count: results.broken.length,
    broken_by_type: {
      not_found_404: results.broken.filter(r => r.status === 404).length,
      forbidden_403: results.broken.filter(r => r.status === 403).length,
      timeout: results.broken.filter(r => r.status === 'TIMEOUT').length,
      errors: results.broken.filter(r => r.status === 'ERROR').length,
      other: results.broken.filter(r => ![404, 403, 'TIMEOUT', 'ERROR'].includes(r.status)).length
    },
    broken_urls: results.broken.map(r => ({
      url: r.url,
      status: r.status,
      error: r.error,
      files: uniqueMap[r.url] ? uniqueMap[r.url].files : []
    })),
    summary: {
      unsplash_urls: uniqueUrls.filter(u => u.url.includes('images.unsplash.com')).length,
      cloudinary_urls: uniqueUrls.filter(u => u.url.includes('cloudinary')).length,
      other_urls: uniqueUrls.filter(u => !u.url.includes('unsplash') && !u.url.includes('cloudinary')).length
    }
  };
  
  fs.writeFileSync('image-verification-report.json', JSON.stringify(report, null, 2));
  console.log('\n===== FINAL RESULTS =====');
  console.log('Total checked: ' + results.checked);
  console.log('Verified OK (HTTP 200): ' + results.verified.length);
  console.log('Broken: ' + results.broken.length);
  console.log('  - 404 Not Found: ' + report.broken_by_type.not_found_404);
  console.log('  - 403 Forbidden: ' + report.broken_by_type.forbidden_403);
  console.log('  - Timeout: ' + report.broken_by_type.timeout);
  console.log('  - Errors: ' + report.broken_by_type.errors);
  console.log('  - Other: ' + report.broken_by_type.other);
  console.log('\nReport saved to: image-verification-report.json');
}

processAll().catch(console.error);