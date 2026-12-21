;(()=>{
const key=document.createElement('button')
key.id='slideKey'
key.title='Slide Table'
key.setAttribute('aria-label',key.title)
key.innerHTML='<svg width="27" height="27" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 9H10L12 5H20L22 9H30V26H2Z"/><circle cx="16" cy="17" r="6"/><path d="M5 6h4M24 13h3"/></svg>'
document.querySelector('.radarShortcuts').append(key)
const host=document.createElement('div')
document.body.append(host)
const ui=host.attachShadow({mode:'open'}),q=s=>ui.querySelector(s)
ui.innerHTML=`<link rel="stylesheet" href="slides.css"><dialog aria-label="Slide Table">
<header><h1>Slide Table</h1><small>35 MM　/　PROJECTS</small><label>☼ <input type="range" aria-label="Backlight" min="40" max="115" value="100"></label><button aria-label="Close slide table">×</button></header>
<main></main><footer>Lift a slide to inspect it <span>JETSON　/　12 EXP.</span></footer>
<dialog aria-label="Slide viewer"><header><button aria-label="Previous slide">‹</button><output></output><button aria-label="Next slide">›</button><button aria-label="Return to table">×</button></header><img alt=""><article><h2></h2><p></p><a target="_blank" rel="noopener">Open artifact ↗</a><a target="_blank" rel="noopener">Project page ↗</a></article></dialog></dialog>`
const table=q('dialog'),viewer=q('dialog dialog'),tray=q('main'),projects=synapseData.slice(0,12)
const slides=[98,138,31,68,11,47,81,201,null,203,1,88].map((id,i)=>id?synapseData[12].find(f=>f[2]==='previews/gallery/'+id+'.jpg'&&f[3].includes(i)):['OLLI slide montage',root+'thumbnails/olli-spring-2027-montage.webp','olli-slide.webp'])
const num=i=>String(i+1).padStart(2,'0')
let index=0
function lift(i){
 index=(i+slides.length)%slides.length
 const [name,desc,path]=projects[index],[title,url,img]=slides[index]
 q('output').textContent='FRAME '+num(index)+' / 12'
 viewer.querySelector('img').src=img;viewer.querySelector('img').alt=title
 q('h2').textContent=name;q('p').textContent=desc
 q('a').href=url;q('a+a').href=root+'projects/'+path
 if(!viewer.open)viewer.showModal()
 viewer.scrollTop=0
}
slides.forEach((slide,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<small>▲　CITL　 •　 35<span>'+num(i)+'</span></small><img alt=""><strong></strong>'
 b.querySelector('strong').textContent=projects[i][0]
 b.style.setProperty('--turn',[1,-1.6,.6,-.7,-1,1.4,-.6,1.8,.5,-1.4,1,-.6][i]+'deg')
 b.onclick=()=>lift(i)
 tray.append(b)
})
key.onclick=e=>{
 e.stopPropagation()
 Array.from(tray.children).forEach((b,i)=>b.querySelector('img').src=slides[i][2])
 table.showModal();window.recordRoom?.('slideKey')
}
const light=q('input')
light.oninput=()=>tray.style.filter='brightness('+light.value+'%)'
light.onchange=()=>{
 if(light.value!==light.min)return
 window.openCombination(()=>{
  light.value=100;light.oninput();light.focus()
 },()=>table.close())
}
q('header button').onclick=()=>table.close()
const [prev,next,back]=viewer.querySelectorAll('button')
prev.onclick=()=>lift(index-1);next.onclick=()=>lift(index+1);back.onclick=()=>viewer.close()
viewer.onclose=()=>tray.children[index].focus()
table.onkeydown=e=>{
 e.stopPropagation()
 if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();lift(index+(e.key==='ArrowLeft'?-1:1))}
}
viewer.querySelectorAll('a').forEach(a=>a.onclick=()=>window.travelStamp?.(index))
})()
