import {createRequire} from 'module';const {chromium}=createRequire('/home/brnsr/career-ops/package.json')('playwright');
const S=process.argv[2],b=await chromium.launch(),p=await b.newPage({viewport:{width:728,height:900}}),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file:///home/brnsr/Work/portfolio/prototypes/clickable/sample.html');
await p.evaluate(()=>{document.body.innerHTML='<div class="p" style="display:grid;grid-template-columns:repeat(4,300px);gap:30px 50px;width:1450px;padding:30px;background:#fff">'+['publishing','integrations','billing','production','ai','access','app','seera','check'].flatMap(k=>[0,250,700].map(t=>`<div data-t="${t}" style="height:170px">${D(k)}</div>`).concat('<i></i>')).join('')+'</div>';document.querySelectorAll('.dr').forEach(s=>{s.style.height='165px';s.style.width='300px'});
document.querySelectorAll('[data-t]').forEach(e=>{if(+e.dataset.t){e.firstChild.classList.add('go');e.getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=+e.dataset.t})}})});
await p.setViewportSize({width:1100,height:900});await p.screenshot({path:S+'/m.png',fullPage:true});console.log(er);await b.close()
