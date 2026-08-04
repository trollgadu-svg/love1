const fs = require('fs');
const raw = fs.readFileSync('audit-broken-links-summary.json', 'utf8');
const data = JSON.parse(raw);

const total = data.total;
const broken = data.broken;
const examples = data.examples;

console.log('=== BROKEN LINKS AUDIT SUMMARY ===');
console.log('Total links checked:', total);
console.log('Broken links:', broken);
console.log('Sample entries:', examples.length);
console.log('');

// Strip surrounding quotes from each field
function clean(s) {
  return s.replace(/^"|"$/g, '');
}

const brokenCounts = {};
const sourceCounts = {};
let internalBroken = 0;
let externalBroken = 0;

examples.forEach(function(e) {
  const target = clean(e[4]);
  const source = clean(e[2]);
  const isInternal = target.indexOf('myloveverse.com') !== -1;

  if (isInternal) {
    internalBroken++;
    const path = target.replace('https://www.myloveverse.com', '');
    brokenCounts[path] = (brokenCounts[path] || 0) + 1;
  } else {
    externalBroken++;
    const domain = target.replace('https://', '').replace('http://', '').split('/')[0];
    brokenCounts[domain] = (brokenCounts[domain] || 0) + 1;
  }

  sourceCounts[source] = (sourceCounts[source] || 0) + 1;
});

console.log('Internal broken links:', internalBroken);
console.log('External broken links:', externalBroken);
console.log('');

console.log('=== TOP BROKEN TARGETS ===');
var sorted = Object.entries(brokenCounts).sort(function(a, b) { return b[1] - a[1]; });
sorted.slice(0, 30).forEach(function(item) {
  console.log(item[1].toString().padStart(4), item[0]);
});

console.log('');
console.log('=== TOP SOURCE PAGES WITH MOST BROKEN LINKS ===');
var sortedSources = Object.entries(sourceCounts).sort(function(a, b) { return b[1] - a[1]; });
sortedSources.slice(0, 25).forEach(function(item) {
  console.log(item[1].toString().padStart(4), item[0]);
});