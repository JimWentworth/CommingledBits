;(()=>{
const logo=document.querySelector('header .logo')
logo.querySelector('svg').setAttribute('data-home-planet','')
const homeMark=logo.innerHTML
const heading=document.querySelector('.wind h1'),signal=document.querySelector('.wind .signal')
const intro=document.createElement('div')
intro.id='eraJump'
intro.setAttribute('role','status')
intro.hidden=true
document.body.append(intro)
let taps=0,reset,busy=false,era=false
logo.tabIndex=0
logo.setAttribute('role','button')
logo.title='Change era · Activate three times'
const fossil=`<svg width="43" height="32" viewBox="0 0 46 36" aria-hidden="true"><path d="M3 20Q5 3 24 2Q44 1 43 19L38 30L23 34L7 30Z" fill="#ffb454" stroke="#33201c" stroke-width="2"/><path d="M34 27C44 8 18 1 12 15S30 32 31 19S18 13 21 19Q22 22 25 19" fill="none" stroke="#683623" stroke-linecap="round" stroke-width="3"/></svg> STONE <em>AGE</em>`
function apply(on){
 era=on
 document.body.classList.toggle('stone',on)
 logo.innerHTML=on?fossil:homeMark
 logo.setAttribute('aria-label',(on?'Stone Age':'Jetson 3030')+' · Activate three times to change era')
 if(on||heading.hasAttribute('data-past')){
 heading.toggleAttribute('data-past',on)
 heading.innerHTML=on?'Greetings,<br><em>Primitive <br>Explorer.</em>':'Greetings,<br><em>Explorer.</em>'
 heading.setAttribute('aria-label',on?'Greetings, Primitive Explorer.':'Greetings, Explorer.')
 }
 if(on||signal.dataset.era)signal.textContent=on?'✦   VALLEY LOG  /  30,000 BC':'✦   A YEAR IN FLIGHT  /  3030'
 signal.dataset.era=on?'past':''
 try{localStorage.jetsonEra=on?'past':'future'}catch{}
}
let saved=false
try{saved=localStorage.jetsonEra==='past'}catch{}
apply(saved)
const wait=ms=>new Promise(done=>setTimeout(done,ms))
async function tap(){
 if(busy)return
 clearTimeout(reset)
 reset=setTimeout(()=>taps=0,1600)
 if(++taps<3){if(!quiet)logo.animate([{transform:'rotate(-3deg)'},{transform:'none'}],{duration:180});return}
 taps=0;busy=true
 if(racing)return leaveRace('stone')
 if(trekking)return changeTrail('stone')
 if(diving){surfaceTo('stone');busy=false;return}
 if(bridge){setBridge(false,true);busy=false;return}
 const back=era
 if(!quiet){
 intro.innerHTML='<small>'+(back?'TIMELINE RESTORED':'TEMPORAL MALFUNCTION')+'</small><b></b><span>Recalculating destination…</span>'
 intro.hidden=false
 const digits=intro.querySelector('b')
 for(let i=0;i<=22;i++){
 const y=Math.round(3030-33030*(back?1-i/22:i/22))
 digits.textContent=Math.abs(y).toLocaleString('en-US')+(y<0?' BC':' AD')
 await wait(34)
 }
 intro.querySelector('span').textContent=back?'Welcome back, Explorer.':'Welcome to the Stone Age!'
 }
 apply(!back)
 if(!intro.hidden){await wait(660);await intro.animate([{opacity:1},{opacity:0}],{duration:350}).finished;intro.hidden=true}
 busy=false
}
let bridge=false,origin=false,clockHits=0,clockReset
const clocks=[document.querySelector('#clock'),document.querySelector('#stoneClock')]
const insignia=`<svg width="39" height="32" viewBox="0 0 46 38" aria-hidden="true"><ellipse cx="23" cy="19" rx="19" ry="11" transform="rotate(-28 23 19)" fill="none" stroke="#c5adff" stroke-width="2"/><path fill="#ffc37a" d="M23 0l4 14 13 5-13 4-4 15-4-15-13-4 13-5z"/><circle cx="23" cy="19" r="3" fill="#12111e"/></svg> MERIDIAN <em>07</em>`
function setBridge(on,returnStone=origin){
 bridge=on
 document.body.classList.toggle('bridge',on)
 if(on){
  origin=era
  apply(false)
  logo.innerHTML=insignia
  logo.setAttribute('aria-label','Meridian · Activate three times for the Stone Age')
  heading.toggleAttribute('data-past',true)
  heading.innerHTML='Welcome aboard,<br><em>Captain.</em>'
  heading.setAttribute('aria-label','Welcome aboard, Captain.')
  signal.dataset.era='bridge'
  signal.textContent='✦   STAR TREK  /  COMMAND DECK'
 }else apply(returnStone)
 // Let the stone theme restore its instruments before updating the flight title.
 queueMicrotask(()=>{
  if(bridge||!era){
   document.querySelector('.flightHead small').textContent=bridge?'MERIDIAN 07  /  STELLAR CARTOGRAPHY':'JETSON 3030  /  FLIGHT RECORDER'
   document.querySelector('.flightHead h1').textContent=bridge?'Warp Speed':'Flight Through Time'
  }
  if(document.querySelector('#timeView').open)window.dispatchEvent(new Event('resize'))
 })
 try{localStorage.meridianMode=on?(origin?'stone':'future'):''}catch{}
}
window.enterWarpFromFlight=()=>setBridge(true)
window.enterStoneFromWarp=()=>setBridge(false,true)
async function activateBridge(){
 if(busy)return
 clearTimeout(clockReset)
 clockReset=setTimeout(()=>clockHits=0,1500)
 if(++clockHits<3)return
 clockHits=0;taps=0;busy=true
 if(racing)return leaveRace('bridge')
 if(trekking)return changeTrail('bridge')
 if(diving){surfaceTo('bridge');busy=false;return}
 if(!quiet){
  intro.classList.add('transport')
  intro.innerHTML='<small>MERIDIAN 07 &nbsp; / &nbsp; TRANSPORTER</small><b>'+(bridge?'Returning home':'Energize')+'</b><span>'+(bridge?'Restoring previous coordinates':'Destination · Main bridge')+'</span>'
  intro.hidden=false
  await wait(780)
 }
 setBridge(!bridge)
 if(!intro.hidden){
  await wait(290)
  await intro.animate([{opacity:1},{opacity:0}],{duration:340}).finished
  intro.hidden=true;intro.classList.remove('transport')
 }
 busy=false
}
for(const clockControl of clocks){
 clockControl.tabIndex=0;clockControl.setAttribute('role','button')
 clockControl.setAttribute('aria-description','Activate three times to enter or leave the bridge')
 clockControl.onclick=activateBridge
 clockControl.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)activateBridge()}}
}
clocks[1].removeAttribute('aria-hidden')
function clockFocus(){
 clocks[0].tabIndex=era?-1:0
 clocks[1].tabIndex=era?0:-1
}
new MutationObserver(clockFocus).observe(document.body,{attributes:true,attributeFilter:['class']})
clockFocus()
let restore
try{restore=localStorage.meridianMode}catch{}
if(restore){era=restore==='stone';setBridge(true)}
let diving=false,prior='',diveHits=0,diveTimer
const radar=document.querySelector('.radar h2')
radar.tabIndex=0
radar.setAttribute('role','button')
radar.setAttribute('aria-description','Activate three times to dive or resurface')
function dive(on,from){
 diving=on
 document.body.classList.toggle('ocean',on)
 radar.setAttribute('aria-pressed',String(on))
 if(on){
  prior=from||(bridge?(origin?'bridgeStone':'bridge'):era?'stone':'future')
  bridge=false
  document.body.classList.remove('bridge')
  apply(false)
  logo.innerHTML='<svg width="45" height="34" viewBox="0 0 48 36" aria-hidden="true"><path d="M3 28q6-5 12 0t12 0t12 0t8 0M24 10V4h6" fill="none" stroke="#8ffff7" stroke-width="3"/><rect x="8" y="9" width="35" height="15" rx="8" fill="#ffbf52"/><circle cx="34" cy="16.5" r="5" fill="#074761"/><path d="M10 16 2 10v12Z" fill="#ff8f63"/></svg> NAUTILUS <em>01</em>'
  logo.setAttribute('aria-label','Nautilus 01 · Activate three times for the Stone Age')
  heading.setAttribute('data-past','')
  heading.innerHTML='Dive in,<br><em>Explorer.</em>'
  heading.setAttribute('aria-label','Dive in, Explorer.')
  signal.dataset.era='ocean'
  signal.textContent='◉  CORAL SEA  /  RESEARCH SUB'
  queueMicrotask(()=>{
   if(!diving)return
   document.querySelector('.flightHead small').textContent='NAUTILUS 01  /  REEF EXPEDITION'
   document.querySelector('.flightHead h1').textContent='Deep Dive'
  })
 }else if(prior.startsWith('bridge')){
  era=prior==='bridgeStone'
  setBridge(true)
 }else setBridge(false,prior==='stone')
 try{localStorage.oceanReturn=on?prior:''}catch{}
}
function surfaceTo(target){
 prior='future';dive(false)
 if(target==='stone')apply(true)
 else setBridge(true)
}
async function descend(){
 if(busy)return
 clearTimeout(diveTimer);diveTimer=setTimeout(()=>diveHits=0,1600)
 if(++diveHits<3)return
 diveHits=taps=clockHits=0;busy=true
 if(racing)return leaveRace('ocean:future')
 if(trekking)return changeTrail('ocean:future')
 if(!quiet){
  intro.classList.add('submerge')
  intro.innerHTML='<small>NAUTILUS 01 &nbsp; / &nbsp; BALLAST CONTROL</small><b>'+(diving?'Surfacing':'Diving')+'</b><span>'+(diving?'Returning to the surface':'Descending to the reef')+'</span>'
  intro.hidden=false;await wait(650)
 }
 dive(!diving)
 window.scrollTo({top:0,behavior:'instant'})
 logo.focus({preventScroll:true})
 if(!intro.hidden){
  await wait(220)
  await intro.animate([{opacity:1},{opacity:0}],{duration:430}).finished
  intro.hidden=true;intro.classList.remove('submerge')
 }
 busy=false
}
radar.onclick=descend
radar.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)descend()}}
let oceanReturn
try{oceanReturn=localStorage.oceanReturn}catch{}
if(oceanReturn)dive(true,oceanReturn)
const trailKey=document.querySelector('.grid .panel:first-child h2')
let trekking=false,base='future',trailClicks=0,trailTimeout
function setTrail(on,from){
 if(on){
  base=from||(diving?'ocean:'+prior:bridge?(origin?'bridgeStone':'bridge'):era?'stone':'future')
  if(diving){prior='future';dive(false)}
  else setBridge(false,false)
 }
 trekking=on
 document.body.classList.toggle('jungle',on)
 trailKey.setAttribute('aria-pressed',String(on))
 if(on){
  logo.innerHTML='<svg width="40" height="36" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#193726" stroke="#ffe3a0" stroke-width="2"/><path d="M31 6 24 24 9 34 16 16Z" fill="#ff9345"/><path d="M24 24 9 34 16 16Z" fill="#fff0bd"/><circle cx="20" cy="20" r="3" fill="#284b31"/></svg> CANOPY <em>04</em>'
  logo.setAttribute('aria-label','Canopy 04 · Activate three times for the Stone Age')
  heading.setAttribute('data-past','')
  heading.innerHTML='Into the<br><em>Wild.</em>'
  heading.setAttribute('aria-label','Into the Wild.')
  signal.dataset.era='jungle'
  signal.textContent='◆  RAINFOREST  /  FIELD JOURNAL'
  queueMicrotask(()=>{
   if(!trekking)return
   document.querySelector('.flightHead small').textContent='CANOPY 04  /  RAINFOREST EXPEDITION'
   document.querySelector('.flightHead h1').textContent='Excursion'
  })
 }else if(base.startsWith('ocean:'))dive(true,base.slice(6))
 else if(base.startsWith('bridge')){era=base==='bridgeStone';setBridge(true)}
 else setBridge(false,base==='stone')
 try{localStorage.canopyReturn=on?base:''}catch{}
}
window.enterJungleFromCanyon=()=>setTrail(true,"stone")
window.enterSeaFromTrail=()=>changeTrail("ocean:future")
function changeTrail(target){
 base=target
 setTrail(false)
 busy=false
}
async function expedition(){
 if(busy)return
 clearTimeout(trailTimeout)
 trailTimeout=setTimeout(()=>trailClicks=0,1600)
 if(++trailClicks<3)return
 trailClicks=diveHits=clockHits=taps=0;busy=true
 if(racing)return leaveRace('jungle:future')
 if(!quiet){
  intro.classList.add('trail')
  intro.innerHTML='<small>CANOPY 04 &nbsp; / &nbsp; EXPEDITION</small><b>'+(trekking?'Heading home':'Into the wild')+'</b><span>'+(trekking?'Retracing the trail':'Entering the rainforest')+'</span>'
  intro.hidden=false;await wait(630)
 }
 setTrail(!trekking)
 window.scrollTo({top:0,behavior:'instant'})
 logo.focus({preventScroll:true})
 if(!intro.hidden){
  await wait(220)
  await intro.animate([{opacity:1},{opacity:0}],{duration:400}).finished
  intro.hidden=true;intro.classList.remove('trail')
 }
 busy=false
}
trailKey.tabIndex=0
trailKey.setAttribute('role','button')
trailKey.setAttribute('aria-description','Activate three times to enter or leave the rainforest')
trailKey.onclick=expedition
trailKey.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)expedition()}}
try{if(localStorage.canopyReturn)setTrail(true,localStorage.canopyReturn)}catch{}
const raceKey=document.querySelector('.grid .panel:nth-child(2) h2')
let racing=false,garage='future',raceHits=0,raceTimeout
function setRace(on,from){
 if(on){
  garage=from||(trekking?'jungle:'+base:diving?'ocean:'+prior:bridge?(origin?'bridgeStone':'bridge'):era?'stone':'future')
  if(trekking){base='future';setTrail(false)}
  else if(diving){prior='future';dive(false)}
  else setBridge(false,false)
 }
 racing=on
 document.body.classList.toggle('corsa',on)
 raceKey.setAttribute('aria-pressed',String(on))
 if(on){
  logo.innerHTML='<svg width="43" height="38" viewBox="0 0 46 40" aria-hidden="true"><circle cx="23" cy="20" r="18" fill="#fff1cf" stroke="#da4933" stroke-width="3"/><text x="22" y="28" text-anchor="middle" font-size="22" font-family="Georgia" font-weight="900" font-style="italic" fill="#192926">27</text></svg> CORSA <em>500</em>'
  logo.setAttribute('aria-label','Corsa 500 · Activate three times for the Stone Age')
  heading.setAttribute('data-past','')
  heading.innerHTML='Andiamo,<br><em>Pilota!</em>'
  heading.setAttribute('aria-label','Andiamo, Pilota!')
  signal.dataset.era='corsa'
  signal.textContent='ITALIA  /  CIRCUITO TOSCANO'
  queueMicrotask(()=>{
   if(!racing)return
   document.querySelector('.flightHead small').textContent='CORSA 500  /  CIRCUITO TOSCANO'
   document.querySelector('.flightHead h1').textContent='Grand Prix'
  })
 }else if(garage.startsWith('jungle:'))setTrail(true,garage.slice(7))
 else if(garage.startsWith('ocean:'))dive(true,garage.slice(6))
 else if(garage.startsWith('bridge')){era=garage==='bridgeStone';setBridge(true)}
 else setBridge(false,garage==='stone')
 try{localStorage.corsaReturn=on?garage:''}catch{}
}
window.cabinetToStone=()=>{if(trekking){base="future";setTrail(false)}window.cinemaDestination("stone")}
window.returnToScene=target=>{if(trekking)changeTrail("future");window.cinemaDestination(target)}
window.cinemaDestination=target=>{if(diving){prior="future";dive(false)}if(target!=="corsa")leaveRace(target);else if(!racing)setRace(true);setHUD(false);window.scrollTo({top:0,behavior:"instant"})}
function leaveRace(target){
 garage=target;setRace(false);busy=false
}
async function gridStart(){
 if(busy)return
 clearTimeout(raceTimeout)
 raceTimeout=setTimeout(()=>raceHits=0,1600)
 if(++raceHits<3)return
 raceHits=trailClicks=diveHits=clockHits=taps=0;busy=true
 if(!quiet){
  intro.classList.add('startingGrid')
  intro.innerHTML='<small>ITALIA &nbsp; / &nbsp; Nº 27</small><b>'+(racing?'Arrivederci!':'Andiamo!')+'</b><span>'+(racing?'Returning to the paddock':'Corsa 500 · Circuito Toscano')+'</span>'
  intro.hidden=false;await wait(780)
 }
 setRace(!racing)
 window.scrollTo({top:0,behavior:'instant'})
 logo.focus({preventScroll:true})
 if(!intro.hidden){
  await wait(200)
  await intro.animate([{opacity:1},{opacity:0}],{duration:380}).finished
  intro.hidden=true;intro.classList.remove('startingGrid')
 }
 busy=false
}
raceKey.tabIndex=0
raceKey.setAttribute('role','button')
raceKey.setAttribute('aria-description','Activate three times to enter or leave the raceway')
raceKey.onclick=gridStart
raceKey.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)gridStart()}}
try{if(localStorage.corsaReturn)setRace(true,localStorage.corsaReturn)}catch{}
// Only the original planet on the Jetson home deck leads to the professional brief.
{
 let timer,progress,pointer,planet
 const available=()=>planet?.isConnected&&!busy&&!document.hidden&&
  !document.body.matches('.bridge,.ocean,.stone,.jungle,.corsa,.hud,.inTime')&&
  document.querySelector('nav button')?.classList.contains('on')&&!document.querySelector('dialog[open]')
 function cancelHold(){
  clearTimeout(timer)
  progress?.cancel()
  progress=pointer=planet=null
 }
 logo.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  cancelHold()
  planet=e.target.closest('[data-home-planet]')
  if(!available())return cancelHold()
  pointer=e.pointerId
  progress=planet.animate([{boxShadow:'0 2px 0 -1px transparent'},{boxShadow:'0 3px 0 #ffb46a',filter:'drop-shadow(0 0 5px #69ecdb)'}],{duration:3000,fill:'forwards'})
  timer=setTimeout(()=>{
   if(!available())return cancelHold()
   taps=0
   cancelHold()
   location.assign('./briefing.html')
  },3000)
 })
 logo.addEventListener('pointermove',e=>{
  if(e.pointerId!==pointer)return
  const r=planet.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancelHold()
 })
 logo.addEventListener('contextmenu',e=>{if(pointer!=null)e.preventDefault()})
 for(const event of ['pointerup','pointercancel'])window.addEventListener(event,e=>{if(e.pointerId===pointer)cancelHold()},true)
 logo.addEventListener('pointerleave',cancelHold)
 window.addEventListener('blur',cancelHold)
 document.addEventListener('visibilitychange',cancelHold)
}
logo.onclick=tap
logo.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)tap()}}
})()

;(()=>{
 const q=s=>document.querySelector(s)
 const navText=q('#flightMenu button').lastChild
 let previous
 function refresh(){
  const terms=deckTerms()
  if(terms===previous)return
  previous=terms
  const {deck,launch,verb,trip}=terms
  navText.nodeValue=deck
  q('#launchTime').textContent=launch
  q('#exitTime').textContent='✕ Exit '+trip
  q('#returnTime').textContent='← Back to '+trip
  q('#speedLever').setAttribute('aria-label',trip[0].toUpperCase()+trip.slice(1)+(trip==='Warp Speed'?' throttle':' speed'))
  q('#flightRoute').setAttribute('aria-label','Choose '+trip+' route')
  const play=q('#flyNow')
  if(play.dataset.playing==='false')play.textContent='▶  '+verb
 }
 new MutationObserver(refresh).observe(document.body,{attributes:true,attributeFilter:['class']})
 refresh()
})()
