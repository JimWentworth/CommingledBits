;(()=>{
const body=document.body
const q=s=>document.querySelector(s)
const flight=q('#timeView')
const art=[
'M10 32L17 12L26 10L34 29L26 34Z M15 28L26 25 M18 22L28 20 M20 16L25 15',
'M11 17L18 10H26L34 17L22 34Z M11 17H34 M18 10L17 17L22 34L27 17L26 10',
'M16 22a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M22 9v4M22 31v4M9 22h4M31 22h4M13 13l3 3M28 28l3 3M13 31l3-3M28 16l3-3',
'M30 31C40 17 27 5 16 12S8 36 23 32S30 13 21 16S16 28 23 26L25 23'
]
const icons=[
'M3 20L8 9L12 13L16 5L22 20Z M13 11L16 13L19 11',
'M3 18Q12 15 21 18L16 21H8Z M12 16V7Q6 1 2 8Q9 6 12 10Q16 1 22 6Q16 6 12 10',
'M5 19L8 4L17 3L21 18L14 21Z M10 8L16 7M9 12L17 11M10 16L15 15',
'M3 10L9 14L18 5L21 18L10 15L4 18Z M7 13L9 16',
'M3 20L16 7M8 6L13 3L21 8L18 13Z'
]
const swaps=[]
function attr(el,key,value){
 if(!el)return
 const original=el.getAttribute(key)
 swaps.push(on=>el.setAttribute(key,on?value:original))
}
document.querySelectorAll('.stat svg>path').forEach((el,i)=>attr(el,'d',art[i]))
document.querySelectorAll('#flightMenu button svg path').forEach((el,i)=>attr(el,'d',icons[i]))
for(const [selector,label] of [['.flightHead small','STONE AGE  /  30,000 BC'],['.flightHead h1','Canyon Run'],['.guideRing','☀']]){
 const el=flight.querySelector(selector),old=el.textContent
 swaps.push(on=>el.textContent=on?label:old)
}
const timer=document.createElement('span')
timer.id='stoneClock';timer.setAttribute('aria-hidden','true')
q('#clock').after(timer)
const clock=q('#clock')
function wheels(){
 const value=clock.getAttribute('aria-label')?.split(' ')[0]||''
 if(!body.classList.contains('stone')||value===timer.dataset.time)return
 timer.dataset.time=value
 Array.from(value).forEach((ch,i)=>{
  let digit=timer.children[i]
  if(!digit){digit=document.createElement(ch===':'?'span':'b');timer.append(digit)}
  if(digit.textContent!==ch){
   digit.textContent=ch
   if(!quiet)digit.animate([{transform:'rotateX(70deg)'},{transform:'none'}],180)
  }
 })
 timer.title=clock.getAttribute('aria-label')
}
new MutationObserver(wheels).observe(clock,{attributes:true,attributeFilter:['aria-label']})
let lastMode=false
function update(){
 const on=body.classList.contains('stone')
 if(lastMode===on)return
 lastMode=on;swaps.forEach(f=>f(on));wheels()
 if(flight.open)window.dispatchEvent(new Event('resize'))
}
new MutationObserver(update).observe(body,{attributes:true,attributeFilter:['class']})
const changeHint=()=>{
 const hint=q('#portal .hint')
 if(hint&&hint.textContent.includes('scroll over the')){
 const word=body.classList.contains('corsa')?'wheels':body.classList.contains('jungle')?'compasses':body.classList.contains('ocean')?'bubbles':body.classList.contains('stone')?'islands':'planets'
 const next=hint.textContent.replace(/planets|islands|bubbles|compasses|wheels/,word)
 if(next!==hint.textContent)hint.textContent=next
 }
}
new MutationObserver(changeHint).observe(q('#portal'),{childList:true})
swaps.push(changeHint)
const stars=q('#timeView .cityscape')
 const canyon=new Image()
 const clearSky=document.createElement('canvas')
 canyon.onload=()=>{
  clearSky.width=canyon.naturalWidth;clearSky.height=canyon.naturalHeight
  const c=clearSky.getContext('2d')
  c.drawImage(canyon,0,0)
  // Feather the adjacent sky across the original silhouette at source resolution.
  for(let pad=9;pad>=0;pad--){
   c.globalAlpha=1/(pad+1)
   c.drawImage(canyon,759,244,38,31,688-pad,244-pad,71+2*pad,31+2*pad)
  }
 }
 const wings=[
  new Path2D('M0 1L-10 -5Q-9 -14 -32 -8Q-19 -8 -14 -2L-7 -1Z'),
  new Path2D('M0 2Q6 1 11 -9Q18 -15 34 -11Q18 -8 18 -2L10 0L4 5Z'),
  new Path2D('M-19 12L-10 2L2 -6L-1 -1L8 4L17 9L9 7L12 11L5 8L-3 5Z')]
 window.canyonFlyer=(g,w,h,t)=>{
  if(!canyon.naturalWidth||clearSky.width!==canyon.naturalWidth)return
  const s=Math.max(w/1672,h/941)
  g.save()
  g.translate((w-1672*s)/2,(h-941*s)/2);g.scale(s,s)
  g.drawImage(clearSky,677,233,93,53,677,233,93,53)
  g.restore()
  const u=(t/22+.61)%1
  g.save()
  g.translate((1-u)*(w+150)-75,h*(.20+.035*Math.sin(u*12)+.016*Math.sin(t*1.7)))
  g.rotate(.14*Math.sin(t*.87))
  const scale=Math.min(s,1.55)*(.95+.2*Math.sin(u*6))
  g.scale(scale,scale)
  for(let i=0;i<3;i++){
   g.save()
   if(i<2)g.scale(1,.72+.25*Math.cos(t*1.15)+.88*Math.sin(t*5.6)*Math.max(0,Math.cos(t*1.17)))
   g.clip(wings[i]);g.drawImage(canyon,685,240,80,40,-38,-19,80,40);g.restore()
  }
  g.restore()
 }
 canyon.src='canyon.webp'
 let approach=0,travel=0
 const frac=x=>x-Math.floor(x)
 function rapids(g,w,h,drop=0){
  const u=approach
  if(!u||!canyon.naturalWidth)return
  const near=u*u*u, pitch=drop*drop*(3-2*drop)
  const lip=.528+.205*near+.83*pitch
  const width=.022+.69*near+.75*pitch
  const zoom=1.48+.48*near+pitch*1.35
  const W=Math.max(w,h*1672/941)*zoom,H=W*941/1672
  const t=quiet?0:travel+drop*3
  const edge=x=>lip+.068*near*x*x+.004*u*Math.sin(13*x+t*3)+.002*u*Math.sin(x*49-t*4)
  g.save()
  g.globalAlpha=Math.min(1,u*8)
  // Tip the view toward the valley floor, revealing the lower reach beyond the brink.
  g.drawImage(clearSky,(w-W)/2,(.53-.24*near-.85*pitch)*h-H*.524,W,H)
  g.scale(w,h)
  const fade=Math.min(1,u*4)
  g.save()
  g.translate(.5,lip);g.scale(width*1.25,.39*near+.08)
  const fog=g.createRadialGradient(0,0,0,0,0,1)
  fog.addColorStop(0,'#efffff');fog.addColorStop(.5,'#d5fafac0');fog.addColorStop(1,'#b7edff00')
  g.globalAlpha=fade*.94
  g.fillStyle=fog;g.fillRect(-1,-1,2,2);g.restore()
  if(drop>0){
   for(let i=0;i<110;i++){
    const k=frac(i*.37+drop*.85),theta=i*2.4
    const X=.5+Math.cos(theta)*k*.68,Y=1.25-pitch*.94+Math.sin(theta)*k*.24
    g.beginPath();g.ellipse(X,Y,.015+.1*k,.015+.044*k,0,0,Math.PI*2)
    g.strokeStyle='#edffff';g.globalAlpha=(1-k)*.6;g.lineWidth=.012*(1-k);g.stroke()
   }
  }
  g.save()
  g.beginPath()
  for(let i=-60;i<=60;i++)g.lineTo(.5+width*i/60,edge(i/60))
  g.lineTo(1.5+width,1.2);g.lineTo(-.5-width,1.2);g.closePath();g.clip()
  g.globalAlpha=fade
  const flow=g.createLinearGradient(0,lip,0,1.12)
  flow.addColorStop(0,'#cffbea');flow.addColorStop(.16,'#46bdbd');flow.addColorStop(.6,'#077d88');flow.addColorStop(1,'#003e56')
  g.fillStyle=flow;g.fillRect(0,0,1,1)
  g.globalAlpha=.35*fade
  g.drawImage(canyon,380,790,912,150,0,lip-.02,1,Math.max(.15,1.05-lip))
  // Streaks converge downstream and shorten as the water curls under the lip.
  g.lineCap='round'
  for(let i=0;i<420;i++){
   const x=frac(i*.61803)*2-1
   const v=1-frac(i*.379+t*(.62+.48*frac(i*.21)))
   const base=edge(x)
   const depth=v*v*(1.14-base)
   const len=(.015+.085*frac(i*.87))*v
   const X=.5+x*(width+depth*1.86)
   g.strokeStyle=i%5===0?'#015371':i%7===0?'#fff2aa':'#ecffff'
   g.globalAlpha=fade*(.18+.64*(1-v))*Math.sin(v*Math.PI)**.4
   g.lineWidth=.001+.004*frac(i*.57)
   g.beginPath();g.moveTo(X,base+depth);g.quadraticCurveTo(X+x*len+.004*Math.sin(i+t*6),base+depth+len*.55,X+x*len*1.86,base+depth+len);g.stroke()
  }
  g.restore()
  for(let i=0;i<300;i++){
   const x=frac(i*.618)*2-1, k=frac(i*.377+t*.8)
   g.fillStyle='#fafee9';g.globalAlpha=fade*(1-k)*.85
   g.beginPath();g.ellipse(.5+x*width,edge(x)+.01-.017*k,.002+.008*k,.004+.014*k,0,0,Math.PI*2);g.fill()
  }
  for(let i=0;i<160;i++){
   const x=frac(i*.618)*2-1,k=frac(i*.73+t*.69)
   const y=edge(x)-k*k*(.03+.16*near)*frac(i*.23)
   const r=(.003+.024*k)*u
   const X=.5+x*width
   const m=g.createRadialGradient(X,y,0,X,y,r)
   m.addColorStop(0,'#fffef6');m.addColorStop(1,'#dbfcff00')
   g.globalAlpha=fade*(1-k);g.fillStyle=m;g.fillRect(X-r,y-r,r*2,r*2)
  }
  g.restore()
 }
 window.canyonDrop=d=>{const c=q('#avenue');rapids(c.getContext('2d'),c.width,c.height,d)}
window.valleyRun=(ctx,canvas,p,last)=>{
 stars.style.transform='scale('+1/(1-.36*p/last)+')'
 if(!ctx)return
 const w=flight.clientWidth,h=flight.clientHeight
 if(!w||!h)return
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 ctx.resetTransform();ctx.clearRect(0,0,w,h)
 approach=Math.max(0,1-(last-p)/8)
 travel=approach*1.6+approach**3*3.6
 rapids(ctx,w,h)

}
update()
})()

// Independent scenery layer. Keep the flight renderer and its clock untouched.
;(()=>{
 const body=document.body,sky=document.querySelector('.wind .sky'),flight=document.querySelector('#timeView')
 const scene=flight.querySelector('.cityscape')
 const layer=document.createElement('canvas')
 layer.className='valleyWeather'
 layer.setAttribute('aria-hidden','true')
 const g=layer.getContext('2d')
 if(!g)return
 const tau=2*Math.PI
 const fraction=n=>n-Math.floor(n)
 const random=n=>fraction(Math.sin(n*47.19+51)*4255.17)
 const currents=Array.from({length:138},(_,i)=>[random(i),random(i+220)*2-1,random(i+350)])
 function river(w,h,t){
  // Project light ribbons from the river mouth outward along the channel.
  const scale=Math.max(w/640,h/360)
  g.save()
  g.translate((w-640*scale)/2,(h-360*scale)*(flight.open ? .5 : .51))
  g.scale(scale,scale)
  for(const [phase,lane,size] of currents){
   const u=fraction(phase+t*(.042+.025*size)),d=(Math.exp(2*u)-1)/6.389
   const y=191+170*d,x=320+lane*(5+450*d)+Math.sin(t*1.2+phase*83)*d*4
   const sun=Math.abs(x-(flight.open?325-9*d:320))<12+d*38
   const length=(2+12*d)*(.35+size),swing=(.3+d*2)*Math.sin(t*1.6+phase*47)
   g.globalAlpha=Math.sin(u*Math.PI)*(.18+.09*Math.sin(phase*81+t*2))*(sun?1.6:1)
   g.fillStyle=sun?'#fff9b5':size>.34?'#adfff1':'#005969'
   g.beginPath();g.moveTo(x-length,y)
   g.bezierCurveTo(x-length*.4,y+swing,x+length*.5,y-swing,x+length,y+.6*d)
   g.quadraticCurveTo(x,y+1.2+2.5*d,x-length,y);g.fill()
  }
  g.restore()
 }
 const birds=[[0,0,1],[.046,.035,.75],[.087,-.018,.56],[.53,.06,.72],[.58,.018,.5],[.62,.052,.62],[.82,-.04,.46]]
 function flock(w,h,t){
  for(const [i,[start,alt,size]] of birds.entries()){
   const reverse=i>=3&&i<6,cycle=t/(reverse?39:31)
   const u=fraction(cycle+start+.25)
   const x=(reverse?1-u:u)*(w+100)-50
   const y=h*((flight.open ? .16 : .15)+alt+.042*Math.sin(u*tau+start*4)) +6*Math.sin(t*.73+i)
   const span=Math.max(9,Math.min(24,w*.016))*size
   const beat=.34+.27*Math.sin(t*5+i)*Math.pow(Math.max(0,Math.sin(t*.86+i)),2)
   g.save();g.translate(x,y);g.rotate(.11*Math.sin(t*.65+i));g.scale(reverse?-span:span,span)
   g.fillStyle='#48221d';g.globalAlpha=.84
   g.beginPath();g.moveTo(-1,-beat)
   g.quadraticCurveTo(-.5,-beat-.14,0,-.04)
   g.quadraticCurveTo(.44,-beat-.22,1,-beat)
   g.quadraticCurveTo(.45,-beat+.04,.13,.04)
   g.lineTo(.24,.11);g.lineTo(.04,.09);g.lineTo(-.13,.22);g.lineTo(-.1,.04)
   g.quadraticCurveTo(-.55,-beat+.05,-1,-beat);g.fill();g.restore()
  }
 }
 const valley=new Image()
 valley.src='valley.webp'
 const carriage=new Path2D('M8 428 Q9 391 62 355 L57 395 Q79 361 198 359 L255 353 Q269 318 331 331 L369 367 Q397 363 422 332 Q471 280 539 296 L554 254 L542 228 L570 222 L610 157 L565 157 L565 133 L611 130 L622 101 L645 100 L635 126 L680 125 Q810 151 849 253 Q786 201 711 257 Q645 288 606 248 L587 246 L578 258 L601 304 L672 304 Q749 311 732 432 L732 454 Q752 461 730 504 Q711 585 610 579 L516 565 L474 568 Q461 663 338 647 Q267 635 273 578 L191 580 Q151 637 49 611 Q-13 568 23 483 Q4 461 8 428Z')
 const stoneFaces=new Path2D('M285 540Q301 450 405 456L417 502L397 546L414 573L449 575Q429 647 364 637Q278 638 285 540Z M579 492Q583 393 674 399L679 447L660 473L669 505L711 508Q693 579 633 565Q577 567 579 492Z')
 function roll(t,texture){
  const drift=4.2*Math.sin(t*.91)
  g.save();g.clip(carriage);g.translate(drift,-drift*.065);texture()
  for(const [x,y,r] of [[376,546,98],[647,480,90]]){
   g.save();g.clip(stoneFaces);g.beginPath();g.arc(x,y,106,0,tau);g.clip()
   g.translate(x,y);g.rotate(drift/r);g.translate(-x,-y);texture();g.restore()
  }
  g.restore()
  const pulse=.5-.5*Math.cos(t*1.56)
  g.save();g.translate(drift,-drift*.065)
  for(const [x,y] of [[89,426],[243,433]]){
   g.globalCompositeOperation='source-over'
   g.fillStyle='rgba(175,74,0,'+(.24*(1-pulse))+')'
   g.beginPath();g.ellipse(x,y,23,25,0,0,tau);g.fill()
   g.globalCompositeOperation='screen'
   const glow=g.createRadialGradient(x,y,10,x,y,78)
   glow.addColorStop(0,'#fff8ac');glow.addColorStop(.28,'#ffb324');glow.addColorStop(1,'#ff930000')
   g.globalAlpha=.06+.58*pulse
   g.fillStyle=glow;g.fillRect(x-78,y-78,156,156)
   g.globalAlpha=1
  }
  g.restore()
 }
 const parts=[
  'M428 93L454 61L479 45L469 62L521 79L505 79L513 86L498 81L478 78L465 72Z',
  'M468 58L453 38Q426 30 395 45Q427 41 442 60Q451 56 456 63Z',
  'M490 69L503 36Q533 19 569 23Q531 31 520 56Q503 54 500 72Z'
 ].map(p=>new Path2D(p))

 // Follow the painted smoke from the vent into the prevailing wind.
 const plume=new Path2D('M144 180Q148 171 139 164Q132 148 162 143Q140 110 185 104L206 111Q223 99 193 71Q123 60 167 24L228 28L259 0H398Q405 99 290 72Q283 101 241 101Q257 148 201 146L180 142L168 177Z')
 const lava=new Path2D('M113 189Q146 166 187 184M145 179L132 214L107 250M132 214L145 232L143 254M172 180L187 211L215 237M186 182L210 211')
 function smolder(t){
  g.save();g.translate(-102,0)
  g.save();g.clip(plume)
  // Shift small overlapping strips upward, keeping the base anchored.
  for(let y=0;y<178;y+=3){
   const a=(178-y)/178
   const dx=a*(5*Math.sin(t*.8+y*.035)+3*Math.sin(t*.46+y*.026))
   const dy=a*3*Math.cos(t*.7+y*.034)
   g.globalAlpha=.74
   g.drawImage(valley,1326-dx,Math.max(0,y+dy),278,5,126,y,278,5)
  }
  g.restore()
  // Sunlit curls rise from the vent, widening as the wind carries them right.
  for(let i=0;i<8;i++){
   const u=fraction(t/8.4+i/8),phase=i*2.4+t*.86
   const x=156+62*u+126*u*u+Math.sin(phase)*(4+14*u)
   const y=179-232*u,r=(6+54*u)*(1+.12*Math.sin(phase))
   g.save()
   g.translate(x,y);g.rotate(.25*Math.sin(phase))
   g.globalAlpha=.65*Math.min(1,u*12,(1-u)*3.6)
   for(let j=0;j<4;j++){
    const angle=j*1.62+.52*Math.sin(phase+j)
    const cx=Math.cos(angle)*r*.48,cy=Math.sin(angle)*r*.42
    const radius=r*(.72+.13*Math.sin(phase+j*3))
    const puff=g.createRadialGradient(cx,cy,0,cx,cy,radius)
    puff.addColorStop(0,'#cc9292')
    puff.addColorStop(.48,'#e4a699')
    puff.addColorStop(.76,'#ffc69eaa')
    puff.addColorStop(1,'#ffc69e00')
    g.fillStyle=puff;g.fillRect(cx-radius,cy-radius,2*radius,2*radius)
    g.beginPath();g.arc(cx,cy,radius*.85,2.8,4.6)
    g.strokeStyle='#ffdfae66';g.lineWidth=radius*.095;g.stroke()
   }
   g.restore()
  }
  const heat=.5+.31*Math.sin(t*1.37)+.19*Math.sin(t*2.23)
  g.globalCompositeOperation='screen'
  g.globalAlpha=.12+.21*heat
  g.lineWidth=2.5;g.lineJoin='round';g.strokeStyle='#ff9b24';g.stroke(lava)
  const rim=g.createRadialGradient(156,181,0,156,181,52)
  rim.addColorStop(0,'#fff080');rim.addColorStop(.45,'#ff6516');rim.addColorStop(1,'#ff4e0000')
  g.globalAlpha=.19+.32*heat;g.fillStyle=rim;g.fillRect(104,129,104,104)
  g.restore()
 }
 function ancient(w,h,t){
  if(!valley.naturalWidth)return
  const phone=innerWidth<=620,tablet=innerWidth<=900
  const s=phone?h*.66/724:tablet?h/724:Math.max(w/2172,h/724)
  g.save()
  g.translate((w-2172*s)*(phone?.84:tablet?.65:.5)+1302*s,(h-724*s)*(phone?1:.5))
  g.scale(s,s)
  smolder(t)
  const texture=()=>g.drawImage(valley,1302,0,870,650,0,0,870,650)
  roll(t,texture)
  // Continue the sunset across the two original silhouettes.
  for(const [x,y,width,height] of [[391,18,182,78],[302,96,108,36]]){
   for(let pad=0;pad<=5;pad++){
    g.globalAlpha=1/(6-pad)
    g.drawImage(valley,1302+x-28,y+pad,26,height-2*pad,x+pad,y+pad,width-2*pad,height-2*pad)
   }
  }
  g.globalAlpha=1
  for(let i=0;i<2;i++){
   const u=fraction(t/(i?37:29)+(i?.35:.24))
   const flap=Math.sin(5*t+i)*Math.max(0,Math.cos(t*1.24+i))
   const size=i?.51:1
   g.save();g.globalAlpha=Math.min(1,(1-u)*6);g.translate(975-1390*u,(i?104:63)+15*Math.sin(u*13+i))
   g.scale(size,size);g.rotate(.09*Math.sin(t+i))
   for(const j of [1,2,0]){
    g.save()
    if(j)g.scale(1,.78+.22*Math.cos(t*1.6)+.79*flap)
    g.translate(-478,-65);g.clip(parts[j]);texture();g.restore()
   }
   g.restore()
  }
  const phase=(t+16)%20
  if(phase<3.6){
   const y=Math.min(1,Math.sin(Math.PI*phase/3.6)**2*1.35)
   const x=215+24*y,z=222+28*y
   g.fillStyle='#77b990';g.strokeStyle='#092e31';g.lineWidth=2
   g.beginPath();g.moveTo(x,z);g.bezierCurveTo(x+18,z+17,279,211+39*y,275,187)
   g.lineTo(269,194);g.closePath();g.fill();g.stroke()
   g.beginPath();g.moveTo(213,222);g.quadraticCurveTo(254,230,273,188)
   g.quadraticCurveTo(266,224+28*y,x,z);g.closePath()
   g.fillStyle='#501b29';g.fill()
   g.save();g.clip();g.fillStyle='#e67a6a'
   g.beginPath();g.ellipse(x+9,z,19*y,10*y,-.43,0,tau);g.fill();g.restore()
   for(const x of [245,264]){
    g.fillStyle='#388d81';g.strokeStyle='#0b3536';g.lineWidth=2
    g.beginPath();g.ellipse(x,169, x===245?6:8,12*y,0,0,tau);g.fill()
    if(y>.55){g.beginPath();g.moveTo(x-7,174);g.quadraticCurveTo(x,166,x+6,174);g.stroke()}
   }
  }
  g.restore()
 }
 let frame=0,previous=0,elapsed=0,visible=true
 function paint(now){
  frame=requestAnimationFrame(paint)
  if(now-previous<32)return
  elapsed+=Math.min(60,now-previous)/1000;previous=now
  const w=layer.clientWidth,h=layer.clientHeight
  if(!w||!h)return
  if(layer.width!==w||layer.height!==h){layer.width=w;layer.height=h}
  g.clearRect(0,0,w,h)
  if(flight.open||body.classList.contains('hud')){
   g.save()
   if(flight.open){
    const zoom=Number(scene.style.transform.match(/scale\(([0-9.]+)\)/)?.[1])||1
    g.translate(.5*w*(1-zoom),.54*h*(1-zoom));g.scale(zoom,zoom)
   }
   river(w,h,elapsed);if(flight.open)window.canyonFlyer(g,w,h,elapsed);g.restore()
  }
  if(flight.open||body.classList.contains("hud"))flock(w,h,elapsed)
  else ancient(w,h,elapsed)
 }
 function sync(){
  cancelAnimationFrame(frame)
  if(!body.matches('.stone:not(.paused)')||document.hidden||(!visible&&!flight.open)){layer.remove();return}
  if(flight.open)flight.querySelector('#avenue').before(layer)
  else sky.append(layer)
  previous=performance.now();frame=requestAnimationFrame(paint)
 }
 const observer=new MutationObserver(sync)
 observer.observe(body,{attributes:true,attributeFilter:['class']})
 observer.observe(flight,{attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(sky)
 document.addEventListener('visibilitychange',sync)
 sync()
})()
