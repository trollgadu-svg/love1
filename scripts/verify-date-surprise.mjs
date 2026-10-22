import fs from "node:fs";
import {chromium,request} from "playwright";
const base="http://127.0.0.1:3100";
const out="docs/date-surprise-gsc";
const source=JSON.parse(fs.readFileSync(`${out}/exports-audit.json`,"utf8"));
const redirects=JSON.parse(fs.readFileSync(`${out}/new-redirects.json`,"utf8"));
const client=await request.newContext({timeout:90000});
const coverage=[];const unique=[...new Set(source.coverage.map(r=>new URL(r.url).pathname+new URL(r.url).search))];let next=0;
await Promise.all(Array.from({length:4},async()=>{while(next<unique.length){const path=unique[next++];try{
 const response=await client.get(base+path,{maxRedirects:0});const type=response.headers()['content-type']||'';const html=type.includes('text/html')?await response.text():'';
 coverage.push({path,status:response.status(),type,location:response.headers().location||null,canonical:html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]||null,noindex:/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/.test(html)});
 }catch(error){coverage.push({path,error:error.message});}}}));
const redirectChecks=[];
for(const [from,to] of Object.entries(redirects)){
 const first=coverage.find(r=>r.path===from)||{};const response=await client.get(base+to,{maxRedirects:0});
 let target=null;try{target=new URL(first.location,base).pathname;}catch{}
 redirectChecks.push({from,to,status:first.status,target,targetStatus:response.status(),pass:[301,308].includes(first.status)&&target===to&&response.status()===200});
}
const content=[];
const manifest=JSON.parse(fs.readFileSync('.next/prerender-manifest.json','utf8')).routes;
const dateRoutes=Object.keys(manifest).filter(r=>r.startsWith('/date-ideas/')&&!r.endsWith('/opengraph-image'));
for(const path of [...dateRoutes,'/contact-us-surprise','/birthday-surprise','/anniversary-surprise','/proposal-surprise']){
 const response=await client.get(base+path);const html=await response.text();
 const staticSource=`src/app${path}/page.tsx`;const dateTemplate=path.startsWith('/date-ideas/')?(fs.existsSync(staticSource)?(fs.readFileSync(staticSource,'utf8').includes('DateIdeasLocationPage')?'location':'custom'):'dynamic'):null;
 content.push({path,dateTemplate,status:response.status(),canonical:html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],hasPracticalPlan:html.includes('id="date-plan"'),hasVenueNote:html.includes('Venue examples and budget'),hasSurpriseBrief:html.includes('What to prepare'),hasServiceDirectory:html.includes('id="surprise-options"'),hasUnsupportedDateScore:html.includes('Romance Score')});
}
const sitemapResponse=await client.get(base+'/sitemap.xml');const sitemap=await sitemapResponse.text();
const sitemapServices=['/contact-us-surprise','/birthday-surprise','/anniversary-surprise','/proposal-surprise'].map(path=>({path,inSitemap:sitemap.includes('https://www.myloveverse.com'+path+'</loc>')}));
const live=[];
for(const url of ['http://myloveverse.com/','https://myloveverse.com/','https://www.myloveverse.com/'])try{const res=await client.get(url,{maxRedirects:0,timeout:20000});live.push({url,status:res.status(),location:res.headers().location||null});}catch(error){live.push({url,error:error.message});}
const giftResponse=await client.get(base+'/gifts/valentines-day-gifts');const giftHtml=await giftResponse.text();const giftLinkCheck={status:giftResponse.status(),oldCompareHrefAbsent:!giftHtml.includes('href="/compare"'),giftFinderHrefPresent:giftHtml.includes('href="/gift-finder"')};
await client.dispose();
const summary={coverageScope:'Local path and query behaviour; historical host/protocol is not reproduced by localhost requests.',coverage,redirectChecks,content,sitemapServices,liveHostChecks:live,giftLinkCheck};
fs.writeFileSync(`${out}/runtime-validation.json`,JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify({coveragePaths:coverage.length,requestErrors:coverage.filter(r=>r.error).length,redirectChecks,contentRoutes:content.length,sitemapServices,liveHostChecks:live},null,2));
const browser=await chromium.launch();const ui=[];
const paths=['/date-ideas','/date-ideas/birthday-date-ideas','/date-ideas/first-date-ideas','/date-ideas/rainy-day-date-ideas','/date-ideas/anniversary-date-ideas','/date-ideas/long-distance-date-ideas','/date-ideas/india','/date-ideas/world','/date-ideas/hyderabad','/date-ideas/mumbai','/date-ideas/jaipur','/date-ideas/bangalore','/contact-us-surprise','/birthday-surprise','/anniversary-surprise','/proposal-surprise'];
try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript(()=>localStorage.setItem('loveverse-analytics-consent-v1','declined'));
  await context.route('**/*',r=>r.request().headers()['next-router-prefetch']?r.abort():r.continue());
  for(const path of paths){
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   try{
    const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:120000});
    await page.locator('h1').first().waitFor({state:'visible',timeout:30000});await page.waitForTimeout(700);
    const metrics=await page.evaluate(()=>({overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),h1:[...document.querySelectorAll('h1')].map(e=>e.textContent.trim()),unlabeledInputs:[...document.querySelectorAll('input:not([type="hidden"]),select,textarea')].filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).map(e=>e.name||e.placeholder||e.tagName),brokenVisibleImages:[...document.images].filter(e=>e.complete&&e.naturalWidth===0&&e.getBoundingClientRect().top<innerHeight&&e.getBoundingClientRect().bottom>0).map(e=>e.currentSrc)}));
    let birthdayFilter=null;let directoryLinks=null;
    if(path==='/date-ideas'){
     const button=page.getByRole('button',{name:'Birthday',exact:true});await button.click();await page.waitForFunction(()=>[...document.querySelectorAll('button')].some(b=>b.textContent.trim()==='Birthday'&&b.getAttribute('aria-pressed')==='true'));
     const grid=button.locator('xpath=ancestor::section[1]');birthdayFilter={pressed:await button.getAttribute('aria-pressed'),matchingLinks:await grid.locator('a[href="/date-ideas/birthday-date-ideas"]').count()};
    }
    if(path==='/contact-us-surprise'){
     directoryLinks=await page.locator('#surprise-options a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));
     await page.locator('#surprise-options').scrollIntoViewIfNeeded();
    }
    const row={path,width,status:response.status(),...metrics,birthdayFilter,directoryLinks,errors};ui.push(row);
    if(width===390&&['/date-ideas','/date-ideas/birthday-date-ideas','/contact-us-surprise','/birthday-surprise'].includes(path))await page.screenshot({path:`${out}/${path.slice(1).replaceAll('/','_')}-${width}.png`,animations:'disabled',timeout:20000});
    console.log(JSON.stringify({path,width,overflow:metrics.overflow,h1:metrics.h1.length,unlabeled:metrics.unlabeledInputs.length,errors:errors.length,birthdayFilter}));
   }catch(error){ui.push({path,width,error:error.message,errors});}
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close();fs.writeFileSync(`${out}/browser-validation.json`,JSON.stringify(ui,null,2)+'\n');}
const failures=ui.filter(r=>r.error||r.status!==200||r.overflow>0||r.h1.length!==1||r.unlabeledInputs.length||r.errors.length||r.birthdayFilter&&r.birthdayFilter.matchingLinks===0);
const contentFailures=content.filter(r=>r.status!==200||r.canonical!==`https://www.myloveverse.com${r.path}`||r.hasUnsupportedDateScore||r.dateTemplate==='dynamic'&&!r.hasPracticalPlan||r.dateTemplate==='location'&&!r.hasVenueNote||r.path==='/contact-us-surprise'&&!r.hasServiceDirectory||['/birthday-surprise','/anniversary-surprise','/proposal-surprise'].includes(r.path)&&!r.hasSurpriseBrief);
fs.writeFileSync(`${out}/verification-summary.json`,JSON.stringify({browserCases:ui.length,browserFailures:failures,contentRoutes:content.length,contentFailures,redirectFailures:redirectChecks.filter(r=>!r.pass),sitemapServices,coverageRequestErrors:coverage.filter(r=>r.error)},null,2)+'\n');
console.log(JSON.stringify({browserCases:ui.length,browserFailures:failures,contentFailures},null,2));
if(failures.length||contentFailures.length||redirectChecks.some(r=>!r.pass)||sitemapServices.some(r=>!r.inSitemap))process.exitCode=1;
