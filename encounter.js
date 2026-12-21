;(()=>{
 const wind=document.querySelector('.wind'),sky=wind.querySelector('.sky')
 const hit=document.createElement('button'),water=document.createElement('canvas')
 hit.id='subHatch';hit.setAttribute('aria-label','Submarine · Activate three times to meet a blue whale')
 water.id='blueWhale';water.setAttribute('aria-hidden','true')
 wind.append(hit)
 sky.prepend(water)
 // Silhouette in bathys.webp coordinates, relative to the hull detail crop.
 water.hullMask=new Path2D('M55 375 Q56 350 83 346 L99 338 L125 337 Q150 312 192 304 L197 281 L250 276 Q288 204 369 177 Q392 162 431 159 L439 121 L495 124 L504 137 L526 135 C498 61 604 59 577 131 L610 147 L628 151 L647 -10 L633 157 L650 182 Q674 182 679 219 L690 223 Q774 117 824 137 L776 278 L788 286 C850 173 977 275 927 374 Q862 478 790 389 L713 437 Q813 491 793 503 Q742 534 601 492 L536 516 L532 504 L423 524 Q398 548 353 520 Q188 511 109 415 Q55 417 55 375Z')
 let maskX,maskY,maskScale
 const g=water.getContext('2d'),sin=Math.sin
 let frame=0,started=0,taps=0,timer,stillTimer
 const photo=new Image()
 const link=document.createElement('button')
 link.id='towLink'
 link.style.cssText='background:transparent;border:0;padding:0'
 link.setAttribute('aria-label','Open the Chart of the Six Realms')
 link.onclick=()=>{end();hit.focus({preventScroll:true});window.openSeaChart()}
 wind.append(link)
 let held=0,hover=false,keyboard=false
 function hold(){
  if(link.hidden)return
  if(hover||keyboard){
   if(held)return
   held=performance.now()
   cancelAnimationFrame(frame);clearTimeout(stillTimer)
  }else if(held){
   started+=performance.now()-held;held=0
   frame=requestAnimationFrame(draw)
  }
 }
 link.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;hold()}}
 link.onpointerleave=()=>{hover=false;hold()}
 link.onfocus=()=>{keyboard=link.matches(':focus-visible');hold()}
 link.onblur=()=>{keyboard=false;hold()}
 function track(){
  const m=g.getTransform(),d=water.width/sky.clientWidth
  const center=m.transformPoint({x:87,y:3})
  g.save();g.resetTransform()
  link.hidden=center.x<0||center.x>water.width||g.isPointInPath(water.hullMask,(center.x/d-maskX)/maskScale,(center.y/d-maskY)/maskScale)
  g.restore()
  if(!link.hidden){
   m.translateSelf(0,-54)
   link.style.transform='matrix('+[m.a/d,m.b/d,m.c/d,m.d/d,m.e/d+sky.offsetLeft,m.f/d+sky.offsetTop].join(',')+')'
  }
 }
 function tow(t,tail){
  if(!photo.complete||!photo.naturalWidth)return
  const y=-8+tail*.18+9*sin(2*t)
  g.save()
  g.beginPath();g.moveTo(907,tail);g.quadraticCurveTo(994,tail+25,1060,y)
  g.strokeStyle='#092e43';g.lineWidth=4;g.stroke()
  g.strokeStyle='#ffe6a9';g.lineWidth=2;g.stroke()
  g.translate(1060,y)
  track()
  const wave=x=>5*sin(x*.04-3*t)+.04*x
  const width=174,height=98
  const scale=Math.min(photo.width/width,photo.height/height)
  const sx=(photo.width-width*scale)/2,sy=(photo.height-height*scale)/2
  for(let x=0;x<width;x+=2){
   const dy=wave(x)
   g.fillStyle='#b88143';g.fillRect(x,dy-52,2.6,104)
   if(x<4||x>=170)continue
   g.drawImage(photo,sx+x*scale,sy,2.6*scale,height*scale,x,dy-49,2.6,height)
   g.fillStyle='rgba(0,35,59,'+(.10+.09*sin(x*.04-3*t+1))+')'
   g.fillRect(x,dy-49,2.6,height)
  }
  g.fillStyle='#fff4c4';g.fillRect(-2,wave(0)-58,5,116)
  g.restore()
 }
 function position(){
  const phone=matchMedia('(max-width:710px)').matches
  const w=sky.clientWidth,h=sky.clientHeight
  const s=phone?h*.66/724:Math.max(w/2172,h/724)
  const x=(w-2172*s)*(phone ? .89:matchMedia('(max-width:1000px)').matches ? .75:.5)+sky.offsetLeft
  const y=(h-724*s)*(phone?1:.5)+sky.offsetTop
  maskX=x-sky.offsetLeft+1120*s;maskY=y-sky.offsetTop;maskScale=s
  Object.assign(hit.style,{left:x+1190*s+'px',top:y+156*s+'px',width:850*s+'px',height:373*s+'px'})
 }
 new ResizeObserver(()=>{position();if(!water.hidden&&(held||quiet)){clearTimeout(stillTimer);cancelAnimationFrame(frame);draw(held||performance.now());if(held){clearTimeout(stillTimer);cancelAnimationFrame(frame)}}}).observe(sky)
 const whale=new Image()
 whale.src='blue-whale.webp'
 // A traveling stroke builds toward the tail. Each section follows the local spine tangent.
 function swimWhale(beat){
  const flex=x=>{
   const u=Math.max(0,(x-350)/550)
   return 52*u*u*sin(beat-2.35*u)
  }
  const unit=whale.naturalWidth/1000
  const scale=x=>1-.18*Math.max(0,Math.min(1,(x-880)/70))*(1+Math.cos(beat*2-4.7))
  for(let x=0;x<1000;){
   const dx=x===0?350:Math.min(5,1000-x)
   const y=flex(x)
   g.save()
   g.transform(1,(flex(x+dx)-y)/dx,0,scale(x),x,y)
   g.drawImage(whale,x*unit,0,(dx+.65)*unit,whale.naturalHeight,0,-130,dx+.65,1000/3)
   g.restore()
   x+=dx
  }
  return flex(907)
 }
 function draw(now){
  if(!whale.complete){started=now;frame=requestAnimationFrame(draw);return}
  if(!whale.naturalWidth)return end()
  const t=(now-started)/1000,w=sky.clientWidth,h=sky.clientHeight
  if(t>=16||!document.body.matches('.ocean:not(.hud)')||wind.querySelector('dialog[open]'))return end()
  const d=Math.min(devicePixelRatio,2)
  if(water.width!==Math.round(w*d)||water.height!==Math.round(h*d)){water.width=Math.round(w*d);water.height=Math.round(h*d)}
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
  const s=Math.min(h/320,Math.max(quiet ? 0 : .61,w/(quiet?1310:1150))),u=quiet ? .71:t/16
  const beat=quiet?0:t*1.13
  g.translate(w+24*s-u*(w+1280*s),h*((w<=710 ? .465 : .42)+.057*sin(u*6.28)))
  g.scale(s,s);g.rotate(-.009+.021*sin(beat-.7))
  const tail=swimWhale(beat)
  tow(quiet?0:t,tail)
  g.save()
  g.setTransform(d*maskScale,0,0,d*maskScale,d*maskX,d*maskY)
  g.globalCompositeOperation='destination-out'
  g.fill(water.hullMask)
  g.restore()
  if(quiet&&!photo.complete){frame=requestAnimationFrame(draw);return}
  if(quiet)stillTimer=setTimeout(end,4500)
  else frame=requestAnimationFrame(draw)
 }
 function end(){held=0;hover=keyboard=false;link.hidden=true;cancelAnimationFrame(frame);clearTimeout(stillTimer);water.hidden=true;frame=0}
 end()
 hit.onclick=()=>{
  clearTimeout(timer);timer=setTimeout(()=>taps=0,1600)
  if(++taps<3)return
  taps=0;end();if(!photo.src)photo.src='mariner.webp';water.hidden=false;window.folioStamp('whale');started=performance.now();draw(started)
 }
 new MutationObserver(()=>{position();end()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 position()
})()
