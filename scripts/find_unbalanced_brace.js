const fs = require('fs');
const s = fs.readFileSync('src/data/proposalIdeas.ts','utf8');
let brace = 0; let line = 1;
let inSingle=false, inDouble=false, inTemplate=false, inEscape=false;
for (let i=0;i<s.length;i++){
  const ch = s[i];
  if (ch === '\n') line++;
  if (inEscape) { inEscape=false; continue; }
  if (inSingle) {
    if (ch === '\\') inEscape=true;
    else if (ch === "'") inSingle=false;
    continue;
  }
  if (inDouble) {
    if (ch === '\\') inEscape=true;
    else if (ch === '"') inDouble=false;
    continue;
  }
  if (inTemplate) {
    if (ch === '`') inTemplate=false;
    else if (ch === '\\') inEscape=true;
    continue;
  }
  if (ch === "'") { inSingle=true; continue; }
  if (ch === '"') { inDouble=true; continue; }
  if (ch === '`') { inTemplate=true; continue; }
  if (ch === '{') brace++;
  if (ch === '}') {
    brace--; if (brace < 0) { console.log('Unmatched } at line', line); process.exit(0); }
  }
}
console.log('Done. brace=',brace,'lines=',line);
