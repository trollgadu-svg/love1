const fs=require('fs');const s=fs.readFileSync('src/data/proposalIdeas.ts','utf8');let inTpl=false;let charIdx=0;const lines=s.split('\n');for(let li=0;li<lines.length;li++){const l=lines[li]; for(let i=charIdx;i<charIdx+l.length+1;i++){ const ch=s[i]; if(ch==='`' && s[i-1] !== '\\') inTpl=!inTpl; } charIdx += l.length+1; if(!inTpl){ const t=l.trim(); if(t.length>0){ // heuristics: if line does not start with { } or 'slug:' or 'category:' or 'title:' or contains ':' after an identifier or starts with '//' or 'const' or 'export' or '[' or '],' or '],' or '],'
      if(!/^[\{\}\[\]\),]/.test(t) && !/^slug:/.test(t) && !/^category:/.test(t) && !/^title:/.test(t) && !/^image:/.test(t) && !/^content:/.test(t) && !/^description:/.test(t) && !/^gallery:/.test(t) && !/^tips:/.test(t) && !/^setupIdeas:/.test(t) && !/^planningGuide:/.test(t) && !/^costGuide:/.test(t) && !/^faqExtended:/.test(t) && !/^\/\//.test(t) && !/^const /.test(t) && !/^export /.test(t) && !/^\],?$/.test(t) && !/^\],$/.test(t) && !/^\},?$/.test(t) && !/^\},$/.test(t)){
        console.log('Suspicious line',li+1,':',t.slice(0,200));
      }
    }
  }
}
console.log('done');