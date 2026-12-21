;(()=>{
const host=document.createElement('section')
host.id='caveQuiz'
host.setAttribute('aria-label','Primitive Pictionary')
document.querySelector('#drift').after(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<link rel="stylesheet" href="pictos.css"><article>
<div id="wall" role="img"></div>
<div class="play"><header><small id="round"></small><div id="marks" aria-hidden="true"></div></header>
<h2>Primitive Pictionary</h2><p id="prompt"></p>
<div id="choices"></div><div id="feedback" role="status"></div>
<button id="next" hidden></button></div></article>`
const q=s=>root.querySelector(s),wall=q('#wall'),answers=q('#choices'),next=q('#next'),feedback=q('#feedback')
const clues=[["The Learning Brain", "A dark spiral enclosing three red dots.", "Explore the brain map", "/learning-brain/site/map/index.html"], ["Summer AI Studio", "Three small figures beneath a red disk.", "See the classroom projects", "/CITL/Studio/Summer_AI_Studio_Outcomes_final.html"], ["AI Fluency Toolkit", "Two crossed sticks, one tipped with stone.", "Browse the toolkit", "/AI-Fluency-Toolkit/"], ["Student AI Guidebook", "A footprint and a forked trail of red dots.", "Open the student guide", "student-ai-guidebook-jw.jimwentworth.chatgpt.site/"], ["AI Debate Series", "Two figures facing each other with red marks between them.", "Watch the AI alignment debate", "1KSN9bOFAeT4UHPceYz3CQjt690Tc1P0c"]]
const files=clues.map(c=>journalFlight.find(f=>c[3].startsWith('1KS')?f[1].includes(c[3]):f[1].endsWith(c[3])))
const room=document.createElement('dialog')
room.id='hands';room.addEventListener('toggle',()=>{if(room.open)window.folioStamp('wall')})
room.setAttribute('aria-labelledby','handtitle')
room.innerHTML=`<div class="chamber"><header><small>Valley log　/　Hidden chamber</small><button id="leave">Join Canyon Run →</button></header>
<h2 id="handtitle">The Handprint Wall</h2>
<p id="instruction"></p>
<div class="alcove"><div class="fresco"><button id="rock" aria-label="Hold to leave a handprint"></button></div><div class="finds"><small role="status"></small><div id="bones" aria-hidden="true"></div><div id="relics"></div><div id="secret"></div><button id="clearWall">Clear wall</button></div></div></div>`
root.append(room)
const mural=q('.fresco'),progress=q('.finds small')
const relics=['/hippocampus/index.html','/integration-design-assignment.html','/WORKED-WORKSHOP.html',null,null,'/MUME-source/index.html'].map((path,i)=>path?journalFlight.find(f=>f[1].endsWith(path)):files[i])
const names=['Making new memories','Integration design','Faculty AI workshop','Student AI Guidebook','AI alignment debate','MUME 2003']
const pigments=['#ffa039','#ed603c','#f6da95','#db8291','#bf915a']
const spots=[]
let held,timer
function cancelHold(){
 clearTimeout(timer)
 held?.remove()
 held=null
}
function linkFor(i){
 const [,url,pic]=relics[i],link=document.createElement('a')
 link.href=url;link.target='_blank';link.rel='noopener'
 link.style.setProperty('--ink',pigments[i]||'#ffc471')
 link.innerHTML='<img alt=""><span><small></small><b></b></span>↗'
 link.querySelector('small').textContent=i===5?'Secret passage · Archive':clues[i][0]
 link.querySelector('b').textContent=names[i]
 link.querySelector('img').src='previews/'+pic
 return link
}
const rock=q('#rock')
function tally(){
 const n=spots.length
 progress.textContent=n+' / 5 prints · '+(n===5?'Passage unlocked':'Leave five to unlock a passage')
 q('#bones').innerHTML=pigments.map((color,i)=>'<svg viewBox="0 0 110 140" style="'+(i<n?'color:'+color:'')+'"><path fill="currentColor" d="M41 129 Q40 115 26 103 L5 77 Q3 66 15 72 L31 87 Q36 87 32 72 L19 29 Q19 19 27 23 L44 65 Q47 67 46 56 L40 12 Q41 4 48 8 L57 60 Q59 64 61 57 L65 15 Q70 7 74 17 L72 63 Q73 69 77 63 L91 32 Q98 25 100 36 L89 75 Q87 103 74 120 L74 131 Q58 126 41 129Z"/></svg>').join('')
 rock.disabled=n===5
 q('#instruction').textContent=n===5?'Your wall is complete. Select a print to revisit its artifact.':'Press and hold anywhere on the stone to leave a handprint.'
}
tally()
function begin(x,y){window.folioStamp('wall');
 const i=spots.length
 if(held||i===5)return
 const anchors=[[24,29],[73,65],[49,48],[82,24],[21,73]]
 const free=([a,b])=>spots.every(([u,v])=>Math.hypot((u-a)/18,(v-b)/27)>1)
 let point=x==null?anchors[i]:[Math.max(12,Math.min(88,x)),Math.max(19,Math.min(81,y))]
 if(!free(point)){
  const options=[]
  for(let a=12;a<=88;a+=4)for(let b=19;b<=81;b+=4)if(free([a,b]))options.push([a,b])
  const dist=([a,b])=>Math.hypot(a-point[0],(b-point[1])*.7)
  point=options.sort((a,b)=>dist(a)-dist(b))[0]||point
 }
 const mark=document.createElement('a')
 held=mark
 mark.className='imprint forming'
 mark.style.cssText='left:'+point[0]+'%;top:'+point[1]+'%;--ink:'+pigments[i]+';--tilt:'+[-12,15,-5,10,-17][i]+'deg'
 mark.innerHTML=`<svg viewBox="0 0 110 140" aria-hidden="true">
 <filter id="grit${i}" x="-10%" y="-10%" width="120%" height="120%">
 <feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" seed="${i+7}" result="dust"/>
 <feDisplacementMap in="SourceGraphic" in2="dust" scale="8" xChannelSelector="R" yChannelSelector="G" result="rough"/>
 <feColorMatrix in="dust" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 5 0 0 0 -1.65"/>
 <feComposite in="rough" operator="in"/>
 </filter>
 <path filter="url(#grit${i})" fill="currentColor" d="M41 129 Q40 115 26 103 L5 77 Q3 66 15 72 L31 87 Q36 87 32 72 L19 29 Q19 19 27 23 L44 65 Q47 67 46 56 L40 12 Q41 4 48 8 L57 60 Q59 64 61 57 L65 15 Q70 7 74 17 L72 63 Q73 69 77 63 L91 32 Q98 25 100 36 L89 75 Q87 103 74 120 L74 131 Q58 126 41 129Z"/></svg>`
 mural.append(mark)
 timer=setTimeout(()=>{
  held=null;spots.push(point)
  const link=linkFor(i)
  mark.href=link.href;mark.target='_blank';mark.rel='noopener'
  mark.setAttribute('aria-label','Open '+names[i]);mark.title=names[i]
  mark.classList.remove('forming')
  q('#relics').prepend(link)
  tally()
  if(spots.length===5)q('#secret').append(linkFor(5))
 },850)
}
rock.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 const r=rock.getBoundingClientRect()
 rock.setPointerCapture(e.pointerId)
 begin(100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height)
}
rock.onpointerup=rock.onpointercancel=rock.onlostpointercapture=rock.onblur=cancelHold
rock.oncontextmenu=e=>e.preventDefault()
rock.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)begin()}}
rock.onkeyup=e=>{if([' ','Enter'].includes(e.key))cancelHold()}
q('#clearWall').onclick=()=>{
 cancelHold();spots.length=0
 mural.querySelectorAll('.imprint').forEach(el=>el.remove())
 q('#relics').replaceChildren();q('#secret').replaceChildren();tally()
}
const reopen=document.createElement('button')
reopen.textContent='Handprint Wall ↗'
reopen.hidden=true
next.before(reopen)
reopen.onclick=()=>room.showModal()
function joinRun(){
 if(!room.open)return
 room.close()
 document.getElementById('launchTime').click()
}
q('#leave').onclick=joinRun
room.oncancel=e=>{e.preventDefault();joinRun()}
room.onclose=cancelHold
room.onkeydown=e=>e.stopPropagation()

function shuffle(arr){
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr
}
let order,pos,misses,firsts
function deal(){
 order=shuffle([0,1,2,3,4]);pos=firsts=0
}
function show(){
 const id=order[pos]
 misses=0
 reopen.hidden=true;next.hidden=true
 wall.style.backgroundPosition=(id%2*100)+'% '+Math.floor(id/2)*50+'%'
 wall.setAttribute('aria-label',clues[id][1])
 q('#round').textContent='Painting 0'+(pos+1)+' / 05'
 q('#marks').innerHTML=order.map((_,i)=>'<i class="'+(i<pos?'done':i===pos?'here':'')+'"></i>').join('')
 q('#prompt').textContent='Which project?'
 answers.replaceChildren()
 feedback.textContent=''
 const options=shuffle([id,...shuffle(order.filter(n=>n!==id)).slice(0,2)])
 for(const n of options){
  const b=document.createElement('button')
  b.textContent=clues[n][0]
  b.onclick=()=>{
   window.folioStamp('cave');if(n!==id){
    b.disabled=true;misses++
    feedback.textContent='Try again.'
    answers.querySelector('button:enabled')?.focus({preventScroll:true})
    return
   }
   if(!misses)firsts++
   q('.here').className='done'
   q('#prompt').textContent=clues[id][0]
   const a=document.createElement('a')
   a.href=files[id][1];a.target='_blank';a.rel='noopener'
   a.innerHTML='<img alt=""><b></b>'
   a.querySelector('img').src='previews/'+files[id][2]
   a.querySelector('b').textContent=clues[id][2]+' ↗'
   a.onclick=()=>window.travelStamp?.(clues[id][0])
   answers.replaceChildren(a)
   feedback.textContent=pos===4?'All five solved! First guesses correct: '+firsts+' of 5.':'Painting decoded!'
   next.textContent=pos===4?'Play again ↻':'Next painting →'
   next.hidden=false
   a.focus({preventScroll:true})
   if(pos===4){
    reopen.hidden=false
    room.showModal()
   }
  }
  answers.append(b)
 }
}
next.onclick=()=>{if(++pos===5)deal();show();answers.firstChild.focus({preventScroll:true})}
deal();show()
})()
