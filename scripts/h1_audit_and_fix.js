const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();

function findFiles(dir, exts){
  const out=[];
  function walk(d){
    const entries = fs.readdirSync(d,{withFileTypes:true});
    for(const e of entries){
      if(e.isDirectory()){ if(e.name.startsWith('.')||e.name==='node_modules') continue; walk(path.join(d,e.name)); }
      else{
        const p = path.join(d,e.name);
        for(const ext of exts) if(p.endsWith(ext)) out.push(p);
      }
    }
  }
  walk(dir);
  return out;
}

function findNearestLayout(filePath){
  // traverse up from file directory until src/app root
  let dir = path.dirname(filePath);
  const appRoot = path.join(ROOT,'src','app');
  while(dir.startsWith(appRoot)){
    const layoutTsx = path.join(dir,'layout.tsx');
    const layoutTs = path.join(dir,'layout.ts');
    if(fs.existsSync(layoutTsx)) return layoutTsx;
    if(fs.existsSync(layoutTs)) return layoutTs;
    const parent = path.dirname(dir);
    if(parent===dir) break;
    dir = parent;
  }
  return null;
}

function countH1s(text){
  const regex = /<h1(\s[^>]*)?>[\s\S]*?<\/h1>/gi;
  const matches = text.match(regex);
  return matches? matches.length : 0;
}

function findH1Positions(text){
  const regex = /<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi;
  const res=[]; let m;
  while((m=regex.exec(text))){ res.push({start:m.index, end:regex.lastIndex, attrs: m[1]||'', inner: m[2]}); }
  return res;
}

function hasHidden(h1){
  const attrs = h1.attrs||'';
  if(/aria-hidden\s*=\s*"?true"?/i.test(attrs)) return true;
  if(/className\s*=\s*\{?\s?['\"][^'\"]*(sr-only|visually-hidden|hidden)[^'\"]*['\"]\s?\}?/i.test(attrs)) return true;
  if(/style\s*=\s*\{[^}]*display\s*:\s*['\"]?none['\"]?[^}]*\}/i.test(attrs)) return true;
  return false;
}

function extractReturnBlocks(text){
  const blocks = [];
  const low = text;
  let idx = 0;
  while(true){
    const ret = low.indexOf('return', idx);
    if(ret === -1) break;
    // find first non-space char after 'return'
    let i = ret + 6;
    while(i < low.length && /[\s;]/.test(low[i])) i++;
    if(i>=low.length) break;
    const start = ret;
    let end = -1;
    const ch = low[i];
    if(ch === '('){
      // match parentheses
      let depth = 0; let j = i;
      while(j < low.length){
        if(low[j] === '(') depth++;
        else if(low[j] === ')') { depth--; if(depth === 0){ end = j+1; break; } }
        else if(low[j] === '"' || low[j] === "'"){
          // skip strings
          const q = low[j]; j++;
          while(j < low.length && low[j] !== q){ if(low[j] === '\\') j+=2; else j++; }
        }
        j++;
      }
      // include trailing semicolon if present
      if(end !== -1){ let k = end; while(k < low.length && /[\s]/.test(low[k])) k++; if(low[k] === ';') end = k+1; }
    } else {
      // fallback: find next semicolon (end of statement)
      const semi = low.indexOf(';', i);
      if(semi !== -1) end = semi+1; else end = Math.min(i+2000, low.length);
    }
    if(end === -1) end = Math.min(start + 2000, low.length);
    blocks.push({start, end, text: low.slice(start, end)});
    idx = end;
  }
  return blocks;
}

function replaceNthH1WithH2(content, n){
  let count=0; return content.replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/i, function(m,a,b){ count++; if(count===n) return `<h2${a||''}>${b}</h2>`; return m; });
}

// --- scan ---
console.log('Scanning for H1 issues...');
const scanDirs = [path.join(ROOT,'src','app'), path.join(ROOT,'src','components'), path.join(ROOT,'src','modules'), path.join(ROOT,'src','layouts'), path.join(ROOT,'components'), path.join(ROOT,'modules'), path.join(ROOT,'layouts')];
const exts=['.tsx','.jsx','.ts','.js','.mdx'];
let files=[];
for(const d of scanDirs){ if(fs.existsSync(d)){ files = files.concat(findFiles(d, exts)); } }
files = Array.from(new Set(files)).sort();

const report = {pagesScanned:0,filesScanned:files.length,multipleH1:[],nestedH1:[],hiddenH1:[],conditionalH1:[],duplicateFromLayout:[],componentsWithH1:[],modifiedFiles:[]};

// focus page files under src/app/**/page.* for page-level decisions
const pageFiles = files.filter(f => f.includes(path.join('src','app')) && /page\.(tsx|ts|jsx|js|mdx)$/.test(f));

for(const f of files){
  const text = fs.readFileSync(f,'utf8');
  const h1pos = findH1Positions(text);
  if(h1pos.length>0 && (f.includes(path.join('src','components')) || f.includes(path.join('components')) || f.includes(path.join('src','modules')) || f.includes(path.join('modules')))){
    report.componentsWithH1.push(path.relative(ROOT,f));
  }

  // Extract return blocks and map H1s to blocks. We'll only report multiple H1s that live in the same runtime return block.
  const blocks = extractReturnBlocks(text);
  // assign h1s to block ids
  const h1ByBlock = {};
  for(const h of h1pos){
    let assigned = false;
    for(let bi=0; bi<blocks.length; bi++){
      const b = blocks[bi];
      if(h.start >= b.start && h.end <= b.end){ h1ByBlock[bi] = h1ByBlock[bi] || []; h1ByBlock[bi].push(h); assigned = true; break; }
    }
    if(!assigned){ h1ByBlock['global'] = h1ByBlock['global'] || []; h1ByBlock['global'].push(h); }
  }

  // Report multiple H1s only when they belong to same block (can render simultaneously)
  for(const key of Object.keys(h1ByBlock)){
    const arr = h1ByBlock[key];
    if(arr.length>1){ report.multipleH1.push({file: path.relative(ROOT,f),count: arr.length,block:key}); }
    // within each h1, detect hidden or nested
    for(const h of arr){ if(/<h1[\s>]/i.test(h.inner)){ report.nestedH1.push({file:path.relative(ROOT,f),pos:h.start}); } if(hasHidden(h)) report.hiddenH1.push({file:path.relative(ROOT,f),pos:h.start}); }
  }
}

// Apply fixes: 1) For any page file with >1 h1, convert 2nd+ to h2
for(const pf of pageFiles){ report.pagesScanned++; const txt = fs.readFileSync(pf,'utf8'); const count = countH1s(txt); if(count>1){ let newTxt = txt; // convert 2..n
    let i=0; newTxt = newTxt.replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/gi, function(m,a,b){ i++; if(i===1) return m; return `<h2${a||''}>${b}</h2>`; }); fs.writeFileSync(pf,newTxt,'utf8'); report.modifiedFiles.push(path.relative(ROOT,pf)); }
  // find nearest layout and if layout has h1 and page also has h1 -> convert layout h1 to h2 (prefer page H1)
  const layout = findNearestLayout(pf);
  if(layout && fs.existsSync(layout)){
    const layoutText = fs.readFileSync(layout,'utf8');
    const layoutH1Count = countH1s(layoutText);
    const pageH1Count = countH1s(fs.readFileSync(pf,'utf8'));
    if(layoutH1Count>0 && pageH1Count>0){ // convert layout first H1 -> H2
      let newLayout = layoutText.replace(/<h1(\s[^>]*)?>([\s\S]*?)<\/h1>/i, function(m,a,b){ return `<h2${a||''}>${b}</h2>`; }); fs.writeFileSync(layout,newLayout,'utf8'); report.modifiedFiles.push(path.relative(ROOT,layout)); report.duplicateFromLayout.push({layout: path.relative(ROOT,layout),page: path.relative(ROOT,pf)});
    }
  }
}

fs.writeFileSync('h1-audit-report.json', JSON.stringify(report,null,2));
console.log('H1 audit and fixes complete. Report: h1-audit-report.json');
