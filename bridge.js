;(()=>{
const scene=document.querySelector('#timeView .cityscape')
const stars=Array.from({length:440},(_,i)=>{
 const theta=i*2.39996
 return [Math.cos(theta),Math.sin(theta),(i*.75487766)%1,.4+(i*.56984)%1,['#fff9ef','#cabfff','#89c7ff','#ffd6ac'][i%4]]
})
window.warpRun=(ctx,canvas,p,last,speed)=>{
 scene.style.transform='scale('+(1+.35*p/last)+')'
 if(!ctx)return
 const w=canvas.clientWidth,h=canvas.clientHeight
 if(!w||!h)return
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 ctx.resetTransform();ctx.clearRect(0,0,w,h);ctx.save()
 ctx.translate(w*.5,h*.52)
 ctx.lineCap='round'
 for(const [x,y,offset,weight,tone] of stars){
  const z=(offset+p*.44)%1
  const r=.045/(1.05-z)
  const tail=r/(1+r*(quiet ? .004:speed*.15))
  ctx.strokeStyle=tone;ctx.globalAlpha=Math.min(1,z*3,(1-z)*14)*.86
  ctx.lineWidth=.4+r*weight*2
  ctx.beginPath();ctx.moveTo(x*tail*w,y*tail*h);ctx.lineTo(x*r*w,y*r*h);ctx.stroke()
 }
 ctx.restore()
}
})()

// Separate sky layer keeps the warp-flight canvas and engine lights independent.
;(()=>{
 const sky=document.querySelector('.cabin .wind .sky')
 const field=document.createElement('div')
 field.className='meridianStars'
 field.setAttribute('aria-hidden','true')
 const random=(a,b)=>a+(b-a)*Math.random()
 for(let i=0;i<88;i++){
  const point=document.createElement('i')
  const size=i%9===0?1.4:1
  point.style.cssText=`left:${random(1,99)}%;top:${i%3?random(2,32):random(71,94)}%;width:${size}px;height:${size}px;color:${['#fff6dd','#bcdfff','#eadcff'][i%3]};animation-duration:${random(2.4,6)}s;animation-delay:-${random(0,6)}s`
  field.append(point)
 }
 field.append(document.createElement('b'),document.createElement('b'))
 sky.append(field)
})()

// Register the sunrise to the same 2172 × 724 artwork as the engine lights.
;(()=>{
 const sky=document.querySelector('.cabin .wind .sky')
 const layer=document.createElement('div')
 layer.className='orbitalDawn'
 layer.setAttribute('aria-hidden','true')
 layer.innerHTML='<div><span></span><i></i></div>'
 sky.prepend(layer)
 const phone=matchMedia('(max-width:700px)')
 function place(){
  const w=sky.clientWidth,h=sky.clientHeight
  const scale=phone.matches?h*.7/724:Math.max(w/2172,h/724)
  const x=(w-2172*scale)*(phone.matches?.78:.5)
  const y=(h-724*scale)*(phone.matches?1:.5)
  layer.firstChild.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')'
 }
 new ResizeObserver(place).observe(sky)
 phone.addEventListener('change',place)
 place()
})()

// Keep the light at the center of the vortex fixed through each viewport crop.
;(()=>{
 const sky=document.querySelector('.cabin .wind .sky'),stars=sky.querySelector('.meridianStars')
 const orbit=document.createElement('div')
 orbit.className='bridgeOrbit';orbit.setAttribute('aria-hidden','true')
 sky.insertBefore(orbit,stars)
 new ResizeObserver(()=>{
  const w=sky.clientWidth,h=sky.clientHeight
  const s=Math.max(w/1672,h/941,Math.min(w,h)*1.10/941)
  orbit.style.width=1672*s+'px'
  orbit.style.height=941*s+'px'
  stars.style.setProperty('--beacon',h/2-.033*941*s+'px')
 }).observe(sky)
 for(let j=0;j<4;j++){
  const drift=document.createElement('div')
  drift.className='bridgeDust'
  drift.style.animationDelay=-6*j+'s'
  for(let i=0;i<18;i++){
   const star=document.createElement('i'),size=i%5===0?1.5:1
   star.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size}px;height:${size}px;color:${['#fff7dd','#c8caff','#fff'][i%3]};animation-duration:${2+Math.random()*4}s;animation-delay:${-6*Math.random()}s`
   drift.append(star)
  }
  stars.prepend(drift)
 }
})()
