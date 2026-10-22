import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser=await chromium.launch();
const checks=[];
try{
 for(const width of [390,1280]){
  const context=await browser.newContext({viewport:{width,height:900}});
  await context.addInitScript(()=>localStorage.setItem('loveverse-analytics-consent-v1','declined'));
  await context.route('**/*',r=>r.request().headers()['next-router-prefetch']?r.abort():r.continue());
  const page=await context.newPage();
  await page.goto('http://127.0.0.1:3100/privacy-policy',{waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'Allow analytics cookies',exact:true}).waitFor();
  await page.locator('a[href="#main-content"]').focus();
  const closedFocus=[];
  for(let i=0;i<6;i++){
   await page.keyboard.press('Tab');
   const entry=await page.evaluate(()=>{
    const e=document.activeElement;
    return {name:e.getAttribute('aria-label')||e.textContent.trim().slice(0,70),inMenu:!!e.closest('#site-navigation-panel')};
   });
   closedFocus.push(entry);
   assert.equal(entry.inMenu,false,'Closed menu must not receive focus');
  }
  const trigger=page.getByRole('button',{name:'Open menu',exact:true});
  await trigger.click();
  const dialog=page.getByRole('dialog',{name:'Site navigation'});
  await dialog.waitFor();
  assert.equal(await dialog.locator(':focus').getAttribute('aria-label'),'Close navigation menu');
  await page.keyboard.press('Shift+Tab');
  assert.ok(await page.evaluate(()=>!!document.activeElement.closest('#site-navigation-panel')));
  for(let i=0;i<28;i++){
   await page.keyboard.press('Tab');
   assert.ok(await page.evaluate(()=>!!document.activeElement.closest('#site-navigation-panel')),'Open menu must contain Tab focus');
   assert.equal(await page.evaluate(()=>!!document.activeElement.closest('[inert]')),false);
  }
  await page.keyboard.press('Escape');
  await trigger.waitFor();
  assert.equal(await trigger.evaluate(e=>document.activeElement===e),true,'Escape restores trigger focus');
  await trigger.click();
  await page.getByRole('dialog',{name:'Site navigation'}).getByRole('link',{name:'Home',exact:true}).click();
  await page.waitForURL('http://127.0.0.1:3100/');
  await page.getByRole('button',{name:'Open menu',exact:true}).waitFor();
  checks.push({width,closedFocus,menuFocusContainment:true,escapeRestoresFocus:true,menuNavigation:true});
  await page.goto('http://127.0.0.1:3100/gifts',{waitUntil:'domcontentloaded'});
  await page.getByRole('heading',{name:'Luxury Romantic Gifts',level:1,exact:true}).waitFor();
  const layout=await page.evaluate(()=>{
   const heading=document.querySelector('h1').getBoundingClientRect();
   const image=document.querySelector('img[alt="Editorial luxury gift styling"]').getBoundingClientRect();
   return {headingTop:heading.top,imageTop:image.top,imageHeight:image.height,overflow:document.documentElement.scrollWidth-innerWidth};
  });
  assert.equal(layout.overflow,0);
  if(width===390){assert.ok(layout.headingTop<layout.imageTop);assert.ok(layout.headingTop<500);assert.equal(layout.imageHeight,280);}
  else assert.equal(layout.imageHeight,520);
  await page.screenshot({path:`docs/ui-audit/after/gifts-${width}.png`,animations:'disabled'});
  checks.push({width,giftsLayout:layout});
  await page.goto('http://127.0.0.1:3100/love-games/love-calculator',{waitUntil:'domcontentloaded'});
  const contrast=await page.locator('#yourName').evaluate(e=>getComputedStyle(e,'::placeholder').color);
  assert.ok(!contrast.includes('/ 0.25'));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
  await page.screenshot({path:`docs/ui-audit/after/love-games_love-calculator-${width}.png`,animations:'disabled'});
  checks.push({width,calculatorPlaceholder:contrast});
  await context.close();
 }
 fs.writeFileSync('docs/ui-audit/final-interaction-validation.json',JSON.stringify({checks},null,2)+'\n');
 console.log(JSON.stringify(checks,null,2));
}finally{await browser.close();}
