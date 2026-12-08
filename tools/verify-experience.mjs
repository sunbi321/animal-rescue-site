// Run against a local static server. Optional PLAYWRIGHT_MODULE points to an installed runtime.
import assert from 'node:assert/strict';
const {chromium} = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const base=process.env.SITE_URL || 'http://127.0.0.1:8177';
const browser=await chromium.launch({headless:true,channel:'chrome'});
let checks=0;
const errors=[];
const routes=['/','/admin.html','/animal-rescue.html','/privacy.html','/delete-account.html','/popora/','/popora/support.html','/popora/privacy.html','/popora/delete-account.html','/popora/notices/'];
function check(ok,message){checks++;assert.ok(ok,message);}
try {
 for(const width of [320,390,768,1440]){
  const context=await browser.newContext({viewport:{width,height:900},locale:'ja-JP'});
  await context.addInitScript(()=>localStorage.setItem('anshin-language','ko'));
  const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
  for(const route of routes){
   const response=await page.goto(base+route+'?lang=ko');await page.evaluate(()=>document.fonts.ready);
   // The notice mirror may be replaced by a live response (4-second timeout).
   if(route==='/popora/notices/') await page.waitForTimeout(4300);
   await page.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));});
   const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,lang:document.documentElement.lang,otherLanguage:/[\uac00-\ud7af\u3040-\u30ff\u4e00-\u9fff]/.test(document.body.innerText),broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src)}));
   check(response.ok(),`${width} ${route}: response`);check(!state.overflow,`${width} ${route}: horizontal overflow`);check(state.lang===((route==='/'||route==='/admin.html')?'ko':'en'),`${width} ${route}: language`);check(!state.broken.length,`${width} ${route}: broken images ${state.broken.join(", ")}`);
  }
  await page.goto(base);
  await page.getByRole('link',{name:'게임 소개'}).click();
  check(await page.locator('#play-title').isVisible(),'Game introduction');
  await page.goto(base+'/admin.html');
  const manifest=await (await page.request.get(base+'/version.json')).json();
  await page.waitForFunction(()=>document.getElementById('statAndroid').textContent!=='—');
  check(await page.locator('#latestVersion').inputValue()===manifest.latest_version,'Live version');
  check(Number(await page.locator('#androidBuild').inputValue())===manifest.min_supported_android_build,'Android build');
  check(Number(await page.locator('#iosBuild').inputValue())===manifest.min_supported_ios_build,'iOS build');
  if(base.startsWith('https://zoopuzzle.nyanko.world')) check(await page.locator('#publishBtn').isEnabled(),'Cloudflare publish action is available');
  await context.close();
 }
 const page=await browser.newPage();
 const links=new Set();
 for(const route of routes){await page.goto(base+route);for(const href of await page.locator('a[href]').evaluateAll(as=>as.map(a=>a.href).filter(h=>h.startsWith(location.origin))))links.add(href);}
 for(const href of links)check((await page.request.get(href)).ok(),'Working internal link '+href);
 check(!errors.length,'No runtime errors: '+errors.join(';'));
 const nojs=await browser.newPage({javaScriptEnabled:false});await nojs.goto(base);check(await nojs.locator('h1').isVisible(),'Core content available without JavaScript');check(await nojs.locator('a[href="./privacy.html"]').last().isVisible(),'Privacy policy accessible without JavaScript');
 console.log(JSON.stringify({checks,failures:0,widths:[320,390,768,1440],routes:routes.length,errors},null,2));
} finally {await browser.close();}
