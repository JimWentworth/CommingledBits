;(()=>{
const stops=[
 ['1996','Rephotography','Colorado: Then and Now','Idaho Springs, 1901 and 1996. Slide between the photographs to see what survived nearly a century. The original project pairs seven Colorado locations with a relief map.','colorado-movie/',1],
 ['2003','University of Colorado Denver','Multimedia Studies','What did a multimedia program look like in 2003? Step inside the restored program site, from its original typography to its filmstrip navigation.','MUME-source/',5],
 ['2026','Shockwave restorations • Director 6','History of Color in Art','Travel from the pigments of Lascaux to Miró. This browser recreation brings back a timeline of 74 artworks across 40 eras.','history-movie/',2],
 ['2026','Shockwave restorations • Director 6','Shape Movie','Which shape takes the foreground? Explore how figure and ground trade places through an interactive study of composition, form and sound.','shape-movie/',4],
 ['2026','Shockwave restorations • Director 8','Mastering the Light','Step behind a simulated 35 mm camera. Change the aperture, shutter speed or focal length and watch the viewfinder respond.','slr-movie/',3],
 ['2026','AI experiments • Motion','Illinois Campus Flythrough','From photographing a landscape twice to imagining a camera path through it. Follow a virtual flight across the Illinois campus toward Beckman Institute.','Illinois Campus Flythrough'],
 ['2026','AI experiments • Comparison','From Impulse to Idea','Two models received the same prompt. Compare their films side by side and see how each visualizes an electrical impulse becoming a thought.','From Impulse to Idea'],
 ['2026','AI experiments • Film','Three Revolutions','The exhibition ends with a film about human obsolescence. Watch how narration, imagery and pacing work together to carry the argument.','The Three Revolutions of Human Obsolescence — Final Cut']
].map(([year,chapter,name,copy,key,pic])=>{
 const item=journalFlight.find(([n,url])=>n===key||url.endsWith(key)||url.endsWith(key+'index.html'))
 if(!item)return null
 return {year,chapter,name,copy,url:item[1],src:pic===undefined?'previews/'+item[2]:'epochs/'+pic+(pic===5?'.jpg':'.png')}
}).filter(Boolean)
if(!stops.length)return
const box=document.createElement('dialog')
box.id='timeMachine';box.setAttribute('aria-label','Retrospective • Creative archive')
box.innerHTML=`<div class="tmShell">
<div class="tmHead"><b>◷　RETROSPECTIVE</b><span>CREATIVE ARCHIVE</span><button aria-label="Return to dashboard">×</button></div>
<div class="tmDate"><strong></strong></div>
<div class="tmStage"><button class="tmWing" aria-label="Previous artifact"><img alt=""><b>‹</b></button>
<div class="tmGlass"><div class="tmMedia"></div><article aria-live="polite"><small></small><h2></h2><p></p><a target="_blank" rel="noopener noreferrer">Open project ↗</a></article></div>
<button class="tmWing" aria-label="Next artifact"><img alt=""><b>›</b></button></div>
<nav aria-label="Creative timeline"></nav>
<div class="tmFoot"><button>← Previous</button><span></span><button>Next →</button></div></div>`
document.body.append(box)
const q=s=>box.querySelector(s),[exit,left,right,prev,next]=box.querySelectorAll('button')
let pos=0,origin,hold,active,rewind,frame,swipe
const dots=stops.map((s,i)=>{
 const btn=document.createElement('button')
 btn.title=s.name;btn.setAttribute('aria-label',s.year+' '+s.name)
 btn.textContent=({0:'1996',1:'2003',2:'Restorations',5:'AI experiments'})[i]||''
 btn.onclick=()=>go(i)
 q('nav').append(btn);return btn
})
function go(i){
 if(i<0||i>=stops.length)return
 pos=i
 const s=stops[i],media=q('.tmMedia')
 q('strong').textContent=s.year;q('small').textContent=s.chapter
 q('h2').textContent=s.name;q('p').textContent=s.copy;q('a').href=s.url
 media.replaceChildren()
 const pic=new Image()
 pic.src=s.src;pic.alt=s.name;media.append(pic)
 if(s.src==='epochs/1.png'){
  pic.alt='Idaho Springs in 1996'
  const past=new Image();past.src='epochs/0.png';past.alt='Idaho Springs in 1901';past.className='tmPast'
  const slider=document.createElement('input')
  slider.type='range';slider.value=50;slider.setAttribute('aria-label','Reveal 1901 photograph over 1996')
  slider.oninput=()=>media.style.setProperty('--split',slider.value+'%')
  slider.oninput()
  media.append(past,slider)
  media.insertAdjacentHTML('beforeend','<span>1901</span><span>1996</span>')
 }else if(s.src==='epochs/5.jpg')media.insertAdjacentHTML('beforeend','<img src="epochs/6.jpg" alt="">')
 left.disabled=prev.disabled=i===0;right.disabled=i===stops.length-1
 left.querySelector('img').src=stops[Math.max(0,i-1)].src
 right.querySelector('img').src=stops[Math.min(stops.length-1,i+1)].src
 next.textContent=right.disabled?'Restart ↺':'Next →'
 q('.tmFoot span').textContent=String(i+1).padStart(2,'0')+' / '+String(stops.length).padStart(2,'0')
 dots.forEach((d,j)=>d.setAttribute('aria-current',String(i===j)))
 if(!quiet&&box.open)q('.tmGlass').animate([{opacity:.25,transform:'translateZ(-65px) translateY(10px)'},{opacity:1,transform:'none'}],{duration:410,easing:'ease-out'})
}
left.onclick=prev.onclick=()=>go(pos-1)
right.onclick=next.onclick=()=>go((pos+1)%stops.length)
exit.onclick=()=>box.close()
box.onclose=()=>origin?.focus({preventScroll:true})
box.onkeydown=e=>{
 e.stopPropagation()
 if(e.target.tagName==='INPUT')return
 if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
  e.preventDefault();go(e.key==='Home'?0:e.key==='End'?stops.length-1:pos+(e.key==='ArrowLeft'?-1:1))
 }
}
q('.tmStage').ontouchstart=e=>{swipe=e.target.closest('.tmMedia:has(input)')?null:e.touches[0]}
q('.tmStage').ontouchend=e=>{
 if(!swipe)return
 const dx=e.changedTouches[0].clientX-swipe.clientX
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-swipe.clientY))go(pos-Math.sign(dx))
 swipe=null
}
window.previewRetro=()=>{box.showModal();go(0)}
function cancel(){
 clearTimeout(hold);active?.classList.remove('tmHold');active=null
}
function begin(el){
 if(active||rewind||document.querySelector('dialog[open]'))return
 active=el;el.classList.add('tmHold')
 hold=setTimeout(()=>{
  origin=el;cancel()
  if(el.id!=='driftTitle'){location.assign('chronoscope.html');return}
  rewind=true
  const started=performance.now(),year=new Date().getFullYear()
  function step(now){
   const t=quiet?1:Math.min(1,(now-started)/1650)
   el.dataset.rewind=String(Math.round(year-(year-1996)*(1-(1-t)**2)))
   if(t<1){frame=requestAnimationFrame(step);return}
   delete el.dataset.rewind;rewind=false
   if(document.querySelector('dialog[open]'))return
   box.showModal();window.folioStamp('retro');go(0);exit.focus({preventScroll:true})
  }
  step(started)
 },3000)
}
for(const el of document.querySelectorAll('#clock,#stoneClock,#driftTitle')){
 el.setAttribute('aria-description',el.id==='driftTitle'?'Hold for three seconds for Retrospective. Triple-click for the Sizzle Reel.':'Hold for three seconds for the weekly Time Machine. Triple-click for the bridge.')
 el.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  begin(el)
 })
 el.addEventListener('pointerleave',cancel)
 el.addEventListener('contextmenu',e=>e.preventDefault())
 const tap=el.onclick
 el.onclick=e=>{if(!rewind&&!box.open)tap(e)}
 el.onkeydown=e=>{
  if(!['Enter',' '].includes(e.key))return
  e.preventDefault();if(!e.repeat)begin(el)
 }
 el.onkeyup=e=>{
  if(['Enter',' '].includes(e.key)&&active===el){cancel();tap(e)}
 }
 el.addEventListener('blur',cancel)
}
for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,cancel)
document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();cancelAnimationFrame(frame);if(origin)delete origin.dataset.rewind;rewind=false}})
})()
