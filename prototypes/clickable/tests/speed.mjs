import {createRequire} from 'module';const {chromium}=createRequire('/home/brnsr/career-ops/package.json')('playwright');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),c=await p.context().newCDPSession(p);
await p.goto('file:///home/brnsr/Work/portfolio/prototypes/clickable/sample.html');await c.send('Performance.enable');await c.send('Emulation.setCPUThrottlingRate',{rate:6});
const T=async()=>(await c.send('Performance.getMetrics')).metrics.find(m=>m.name=='TaskDuration').value;
await p.waitForTimeout(4000);let a=await T();await p.waitForTimeout(3000);console.log('idle cpu %',((await T()-a)/3*100).toFixed(1));
a=await T();const f=await p.evaluate(()=>new Promise(r=>{const d=[];let l=performance.now(),s=l;(function g(n){d.push(n-l);l=n;scrollBy(0,9);n-s<9000?requestAnimationFrame(g):r(d.slice(2).sort((x,y)=>x-y))})(l)}));
console.log('scroll: fps',(f.length/9).toFixed(0),'p95 ms',f[f.length*.95|0].toFixed(0),'worst',f.at(-1).toFixed(0),'cpu %',((await T()-a)/9*100).toFixed(0));await b.close()
