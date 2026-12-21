;(()=>{
const host=document.createElement('section')
host.id='holoDeck'
host.setAttribute('aria-label','Digital Visualizer')
document.querySelector('#drift').after(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<link rel="stylesheet" href="holodeck.css"><div class="unit">
<header><h2>Digital Visualizer</h2><label class="zoom">−<input type="range" min="0" max="100" value="0" aria-label="Zoom front artifact" title="Zoom front artifact · Slide left to resume">+</label><button id="expand">⛶ Expand</button></header>
<div class="layout"><nav aria-label="Simulation programs"><small>Programs</small></nav>
<div class="stage"><canvas aria-label="Rotating hologram. Drag horizontally or use arrow keys to rotate." tabindex="0"></canvas><div id="files"></div><small id="read"></small><div class="tools"><button id="pause"></button><button id="scan">Scan</button></div></div>
</div>
<footer><i></i><small>Drag to rotate · Select a file to open</small></footer></div><dialog aria-label="Digital Visualizer"></dialog>`
const q=s=>root.querySelector(s),unit=q('.unit'),dlg=q('dialog'),stage=q('.stage'),cv=q('canvas'),g=cv.getContext('2d'),nav=q('nav')
const programs=[
 ['Terrain','Field surveys','#67f6ff',[['Colorado: Then and Now','colorado-mov'],['Illinois Campus Flythrough','1lY4b_H66H7uB81mSdal3Jjr79Nxi12k0'],['The Future We Bargain For','the-future-we-bargain-for.html']]],
 ['Neural','Inside the brain','#c6a2ff',[['Learning brain map','learning-brain/site/map/'],['Making memories','site/hippocampus/'],['From Impulse to Idea','Thought-to-Idea.html']]],
 ['Geometry','Visual experiments','#ffb569',[['Shape Movie','/shape-movie/'],['History of Color in Art','/history-movi'],['Mastering the Light','/slr-movie/']]]
]
const extras=[['portfolio/MUME-source/','vr.illinois.edu/','Concept_Map_final.html','channelid/103591181','atomstobits.html'],['reflective-brain.html','site/lb02/','site/lb01/','site/lb09/','site/lb15/'],['color_mixing_lab.html','viscom_concepts.html','image-reference-generation.html','color_fill_in_blank.html','site/p06/']]
const {sin,cos,exp,PI}=Math,TAU=2*PI
let active=0,angle=.37,clock=0,sweep=0,paused=quiet,drag,frame,last=0,visible=false,grid=[],audio
function tone(){
 if(quiet||!window.AudioContext)return
 try{
 audio??=new AudioContext();audio.resume().catch(()=>{})
 const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime
 o.frequency.setValueAtTime(280+active*80,t);o.frequency.exponentialRampToValueAtTime(800+active*90,t+.14)
 v.gain.setValueAtTime(.032,t);v.gain.exponentialRampToValueAtTime(.0001,t+.3)
 o.connect(v);v.connect(audio.destination);o.start();o.stop(t+.32)
 }catch{}
}
function mesh(n){
 const a=[],rows=[39,32,19][n],cols=[42,60,112][n]
 for(let j=0;j<=rows;j++){
 const line=[]
 for(let i=0;i<=cols;i++){
 const u=i/cols,v=j/rows,x=u*2-1,z=v*2-1,p=u*TAU,t=v*TAU
 if(n===0){
 const hill=(a,b,r)=>exp(-r*((x-a)**2+(z-b)**2))
 const h=.92*hill(-.22,-.22,6)+.63*hill(.46,.16,11)+.45*hill(-.56,.42,16)
 line.push([x,.02+h*(.84+.16*sin(14*x+7*z)+.095*cos(20*z-12*x)+.055*sin(30*x+29*z)),z])
 }else if(n===1){
 const lat=(v-.5)*PI,r=cos(lat),fold=1+.057*sin(12*p+3*sin(7*lat))+.05*cos(17*lat+2*cos(6*p))
 line.push([.89*r*cos(p)*fold,.69+.62*sin(lat)*fold-.09*exp(-80*(r*sin(p))**2),.75*r*sin(p)*fold])
 }else{
 const r=.6+.26*cos(3*p)+.15*cos(t)
 line.push([r*cos(2*p),.65+.36*sin(3*p)+.15*sin(t),r*sin(2*p)])
 }
 }
 a.push(line)
 }
 return a
}
const expandedKeys=[
 ['GenAI/Demos/info.html','posts/conceptual-atlas.html','23_concept_map_builder.html','demos/chemterms.html'],
 ['site/lb08/','site/lb07/','site/lb13/','site/lb11/'],
 ['site/p08/','site/p12/','viscom_game.html','visual_jeopardy.html']
]
function makeLink([label,key]){
 const item=journalFlight.find(f=>f[1].includes(key))
 const a=document.createElement('a')
 a.href=item[1];a.target='_blank';a.rel='noopener'
 a.innerHTML='<img alt=""><b></b><span>↗</span>'
 a.firstChild.onload=start; a.firstChild.src='previews/'+item[2];a.title=a.querySelector('b').textContent=label||item[0]
 return a
}
const slider=q('.zoom input')
let zoom=0
function setZoom(value){
 slider.removeAttribute("aria-valuetext")
 slider.value=value
 zoom=value/100
 if(zoom)stage.querySelector('.sample')?.remove()
 q('#pause').textContent=zoom?'Reset zoom':paused?'▶ Rotate':'Ⅱ Pause'
 start()
}
slider.oninput=()=>setZoom(+slider.value)
slider.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'&&zoom){e.preventDefault();setZoom(0)}}
function render(){
 const w=cv.clientWidth,h=cv.clientHeight
 if(!w||!h)return
 const d=Math.min(devicePixelRatio,1.6)
 if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 const tint=programs[active][2],cx=w*.5,cy=h*.74,s=Math.min(w*.32,h*.44),c=cos(angle),b=sin(angle)
 const path=(pts,color,width=1)=>{g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.strokeStyle=color;g.lineWidth=width;g.stroke()}
 const glow=g.createRadialGradient(cx,cy,0,cx,cy,s*1.7)
 glow.addColorStop(0,tint+'44');glow.addColorStop(1,tint+'00');g.fillStyle=glow;g.fillRect(0,0,w,h)
 const hz=h*.43
 for(let i=-16;i<=16;i++)path([[cx+i*w*.023,hz],[cx+i*w*.17,h]],'#998de537')
 for(let i=0;i<17;i++){let y=hz+(h-hz)*(i/17)**2;path([[0,y],[w,y]],'#998de535')}
 for(let i=0;i<75;i++){g.fillStyle=tint+'88';g.fillRect((i*17.348%1)*w,(1-(i*.373+clock*.025)%1)*h,1.2,1.2)}
 for(const [r,alpha] of [[1.42,'44'],[1.3,'bb'],[1.24,'66'],[1.16,'88']]){
 g.beginPath();g.ellipse(cx,cy+8,s*r,s*r*.267,0,0,TAU);g.strokeStyle=tint+alpha;g.lineWidth=1.3;g.stroke()
 }
 g.save();g.translate(cx,cy+8);g.scale(1,.267);g.rotate(angle*1.7);g.setLineDash([s*.14,s*.052]);g.beginPath();g.arc(0,0,s*1.35,0,TAU);g.lineWidth=4;g.strokeStyle=tint+'ba';g.stroke();g.restore()
 const holder=q('#files'),files=holder.children
 const wide=dlg.open&&w>=650&&h>=380
 if(wide&&files.length===8)holder.append(...expandedKeys[active].map(key=>makeLink([null,key])))
 if(!wide)while(files.length>8)holder.lastChild.remove()
 const r=wide?Math.min(2.55,w*.425/s):Math.min(1.93,w*.413/s)
 const front=((Math.round((PI/2-angle)*8/TAU)%8)+8)%8
 for(let i=0;i<files.length;i++){
 const inner=i>=8,link=files[i],phase=inner?-angle*.81+i*TAU/4:angle+i*TAU/8,depth=sin(phase)
 const x=cx+r*s*cos(phase)*(inner?.51:1),y=cy-s*.65+depth*s*(inner?.35:wide?.74:.58)
 link.style.width=(wide?Math.min(98,s*.32,w*.097)*(inner?.85:1):Math.min(82,s*.48,w*.115))+'px'
 link.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) scale('+(1+.17*depth)+')'
 link.style.setProperty('--depth',.82+.18*depth)
 link.style.zIndex=String(Math.round(12+depth*10))
 const focus=zoom>0&&i===front
 link.classList.toggle('magnified',focus)
 if(focus){
 const width=parseFloat(link.style.width)*(1+.17*depth)
 link.style.width=width+(Math.min(w*.85,(h-100)*1.65)-width)*zoom+'px'
 link.style.transform='translate('+(x+(cx-x)*zoom)+'px,'+(y+(h*.52-y)*zoom)+'px) translate(-50%,-50%)'
 link.style.zIndex=28
 slider.setAttribute('aria-valuetext',slider.value+'% '+link.title)
 }else if(zoom)link.style.setProperty('--depth',(.82+.18*depth)*(1-.7*zoom))

 }
 let prev
 grid.forEach((row,j)=>{
 const pts=row.map(([x,y,z])=>{
 const depth=z*c+x*b,scale=s*4/(4-depth*.48)
 return [cx+(x*c-z*b)*scale,cy+(.27*depth-y*.94)*scale-7]
 })
 path(pts,tint+(active===2?'47':'70'),.85)
 if(prev){
 g.beginPath()
 pts.forEach(([x,y],i)=>{g.moveTo(x,y);g.lineTo(...prev[i])})
 g.strokeStyle=tint+'47';g.lineWidth=.8;g.stroke()
 }
 pts.forEach(([x,y],i)=>{
 const hot=Math.abs(y/h-sweep)<.028
 if(hot||((i*17+j*11)%29===0)){
 g.fillStyle=hot?'#fff':tint
 const r=hot?2.4:1.7+sin(clock*3+i)*.7
 g.fillRect(x-r/2,y-r/2,r,r)
 }
 })
 prev=pts
 })

 if(sweep>0&&sweep<1){
 const y=h*sweep
 const f=g.createLinearGradient(0,y-32,0,y);f.addColorStop(0,tint+'00');f.addColorStop(1,tint+'42');g.fillStyle=f;g.fillRect(0,y-32,w,32);path([[0,y],[w,y]],tint)
 }
}
function tick(now){
 frame=null
 if(!(visible||dlg.open)||document.hidden)return
 const dt=Math.min(.05,(now-last)/1000);last=now
 if(!zoom&&!paused&&!drag&&!q("#files a:is(:hover,:focus-visible)")){angle+=dt*.23;clock+=dt}
 if(sweep>0){sweep+=dt*.59;if(sweep>=1)sweep=0}
 render()
 if((!zoom&&!paused)||sweep)start()
}
function start(){if(frame==null)frame=requestAnimationFrame(tick)}
function select(n,play=true){
 const [name,title,color,links]=programs[n]
 stage.querySelector('.sample')?.remove();active=n;grid=mesh(n);angle=n===1?.94:.37
 unit.style.setProperty('--light',color)
 nav.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',n===i))
 setZoom(0);sample=0
 q('#read').textContent='◉  '+name+'   //   3D'
 q('#files').setAttribute('aria-label',title)
 q('#files').replaceChildren(...[...links,...extras[n].map(key=>[null,key])].map(makeLink))
 if(play){tone();sweep=quiet?0:.01}
 start()
}
programs.forEach(([name,,color],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<small>0'+(i+1)+'</small>'+name
 btn.style.setProperty('--tab',color);btn.onclick=()=>select(i);nav.append(btn)
})
function pause(v){paused=v;q('#pause').textContent=zoom?'Reset zoom':v?'▶ Rotate':'Ⅱ Pause';start()}
q('#pause').onclick=()=>zoom?setZoom(0):pause(!paused)
let sample=0
q('#scan').onclick=()=>{
 setZoom(0)
 tone();sweep=quiet||reduce.matches?0:.001;start()
 stage.querySelector('.sample')?.remove()
 const panel=document.createElement('div'),close=document.createElement('button')
 panel.className='sample';close.textContent='✕';close.setAttribute('aria-label','Dismiss scan')
 const link=q('#files').children[sample++%q("#files").children.length].cloneNode(true)
 link.removeAttribute("style")
 close.onclick=()=>{panel.remove();q('#scan').focus({preventScroll:true})}
 panel.append(link,close);stage.append(panel)
 if(!quiet)panel.animate([{opacity:0,clipPath:'inset(0 0 100%)'},{opacity:1,clipPath:'inset(0)'}],600)
 link.focus({preventScroll:true})
}
cv.onpointerdown=e=>{if(zoom||!e.isPrimary)return;cv.setPointerCapture(e.pointerId);drag={x:e.clientX,angle}}
cv.onpointermove=e=>{if(drag){angle=drag.angle+(e.clientX-drag.x)*.011;start()}}
cv.onpointercancel=cv.onlostpointercapture=cv.onpointerup=()=>drag=null
cv.onkeydown=e=>{if(zoom)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.2:.2;start()}}
const expand=q('#expand')
expand.onclick=()=>{
 if(dlg.open){dlg.close();return}
 dlg.append(unit);dlg.showModal();window.folioStamp('vis');expand.textContent='✕ Exit';expand.focus();start()
}
dlg.onclose=()=>{root.insertBefore(unit,dlg);expand.textContent='⛶ Expand';expand.focus({preventScroll:true});start()}
dlg.onkeydown=e=>e.stopPropagation()
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()}).observe(host)
new ResizeObserver(start).observe(stage)
new MutationObserver(()=>{if(quiet)pause(true);if(dlg.open&&!host.offsetWidth)dlg.close()}).observe(document.body,{attributes:true,attributeFilter:['class']})
pause(quiet);select(0,false)
})()
