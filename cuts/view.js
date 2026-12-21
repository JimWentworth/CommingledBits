;(()=>{
const reels=[
['The smaller atlas','Conceptual Atlas','Start with 60 ideas, then see what happens when the map grows to 101. Which version makes it easier to find your way back to a concept?',217,'60 concepts',78,'101 concepts'],
['Workshop pilot','Choose your own path','One workshop opens with a choice of learning paths. The other puts the core concepts up front. Where would you start as a first-time participant?',120,'Learning paths',117,'Core concepts'],
['First draft','Exploring AI tools at CITL','These two invitations look nearly identical. Read the opening and scan the buttons. What would you want to know before joining the pilot?',199,'First draft',198,'Pilot page'],
['Studio experiments','Two ways into the sandbox','One session starts with a question about the cohort. The other lets faculty choose whether to explore, implement or build. Which opening would get your group talking?',478,'Cohort survey activity',507,'Faculty sandbox'],
['Teaching experiments','Inside the controls','Compare a set of three pilot activities with a sandbox that lets you adjust a simulated AI response. Which would you bring back for a ten-minute demo?',115,'Three pilot activities',152,'Settings sandbox']
]
const urls={"217": "https://jimwentworth.github.io/demos/concept_map.html", "78": "https://jimwentworth.github.io/demos/Concept_Map_final.html", "120": "https://jimwentworth.github.io/AI-Fluency/Tutorials/teachme2.html", "117": "https://jimwentworth.github.io/AI-Fluency/Tutorials/core_concepts_demo.html", "199": "https://jimwentworth.github.io/CITL/CITL_pilot.html", "198": "https://jimwentworth.github.io/CITL/AI_pilot.html", "478": "https://jimwentworth.github.io/CITL/Studio/sandbox-activity-new.html", "507": "https://jimwentworth.github.io/CITL/Studio/ai-sandbox-activity.html", "115": "https://jimwentworth.github.io/AI-Fluency/Tutorials/combined-three-activities.html", "152": "https://jimwentworth.github.io/AI-Fluency/Tutorials/settings_sandbox.html"}
const room=document.createElement('dialog')
room.id='cutRoom';room.setAttribute('aria-labelledby','cutsHeading')
room.innerHTML=`<div class="cutTop"><div><small>3030　 /　 ARCHIVE SCREENING</small><h2 id="cutsHeading">Cutting Room <em>Floor</em></h2></div><button aria-label="Close cutting room">×</button></div>
<div class="cutTable"><div class="cutMonitor"><div class="cutSlate"><span></span><b>●　PREVIEW</b></div><a target="_blank" rel="noopener"><img></a></div>
<div class="cutNotes"><div class="cutReels" aria-hidden="true"><i></i><i></i></div><small></small><h3></h3><p></p><div class="cutTakes"><button></button><button></button></div><a target="_blank" rel="noopener">Open this cut ↗︎</a></div></div>
<div class="cutTransport"><button aria-label="Previous pair">‹</button><div class="cutStrip"></div><button aria-label="Next pair">›</button></div>`
document.body.append(room)
const q=s=>room.querySelector(s),takes=[...q('.cutTakes').children],strip=q('.cutStrip')
let index=0
function show(i,k=0){
 index=(i+reels.length)%reels.length
 const r=reels[index],id=r[3+k*2]
 q('.cutSlate span').textContent='REEL 0'+(index+1)+' / 05　·　CUT '+(k?'B':'A')
 q('.cutNotes small').textContent=r[0];q('h3').textContent=r[1];q('p').textContent=r[2]
 takes.forEach((b,n)=>{b.textContent=(n?'B · ':'A · ')+r[4+n*2];b.setAttribute('aria-pressed',n===k)})
 for(const a of room.querySelectorAll('a'))a.href=urls[id]
 const img=q('img');img.alt='Open '+r[4+k*2];img.src='cuts/'+id+'.webp'
 for(const b of strip.children)b.setAttribute('aria-pressed',b===strip.children[index])
 if(room.open){
 strip.children[index].scrollIntoView({block:'nearest',inline:'nearest'})
 if(!quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 img.animate([{opacity:.1,transform:'translateY(-8%)'},{opacity:1,transform:'none'}],220)
 for(const wheel of room.querySelectorAll('.cutReels i'))wheel.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],650)
 }
 }
}
reels.forEach((r,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img alt="" src="cuts/'+r[3]+'.webp"><span>0'+(i+1)+'　'+r[0]+'</span>';b.onclick=()=>show(i);strip.append(b)
})
takes.forEach((b,k)=>b.onclick=()=>show(index,k))
q('.cutTop button').onclick=()=>room.close()
q('.cutTransport button').onclick=()=>show(index-1)
q('.cutTransport button:last-child').onclick=()=>show(index+1)
room.onkeydown=e=>{
 e.stopPropagation()
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}
 if(['a','b'].includes(e.key.toLowerCase())&&!e.ctrlKey&&!e.metaKey)show(index,Number(e.key.toLowerCase()==='b'))
}
const title=document.querySelector('.radar h2')
title.setAttribute('aria-description','Hold for three seconds for the Cutting Room Floor. Triple-click for the undersea theme.')
let timer
function cancel(){clearTimeout(timer);timer=null;title.classList.remove('tmHold')}
function openCuts(){
 room.showModal();window.recordRoom?.('cutKey');show(0);room.scrollTop=strip.scrollLeft=0;q('.cutTop button').focus({preventScroll:true})
}
const reelsKey=document.createElement('button')
reelsKey.id='cutKey'
reelsKey.title='Cutting Room Floor'
reelsKey.setAttribute('aria-label',reelsKey.title)
const wheel='<circle r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><circle r="1.3"/>'+Array.from({length:5},(_,i)=>'<circle transform="rotate('+72*i+')" cy="-4.65" r="1.65"/>').join('')
reelsKey.innerHTML='<svg aria-hidden="true" width="35" height="24" viewBox="0 0 38 24" fill="currentColor"><g transform="translate(10 11)">'+wheel+'</g><g transform="translate(28 11)">'+wheel+'</g><path d="M10 19h18" stroke="currentColor" stroke-width="1.5"/></svg>'
room.addEventListener("projectionExit",()=>{if(!room.open){openCuts();window.radarDiscovery?.("cutKey")}})
reelsKey.onclick=e=>{e.stopPropagation();openCuts()}
title.append(reelsKey)
function begin(){
 if(timer||document.querySelector('dialog[open]'))return
 title.classList.add('tmHold')
 timer=setTimeout(()=>{cancel();if(document.querySelector('dialog[open]'))return
 window.radarDiscovery?.('cutKey');openCuts()
 },3000)
}
title.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0&&!e.target.closest('button'))begin()})
title.addEventListener('pointerleave',cancel)
title.addEventListener('contextmenu',e=>{if(timer)e.preventDefault()})
title.addEventListener('blur',cancel)
title.onkeydown=e=>{if(e.target===title&&['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)begin()}}
title.onkeyup=e=>{if(timer&&e.target===title&&['Enter',' '].includes(e.key)){cancel();title.click()}}
const dive=title.onclick
title.onclick=e=>{if(!room.open&&!e.target.closest('button'))dive()}
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,cancel)
document.addEventListener('visibilitychange',cancel)
})()
