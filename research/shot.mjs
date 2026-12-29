import {createRequire} from 'module';
const {chromium}=createRequire('/home/brnsr/career-ops/')('playwright');
const sites={brittany:'https://brittanychiang.com',leerob:'https://leerob.com',rauchg:'https://rauchg.com',josh:'https://www.joshwcomeau.com',antfu:'https://antfu.me',kent:'https://kentcdodds.com',lethain:'https://lethain.com',paco:'https://paco.me',bruno:'https://bruno-simon.com',maggie:'https://maggieappleton.com',tania:'https://www.taniarascia.com',cassidy:'https://cassidoo.co',emil:'https://emilkowal.ski',overreacted:'https://overreacted.io',addy:'https://addyosmani.com'};
let b;try{b=await chromium.launch()}catch{b=await chromium.launch({executablePath:process.argv[2]})}
await Promise.all(Object.entries(sites).map(async([n,u])=>{
 for(const [k,vp] of [['d',{width:1280,height:800}],['m',{width:390,height:800}]]){
  const c=await b.newContext({viewport:vp});const p=await c.newPage();let bytes=0;
  p.on('response',async r=>{try{bytes+=(await r.body()).length}catch{}});
  try{await p.goto(u,{timeout:40000,waitUntil:'load'});await p.waitForTimeout(3500);
   await p.screenshot({path:`${n}-${k}.png`});
   if(k=='d'){const t=await p.evaluate(()=>({h:document.documentElement.scrollHeight,t:document.body.innerText.slice(0,900)}));console.log('##',n,p.url(),'height',t.h,'KB(uncompressed)',Math.round(bytes/1024),'\n',t.t.replace(/\n+/g,' | '))}
  }catch(e){console.log('##',n,k,'FAIL',e.message.slice(0,120))}
  await c.close();}}));
await b.close();
