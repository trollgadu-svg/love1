const fs = require('fs');
const src = 'orphan-pages-fixed.json';
const dest = 'orphan-fix-report.json';
if (!fs.existsSync(src)) { console.error(src+' missing'); process.exit(1); }
fs.copyFileSync(src, dest);
console.log('Copied', src, 'to', dest);
