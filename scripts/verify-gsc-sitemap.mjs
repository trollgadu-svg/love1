import { request } from 'playwright';
import fs from 'node:fs';
const base = process.env.GSC_TEST_BASE_URL || 'http://127.0.0.1:3100';
const client = await request.newContext({ timeout: 120000 });
const response = await client.get(base+'/sitemap.xml');
if(response.status()!==200)throw new Error('Sitemap unavailable');
const xml = await response.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const results=[];
let next=0;
async function worker(){
 while(next<urls.length){
  const url=urls[next++];
  const path=new URL(url).pathname;
  try {
   const res=await client.get(base+path,{maxRedirects:0});
   const body=await res.text();
   const head=body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
   const canonical=head.match(/<link\b(?=[^>]*rel="canonical")(?=[^>]*href="([^"]+)")[^>]*>/)?.[1];
   const h1=/<h1\b/i.test(head);
   const noindex=/<meta\b(?=[^>]*name="robots")(?=[^>]*content="[^"]*noindex)[^>]*>/i.test(head);
   results.push({url,status:res.status(),canonical,h1,noindex});
  }catch(error){results.push({url,error:error.message});}
  if(results.length%100===0)console.log('Checked sitemap URLs:',results.length);
 }
}
try{
 await Promise.all(Array.from({length:4},worker));
 const issues=results.filter(r=>r.status!==200||r.noindex||r.canonical?.replace(/\/$/,'')!==r.url.replace(/\/$/,''));
 const summary={total:results.length,issues,without_h1:results.filter(r=>!r.h1),results};
 fs.writeFileSync('docs/gsc-sitemap-validation.json',JSON.stringify(summary,null,2)+'\n');
 console.log(JSON.stringify({total:results.length,issues:issues.length,without_h1:summary.without_h1.length}));
 if(issues.length)process.exitCode=1;
}finally{await client.dispose();}
