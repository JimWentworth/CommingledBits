;(()=>{
 const scene=document.querySelector('#timeView .cityscape')
 // Keep markings on the asphalt, accounting for the background's cover crop.
 window.corsaRun=(g,c,p,last)=>{
  const zoom=1+.46*p/Math.max(1,last)
  scene.style.transform='scale('+zoom+')'
  const w=c.clientWidth,h=c.clientHeight
  if(!w||!h||!g)return
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h)
  if(quiet)return
  const s=Math.max(w/1672,h/941)
  g.save()
  g.translate(.48*w*(1-zoom),.57*h*(1-zoom))
  g.scale(zoom,zoom)
  g.translate((w-1672*s)/2,(h-941*s)/2)
  g.scale(s,s);g.translate(808,537)
  for(let i=0;i<15;i++){
   const a=(i/15+p*.35)%1
   const z=.038/(1.035-a)
   g.globalAlpha=Math.min(.64,a*a,(1-a)*9)
   for(const side of [-1,1]){
    g.save();g.scale(side,1)
    g.strokeStyle='#fff2cc';g.lineWidth=Math.max(.6,z*6)
    g.beginPath();g.moveTo(430*z,398*z);g.lineTo(395*z,365*z);g.lineTo(582*z,365*z);g.stroke()
    g.restore()
   }
  }
  g.restore()
 }
})()

;(()=>{
 const sky=document.querySelector('.wind .sky'),canvas=document.createElement('canvas')
 canvas.className='fiatIdle';canvas.setAttribute('aria-hidden','true');sky.append(canvas)
 const g=canvas.getContext('2d'),car=new Image(),sin=Math.sin
 const bodywork=new Path2D('M-5 355L16 330Q-2 271 54 258L155 202 228 103Q232 58 292 58L455 53Q528 54 585 109L647 210Q697 223 709 342L690 346Q679 277 647 304Q619 311 603 390L444 420Q444 310 382 324Q326 326 304 426L129 430L27 407L-5 398Z')
 let frame,visible=false,t=0,prev=0
 function paint(){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h||!g)return
  const d=Math.min(devicePixelRatio||1,2)
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
  const phone=matchMedia('(max-width:710px)').matches
  const s=phone?h*.63/725:Math.max(w/2170,h/725)
  const align=phone ? .94 : matchMedia('(max-width:1080px)').matches ? .92 : .5
  g.translate((w-2170*s)*align,(h-725*s)*(phone?1:.5))
  g.scale(s,s);g.translate(1290,150)
  const phase=(t+7)%19
  const hiccup=Math.exp(-(((phase-.2)/.24)**2))+Math.exp(-(((phase-8.5)/.24)**2))
  const beat=32*t+.65*sin(4*t)+1.4*hiccup
  g.save();g.clip(bodywork)
  g.translate(460,350);g.rotate(.00062*sin(beat+.5))
  g.translate(-460+.25*sin(beat*1.6),-350+(.9+1.45*hiccup)*sin(beat)+.27*sin(6*t))
  g.drawImage(car,1290,150,800,540,0,0,800,540)
  g.restore()
  g.save();exhaustWisps(g,t,690,386);g.restore()
 }
 function step(now){
  if(now-prev>=30){t+=Math.min(now-prev,70)/1000;prev=now;paint()}
  frame=requestAnimationFrame(step)
 }
 function sync(){
  cancelAnimationFrame(frame)
  if(!visible||document.hidden||quiet||!document.body.matches('.corsa:not(.hud):not(.inTime)'))return
  if(!car.hasAttribute('src'))car.src='fiat27.webp'
  if(car.naturalWidth){prev=performance.now();frame=requestAnimationFrame(step)}
 }
 car.onload=sync
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky)
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync)
})()

;(()=>{
 const wind=document.querySelector('.wind'),sky=wind.querySelector('.sky')
 const key=document.createElement('button'),lane=document.createElement('div')
 key.id='fiatPass';key.setAttribute('aria-label','Fiat 27 · Activate three times for an artifact lap')
 lane.id='artifactLap';lane.hidden=true
 lane.innerHTML=`<div class="lapTrain"><svg viewBox="0 0 260 148" aria-hidden="true">
 <defs>
 <linearGradient id="rearGreen" x2=".08" y2="1"><stop stop-color="#fff3ae"/><stop offset=".17" stop-color="#489e7b"/><stop offset=".45" stop-color="#065948"/><stop offset=".75" stop-color="#003932"/><stop offset="1" stop-color="#071817"/></linearGradient>
 <linearGradient id="rearChrome" x2="0" y2="1"><stop stop-color="#f8d693"/><stop offset=".32" stop-color="#fffbe2"/><stop offset=".56" stop-color="#544034"/><stop offset="1" stop-color="#bab1a0"/></linearGradient>
 <radialGradient id="rearLamp"><stop stop-color="#fff1be"/><stop offset=".45" stop-color="#ff5830"/><stop offset="1" stop-color="#940e02"/></radialGradient>
 </defs>
 <ellipse cx="130" cy="138" rx="126" ry="10" fill="#0c0604" opacity=".7"/>
 <path d="M56 61L76 26Q129 14 184 26L200 61Z" fill="#95b5b999" stroke="url(#rearChrome)" stroke-width="4"/>
 <circle cx="102" cy="27" r="22" fill="#ffdfac" stroke="#503424" stroke-width="2"/>
 <path d="M81 20Q102 26 123 20V28Q102 35 81 28Z" fill="#39271d"/>
 <path d="M66 61Q72 36 102 37Q129 37 134 62" fill="#69321b"/>
 <path d="M31 88H230V126H31Z" fill="#15100e"/>
 <path d="M36 87Q48 42 71 44Q130 55 190 44Q218 46 224 86L208 121Q135 139 49 121Z" fill="url(#rearGreen)"/>
 <path d="M124 51H136V124H124Z" fill="#f3bf55"/>
 ${[0,1].map(i=>`<g transform="translate(${260*i} 0) scale(${1-2*i} 1)">
 <rect x="18" y="79" width="39" height="64" rx="11" fill="#151311" stroke="#382c23" stroke-width="3"/>
 <path d="M26 90V140M34 90V142M46 90V140" stroke="#302921" stroke-width="2"/>
 <path d="M9 106Q1 48 44 50Q75 51 76 111L62 123L12 117Z" fill="url(#rearGreen)" stroke="#11221f"/>
 <path d="M12 78Q29 69 64 78" stroke="#ecc277" stroke-width="3" fill="none"/>
 <circle cx="37" cy="91" r="13" fill="url(#rearLamp)" stroke="url(#rearChrome)" stroke-width="4"/>
 <ellipse cx="75" cy="127" rx="10" ry="7" stroke="url(#rearChrome)" stroke-width="3" fill="#0d0905"/></g>`).join('')}
 <circle cx="130" cy="85" r="26" fill="#ffeac0"/><text x="130" y="100" font-family="Georgia" font-weight="bold" font-size="43" text-anchor="middle" fill="#201817">8</text>
 <path d="M12 112Q130 125 248 112" stroke="url(#rearChrome)" stroke-width="9" fill="none"/>
 </svg></div>`
 wind.append(key,lane)
 const clock=document.createElement('button')
 clock.id='corsaTower'
 clock.setAttribute('aria-label','Rewind the clock to the Stone Age')
 clock.innerHTML='<svg viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="18.7" fill="#d2a77d"/><g stroke="#382113" stroke-linecap="round"><path d="M25 27V10" stroke-width="2.7"/><path d="M25 29V8" stroke-width="2"/></g><circle cx="25" cy="25" r="2.45" fill="#452617"/></svg>'
 wind.append(clock)
 let rewindTimer=null,committed=false
 const visible=()=>clock.getClientRects().length&&!document.hidden&&!document.querySelector('dialog:modal')
 function cancelRewind(){
  clearTimeout(rewindTimer);rewindTimer=null
  clock.classList.remove('rewinding')
 }
 function rewind(){
  if(rewindTimer!==null||committed||!visible())return
  clock.classList.toggle('silent',quiet||matchMedia('(prefers-reduced-motion: reduce)').matches)
  clock.classList.add('rewinding')
  rewindTimer=setTimeout(async()=>{
   if(!visible()){cancelRewind();return}
   committed=true
   const box=clock.getBoundingClientRect()
   const veil=document.createElement('div')
   try{
    if(!clock.classList.contains('silent')){
     veil.id='corsaTimeVeil'
     document.body.append(veil)
     const at=' at '+(box.left+box.width/2)+'px '+(box.top+box.height/2)+'px)'
     await veil.animate([{clipPath:'circle(0px'+at},{clipPath:'circle(150vmax'+at}],{duration:430,easing:'ease-in',fill:'forwards'}).finished
    }
    if(!visible()||rewindTimer===null)return
    window.returnToScene('stone')
    if(veil.isConnected)await veil.animate([{opacity:1},{opacity:0}],{duration:470}).finished
   }finally{veil.remove();cancelRewind();committed=false}
  },3000)
 }
 clock.onpointerenter=e=>{if(e.pointerType!=='touch')rewind()}
 clock.onpointerleave=e=>{if(!committed&&e.pointerType!=='touch')cancelRewind()}
 clock.onclick=e=>{if(!e.detail||e.pointerType==='touch')rewind()}
 clock.onblur=()=>{if(!committed)cancelRewind()}
 clock.onkeydown=e=>{if(e.key==='Escape')cancelRewind()}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelRewind()})
 new MutationObserver(()=>{if(!visible())cancelRewind()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 const train=lane.firstChild
 const recent=journalFlight.filter(a=>a[2]).slice(0,12)
 let hits=0,timer,run=0
 function layout(){
  const phone=matchMedia('(max-width:710px)').matches,w=sky.clientWidth,h=sky.clientHeight
  const s=phone?h*.63/725:Math.max(w/2170,h/725)
  const x=(w-2170*s)*(phone?.94:matchMedia('(max-width:1080px)').matches?.92:.5)
  // Project the rear axle toward the track bend, even when the crop hides it.
  const bend=x+760*s, horizon=(h-725*s)*(phone?1:.5)+433*s
  const drop=Math.max(89,Math.min(w-89,bend+232*s))
  const size=Math.min(310,Math.max(142,305*s))
  const ground=Math.min(h-53,horizon+208*s)
  const point=(name,n)=>lane.style.setProperty('--'+name,n+'px')
  point('bend',bend);point('horizon',horizon);point('drop',drop)
  point('ground',ground);point('carSize',size)
  point('banner',Math.min(size,Math.max(132,(ground-horizon)*1.27)))
  point('entry',h+size*.85)
  // Clock spindle in the 2170 × 725 Fiat illustration.
  Object.assign(clock.style,{left:sky.offsetLeft+x+1296*s+'px',top:sky.offsetTop+(h-725*s)*(phone?1:.5)+136*s+'px'})
  clock.style.setProperty('--face',50*s+'px')
  Object.assign(key.style,{left:sky.offsetLeft+x+1300*s+'px',top:sky.offsetTop+(h-725*s)*(phone?1:.5)+210*s+'px',width:680*s+'px',height:400*s+'px'})
 }
 new ResizeObserver(layout).observe(sky)
 function stop(){run++;lane.hidden=true;train.querySelectorAll("a").forEach(a=>a.remove())}
 new MutationObserver(stop).observe(document.body,{attributes:true,attributeFilter:['class']})
 key.onclick=async()=>{
  clearTimeout(timer);timer=setTimeout(()=>hits=0,1600)
  if(++hits<3||!recent.length)return
  hits=0;stop();const id=run
  window.folioStamp('car')
  const pool=recent.slice(),cards=[]
  const count=Math.min(pool.length,sky.clientWidth<711?3:4)
  for(let i=0;i<count;i++){
   const [name,url,pic]=pool.splice(Math.floor(Math.random()*pool.length),1)[0]
   const a=document.createElement('a'),img=new Image()
   a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.title=name+' ↗'
   a.dataset.hiddenGem="true"
   img.alt=name;img.src='previews/'+pic;a.append(img)
   cards.push(a)
  }
  await Promise.allSettled(cards.map(a=>a.firstChild.decode()))
  if(id!==run)return
  const ready=cards.filter(a=>a.firstChild.naturalWidth)
  if(!ready.length)return
  const still=quiet||matchMedia('(prefers-reduced-motion:reduce)').matches
  lane.classList.toggle('still',still)
  ready.forEach((a,i)=>{
   // Rear axle interpolation at 26%, 33%, 40% and 47% of the sprint.
   const f=[0,.166,.332,.473][i]
   a.style.setProperty('--release',(26+7*i)*26+'ms')
   a.style.setProperty('--travel',f)
   a.style.setProperty('--side',i%2?-1:1)
   a.style.setProperty('--tilt',[6,-7,4,-5][i]+'deg')
   a.style.setProperty('--slot',[2,0,3,1].filter(n=>n<ready.length)[i]-(ready.length-1)/2)
   a.onpointerenter=e=>{if(e.pointerType==='mouse')a.classList.add('held')}
   a.onpointerdown=()=>a.classList.add('held')
   a.onpointerleave=a.onpointercancel=()=>a.classList.remove('held')
   a.onpointerup=e=>{if(e.pointerType!=='mouse')a.classList.remove('held')}
   a.onanimationend=e=>{
    if(e.animationName!=='paperLife')return
    a.remove()
    if(!train.querySelector('a'))stop()
   }
   train.append(a)
  })
  lane.hidden=false
 }
})()
