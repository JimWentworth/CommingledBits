const flightRecords=[["2026-12-25","December 18 – December 25, 2026","The holiday week produced one new, practical faculty-facing AI resource and continued work on the infrastructure that makes our teaching and learning artifacts discoverable and reusable. The new model-selection guide gives instructors a way to compare AI tools against real teaching tasks. The Jetson archive now has a reproducible GitHub publishing and recovery workflow. January priorities remain the AI Fluency Toolkit, evidence from Summer AI Studio, and testing resources with their intended audiences.","../journal/2026-12-25.html"],["2026-12-20","December 19–20, 2026 — Mapping and navigating Jetson 3030","Expanded Jetson 3030 with an illustrated park map, a broader Explorer’s Passport and new ways to explore archival media and earlier design work.","../journal/2026-12-20.html"],["2026-12-18","December 11 – December 18, 2026","The Student AI Guidebook is ready for counselor feedback, and OLLI accepted Making Sense of AI for spring 2027. Work on the AI Fluency Certificate and Summer AI Studio focused on improving existing materials and clarifying how to evaluate their use. The AI Fluency Toolkit now has its own project record for reuse beyond the AAC&U presentation.","../journal/2026-12-18.html"],["2026-12-17","December 17, 2026 — Projection Room and Curiosity Cabinet","Expanded Jetson 3030 with a theater for browsing The Learning Brain videos and an interactive cabinet for discovering journal artifacts.","../journal/2026-12-17.html"],["2026-12-04","The Learning Brain","Developed a coordinated learning science presentation series covering memory formation, working memory, task switching, consolidation and related cognitive processes.","../journal/2026-12-04.html"],["2026-12-04","CITL workshop coordination","Initiated an audit of workshop, training and module resources across the CITL website, associated calendars and external resource pages.","../journal/2026-12-04.html"],["2026-12-04","Speech and Hearing Science","Prepared a December 4 departmental presentation in collaboration with Mary Flaherty, addressing generative AI, teaching, student learning and clinical preparation.","../journal/2026-12-04.html"],["2026-12-04","Uni High AI Day","Participated in a planning committee meeting.","../journal/2026-12-04.html"],["2026-12-04","Campus AI infrastructure","Participated in a cross-campus discussion with NCSA and other university technology stakeholders exploring infrastructure requirements for responsible, secure and scalable AI adoption at Illinois.","../journal/2026-12-04.html"],["2026-11-20","AI Fluency module visual identity","Expanded and refined a coordinated collection of module cover designs addressing responsible AI use, student concerns, environmental responsibility, environmental justice, the future of work and AI data centers.","../journal/2026-11-20.html"],["2026-11-20","Asian American Studies workshop","Developed a 19-slide discipline-specific workshop for the Ethnic and Gender Studies cluster, emphasizing authorship, independent writing, critical evaluation of AI outputs and practical experimentation.","../journal/2026-11-20.html"],["2026-11-13","November 9 assessment workshop","Delivered Assessing What Students Know in the Age of AI, co-sponsored with the Office of the Provost, featuring faculty perspectives from Colleen King, Konstantinos Kourtikakis and Mary Flaherty.","../journal/2026-11-13.html"],["2026-11-13","Module and badge development","Developed module and badge materials on learning and literacy in the age of AI, including a short video sequence, knowledge check and optional practice activity.","../journal/2026-11-13.html"],["2026-11-13","Flexible faculty development pathways","Refined a visual model communicating multiple entry points into responsible AI integration, from asynchronous foundational learning through project support and advanced integration.","../journal/2026-11-13.html"],["2026-11-06","CITL AI Weekly","Developed and revised a sample newsletter connecting faculty with AI Fluency resources, Summer AI Studio, campus partnerships and practical AI tool tips.","../journal/2026-11-06.html"],["2026-11-06","Assessment activity prototypes","Created and revised HTML-based workshop activities addressing instructional context, assessment constraints and AI use.","../journal/2026-11-06.html"]]
const portal=document.createElement('dialog')
portal.id='portal';portal.setAttribute('aria-labelledby','portalTitle');document.body.append(portal)
const destinations=[
 ['Learning Brain',/Learning Brain/i,'#51e8ea'],
 ['AI fluency',/fluency|certificate|essentials|literacy|Hands-On/i,'#ffae65'],
 ['Canvas & H5P',/Canvas|H5P/i,'#b8a2ff'],
 ['Faculty workshops',/workshop|studio|faculty|training|conference|facilitation/i,'#89efaf'],
 ['Prompts & models',/prompt|customizing|models|llms|rag docs/i,'#ff81ab'],
 ['Tools & tutorials',/tool|tips|tutorial|demos/i,'#64bdff'],
 ['Other projects',/.*/,'#ffdb88']
].map(([title,test,color])=>({title,test,color,items:[]}))
for(const a of art)destinations.find(d=>d.test.test(a[2])).items.push(a)
destinations.push({title:'All journal artifacts',items:art,color:'#64fff1'},{title:'Featured projects',items:art.filter(a=>thumbs[a[1]]).slice(0,30),color:'#ff936c'})
let pos=0,logIndex=0
const two=n=>String(n).padStart(2,'0')
function openDisplay(title,html){
portal.onkeydown=null;portal.innerHTML=`<div class=pHead><h2 id=portalTitle>${title}</h2><button aria-label="Close panel" onclick="portal.close()">✕</button></div>${html}`
projectDisplay(portal,title==='Mission log'?2:1)
portal.scrollTop=0
}
function missions(){window.folioStamp('log');
const total=flightRecords.length
openDisplay('Mission log',`<div class=logLayout><div class=entries>${flightRecords.map(([date,name],i)=>`<button><small>${two(total-i)} / ${date.slice(5)}</small>${esc(name)}</button>`).join('')}</div><section class=entry></section></div>`)
const buttons=[...portal.querySelectorAll('.entries button')]
portal.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();buttons[(logIndex+(e.key==='ArrowRight'?1:total-1))%total].click();buttons[logIndex].focus()}}
function select(i){
logIndex=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
window.travelStamp?.(flightRecords[i][1])
let [date,title,detail,path]=flightRecords[i]
portal.querySelector('.entry').innerHTML=`<small>MISSION ${two(total-i)} / ${total} &nbsp; · &nbsp; ${date}</small><h3>${esc(title)}</h3><p>${esc(detail)}</p><a class=link href="${new URL(path,root+'artifacts/index.html')}" target=_blank rel=noopener>Read journal entry ↗</a><div class=steer><button aria-label="Previous log">◀</button><small>${total} journal logs</small><button aria-label="Next log">▶</button></div>`
const bars=document.createElement('div')
bars.className='logBars'
buttons.forEach((button,j)=>{
 const bar=document.createElement('button')
 bar.title=flightRecords[j][1];bar.setAttribute('aria-label','Mission '+(total-j)+' '+bar.title);bar.setAttribute('aria-pressed',i===j)
 bar.onclick=()=>{select(j);buttons[j].scrollIntoView({block:'nearest'});portal.querySelectorAll('.logBars button')[j].focus({preventScroll:true})}
 bars.append(bar)
})
portal.querySelector('.entry').append(bars)
portal.querySelectorAll('.steer button').forEach((b,j)=>b.onclick=()=>{let k=(i+(j?1:total-1))%total;select(k);buttons[k].scrollIntoView({block:'nearest'});portal.querySelectorAll('.steer button')[j].focus()})
}
buttons.forEach((b,i)=>b.onclick=()=>select(i));select(logIndex);buttons[logIndex].scrollIntoView({block:'nearest'})
}
function routes(){window.folioStamp('dest');
const N=destinations.length
openDisplay('Artifact destinations',`<div class=orbit>${destinations.map((d,i)=>`<button class=world style="--hue:${d.color};--tilt:${i*19-50}deg"><span class=planet></span><b>${d.title}</b><small>${num(d.items.length)} artifacts</small></button>`).join('')}</div>
<div class=steer><button aria-label="Previous destination">◀</button><div class=knob tabindex=0 role=slider aria-label="Destination dial" aria-valuemin=1 aria-valuemax=${N}><i></i></div><button aria-label="Next destination">▶</button></div>
<p class=hint>Turn the dial, scroll over the planets or use the arrow keys</p><div class=launchRow><button class=brief id=enterWorld></button><button id=allFiles>Search journal</button></div>`)
window.travelSeal?.(portal.querySelector(".launchRow"))
const knob=portal.querySelector('.knob'),orbit=portal.querySelector('.orbit'),worlds=[...orbit.children]
let angle=pos*40
function turn(step){
angle+=step*40;pos=(pos+step+N)%N
knob.style.setProperty('--angle',angle+'deg')
knob.setAttribute('aria-valuenow',pos+1);knob.setAttribute('aria-valuetext',destinations[pos].title)
worlds.forEach((b,i)=>{const offset=(i-pos+N+4)%N-4
b.style.setProperty('--x',offset);b.style.setProperty('--distance',Math.abs(offset));b.style.zIndex=10-Math.abs(offset);b.tabIndex=offset===0?0:-1;b.inert=Math.abs(offset)>2;b.onclick=()=>offset?turn(offset):enter();b.classList.toggle('chosen',!offset)})
enterWorld.textContent='Open '+destinations[pos].title+' →'
}
function enter(){window.folioStamp('project');
const d=destinations[pos]
if(d.title==="Learning Brain")window.travelStamp?.(0)
openDisplay(d.title,`<div class=filters><button id=backRoute>← Destinations</button><input id=routeFind type=search placeholder="Search this destination" aria-label="Search this destination"><small id=routeCount></small></div><div class=cards id=routeCards></div><button id=nextPage>Load more ↓</button>`)
let limit=15
function draw(){const matches=d.items.filter(a=>a[0].toLowerCase().includes(routeFind.value.toLowerCase().trim()));routeCards.innerHTML=matches.slice(0,limit).map(card).join('');routeCount.textContent=num(matches.length)+' results';nextPage.style.display=matches.length>limit?'flex':'none'}
routeFind.oninput=()=>{limit=15;draw()};nextPage.onclick=()=>{limit+=15;draw()};backRoute.onclick=routes;draw();backRoute.focus()
}
enterWorld.onclick=enter;allFiles.onclick=()=>{searchAll()}
portal.querySelectorAll('.steer button').forEach((b,i)=>b.onclick=()=>turn(i?1:-1))
let prev,acc=0,last=0
function bearing(e){let r=knob.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
knob.onpointerdown=e=>{knob.setPointerCapture(e.pointerId);prev=bearing(e);acc=0;knob.focus()}
knob.onpointermove=e=>{if(!knob.hasPointerCapture(e.pointerId))return;const a=bearing(e);acc+=(a-prev+540)%360-180;prev=a;let n=Math.trunc(acc/40);if(n){turn(n);acc-=n*40}}
for(const el of [orbit,knob])el.onwheel=e=>{e.preventDefault();if(Date.now()-last>220){turn(Math.sign(e.deltaY||e.deltaX));last=Date.now()}}
knob.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();turn(['ArrowUp','ArrowRight'].includes(e.key)?1:-1)}else if(e.key==='Enter')enter()}
turn(0);knob.focus()
}
function navMode(){
const hud=document.body.classList.contains('hud'),nav=document.querySelectorAll('nav button')
const menu=nav[0].parentElement
menu.id='flightMenu'
const actions=document.querySelector('.wind > .controls')
if(actions)menu.append(actions)
if(hud)document.querySelector('.wind h1').after(menu)
else switcher.before(menu)
nav[1].onclick=routes;nav[2].onclick=missions
nav[0].onclick=()=>{dismiss();scrollTo(0,0)}
}
switcher.addEventListener('hudchange',navMode);navMode()
document.addEventListener('keydown',e=>{if(portal.open&&e.key==='/'&&!e.target.matches('input')){e.preventDefault();e.stopImmediatePropagation();searchAll()}},true)

let returnFocus
function navLight(i){document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',j===i))}
function dismiss(){for(const d of [portal,report])if(d.open)d.close()}
function projectDisplay(d,i){
 const wind=document.querySelector('.wind')
 if(!report.open&&!portal.open)returnFocus=document.activeElement
 const other=d===portal?report:portal
 if(other.open)other.close()
 if(d.parentElement!==wind)wind.append(d)
 if(!d.open)d.show()
 if(d===report)i=3;else if(d.querySelector("#q"))i=4
 navLight(i)
 document.querySelector('header').scrollIntoView({block:'start'})
 d.querySelector('button')?.focus({preventScroll:true})
}
for(const d of [report,portal])d.addEventListener('close',()=>{
 if(!report.open&&!portal.open){navLight(0);returnFocus?.focus({preventScroll:true})}
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()})
