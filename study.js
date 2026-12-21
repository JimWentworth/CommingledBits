;(()=>{
const host=document.createElement('div')
document.body.append(host)
const ui=host.attachShadow({mode:'open'}),q=s=>ui.querySelector(s)
const reduced=()=>quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
const routes=[
 ['Jetson 3030','future','sky'],['Meridian 07','bridge','meridian'],['Stone Age','stone','valley'],
 ['Canopy 04','jungle:future','jungle'],['Nautilus','ocean:future','reef'],['Corsa 500','corsa','circuito']
]
const experiments=[
 [0,4,'A maze that remembers','Hide the guidebook’s hints on the second pass. Can a student find the way out by reconstructing the decisions they made the first time?'],
 [1,8,'Trade places','Give a faculty member and a lifelong learner the same AI assignment. Have them swap drafts and mark the moment they stopped trusting the answer.'],
 [3,0,'A prompt that fades','Turn a toolkit prompt into three practice cards. Remove one line of support per card and see which instructions learners can write from memory.'],
 [5,1,'The second draft','Publish two versions of a Studio assignment side by side. Let readers guess which one came after classroom testing, then reveal the instructor’s reasoning.'],
 [7,4,'The wrong turn','Record a thirty-second tip that deliberately takes a wrong turn in the AI maze. Pause before the reveal and ask students to catch the mistake.'],
 [8,5,'Two generations, one question','Invite a retired professional and a student to critique the same AI answer. Turn the places where they disagree into a field guide.'],
 [6,0,'The confidence wager','Before a certificate quiz, ask learners to predict their score. A week later, compare confidence with what they can still explain.'],
 [2,3,'The ten-minute handoff','Give a conference audience one toolkit activity and ten minutes to adapt it to a different campus. Collect the edits as a second edition.'],
 [1,7,'A minute in the studio','Cut a faculty prototype into three tiny demonstrations. Show the failure first and let viewers pick which change to try next.'],
 [6,8,'A family of experts','Pair a certificate learner with a lifelong learner. Ask each to bring a question only their own experience can help an AI answer well.'],
 [5,0,'The missing illustration','Publish a diagram for ten seconds, then hide it. Ask readers to sketch the idea from memory before they see the article.'],
 [4,1,'Reverse office hours','Let students use the guidebook to audit a faculty assignment. Ask the instructor to revise just one instruction in response.']
]
const horizon=[
 [0,'What if the map could listen?','Ask learners to explain a brain region aloud. Which connection should light up next based on their explanation?'],
 [1,'A studio with a second season','What would a gallery look like if every prototype came with a second view showing what happened in class six months later?'],
 [4,'A guide that hands back the pen','Could the guide notice when a student is ready to work independently and gradually withdraw its hints?']
]
ui.innerHTML=`<link rel="stylesheet" href="study.css">
<dialog id="study" aria-label="The Secret Study" autofocus>
<div id="desk">
<button id="world" aria-label="Drag to spin · Tap for destinations"><canvas width="320" height="320"></canvas></button>
<button id="scope" aria-label="Telescope · Future projects"></button>
<button id="type" aria-label="Typewriter · Write a note"></button>
<button id="orb" aria-label="Crystal ball · Inspiration Machine"></button>
<button id="papers" aria-label="Loose notes · Unfinished ideas"></button>
<button id="lamp" aria-label="Desk lamp" aria-description="Leave off for five seconds to enter Cinema 27." aria-pressed="true"></button>
<div id="light"></div>
<div class="specimens" aria-hidden="true">
 <div class="insect"><i></i><i></i></div><div class="insect"><i></i><i></i></div>
</div>
<div id="evening" aria-hidden="true"><div></div></div>
<div id="skyLight" aria-hidden="true"><div class="lunar"></div><div class="beams"></div></div></div>
<dialog id="leaf" aria-labelledby="heading"><button id="close" aria-label="Close">×</button>
<small id="kicker"></small><h2 id="heading"></h2><div id="body"></div></dialog></dialog>`
const study=q('#study'),leaf=q('#leaf'),body=q('#body'),desk=q('#desk')
let back,frame,experiment=-1,star=0,draft=''
const lamp=q('#lamp')
let exitTimer,goToDriveIn
function resetLamp(){
 clearTimeout(exitTimer)
 desk.classList.remove('dark')
 lamp.setAttribute('aria-pressed','true')
}
lamp.onclick=()=>{
 clearTimeout(exitTimer)
 const dark=desk.classList.toggle('dark')
 lamp.setAttribute('aria-pressed',String(!dark))
 if(dark)exitTimer=setTimeout(()=>{
  if(!study.open||!desk.classList.contains('dark'))return
  if(leaf.open)leaf.close()
  goToDriveIn()
 },5000)
}
const stars=[[126,24],[83,74],[95,100],[114,51],[137,126],[168,29],[173,118],[210,96],[201,62],[239,125],[271,9],[310,19],[326,63],[349,103],[303,114],[318,151],[247,211],[270,154],[135,149],[225,17]]
stars.forEach(([x,y],i)=>{
 const star=document.createElement('i')
 star.style.cssText='left:'+(1252+x)/16.72+'%;top:'+y/9.41+'%;--size:'+(i%3+2)*.21+'cqw;animation-delay:-'+(i*1.73)+'s;animation-duration:'+(3.7+i%7*.53)+'s'
 q('#skyLight').append(star)
})
const art=new Image(),map=new Image()
function preload(){
 if(!art.src){art.src='study.webp';map.src='study-map.webp'}
}
let pixels,lookup,target,angle=0
const globe=q('#world')
let drag=null,velocity=0,moved=false
function turn(delta){
 angle=((angle+delta)%1024+1024)%1024
 if(reduced())spin()
}
globe.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 moved=false;velocity=0
 drag={id:e.pointerId,x:e.clientX,start:e.clientX,time:e.timeStamp,scale:1024/(Math.PI*globe.clientWidth)}
 globe.setPointerCapture(e.pointerId)
}
globe.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!moved&&Math.abs(e.clientX-drag.start)<5)return
 moved=true
 const shift=(drag.x-e.clientX)*drag.scale
 const dt=Math.max(8,e.timeStamp-drag.time)
 velocity=Math.max(-1.6,Math.min(1.6,velocity*.35+.65*shift/dt))
 turn(shift)
 drag.x=e.clientX;drag.time=e.timeStamp
}
globe.onpointerup=globe.onpointercancel=globe.onlostpointercapture=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(e.type!=='pointerup'||reduced()||e.timeStamp-drag.time>90)velocity=0
 drag=null
}
globe.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();velocity=0;turn(e.key==='ArrowRight'?-48:48)
}
function spin(){
 cancelAnimationFrame(frame)
 if(!study.open||!map.naturalWidth)return
 const ctx=q('canvas').getContext('2d')
 if(!pixels){
  const texture=document.createElement('canvas')
  texture.width=1024;texture.height=512
  const t=texture.getContext('2d')
  t.drawImage(map,0,0,1024,512)
  pixels=new Uint32Array(t.getImageData(0,0,1024,512).data.buffer)
  target=ctx.createImageData(320,320)
  lookup=new Int32Array(320*320).fill(-1)
  for(let i=0;i<lookup.length;i++){
   const x=(i%320-159.5)/160,y=(Math.floor(i/320)-159.5)/160,z=1-x*x-y*y
   if(z>=0)lookup[i]=Math.floor(256+Math.asin(y)*512/Math.PI)*1024+Math.floor(264+Math.atan2(x,Math.sqrt(z))*512/Math.PI)
  }
 }
 const out=new Uint32Array(target.data.buffer)
 let last=0
 function draw(now){
  if(!study.open)return
  if(!last||drag||Math.abs(velocity)>.012||now-last>=50){
   if(last&&!drag&&!leaf.open&&!document.hidden&&!reduced()){
    const dt=Math.min(now-last,80)
    turn(dt*(.013+velocity))
    velocity*=Math.exp(-dt/430)
   }
   last=now
   for(let i=0;i<lookup.length;i++){
    const p=lookup[i]
    if(p>=0)out[i]=pixels[(p&~1023)+((p+Math.floor(angle))&1023)]
   }
   ctx.putImageData(target,0,0)
  }
  if(!reduced())frame=requestAnimationFrame(draw)
 }
 draw(performance.now())
}
map.onload=spin
let latch
function releaseLatch(){
 if(!window.AudioContext||reduced())return
 try{
  latch??=new AudioContext()
  latch.resume().catch(()=>{})
  for(const [delay,hz] of [[0,1120],[.105,460]]){
   const t=latch.currentTime+delay,metal=latch.createOscillator(),gain=latch.createGain()
   metal.type='triangle'
   metal.frequency.setValueAtTime(hz,t)
   metal.frequency.exponentialRampToValueAtTime(110,t+.06)
   gain.gain.setValueAtTime(.055,t)
   gain.gain.exponentialRampToValueAtTime(.0001,t+.09)
   metal.connect(gain);gain.connect(latch.destination)
   metal.onended=()=>{metal.disconnect();gain.disconnect()}
   metal.start(t);metal.stop(t+.1)
  }
 }catch{}
}
window.preloadStudy=preload
window.enterStudy=(room,scene,key,leaveTable)=>{
 const salon=typeof leaveTable==='function'
 if(study.open)return
 preload();back=key
 goToDriveIn=async(timer=exitTimer)=>{
  if(!reduced()){
   const fade=desk.animate([{filter:'brightness(1)'},{filter:'brightness(0) blur(5px)'}],{duration:480,fill:'forwards'})
   await fade.finished.catch(()=>{})
   fade.cancel()
   if(!study.open||!desk.classList.contains('dark')||exitTimer!==timer)return
  }
  study.close()
  room.close()
  leaveTable?.()
  const theater=window.garageCinema(true)
  if(theater&&!reduced())theater.animate([
   {filter:'brightness(0) blur(9px)'},
   {filter:'brightness(1.25) blur(2px)',offset:.62},
   {filter:'none'}
  ],{duration:1150,easing:'ease-out'})
 }
 const still=reduced()
 study.classList.toggle('still',still)
 resetLamp()
 study.showModal();window.folioStamp('study');
 study.scrollTop=0
 spin()
 if(!still&&salon){
  const glow=document.createElement('div')
  glow.className='lamplight'
  study.append(glow)
  desk.animate([
   {transformOrigin:'36% 46%',transform:'scale(1.4)',filter:'blur(6px) brightness(1.6)'},
   {transformOrigin:'36% 46%',transform:'scale(1)',filter:'none'}
  ],{duration:960,easing:'ease-out'})
  const fade=glow.animate([
   {opacity:1,transform:'scale(1)'},
   {opacity:.86,transform:'scale(.52)',offset:.4},
   {opacity:0,transform:'scale(.04)'}
  ],{duration:980,easing:'ease-out'})
  fade.finished.then(()=>glow.remove(),()=>glow.remove())
 }else if(!still){
  releaseLatch()
  const r=scene.getBoundingClientRect()
  const door=document.createElement('div')
  door.className='door'
  door.innerHTML='<div></div><div></div>'
  study.append(door)
  for(const [i,half] of [...door.children].entries()){
   half.style.backgroundSize=r.width+'px '+r.height+'px'
   half.style.backgroundPosition=(r.left-i*innerWidth/2)+'px '+r.top+'px'
   half.animate([{transform:'translateX(0)'},{transform:'translateX('+(i?101:-101)+'%)'}],{duration:1350,easing:'cubic-bezier(.68,0,.24,1)',fill:'forwards'})
  }
  desk.animate([{transform:'scale(.8)',filter:'brightness(.22)'},{transform:'none',filter:'none'}],1500).finished.then(()=>door.remove(),()=>door.remove())
 }
 function travel(target){leaf.close();study.close();room.close();leaveTable?.();window.returnToScene(target)}
  window.previewDesk=k=>q('#'+(({map:'world',mix:'orb'})[k]||k)).click()
globe.onclick=e=>{
  if(moved&&e.detail){moved=false;return}
  velocity=0
  panel('The terrestrial globe','Choose a destination','atlas')
  routes.forEach(([label,id,img])=>{
   const b=document.createElement('button')
   b.style.backgroundImage='linear-gradient(transparent,#080c15e8),url('+img+'.webp)'
   b.textContent=label;b.onclick=()=>travel(id);body.append(b)
  })
 }
}
study.onkeydown=e=>e.stopPropagation()
study.onclose=()=>{resetLamp();drag=null;velocity=0;moved=false;cancelAnimationFrame(frame);ui.querySelectorAll('.door,.lamplight').forEach(el=>el.remove());if(back?.getRootNode().host&&back.closest('dialog')?.open)back.focus({preventScroll:true})}
q('#close').onclick=()=>leaf.close()
leaf.onclick=e=>{if(e.target===leaf){const r=leaf.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leaf.close()}}
function panel(kicker,title,mode){window.folioStamp(mode==='magic'?'mix':mode==='night'?'scope':mode==='atlas'?'globe':title==='The typewriter'?'type':'papers');
 leaf.className=mode;q('#kicker').textContent=kicker;q('#heading').textContent=title
 body.replaceChildren()
 if(!leaf.open)leaf.showModal()
 leaf.scrollTop=0
}
function add(tag,text,fn){
 const el=document.createElement(tag);el.textContent=text
 if(fn)el.onclick=fn
 body.append(el);return el
}
function project(i){
 const [name,,path]=synapseData[i]
 const a=add('a',name+' ↗');a.href=root+'projects/'+path;a.target='_blank';a.rel='noopener'
}
function mix(){
 experiment=experiment<0?Math.floor(Math.random()*experiments.length):(experiment+1+Math.floor(Math.random()*(experiments.length-1)))%experiments.length
 const [a,b,title,prompt]=experiments[experiment]
 panel('The Inspiration Machine','Crystal ball','magic')
 project(a);add('span',' × ');project(b)
 add('h3',title);add('p',prompt)
 add('button','Mix again',mix);add('button','Take to typewriter',()=>write(title+'\n'+prompt))
 if(!reduced())body.animate([{opacity:.1,filter:'blur(7px)'},{opacity:1,filter:'none'}],450)
}
function view(){
 const [i,title,prompt]=horizon[star]
 panel('Telescope　 /　 0'+(star+1)+' of 03','On the horizon','night')
 project(i);add('h3',title);add('p',prompt)
 add('button','Next star →',()=>{star=(star+1)%horizon.length;view()})
}
const noteKey='jetson.study.note.v1'
try{draft=localStorage.getItem(noteKey)||''}catch{}
function write(seed){
 panel('Desk correspondence','The typewriter','paper')
 if(seed)draft+=(draft?'\n\n':'')+seed+'\n'
 const field=add('textarea','')
 field.setAttribute('aria-label','Study notes');field.placeholder='An idea worth returning to…';field.value=draft
 const info=add('p','')
 function save(){
  draft=field.value
  try{localStorage.setItem(noteKey,draft);info.textContent='Saved in this browser only.'}catch{info.textContent='Kept until you reload this page.'}
 }
 field.oninput=save;save()
 add('button','Download note',()=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([draft],{type:'text/plain'}));a.download='Study-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
 })
 field.focus();field.setSelectionRange(draft.length,draft.length)
}
q('#orb').onclick=mix;q('#type').onclick=()=>write();q('#scope').onclick=view
q('#papers').onclick=()=>{
 panel('Loose sheets　 /　 Pencil on paper','Unfinished ideas','paper')
 for(const note of ['Build a memory palace from twelve drawers. What belongs in the thirteenth?', 'Photograph the same street in three decades. Let a visitor slide between them.', 'Give a lesson two endings. Let the learner write the third.'])
  add('button',note,()=>write(note)).className='scribble'
}
})()
