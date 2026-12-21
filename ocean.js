;(()=>{
const body=document.body,sky=document.querySelector('.wind .sky'),canvas=document.createElement('canvas')
canvas.className='shoals'
canvas.setAttribute('aria-hidden','true')
sky.append(canvas)
const ctx=canvas.getContext('2d'),sin=Math.sin,pi=Math.PI
const palettes=[['#94ffff','#337aa6','#04385b','#b6fcff'],['#fff7ab','#ffac28','#e75d15','#ffcd42'],['#95ecff','#268aff','#101f76','#ffe249'],['#ffebbb','#ff783d','#a42d25','#ff773e'],['#ecffff','#86c9d9','#235578','#f7e899']]
const fishBody=new Path2D('M-12 0 Q-4 -12 8 -5 Q13 -2 14 0 Q4 12 -12 0Z')
const fins=new Path2D('M-9 -3 Q-4 -11 6 -7 L8 -4Z M-8 4 L-3 9 4 5Z')
const tail=new Path2D('M1 0 Q-5 -2 -10 -7 L-8 0 -10 7 Q-5 2 1 0')
window.paintReefFish=fish
function fish(g,x,y,s,dir,k,phase,tilt){
 const [top,mid,base,fin]=palettes[k]
 g.save();g.translate(x,y);g.scale(s*dir,s);g.rotate(tilt)
 if(k===0||k===4)g.scale(1,.56)
 if(k===1)g.scale(.88,1.25)
 g.fillStyle=fin;g.save();g.translate(-10,0);g.scale(.8+.22*sin(phase),1);g.rotate(.18*sin(phase));g.fill(tail);g.restore()
 g.fill(fins)
 const fill=g.createLinearGradient(0,-7,0,7)
 fill.addColorStop(0,top);fill.addColorStop(.39,mid);fill.addColorStop(.84,base);fill.addColorStop(1,top)
 g.fillStyle=fill;g.fill(fishBody)
 g.save();g.clip(fishBody)
 if(k===3||k===1){
  g.lineWidth=k===3?3:1.6;g.strokeStyle=k===3?'#fffae4':'#ce591a'
  for(const dx of [-7,0,7]){g.beginPath();g.moveTo(dx,-8);g.quadraticCurveTo(dx-4,0,dx,8);g.stroke()}
 }else if(k===2){
  g.strokeStyle='#081d54';g.lineWidth=3;g.beginPath();g.moveTo(-11,2);g.quadraticCurveTo(2,-6,9,-2);g.stroke()
 }
 g.restore()
 g.fillStyle=top;g.beginPath();g.ellipse(1,2,4,1.2,-.45+.2*sin(phase),0,pi*2);g.fill()
 g.fillStyle='#fffbd5';g.beginPath();g.arc(9,-1,1.43,0,pi*2);g.fill()
 g.fillStyle='#061a29';g.beginPath();g.arc(9.3,-1,.95,0,pi*2);g.fill()
 g.restore()
}
// Each shoal travels together, with individual tail beats and a loose trailing wedge.
const schools=[
 [19,.16,.7,1,0,.42,53],[13,.34,.29,-1,4,.5,42],[11,.65,.63,1,0,.52,44],
 [7,.79,.91,-1,1,.89,32],[6,.19,.41,1,2,.86,35],[5,.88,.34,1,3,1.1,29],
 [4,.71,.64,-1,2,1.28,28],[3,.28,.89,-1,1,1.1,36]]
// Register the hull and propeller with the three responsive banner crops.
const hull=new Image(),sprite=document.createElement('canvas')
hull.onload=()=>{
 sprite.width=2172;sprite.height=724
 const s=sprite.getContext('2d')
 s.filter='blur(13px)'
 s.fill(new Path2D('M950 378 L1150 334 L1330 250 L1480 129 L1600 86 L1622 42 L1710 36 L1759 -50 L1788 -35 L1790 132 L1830 174 L1900 102 L1970 122 L1930 217 Q2084 177 2080 353 Q2060 464 1942 441 L1952 533 L1680 548 L1460 566 L1290 496 L1160 450 L840 580 Z'))
 s.filter='none';s.globalCompositeOperation='source-in';s.drawImage(hull,0,0)
 sync()
}
hull.src='bathys.webp'
const blade=new Path2D('M-7 -12 C-10 -36 -40 -76 -11 -80 C21 -87 39 -57 20 -35 L6 -10Z')
function bob(g,w,h,t){
 if(!sprite.width||!hull.naturalWidth)return
 const phone=matchMedia('(max-width:710px)').matches
 const scale=phone?h*.66/724:Math.max(w/2172,h/724)
 const align=phone ? .89:matchMedia('(max-width:1000px)').matches ? .75:.5
 g.save()
 g.translate((w-2172*scale)*align,(h-724*scale)*(phone?1:.5))
 g.scale(scale,scale)
 g.translate(0,7*sin(.91*t)+1.5*sin(1.53*t))
 const whale=document.getElementById('blueWhale')
 if(whale && !whale.hidden){
  g.translate(1120,0)
  g.clip(whale.hullMask)
  g.translate(-1120,0)
 }
 g.drawImage(sprite,0,0)
 // Occlude the painted blades inside the stationary brass guard.
 g.translate(1970,332)
 // Preserve the original shaft and the left edge of the hull.
 g.beginPath();g.moveTo(-42,-31);g.lineTo(-58,-49)
 g.bezierCurveTo(-26,-120,70,-84,70,0)
 g.bezierCurveTo(70,99,-35,114,-60,53)
 g.lineTo(-40,28);g.lineTo(-14,19);g.lineTo(-14,-19);g.closePath();g.clip()
 const water=g.createLinearGradient(0,-87,0,87)
 water.addColorStop(0,'#006383');water.addColorStop(.6,'#034863');water.addColorStop(1,'#105469')
 g.fillStyle=water;g.fillRect(-80,-90,160,180)
 for(let i=0;i<3;i++){
  const a=t*1.88+i*2*pi/3
  g.save();g.scale(.79,1);g.rotate(a)
  const metal=g.createLinearGradient(-20,0,24,0)
  metal.addColorStop(0,'#73441d');metal.addColorStop(.44,'#e79f3f');metal.addColorStop(.65,'#ffea9c');metal.addColorStop(1,'#92622c')
  g.globalAlpha=.72+.25*Math.cos(a);g.fillStyle=metal;g.fill(blade);g.restore()
 }
 g.globalAlpha=1
 g.beginPath();g.ellipse(-5,0,17,18,0,0,pi*2);g.clip()
 g.drawImage(sprite,1945,312,45,40,-25,-20,45,40)
 g.restore()
}
const ray=document.createElement('canvas')
ray.width=128;ray.height=256
const beam=ray.getContext('2d')
const glow=beam.createLinearGradient(0,0,128,0)
glow.addColorStop(0,'#afffff00');glow.addColorStop(.48,'#d5fff2');glow.addColorStop(1,'#afffff00')
beam.fillStyle=glow;beam.fillRect(0,0,128,256)
beam.globalCompositeOperation='destination-in'
const fade=beam.createLinearGradient(0,0,0,256)
fade.addColorStop(0,'white');fade.addColorStop(.45,'#ffffff69');fade.addColorStop(1,'#ffffff00')
beam.fillStyle=fade;beam.fillRect(0,0,128,256)
function sunlight(g,w,h,t){
 const phase=(t+1)%16
 if(phase>6.8)return
 g.save();g.globalCompositeOperation='screen'
 g.translate(w*(.62+.035*sin(t*.55)),0)
 g.transform(1,0,-.42+.08*sin(t*.7),1,0,0)
 for(const [offset,spread,alpha] of [[-.13,.06,.09],[-.07,.015,.13],[0,.052,.22],[.045,.009,.17],[.11,.032,.12]]){
  const x=w*offset,r=spread*w
  g.globalAlpha=alpha*sin(pi*phase/6.8)**2*(.88+.12*sin(2*t+offset*36))
  g.drawImage(ray,x-r,0,2*r,h)
 }
 g.restore()
}
window.paintLagoon=paint
function paint(g,c,t,hud){
 const w=c.clientWidth,h=c.clientHeight
 if(!w||!h||!g)return
 const d=Math.min(devicePixelRatio||1,2)
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 if(!quiet&&c===canvas){
  if(!hud)bob(g,w,h,t)
  sunlight(g,w,h,t)
 }
 const scale=Math.min(1.42,Math.max(.57,w/1270))
 for(const [count,level,pos,dir,k,size,duration] of schools){
  const u=(pos+t/duration)%1
  const lead=(dir===1?u:1-u)*1.54-.27
  for(let i=0;i<count;i++){
   const p=i*2.4+level*16,lag=Math.sqrt(i)
   const x=lead*w-dir*scale*size*(lag*54+18*sin(p))
   if(x< -55||x>w+55)continue
   const y=h*(level+.045*sin(t*.43+pos*20)+.016*sin(t*.92+p))+lag*size*scale*16*sin(p*2)
   g.globalAlpha=(size < .65 ? .54 : .95)*Math.min(1,.25+Math.abs(y/h-.48)*6+(hud?1:0))
   fish(g,x,y,scale*size*(.96+.18*sin(p)),dir,k,t*7.4+p,.1*sin(t+p)+.09*Math.cos(t*.43+pos*20))
  }
 }
 for(let i=0;i<52;i++){
  const a=(i*.618+t*(.038+.02*sin(i)))%1
  const x=w*((i*.347)%1)+10*sin(i+t*1.15),y=h*(1-a),r=scale*(1.8+1.25*sin(i*3.8))
  g.globalAlpha=.45*sin(pi*a);g.strokeStyle='#8feeff';g.lineWidth=.75
  g.beginPath();g.arc(x,y,r,0,2*pi);g.stroke()
  g.strokeStyle='white';g.beginPath();g.arc(x,y,r*.75,3.7,4.9);g.stroke()
 }
 g.globalAlpha=1
}
const scene=document.querySelector('#timeView .cityscape')
// Cache a radial lens projection once. Only the water scenery passes through
// the lens, leaving all links, gauges and lettering in screen coordinates.
let lensStarted=false
function prepareLens(){
 if(lensStarted)return
 lensStarted=true
 const reef=new Image()
 reef.onload=()=>{
  const w=reef.naturalWidth,h=reef.naturalHeight
  const lens=document.createElement('canvas')
  lens.width=w;lens.height=h;lens.className='reefLens'
  lens.setAttribute('aria-hidden','true')
  const g=lens.getContext('2d')
  if(!g)return
  g.drawImage(reef,0,0)
  const src=g.getImageData(0,0,w,h).data,out=g.createImageData(w,h)
  for(let j=0;j<h;j++){
   const y=(j+.5)/h-.5
   for(let i=0;i<w;i++){
    const x=(i+.5)/w-.5
    const k=.84+.32*(x*x+y*y)
    const u=(.5+x*k)*w-.5,v=(.5+y*k)*h-.5
    const a=Math.floor(u),b=Math.floor(v),dx=u-a,dy=v-b
    const index=(b*w+a)*4,dest=(j*w+i)*4
    for(let c=0;c<3;c++){
     const p=index+c,q=p+4*w
     out.data[dest+c]=(1-dy)*((1-dx)*src[p]+dx*src[p+4])+dy*((1-dx)*src[q]+dx*src[q+4])
    }
    out.data[dest+3]=255
   }
  }
  g.putImageData(out,0,0)
  scene.append(lens)
 }
 reef.src='reef.webp'
}
window.reefRun=(g,c,p,last)=>{
 prepareLens()
 scene.style.transform='scale('+(1+.38*p/last)+')'
 paint(g,c,quiet?0:p*2,true)
}
let frame,visible=false,t=0,prev=0
function animate(now){
 if(now-prev>=32){t+=Math.min(now-prev,70)/1000;prev=now;paint(ctx,canvas,t,body.classList.contains('hud'))}
 frame=requestAnimationFrame(animate)
}
function sync(){
 cancelAnimationFrame(frame)
 if(!visible||!body.matches('.ocean:not(.inTime)')||document.hidden)return
 paint(ctx,canvas,t,body.classList.contains('hud'))
 if(!quiet){prev=performance.now();frame=requestAnimationFrame(animate)}
}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky)
new ResizeObserver(sync).observe(sky)
new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['class']})
document.addEventListener('visibilitychange',sync)
})()
