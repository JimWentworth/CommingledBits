;(()=>{
const projects=synapseData.slice(0,12), files=synapseData[12],urls=new Map()
function add(key,i){if(!urls.has(key))urls.set(key,new Set());urls.get(key).add(i)}
projects.forEach(([name,,path],i)=>{add(name,i);add(root+'projects/'+path,i)})
files.forEach((f,n)=>f[3].forEach(i=>{add(f[1],i);add(stopIds[n],i)}))
const key=i=>'travel.v1.'+projects[i][2],seen={}
let local=true
function read(){try{projects.forEach((_,i)=>seen[i]=localStorage.getItem(key(i))||(local?null:seen[i]))}catch{local=false}}
read()
const book=document.createElement('dialog')
book.id='travelBook';book.setAttribute('aria-label','Travel guide')
document.body.append(book)
window.travelStamp=value=>{
 const hits=typeof value==='number'?[value]:urls.get(value)||urls.get(String(value).split('#').pop())||[]
 for(const i of hits){
 if(!projects[i]||(local?null:seen[i]))continue
 seen[i]=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
 try{localStorage.setItem(key(i),seen[i])}catch{local=false}
 }
}
function track(e){const a=e.target.closest('a[href]');if(a&&!book.contains(a))window.travelStamp(a.href)}
document.addEventListener('click',track,true)
document.addEventListener('auxclick',e=>{if(e.button===1)track(e)},true)
const scenes='nebula canyon circuito rail jungle cinema meridian reef valley jeep pilot bathys'.split(' ')
const visits=["https://jimwentworth.github.io/learning-brain/site/map/index.html", "https://jimwentworth.github.io/CITL/Studio/Summer_AI_Studio_Outcomes_final.html", "https://jimwentworth.github.io/AI-Fluency-Toolkit/framework/index.html", "https://jimwentworth.github.io/AI-Fluency-Toolkit/tasks/faculty-institute/activities/sprint-activity.html", "https://student-ai-guidebook-jw.jimwentworth.chatgpt.site/", "https://jimwentworth.github.io/ai-in-practice/posts/conceptual-atlas.html", "https://jimwentworth.github.io/citl-work-journal/artifacts/ai-fluency-module-cards/", "https://jimwentworth.github.io/CITL/Quick-Tips/CITL_AI_Quick_Tips_NotebookLM_to_PowerPoint/index.html", "https://jimwentworth.github.io/citl-work-journal/thumbnails/olli-spring-2027-montage.webp", "https://claude.ai/artifact/Y3zdTPbeuXcAjLjj5LFsLS#page-dcb81aee8d83", "https://jimwentworth.github.io/CITL/Google-workflows.html", "https://jimwentworth.github.io/citl-work-journal/journal/2026-12-11.html"]
const notes=['Explore the interactive map of the learning brain.','See how faculty brought AI into their classrooms.','Explore the faculty engagement framework developed for the toolkit.','Try the interactive Course Design Sprint.','Read the illustrated Student AI Guidebook.','Read “Map the connections” and try concept mapping.','Browse the certificate module cards.','Build a slide deck from sources with NotebookLM.','Preview the 23 course slides in one image.','Explore the curriculum catalog’s leadership visuals.','Follow the Google AI and Workspace workflow guide.','Read the December 11, 2026 journal issue.']
visits.forEach((url,i)=>add(url,i))
let remaining=false,page=0
const fieldNotes=['Follow the train.','Watch the sun.','Listen for the canyon.','Look for a green spark.','Wait for the crab.','Watch the roadside.']
const labels=['Project Microscope','Projection Room','Cutting Room Floor','Curiosity Cabinet','Blueprint Room','Slide Table','Cinema 27','Ferris Wheel','Project Constellation','Neural Network','Atlantis','Painter’s Studio']
const hints=['Start at the stream.','Screen a film.','Linger over Radar.','Find a hidden gem.','Travel a little farther.','Open different artifacts.','Study the coming attractions.','Visit the Beer Garden.','A star by daylight.','Three taps on Projects.','Dive below the reef.','Study every blueprint.']
function draw(){
 const {themes,rooms,testing}=window.passportLog()
 const count=arr=>arr.filter(x=>x[1]).length
 const n=projects.filter((_,i)=>seen[i]).length
 if(n===projects.length)remaining=false
 const ids=projects.map((_,i)=>i).filter(i=>!remaining||!seen[i])
 const {groups,visited}=window.ledger
 const offset=groups.length/2,all=groups.flatMap(g=>g[1]),done=rows=>rows.filter(([id])=>visited(id)).length
 const last=offset+Math.ceil(ids.length/2)
 page=Math.min(last,page)
 const q=s=>book.querySelector(s)
 const num=n=>String(n).padStart(2,'0')
 const marks=(list,world)=>list.map(([name,visited,icon,ready],i)=>`<div class="imprint ${visited?'ink':''}" style="--tilt:${[-5,4,-3,6,-4,3][i%6]}deg;--dye:${['#175d55','#983d25','#294d72'][i%3]}">
 <span>${icon}</span><div><strong>${world?name:labels[i]}</strong><small>${visited?'✓ Visited':ready?'Open · unvisited':'Unvisited'}</small><em>${world?fieldNotes[i]:hints[i]}</em></div></div>`).join('')
 const footer=(i,label,action)=>`<div class="folio"><small>— ${num(i)} —</small><button data-turn="${action}">${label}</button></div>`
 const card=i=>i===undefined?'<p>End of the current selection.</p>':`<a class="print" href="${visits[i]}" target="_blank" rel="noopener noreferrer" data-stop="${i}"><img src="${scenes[i]}.webp" alt=""><strong></strong><em>${notes[i]}</em><small>${seen[i]?'✓ Visited · '+seen[i]:'Open artifact'} ↗</small></a>`
 const chapter=side=>{
 const [title,items]=groups[(page-1)*2+side]
 return `<section class="ledger"><small>Field notes　 /　 ${num((page-1)*2+side+1)}</small>
 <button class="indexLink" data-turn="0">Cover</button><h2>${title}</h2>
 <div class="rule">Recorded <b>${done(items)} / ${items.length}</b></div>
 <ul>${items.map(([id,name])=>`<li class="${visited(id)?'stamped':''}"><b>${visited(id)?'✓':'○'}</b> ${name}</li>`).join('')}</ul>
 ${footer(page*2+1+side,side?(page===offset?'Postcards →':'Next →'):'← Back',side?page+1:page-1)}</section>`
 }
 const leaf=side=>`<section><small>Postcards　 /　 ${n} of 12 stamped</small>
 <button class="indexLink" data-turn="0">Field notes</button>
 ${card(ids[2*(page-offset-1)+side])}
 ${side?'<button class="filter">'+(remaining?'Show all postcards':'Still to see · '+(12-n))+'</button>':'<button class="reset">Reset postcard stamps</button>'}
 ${footer(page*2+1+side,side?(page===last?'Field notes ↺':'Next →'):'← Back',side?(page===last?0:page+1):page-1)}</section>`
 book.innerHTML=`<button class="closeBook" aria-label="Close passport">×</button><div class="spread">
 ${page>offset?leaf(0)+leaf(1):page?chapter(0)+chapter(1):`<section><small>✈　 Explorer’s passport　 /　 3030</small>
 <h2>Travel journal</h2><div class="rule">Worlds visited <b>${count(themes)} / 6</b></div>
 <div class="worldMarks">${marks(themes,true)}</div>
 <p>${testing?'Testing mode · Temporary entries only.':''+done(all)+' of '+all.length+' stops recorded across '+groups.length+' sections.'}</p>
 ${footer(1,'Postcards · '+n+' / 12 →',offset+1)}</section>
 <section><small>Field notes　 /　 Discoveries</small><h2>Off the map</h2>
 <div class="rule">Activities visited <b>${count(rooms)} / 12</b></div>
 <div class="roomMarks">${marks(rooms,false)}</div>
 ${footer(2,'Explore sections →',1)}</section>`}
 </div>`
 book.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>turn(+b.dataset.turn))
 q('.closeBook').onclick=()=>book.close()
 if(page<=offset)return
 q('.filter').disabled=n===projects.length
 q('.filter').onclick=()=>{remaining=!remaining;turn(offset+1)}
 q('.reset').disabled=!n
 q('.reset').onclick=()=>{
 const b=q('.reset')
 b.outerHTML='<div class="confirm">Clear postcard stamps only? <button class="keep">Cancel</button> <button class="clear">Clear</button></div>'
 q('.keep').onclick=()=>turn(page)
 q('.keep').focus()
 q('.clear').onclick=()=>{
 projects.forEach((_,i)=>{try{localStorage.removeItem(key(i))}catch{local=false}delete seen[i]})
 remaining=false;turn(offset+1)
 }
 }
 book.querySelectorAll('[data-stop]').forEach(a=>{
 const i=+a.dataset.stop
 a.querySelector('strong').textContent=projects[i][0]
 function stamp(){if(!seen[i]){window.travelStamp(i);setTimeout(draw,0)}}
 a.onclick=stamp;a.onauxclick=e=>{if(e.button===1)stamp()}
 })
}
function turn(next){
 page=next;draw();book.scrollTop=0
 book.querySelector('.closeBook').focus({preventScroll:true})
 if(!quiet&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
 book.querySelector('.spread').animate([{opacity:.45,transform:'scale(.995)'},{opacity:1,transform:'none'}],220)
}
book.addEventListener('keydown',e=>{
 e.stopPropagation()
 if(e.key==='ArrowLeft'&&page)turn(page-1)
 if(e.key==='ArrowRight')turn(page+1)
})
window.addEventListener('storage',e=>{
 if(e.key===null||e.key.startsWith("jetson.folio.")||projects.some((_,i)=>key(i)===e.key)){read();if(book.open)draw()}
})
window.previewBook=open
function open(){window.folioStamp('passport');if(book.open)return;page=0;remaining=false;read();draw();book.showModal();book.scrollTop=0}
window.travelSeal=row=>{const b=document.createElement('button');b.textContent='✈';b.title='Open passport';b.setAttribute('aria-label',b.title);b.onclick=open;row.append(b)}
let code=''
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]')){code='';return}
 if(e.key.length===1)code=(code+e.key.toLowerCase()).slice(-8)
 if(code==='passport'){code='';open()}
})
})()
