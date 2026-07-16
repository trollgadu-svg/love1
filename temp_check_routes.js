const fs = require('fs');
const path = require('path');
const dirs = ['src/app', 'src/components', 'src/modules', 'src/lib', 'src/data'];
const bad = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|js|jsx|md)$/.test(entry.name)) {
      const text = fs.readFileSync(full, 'utf8');
      const regex = /href=['"](\/[^'"#]+)['"]/g;
      let m;
      while ((m = regex.exec(text))) {
        const href = m[1];
        if (
          href.includes('/travel/romantic-destinations/') ||
          href.includes('/travel/honeymoon-destinations/') ||
          href.includes('/date-ideas/')
        ) {
          if (
            href.includes('/travel/romantic-destinations/udaipur-romance-guide') ||
            href.includes('/travel/romantic-destinations/bali-romance') ||
            href.includes('/travel/romantic-destinations/kashmir-romance') ||
            href.includes('/travel/romantic-destinations/paris-romance') ||
            href.includes('/travel/romantic-destinations/santorini-romance') ||
            href.includes('/travel/romantic-destinations/venice-romance') ||
            href.includes('/travel/honeymoon-destinations/')
          ) {
            bad.push({ file: full.replace(/\\/g, '/'), href });
          }
        }
      }
    }
  }
}
for (const d of dirs) if (fs.existsSync(d)) walk(d);
const unique = bad.filter((item, index, arr) => arr.findIndex((x) => x.file === item.file && x.href === item.href) === index);
console.log(JSON.stringify(unique, null, 2));
