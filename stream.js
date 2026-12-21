;(()=>{
 const panel=document.querySelector('#drift'), reel=panel.querySelector('.artifactTrack')
 const [left,toggle,right]=panel.querySelectorAll('.driftHead div button')
 // Sample different parts of the gallery, alternating dated and undated work.
 const groups=[journalFlight.filter(a=>a[3]),journalFlight.filter(a=>!a[3])]
 const picks=[],seen=new Set()
 for(let i=0;i<24;i++){
  const pool=groups[i%2], start=Math.floor(i/2*pool.length/12)
  const offset=start+Math.floor(Math.random()*pool.length/12)
  const item=pool.slice(offset).concat(pool.slice(0,offset)).find(a=>!seen.has(a[1])&&!seen.has(a[0]))
  if(item){picks.push(item);seen.add(item[1]);seen.add(item[0])}
 }
 for(const [title,url,pic,date] of picks){
  const link=document.createElement('a'),img=new Image(),label=document.createElement('small'),name=document.createElement('strong')
  link.href=url;link.target='_blank';link.rel='noopener'
  img.src='previews/'+pic;img.alt='';img.loading='lazy'
  label.textContent=date||'From the archive'
  name.textContent=title;link.title=title
  link.append(img,label,name);reel.append(link)
 }
 // Duplicate only the visual seam. Keep one set of links in keyboard order.
 const originals=[...reel.children]
 for(const link of originals){
  const copy=link.cloneNode(true)
  copy.tabIndex=-1;copy.setAttribute('aria-hidden','true');reel.append(copy)
 }
 let span=0,step=0,paused=false,frame=0,last=0,visible=false,carry=0
 function measure(){
  step=reel.children[1].offsetLeft-reel.children[0].offsetLeft
  span=step*originals.length
  if(!reel.scrollLeft)reel.scrollLeft=span
 }
 new ResizeObserver(measure).observe(reel)
 measure()
 function move(delta){
  if(!span)return
  reel.scrollLeft=(reel.scrollLeft+delta+span)%span
 }
 left.onclick=()=>move(-step)
 right.onclick=()=>move(step)
 function tick(now){
  carry+=Math.min(60,now-last)*.052;last=now
  if(carry>=1){move(-Math.floor(carry));carry%=1}
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame)
  toggle.textContent=paused||quiet?'▶':'Ⅱ'
  toggle.setAttribute('aria-label',quiet?'Stream stopped by Quiet mode':paused?'Play stream':'Pause stream')
  if(visible&&!paused&&!quiet&&!document.hidden&&!document.body.classList.contains('inTime')&&!reel.matches(':hover,:focus-within')){
   last=performance.now();frame=requestAnimationFrame(tick)
  }
 }
 toggle.onclick=()=>{if(!quiet){paused=!paused;sync()}}
 for(const event of ['pointerenter','pointerleave','focusin','focusout'])reel.addEventListener(event,()=>requestAnimationFrame(sync))
 reel.addEventListener('touchstart',()=>{paused=true;sync()},{passive:true})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(panel)
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync)
 sync()
})()
