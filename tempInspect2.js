const fs = require('fs');
const t = fs.readFileSync('./src/data/proposalIdeas.ts', 'utf8');
console.log('crlf', t.indexOf('\r\n') !== -1);
const idx = t.indexOf('slug: "garden-proposal-setup"');
console.log('garden idx', idx);
console.log(JSON.stringify(t.slice(idx-100, idx+200)));
