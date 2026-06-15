const fs = require('fs');
const path = require('path');

const root = path.join(process.cwd(), 'src', 'app', 'love-stories', 'data');

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = walk(root);
const urls = new Set();
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const re = /https:\/\/images\.unsplash\.com\/[^")']+/g;
  const matches = content.match(re);
  if (matches) {
    for (const url of matches) urls.add(url);
  }
}
console.log('Checking', urls.size, 'unique Unsplash URLs from love-stories data');
(async () => {
  const broken = [];
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
      if (![200, 301, 302, 303, 304].includes(res.status)) {
        broken.push({ url, status: res.status });
      }
    } catch (err) {
      broken.push({ url, status: err.message });
    }
  }
  if (broken.length === 0) {
    console.log('No broken Unsplash URLs found.');
  } else {
    console.log('Broken URLs:', broken.length);
    for (const item of broken) {
      console.log(item.status, item.url);
    }
  }
})();
