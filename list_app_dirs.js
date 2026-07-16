const fs = require('fs');
const path = require('path');
const dir = path.join('src', 'app');
const items = fs.readdirSync(dir, { withFileTypes: true });
console.log('=== Directories ===');
items.filter(i => i.isDirectory()).forEach(i => console.log(i.name));
console.log('=== Files ===');
items.filter(i => !i.isDirectory()).forEach(i => console.log(i.name));