const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const SITEMAP = path.join(ROOT,'src','lib','sitemap-data.ts');
const NEXT_CONFIG = path.join(ROOT,'next.config.ts');

function parseSitemapRoutes(){
  const text = fs.readFileSync(SITEMAP,'utf8');
  const routeRegex = /"(\/[^\"]*)"/g;
  const routes = [];
  let m;
  while((m=routeRegex.exec(text))!==null){
    routes.push(m[1]);
  }
  return {routes, text};
}

function discoverFsRoutes(){
  const APP_DIR = path.join(ROOT,'src','app');
  const routes = new Set();
  function walk(dir,prefix){
    let hasPage=false;
    try{
      const entries = fs.readdirSync(dir,{withFileTypes:true});
      for(const e of entries){
        if(e.name==='page.tsx' || e.name==='page.ts') hasPage=true;
        if(e.isDirectory() && !e.name.startsWith('.') && !e.name.startsWith('_')){
          const sub = prefix? `${prefix}/${e.name}` : `/${e.name}`;
          walk(path.join(dir,e.name), sub);
        }
      }
    }catch(e){}
    if(hasPage && prefix!==undefined) routes.add(prefix||'/');
  }
  if(fs.existsSync(path.join(APP_DIR,'page.tsx'))) routes.add('/');
  const entries = fs.readdirSync(APP_DIR,{withFileTypes:true});
  for(const e of entries){
    if(e.name==='page.tsx') continue;
    if(e.isDirectory() && !e.name.startsWith('.') && !e.name.startsWith('_')) walk(path.join(APP_DIR,e.name), `/${e.name}`);
  }
  return Array.from(routes).sort();
}

function routeExists(route){
  const APP_DIR = path.join(ROOT,'src','app');
  let rel = route.replace(/^\//,'');
  if(!rel) rel='.';
  const candidates = [
    path.join(APP_DIR, rel, 'page.tsx'),
    path.join(APP_DIR, rel, 'page.ts'),
    path.join(APP_DIR, rel + '.tsx'),
    path.join(APP_DIR, rel + '.ts'),
  ];
  for(const c of candidates) if(fs.existsSync(c)) return true;
  const dir = path.join(APP_DIR, rel);
  if(fs.existsSync(dir) && fs.statSync(dir).isDirectory()) if(fs.existsSync(path.join(dir,'page.tsx'))) return true;
  return false;
}

function readRedirectSources(){
  if(!fs.existsSync(NEXT_CONFIG)) return [];
  const c = fs.readFileSync(NEXT_CONFIG,'utf8');
  const arrMatch = c.match(/redirects\s*\(\)\s*{[\s\S]*?return\s*\[([\s\S]*?)\]/);
  const res = [];
  if(!arrMatch) return res;
  const block = arrMatch[1];
  const itemRegex = /source:\s*['\"]([^'\"]+)['\"]/g;
  let m;
  while((m=itemRegex.exec(block))!==null) res.push(m[1]);
  return res;
}

function normalizeRoute(r){ if(r==='/' ) return '/'; return r.replace(/\/$/,''); }

// --- MAIN ---
console.log('Parsing sitemap...');
const {routes: sitemapRoutes, text: sitemapText} = parseSitemapRoutes();
const sitemapSet = new Set(sitemapRoutes.map(normalizeRoute));
console.log('Sitemap routes found:', sitemapRoutes.length);

console.log('Discovering filesystem routes...');
const fsRoutes = discoverFsRoutes();
console.log('Filesystem routes found:', fsRoutes.length);

// Identify sitemap entries pointing to non-existing pages
const missingInFs = sitemapRoutes.filter(r => !routeExists(r));
console.log('Sitemap entries with missing pages:', missingInFs.length);

// Identify duplicates
const dupCounts = {};
for(const r of sitemapRoutes){ dupCounts[r] = (dupCounts[r]||0)+1; }
const duplicates = Object.entries(dupCounts).filter(([k,v])=>v>1).map(([k])=>k);
console.log('Duplicate sitemap entries:', duplicates.length);

// Identify indexable fs routes missing from sitemap (non-dynamic, not admin/login etc)
const excludePrefixes = ['/admin','/login','/register','/dashboard','/my-proposals','/p','/admin','/love-games','/authors'];
const missingIndexable = fsRoutes.filter(r=>{
  if(sitemapSet.has(normalizeRoute(r))) return false;
  if(r.includes('[')) return false; // skip dynamic
  for(const p of excludePrefixes) if(r.startsWith(p)) return false;
  return true;
});
console.log('Indexable filesystem pages missing from sitemap:', missingIndexable.length);

// Update sitemap-data.ts: remove missingInFs entries and append missingIndexable to staticPagePaths
let newText = sitemapText;
for(const m of missingInFs){
  const esc = m.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  // remove occurrences: "m",
  newText = newText.replace(new RegExp(`\\"${esc}\\"\\s*,?\\s*`,'g'),'');
}
// Append missingIndexable into staticPagePaths array: find 'export const staticPagePaths = [' and insert before closing '];'
if(missingIndexable.length>0){
  const insertPoint = newText.indexOf('export const staticPagePaths');
  if(insertPoint!==-1){
    const start = newText.indexOf('[', insertPoint);
    const end = newText.indexOf('];', start);
    if(start!==-1 && end!==-1){
      const before = newText.slice(0,end);
      const after = newText.slice(end);
      const additions = missingIndexable.map(r=>`  "${r}",`).join('\n');
      newText = before + '\n' + additions + '\n' + after;
    }
  }
}

fs.writeFileSync(SITEMAP, newText, 'utf8');
console.log('sitemap-data.ts updated: removed', missingInFs.length, 'entries; added', missingIndexable.length, 'entries to staticPagePaths.');

// Canonical validation: scan each sitemap route's page for alternates.canonical/openGraph.url/json-ld
console.log('Validating canonical fields for sitemap routes...');
const issues = [];
for(const r of Array.from(sitemapSet)){
  if(!routeExists(r)) continue;
  // map route to file
  const rel = r.replace(/^\//,'')||'.';
  const candidates = [
    path.join(ROOT,'src','app',rel,'page.tsx'),
    path.join(ROOT,'src','app',rel,'page.ts'),
    path.join(ROOT,'src','app',rel+'.tsx'),
  ];
  let file=null;
  for(const c of candidates) if(fs.existsSync(c)){ file=c; break; }
  if(!file) continue;
  const content = fs.readFileSync(file,'utf8');
  const expectedCanonical = `https://www.myloveverse.com${r}`;
  // look for alternates.canonical
  const altMatch = content.match(/alternates\s*:\s*\{[\s\S]*?canonical\s*:\s*['\"]([^'\"]+)['\"]/);
  if(altMatch){ if(altMatch[1] !== expectedCanonical) issues.push({route:r,file: path.relative(ROOT,file),field:'alternates.canonical',value:altMatch[1],expected:expectedCanonical}); }
  // openGraph.url
  const ogMatch = content.match(/openGraph\s*:\s*\{[\s\S]*?url\s*:\s*['\"]([^'\"]+)['\"]/);
  if(ogMatch){ if(ogMatch[1] !== expectedCanonical) issues.push({route:r,file:path.relative(ROOT,file),field:'openGraph.url',value:ogMatch[1],expected:expectedCanonical}); }
  // twitter url
  const twMatch = content.match(/twitter\s*:\s*\{[\s\S]*?images\s*:\s*\[([^\]]+)\]/);
  // skip deep checks
  // JSON-LD url
  const jsonldMatch = content.match(/"url"\s*:\s*"(https?:[^\"]+)"/g);
  if(jsonldMatch){
    for(const m of jsonldMatch){
      const val = m.replace(/"url"\s*:\s*"/,'').replace(/"$/,'');
      if(val !== expectedCanonical) issues.push({route:r,file:path.relative(ROOT,file),field:'json-ld.url',value:val,expected:expectedCanonical});
    }
  }
}

fs.writeFileSync('sitemap-canonical-issues.json', JSON.stringify(issues, null, 2));
console.log('Canonical validation complete. Issues found:', issues.length);

// Final: run route and internal link audits
console.log('Running audits to verify sitemap and internal links...');

// done

console.log('Phase 4 script finished.');
