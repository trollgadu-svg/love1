const fs = require('fs');
const s = fs.readFileSync('src/data/proposalIdeas.ts','utf8');
let brace = 0;
let inSingle=false, inDouble=false, inTemplate=false, inEscape=false;
const lines = s.split(/\r?\n/);
for (let li=0; li<lines.length; li++){
  const line = lines[li];
  for (let i=0;i<line.length;i++){
    const ch = line[i];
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
    if (ch === '}') brace--;
  }
  if (brace < 0) { console.log('Negative at line', li+1); break; }
  if ((li+1) % 100 === 0) console.log('line',li+1,'brace',brace);
}
console.log('final brace',brace);
