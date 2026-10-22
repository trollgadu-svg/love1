import { readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const rows = [];
for (const family of ['messages', 'quotes']) {
  for (const dir of readdirSync(`src/app/${family}`, { withFileTypes: true }).filter(d => d.isDirectory())) {
    const folder = resolve('src/app', family, dir.name);
    for (const file of readdirSync(folder).filter(f => f.endsWith('.ts'))) {
      const mod = await import(pathToFileURL(resolve(folder, file)).href);
      for (const [name, value] of Object.entries(mod)) {
        if (Array.isArray(value) && value.every(x => typeof x === 'string')) {
          const normalized = value.map(x => x.trim().toLowerCase());
          rows.push({ family, slug: dir.name, name, file: `src/app/${family}/${dir.name}/${file}`, count: value.length, unique: new Set(normalized).size,
            duplicates: [...new Set(normalized.filter((v, i) => normalized.indexOf(v) !== i))] });
        }
      }
    }
  }
}
writeFileSync('docs/gsc-collection-inventory.json', JSON.stringify(rows, null, 2) + '\n');
console.log('Inventoried', rows.length, 'collections');
