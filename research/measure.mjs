import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire('/home/brnsr/career-ops/')('playwright');
const S=['https://bruno-simon.com','https://wodniack.dev','https://www.197historiasilustradas.com','https://elliott.mangham.dev','https://gregorylalle.com','https://leeroy.ca','https://pacomepertant.com','https://www.art-yakushev.com','https://adamperlis.com','https://konrad.design','https://joncphillips.com','https://kubeandpill.xyz','https://gabrielmorais.work','https://tasos.outboxed.net','https://robinbobina.art','https://laurent.fyi','https://andikadevs.space','https://ahm.et','https://lynnandtonic.com','https://www.cassie.codes','https://rauno.me','https://www.joshwcomeau.com','https://www.taniarascia.com','https://jdittmann.com'];
const b=await chromium.launch();const out=[];
async function one(u){const n=new URL(u).hostname.replace('www.','');const r={n};
 for(const k of ['d','m']){const c=await b.newContext(k=='d'?{viewport:{width:1280,height:800}}:{viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await c.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){(window.__c??=[]).push(t);return g.call(this,t,...a)}});
 const p=await c.newPage();const s=await c.newCDPSession(p);let by=0,rq=0;await s.send('Network.enable');await s.send('Performance.enable');s.on('Network.loadingFinished',e=>{by+=e.encodedDataLength;rq++});
 const T=async()=>(await s.send('Performance.getMetrics')).metrics.find(m=>m.name=='TaskDuration').value;
 try{await p.goto(u,{timeout:25000,waitUntil:'load'}).catch(e=>r.err=e.message.slice(0,40));await p.waitForTimeout(5000);const a=await T();await p.waitForTimeout(2000);const z=await T();
 await p.screenshot({path:`awards/${n}-${k}.png`,timeout:8000});
 if(k=='d'){r.MB=+(by/1048576).toFixed(1);r.reqs=rq;r.idleCPU=Math.round((z-a)/2*100)+'%';r.canvas=await p.evaluate(()=>[...new Set(window.__c||[])].join());r.h=await p.evaluate(()=>document.documentElement.scrollHeight);r.t=await p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,170))}
 else r.mMB=+(by/1048576).toFixed(1);
 }catch(e){r['e'+k]=e.message.slice(0,60)}await c.close().catch(()=>{})}
 console.log(JSON.stringify(r));}
const q=[...S];await Promise.all(Array.from({length:8},async()=>{while(q.length)await one(q.shift())}));await b.close();
