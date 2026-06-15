const fs = require('fs');
const path = 'src/data/proposalIdeas.ts';
const s = fs.readFileSync(path, 'utf8');
const counts = (ch) => (s.split(ch).length - 1);
console.log('backticks:', counts('`'));
console.log('{:', counts('{'));
console.log('}:', counts('}'));
console.log('Lines:', s.split(/\r?\n/).length);
