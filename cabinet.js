;(()=>{
const key=document.createElement('button')
key.id='cabinetKey';key.title='Curiosity Cabinet'
key.setAttribute('aria-label',key.title)
key.innerHTML='<svg width="27" height="27" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><circle cx="22" cy="10" r="7"/><circle cx="23" cy="9" r="2"/><path d="M17 15 4 28m2-2 3 3m1-7 4 4M14 15l3 3"/></svg>'
document.querySelector('.radarShortcuts').append(key)
const items=[
['Light','slr-movie/','What happens to a photograph when you change the light reaching the film?'],
['Pigment','color_mixing_lab.html','Try mixing the same two colors with light and with pigment.'],
['Motion','shape-movie/','How much can a simple shape say when it starts moving?'],
['Time','colorado-movie/','Look for a landmark that survives the years between two photographs.'],
['Impulse','Thought-to-Idea.html','Two models received the same animation prompt. Where do their visions of a thought diverge?'],
['Matter','atomstobits.html','What changes when a physical object becomes a string of bits?'],
['Mirage','site/p01/','How much of what you see is a prediction?'],
['Echo','site/p08/','Can an expectation change the sound you hear?'],
['Place','site/lb08/','Choose a familiar room. Where would you put an idea you want to remember?'],
['Gesture','site/w11/','What can your hands explain before you find the words?'],
['Pattern','viscom_game.html','Test your eye for the principles behind a composition.'],
['Trick','site/h08/','A familiar page can feel like knowledge. Can you recall it with the book closed?']
]
const host=document.createElement('div')
document.body.append(host)
const root=host.attachShadow({mode:'open'}),q=s=>root.querySelector(s)
root.innerHTML=`<link rel="stylesheet" href="cabinet.css"><dialog aria-labelledby="name"><header><h2 id="name">Curiosity Cabinet</h2><button class="exit" aria-label="Close cabinet">×</button></header><div class="scene"><div class="light"></div></div><footer>Choose a drawer <output>0 / 12 explored</output></footer>
<dialog class="card" aria-labelledby="title"><button class="back" aria-label="Close drawer">×</button><small></small><h3 id="title"></h3><p></p><a target="_blank" rel="noopener"><img alt=""><b>Open artifact ↗</b></a></dialog></dialog>`
const room=q('dialog'),card=q('.card'),scene=q('.scene'),seen=new Set()
let active,pendingStudy=false
const progress='jetson.cabinet.drawers.v1'
let day=new Date().toDateString(),midnightTimer
function restoreToday(){
 let saved
 try{saved=JSON.parse(localStorage.getItem(progress))}catch{return}
 seen.clear()
 if(saved?.day===day&&Array.isArray(saved.drawers)){
  for(const n of saved.drawers)if(Number.isInteger(n)&&n>=0&&n<items.length)seen.add(n)
 }else if(saved)try{localStorage.removeItem(progress)}catch{}
}
restoreToday()
function checkDay(){
 const now=new Date()
 if(day!==now.toDateString()){
  day=now.toDateString()
  seen.clear();pendingStudy=false
  restoreToday()
  scene.querySelectorAll('.drawer').forEach((el,i)=>el.classList.toggle('seen',seen.has(i)))
  tally()
 }
 clearTimeout(midnightTimer)
 const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)
 midnightTimer=setTimeout(checkDay,Math.max(1,next-now))
}
checkDay()
window.addEventListener('pageshow',checkDay)
document.addEventListener('visibilitychange',checkDay)
const passage=document.createElement('button')
passage.className='studyKey'
passage.setAttribute('aria-label','Open the Secret Study')
passage.innerHTML='<svg viewBox="0 0 60 26" width="52" height="26" fill="none" stroke="currentColor" stroke-width="2.7"><circle cx="13" cy="13" r="10"/><circle cx="13" cy="13" r="5"/><path d="M23 13H57M48 13v7h7v-7M40 13v5"/></svg>'
const microscope=document.createElement('button')
microscope.className='shelfScope'
microscope.setAttribute('aria-label','Project microscope')
microscope.onclick=()=>document.getElementById('sxLaunch').click()
scene.append(microscope)
function tally(){
 passage.hidden=seen.size!==items.length
 q('output').textContent=seen.size+' / '+items.length+' explored'
}
tally()
passage.onclick=()=>{checkDay();if(!passage.hidden)window.enterStudy(room,scene,passage)}
window.resetCabinetDrawers=()=>{
 seen.clear()
 pendingStudy=false
 for(const drawer of scene.querySelectorAll(".drawer.seen"))drawer.classList.remove("seen")
 try{localStorage.removeItem(progress)}catch{}
 tally()
}
const specimen=document.createElement("button")
specimen.className="specimen"
specimen.setAttribute("aria-label","Butterfly · Visit the Stone Age")
specimen.innerHTML="<span></span><span></span>"
const portal=document.createElement('dialog')
portal.className='portal'
portal.setAttribute('aria-label','Traveling to the Stone Age')
portal.oncancel=e=>e.preventDefault()
root.append(portal)
specimen.onclick=e=>{
 e.stopPropagation()
 if(active?.classList.contains('open')||portal.open)return
 const land=()=>{room.close();window.cabinetToStone()}
 if(quiet||matchMedia('(prefers-reduced-motion: reduce)').matches)return land()
 const start=specimen.getBoundingClientRect()
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const disk=document.createElement('canvas'),g=disk.getContext('2d')
 if(!ctx||!g)return land()
 disk.width=disk.height=1600
 g.translate(800,800)
 const sky=g.createRadialGradient(0,0,0,0,0,800)
 ;['#ffdc93','#884424','#39203c','#07204b','#137ca8','#71f6ff'].forEach((color,i)=>sky.addColorStop(i/5,color))
 g.fillStyle=sky
 g.beginPath();g.arc(0,0,800,0,Math.PI*2);g.fill();g.clip()
 g.globalCompositeOperation='lighter'
 for(let i=0;i<520;i++){
  const a=i%8*Math.PI/4+Math.random()**2*.58
  const r0=Math.random()*.85+.01
  g.beginPath()
  for(let r=r0;r<r0+.18;r+=.003){
   const angle=a+4*Math.log(r)
   g.lineTo(800*r*Math.cos(angle),800*r*Math.sin(angle))
  }
  g.lineWidth=i%4?1.6:28*r0
  g.strokeStyle=i%4?'#fff5cc44':'#76caff0e'
  g.stroke()
 }
 portal.replaceChildren(canvas)
 portal.showModal()
 const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
 let landed=false
 const begin=performance.now()
 function frame(now){
  const t=(now-begin)/1000
  const w=innerWidth,h=innerHeight
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const p=ease(t/.98),out=ease((t-1.04)/1.12)
  const x=(start.left+start.width/2)*(1-p)+w*p/2,y=(start.top+start.height/2)*(1-p)+h*p/2
  const diag=Math.hypot(w,h),r=diag*(.014+.6*p+.18*out)
  ctx.clearRect(0,0,w,h)
  ctx.save()
  ctx.translate(x,y);ctx.rotate(-t*3.7)
  ctx.drawImage(disk,-r,-r,r*2,r*2)
  if(out>0){
   ctx.globalCompositeOperation='destination-out'
   const hole=diag*out*.59
   const fade=ctx.createRadialGradient(0,0,hole*.87,0,0,hole)
   fade.addColorStop(0,'black');fade.addColorStop(1,'transparent')
   ctx.fillStyle=fade;ctx.fillRect(-r,-r,2*r,2*r)
  }
  ctx.restore()
  if(t>=.97&&!landed){landed=true;land()}
  if(t<2.16)requestAnimationFrame(frame)
  else{portal.close();portal.replaceChildren()}
 }
 requestAnimationFrame(frame)
}
scene.append(specimen)
const fern=document.createElement('button')
fern.className='fern';fern.setAttribute('aria-label','Fern print · Painter’s Studio')
scene.append(fern)
fern.onclick=()=>{
 if(fern.disabled)return
 fern.disabled=true
 const arrive=()=>{
  fern.disabled=false
  if(!room.open)return
  window.radarDiscovery?.('atelierKey')
  window.openAtelier()
 }
 if(quiet||matchMedia('(prefers-reduced-motion:reduce)').matches)return arrive()
 const layer=document.createElement('canvas'),ctx=layer.getContext('2d')
 layer.className='fernPaint';layer.width=960;layer.height=Math.round(960*innerHeight/innerWidth)
 const art=new Image()
 art.src='atelier.webp'
 const r=fern.getBoundingClientRect(),ox=(r.x+r.width/2)*960/innerWidth,oy=(r.y+r.height/2)*layer.height/innerHeight
 room.append(layer)
 art.decode().then(()=>{
 const w=layer.width,h=layer.height,k=Math.max(w/art.width,h/art.height)
 ctx.drawImage(art,(w-art.width*k)/2,(h-art.height*k)/2,art.width*k,art.height*k)
 const pixels=ctx.getImageData(0,0,w,h).data,dots=[]
 for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){
 const i=(y*w+x)*4
 dots.push([x+Math.random()*5,y+Math.random()*5,'rgb('+pixels[i]+','+pixels[i+1]+','+pixels[i+2]+')',Math.hypot(x-ox,y-oy)/Math.hypot(w,h)*.69+Math.random()*.18])
 }
 const start=performance.now()
 function paint(now){
 if(!room.open||now-start>1350){layer.remove();arrive();return}
 const t=(now-start)/1150
 ctx.clearRect(0,0,w,h)
 for(const [x,y,color,delay] of dots){
 if(t<=delay)continue
 const size=Math.min(1,(t-delay)*5)
 ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,7*size,0,Math.PI*2);ctx.fill()
 }
 requestAnimationFrame(paint)
 }
 requestAnimationFrame(paint)
 }).catch(()=>{layer.remove();arrive()})
}
window.previewStudy=()=>{enterCabinet();window.enterStudy(room,scene,passage)}
function enterCabinet(){checkDay();
 room.classList.toggle('still',quiet);room.showModal();window.recordRoom?.('cabinetKey')
}
key.onclick=e=>{e.stopPropagation();enterCabinet()}
room.onkeydown=e=>e.stopPropagation()
q('.exit').onclick=()=>room.close()
room.onclose=()=>key.focus({preventScroll:true})
q('.back').onclick=()=>card.close()
card.onclick=e=>{const r=card.getBoundingClientRect();if(e.target===card&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))card.close()}
card.onclose=()=>{
 active.classList.remove('open');active.focus({preventScroll:true})
 if(pendingStudy&&room.open){pendingStudy=false;passage.click()}
}
items.forEach(([label,slug,clue],i)=>{
 const [title,url,pic]=journalFlight.find(f=>f[1].includes(slug))
 const b=document.createElement('button'),x=142+i%4*141,y=119+Math.floor(i/4)*91
 b.className='drawer';b.style.cssText='left:'+x/8.4+'%;top:'+y/4.73+'%;background-position:'+x/704*100+'% '+y/386*100+'%'
 b.style.setProperty('--x',((x/8.4)*1.43-21.5)+'%');b.style.setProperty('--y',((y/4.73)*1.43-21.5)+'%');b.innerHTML='<span>'+label+'</span>'
 b.setAttribute('aria-label','Drawer '+(i+1)+' · '+label)
 if(seen.has(i))b.classList.add("seen")
 scene.append(b)
 if(label==='Mirage'){
  b.classList.add('keyDrawer')
  passage.style.setProperty('--left',x/8.4+'%')
  passage.style.setProperty('--top',y/4.73+'%')
  passage.style.setProperty('--x',b.style.getPropertyValue('--x'))
  passage.style.setProperty('--y',b.style.getPropertyValue('--y'))
  scene.append(passage)
 }
 b.onclick=()=>{
 if(active?.classList.contains('open'))return
 active=b;b.classList.add('open')
 q('small').textContent='Nº '+String(i+1).padStart(2,'0')+'   /   '+label
 q('h3').textContent=title;q('p').textContent=clue;q('a').href=url;q('img').src='previews/'+pic
 setTimeout(()=>{
 if(!room.open){b.classList.remove('open');return}
 checkDay()
 pendingStudy=!seen.has(i)&&seen.size===items.length-1
 seen.add(i);b.classList.add('seen');tally()
 try{localStorage.setItem(progress,JSON.stringify({day,drawers:[...seen]}))}catch{}
 card.showModal()
 if(!quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const box=b.getBoundingClientRect()
 card.animate([{opacity:0,transform:'translate('+(box.left+box.width/2-innerWidth/2)+'px,'+(box.top-innerHeight/2)+'px) scale(.2) rotate(-5deg)'},{opacity:1,transform:'none'}],330)
 }
 },quiet?0:300)
 }
})
for(let i=0;i<35;i++){
 const d=document.createElement('i')
 d.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*15+'s'
 scene.append(d)
}
})()
