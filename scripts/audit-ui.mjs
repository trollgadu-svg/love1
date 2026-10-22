import { chromium } from 'playwright';
import fs from 'node:fs';
const output = process.env.UI_AUDIT_OUTPUT || 'docs/ui-audit';
fs.mkdirSync(output,{recursive:true});
const browser=await chromium.launch({headless:true});
const results=[];
const routes=['/','/privacy-policy','/love-games/love-calculator','/messages/paragraphs-for-girlfriend','/relationship-advice/communication','/attachment-style/secure','/travel/honeymoon-destinations','/share-your-story','/love-tools/relationship-compatibility-test','/gifts','/about','/company'];
try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1});
  await context.route('**/*',route=>{
   const req=route.request();const h=req.headers();
   if(h['next-router-prefetch']||h.purpose==='prefetch')return route.abort();
   if(req.url().includes('googletagmanager.com'))return route.abort();
   return route.continue();
  });
  for(const path of routes){
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   try{
    await page.goto('http://127.0.0.1:3100'+path,{waitUntil:'domcontentloaded',timeout:60000});
    await page.waitForTimeout(800);
    const stats=await page.evaluate(()=>{
     const visible=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'};
     const controls=[...document.querySelectorAll('input,textarea,select')].filter(visible);
     const consent=document.querySelector('[aria-label="Analytics preferences"]');
     return {title:document.title,h1:[...document.querySelectorAll('h1')].map(e=>e.textContent.trim()),overflow:document.documentElement.scrollWidth-innerWidth,
      overflowing:[...document.querySelectorAll('body *')].filter(e=>visible(e)&&e.getBoundingClientRect().right>innerWidth+2).slice(-12).map(e=>({tag:e.tagName,text:e.textContent?.trim().slice(0,60),width:Math.round(e.getBoundingClientRect().width)})),
      unlabeledInputs:controls.filter(e=>!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby')).map(e=>({type:e.type,placeholder:e.getAttribute('placeholder')})),
      brokenImages:[...document.images].filter(e=>e.complete&&e.naturalWidth===0&&visible(e)).map(e=>e.currentSrc).slice(0,8),
      consentHeight:consent?Math.round(consent.getBoundingClientRect().height):0,
      consentPadding:consent?getComputedStyle(consent).padding:null,
      consentButtons:consent?[...consent.querySelectorAll('button')].map(b=>({label:b.textContent,height:Math.round(b.getBoundingClientRect().height)})):[],
      mainWords:document.querySelector('#main-content')?.innerText.split(/\s+/).length};
    });
    const name=(path==='/'?'home':path.slice(1).replaceAll('/','_'))+'-'+width;
    if(['/','/privacy-policy','/love-games/love-calculator','/attachment-style/secure','/gifts'].includes(path))
     await page.screenshot({path:`${output}/${name}.png`,animations:'disabled',timeout:20000}).catch(e=>errors.push('Screenshot: '+e.message.split('\n')[0]));
    results.push({path,width,...stats,errors});
    console.log(JSON.stringify({path,width,overflow:stats.overflow,headings:stats.h1.length,unlabeled:stats.unlabeledInputs.length,brokenImages:stats.brokenImages.length,errors:errors.length}));
   }catch(e){results.push({path,width,error:e.message});}
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close();fs.writeFileSync(`${output}/results.json`,JSON.stringify(results,null,2)+'\n');}
