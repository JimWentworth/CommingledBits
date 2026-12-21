window.addEventListener('load',()=>{
 if(location.hash==='#debate')document.querySelector('[data-feature=debate]').click()
})
const star=document.querySelector('#star'),portal=document.querySelector('#portal')
let timer
function cancel(){clearTimeout(timer);timer=null;star.classList.remove('held')}
function start(){
 if(timer||portal.classList.contains('open'))return
 star.classList.add('held')
 timer=setTimeout(()=>{
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
   for(let n=0;n<240;n++){
    const dot=document.createElement('i')
    dot.style.setProperty('--r',Math.random()*360+'deg')
    dot.style.animationDelay=Math.random()*.6+'s'
    portal.append(dot)
   }
   portal.classList.add('open')
   setTimeout(()=>location.assign('./#jetson'),1450)
  }else location.assign('./#jetson')
 },3000)
}
star.onpointerdown=e=>{if(e.isPrimary&&e.button===0)start()}
star.oncontextmenu=e=>e.preventDefault()
star.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)start()}}
for(const event of ['pointerleave','pointerup','pointercancel','blur','keyup'])star.addEventListener(event,cancel)
window.addEventListener('blur',cancel)
window.addEventListener('pageshow',()=>{cancel();portal.replaceChildren();portal.classList.remove('open')})

const features={
 guide:['Student AI Guidebook','https://student-ai-guidebook-jw.jimwentworth.chatgpt.site/'],
 debate:['Learning with AI','learning-debate.mp4']
}
const viewer=document.querySelector('#viewer'),screenBox=document.querySelector('#screen'),expandBtn=document.querySelector('#expand'),buttons=document.querySelectorAll('[data-feature]')
let current
function resizeMedia(large){
 viewer.classList.toggle('large',large)
 expandBtn.textContent=large?'Reduce':'Expand'
 expandBtn.setAttribute('aria-pressed',large)
 document.querySelectorAll('header,main section,aside,footer,.intro').forEach(el=>el.inert=large)
}
function clearScreen(){
 const video=screenBox.querySelector('video')
 if(video){video.pause();video.removeAttribute('src');video.load()}
 screenBox.replaceChildren()
}
function closeMedia(){
 resizeMedia(false)
 clearScreen()
 viewer.hidden=true
 viewer.parentElement.classList.remove('showing')
 current?.setAttribute('aria-pressed','false')
 current?.focus({preventScroll:true})
 current=null
}
buttons.forEach(button=>button.onclick=()=>{
 if(current===button)return closeMedia()
 current?.setAttribute('aria-pressed','false')
 current=button
 button.setAttribute('aria-pressed','true')
 const key=button.dataset.feature,[name,url]=features[key]
 document.querySelector('#mediaName').textContent=name
 clearScreen()
 const player=document.createElement(key==='guide'?'iframe':'video')
 player.title=name
 if(key==='guide'){
  player.allow='fullscreen; picture-in-picture'
  player.allowFullscreen=true
 }else{
  player.controls=true
  player.playsInline=true
  player.setAttribute('aria-label',name)
 }
 if(key!=='debate')player.src=url
 viewer.classList.toggle('guide',key==='guide')
 viewer.hidden=false;window.folioStamp('feature');
 viewer.parentElement.classList.add('showing')
 screenBox.append(player)
 if(key==='debate')import('./video-parts.js').then(m=>m.playParts(player,url))
 if(matchMedia('(max-width:700px)').matches)viewer.scrollIntoView({block:'nearest'})
})
expandBtn.onclick=()=>resizeMedia(!viewer.classList.contains('large'))
document.querySelector('#restore').onclick=closeMedia
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&current){
  if(viewer.classList.contains('large'))resizeMedia(false)
  else closeMedia()
 }
})
