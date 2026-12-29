import {createRequire} from 'module';const {chromium}=createRequire('/home/brnsr/career-ops/package.json')('playwright');
const D='/home/brnsr/Work/portfolio/prototypes/clickable/',S=process.argv[2],b=await chromium.launch();
const go=async(w,n,rm)=>{const p=await b.newPage({viewport:{width:w,height:900},reducedMotion:rm?'reduce':'no-preference'}),er=[],out=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()=='error'&&er.push(m.text()));
await p.goto('file://'+D+'sample.html');const sw=()=>p.evaluate(()=>document.documentElement.scrollWidth);
for(let i=0;i<13;i++){await p.locator('.chip').nth(i).click();out.push(await p.locator('.pt.on').count())}
await p.locator('.chip').nth(0).click();await p.waitForTimeout(500);await p.locator('#chips').evaluate(e=>e.closest('section').id='T');
await p.screenshot({path:S+'/'+n+'-home.png',fullPage:true});out.push('w'+await sw());
await p.locator('.pt[data-s]').click();
for(let i=0;i<7;i++){await p.locator(`#map [data-i="${i}"]`).click();const t=Date.now();await p.locator('[data-run]').click();
if(i==0&&!rm){await p.waitForTimeout(2900);await p.screenshot({path:S+'/'+n+'-sim.png',fullPage:true})}
await p.waitForFunction(()=>{const m=document.getElementById('msg').textContent;return m!='Working...'&&(window._l===m?++window._c>12:(window._l=m,window._c=0,false))},null,{polling:200,timeout:12000});
out.push('\n '+await p.locator('#msg').innerText()+' '+(Date.now()-t-2600)+'ms w'+await sw());await p.locator('[data-b]').first().click()}
await p.locator('.pt[data-p=billing]').click();out.push('\n grid->'+await p.locator('#d h2').innerText());
// leave mid-run
await p.locator('[data-run]').click();await p.waitForTimeout(500);await p.locator('.next[data-i]').click();await p.waitForTimeout(900);out.push('after leaving: '+await p.locator('#msg').innerText());
console.log(n,out.join(' '),'errors',er)};
await Promise.all([go(728,'d'),go(360,'m'),go(728,'r',true)]);await b.close()
