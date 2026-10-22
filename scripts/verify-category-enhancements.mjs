import fs from "node:fs";
import {chromium,request} from "playwright";
const base="http://127.0.0.1:3100";
const output="docs/category-quality";
fs.mkdirSync(output,{recursive:true});
const source=JSON.parse(fs.readFileSync(`${output}/source-audit.json`,"utf8"));
const contentChecks=[];
const client=await request.newContext({timeout:120000});
const cases=[];
for(const item of source.travelDestinations){
 const family={honeymoonDestinations:"honeymoon-destinations",proposalDestinations:"proposal-destinations",romanticDestinations:"romantic-destinations"}[item.family];
 cases.push({route:`/travel/${family}/${item.slug}`,expect:"Choosing a base for",absent:["every moment can feel more romantic than the one before it","This long-form guide is meant to support every destination","Romance Score"]});
}
for(const item of source.giftCategories) cases.push({route:`/gifts/${item.category}`,expect:"Before you order"});
for(const style of ["secure","anxious","avoidant","fearful-avoidant"])cases.push({route:`/attachment-style/${style}`,expect:"A communication example to practise",absent:["% of Population"]});
for(const slug of ["maldives-vs-bali","goa-vs-maldives","paris-vs-santorini","kashmir-vs-manali"])cases.push({route:`/compare/${slug}`,expect:"Make the decision with your actual itinerary",absent:["10/10","60-70%","Our expert comparison"]});
for(const family of ["messages","quotes"]){
 for(const entry of fs.readdirSync(`src/app/${family}`,{withFileTypes:true}).filter(d=>d.isDirectory())){
  const file=`src/app/${family}/${entry.name}/page.tsx`;
  const detail=`src/app/${family}/${entry.name}/[page]/page.tsx`;
  const markup=(fs.existsSync(file)?fs.readFileSync(file,"utf8"):"")+(fs.existsSync(detail)?fs.readFileSync(detail,"utf8"):"");
  if(fs.existsSync(file)&&markup.includes(family==="messages"?"MessageCollectionPage":"QuoteCollectionPage"))cases.push({route:`/${family}/${entry.name}`,expect:"Example to adapt",absent:[">AI Summary<",">Voice Search Answer<",">Featured Snippet<"]});
 }
}
cases.push({route:"/company",expect:"How LoveVerse works"},{route:"/love-stories/submit",expect:"Send a love story inquiry"});
let index=0;
await Promise.all(Array.from({length:4},async()=>{while(index<cases.length){const item=cases[index++];try{
 const response=await client.get(base+item.route);const html=await response.text();
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
 contentChecks.push({...item,status:response.status(),canonical,pass:response.status()===200&&html.includes(item.expect)&&!(item.absent||[]).some(t=>html.includes(t))&&canonical===`https://www.myloveverse.com${item.route}`});
 }catch(error){contentChecks.push({...item,pass:false,error:error.message});}}}));
await client.dispose();
fs.writeFileSync(`${output}/route-content-validation.json`,JSON.stringify(contentChecks,null,2)+"\n");
console.log(JSON.stringify({contentRoutes:contentChecks.length,failed:contentChecks.filter(r=>!r.pass)},null,2));
const routes=["/company","/love-stories/submit","/share-your-story","/attachment-style/secure","/attachment-style/anxious","/attachment-style/avoidant","/attachment-style/fearful-avoidant","/travel/honeymoon-destinations","/travel/proposal-destinations","/travel/romantic-destinations","/travel/best-honeymoon-destinations","/travel/best-proposal-destinations","/travel/honeymoon-destinations/maldives-honeymoon-guide","/travel/romantic-destinations/kyoto-romance-guide","/travel/proposal-destinations/paris-proposal-guide","/compare/maldives-vs-bali","/compare/goa-vs-maldives","/compare/paris-vs-santorini","/compare/kashmir-vs-manali","/gifts/apology-gifts","/gifts/under-500","/gifts/gifts-for-wife","/gifts/experience-gifts","/messages/paragraphs-for-girlfriend","/quotes/sad-love-quotes","/proposal-ideas/beach-proposals","/love-tools/categories/relationship-health"];
if(process.env.CATEGORY_CONTENT_ONLY==="1")process.exit(contentChecks.some(r=>!r.pass)?1:0);
const browser=await chromium.launch();const ui=[];
try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript(()=>localStorage.setItem("loveverse-analytics-consent-v1","declined"));
  await context.route("**/*",r=>r.request().headers()["next-router-prefetch"]?r.abort():r.continue());
  for(const route of routes){
   const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   try{
    const response=await page.goto(base+route,{waitUntil:"domcontentloaded",timeout:120000});
    await page.locator("h1").first().waitFor({state:"visible",timeout:20000});
    await page.waitForTimeout(500);
    const metrics=await page.evaluate(()=>({overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),h1:[...document.querySelectorAll('h1')].map(e=>e.textContent.trim()),unlabeledInputs:[...document.querySelectorAll('input:not([type="hidden"])')].filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).map(e=>e.name||e.placeholder),brokenVisibleImages:[...document.images].filter(e=>e.complete&&e.naturalWidth===0&&e.getBoundingClientRect().top<innerHeight&&e.getBoundingClientRect().bottom>0).map(e=>e.currentSrc)}));
    if(route.includes("best-honeymoon")||route.includes("best-proposal")){
     const button=page.locator('#filters button[aria-pressed="false"]').first();
     if(await button.count()){
      const label=(await button.innerText()).trim();
      const chosen=page.locator('#filters').getByRole('button',{name:label,exact:true});
      await chosen.click();
      await page.waitForFunction(label=>[...document.querySelectorAll('#filters button')].some(b=>b.textContent.trim()===label&&b.getAttribute('aria-pressed')==='true'),label);
      metrics.filterLabel=label;
      metrics.filterPressed=await chosen.getAttribute('aria-pressed');
     }
    }
    const record={route,width,status:response.status(),...metrics,errors};ui.push(record);
    if(width===390&&route==="/compare/maldives-vs-bali")await page.getByRole("heading",{name:"Make the decision with your actual itinerary",exact:true}).scrollIntoViewIfNeeded();
    if(width===390&&["/compare/maldives-vs-bali","/travel/best-honeymoon-destinations","/company","/love-stories/submit"].includes(route))await page.screenshot({path:`${output}/${route.slice(1).replaceAll('/', '_')}-${width}.png`,animations:"disabled",timeout:20000});
    console.log(JSON.stringify({route,width,overflow:metrics.overflow,errors:errors.length}));
   }catch(error){ui.push({route,width,error:error.message,errors});}
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close();fs.writeFileSync(`${output}/browser-validation.json`,JSON.stringify(ui,null,2)+"\n");}
const failures=ui.filter(r=>r.error||r.status!==200||r.overflow>0||r.h1.length!==1||r.unlabeledInputs.length||r.errors.length||r.filterPressed==="false");
console.log(JSON.stringify({browserCases:ui.length,failed:failures},null,2));
if(contentChecks.some(r=>!r.pass)||failures.length)process.exitCode=1;
