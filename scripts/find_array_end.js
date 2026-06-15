const fs=require('fs');
const path='src/data/proposalIdeas.ts';
const s=fs.readFileSync(path,'utf8');
const start=s.indexOf('const rawProposalIdeas');
if(start<0){console.log('not found');process.exit(0);} 
const eq=s.indexOf('=',start);
if(eq<0){console.log('= not found');process.exit(0);} 
const open=s.indexOf('[',eq);
if(open<0){console.log('array start not found');process.exit(0);} 
let inTpl=false; let depth=0; let line=1;
for(let i=open;i<s.length;i++){
  const ch=s[i];
  if(ch==='\n') line++;
  if(ch==='`' && s[i-1] !== '\\') inTpl = !inTpl;
  if(!inTpl){
    if(ch==='[') depth++;
    else if(ch===']'){
      depth--;
      if(depth===0){ console.log('closing bracket at line',line,'index',i); process.exit(0); }
    }
  }
}
console.log('unbalanced depth',depth,'line',line);
