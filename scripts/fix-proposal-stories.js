const fs = require('fs');
const fp = 'src/app/love-stories/proposal-stories/page.tsx';
let c = fs.readFileSync(fp, 'utf-8');
let changes = 0;

// Replace single-quoted href patterns with single-quote replacements
while (c.includes("href='/quotes/proposal-quotes'")) {
  c = c.replace("href='/quotes/proposal-quotes'", "href='/quotes/love-proposal-quotes'");
  changes++;
}
while (c.includes("href='/quotes/engagement-wishes'")) {
  c = c.replace("href='/quotes/engagement-wishes'", "href='/quotes/love-proposal-quotes'");
  changes++;
}
while (c.includes("href='/quotes/wedding-wishes'")) {
  c = c.replace("href='/quotes/wedding-wishes'", "href='/quotes/marriage-quotes'");
  changes++;
}

fs.writeFileSync(fp, c, 'utf-8');
console.log('Fixed ' + changes + ' links in proposal-stories/page.tsx');