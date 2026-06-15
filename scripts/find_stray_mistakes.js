const fs=require('fs');const s=fs.readFileSync('src/data/proposalIdeas.ts','utf8');let inTpl=false;let line=1;const lines=s.split('\n');let charIdx=0;for(let li=0;li<lines.length;li++){const l=lines[li]; // update inTpl by scanning chars up to this line
 for(let i=charIdx;i<charIdx+l.length+1;i++){const ch=s[i]; if(ch==='`' && s[i-1] !== '\\'){ inTpl=!inTpl; } }
 if(!inTpl){ const t=l.trim(); if(t.startsWith('Mistake')) console.log('Stray Mistake at line',li+1,':',t); }
 charIdx += l.length+1;
}
console.log('done');