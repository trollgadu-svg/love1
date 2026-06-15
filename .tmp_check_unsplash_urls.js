const fs = require('fs');
const glob = require('glob');
const urls = new Set();
for (const file of glob.sync('**/*.{ts,tsx}', { nodir: true })) {
  const content = fs.readFileSync(file, 'utf8');
  const re = /https:\/\/images\.unsplash\.com\/[^")']+/g;
  const matches = content.match(re);
  if (matches) matches.forEach((url) => urls.add(url));
}
console.log('Found', urls.size, 'unique Unsplash URLs');
(async () => {
  const broken = [];
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
      if (![200, 301, 302, 303, 304].includes(res.status)) {
        console.log('BROKEN', res.status, url);
        broken.push(url);
      }
    } catch (err) {
      console.log('ERR', err.message, url);
      broken.push(url);
    }
  }
  console.log('---');
  console.log('Broken count:', broken.length);
  if (broken.length) broken.forEach((u) => console.log(u));
})();
