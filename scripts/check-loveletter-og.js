const fs = require('fs');
const path = require('path');

const dir = 'src/app/love-letters';
const items = fs.readdirSync(dir, {withFileTypes: true});
const ogDir = 'public/og';
const existingOg = new Set(fs.readdirSync(ogDir));

items.filter(d => d.isDirectory()).forEach(d => {
  try {
    const c = fs.readFileSync(path.join(dir, d.name, 'page.tsx'), 'utf8');
    const m = c.match(/url: "(\/og\/[^"]+)"/);
    if (m) {
      const ogFile = path.basename(m[1]);
      const exists = existingOg.has(ogFile);
      console.log(d.name + ' -> ' + m[1] + ' [' + (exists ? 'EXISTS' : 'MISSING') + ']');
    } else {
      console.log(d.name + ' -> NO OG REFERENCE');
    }
  } catch(e) {
    console.log(d.name + ' -> ERROR: ' + e.message);
  }
});