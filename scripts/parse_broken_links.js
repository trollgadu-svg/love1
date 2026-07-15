const fs = require('fs');
const path = require('path');
const file = path.resolve(process.cwd(),'..','Downloads','myloveverse_14-jul-2026_page-has-links-to-bro_2026-07-14_22-05-37.csv');
if (!fs.existsSync(file)) {
  console.error('CSV not found:', file);
  process.exit(2);
}
const text = fs.readFileSync(file, 'utf16le');
const lines = text.split(/\r?\n/).filter(Boolean);
if (lines.length===0) { console.log('empty'); process.exit(0); }
// header is tab-separated
const headers = lines[0].split('\t').map(h=>h.replace(/^\uFEFF/,'').trim());
const rows = lines.slice(1).map(l => l.split('\t'));
const broken = rows.filter(cols => {
  const code = parseInt((cols[5]||'').replace(/[^0-9]/g,''),10);
  return Number.isFinite(code) ? code >= 400 : true;
});
console.log('Total rows:', rows.length);
console.log('Broken or non-2xx targets:', broken.length);
console.log('\nSample list (Source -> Target [status]):');
for (let i=0;i<Math.min(200,broken.length);i++){
  const c=broken[i];
  const src=c[2]||''; const srcStatus=c[3]||'';
  const target=c[4]||''; const tStatus=c[5]||''; const href=c[12]||'';
  console.log(`${src} (${srcStatus}) -> ${target} (${tStatus})  href:${href}`);
}
// write JSON summary
fs.writeFileSync(path.join(process.cwd(),'audit-broken-links-summary.json'), JSON.stringify({total:rows.length,broken:broken.length,examples:broken.slice(0,200)},null,2));
console.log('\nSummary saved to audit-broken-links-summary.json');
