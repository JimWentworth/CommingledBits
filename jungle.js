function exhaustWisps(g,t,rearX,rearY){
  const sin=Math.sin
  // Two soft wisps behind the rear bumper, with a longer gap between pairs.
  const phase=(t+7)%19
  for(const start of [0,8.3]){
   for(let i=0;i<7;i++){
    const u=(phase-start-i*.086-(i>3?.25:0))/1.86
    if(u<0||u>=1)continue
    const x=rearX+u*(86+7*i)+8*u*sin(5*u+i),y=rearY-104*u*u+u*18*sin(i*4+u)
    const r=10+u*(38+4*i)
    const smoke=g.createRadialGradient(x,y,0,x,y,r)
    smoke.addColorStop(0,'#e4e6da');smoke.addColorStop(.48,'#c6cfc8a0');smoke.addColorStop(1,'#a9c2bf00')
    g.globalAlpha=.24*Math.min(1,u*10)*(1-u)**1.4
    g.fillStyle=smoke;g.fillRect(x-r,y-r,r*2,r*2)
   }
  }
}
;(()=>{
 const sky=document.querySelector('.wind .sky'),air=document.createElement('canvas')
 air.className='canopyAir';air.setAttribute('aria-hidden','true');sky.append(air)
 const ctx=air.getContext('2d'),scene=document.querySelector('#timeView .cityscape')
 const sin=Math.sin,cycle=x=>x-Math.floor(x)
 // Bodywork moves on the suspension. Coordinates are relative to the jeep crop.
 const jeep=new Image()
 jeep.src='jeep.webp'
 const chassis=new Path2D('M86 375 L174 370 172 330 108 317 114 296 150 293 Q142 231 275 238 L279 196 304 196 316 221 339 132 473 113 Q479 90 576 82 L594 78 714 85 724 114 760 119 779 146 Q839 158 837 230 L816 289 814 381 788 381 Q774 305 710 362 L695 387 549 405 518 404 Q486 296 391 347 L350 398 343 421 85 409 Z')
 const phone=matchMedia('(max-width:710px)'),tablet=matchMedia('(max-width:1080px)')
 function idle(g,w,h,t){
  const s=phone.matches?h*.63/724:Math.max(w/2172,h/724)
  const align=phone.matches ? .96 : tablet.matches ? .92 : .5
  g.save()
  g.translate((w-2172*s)*align,(h-724*s)*(phone.matches?1:.5))
  g.scale(s,s);g.translate(1272,100)
  if(jeep.complete&&jeep.naturalWidth){
   const pulse=t*35+.35*sin(t*3)
   const vibration=(.78+.22*sin(t*2.4))*sin(pulse)
   g.save()
   g.clip(chassis)
   g.translate(440,355)
   g.rotate(.00075*sin(pulse+.6))
   g.translate(-440+.28*sin(pulse*1.5),-355+1.32*vibration+.4*sin(t*5))
   g.drawImage(jeep,1272,100,900,560,0,0,900,560)
   g.restore()
  }
  exhaustWisps(g,t,802,391)
  g.restore()
 }
 // Quadratic watercourses in the source artwork, from lip to spray.
 const overlook=[
  [119,77,105,86,106,179,9],[139,77,145,89,146,173,2],
  [216,81,225,96,218,229,8],[243,82,274,94,269,286,37],
  [290,82,301,95,301,248,15],[361,81,354,103,348,245,6],
  [79,243,84,260,86,314,4],[117,249,120,267,125,337,6]
 ]
 const trail=[
  [254,108,227,118,210,239,24],[267,107,256,124,245,219,5],
  [196,245,183,249,176,303,8],[225,251,205,250,200,304,19],
  [171,319,150,325,144,401,19],[199,316,184,323,175,373,6],
  [121,316,108,320,99,372,4]
 ]
 function falls(g,w,h,t,home,zoom){
  g.save()
  if(home){
   const s=phone.matches?h*.63/724:Math.max(w/2172,h/724)
   const align=phone.matches ? .96 : tablet.matches ? .92 : .5
   g.translate((w-2172*s)*align,(h-724*s)*(phone.matches?1:.5))
   g.scale(s,s);g.translate(930,150)
  }else{
   const s=Math.max(w/1672,h/941)
   g.translate(w*.48*(1-zoom),h*.62*(1-zoom));g.scale(zoom,zoom)
   g.translate((w-1672*s)/2,(h-941*s)/2)
   g.scale(s,s);g.translate(1110,120)
  }
  g.lineCap='round'
  let n=0
  for(const [x,y,cx,cy,ex,ey,width] of home?overlook:trail){
   for(let i=0;i<width*1.4;i++){
    const id=++n,u=cycle(id*.618+t*(.38+.18*cycle(id*.43)))
    const offset=width*(cycle(id*.3817+i*.17)-.5)
    const v=Math.min(1,u+.045+.074*cycle(id*.83))
    g.strokeStyle=id%3?'#f1ffff':'#577e94'
    g.globalAlpha=.29*sin(Math.PI*u)**2
    g.lineWidth=1.3+2.6*cycle(id*.73)
    g.beginPath()
    for(const a of [u,(u+v)/2,v]){
     const b=1-a
     g.lineTo(x*b*b+2*cx*a*b+ex*a*a+offset*(.46+.54*a),y*b*b+2*cy*a*b+ey*a*a)
    }
    g.stroke()
   }
  }
  g.restore()
 }
 function weather(g,c,t,zoom=1){
  const w=c.clientWidth,h=c.clientHeight
  if(!w||!h||!g)return
  const d=Math.min(devicePixelRatio||1,1.5)
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
  if(quiet)return
  const home=c===air&&!document.body.classList.contains("hud")
  falls(g,w,h,t,home,zoom)
  if(home)idle(g,w,h,t)
  g.save()
  for(let i=0;i<3;i++){
   g.save();g.translate(w*(.46+.21*sin(.18*t+i)),h*(.54+.12*sin(.21*t+i*3)));g.scale(w*.36,h*.13)
   const fog=g.createRadialGradient(0,0,0,0,0,1)
   fog.addColorStop(0,'#fffbd427');fog.addColorStop(1,'#c8ffe800')
   g.fillStyle=fog;g.fillRect(-1,-1,2,2);g.restore()
  }
  const rain=Math.max(0,sin(t*.29-.7))
  if(rain){
   g.strokeStyle='rgba(218,255,239,'+(.31*rain)+')';g.lineWidth=.9;g.beginPath()
   for(let i=1;i<Math.min(410,w*.29);i++){
    const v=.6+cycle(i*.732),y=cycle(i*.618+t*v)*1.1
    const x=w*cycle(.3773*i-.045*y+.022*sin(t*.56))
    g.moveTo(x,h*y-20);g.lineTo(x-2*v,h*y-20+13*v)
   }
   g.stroke()
  }
  g.shadowColor='#fff24e';g.shadowBlur=8*d;g.fillStyle='#fff89b'
  for(let i=0;i<35;i++){
   const x=w*cycle(.618*i+.024*sin(i+t*.51)),y=h*(.6+.36*sin(i*3.71)+.035*sin(t*.96+i))
   g.globalAlpha=.92*Math.max(0,sin(t*(1.4+cycle(i*.67))+i*4))**3
   g.beginPath();g.arc(x,y,1+cycle(i*.39),0,Math.PI*2);g.fill()
  }
  g.restore()
 }
 const reef=new Image(),forest=new Image()
 forest.src='jungle.webp';reef.src='reef.webp'
 function lagoon(g,w,h,level,t,depth){
  const y=h*level,amp=Math.min(w,h)*(.009+.025*Math.sin(Math.PI*depth))
  const wave=x=>y+amp*(sin(13*x+t*4)+.46*sin(27*x-t*6)+.24*sin(56*x+t*8))
  g.save()
  g.beginPath()
  for(let j=0;j<=120;j++)g.lineTo(w*j/120,wave(j/120))
  g.lineTo(w,h+2);g.lineTo(0,h+2);g.closePath();g.clip()
  const sea=g.createLinearGradient(0,y,0,h+1)
  sea.addColorStop(0,'#b1f3d4');sea.addColorStop(.13,'#199b9a');sea.addColorStop(1,'#043451')
  g.fillStyle=sea;g.fillRect(0,0,w,h)
  if(forest.naturalWidth&&depth<.55){
   g.globalAlpha=.52*(1-depth/.55)
   for(let j=0;j<90;j++){
    const f=j/90,dy=f*(h-y+amp*2),dx=sin(j*34+t*8)*w*.024
    g.drawImage(forest,206+dx,586-f*420,1250,6,0,y-amp*2+dy,w,(h-y+amp*2)/90+1)
   }
  }
  if(reef.naturalWidth){
   g.globalAlpha=Math.min(1,.16+depth*1.9)
   const z=Math.max(w/reef.naturalWidth,h/reef.naturalHeight)*(1.02+.34*depth)
   g.drawImage(reef,(w-reef.naturalWidth*z)/2,(h-reef.naturalHeight*z)*depth,reef.naturalWidth*z,reef.naturalHeight*z)
  }
  if(depth>.3&&window.paintReefFish){
   g.globalAlpha=Math.min(1,(depth-.3)*6)
   for(let j=0;j<13;j++){
    const u=(depth-.3)*2.5-.12*(j%4)
    window.paintReefFish(g,w*(1.13-u),h*(.33+.39*cycle(j*.62)+.04*sin(j+t*4)),w/640*(.8+cycle(j*.37)),-1,j%3,t*12+j,.08*sin(t+j))
   }
  }
  for(let j=0;j<160;j++){
   const x=w*cycle(j*.618+.012*sin(t*3+j)),v=cycle(j*.33+t*(.22+.24*cycle(j*.64)))
   const by=h-v*h*1.12,r=(1+cycle(j*.71)**4*13)*(.5+depth)
   g.globalAlpha=.22+.45*cycle(j*.31);g.lineWidth=Math.max(.75,r*.09);g.strokeStyle='#c2ffff'
   g.beginPath();g.arc(x,by,r,0,Math.PI*2);g.stroke()
   g.strokeStyle='white';g.lineWidth=r*.21;g.beginPath();g.arc(x,by,r*.72,3.7,4.8);g.stroke()
  }
  g.globalAlpha=.9;g.strokeStyle='#dcfff3';g.lineWidth=5+depth*23;g.shadowBlur=18;g.shadowColor='white'
  g.beginPath()
  for(let j=0;j<=120;j++)g.lineTo(w*j/120,wave(j/120))
  g.stroke();g.restore()
 }
 window.trailDive=(c,d)=>{
  const g=c.getContext('2d'),w=c.width,h=c.height
  g.clearRect(0,0,w,h)
  lagoon(g,w,h,.68-1.04*Math.min(1,d*1.93)**1.65,10+d*3,d)
 }
 window.trailRun=(g,c,p,last)=>{
  const zoom=1+.47*p/last
  scene.style.transform='scale('+zoom+')'
  weather(g,c,p*1.55,zoom)
  const flood=Math.max(0,1-(last-p)/5)
  if(flood&&g)lagoon(g,c.clientWidth,c.clientHeight,1.04-.36*flood**1.5,quiet?0:flood*10,0)
 }
 let frame,visible=false,elapsed=0,prev=0
 function loop(now){
  if(now-prev>=33){elapsed+=Math.min(70,now-prev)/1000;prev=now;weather(ctx,air,elapsed)}
  frame=requestAnimationFrame(loop)
 }
 function sync(){
  cancelAnimationFrame(frame)
  if(!visible||document.hidden||!document.body.matches('.jungle:not(.inTime)'))return
  weather(ctx,air,elapsed)
  if(!quiet){prev=performance.now();frame=requestAnimationFrame(loop)}
 }
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(sky)
 new ResizeObserver(sync).observe(sky)
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync)
})()
