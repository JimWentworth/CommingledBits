;(async()=>{
const sky=document.querySelector('.wind .sky')
const [original,empty,plate]=await Promise.all(['sky.webp','rail.webp','plate.webp'].map(async src=>{const im=new Image();im.src=src;await im.decode();return im}))
const layer=document.createElement('div')
layer.className='railScene';layer.setAttribute('aria-hidden','true')
const canvas=document.createElement('canvas')
canvas.width=2172;canvas.height=724
const ctx=canvas.getContext('2d')
layer.append(canvas);sky.append(layer)
ctx.drawImage(original,0,0)
ctx.translate(1072,364)
// Use one continuous rail bed. Blend the outer margins away from the train.
const bed=document.createElement('canvas')
bed.width=empty.width;bed.height=empty.height
const track=bed.getContext('2d')
track.drawImage(empty,0,0)
track.globalCompositeOperation='destination-in'
for(const [x,y] of [[110,0],[0,130]]){
 const fade=track.createLinearGradient(0,0,x,y)
 fade.addColorStop(0,'transparent');fade.addColorStop(1,'black')
 track.fillStyle=fade;track.fillRect(0,0,bed.width,bed.height)
}
ctx.drawImage(bed,0,0)
const bodyPath=new Path2D('M415 314 Q435 306 522 289 L465 247 Q509 246 595 259 C644 184 787 160 856 235 Q903 233 938 246 Q983 244 994 265 Q976 289 948 305 Q943 319 907 325 Q825 352 709 377 Q694 389 603 395 L536 405 Q510 407 502 373 L467 382 Q444 384 440 354 Q436 325 469 320 Z')
const patch=document.createElement('canvas')
patch.width=1100;patch.height=440
const mask=patch.getContext('2d')
mask.filter='blur(5px)';mask.lineWidth=24;mask.lineJoin='round'
mask.fill(bodyPath);mask.stroke(bodyPath)
mask.beginPath();mask.moveTo(0,421);mask.lineTo(461,354);mask.moveTo(126,445);mask.lineTo(528,371);mask.lineWidth=38;mask.stroke()
mask.filter='none';mask.globalCompositeOperation='source-in';mask.drawImage(plate,0,0)
ctx.drawImage(patch,750-1072,80-364)
const base=document.createElement('canvas')
// Restore the entire shared flight and railway area before painting either vehicle.
base.width=canvas.width-715;base.height=canvas.height-235
base.getContext('2d').drawImage(canvas,-715,-235)
const sections=[
 new Path2D('M328 236 Q350 199 385 189 Q424 178 471 172 L488 178 L489 209 Q414 226 354 238 L331 238Z'),
 new Path2D('M470 172 Q545 158 582 155 Q611 152 626 178 L623 182 L488 209 L484 184Z')
]
const points=[[-300,541],[-100,414],[0,369],[100,324],[200,287],[300,256],[400,229],[500,207],[600,187],[700,168],[800,151],[900,136],[1000,121],[1200,92]]
function rail(x){
 let i=1
 while(i<points.length-1&&x>points[i][0])i++
 const [a,b]=points[i-1],[c,d]=points[i]
 return b+(x-a)*(d-b)/(c-a)
}
function draw(t){
 ctx.drawImage(base,715-1072,235-364)
 if(t>=7)return
 const p=t/7,x=1000-950*p-410*p*p
 const scale=.56+.00092*(950-x)
 ctx.save()
 ctx.clip(new Path2D('M-40 0H760L765 73Q784 101 878 112L950 130L950 360H-40Z'))
 for(const [i,shape] of sections.entries()){
 const u=i?556:408,at=x+(u-328)*scale
 const slope=(rail(at+73*scale)-rail(at-73*scale))/(146*scale)
 const tilt=Math.atan(slope)-Math.atan(i?-.19:-.227)
 ctx.save()
 ctx.translate(at,rail(at)-3*scale)
 ctx.rotate(tilt);ctx.scale(scale,scale);ctx.translate(-u,i?-193:-224)
 ctx.clip(shape);ctx.drawImage(original,-1072,-364)
 ctx.restore()
 }
 ctx.restore()
}
let phase=3.5,frame=0,last=0,visible=true
// The moving hit area follows the same cover crop as the painted railway.
const wind=sky.parentElement,station=document.createElement('div')
station.id='expressStation'
station.innerHTML=`<button class="railCall" aria-label="Artifact Express · Activate three times on the train or track"></button>
<section hidden aria-label="Artifact Express"><div class="expressSign"><strong></strong><output></output><button aria-label="Depart now">×</button></div><div class="expressBody"><div class="coaches"></div></div></section>`
wind.append(station)
const call=station.firstChild,stop=station.querySelector('section'),cars=station.querySelector('.coaches'),sign=station.querySelector('strong'),caption=station.querySelector('output')
const normal=()=>!document.body.matches('.hud,.stone,.bridge,.ocean,.jungle,.corsa,.inTime')&&!wind.querySelector('dialog[open]')
let held=false,boarding=false,taps=0,unlock,clock,remaining,mark,audio,service=0,departure
function locate(t){
 if(held||boarding)return
 const rect=canvas.getBoundingClientRect(),box=wind.getBoundingClientRect()
 const width=rect.width||sky.clientWidth,height=rect.height||sky.clientHeight*(innerWidth<=710?.7:1)
 const scale=Math.max(width/2172,height/724)
 const pos=parseFloat(getComputedStyle(canvas).objectPosition)/100||.5
 const left=(rect.width?rect.left:sky.getBoundingClientRect().left)+(width-2172*scale)*pos
 const top=(rect.height?rect.top:sky.getBoundingClientRect().top+(sky.clientHeight-height)/2)+(height-724*scale)/2
 const p=t/7,x=1000-950*p-410*p*p
 let center=x+150*(.56+.00092*(950-x))
 if(quiet||t>=7||center<90||center>860)center=470
 const cx=Math.max(48,Math.min(innerWidth-48,left+(1072+center)*scale))
 const cy=top+(364+rail((cx-left)/scale-1072)-(t<7||quiet?20:0))*scale
 Object.assign(call.style,{left:cx-box.left+'px',top:cy-box.top+'px',width:Math.max(112,320*scale)+'px',height:Math.max(46,66*scale)+'px'})
}
const dated=journalFlight.filter(a=>a[3].endsWith('2026'))
const gold=dated.filter((a,i)=>i<10||Math.floor((i-10)*20/(dated.length-10))!==Math.floor((i-11)*20/(dated.length-10))).slice(0,30)
const routes=[
 ['Red Express','Recent projects','#be2d24',dated.slice(0,12)],
 ['Golden Limited','2026 highlights','#d99016',gold],
 ['Blue Line','Videos & animation','#106aa7',journalFlight.filter(a=>/\(Video\)|Flythrough|Debate|Final Cut|From Impulse to Idea/.test(a[0]))],
 ['Discovery Express','From the archive','#08745e',journalFlight.filter(a=>!a[3])],
 ['Midnight Special','Older projects','#633da7',dated.slice(-16)],
 ['Silver Time Capsule','Multimedia classics','#879cad',journalFlight.filter(a=>/shockwave-recreations|MUME-source/i.test(a[1]))]
]
function whistle(){
 if(quiet||audio?.state!=='running')return
 const t=audio.currentTime
 for(const f of [520,653,784]){
  const o=audio.createOscillator(),v=audio.createGain()
  o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.965,t+.77)
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.017,t+.12);v.gain.exponentialRampToValueAtTime(.0001,t+.85)
  o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.9)
 }
}
function reset(){
 clearTimeout(clock);clearTimeout(departure);clearTimeout(unlock)
 held=boarding=false;taps=0;stop.hidden=true;call.hidden=false;stop.className=''
 cars.replaceChildren();caption.textContent='';phase=7;locate(phase)
}
function leave(){
 if(!boarding||stop.classList.contains('leaving'))return
 clearTimeout(clock);whistle()
 if(quiet)return reset()
 stop.classList.add('leaving');departure=setTimeout(reset,1800)
}
function timing(){
 if(!boarding||stop.classList.contains('leaving'))return
 if(mark)remaining-=performance.now()-mark
 mark=0;clearTimeout(clock)
 const a=cars.querySelector('a:hover')||cars.querySelector('a:focus-visible')
 caption.textContent=a?.querySelector('img').alt||''
 if(!a&&!document.hidden){mark=performance.now();clock=setTimeout(leave,remaining)}
}
function arrive(){
 boarding=true;phase=7;draw(7);ignition(performance.now());call.hidden=true;clearTimeout(unlock)
 const [name,kind,color,items]=routes[service++%routes.length]
 const pool=[...new Map([...items,...(items.length<5?journalFlight:[])].map(a=>[a[1],a])).values()]
 sign.textContent=name+' · '+kind
 stop.style.setProperty('--paint',color)
 for(let n=0;n<5&&pool.length;n++){
  const [title,url,pic]=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
  const a=document.createElement('a'),im=new Image()
  a.target='_blank';a.rel='noopener noreferrer';a.href=url;im.alt=title;im.src='previews/'+pic
  a.append(im);cars.append(a)
  for(const event of ['pointerenter','pointerleave','focus','blur'])a.addEventListener(event,()=>requestAnimationFrame(timing))
 }
 stop.hidden=false;remaining=quiet?15000:16900;mark=0;timing()
}
call.onpointerdown=()=>{held=true;clearTimeout(unlock);unlock=setTimeout(()=>{held=false;taps=0},1800)}
call.onclick=()=>{
 if(boarding||!normal())return
 held=true;clearTimeout(unlock);unlock=setTimeout(()=>{held=false;taps=0},1800)
 if(++taps<3)return
  window.folioStamp('train')
 if(!quiet&&window.AudioContext){try{audio??=new AudioContext();audio.resume().catch(()=>{})}catch{}}
 arrive()
}
stop.querySelector('button').onclick=leave
document.addEventListener('keydown',e=>{if(boarding&&e.key==='Escape')leave()})
document.addEventListener('visibilitychange',timing)
new ResizeObserver(()=>locate(phase)).observe(sky)
new MutationObserver(()=>{if(!normal()&&boarding)reset();locate(phase)}).observe(document.body,{attributes:true,attributeFilter:['class']})

function ignition(time){
 ctx.save()
 ctx.resetTransform()
const sec=time/1000
const lift=11*Math.sin(sec*1.29)+2.4*Math.sin(sec*2.58+.4)
ctx.translate(1440+3*Math.sin(sec*.81),388+lift)
ctx.rotate(.006*Math.sin(sec*1.29-1.2))
ctx.translate(-690,-308)
ctx.save()
ctx.clip(bodyPath)
ctx.drawImage(original,-750,-80)
ctx.restore()
ctx.translate(-750,-80)
 ctx.globalCompositeOperation='screen'
 for(let i=0;i<2;i++){
  const t=time/1000,offset=i*.65
  const pulse=.51+.32*Math.sin(3.6*t+offset)+.11*Math.sin(10*t+2*offset)+.06*Math.sin(21*t+i)
  ctx.save()
  ctx.translate(1208+i*67,434+i*17)
  ctx.rotate(i?-.179:-.146)
  const beam=ctx.createLinearGradient(-440,0,0,0)
  beam.addColorStop(0,'#ff6e0000');beam.addColorStop(.65,'#ff9d30');beam.addColorStop(1,'#fffcdc')
  ctx.strokeStyle=beam;ctx.save();ctx.beginPath();ctx.rect(-440,-19,445,38);ctx.clip()
  for(const [width,opacity] of [[31,.13],[18,.26],[9,.48],[3,1]]){
   ctx.lineWidth=width;ctx.globalAlpha=opacity
   ctx.beginPath();ctx.moveTo(-440,0);ctx.lineTo(0,0);ctx.stroke()
  }
  ctx.save()
  ctx.restore();ctx.scale(.78,1)
  const fire=ctx.createRadialGradient(0,0,3,0,0,47)
  fire.addColorStop(0,'#fff9ca')
  fire.addColorStop(.34,'#ffd558')
  fire.addColorStop(.59,'#ff750d')
  fire.addColorStop(1,'#ff570000')
  ctx.globalAlpha=.14+.72*pulse
  ctx.fillStyle=fire
  ctx.beginPath();ctx.arc(0,0,46,0,Math.PI*2);ctx.fill()
  ctx.restore()
  ctx.scale(73+42*pulse,6+5*pulse)
  const jet=ctx.createRadialGradient(0,0,0,0,0,1)
  jet.addColorStop(0,'#fffdd2');jet.addColorStop(.5,'#ffba35ad');jet.addColorStop(1,'#ff7d0000')
  ctx.fillStyle=jet;ctx.globalAlpha=.2+.5*pulse;ctx.fillRect(-1,-1,1,2)
  ctx.restore()
 }
 ctx.restore()
}
function animate(now){
 if(now-last>=25){
 const before=phase
 if(!held&&!boarding)phase=(phase+Math.min(now-last,100)/1000)%20
 draw(phase)
 if(phase<7||before<7)locate(phase)
 ignition(now)
 last=now
 }
 frame=requestAnimationFrame(animate)
}
function sync(){
 cancelAnimationFrame(frame)
 if(visible&&!document.hidden&&!document.body.matches('.hud,.paused,.ocean,.jungle,.corsa')){
 last=performance.now();draw(phase);ignition(last);frame=requestAnimationFrame(animate)
 }
}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(sky)
document.addEventListener('visibilitychange',sync)
sync()
})()
