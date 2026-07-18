const fs = require('fs');
const files = ['seo-report.json', 'critical-issues.json', 'duplicates.json', 'performance-report.json', 'summary.md'];
files.forEach(f => {
  console.log(f + ': ' + (fs.existsSync(f) ? 'EXISTS (' + fs.statSync(f).size + ' bytes)' : 'MISSING'));
});
console.log('seo-debug-snapshots dir: ' + (fs.existsSync('seo-debug-snapshots') ? 'EXISTS' : 'MISSING'));
if (fs.existsSync('seo-debug-snapshots')) {
  const items = fs.readdirSync('seo-debug-snapshots');
  console.log('  files: ' + items.length);
  items.slice(0, 5).forEach(i => console.log('  - ' + i));
}