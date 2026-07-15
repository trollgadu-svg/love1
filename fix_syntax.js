const fs = require('fs');
const path = require('path');

const root = 'c:/Users/saiww/loveverse-frontend';
const dirs = ['src/app/messages', 'src/app/quotes'];

for (const dir of dirs) {
  const absDir = path.join(root, dir);
  for (const entry of fs.readdirSync(absDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const filePath = path.join(absDir, entry.name, 'page.tsx');
    if (!fs.existsSync(filePath)) continue;
    let text = fs.readFileSync(filePath, 'utf8');
    text = text.replace(/import type \{ Metadata \} from next;/g, 'import type { Metadata } from "next";');
    text = text.replace(/import PageComponent, \{ generateMetadata as generateCollectionMetadata \} from \.\/\[page\]\/page;/g, 'import PageComponent, { generateMetadata as generateCollectionMetadata } from "./[page]/page";');
    text = text.replace(/import PageComponent, \{ generateMetadata as generateCollectionMetadata \} from \.\\[page\\]\/page;/g, 'import PageComponent, { generateMetadata as generateCollectionMetadata } from "./[page]/page";');
    fs.writeFileSync(filePath, text, 'utf8');
  }
}
