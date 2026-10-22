import {chromium} from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser=await chromium.launch();const rows=[];
try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript(()=>localStorage.setItem("loveverse-analytics-consent-v1","declined"));
  await context.route("**/*",r=>r.request().headers()["next-router-prefetch"]?r.abort():r.continue());
  for(const route of ["/travel","/travel/best-honeymoon-destinations","/travel/best-proposal-destinations","/travel/best-romantic-destinations"]){
   const page=await context.newPage();const errors=[];page.on("pageerror",e=>errors.push(e.message));
   const response=await page.goto("http://127.0.0.1:3101"+route,{waitUntil:"domcontentloaded",timeout:180000});
   await page.locator("h1").waitFor({state:"visible",timeout:60000});
   await page.waitForTimeout(500);
   const body=await page.locator("body").innerText();
   assert.equal(response.status(),200);
   assert(!body.includes("Stories From Real Couples"));
   assert(!body.includes("Real Couple Stories"));
   assert(!body.includes("Nina & Arjun"));
   assert(!body.includes("Priya & Rahul"));
   const load=page.getByRole("button",{name:/Load More Destinations/});
   const hasMore=await load.count();
   if(hasMore){await load.click();await load.waitFor({state:"detached"});}
   let filterLabel=null;
   if(route!=="/travel"){
    const first=page.locator('#filters button[aria-pressed="false"]').first();
    filterLabel=(await first.innerText()).trim();
    await page.locator('#filters').getByRole('button',{name:filterLabel,exact:true}).click();
    await page.waitForFunction(label=>[...document.querySelectorAll('#filters button')].some(b=>b.textContent.trim()===label&&b.getAttribute('aria-pressed')==='true'),filterLabel);
   }else assert.equal(await page.getByRole("columnheader",{name:"Rating",exact:true}).count(),0);
   const overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));
   assert.equal(overflow,0);assert.deepEqual(errors,[]);
   rows.push({route,width,status:response.status(),unsupportedTestimonialsAbsent:true,overviewRatingColumnChecked:route==="/travel",loadMoreChecked:!!hasMore,filterLabel,overflow,errors});
   if(width===390&&route.includes('best-honeymoon'))await page.screenshot({path:'docs/category-quality/travel-final-filter-390.png',animations:'disabled'});
   console.log(JSON.stringify(rows.at(-1)));
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close();fs.writeFileSync('docs/category-quality/travel-trust-runtime.json',JSON.stringify({mode:'development compilation of final testimonial cleanup; preceding production pass is recorded separately',cases:rows},null,2)+'\n');}
