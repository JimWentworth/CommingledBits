;(()=>{
 const scenes=[
 ['Summer AI Studio — Official CITL Program Website','Faculty development','Five weeks in the studio','What would change if faculty had time to try an idea before the semester started? The Summer AI Studio gave instructors five weeks to design and test an AI activity for a fall course.','Summer AI Studio'],
 ['A Field Guide to AI in the Classroom — Summer AI Studio 2026 — Illinois','Course design','34 projects, one field guide','The studio produced 34 course projects. The field guide lets colleagues look across disciplines and find an approach they can adapt for their own students.','AI in the Classroom'],
 ['Participant Survey Results | Summer AI Studio 2026','Evaluation','What did faculty take away?','The participant survey brings the instructors’ perspective into the review. Their responses help us decide what to keep, what to clarify, and where faculty need more support.','Participant survey'],
 ['The Student AI Guidebook','Student learning','Who’s doing the thinking?','A guide for high school students pairs short videos with activities. Students try AI as a creative partner, check its claims, and decide which parts of the work to do themselves.','Student AI Guidebook'],
 ['From Impulse to Idea','Creative experiments','One prompt, two films','Two models took the same challenge — show an electrical impulse becoming an idea. Watch the films side by side and compare how each one tells the story.','From Impulse to Idea'],
 ['AI in Practice','Faculty outreach','A field guide in installments','Each issue takes one teaching question and gives readers a concrete way to explore it. The series keeps the conversation going between workshops.','AI in Practice'],
 ['AI Fluency Toolkit — Institutional Development and Reuse','Institutional collaboration','What can travel?','The toolkit shares the framework, training materials, and prompts behind the AI Fluency program. Other institutions can start with a working example and adapt it to their own campus.','AI Fluency Toolkit']
 ].map(([name,...copy],clip)=>[journalFlight.find(a=>a[0]===name),...copy,clip]).filter(a=>a[0])
 window.cinemaReel=scenes
 const show=document.createElement('dialog')
 show.id='directorsCut';show.setAttribute('aria-label','Sizzle Reel')
 show.innerHTML=`<div class="house"><div class="marquee"><span>✦ &nbsp; SIZZLE REEL</span><span>ILLINOIS &nbsp; / &nbsp; CITL &nbsp; / &nbsp; 2026</span><button aria-label="Close tour">✕</button></div>
 <div class="stage"><article aria-live="polite"><small></small><h2></h2><p></p><a target="_blank" rel="noopener"></a></article><figure><img alt=""><figcaption></figcaption></figure></div>
 <div class="filmstrip"></div><div class="transportRow"><span></span><button aria-label="Previous project">◀</button><button class="playCut">Pause</button><button aria-label="Next project">▶</button></div></div>`
 document.body.append(show)
 const q=s=>show.querySelector(s),[close,prev,toggle,next]=show.querySelectorAll('button')
 let index=0,playing=false,elapsed=0,previous=0,frame,finished=false
 const duration=12500
 const audio=new Audio(),sound=document.createElement('button')
 sound.className='reelSound'
 q('.marquee').insertBefore(sound,close)
 show.append(audio)
 let run=0,silent=false
 function label(){
  sound.textContent=audio.muted?'Audio off':'Audio on'
  sound.setAttribute('aria-pressed',String(!audio.muted))
 }
 function narrate(){
  const id=++run
  if(!playing||audio.ended||silent)return
  audio.play().catch(()=>{
   if(run!==id)return
   silent=true;audio.muted=true;label()
  })
 }
 sound.onclick=()=>{
  audio.muted=!audio.muted;label()
  if(silent&&!audio.muted){silent=false;elapsed=0;audio.load();narrate()}
 }
 const bars=scenes.map((s,i)=>{
  const b=document.createElement('button')
  b.setAttribute('aria-label','Show '+s[4]);b.title=s[4];b.onclick=()=>go(i)
  q('.filmstrip').append(b);return b
 })
 function paint(){
  bars[index].style.setProperty('--read',100*elapsed/duration+'%')
 }
 function go(i){
  run++;audio.pause();audio.src='reel/'+scenes[i][5]+'.mp3'
  narrate()
  index=i;elapsed=0;previous=performance.now();finished=false
  const [[,link,pic],category,title,detail,caption]=scenes[i]
  q('small').textContent=category;q('h2').textContent=title;q('p').textContent=detail
  q('a').href=link;q('a').textContent='Open project ↗'
  q('img').src='previews/'+pic;q('img').alt=caption+' preview'
  q('figcaption').textContent=caption;q('.stage').style.setProperty('--still','url("previews/'+pic+'")')
  q('.transportRow span').textContent=String(i+1).padStart(2,'0')+' / '+String(scenes.length).padStart(2,'0')
  bars.forEach((b,j)=>{b.setAttribute('aria-current',String(j===i));b.style.setProperty('--read',j<i?'100%':'0%')})
  prev.disabled=i===0;next.disabled=i===scenes.length-1
  toggle.textContent=playing?'Pause':'Play'
  if(!quiet)q('.stage').animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:550})
 }
 function tick(now){
  if(!silent&&!audio.ended)elapsed=Math.min(duration-1,audio.currentTime*1000)
  else elapsed+=Math.max(0,Math.min(now-previous,150));previous=now
  if(elapsed>=duration){
   if(index===scenes.length-1){elapsed=duration;paint();finished=true;play(false);return}
   go(index+1)
  }
  paint();frame=requestAnimationFrame(tick)
 }
 function play(value){
  cancelAnimationFrame(frame);playing=value
  toggle.textContent=finished?'Replay':value?'Pause':'Play'
  if(!value){run++;audio.pause()}
  if(value){narrate();previous=performance.now();frame=requestAnimationFrame(tick)}
 }
 function open(){
  if(!scenes.length||show.open||document.querySelector('#timeView').open)return
  silent=false;audio.muted=quiet;label();dismiss();show.showModal();window.folioStamp('sizzle');go(0);play(!quiet);toggle.focus()
 }
 close.onclick=()=>show.close()
 show.onclose=()=>play(false)
 prev.onclick=()=>go(Math.max(0,index-1))
 next.onclick=()=>go(Math.min(scenes.length-1,index+1))
 toggle.onclick=()=>{if(finished)go(0);play(!playing)}
 q('a').onclick=()=>play(false)
 document.addEventListener('visibilitychange',()=>{if(show.open&&document.hidden)play(false)})
 let keys='',reset
 document.addEventListener('keydown',e=>{
  if(show.open){
   e.stopPropagation()
   if(e.key==='Escape'){e.preventDefault();show.close()}
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();(e.key==='ArrowLeft'?prev:next).click()}
   if(e.key===' '&&e.target!==sound&&!e.repeat){e.preventDefault();toggle.click()}
   return
  }
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.isContentEditable||e.target.closest('input,textarea,select,dialog')||document.querySelector('dialog[open]')){keys='';return}
  if(e.key.length!==1)return
  clearTimeout(reset);reset=setTimeout(()=>keys='',2500)
  keys=(keys+e.key.toLowerCase()).slice(-6)
  if(keys==='sizzle'){keys='';open()}
 },true)
 const trigger=document.getElementById('driftTitle')
 let taps=0,timer
 trigger.tabIndex=0;trigger.setAttribute('role','button');trigger.setAttribute('aria-description','Activate three times for the Sizzle Reel')
 trigger.onclick=()=>{clearTimeout(timer);timer=setTimeout(()=>taps=0,1600);if(++taps===3){taps=0;open()}}
 trigger.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)trigger.click()}}
})()
