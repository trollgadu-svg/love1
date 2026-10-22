import fs from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const inventory=JSON.parse(fs.readFileSync('docs/gsc-collection-inventory.json','utf8'));
const collections=[];
for(const row of inventory){
 const route=fs.readFileSync(`src/app/${row.family}/${row.slug}/[page]/page.tsx`,'utf8');
 if(!new RegExp(`import\\s*\\{[^}]*\\b${row.name}\\b[^}]*\\}`).test(route))continue;
 const mod=await import(pathToFileURL(resolve(row.file)).href);
 collections.push({route:`/${row.family}/${row.slug}`,values:new Set(mod[row.name].map(s=>s.trim().toLowerCase()))});
}
const overlaps=[];
for(let i=0;i<collections.length;i++)for(let j=i+1;j<collections.length;j++){
 const a=collections[i],b=collections[j];
 const shared=[...a.values].filter(s=>b.values.has(s)).length;
 if(shared)overlaps.push({a:a.route,b:b.route,shared,percent_of_smaller_collection:Number((100*shared/Math.min(a.values.size,b.values.size)).toFixed(2))});
}
overlaps.sort((a,b)=>b.percent_of_smaller_collection-a.percent_of_smaller_collection);
fs.writeFileSync('docs/gsc-cross-collection-overlap.json',JSON.stringify({active_collections:collections.length,note:'Exact shared strings are review candidates, not proof of a policy violation or external copying.',overlaps},null,2)+'\n');
console.log(JSON.stringify(overlaps.slice(0,8),null,2));
