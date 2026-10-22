import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const routes=['/contact','/about','/editorial-policy','/faq','/disclaimer','/terms-and-conditions'];
const browser=await chromium.launch();const cases=[],links=new Set();
try {
 for(const width of [320,390,1280]) {
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript(()=>localStorage.setItem('loveverse-analytics-consent-v1','declined'));
  await context.route('**/*',r=>r.request().headers()['next-router-prefetch']?r.abort():r.continue());
  for(const route of routes){
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const response=await page.goto('http://127.0.0.1:3101'+route,{waitUntil:'domcontentloaded',timeout:180000});
   await page.locator('main h1').waitFor({timeout:60000});
   const canonical=await page.locator('link[rel=canonical]').getAttribute('href');
   const text=await page.locator('main').innerText();
   const hrefs=await page.locator('main a[href]').evaluateAll(nodes=>nodes.map(a=>a.getAttribute('href')));
   hrefs.filter(h=>h.startsWith('/')&&!h.startsWith('//')).forEach(h=>links.add(h));
   assert.equal(response.status(),200);assert.equal(canonical,'https://www.myloveverse.com'+route);
   assert.equal(await page.locator('main h1').count(),1);assert.equal(await page.locator('meta[name=robots][content*=noindex]').count(),0);
   if(route==='/contact'){
    assert(!text.includes('contact form above'));assert(text.includes('copy the address'));
    assert(hrefs.includes('mailto:loveverse.support@gmail.com'));assert(hrefs.includes('mailto:myloveverse.business@gmail.com'));
    assert(hrefs.includes('/love-stories/submit'));assert(hrefs.includes('/contact-us-surprise'));
   }
   if(route==='/editorial-policy'){assert(hrefs.includes('/love-stories/submit'));assert(!text.includes('all content receives a periodic review'));}
   if(route==='/faq'){
    const summary=page.locator('main summary').first();await summary.focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('main details').first().getAttribute('open'),'');
    await page.keyboard.press('Enter');assert.equal(await page.locator('main details').first().getAttribute('open'),null);
    const anchor=page.locator('main a[href^="#"]').first();await anchor.click();
    const id=(await anchor.getAttribute('href')).slice(1);assert.equal(await page.locator(`[id="${id}"]`).count(),1);
   }
   const overflow=await page.evaluate(()=>Math.max(0,document.documentElement.scrollWidth-innerWidth));assert.equal(overflow,0,route+' overflows at '+width);
   assert.deepEqual(errors,[]);
   cases.push({route,width,status:response.status(),canonical,h1Count:1,overflow,errors,faqKeyboardChecked:route==='/faq'});
   if(width===390&&['/contact','/faq'].includes(route))await page.screenshot({path:'docs/trust-pages/'+route.slice(1)+'-390.png',animations:'disabled'});
   console.log(JSON.stringify(cases.at(-1)));await page.close();
  }
  await context.close();
 }
 const linkChecks=[];for(const route of links){const response=await fetch('http://127.0.0.1:3101'+route);linkChecks.push({route,status:response.status});assert.equal(response.status,200,route);}
 fs.writeFileSync('docs/trust-pages/runtime-validation.json',JSON.stringify({mode:'Next.js development compilation; no new production build',cases,linkChecks},null,2)+'\n');
}finally{await browser.close();fs.writeFileSync('docs/trust-pages/browser-cases.json',JSON.stringify(cases,null,2)+'\n');}
