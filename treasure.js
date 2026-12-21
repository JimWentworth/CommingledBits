window.treasureDive=({projects,sets,titles,routes})=>{
const host=document.createElement('section')
host.id='treasureDive'
host.setAttribute('aria-label','Treasure Dive')
document.querySelector('#drift').after(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<link rel="stylesheet" href="treasure.css"><div class="shell">
<header><div><h2>Treasure Dive</h2>Match a pair to dive. Pop bubbles for 1,000 points to reach Atlantis. Watch the colors. Some cost points or oxygen.</div></header>
<div class="reef"><div class="bubbles"></div><div id="board"></div><button type="button" class="crab" aria-label="Take a dive!" title="Take a dive!" aria-haspopup="dialog"><b>🦀</b></button><a class="oct" target="_blank" rel="noopener"><i aria-hidden="true">🐙</i><span><img alt=""><b></b></span></a></div>
<footer><span role="status"></span><button id="chart" hidden>✦ Take a dive!</button></footer>
</div><dialog id="map" aria-label="Sunlit Lagoon"><canvas aria-hidden="true"></canvas><svg class="visor" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
<defs><path id="rim" d="M500 34 C675 26 845 -12 927 70 C985 128 990 261 970 385 Q945 540 796 560 Q635 586 575 517 C548 481 540 432 500 432 C460 432 452 481 425 517 Q365 586 204 560 Q55 540 30 385 C10 261 15 128 73 70 C155 -12 325 26 500 34Z"/>
<mask id="outside"><rect width="1000" height="600" fill="white"/><use href="#rim" fill="black"/></mask>
<linearGradient id="seal" x2="0" y2="1"><stop stop-color="#051620"/><stop offset=".5" stop-color="#010d16"/><stop offset="1" stop-color="#03111a"/></linearGradient></defs>
<rect width="1000" height="600" mask="url(#outside)" fill="url(#seal)"/>
<g fill="none"><use href="#rim" stroke="#00141e" stroke-width="22" opacity=".42"/><use href="#rim" stroke="#87dbdb" stroke-width="11"/><use href="#rim" stroke="#184456" stroke-width="9"/><use href="#rim" stroke="#041825" stroke-width="6"/>
<path d="M58 167 Q74 68 179 51 M650 49 Q855 22 910 90" stroke="#caffff" stroke-width="5" opacity=".36" stroke-linecap="round"/></g></svg><div class="lagHead"><div id="air"><b>O₂</b><progress aria-label="Oxygen remaining" max="100" value="100"></progress><span>100%</span></div><div id="goal"><b>Atlantis</b><progress aria-label="Atlantis points" max="1000" value="0"></progress><span id="points" aria-live="polite"></span></div></div>
<div id="orbs"></div><div class="lagFoot"><button id="back">✕ Return to chests</button></div></dialog>
<dialog id="city" aria-label="The Lost City of Atlantis"><div id="lights" aria-hidden="true"></div>
<div id="cityHead"><div><small>THE LOST CITY OF</small><h2>Atlantis</h2></div></div>
<button class="portalJelly" id="homeJelly" aria-label="Return to Undersea"></button>
<button class="portalJelly" id="roamJelly" aria-label="Travel to a random world"></button>
<canvas id="medusae" aria-hidden="true"></canvas>
<div id="sites">
<button hidden id="iris" aria-label="Media Vault"><svg viewBox="0 0 48 42" aria-hidden="true" fill="#c6a66b" stroke="#45321d" stroke-width="1.4">
 <path d="M19 30l-6 10h4l5-8 5 8h4l-6-10M32 21l10-5v16l-10-5z"/>
 <rect x="6" y="17" width="28" height="15" rx="3"/>
 <path d="M10 22h11m-11 4h8" stroke-width="2"/>
 <circle cx="28" cy="24" r="2.5" fill="#fff2bf"/>
 <g fill="#362f25" stroke="#dfbb78" stroke-width="3.5" stroke-dasharray="4 2">
 <circle cx="12" cy="10" r="7"/><circle cx="29" cy="10" r="7"/></g>
 <g fill="#ffe0a2"><circle cx="12" cy="10" r="2.4"/><circle cx="29" cy="10" r="2.4"/></g>
 <path class="lens" d="M43 18v12" stroke="#fff5c2" stroke-width="3"/>
</svg></button>
<button id="observatory" aria-label="Observatory"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#93eaff" d="M11 11L24 21 37 11 27 24 37 37 24 27 11 37 21 24Z"/><path fill="white" d="M24 0L27 21 48 24 27 27 24 48 21 27 0 24 21 21Z"/></svg></button>
<button id="museum" aria-label="Museum"><svg viewBox="0 0 32 54" aria-hidden="true"><path fill="#713709" stroke="#ffca66" d="M3 28H29L20 37 16 53 12 37Z"/><g class="flame"><path fill="#ff880d" d="M9 28Q1 22 11 11L12 18Q20 8 15 0Q34 17 23 28Z"/><path fill="#fffac7" d="M12 28Q9 23 17 13Q16 18 21 21L20 28Z"/></g></svg></button>
<button id="conservatory" aria-label="Aquarium"><svg viewBox="0 0 44 44" aria-hidden="true" fill="#83ffcf" stroke="#e0ffec"><path d="M22 36Q2 32 3 13Q20 17 22 36M22 36Q42 32 41 13Q24 17 22 36"/><path fill="#fff7ac" d="M22 28Q11 16 22 2Q33 16 22 28"/></svg></button>
</div>
<dialog id="vault" aria-label="Underwater Media Vault">
<canvas id="equipment" width="1672" height="941" aria-hidden="true"></canvas>
<div id="tvCase"><div id="tvGlass"></div><button id="tvDial" aria-label="Switch vintage television on or off" aria-pressed="false"></button></div>
<button id="deck" aria-label="Toggle Spotify tape deck" aria-pressed="false"></button>
<button id="astrolabe" aria-label="Open the sea chart"></button>
<button id="goldCoral" aria-label="Return to Atlantis"></button>
<section><small>IV  /  ATLANTIS</small><strong>Media Vault</strong>
<div id="relic"><div id="filmSlot"></div><a target="_blank" rel="noopener noreferrer">Open playlist on YouTube ↗</a></div>
<div id="tape"><div id="tapeSlot"></div><a target="_blank" rel="noopener noreferrer"></a></div><output></output></section><nav aria-label="Media collections and browsing"></nav></dialog>
<dialog id="seaChart" aria-label="Chart of the Six Realms">
<div id="chartPaper"><h2>Chart of the Six Realms</h2>
<button id="rose" aria-label="Return to Media Vault"></button>
<button data-port="future" style="left:20%">Jetson 3030</button>
<button data-port="bridge" style="left:48%">Star Trek</button>
<button data-port="stone" style="left:76%">Stone Age</button>
<button data-port="jungle:future" style="left:20%">Canopy 04</button>
<button data-port="ocean:future" style="left:49%">Nautilus</button>
<button data-port="corsa" style="left:76%">Corsa</button>
</div></dialog>
<dialog id="sanctum" aria-labelledby="roomName"><div id="field"></div><div class="roomTop"><button class="domeExit" id="museumStar" aria-label="Visit the Museum"></button><button class="domeExit" id="meridianStar" aria-label="Travel to Meridian 07"></button><small id="temple"></small><h2 id="roomName"></h2><div id="growth"></div></div><div id="specimen"></div></dialog>
<dialog id="hall" aria-labelledby="collectionTitle">
<button class="wallLamp" id="returnCity" aria-label="Return to Atlantis"></button><button class="wallLamp" id="toReef" aria-label="Visit the Aquarium"></button><div class="rotunda"><div class="galleryWall"><div id="exhibitTitle" class="galleryTitle"><small>MUSEUM　 /　 EXHIBITION 01</small><h3 id="collectionTitle">Portraits of Pierrot</h3></div>
<div id="shelves" class="frames"></div></div></div>
<nav><button id="west" aria-label="Previous wall">‹</button><span id="wallTitle" aria-live="polite"></span><button id="east" aria-label="Next wall">›</button></nav>
<dialog id="painting" aria-label="Enlarged artwork"><button id="shrink">× Gallery</button><img><nav><button id="prevArt" aria-label="Previous artwork">‹</button><span id="plateNumber" aria-live="polite"></span><button id="nextArt" aria-label="Next artwork">›</button></nav></dialog>
</dialog></dialog>`
const q=s=>root.querySelector(s),board=q('#board'),map=q('#map'),chart=q('#chart'),reef=q('.reef'),status=q('footer span')
const mix=arr=>{const a=[...arr];for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

let first,miss,count,sound
function chime(win){
 if(quiet||!window.AudioContext)return
 try{
 sound??=new AudioContext()
 sound.resume().catch(()=>{})
 ;(win?[660,830,990,1320]:[460,925,1390]).forEach((hz,i)=>{
 const o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime+i*(win?.105:.012)
 o.frequency.value=hz;g.gain.setValueAtTime(.04/(1+i),t);g.gain.exponentialRampToValueAtTime(.0001,t+.32)
 o.connect(g);g.connect(sound.destination);o.start(t);o.stop(t+.33)
 })
 }catch{}
}
const pool=sets.flatMap((row,c)=>row.map(([,url,img],n)=>({url,img,title:titles[c][n],project:projects[n%4]})))
let frame,end,score,playing=false
const orbs=q('#orbs'),city=q('#city'),hall=q('#hall')
try{localStorage.removeItem('jetson.atlantis.v1')}catch{}
const wings=['After the show','Ink and shadow','Fragments of colour','Carved faces','Under the big top','Other worlds']
const descriptions=['A single painted eye in profile','A clown resting on folded arms','A downcast face in warm light','A brushwork portrait in black ink','Delicate white lines on black','A stencilled face against rust','A portrait dissolving into squares','A stained-glass clown','A face in a field of coloured fragments','A sand relief with a ruffled collar','An ice-blue sculpture','A wooden relief in a square frame','A rainbow wig against cyan','A patchwork costume and balloons','Balloons beneath a dark sky','A coastal scene in the style of a woodblock print','A spiral of coloured lights','A profile stretched into streaks of light']
wings.push('Marquee lights','Sketchbook','Paint and mist','Unexpected surfaces','Old stories','Last act')
descriptions.push('The Melancholy Clown in marquee lights','A vivid circus poster','A red-nosed clown holding an envelope',
 'A face in delicate pencil lines','A portrait on a spiral notebook','A face in bold ink strokes',
 'A clown with rainbow curls','A face in broken strokes of paint','A pale blue portrait in mist',
 'A carved puppet with a bow','A face in green glass','A chalk clown on paving stones',
 'An illustrated antique book','A figure beneath a Gothic arch','A woodcut portrait',
 'A seated clown surrounded by toys','A small clown with oversized shoes','A profile against burnt orange')
let rotation=0
const wall=q('#shelves'),viewer=q('#painting')
let page=0,piece=0
const rotunda=q('.rotunda'),face=q('.galleryWall')
let turning=[]
function settle(){
 hall.classList.remove("panning")
 for(const anim of turning)anim.cancel()
 turning=[]
 rotunda.querySelector('[inert]')?.remove()
}
function turn(dir){
 rotation+=dir
 const next=Math.floor(Math.abs(rotation)/6)%2*6+(rotation%6+6)%6
 settle()
 if(quiet||reduce.matches){exhibit(next);return}
 hall.classList.add("panning")
 const old=face.cloneNode(true)
 old.inert=true
 old.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 rotunda.append(old)
 exhibit(next)
 // Adjacent faces of a hexagonal room share an edge as the camera pans.
 const depth=rotunda.clientWidth*Math.sqrt(3)/2
 rotunda.style.perspective=depth+'px'
 const pose=angle=>'translateZ('+depth+'px) rotateY('+angle+'deg) translateZ(-'+depth+'px)'
 const options={duration:620,easing:'cubic-bezier(.42,.02,.22,1)',fill:'both'}
 turning=[old.animate([{transform:pose(0)},{transform:pose(dir*60)}],options),
          face.animate([{transform:pose(-dir*60)},{transform:pose(0)}],options)]
 turning[1].onfinish=settle
}
function exhibit(n){
 page=(n+wings.length)%wings.length
 q('#wallTitle').textContent='0'+(page%6+1)+' / 06'+'　'+wings[page]
 q('#exhibitTitle small').textContent='MUSEUM　 /　 EXHIBITION 0'+(1+Math.floor(page/6))
 wall.replaceChildren()
 for(let i=page*3;i<page*3+3;i++){
  const b=document.createElement('button')
  b.innerHTML='<img><span></span>'
  b.firstChild.alt=descriptions[i];b.firstChild.src='exhibits/'+i+'.webp'
  b.lastChild.textContent='Nº '+String(i+1).padStart(2,'0')
  b.onclick=()=>enlarge(i)
  wall.append(b)
 }
}
function enlarge(n){
 piece=(n+descriptions.length)%descriptions.length
 const image=q('#painting img')
 image.src='exhibits/'+piece+'.webp';image.alt=descriptions[piece]
 q('#plateNumber').textContent='Portraits of Pierrot　·　'+(piece+1)+' / '+descriptions.length
 if(!viewer.open)viewer.showModal()
}
viewer.onclose=()=>{
 if(!hall.open)return
 if(page!==Math.floor(piece/3)){rotation=Math.floor(piece/3);exhibit(rotation)}
 wall.children[piece%3].focus()
}
q('#shrink').onclick=()=>viewer.close()
q('#prevArt').onclick=()=>enlarge(piece-1)
q('#nextArt').onclick=()=>enlarge(piece+1)
q('#west').onclick=()=>turn(-1)
q('#east').onclick=()=>turn(1)
const room=q('#sanctum'),field=q('#field'),plate=q('#specimen')
const visited=new Set()
const experiments=[
 [
  "Three Revolutions",
  "revolutions"
 ],
 [
  "UIUC GenAI Workshop",
  "uiuc-workshop"
 ],
 [
  "The AI Energy Nexus",
  "energy-nexus"
 ],
 [
  "Synthetic Imagination",
  "synthetic-imagination"
 ],
 [
  "NotebookLM Research Partner",
  "notebooklm-research"
 ],
 [
  "The Thousand Brains Blueprint",
  "thousand-brains"
 ],
 [
  "OLLI 3 · AI Learning & Inquiry",
  "olli-inquiry"
 ],
 [
  "Command Line to Canvas",
  "command-line"
 ],
 [
  "The Trust Architecture",
  "trust-architecture"
 ],
 [
  "The AI Illusion",
  "ai-illusion"
 ]
]
let activeStar=-1
function inspect(i){
 if(activeStar===i)return
 activeStar=i
 field.querySelectorAll('.beacon').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function projectVideo(name,key){
 const screen=document.createElement('dialog')
 screen.id='starCinema'
 screen.className='projection'
 screen.setAttribute('aria-label',name)
 screen.innerHTML='<header><strong></strong><button aria-label="Return to Observatory">✕</button></header><video controls playsinline></video>'
 screen.querySelector('strong').textContent=name
 const video=screen.querySelector('video')
 video.poster=key+'.jpg'
 const splitFilm=['revolutions','notebooklm-research','energy-nexus','thousand-brains'].includes(key)
 if(!splitFilm)video.src=key+'.mp4'
 if(key!=='revolutions'){
  const track=document.createElement('track')
  track.kind='captions'
  track.srclang='en'
  track.label='English'
  track.src=key+'.vtt'
  video.append(track)
 }
 video.onended=()=>screen.close()
 video.title=name
 screen.querySelector('button').onclick=()=>screen.close()
 screen.onkeydown=e=>e.stopPropagation()
 screen.onclose=()=>{
  video.pause()
  screen.remove()
 }
 room.append(screen)
 screen.showModal()
 {
  if(splitFilm) import('./video-parts.js').then(m=>m.playParts(video,key+'.mp4'))
  else video.play().catch(()=>{if(screen.open)video.focus()})
  if(!quiet&&!reduce.matches){
   const star=field.querySelector('.beacon[aria-pressed="true"]').getBoundingClientRect()
   const x=star.left+star.width/2-innerWidth/2,y=star.top+star.height/2-innerHeight/2
   screen.animate([{transform:'translate('+x+'px,'+y+'px) scale(.04,.01)',opacity:.35},{transform:'none',opacity:1}],{duration:440,easing:'cubic-bezier(.18,.8,.24,1)'})
  }
 }
}
function travel(target){
 room.close();city.close();window.returnToScene(target)
}
let reefFrame
function openReef(){window.folioStamp('aqua');
 room.className='garden'
 q('#roomName').textContent='Aquarium'
 q('#temple').textContent='III　 /　 ATLANTIS'
 plate.replaceChildren()
 field.innerHTML=['The drop-off','Coral shelf','Shallows'].map((name,d)=>'<div class="bank bank'+d+'" role="group" aria-label="'+name+'"><canvas aria-hidden="true"></canvas></div>').join('')
 const banks=[...field.children]
 const foreground=banks[2]
 foreground.insertAdjacentHTML('afterbegin',`
 <svg class="openWater" aria-hidden="true" viewBox="0 0 1672 941" preserveAspectRatio="none">
 <defs><filter id="reefSoft"><feGaussianBlur stdDeviation="14"/></filter>
 <mask id="reefPool"><path filter="url(#reefSoft)" fill="white" d="M1180 0H1672V212L1530 225L1490 278H1250Z"/></mask></defs>
 <g mask="url(#reefPool)"><image href="reef.webp" x="-760" y="0" width="1672" height="941" transform="translate(1200 0)"/></g></svg>
 <svg class="greenTurtle" viewBox="0 0 320 160" aria-hidden="true">
 <defs>
 <clipPath id="shellCut"><path d="M16 41Q15 24 36 21Q57 23 79 36L89 38Q93 13 150 16Q210 22 249 57L271 66L249 69Q291 91 286 103Q274 108 246 94L246 101Q228 100 214 88Q140 98 101 79L74 66L47 57Q26 55 16 41"/></clipPath>
 <clipPath id="paddleCut"><path d="M117 49Q97 51 75 65Q48 87 39 121Q36 143 45 143Q59 138 98 89L104 74Q136 74 117 49"/></clipPath>
 </defs>
 <g class="glide">
 <image href="reef.webp" x="-1280" y="-90" width="1672" height="941" clip-path="url(#shellCut)"/>
 <g class="paddle"><image href="reef.webp" x="-1280" y="-90" width="1672" height="941" clip-path="url(#paddleCut)"/></g>
 </g></svg>`)
 foreground.insertAdjacentHTML('beforeend',`<button id="returnTemple" aria-label="Return to Atlantis"><svg viewBox="0 0 100 120" aria-hidden="true"><g class="sentinel"><image href="blennies.webp" x="-12" width="360" height="120" preserveAspectRatio="xMinYMid slice"/></g></svg></button>`)
 q('#returnTemple').onclick=()=>room.close()
 // Tube blennies share the foreground's parallax and disappear behind the sponge lips.
 const homes=[[1454,652,16,1.3],[1552,600,21,6],[1497,704,24,11]]
 homes.forEach(([x,y,period,delay],i)=>{
  const slope=[13,1,11][i]
  banks[2].insertAdjacentHTML('beforeend',`<svg class="blenny" aria-hidden="true" viewBox="0 0 64 112" style="left:${100*x/1672}%;top:${100*y/941}%;--period:${period}s;--delay:${delay}s;clip-path:polygon(0 0,100% 0,100% ${92-slope}%,65% 96%,40% 98%,0 ${92+slope/2}%)">
   <g class="peeker"><g class="curious">
    <image href="blennies.webp" x="${[-22,-133,-245][i]}" y="0" width="336" height="112"/>
   </g></g></svg>`)
 })
 const gems=[[42,41],[66,34],[25,53],[77,48],[12,67],[88,65]]
 const names=['The drop-off','Coral shelf','Shallows']
 const guide=q('#growth')
 const reward=document.createElement('button')
 reward.id='passage';reward.textContent='Enter the jungle →'
 reward.onclick=()=>travel('jungle:future')
 function reportDepth(){
  const depths=names.filter((_,i)=>visited.has(i*2)||visited.has(i*2+1)).length
  guide.textContent=visited.size?depths+' / 3 depths　·　'+visited.size+' / 6 gems':'Look for glimmers at three depths'
  reward.hidden=depths<3
 }
 guide.after(reward)
 reportDepth()
 const spots=[]
 gems.forEach(([x,y],i)=>{
  const d=Math.floor(i/2),project=i%4
  const b=document.createElement('button')
  b.className='glint'
  b.style.cssText='left:'+x+'%;top:'+y+'%;--size:'+(6+2*d)+'px;--delay:-'+i*1.13+'s'
  b.setAttribute('aria-label',names[d]+' · Hidden gem '+(i+1))
  b.classList.toggle('found',visited.has(i))
  if(i===4)b.innerHTML='<span class="pony" aria-hidden="true"></span>'
  b.onclick=()=>{
   visited.add(i);reportDepth();chime(false)
   spots.forEach(el=>el.setAttribute('aria-pressed',String(el===b)))
   b.classList.add('found')
   plate.innerHTML='<div><small>'+names[d]+'</small><h3>'+projects[project]+'</h3></div>'+[0,1].map(k=>{
    const n=i<4?project:project+4
    const row=i<4?k:k+1
    const [title,url,img]=sets[row][n]
    return '<a target="_blank" rel="noopener" href="'+url+'"><img src="previews/'+img+'" alt="">'+(titles[row][n]||title)+' ↗</a>'
   }).join('')+'<button aria-label="Close discovery">×</button>'
   plate.querySelector('button').onclick=()=>{plate.replaceChildren();b.focus()}
  }
  spots.push(b);banks[d].append(b)
 })
 room.showModal()
 const still=quiet||reduce.matches
 const swimmer=document.createElement('button')
 swimmer.id='roamFish'
 swimmer.setAttribute('aria-label','Travel to a random world')
 swimmer.onclick=()=>swimOut(swimmer)
 banks[2].append(swimmer)
 const arrival=performance.now()/1000
 const layers=banks.map(el=>el.querySelector('canvas').getContext('2d'))
 function move(e){
  if(still)return
  banks.forEach((bank,d)=>bank.style.transform='translate('+(0.5-e.clientX/innerWidth)*(d+1)**2*.55+'%,'+(0.5-e.clientY/innerHeight)*(d+1)**2*.32+'%)')
 }
 field.addEventListener('pointermove',move)
 room.addEventListener('close',()=>{field.removeEventListener('pointermove',move);reward.remove();cancelAnimationFrame(reefFrame)},{once:true})
 const life=new Image()
 life.src='reef-life.webp'
 if(still)life.onload=()=>{if(room.open&&field.contains(banks[0]))tide(0)}
 function tide(ms){
  const t=still?7:ms/1000,w=field.clientWidth,h=field.clientHeight
  layers.forEach((g,d)=>{
   const c=g.canvas
   if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   g.clearRect(0,0,w,h)
   for(let i=0;i<[27,15,7][d];i++){
    const guide=d===2&&i===6
    const group=Math.floor(i/[9,5,3][d]),dir=guide?-1:(group+d)%2?1:-1
    if(!life.naturalWidth)break
    const u=guide?(still?.45:((t-arrival)/18+.31)%1):(t/(24+group*5-d*2)+group*.36+d*.21+i*[.031,.058,.113][d]+.009*Math.sin(i*13+t*.45)+1)%1
    const x=((dir>0?u:1-u)*1.36-.18)*w
    const wave=i*2.7+t*.68
    const y=guide?h*(.43+.055*Math.sin(wave)+.05*Math.sin(u*9)):(.26+d*.136+group*.097+.053*Math.sin(wave)+.046*Math.sin(u*9)-(d===2?.21*Math.exp(-(((x/w-.12)/.15)**2)):0))*h
    const size=Math.min(w/950+.35,h/460)*[17,39,62][d]*(1+.22*Math.cos(i*5))
    if(guide){
     swimmer.style.left=x/w*100+'%'
     swimmer.style.top=y/h*100+'%'
     swimmer.style.width=Math.max(46,size)+'px'
    }
    if(x<-size||x>w+size)continue
    const species=guide?3:[[3,1,3],[1,3,2],[2,1]][d][group]
    paintedFish(life,g,x,y,size,dir,species,t*(5+d)+i*3,.11*Math.cos(wave)+.04*Math.sin(t*3+i),[.58,.9,1][d])
   }
   for(let i=0;i<22;i++){
    const u=(i*.413+t/(9+i%7))%1
    g.globalAlpha=.54*Math.sin(u*Math.PI)
    g.beginPath();g.arc(w*((i*.618+d*.17)%1)+8*Math.sin(t+i),h*(1-u),1+d+i%3,0,Math.PI*2)
    g.strokeStyle='#bcffff';g.stroke()
   }
  })
  if(!still)reefFrame=requestAnimationFrame(tide)
 }
 tide(0)
}
function openRoom(garden){
 cancelAnimationFrame(jellyFrame)
 if(garden)return openReef();window.folioStamp('obs');
 room.className='scope'
 q('#roomName').textContent='On the Horizon'
 q('#temple').textContent='I　 /　 OBSERVATORY'
 q('#growth').textContent='Drag to spin · Select a star to explore'
 field.replaceChildren()
 plate.replaceChildren()
 const names=experiments.map(row=>row[0])
 names.forEach((name,i)=>{
  const b=document.createElement('button')
  b.className='beacon'
  b.style.cssText='--h:'+['#fa9985','#66ffe3','#cd9aff','#ffe580','#83caff','#ff97cd','#c4fb8b','#ffc18b','#9de5ff','#ffa9c8'][i]+';--lag:-'+i*.7+'s'
  const item=experiments[i]
  b.innerHTML='<b></b><img alt=""><span>'+name+'</span>'
  b.querySelector('img').src=item[1]+'.jpg'
  b.setAttribute('aria-label','Play '+name)
  b.onclick=()=>{
   inspect(i)
   projectVideo(name,item[1])
  }
  b.onpointermove=e=>{if(e.pointerType==='mouse'&&!drag&&!spinFrame&&(e.movementX||e.movementY))inspect(i)}
  b.onfocus=()=>inspect(i)
  field.append(b)
 })
  const sky=document.createElement('div')
  sky.className='panorama'
  sky.setAttribute('aria-hidden','true')
  for(let i=0;i<74;i++){
   const point=document.createElement('i')
   point.style.cssText='left:'+((i*61.803)%100)+'%;top:'+((i*i*1.719+i*17)%88)+'%;animation-duration:'+(3+i%7*.58)+'s;animation-delay:-'+i*.79+'s'
   sky.append(point)
  }
  field.prepend(sky)
  activeStar=-1;rotateSky(0);inspect(1)
 room.showModal()
}
q('#observatory').onclick=()=>openRoom(false)
q('#conservatory').onclick=()=>openRoom(true)

let angle=0,drag=null,spinFrame=0
function rotateSky(value){
 angle=value
 const wrap=x=>x-Math.floor(x+.5)
 const sky=field.querySelector('.panorama')
 // Move a single sky in a closed orbit within the overscan margin.
 const orbit=angle*2*Math.PI
 sky.style.transform='translate('+11*Math.sin(orbit)+'%,'+6*Math.cos(orbit)+'%)'
 field.querySelectorAll('.beacon').forEach((star,i)=>{
  const x=wrap((i-1)/experiments.length+angle)*Math.max(1,experiments.length/5)
  if(Math.abs(x)<.1)inspect(i)
  star.style.left=(50+87*x)+'%'
  star.style.top=(41+23*Math.sin(Math.PI*x)**2)+'%'
  star.hidden=Math.abs(x)>.499
  star.style.visibility=star.hidden?'hidden':'visible'
  star.style.opacity=Math.max(0,Math.min(1,(.5-Math.abs(x))*10))
 })
}
function snapSky(step){
 cancelAnimationFrame(spinFrame)
 const from=angle,to=Math.round(angle*experiments.length+step)/experiments.length,start=performance.now()
 const finish=()=>{
  rotateSky(to)
  const i=((1-Math.round(to*experiments.length))%experiments.length+experiments.length)%experiments.length
  inspect(i)
  spinFrame=0
 }
 if(quiet||reduce.matches)return finish()
 function glide(now){
  const t=Math.min(1,(now-start)/440)
  if(t===1)return finish()
  rotateSky(from+(to-from)*(1-(1-t)**3))
  spinFrame=requestAnimationFrame(glide)
 }
 spinFrame=requestAnimationFrame(glide)
}
field.onpointerdown=e=>{
 if(!room.classList.contains('scope')||e.button!==0||!e.isPrimary)return
 cancelAnimationFrame(spinFrame);spinFrame=0
 drag={id:e.pointerId,x:e.clientX,from:angle}
}
field.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x
 if(!drag.moved&&Math.abs(dx)<6)return
 if(!drag.moved)room.focus({preventScroll:true})
 drag.moved=true
 field.setPointerCapture(e.pointerId)
 rotateSky(drag.from+dx/(field.clientWidth*.87*Math.max(1,experiments.length/5)))
}
function releaseSky(e){
 if(!drag||drag.id!==e.pointerId)return
 const moved=drag.moved
 drag=null
 if(moved)snapSky(0)
}
field.onpointerup=field.onpointercancel=releaseSky
field.onlostpointercapture=e=>{if(e.target===field)releaseSky(e)}
room.onclose=()=>{
 cancelAnimationFrame(spinFrame);spinFrame=0;drag=null
 if(city.open&&!hall.open)restartJelly()
}
room.onkeydown=e=>{
 e.stopPropagation()
 if(room.classList.contains('scope')&&!drag&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  room.focus({preventScroll:true})
  snapSky(e.key==='ArrowRight'?-1:1)
 }
}
q('#museum').onclick=()=>{rotation=0;exhibit(0);hall.showModal();window.folioStamp('museum');}
hall.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault()
 const dir=e.key==='ArrowRight'?1:-1
 if(viewer.open)enlarge(piece+dir)
 else{turn(dir);q(dir>0?'#east':'#west').focus()}
}
// Bell contraction propels each jelly. The pulse reaches the trailing tips later.
const sea=q('#medusae'),pen=sea.getContext('2d')
let jellyFrame
function drift(ms){
 if(!city.open)return
 const still=city.classList.contains('still')
 const t=still?0:ms/1000,w=city.clientWidth,h=city.clientHeight
 if(sea.width!==w||sea.height!==h){sea.width=w;sea.height=h}
 pen.clearRect(0,0,w,h)
 if(!hall.open)for(const [x,y,size,phase,hue,exit] of [[.54,.2,1,0,184],[.72,.33,.52,2,276],[.38,.14,.38,4,205],[.29,.32,.58,1.2,192],[.77,.15,.41,3.4,222],[.51,.62,.32,5.6,266],[.82,.55,.7,2.7,178],[.22,.71,.85,3,189,"#homeJelly"],[.69,.72,.8,1,262,"#roamJelly"]]){
  const a=t*(2.05+.42*Math.cos(phase))+phase,pulse=Math.sin(a),s=Math.min(w/1020,h/650)*size
  const cx=w*(x+(x<.32 ? .055 : .12)*Math.sin((.14+.05*size)*t+phase)),cy=h*(y+.048*Math.sin(.41*t+phase))+s*6*Math.cos(a)
  if(exit){
   const hit=q(exit)
   hit.style.left=cx+'px';hit.style.top=(cy-16*s)+'px'
   hit.style.width=Math.max(46,84*s)+'px'
  }
  pen.save();pen.translate(cx,cy);pen.rotate(.22*Math.cos(.19*t+phase));pen.scale(s,s)
  pen.globalCompositeOperation='lighter'
  for(let j=-7;j<=7;j++){
   pen.beginPath()
   for(let k=0;k<=32;k++){
    const u=k/32
    pen.lineTo(j*(4.3-1.6*u)+u*(11*Math.sin(t*2-6*u+j*.46)+6*Math.cos(a-10*u)+4*Math.sin(22*u+j)),u*(84+20*Math.sin(j*3.1+phase+j*.3)-6*pulse))
   }
   pen.strokeStyle='hsla('+hue+',95%,76%,.55)';pen.lineWidth=j%3?.8:2.3;pen.stroke()
  }
  pen.scale(1-.12*pulse,1+.15*pulse)
  const glow=pen.createRadialGradient(0,-5,2,0,-7,46)
  glow.addColorStop(0,'#edafffb0');glow.addColorStop(.68,'hsla('+hue+',98%,60%,.24)');glow.addColorStop(1,'#8fffffbb')
  pen.fillStyle=glow;pen.strokeStyle='#b7ffffcf';pen.lineWidth=1.4;pen.shadowColor='#00efff';pen.shadowBlur=10
  pen.beginPath();pen.moveTo(-42,0);pen.bezierCurveTo(-41,-56,41,-56,42,0)
  for(let j=42;j>-42;j-=12)pen.quadraticCurveTo(j-6,9,j-12,0)
  pen.fill();pen.stroke();pen.shadowBlur=0
  if(exit){
   const core=pen.createRadialGradient(0,-17,0,0,-17,15)
   core.addColorStop(0,'rgba(255,249,198,'+(.54+.1*pulse)+')')
   core.addColorStop(1,'rgba(255,248,205,0)')
   pen.fillStyle=core;pen.fillRect(-15,-32,30,30)
  }
  for(let j=-3;j<=3;j++){
   pen.beginPath();pen.moveTo(0,-40);pen.quadraticCurveTo(j*12,-34,j*10,0);pen.lineWidth=.65;pen.stroke()
   pen.beginPath();pen.arc(j*10,-6+Math.cos(j)*2,1.6,0,Math.PI*2);pen.fillStyle='#f3ffff';pen.fill()
  }
  pen.restore()
 }
 if(!still&&!hall.open)jellyFrame=requestAnimationFrame(drift)
}
function restartJelly(){cancelAnimationFrame(jellyFrame);drift(performance.now())}
hall.onclose=()=>{settle();if(!room.open)restartJelly()}
city.onclose=()=>cancelAnimationFrame(jellyFrame)
window.addEventListener('resize',()=>{if(city.open&&!room.open&&!vault.open)restartJelly()})
for(let i=0;i<34;i++){
 const mote=document.createElement('i')
 mote.style.cssText='left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*18+'s;animation-duration:'+(9+Math.random()*9)+'s'
 q('#lights').append(mote)
}
const vault=q('#vault'),iris=q('#iris')
const playlistId='PLc82Wm2X79Ocr_PcAaVMb3z77trsmqeDO'
const screenSlot=q('#filmSlot'),counter=q('#vault output')
const vaultItems=[
 {title:'Open playlist on YouTube',url:'https://www.youtube.com/playlist?list='+playlistId,playlist:playlistId},
 {title:'GenAI 2023 · Google Photos',url:'https://photos.app.goo.gl/YAtrodG16zUrMEV28',thumb:'genai-2023.jpg'},
 {title:'Doreen injected · CITL',url:'https://youtu.be/LaC8eUnQMiw',video:'LaC8eUnQMiw'},
 {title:'Laughlin injected · CITL',url:'https://youtu.be/BXDK2qzuL5k',video:'BXDK2qzuL5k'},
 {title:'Sebastion 2 · CITL',url:'https://youtu.be/l1N08gMV1Io',video:'l1N08gMV1Io'},
 {title:'Fashion Illustration student at the University of Illinois',url:'https://youtu.be/lqyoTcGyr0Y',video:'lqyoTcGyr0Y'}
]
const picks=(...paths)=>paths.map(path=>journalFlight.find(row=>row[1]===path||row[1]==='https://jimwentworth.github.io/'+path)).filter(Boolean).map(([title,url,thumb])=>({title,url,thumb}))
const collections=[
 vaultItems.filter(i=>i.video||i.playlist),
 [...journalFlight.filter(r=>r[0]==='Illinois Campus Flythrough').map(([title,url,thumb])=>({title,url,thumb})),...picks('https://vr.illinois.edu/','shockwave-recreations/colorado-movie/')],
 picks('portfolio/MUME-source/index.html','CITL/Google-workflows.html','AI-Fluency-Toolkit/'),
 picks('shockwave-recreations/','demos/atomstobits.html','demos/deconstructing_reality.html','AI-Fluency-Toolkit/tasks/faculty-institute/activities/sprint-activity.html','AI-Fluency-Toolkit/tasks/faculty-institute/activities/lenses-activity.html'),
 [vaultItems.find(i=>i.thumb==='genai-2023.jpg'),...descriptions.map((title,i)=>({title,url:'exhibits/'+i+'.webp',image:true}))]
]
const indices=collections.map(()=>0)
let collection=0
const controls=q('#vault nav')
const ports=['Video','Photographs','Web Archive','Interactive elements','AI images','Audio']
const portIcons=[
 'M6 3L21 12 6 21Z',
 'M3 7H7L9 4H15L17 7H21V20H3ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z',
 'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM2 12H22M12 2Q3 12 12 22Q21 12 12 2Z',
 'M6 6L21 12 15 14 20 19 17 22 12 16 10 21ZM3 2L4 3M2 9H3M9 2V3',
 'M10 3Q11 11 19 12Q11 13 10 21Q9 13 1 12Q9 11 10 3ZM19 2V8M16 5H22',
 'M3 10V14M7 6V18M12 2V22M17 7V17M21 9V15'
]
const studs=[[783,772],[887,772],[563,204],[1107,204],[1203,432],[1137,658],[530,658],[466,432]]
const buttons=['Previous item','Next item',...ports].map((label,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label',label)
 if(i>=2)b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+portIcons[i-2]+'"/></svg>'
 b.style.left=studs[i][0]/1672*100+'%'
 b.style.top=studs[i][1]/941*100+'%'
 b.style.animationDelay=-i*.63+'s'
 b.onclick=()=>{
  if(i<2)return browseVault(i?1:-1)
  if(i===4)return openWebArchive()
  if(i===7){if(!armed)tuneTape(0);return}
  if(armed)stopTape(false)
  collection=i-2
  projectReel(0)
 }
 controls.append(b)
 return b
})
const webWall=document.createElement('dialog')
webWall.id='webWall'
webWall.setAttribute('aria-label','Web Archive')
vault.append(webWall)
function openWebArchive(){
 if(webWall.open)return
 clearInterval(projectorTimer)
 if(armed)stopTape(false)
 clearFilm()
 const frame=document.createElement('iframe')
 frame.title='Signal 3030 Web Archive'
 frame.src='web-archive.html'
 webWall.replaceChildren(frame)
 webWall.showModal();window.folioStamp('web');
}
window.addEventListener('message',e=>{
 if(webWall.open&&e.origin===location.origin&&e.source===webWall.firstChild?.contentWindow&&e.data==='closeWebArchive')webWall.close()
})
webWall.onclose=()=>{
 webWall.replaceChildren()
 if(vault.open){runProjector();projectReel(0);buttons[4].focus({preventScroll:true})}
}
const shellGate=document.createElement('button')
shellGate.id='shellGate'
shellGate.dataset.port='jungle:future'
shellGate.setAttribute('aria-label','Travel to Canopy 04')
shellGate.onclick=()=>swimOut(shellGate)
controls.append(shellGate)
function markPort(){
 buttons.slice(2).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===(armed?5:collection))))
}

function revealVault(){
 iris.hidden=!window.vaultReady?.()
 city.classList.toggle('unsealed',!iris.hidden)
}
const tvDial=q('#tvDial'),tvGlass=q('#tvGlass')
function tvOff(){
 tvGlass.replaceChildren()
 tvDial.setAttribute('aria-pressed','false')
}
tvDial.onclick=()=>{
 if(tvGlass.firstChild)return
 window.folioStamp('tv'); tvOff()
 if(armed)stopTape()
 const frame=document.createElement('iframe')
 frame.title='Media Vault vintage television'
 frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.allowFullscreen=true
 frame.src='https://www.youtube.com/embed/jDSBK7cnUJs?si=lYQagyO_4Yfd2-cy&autoplay=1&playsinline=1&rel=0'
 tvGlass.append(frame)
 tvDial.setAttribute('aria-pressed','true')
}
function clearFilm(){tvOff();screenSlot.replaceChildren()}
function projectReel(step){
 clearFilm()
 markPort()
 const vaultItems=collections[collection]
 const vaultIndex=indices[collection]=(indices[collection]+step+vaultItems.length)%vaultItems.length
 const item=vaultItems[vaultIndex],link=q('#relic > a')
 link.href=item.url
 link.textContent=item.title+' ↗'
 counter.textContent=(vaultIndex+1)+' / '+vaultItems.length
 if(!item.playlist&&!item.video){
  const preview=link.cloneNode(false),image=new Image()
  image.alt=item.title
  image.src=item.image?item.url:'previews/'+item.thumb
  preview.append(image)
  screenSlot.append(preview)
  return
 }
 const frame=document.createElement('iframe')
 frame.title=item.video?item.title:'Media Vault YouTube playlist'
 frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'
 frame.allowFullscreen=true
 frame.referrerPolicy='strict-origin-when-cross-origin'
 const params=new URLSearchParams({playsinline:1,rel:0})
 if(item.playlist)params.set('list',item.playlist)
 frame.src='https://www.youtube.com/embed/'+(item.video||'videoseries')+'?'+params
 screenSlot.append(frame)
}
const deck=q('#deck'),tape=q('#tape'),slot=q('#tapeSlot')
let spotify,controller,ready=false,tapePlaying=false,armed=false,tapeIndex=0,generation=0
function prepareTape(){
 if(!spotify||!vault.open||controller)return
 const token=++generation, mount=document.createElement('div')
 slot.replaceChildren(mount)
 spotify.createController(mount,{width:'100%',height:152,uri:'spotify:episode:'+window.radioEpisodes[tapeIndex][0]},c=>{
  if(token!==generation){c.destroy();return}
  controller=c
  c.addListener('ready',()=>{
   if(token!==generation)return
   ready=true
   if(armed)c.play()
  })
  c.addListener('playback_update',e=>{
   if(token===generation&&armed)tapePlaying=!e.data.isPaused
  })
 })
}
function tapeFallback(){
 if(!armed||controller||slot.querySelector('iframe'))return
 const frame=document.createElement('iframe')
 frame.src='https://open.spotify.com/embed/episode/'+window.radioEpisodes[tapeIndex][0]+'?theme=0'
 frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
 frame.title='Spotify podcast'
 frame.width='100%'
 frame.height=152
 slot.replaceChildren(frame)
}
function loadTape(){
 if(spotify)return prepareTape()
 if(document.getElementById('tapeApi'))return
 window.onSpotifyIframeApiReady=api=>{spotify=api;prepareTape()}
 const script=document.createElement('script')
 script.id='tapeApi'
 script.src='https://open.spotify.com/embed/iframe-api/v1'
 script.onerror=()=>{script.remove();tapeFallback()}
 document.head.append(script)
}
function stopTape(restore=true){
 armed=tapePlaying=ready=false
 generation++
 controller?.destroy()
 controller=null
 slot.replaceChildren()
 vault.classList.remove('listening')
 deck.setAttribute('aria-pressed','false')
 if(restore)projectReel(0)
}
function tuneTape(step){window.folioStamp('tape');
 if(!armed)clearFilm()
 const list=window.radioEpisodes
 tapeIndex=(tapeIndex+step+list.length)%list.length
 const [id,name]=list[tapeIndex]
 vault.classList.add('listening')
 deck.setAttribute('aria-pressed','true')
 armed=tapePlaying=true
 markPort()
 const link=q('#tape a')
 link.href='https://open.spotify.com/episode/'+id
 link.textContent=name+' ↗'
 q('#vault output').textContent='TAPE '+String(tapeIndex+1).padStart(2,'0')+' / '+list.length
 if(ready)controller.loadUri('spotify:episode:'+id)
 else if(step){generation++;controller?.destroy();controller=null;slot.replaceChildren()}
 if(ready)controller.play()
 else if(!slot.childElementCount)loadTape()
 if(!spotify)setTimeout(tapeFallback,1800)
}
deck.onclick=()=>armed?stopTape():tuneTape(0)
function browseVault(step){if(armed)tuneTape(step);else projectReel(step)}
const equipment=q('#equipment'), optics=equipment.getContext('2d')
const cabinetArt=new Image()
let projectorTimer
function runProjector(){
 clearInterval(projectorTimer)
 if(!vault.open||quiet||reduce.matches)return
 if(!cabinetArt.naturalWidth){
  cabinetArt.onload=runProjector
  cabinetArt.src='vault.webp'
  return
 }
 const noise=document.createElement('canvas')
 noise.width=88;noise.height=82
 const tv=noise.getContext('2d'),pixels=tv.createImageData(88,82)
 function spin(x,y,rx,ry,tilt,angle){
  optics.save()
  optics.translate(x,y)
  optics.rotate(tilt)
  optics.scale(rx,ry)
  optics.beginPath();optics.arc(0,0,1,0,Math.PI*2);optics.clip()
  optics.rotate(angle)
  optics.scale(1/rx,1/ry)
  optics.rotate(-tilt)
  optics.drawImage(cabinetArt,-x,-y,1200,675)
  optics.restore()
 }
 function stairLight(t){
  optics.save()
  optics.beginPath()
  optics.moveTo(442,0);optics.lineTo(758,0);optics.lineTo(932,140)
  optics.lineTo(861,140);optics.quadraticCurveTo(765,48,633,34)
  optics.lineTo(618,21);optics.lineTo(583,21);optics.lineTo(567,34)
  optics.quadraticCurveTo(435,48,339,140);optics.lineTo(268,140)
  optics.closePath();optics.clip()
  for(let j=0;j<5;j++){
   const x=340+j*130+42*Math.sin(t*.61+j*2.5)
   const beam=optics.createLinearGradient(x-62,0,x+62,124*(600-x)*.002)
   beam.addColorStop(0,'#64ebff00');beam.addColorStop(.5,'#9ffaff');beam.addColorStop(1,'#64ebff00')
   optics.fillStyle=beam
   optics.globalAlpha=.085+.047*Math.sin(t*1.2+j)
   optics.fillRect(260,0,680,140)
   for(let y=1;y<140;y+=9+y*.025){
    optics.globalAlpha=.19+.15*Math.sin(t*1.6+j+y*.21)
    optics.fillRect(260,y+1.4*Math.sin(y*.17+t),680,1.3)
   }
  }
  optics.restore()
 }
 function sunlight(t){
  optics.save()
  // Match the two skylights in the equipment canvas's 1200 x 675 coordinates.
  for(const side of [-1,1]){
   optics.save()
   optics.translate(600+side*246,0)
   optics.scale(side,1)
   optics.clearRect(-100,0,240,138)
   // Refract only the exposed water, tapering toward the stone arch.
   optics.save()
   optics.beginPath()
   optics.moveTo(-77,0);optics.lineTo(68,0);optics.lineTo(95,55)
   optics.lineTo(24,60);optics.closePath();optics.clip()
   const unit=cabinetArt.naturalWidth/1200
   for(let y=0;y<60;y+=2){
    const dx=(1-y/60)*(2.4*Math.sin(.29*y+1.5*t+side)+1.3*Math.sin(.55*y-.93*t))
    optics.save()
    optics.translate(dx,0);optics.scale(side,1)
    optics.drawImage(cabinetArt,(600+side*246-98)*unit,y*unit,196*unit,2.3*unit,-98,y,196,2.3)
    optics.restore()
   }
   optics.restore()
   for(let i=0;i<7;i++){
    const phase=i*2.4+side*1.8
    const x=i*16-48+4*Math.sin(t*.82+phase)
    const reach=85+24*Math.cos(phase+t*.42)
    const drift=reach*(.45+.09*Math.sin(phase+t*.57))
    const light=optics.createLinearGradient(x,0,x,reach)
    light.addColorStop(0,'#dfffff')
    light.addColorStop(.38,'#6df6ff75')
    light.addColorStop(1,'#52eaff00')
    optics.globalAlpha=.12+.07*Math.sin(t*1.65+phase)+.035*Math.cos(t*3.1+phase)
    optics.fillStyle=light
    optics.beginPath()
    optics.moveTo(x-6,0);optics.lineTo(x+6,0)
    optics.lineTo(x+drift+23,reach);optics.lineTo(x+drift-23,reach)
    optics.fill()
   }
   optics.restore()
  }
  optics.restore()
 }
 function frame(){
  if(!vault.open||document.hidden)return
  const t=performance.now()/1000
  optics.setTransform(equipment.width/1200,0,0,equipment.height/675,0,0)
  optics.clearRect(260,0,680,140)
  sunlight(t)
  stairLight(t)
  optics.clearRect(90,140,220,180);optics.clearRect(965,190,110,110)
  optics.clearRect(937,332,116,72)
  if(tapePlaying){
   spin(966,371,20,24,.12,t*2.7)
   spin(1015,367,23,25,.17,t*2.3)
  }
  spin(134,225,24,32,-.4,t*1.66)
  spin(197,188,25,37,-.32,t*1.3)
  const lamp=optics.createRadialGradient(254,270,1,254,270,41)
  lamp.addColorStop(0,'#fffde3');lamp.addColorStop(.14,'#ffdf88')
  lamp.addColorStop(.35,'#ffad3866');lamp.addColorStop(1,'#ff971100')
  optics.save()
  optics.globalCompositeOperation='lighter'
  optics.globalAlpha=.65+.22*Math.sin(t*5)+.13*Math.random()
  optics.fillStyle=lamp;optics.fillRect(211,227,86,86)
  optics.fillStyle='#fff5c2';optics.beginPath();optics.ellipse(254,270,3,10,.12,0,Math.PI*2);optics.fill()
  optics.restore()
  if(tvGlass.firstChild)return
  for(let i=0;i<pixels.data.length;i+=4){
   const grey=15+Math.random()*211
   pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=grey
   pixels.data[i+3]=255
  }
  tv.putImageData(pixels,0,0)
  optics.save()
  optics.translate(977,212);optics.transform(1,-.16,.04,.96,0,0)
  optics.beginPath();optics.roundRect(0,0,81,76,12);optics.clip()
  optics.globalAlpha=.68;optics.drawImage(noise,0,0,81,76)
  optics.fillStyle='#10151c70'
  for(let y=0;y<77;y+=3)optics.fillRect(0,y,82,.8)
  optics.restore()
 }
 frame()
 projectorTimer=setInterval(frame,65)
}
let directVault=false
window.combinationVault=()=>{
 if(city.open||vault.open)return
 directVault=true
 host.style.display='contents'
 q('.shell').style.display='none'
 city.classList.toggle('still',quiet||reduce.matches)
 city.showModal()
 showVault()
}
iris.onclick=()=>{if(window.vaultReady?.())showVault()}
window.previewReel=k=>(k==='tv'?tvDial:deck).click()
function showVault(){
 cancelAnimationFrame(jellyFrame)
 vault.showModal();window.folioStamp('vault');
 loadTape()
 runProjector()
 projectReel(0)
}

vault.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();browseVault(e.key==='ArrowLeft'?-1:1)}
}
const seaChart=q('#seaChart')
q('#goldCoral').onclick=()=>vault.close()
q('#astrolabe').onclick=()=>{
 clearInterval(projectorTimer)
 stopTape(false)
 clearFilm()
 openChart(true)
}
let chartDeparture=null
window.openSeaChart=depart=>{
 if(seaChart.open)return
 if(typeof depart==='function'){
  chartDeparture=depart
  host.style.display='contents'
  q('.shell').style.display='none'
 }
 openChart(false)
}
function openChart(fromVault){
 if(seaChart.open)return
 if(!fromVault)root.append(seaChart)
 q('#rose').setAttribute('aria-label',fromVault?'Return to Media Vault':chartDeparture?'Return to Library':'Return to Nautilus')
 seaChart.showModal();window.folioStamp('chart');
 if(!quiet&&!reduce.matches)q('#chartPaper').animate([{clipPath:'inset(0 48%)'},{clipPath:'inset(0 0)'}],530)
}
q('#rose').onclick=()=>seaChart.close()
seaChart.onclose=()=>{
 if(seaChart.open)return
 if(chartDeparture){
  chartDeparture=null
  host.style.removeProperty('display')
  q('.shell').style.removeProperty('display')
 }
 if(seaChart.parentNode===root)city.append(seaChart);if(vault.open){runProjector();projectReel(0)}}
for(const port of seaChart.querySelectorAll('[data-port]'))port.onclick=()=>swimOut(port)
vault.onclose=()=>{if(webWall.open)webWall.close();clearFilm();stopTape(false);clearInterval(projectorTimer);optics.clearRect(0,0,1200,675);if(directVault){
 directVault=false;city.close();host.style.removeProperty('display');q('.shell').style.removeProperty('display')
 }else if(city.open)restartJelly()}
function enterCity(){
 revealVault()
 city.classList.toggle('still',quiet||reduce.matches)
 city.showModal();window.recordRoom?.('tridentKey');restartJelly()
 if(!quiet&&!reduce.matches)city.animate([{opacity:0,filter:'blur(15px)'},{opacity:1,filter:'blur(0)'}],850)
}
window.openAtlantis=enterCity
window.enterPierrotMuseum=()=>{
 enterCity()
 q('#museum').click()
 if(!quiet&&!reduce.matches)hall.animate([{opacity:0},{opacity:1}],640)
}
for(const temple of ['observatory','museum','conservatory']){
 q('#'+temple).addEventListener('click',()=>{
  if(hall.open||room.open)window.templeDiscovery?.(temple)
  revealVault()
 })
}
async function swimOut(fish){
 const target=fish.dataset.port||(fish.id==='homeJelly'?'ocean:future':mix(['future','bridge','stone','jungle:future','corsa'])[0])
 const r=fish.getBoundingClientRect()
 const gate=document.createElement('dialog')
 gate.id='tideGate'
 gate.oncancel=e=>e.preventDefault()
 gate.style.cssText='position:fixed;inset:0;margin:0;border:none;padding:0;background:#021f35;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:hidden'
 gate.innerHTML='<div></div><style>#tideGate::backdrop{background:transparent}</style>'
 document.body.append(gate)
 const center=(r.left+r.width/2)+'px '+(r.top+r.height/2)+'px'
 const whirl=gate.firstChild
 whirl.style.cssText='position:absolute;left:'+center.split(' ')[0]+';top:'+center.split(' ')[1]+';width:300vmax;height:300vmax;translate:-50% -50%;background:radial-gradient(circle,#e1ffff 0%,#42eafa99 4%,transparent 18%,#00132c 52%),repeating-radial-gradient(circle,transparent 0 3%,#95fff944 3.2%,transparent 3.7%),repeating-conic-gradient(#002a56,#00bbbb 14deg,#052747 38deg,#002a56 45deg);filter:blur(6px)'
 if(fish===shellGate){
  gate.style.background='#002112'
  whirl.style.background='radial-gradient(circle,#f6ffd4 0%,#aaff75b0 4%,transparent 16%,#001e13 50%),repeating-radial-gradient(circle,transparent 0 3%,#adff8666 3.2%,transparent 3.7%),repeating-conic-gradient(#003926,#31bd66 14deg,#074225 38deg,#003926 45deg)'
 }
 const still=quiet||reduce.matches
 const iris=size=>'circle('+size+' at '+center+')'
 gate.showModal()
 try{
  if(!still)whirl.animate([{transform:'rotate(0) scale(.28)'},{transform:'rotate(260deg) scale(1.8)'}],{duration:1460,fill:'forwards'})
  await gate.animate(still?[{opacity:0},{opacity:1}]:[{clipPath:iris('0px')},{clipPath:iris('150vmax')}],{duration:still?140:810,easing:'ease-in'}).finished
  if(seaChart.open){
   const depart=chartDeparture
   seaChart.close()
   depart?.()
  }
  if(vault.open)vault.close()
  if(room.open)room.close()
  city.close()
  window.returnToScene(target)
  await gate.animate([{opacity:1},{opacity:0}],{duration:still?140:630,fill:'forwards'}).finished
 }finally{gate.remove()}
}
for(const fish of root.querySelectorAll('.portalJelly'))fish.onclick=()=>swimOut(fish)

q('#returnCity').onclick=()=>hall.close()
q('#toReef').onclick=()=>{hall.close();q('#conservatory').click()}
q('#museumStar').onclick=()=>{room.close();q('#museum').click()}
q('#meridianStar').onclick=()=>travel('bridge')
city.onkeydown=e=>e.stopPropagation()
function tally(){
 q('#points').textContent=score.toLocaleString('en-US')+' / 1,000'
 q('#goal progress').value=score
}
function popSound(bad){
 if(quiet||!window.AudioContext)return
 try{
  sound??=new AudioContext()
  sound.resume().catch(()=>{})
  const osc=sound.createOscillator(),gain=sound.createGain(),now=sound.currentTime
  osc.frequency.value=bad?165:470
  osc.frequency.exponentialRampToValueAtTime(bad?48:1100,now+.11)
  gain.gain.value=.08;gain.gain.exponentialRampToValueAtTime(.0001,now+.18)
  osc.connect(gain);gain.connect(sound.destination);osc.start();osc.stop(now+.19)
 }catch{}
}
function spawn(b,i,initial=false){
 const roll=Math.random()*100
 const type=map.classList.contains('still')&&![...orbs.children].some(el=>el!==b&&['normal','gold'].includes(el.dataset.kind))?'normal':roll<19?'toxic':roll<34?'air':roll<44?'gold':'normal'
 const colors={normal:'Turquoise',toxic:'Red',air:'Violet',gold:'Gold'}
 const small=Math.random()<.35
 b.dataset.kind=type
 b.setAttribute('aria-label',colors[type]+' bubble')
 const duration=(small?4.6:6.4)+Math.random()*1.8
 b.style.setProperty('--diam',small?'.76':'1')
 b.style.setProperty('--duration',duration+'s')
 b.style.setProperty('--delay',initial?(-[.32,.75,.46,.86,.26,.58][i]*duration)+'s':'0s')
 b.style.setProperty('--lane',(14+i*14.4)+'%')
 b.style.setProperty('--sx',(22+28*(i%3))+'%')
 b.style.setProperty('--sy',i<3?'28%':'72%')
 b.style.setProperty('--sway',(i%2?1:-1)*(1+Math.random()*1.8)+'vw')
 b.onclick=()=>{
  const now=performance.now()
  if(!playing||now>=end||b.disabled)return
  const bad=type==='toxic'||type==='air'
  const value={normal:50,gold:125,toxic:-100,air:0}[type]
  if(type==='air')end-=5000
  score=Math.max(0,score+value);tally()
  popSound(bad)
  const r=b.getBoundingClientRect(),m=map.getBoundingClientRect()
  const note=document.createElement('strong')
  note.className='burst';note.textContent=value?(value>0?'+':'')+value:'−5s O₂'
  note.style.cssText='left:'+(r.left+r.width/2-m.left)+'px;top:'+(r.top-m.top)+'px;color:'+(bad?'#ff887e':'#fffab3')
  map.append(note)
  setTimeout(()=>note.remove(),650)
  if(!map.classList.contains('still')){
   note.animate([{transform:'translate(-50%,0)'},{transform:'translate(-50%,-35px)',opacity:0}],650)
   if(bad)orbs.animate([{boxShadow:'inset 0 0 90px #ff2535'},{boxShadow:'none'}],350)
  }
  if(score>=1000){
   playing=false;clearInterval(airTimer);deal()
   chime(true);map.close();enterCity();return
  }
  const focused=b.matches(':focus-visible')
  b.disabled=true
  if(focused)orbs.querySelector('button:enabled')?.focus()
  setTimeout(()=>{if(playing&&b.isConnected){b.disabled=false;respawn(b,i)}},360)
 }
}
function respawn(b,i){
 b.style.animation='none';spawn(b,i);void b.offsetWidth;b.style.animation=''
}
function fill(){
 // A single surprise visit, early enough to recover.
 bumpAt=Math.random()<.45?8+Math.random()*16:Infinity
 bumped=false
 score=0;playing=true;tally();orbs.replaceChildren()
 for(let i=0;i<6;i++){
  const b=document.createElement('button')
  b.className='pearl';orbs.append(b);spawn(b,i,true)
  b.onanimationend=e=>{if(e.target===b&&!b.disabled&&playing)respawn(b,i)}
 }
}
function paintedFish(life,g,x,y,size,dir,species,phase,tilt,opacity){
 const side=life.naturalWidth/2
 g.save()
 g.globalAlpha=opacity
 g.translate(x,y);g.scale(dir,1);g.rotate(tilt)
 const beat=Math.sin(phase)
 const tail=size*(.26+.038*beat)
 const left=species%2*side,top=species>1?side:0
 g.drawImage(life,left,top,side*.26,side,-size*.24-tail,-size*.5,tail+.5,size)
 g.drawImage(life,left+side*.26,top,side*.74,side,-size*.24,-size*.5,size*.74,size)
 g.restore()
}
const diveLife=new Image()
function maskFish(g,x,y,scale,dir,kind,phase,tilt){
 if(!diveLife.naturalWidth)return window.paintReefFish(g,x,y,scale,dir,kind,phase,tilt)
 paintedFish(diveLife,g,x,y,scale*34,dir,[0,1,3,2][kind],phase,tilt,scale<2?.86:1)
}
const nearFish=[[2,1,.42,16,.19,1],[3,-1,.67,19,.64,.8],[1,-1,.27,23,.36,.72]]
let diveStart,bumpAt,bumped
function raider(t){
 const age=(t-diveStart)/1000-bumpAt
 if(!playing||age<0||age>3.6||t>=end)return
 const panel=q('#goal'),r=panel.getBoundingClientRect(),c=canvas.getBoundingClientRect()
 const size=Math.min(4.4,c.width/140,c.height/95)
 const hitX=r.left+r.width*.38-c.left,hitY=r.bottom-c.top
 const away=age>=2
 const u=away?(age-2)/1.6:1-age/2
 const x=hitX-(away?-1:1)*u*c.width*.54
 const y=hitY+size*11+u*c.height*.49+Math.sin(u*12)*size*2
 maskFish(ctx,x,y,size,1,3,age*16,away?.84:-.84)
 if(away&&!bumped){
  bumped=true
  score=0;tally();popSound(true)
  panel.animate([{transform:'translateY(-7px)',background:'#a93446',boxShadow:'0 0 24px #ff7963'},{transform:'translateY(3px)',offset:.2},{transform:'none'}],550)
 }
}
const canvas=q('canvas'),ctx=canvas.getContext('2d')
function swim(t){
 if(!map.open)return
 window.paintLagoon(ctx,canvas,quiet?7:t/1000,true)
 if(!quiet){
  const w=canvas.clientWidth,h=canvas.clientHeight,time=t/1000
  for(let i=0;i<21;i++){
   const group=Math.floor(i/7),dir=group===1?-1:1
   const x=((time/(23+group*5)+group*.318+.24-(i%7)*.033+1)%1)*1.28-.14
   maskFish(ctx,w*(dir===1?x:1-x),h*([.32,.61,.77][group]+.053*Math.sin(i*4+time*.76)),Math.min(1.65,w/900+0.4)*(.72+i%3*.17),dir,[2,1,3][group],time*8+i,.07*Math.sin(time+i))
  }
  const elapsed=(t-diveStart)/1000
  for(const [kind,dir,depth,period,offset,size] of nearFish){
   const p=(elapsed/period+offset)%1
   const scale=Math.min(5.4,w/245+1,h/105)*size*(.9+.13*Math.sin(Math.PI*p))
   const pad=scale*24
   const x=(dir>0?p:1-p)*(w+2*pad)-pad
   const phase=elapsed*.86+kind
   const y=h*(depth+.05*Math.sin(phase)+.03*Math.sin(p*6.28))
   maskFish(ctx,x,y,scale,dir,kind,elapsed*5+kind,.11*Math.cos(phase))
  }
  if(!reduce.matches)raider(t)
  // Fine trails of air rise in loose groups behind the links.
  for(let i=0;i<72;i++){
   const stream=i%6,seed=i*13.17
   const up=(time/(6+stream*.85)+i*.173+.025*Math.sin(seed))%1
   const x=w*([.09,.24,.39,.58,.74,.91][stream]+.023*Math.sin(seed)+.014*Math.sin(up*10+stream)+.008*Math.sin(time*2+seed))
   const y=h*(1-up),r=1.5+(i*7%11)*.46
   ctx.globalAlpha=.7*Math.sin(Math.PI*up)
   ctx.strokeStyle='#afffff';ctx.lineWidth=.8
   ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.stroke()
   ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-r*.38,y-r*.45,r*.24,0,2*Math.PI);ctx.fill()
  }
  ctx.globalAlpha=1
  const pulse=(time+3)%13
  if(pulse<2.6){
   const angle=.58*Math.sin(Math.PI*pulse/2.6)**2*(.76+.24*Math.cos(pulse*6))
   ctx.save();ctx.scale(w/1600,h/900);ctx.translate(1293,818);ctx.rotate(angle)
   const red=ctx.createLinearGradient(-12,8,-6,17)
   red.addColorStop(0,'#ffac71');red.addColorStop(.4,'#e73914');red.addColorStop(1,'#880e04')
   ctx.fillStyle=red;ctx.fill(new Path2D('M4 -6 Q-20 5 -31 31 Q-24 22 -18 18 L-16 19 L-15 15 Q-7 9 6 5Z'));ctx.restore()
  }
 }
 if(!quiet)frame=requestAnimationFrame(swim)
}
let airTimer
function startAir(){
 const oxygenSeconds=30
 end=performance.now()+oxygenSeconds*1000
 const meter=q('#air progress'),percent=q('#air span')
 async function tick(){
  if(!map.open)return
  const remaining=Math.max(0,(end-performance.now())/1000)
  meter.max=oxygenSeconds;meter.value=remaining
  percent.textContent=Math.ceil(remaining)+'s'
  q('#air').classList.toggle('low',remaining<=10)
  if(!remaining){
   deal()
   playing=false
   clearInterval(airTimer)
   const veil=document.createElement('dialog')
   veil.setAttribute('aria-label','Returning to the Stone Age')
   veil.oncancel=e=>e.preventDefault()
   veil.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:black;margin:0;padding:0;border:none;border-radius:0'
   veil.id='lagoonDream'
   document.body.append(veil)
   veil.showModal()
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   try{
    const clear={opacity:0,backdropFilter:'blur(0px) brightness(1) saturate(1)',backgroundColor:'transparent'}
    const night={opacity:1,backdropFilter:'blur(22px) brightness(.5) saturate(.4)',backgroundColor:'#000'}
    const haze=(color)=>({opacity:.94,backgroundColor:color,backdropFilter:'blur(9px) brightness(1.45) saturate(1.35)'})
    if(!reduced)veil.style.backgroundImage='radial-gradient(ellipse at center,transparent 26%,rgba(0,0,0,.78) 80%)'
    await veil.animate(reduced?[{opacity:0},{opacity:1}]:[clear,haze('rgba(62,202,222,.21)'),night],{duration:reduced?200:2400,easing:'ease-in-out'}).finished
    map.close()
    window.cinemaDestination('stone')
    await veil.animate(reduced?[{opacity:1},{opacity:0}]:[night,haze('rgba(255,187,104,.26)'),clear],{duration:reduced?200:2100,delay:reduced?0:240,easing:'ease-in-out',fill:'forwards'}).finished
   }finally{
    veil.close()
    veil.remove()
    document.querySelector('header .logo')?.focus({preventScroll:true})
   }
  }
 }
 clearInterval(airTimer)
 tick()
 airTimer=setInterval(tick,100)
}
map.onclose=()=>{if(map.open)return;playing=false;clearInterval(airTimer);cancelAnimationFrame(frame);document.documentElement.style.overflow=map.dataset.overflow}
map.onkeydown=e=>e.stopPropagation()
q('#back').onclick=()=>map.close()

q(".crab").onclick=chart.onclick=()=>{
 map.classList.toggle('still',quiet||reduce.matches)
 fill()
 map.dataset.overflow=document.documentElement.style.overflow
 document.documentElement.style.overflow='hidden'
 if(!diveLife.src)diveLife.src='reef-life.webp'
 diveStart=performance.now()
 map.showModal();window.folioStamp('dive');
 startAir()
 swim(performance.now())
}
function unlock(){
 chart.hidden=false;chart.scrollIntoView({block:'nearest'})
 report('Sunlit Lagoon unlocked! Enter now or keep diving.')
}
function report(msg){status.textContent=count+' / 3 pairs  ·  '+msg}
function open(item){window.folioStamp('chests');
 if(item.box.classList.contains('open'))return
 if(miss)miss()
 const {box,btn,p,title}=item
 box.classList.add('open');btn.hidden=true;item.link.hidden=false;item.link.focus({preventScroll:true});btn.setAttribute('aria-expanded',true)
 btn.setAttribute('aria-label',projects[p]+' — '+title)
 if(!first){first=item;report(projects[p]+' — find its partner.');chime(false);return}
 const pair=[first,item];first=null
 if(pair[0].p===p){
 count++;chime(true)
 pair.forEach(v=>{v.box.classList.add('won');v.btn.hidden=true;v.link.hidden=false})
 report(count===3?'All treasures recovered!':'Matched '+projects[p]+'! Open either artifact.')
 if(count===1)unlock()
 item.link.focus({preventScroll:true})
 }else{
 chime(false);report('Different projects. Chests close in 4 seconds.')
 
 miss=()=>{clearTimeout(timer);miss=null;for(const v of pair){const focused=root.activeElement===v.link;v.box.classList.remove('open');v.link.hidden=true;v.btn.hidden=false;v.btn.setAttribute('aria-label',v.name);v.btn.setAttribute('aria-expanded',false);if(focused)v.btn.focus({preventScroll:true})}report('Choose a chest.')}
 const timer=setTimeout(miss,4000)
 }
}
function deal(){
 if(miss)miss()
 first=null;count=0;chart.hidden=true;report('Choose a chest.')
 const deck=mix(mix([0,1,2,3]).slice(0,3).flatMap(p=>mix([0,1,2]).slice(0,2).map(c=>({p,c,n:p+4*Math.floor(Math.random()*2)}))))
 const gold=Math.random()<.24?Math.floor(Math.random()*6):-1
 board.replaceChildren(...deck.map(({p,c,n},i)=>{
 const gems=[['Power of prediction','learning-brain/site/lb04/index.html','541'],['The reflective brain','ai-in-practice/posts/reflective-brain.html','57'],['Faculty engagement','AI-Fluency-Toolkit/framework/index.html','31'],['AI in the classroom','CITL/Studio/Summer_AI_Studio_Outcomes_final.html','139']]
 const gem=gems[p]
 const box=document.createElement('div'),title=gold===i?gem[0]:titles[c][n],name='Open '+(gold===i?'golden ':'')+'chest '+(i+1)
 box.className='box'+(gold===i?' gold':'')
 box.innerHTML='<button aria-expanded="false"><div class="lid"></div><div class="card"><img alt=""><b></b><small></small></div></button><a hidden target="_blank" rel="noopener"></a>'
 const btn=box.firstChild,link=box.lastChild
 btn.setAttribute('aria-label',name)
 box.querySelector('img').src=gold===i?'previews/gallery/'+gem[2]+'.jpg':'previews/'+sets[c][n][2]
 box.querySelector('b').textContent=title
 box.querySelector('small').textContent=projects[p]
 link.href=gold===i?'https://jimwentworth.github.io/'+gem[1]:sets[c][n][1];link.innerHTML=box.querySelector('.card').outerHTML
 link.querySelector('b').append(' ↗')
 link.onclick=()=>window.travelStamp?.(projects[p])
 btn.onclick=()=>open({p,title,name,btn,link,box})
 return box
 }))
 pickGem()
}
const oct=q('.oct')
function pickGem(){
 const used=new Set([...board.querySelectorAll('a'),oct].map(a=>a.href))
 const gem=mix(pool.filter(x=>!used.has(x.url)))[0]
 oct.href=gem.url
 oct.setAttribute('aria-label','Hidden artifact: '+gem.title+' — '+gem.project+' (opens in new tab)')
 oct.querySelector('img').src='previews/'+gem.img
 oct.querySelector('b').textContent=gem.title+' ↗'
 oct.onclick=()=>window.travelStamp?.(gem.project)
}
deal()
for(let i=0;i<22;i++){
 const bubble=document.createElement('u')
 bubble.style.cssText='left:'+Math.random()*99+'%;animation-delay:-'+Math.random()*12+'s;animation-duration:'+(6+Math.random()*7)+'s;width:'+(3+Math.random()*8)+'px'
 q('.bubbles').append(bubble)
}
const crab=q('.crab')
let wary=false
reef.onpointerleave=()=>{wary=false}
reef.onpointermove=e=>{
 if(quiet)return
 const r=reef.getBoundingClientRect()
 reef.style.setProperty('--x',e.clientX-r.left+'px');reef.style.setProperty('--y',e.clientY-r.top+'px')
 if(e.pointerType!=='mouse'||e.buttons||reduce.matches||crab.matches(':focus-visible'))return
 const c=crab.getBoundingClientRect(),x=c.left+c.width/2,dx=x-e.clientX
 const distance=Math.hypot(dx,c.top+c.height/2-e.clientY)
 if(distance>135)wary=false
 if(wary||distance>84||c.left<r.left+14||c.right>r.right-14||crab.matches(':hover,.dodging'))return
 wary=true
 crab.classList.add('dodging')
 const step=dx<0?-Math.min(34,c.left-r.left):Math.min(34,r.right-c.right)
 crab.firstChild.animate([{transform:'none'},{transform:'translate('+step+'px,-6px) rotate('+step/3+'deg)',offset:.22},{transform:'translate('+step+'px,0)',offset:.45},{transform:'none'}],{duration:760,easing:'ease-out'}).finished.finally(()=>crab.classList.remove('dodging'))
}
}