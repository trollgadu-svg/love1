const fs = require('fs');
const path = 'incoming-links-report.json';
if (!fs.existsSync(path)) {
  console.error('incoming-links-report.json not found');
  process.exit(1);
}
const r = JSON.parse(fs.readFileSync(path));
const s = Object.fromEntries(Object.entries(r).filter(([k,v]) => v && v.incomingCount < 3));
fs.writeFileSync('incoming-links-summary.json', JSON.stringify(s, null, 2));
console.log('incoming-links-summary.json created, entries:', Object.keys(s).length);
