;(()=>{
const galleryRoute=journalFlight.map(([title,link,pic,added,section])=>({
 title,link,pic,added,section:added?added.replace(/^Added (\w+) \d+, (\d+)$/, '$1 $2'):section
}))
const dated=galleryRoute.filter(a=>a.added.endsWith('2026'))
const yearRoute=dated.filter((a,i)=>i<10||i>=10&&Math.floor((i-10)*20/(dated.length-10))!==Math.floor((i-11)*20/(dated.length-10))).slice(0,30)
let route=yearRoute
let full=false
route=yearRoute
let last=route.length-1
const positions=[0,0]
for(const items of [galleryRoute,yearRoute]){
 let entry=0
 items.forEach((item,i)=>{
  if(i&&(item.section!==items[i-1].section))entry=i
  item.entry=entry
 })
}
function raceDeck(base){
 if(!document.body.classList.contains('corsa'))return base
 const slot=Math.min(10,base.length-1)
 const rows=base.slice()
 rows.splice(slot,0,{cafe:true,title:'Café des Poètes',section:'Paris',added:''})
 let entry=0
 return rows.map((a,i)=>{
  if(i&&a.section!==rows[i-1].section)entry=i
  return {...a,entry}
 })
}
function coffeeStop(){
 const resume=window.cinemaPitStop()
 const stop=document.createElement('dialog'),frame=document.createElement('iframe')
 stop.setAttribute('aria-label','Café des Poètes')
 stop.style.cssText='margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;border:0;padding:0;background:#090503;overflow:hidden'
 frame.style.cssText='width:100%;height:100%;border:0;display:block'
 frame.title='Café des Poètes'
 frame.src='cafe.html'+(quiet?'#quiet':'')
 function back(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin)return
  if(e.data==='cafeReturn')stop.close()
  if(e.data==='midwayGate')location.replace('midway.html')
 }
 stop.onclose=()=>{window.removeEventListener('message',back);stop.remove();resume()}
 window.addEventListener('message',back)
 stop.append(frame);document.body.append(stop);stop.showModal();frame.focus()
 if(!quiet&&!matchMedia('(prefers-reduced-motion:reduce)').matches)stop.animate([{opacity:0,transform:'scale(.93)'},{opacity:1,transform:'none'}],550)
}
const source=a=>a.cafe?'cafe.png':'previews/'+a.pic
const label=a=>a.cafe?'Paris':a.added||'Archive'
const start=document.createElement('button')
start.id='launchTime';start.textContent='✦  Hyperspeed';switcher.after(document.getElementById('motion'),start)
const view=document.createElement('dialog')
view.id='timeView';view.setAttribute('aria-labelledby','journeyTitle')
view.innerHTML=`<div class=skyline></div><svg width="0" height="0" aria-hidden="true"><clipPath id="glassMask" clipPathUnits="objectBoundingBox"><path d="M.15 0H.85 Q1 .17 .954 .55 L.9 .935 Q.5 .835 .1 .935 L.046 .55 Q0 .17 .15 0"/></clipPath></svg><div class="windscreen"><div class="cityscape"></div><canvas aria-hidden=true></canvas><canvas id="avenue" aria-hidden=true></canvas></div>
<div class=flightHead><div><small>JETSON 3030 &nbsp; / &nbsp; FLIGHT RECORDER</small><h1 id="journeyTitle">Flight Through Time</h1></div></div>
<div class=planeField></div>
<div class=guideRing aria-hidden=true>✧</div>
<div class="portal" aria-hidden="true"><strong></strong></div>
<label class="lever timelineLever">TIME<input type="range" min="0" step="1" id="jumpFlight" aria-label="Jump to artifact"></label>
<label class="lever speedLever">SPD<input type="range" id="speedLever" min=".5" max="7" step=".25" value="4" aria-label="Flight speed" title="Throttle · 0.5× to 7×"></label><div class="steering"><button id="earlier" aria-label="Previous artifact">◀</button><button id="flyNow"></button><button id="later" aria-label="Next artifact">▶</button></div>
<div id="odometer" role="img">
<svg viewBox="0 0 200 200" aria-hidden="true">
<circle cx="100" cy="100" r="89" fill="none" stroke="#457385" stroke-width="5" pathLength="300" stroke-dasharray="8 2"/>
<g id="traveled" transform="rotate(-90 100 100)"></g>
<circle cx="100" cy="100" r="76" fill="none" stroke="#7ceadd88" stroke-dasharray="1 4"/>
<g text-anchor="middle" font-family="monospace" fill="#bafdf5">
<text x="100" y="66" font-size="13" letter-spacing="2" id="dateKind">ROUTE</text>
<text id="monthRead" x="100" y="115" font-size="27" font-weight="700" fill="#fff4da"></text>
<text id="countRead" x="100" y="144" font-size="16"></text></g></svg></div>
<select id="flightRoute" aria-label="Choose flight route"><option value="year" selected>2026 highlights</option><option value="gallery">Full gallery</option></select>
<button id="exitTime">✕ Exit flight</button>
<div id="throttle" aria-hidden="true">
<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M32 157 A89 89 0 1 1 168 157" pathLength="100" stroke="#487684" stroke-width="4" fill="none"/><path id="power" d="M32 157 A89 89 0 1 1 168 157" pathLength="100" stroke="#71fff3" stroke-width="5" fill="none"/>
${Array.from({length:27},(_,i)=>`<path transform="rotate(${-130+i*260/26} 100 100)" d="M100 18V${i%2?23:30}" stroke="${i>22?'#ff995f':'#bcfff6'}" stroke-width="${i%2?1:2}"/>`).join('')}
<path id="pointer" d="M100 7 L106 36 L94 36 Z" fill="#ffab65"/>
<g text-anchor="middle" fill="#c4ffff" font-family="monospace"><text x="100" y="75" font-size="12" letter-spacing="2">SPEED</text><text id="readout" x="100" y="118" font-size="34" font-weight="bold"></text><text x="46" y="148" font-size="13">.5</text><text id="flightLimit" x="154" y="148" font-size="13">7</text><text id="flowStatus" x="100" y="173" font-size="11">CRUISE</text></g></svg></div>
<dialog id=inspectTime><button id=returnTime>← Back to flight</button><img alt=""><small></small><h2></h2><a target=_blank rel=noopener>Open original ↗</a></dialog>`
document.body.append(view)
const $=id=>view.querySelector('#'+id)
const city=view.querySelector('.cityscape'), scenery=$('avenue'),ctx=scenery.getContext('2d')
function flyCity(p){
 city.style.transform='scale('+1/(1-.42*p/last)+')'
 const w=view.clientWidth,h=view.clientHeight
 if(!ctx||!w||!h)return
 if(scenery.width!==w||scenery.height!==h){scenery.width=w;scenery.height=h}
 ctx.clearRect(0,0,w,h)
 ctx.setTransform(w,0,0,h,.505*w,.567*h)
 // Project fixed roadside structures by distance from the moving camera.
 const oval=(x,y,a,b,c)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
 const metal=ctx.createLinearGradient(-.046,0,.046,0)
 ;['#382744','#8b5551','#ffce88','#fff2c9','#b47756','#423142'].forEach((c,i)=>metal.addColorStop(i/5,c))
 const base=Math.floor(p*2.35/.78)
 for(let i=base+16;i>=Math.max(0,base-1);i--){
  const side=i%2?1:-1,z=1+i*.78-p*2.35
  if(z<.52||z>12)continue
  const x=side*(.31+.09*Math.sin(i*1.9)**2)
  ctx.save();ctx.scale(1/z,1/z);ctx.translate(x,0)
  ctx.globalAlpha=Math.min(1,(12-z)/8)
  const top=-.045-.115*Math.sin(i*2.1)**2
  ctx.beginPath();ctx.moveTo(0,top-.13);ctx.lineTo(.009,.26);ctx.lineTo(-.009,.26);const shaft=ctx.createLinearGradient(0,top,0,.26);shaft.addColorStop(0,"#493147");shaft.addColorStop(.56,"#f6bd87");shaft.addColorStop(1,"#f6bd8700");ctx.fillStyle=shaft;ctx.fill()
  oval(0,top-.13,.0017,.003,'#ffefb1')
  for(let j=0;j<2;j++){
   const y=top+j*.067,r=j?.032:.046
   oval(0,y+.011,r*.8,.017,'#4a3040')
   oval(0,y+.006,r,.016,'#91fff7')
   oval(0,y+.003,r,.017,metal)
   oval(0,y-.003,r*.88,.011,'#273448')
   for(let k=-5;k<=5;k++)oval(r*k*.14,y+.003-k*k*.00016,.002,.003,'#ffd28b')
   oval(0,y-.009,r*.86,.009,metal)
  }
  ctx.restore()
 }
 ctx.globalCompositeOperation='lighter'
 const lights=Math.floor(p*2.35/.25)
 for(let i=lights;i<lights+25;i++){
  const z=.25+i*.25-p*2.35
  if(z<.45||z>6)continue
  for(const s of [-1,1]){
   ctx.globalAlpha=Math.min(1,(6-z)/4)
   oval(s*.13/z,.24/z,.006/z,.005/z,'#26faff55')
   oval(s*.13/z,.24/z,.003/z,.002/z,'#abffff')
  }
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.resetTransform()
}
const field=view.querySelector('.planeField'),inspect=$('inspectTime')
let position=0,running=false,previous=0,frame,focused=-1,drawRoad

const jump=$('jumpFlight')
jump.max=last
jump.oninput=()=>seek(+jump.value)
jump.onkeydown=e=>{
 if(e.key!=='PageDown'&&e.key!=='PageUp')return
 e.preventDefault()
 if(e.key==='PageUp')seek(route[Math.max(0,route[focused].entry-1)].entry)
 else {
  const next=route.findIndex((item,i)=>i>focused&&item.entry===i)
  seek(next<0?last:next)
 }
}
jump.title='Drag to jump · Page Up / Page Down for previous or next section'
$('flightRoute').onchange=e=>{
 clearHint()
 positions[+full]=position
 full=e.target.value==='gallery'
 route=raceDeck(full?galleryRoute:yearRoute)
 last=route.length-1
 jump.max=last
 position=Math.min(last,positions[+full])
 focused=-1
 if(running&&position===last)position=0
 render()
}
const cards=Array.from({length:9},()=>{
 const el=document.createElement('button')
 el.className='timeCard'
 el.innerHTML='<small><span></span><span></span></small><img alt=""><b></b>'
 el.onclick=()=>openCard(el.index)
 field.append(el)
 return el
})
function fillCard(el,i){
 const a=route[i]
 if(el.item===a)return
 el.item=a;el.index=i;el.classList.toggle('coffeeStop',!!a.cafe)
 el.querySelector('small span').textContent=label(a)
 el.querySelector('small span:last-child').textContent=a.cafe?'☕':'Journal'
 el.querySelector('img').src=source(a)
 el.querySelector('b').textContent=a.title
 el.title=a.title
}
function play(v){
 if(v)clearHint()
 running=v
 $('flyNow').dataset.playing=String(v)
 $('flyNow').textContent=v?'Ⅱ  Pause':'▶  '+deckTerms().verb
 cancelAnimationFrame(frame)
 if(v){previous=performance.now();frame=requestAnimationFrame(tick)}
}
let crossing
 window.cinemaPitStop=()=>{const resume=running;play(false);return ()=>{if(resume&&view.open&&!document.hidden)play(true)}}
view.addEventListener('keydown',e=>{if(crossing&&e.key!=='Escape'){e.preventDefault();e.stopImmediatePropagation()}},true)
function impact(veil,still){
 veil.className='stoneImpact'
 veil.innerHTML='<div><small>TEMPORAL FAULT</small><strong>3030 AD</strong><span>Warp drive offline</span></div>'
 const digits=veil.querySelector('strong')
 if(still){digits.textContent='30,000 BC';veil.querySelector('small').textContent='STONE AGE';return}
 const cracks=Array.from({length:11},(_,i)=>'<path transform="rotate('+i*32.73+')" d="M0 0 l20 -8 36 13 19 -11 42 13 32 -17 120 13 M75 -6 l14 -19 28 -8 M149 -10 l26 23 55 14"/>').join('')
 veil.insertAdjacentHTML('afterbegin','<svg viewBox="-180 -100 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(96 -48)" stroke="#dbfaff" stroke-width=".38" fill="none">'+cracks+'</g></svg>')
 veil.querySelector('svg').animate([{opacity:1},{opacity:.72},{opacity:0}],{duration:990,fill:'forwards'})
 const shake=view.animate(['0 0','-1.8vw 2.4vh','1.3vw -2vh','-.9vw 1.2vh','.7vw -.65vh','-.35vw .4vh','0 0'].map(translate=>({translate})),{duration:395})
 const start=performance.now()
 function rewind(t){
  const f=Math.min(1,Math.max(0,(t-start-250)/850))
  const year=Math.round(3030-33030*f*f)
  digits.textContent=Math.abs(year).toLocaleString('en-US')+(year<0?' BC':' AD')
  if(f<1&&crossing===veil)requestAnimationFrame(rewind)
  else{veil.querySelector('small').textContent='STONE AGE';veil.querySelector('span').textContent='Switching to foot power'}
 }
 requestAnimationFrame(rewind)
 veil.stopShake=()=>shake.cancel()
}
function warpPortal(stone=false){
 const veil=document.createElement('div')
 crossing=veil
 veil.className='warpCrossing'
 veil.innerHTML='<i></i><i></i><i></i><strong>WARP SPEED</strong>'
 view.append(veil)
 if(quiet)veil.querySelectorAll("i").forEach(r=>r.remove())
 const still=quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
 if(stone)impact(veil,still)
 const duration=stone?2200:still?600:1350
 const fade=veil.animate([{opacity:0},{opacity:1,offset:stone ? .13 : .42},{opacity:1,offset:stone ? .81 : .69},{opacity:stone ? 1 : 0}],{duration,fill:'both'})
 if(!still)veil.querySelectorAll('i').forEach((ring,i)=>ring.animate([
  {transform:'scale(.03) rotate(0deg)',opacity:0},
  {opacity:1,offset:.32},
  {transform:'scale(2.1) rotate(105deg)',opacity:0}
 ],{duration:1000,delay:i*150,easing:'cubic-bezier(.52,0,.88,.48)',fill:'both'}))
 const timer=setTimeout(()=>{
  if(!view.open||crossing!==veil)return
  position=0;focused=-1;lastMarker=''
  if(stone){
   window.enterStoneFromWarp()
   setHUD(false)
   setSpeed(cruiseSpeed)
   return
  }
  window.enterWarpFromFlight()
  render()
 },duration*.49)
 veil.abort=()=>{clearTimeout(timer);veil.stopShake?.();fade.cancel();veil.remove();crossing=null}
 fade.onfinish=()=>{
  if(crossing!==veil)return
  veil.abort()
  if(stone){
   view.close()
   window.scrollTo({top:0,behavior:'instant'})
   if(!still)document.querySelector('.cabin').animate([{opacity:.35},{opacity:1}],{duration:350})
   return
  }
  if(view.open&&!document.hidden&&!inspect.open)play(true)
 }
}
function plunge(){
 const spray=document.createElement('div')
 crossing=spray
 spray.className='canyonSpray'
 view.append(spray)
 const still=quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
 const duration=still?480:2050
 const fade=spray.animate([{opacity:0},{opacity:0,offset:.32},{opacity:1,offset:.89},{opacity:1}],{duration,fill:'both'})
 let fallFrame
 const start=performance.now()
 function dive(now){
  const d=Math.min(1,(now-start)/duration)
  window.canyonDrop(d)
  if(d<1)fallFrame=requestAnimationFrame(dive)
 }
 if(!still)fallFrame=requestAnimationFrame(dive)
 const rush=field.animate([{opacity:1},{opacity:0}],{duration:350,fill:'both'})
 if(!still)for(let i=0;i<38;i++){
  const drop=document.createElement('i')
  spray.append(drop)
  drop.style.left=Math.random()*100+'%'
  drop.style.width=1+Math.random()*5+'px'
  drop.animate([{transform:'translateY(-40vh)'},{transform:'translateY(110vh)'}],{duration:310+Math.random()*480,iterations:Infinity,delay:-Math.random()*850})
 }
 spray.abort=()=>{cancelAnimationFrame(fallFrame);fade.cancel();rush?.cancel();spray.remove();crossing=null}
 fade.onfinish=()=>{
  if(crossing!==spray||!view.open)return
  spray.abort()
  window.enterJungleFromCanyon()
  setHUD(false);position=0;focused=-1;setSpeed(cruiseSpeed)
  view.close()
  window.scrollTo({top:0,behavior:'instant'})
  if(!still){
   document.body.append(spray)
   spray.replaceChildren()
   spray.animate([{opacity:1},{opacity:0}],{duration:750,fill:'both'}).onfinish=()=>spray.remove()
  }
 }
}
function submerge(){
 const sheet=document.createElement('canvas')
 crossing=sheet
 sheet.className='reefCrossing'
 sheet.width=view.clientWidth;sheet.height=view.clientHeight
 view.append(sheet)
 const still=quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
 const start=performance.now()
 let raf
 sheet.abort=()=>{cancelAnimationFrame(raf);sheet.remove();crossing=null}
 function descend(now){
  if(!view.open||crossing!==sheet)return
  const d=Math.min(1,Math.max(0,(now-start)/(still?550:3000)))
  window.trailDive(sheet,still?1:d)
  if(still)sheet.style.opacity=d
  if(d<1){raf=requestAnimationFrame(descend);return}
  sheet.abort()
  window.enterSeaFromTrail()
  setHUD(false);position=0;focused=-1;setSpeed(cruiseSpeed)
  view.close();window.scrollTo({top:0,behavior:'instant'})
  sheet.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:10000;pointer-events:none'
  document.body.append(sheet)
  sheet.animate([{opacity:1},{opacity:0}],{duration:still?250:700,fill:'both'}).onfinish=()=>sheet.remove()
 }
 raf=requestAnimationFrame(descend)
}
function currentBoost(){
 if(!document.body.classList.contains('stone'))return 0
 const approach=Math.max(0,Math.min(1,1-(last-position)/8))
 return approach**2
}
// Keep the transition in the flight dialog until the destination is ready.
function travelFinish(sea,destination){
 const layer=document.createElement('canvas'),g=layer.getContext('2d')
 layer.setAttribute('aria-hidden','true')
 layer.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:10000;pointer-events:auto'
 const scale=Math.min(1,1600/innerWidth,1100/innerHeight)
 const w=layer.width=Math.round(innerWidth*scale),h=layer.height=Math.round(innerHeight*scale)
 const still=quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
 const start=performance.now(),duration=still?350:sea?3300:2850
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
 const tau=Math.PI*2
 function wash(...colors){
  const grad=g.createLinearGradient(0,0,0,h)
  colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c))
  g.fillStyle=grad;g.fillRect(0,0,w,h)
 }
 // Draw the glass rim and reflections once, then reuse at different depths.
 function makeFoam(){
  const sprite=document.createElement('canvas')
  sprite.width=sprite.height=192
  const c=sprite.getContext('2d')
  c.translate(96,96)
  const glass=c.createRadialGradient(0,0,0,0,0,93)
  for(const [p,color] of [[0,'#8beeff08'],[.68,'#5bdfff22'],[.87,'#00a8d963'],[.95,'#95faff99'],[.985,'#ffffffed'],[1,'#ffffff00']])glass.addColorStop(p,color)
  c.fillStyle=glass;c.fillRect(-96,-96,192,192)
  c.lineCap='round'
  for(const [r,a,b,width,color] of [[78,3.64,4.61,9,'#ffffffbd'],[77,4.83,4.92,6,'#ffffffed'],[84,.6,1.8,5,'#b3ffffbf']]){
   c.beginPath();c.arc(0,0,r,a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  const drops=Array.from({length:430},(_,i)=>({
   x:Math.random(),delay:Math.random()*.51,rate:2.55+Math.random()*.8,
   size:Math.min(w,h)*(.005+.094*(i/430)**4)*(.6+.5*Math.random()),phase:Math.random()*tau
  }))
  return t=>{
   // A column of aerated water hides the theme change at peak coverage.
   const front=h*(1.25-3.35*t),tail=h*(3.12-3.35*t)
   const mist=g.createLinearGradient(0,front,0,tail)
   for(const [p,color] of [[0,'#16dbff00'],[.07,'#27d7efad'],[.13,'#acfaff'],[.51,'#41cce4'],[.87,'#d0ffff'],[.94,'#99f5ffbb'],[1,'#ffffff00']])mist.addColorStop(p,color)
   g.fillStyle=mist;g.fillRect(0,0,w,h)
   for(const d of drops){
    const rise=(t-d.delay)*d.rate
    const r=d.size*(1+.38*rise),y=h*(1.13-rise)
    if(y-r>h||y+r<0)continue
    const x=d.x*w+Math.sin(d.phase+t*14)*(.015*w+r*.32)
    g.drawImage(sprite,x-r,y-r,2*r,2*r)
   }
  }
 }
 const foam=sea&&!still?makeFoam():null
 function tunnel(t){
  g.save();g.translate(w*.5,h*.5)
  const radius=Math.hypot(w,h)*.51
  const reach=radius*ease((t-.14)/.34)
  g.beginPath();g.arc(0,0,reach,0,tau);g.fillStyle='#040c20';g.fill()
  g.save();g.clip()
  const travel=4*t+18*t*t
  for(let i=0;i<48;i++){
   g.rotate(tau/48)
   g.fillStyle=i%4?'#35799755':'#68eaffaa'
   g.beginPath();g.moveTo(0,0);g.lineTo(radius,0);g.lineTo(radius,radius*(i%4?.003:.012));g.fill()
  }
  for(let i=0;i<24;i++){
   const r=radius*((i+travel)%24/24)**3
   g.beginPath();g.arc(0,0,r,0,tau)
   g.lineWidth=.6+r*.017;g.strokeStyle=i%4?'#42dffc':'#ffad5e';g.stroke()
  }
  g.restore()
  if(t<.4){
   const size=w*(.018+.052*ease(t/.4))
   const y=h*(-.05+1.1*ease(t/.4))
   for(let i=-32;i<32;i++)for(let j=0;j<3;j++){
    g.fillStyle=(i+j)%2?'#11121c':'#fff6d7'
    g.fillRect(i*size,y+j*size*.56,size+1,size*.56+1)
   }
  }
  g.restore()
  const end=ease((t-.55)/.45)
  const glow=g.createRadialGradient(w/2,h/2,0,w/2,h/2,radius*(.07+end*1.7))
  glow.addColorStop(0,'#fff');glow.addColorStop(.6,'#c7ffff');glow.addColorStop(1,'#89edff00')
  g.fillStyle=glow;g.fillRect(0,0,w,h)
 }
 let raf
 crossing=layer;view.append(layer)
 layer.abort=()=>{cancelAnimationFrame(raf);layer.remove();crossing=null}
 let landed=false
 function step(now){
  if(!landed&&(!view.open||crossing!==layer))return
  const t=Math.max(0,Math.min(1,(now-start)/duration))
  g.clearRect(0,0,w,h)
  if(still)wash('#0b2339','#103349')
  else if(foam)foam(t)
  else tunnel(t)
  layer.style.opacity=still?t:foam?1:ease(t/.08)
  if(!landed&&t>=(foam ? .54 : 1)){
   landed=true;crossing=null
   document.body.append(layer)
   if(destination)window.returnToScene(destination)
   else window.cinemaDestination(sea?'corsa':'future')
   position=0;focused=-1;setSpeed(cruiseSpeed);view.close()
   if(foam)layer.style.pointerEvents='none'
  }
  if(t<1){raf=requestAnimationFrame(step);return}
  if(foam){layer.remove();return}
  layer.animate([{opacity:1},{opacity:0}],{duration:still?250:750,fill:'both'}).onfinish=()=>layer.remove()
 }
 raf=requestAnimationFrame(step)
}
const worlds=[
 ['bridge','bridge','Insufficient warp energy.'],
 ['stone','stone',"The current wasn’t strong enough."],
 ['jungle','jungle:future','Another trail lies beyond.'],
 ['ocean','ocean:future','Something stirred above the surface.'],
 ['corsa','corsa',"There’s another road beyond the finish line."],
 ['jetson','future','A portal almost opened…']
]
const hint=document.createElement('button')
hint.id='finishHint'
hint.hidden=true
hint.type='button'
hint.innerHTML='<strong></strong><span></span><small>Close & jump to a random world →</small>'
const announcement=document.createElement('span')
announcement.setAttribute('role','status')
announcement.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)'
view.append(hint,announcement)
let hintTimer
function clearHint(){
 clearTimeout(hintTimer)
 if(document.activeElement===hint)$('flyNow').focus({preventScroll:true})
 hint.hidden=true
 announcement.textContent=''
}
function offerJump(current,limit){;
 const line='Try finishing at full throttle ('+limit+'×).'
 hint.querySelector('strong').textContent=current[2]
 hint.querySelector('span').textContent=line
 hint.hidden=false
 announcement.textContent=current[2]+' '+line+' Close the message to jump to a random world.'
 hint.onclick=()=>{
  if(hint.hidden||crossing||!view.open)return
  window.folioStamp('jump')
  clearHint()
  const choices=worlds.filter(world=>world!==current)
  travelFinish(false,choices[Math.floor(Math.random()*choices.length)][1])
 }
 hintTimer=setTimeout(clearHint,8000)
}
function finishRoute(){
 if(!view.open)return
 const theme=document.body.classList
 const current=worlds.find(([id])=>theme.contains(id))||worlds.at(-1)
 const limit=theme.contains('bridge')?10:7
 if(speed!==limit)return offerJump(current,limit)
 if(limit===10)return warpPortal(true)
 if(theme.contains('jungle'))submerge()
 else if(theme.contains('stone'))plunge()
 else if(theme.contains('ocean'))travelFinish(true)
 else if(theme.contains('corsa'))travelFinish(false)
 else warpPortal()
}
function tick(t){
 position+=Math.min(t-previous,100)/6500*speed*(1+currentBoost());previous=t
 if(position>=last){position=last;play(false);finishRoute()}
 render();if(running)frame=requestAnimationFrame(tick)
}
function render(){
 const near=position>=last-4.5&&position<last
 $('flightLimit').classList.toggle('portalCue',near)

 const boost=Math.round(currentBoost()*100)
 const status=boost?'FLOW +'+boost+'%':'CRUISE'
 if($('flowStatus').textContent!==status)$('flowStatus').textContent=status
 const w=view.clientWidth,h=view.clientHeight,compact=w<700
 const focal=w*.73
 field.style.perspective=focal+'px'
 const floating=document.body.classList.contains("stone")
 const startIndex=Math.floor(position)-1
 cards.forEach((_,offset)=>{
 const i=startIndex+offset
 const el=cards[(i+cards.length)%cards.length]
 if(i<0||i>last){el.hidden=true;return}
 fillCard(el,i)
 const delta=i-position,side=i%2?1:-1
 const depth=delta<0?delta*.86:delta*.66
 if(delta<-.91||delta>5){el.hidden=true;return}
 el.hidden=false
 const x=compact?side*w*.18:side*w*.30
 const y=compact?(side<0?-h*.13:h*.09):side*h*.055
 if(floating){
  const scale=delta<0?1-delta*.34:1/(1+delta*.75)
  const sway=quiet?0:Math.sin(i*2.3+position*3.2)
  const narrow=w<=700
  // Reserve the sunlit channel even for the most distant logs.
  const size=scale*(narrow ? .62 : 1.07)
  const halfLog=(narrow?w*.46:Math.min(w*.24,h*.37))*.65*size
  const lane=w*(.055+.014*scale)+halfLog
  const brink=Math.max(0,1-(last-position)/8)**3
  const row=h*((narrow ? .105 : .116)*scale*(1-brink)+.207*brink)+3*sway
  el.style.transform=`translate(-50%,-100%) translate(${side*lane}px,${row}px) scale(${size}) rotate(${1.7*sway}deg)`
 }else el.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,${-depth*focal}px) rotateY(${-side*18}deg)`
 el.style.opacity=Math.max(0,Math.min(1,floating?(delta+.79)*3.6:(delta+.91)*2.4,1.14-delta*.225))
 el.style.zIndex=20-Math.round(delta*2)
 el.tabIndex=i===Math.round(position)?0:-1
 el.classList.toggle('nearest',i===Math.round(position))
 })
 let i=Math.round(position)
 if(focused!==i){
 focused=i;const a=route[i]
 $('dateKind').textContent=a.cafe?'CAFÉ':a.added?'ADDED':'ARCHIVE'
 $('monthRead').textContent=a.cafe?'PARIS':a.added?a.added.slice(6,-6).toUpperCase():'VOL '+a.section.slice(-2)
 $('countRead').textContent=String(i+1).padStart(2,'0')+' / '+route.length
 $('odometer').setAttribute('aria-label',label(a)+(a.cafe?', stop ':', artifact ')+(i+1)+' of '+route.length)
 jump.value=i
 jump.setAttribute('aria-valuetext',(i+1)+' of '+route.length+' · '+a.title)
 jump.style.setProperty('--progress',100*i/last+'%')
 const segments=Math.ceil(30*(i+1)/route.length)
 $('traveled').innerHTML=Array.from({length:segments},(_,j)=>`<circle cx="100" cy="100" r="89" fill="none" stroke="${j===segments-1?'#ffb475':'#70fff1'}" stroke-width="${j===segments-1?10:5}" pathLength="300" stroke-dasharray="8 292" transform="rotate(${12*j} 100 100)"/>`).join('')
 gate.firstElementChild.textContent=a.section
 }
 renderGate()
 window.cinemaMarker?.(position,last)
 if(document.body.classList.contains('corsa')&&window.corsaRun)window.corsaRun(ctx,scenery,position,last)
 else if(document.body.classList.contains('jungle')&&window.trailRun)window.trailRun(ctx,scenery,position,last)
 else if(document.body.classList.contains('ocean')&&window.reefRun)window.reefRun(ctx,scenery,position,last)
 else if(document.body.classList.contains('bridge')&&window.warpRun)window.warpRun(ctx,scenery,position,last,speed)
 else if(document.body.classList.contains('stone')&&window.valleyRun)window.valleyRun(ctx,scenery,position,last)
 else {flyCity(position);drawRoad?.(position)}
}
function seek(n){clearHint();play(false);position=Math.max(0,Math.min(last,n));render()}
function openCard(i){
 if(route[i].cafe)return coffeeStop()
 seek(i)
 const {title}=route[i]
 inspect.querySelector('img').src=source(route[i])
 inspect.querySelector('small').textContent=route[i].added||'Journal archive'
 inspect.querySelector('h2').textContent=title
 inspect.querySelector('a').href=route[i].link
 inspect.showModal();window.folioStamp('inspect');
 window.travelStamp?.(route[i].link)
}
inspect.onclose=()=>{if(view.open&&!document.hidden&&position<last)play(true)}
$('returnTime').onclick=()=>inspect.close()

$('earlier').onclick=()=>seek(focused-1)
$('later').onclick=()=>seek(focused+1)
$('flyNow').onclick=()=>{if(!running&&position===last)position=0;play(!running)}
const dial=$('speedLever'),gate=view.querySelector('.portal')
const cruiseSpeed=4
let speed=cruiseSpeed
function setSpeed(n){
 const limit=document.body.classList.contains("bridge")?10:7
 dial.max=limit
 dial.title="Throttle · 0.5× to "+limit+"×"
 $("flightLimit").textContent=limit
 speed=Math.max(.5,Math.min(limit,Math.round(n*4)/4))
 const pct=(speed-.5)/(limit-.5)
 $('readout').textContent=speed+'×'
 $('pointer').setAttribute('transform','rotate('+(-130+260*pct)+' 100 100)')
 $('power').setAttribute('stroke-dasharray',pct*100+' 100')
 dial.value=speed
 dial.style.setProperty('--progress',pct*100+'%')
 dial.setAttribute('aria-valuetext',speed+' times normal speed')
}
setSpeed(cruiseSpeed)
new MutationObserver(()=>{if(+dial.max!==(document.body.classList.contains("bridge")?10:7))setSpeed(speed)}).observe(document.body,{attributes:true,attributeFilter:["class"]})
dial.oninput=()=>setSpeed(+dial.value)
let lastMarker=''
function renderGate(){
 const mode=document.body.classList.contains('corsa')?'race':document.body.classList.contains('ocean')?'sonar':''
 if(mode){
  const key=mode+'-'+full+'-'+route[focused].entry
  if(lastMarker!==key){
   lastMarker=key
   gate.classList.remove('passing')
   gate.style.removeProperty('transform')
   gate.style.removeProperty('opacity')
   gate.style.setProperty('--pass-time',Math.min(mode==='race'?1550:1900,6000/speed)+'ms')
   void gate.offsetWidth
   gate.classList.add('passing')
  }
  return
 }
 lastMarker=''
 gate.classList.remove('passing')
 const entry=route[focused].entry
 const age=position-entry
 const t=Math.max(0,Math.min(1,(age+(entry ? .5:0))/(entry?1.25:1.4)))
 if(document.body.classList.contains("jungle")){gate.style.transform=`translateX(${quiet?0:Math.max(0,age-1.4)*45}%) scale(${quiet?1:.8+.22*t})`;gate.style.opacity=Math.max(0,Math.min(1,2.7-age));return}
 gate.style.transform='translate(-50%,-50%) scale('+(.78+.22*Math.min(1,3*t))+')'
 gate.style.opacity=(entry?Math.min(1,t*6):1)*Math.max(0,Math.min(1,3-age))
 gate.style.setProperty('--zoom',.36+1.95*t*t)
 gate.style.setProperty('--light',quiet?0:Math.min(1,(1-t)*5,t*8+.25))
}
view.addEventListener('keydown',e=>{
 if(inspect.open||e.target.matches("input,select"))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seek(focused+(e.key==='ArrowRight'?1:-1))}
})
function runway(){
 const c=view.querySelector('canvas'),gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false})
 if(!gl)return
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'],[gl.FRAGMENT_SHADER,`
 precision highp float;
 uniform vec2 size;uniform float travel;
 void main(){
 vec2 uv=gl_FragCoord.xy/size;
 float d=.433-uv.y;
 if(d<.004)discard;
 float x=(uv.x-.505)/d;
 float z=.24/d-travel*2.35;
 float pulse=pow(max(0.,cos(z*6.283)),20.);
 float edge=exp(-abs(abs(x)-.54)*45.);
 float rail=exp(-abs(abs(x)-.54)*7.);
 float lines=pow(max(0.,cos(x*11.635)),42.);
 float a=((.72*edge+.15*rail+.12*lines)+pulse*.36)*smoothstep(.0,.11,d)*(1.-smoothstep(.27,.445,d))*(1.-smoothstep(1.5,3.4,abs(x)));
 gl_FragColor=vec4(.32,1.,.98,a);
 }`]]){
 const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(program,s)
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const v=gl.getAttribLocation(program,'v');gl.enableVertexAttribArray(v);gl.vertexAttribPointer(v,2,gl.FLOAT,false,0,0)
 const size=gl.getUniformLocation(program,'size'),travel=gl.getUniformLocation(program,'travel')
 return p=>{if(c.width!==view.clientWidth||c.height!==view.clientHeight){c.width=view.clientWidth;c.height=view.clientHeight;gl.viewport(0,0,c.width,c.height)}
 gl.uniform2f(size,c.width,c.height);gl.uniform1f(travel,p);gl.drawArrays(gl.TRIANGLES,0,3)}
}
window.previewFlight=k=>{enter();if(k==='inspect')openCard(0);if(k==='jump'){play(false);offerJump(['','','Flight complete'],7)}}
function enter(initialSpeed=cruiseSpeed){if(view.open)return;const selector=$("flightRoute");selector.value="year";setSpeed(initialSpeed);dismiss();view.showModal();window.folioStamp(({bridge:'rm',stone:'rs',jungle:'rg',ocean:'ro',corsa:'rc'})[[...document.body.classList].find(x=>['bridge','stone','jungle','ocean','corsa'].includes(x))]||'rj');if(full||!!route.some(a=>a.cafe)!==document.body.classList.contains('corsa'))selector.onchange({target:selector});document.body.classList.add('inTime');drawRoad??=runway();if(position===last)position=0;render();play(true)}
start.onclick=()=>{location.hash='flight';enter()}
// Reuse the standard flyby artwork, trajectory and exhaust.
const beacon=document.querySelector('.wind .taxi').cloneNode(true)
beacon.id='sevenShip'
beacon.querySelector('svg').insertAdjacentHTML('beforeend','<circle class="signalLamp" cx="46" cy="10" r="6" fill="#fff"/>')
const launchButton=document.createElement('button')
launchButton.setAttribute('aria-label','Launch Hyperspeed at 7×')
beacon.append(launchButton)
document.querySelector('.wind').append(beacon)
beacon.onclick=()=>{location.hash='flight';enter(7)}
$('exitTime').onclick=()=>view.close()
view.onclose=()=>{clearHint();crossing?.abort();lastMarker='';gate.classList.remove('passing');play(false);document.body.classList.remove('inTime');if(location.hash==='#flight')history.replaceState(null,'',location.pathname+location.search)}
window.addEventListener('resize',()=>{if(view.open)render()})
window.addEventListener('hashchange',()=>location.hash==='#flight'?enter():view.close())
document.addEventListener('visibilitychange',()=>{if(document.hidden&&view.open)play(false)})
if(location.hash==='#flight')enter()
})()

;(()=>{
 const dest=location.hash
 if(!['#paris-race','#paris-studio'].includes(dest))return
 history.replaceState(null,'',location.pathname+location.search)
 function arrive(){
  if(dest==='#paris-studio')window.openAtelier()
  else{window.returnToScene('corsa');document.getElementById('launchTime').click()}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',arrive,{once:true})
 else arrive()
})()
