;(()=>{
const row=document.querySelector('.radarShortcuts')
function shortcut(id,title,art,open){
 const b=document.createElement('button')
 b.id=id;b.title=title
 b.innerHTML='<svg width="29" height="29" viewBox="0 0 32 32" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">'+art+'</svg>'
 b.onclick=e=>{e.stopPropagation();open(b)}
 row.append(b)
}
shortcut('driveKey','Cinema 27 · Drive-in','<rect x="2" y="3" width="28" height="16" rx="2"/><path d="M13 7v8l7-4zM6 19v6m20-6v6M9 27l2-5h10l2 5v2H9zM7 26h2m14 0h2"/>',()=>window.garageCinema(true))
const wheelStorage='jetson.midway.wheel.v1'
const cars=Array.from({length:8},(_,i)=>{
 const a=i*Math.PI/4,x=16+11.2*Math.sin(a),y=13.8-11.2*Math.cos(a)
 return '<path stroke-width="1.2" d="M16 13.8L'+x+' '+y+'"/><rect x="'+(x-1.8)+'" y="'+(y-.9)+'" width="3.6" height="3.2" rx=".9" stroke-width=".85" fill="currentColor"/>'
}).join('')
shortcut('wheelKey','Ferris Wheel · Midway Map','<circle cx="16" cy="13.8" r="11.2" stroke-width="1.4"/>'+cars+'<circle cx="16" cy="13.8" r="2" fill="currentColor"/><path d="M9 30l7-16 7 16M6 30h20"/>',()=>{
 if(!testing&&!previewing)try{localStorage.setItem(wheelStorage,'seen')}catch{}
 location.assign('midway.html'+(testing||previewing?'#wheel-preview':'#wheel'))
})
shortcut('atlasKey','Project Constellation','<path d="M5 21L12 8l13 4-5 13-15-4" stroke-width="1.4"/><g fill="currentColor"><circle cx="5" cy="21" r="2"/><circle cx="12" cy="8" r="2"/><circle cx="20" cy="25" r="2"/><path d="M25 5l1.5 5.5L31 12l-4.5 1.5L25 19l-1.5-5.5L19 12l4.5-1.5Z"/></g>',b=>window.openProjectAtlas(b))
shortcut('brainKey','Neural Network','<path d="M16 7C15 1 7 3 8 9Q3 9 4 15Q0 21 7 23C7 30 15 30 16 25C17 30 25 30 25 23Q32 21 28 15Q29 9 24 9C25 3 17 1 16 7V25M8 9q0 5 4 5M24 9q0 5-4 5M7 23q0-5 5-5M25 23q0-5-5-5"/>',b=>window.openBrainNetwork(b))
shortcut('tridentKey','Atlantis · Trident','<path d="M16 2v28M12.5 7 16 2l3.5 5M6 7v7q0 6 10 6t10-6V7M3 11l3-5 3 5m14 0 3-5 3 5M13 24h6m-5 6h4"/>',()=>{
 window.returnToScene('ocean:future')
 if(state.tridentKey)window.openAtlantis()
 else requestAnimationFrame(()=>document.querySelector('#treasureDive').scrollIntoView({block:'center'}))
})
shortcut('atelierKey','Painter’s Studio','<path d="M16 3a13 13 0 1 0 0 26c8 0-3-10 7-10C33 19 30 3 16 3Z"/><g fill="currentColor" stroke="none"><circle cx="9" cy="13" r="2.1"/><circle cx="15" cy="9" r="2.1"/><circle cx="22" cy="11" r="2.1"/><circle cx="10" cy="21" r="2.1"/></g>',()=>window.openAtelier())
const buttons=[...row.querySelectorAll('button')]
const names=new Map(buttons.map(b=>[b.id,b.title]))
const hint='Keep exploring to unlock new scenes.'
const storage='jetson.discovery.v1'
const initialState=()=>({sxLaunch:'seen',themes:[],files:[],temples:[],studioTabs:0})
let state=initialState(),testing=false
function wheelProgress(){
 if(testing)return
 try{
  let earned=localStorage.getItem(wheelStorage)
  if(earned===null&&JSON.parse(localStorage.getItem('jetson.midway.visited.v1'))?.includes('Beer Garden')){earned='new';localStorage.setItem(wheelStorage,earned)}
  if(earned==='new'||earned==='seen'){
   state.wheelKey=earned
   if(!state.visitedRooms.includes('wheelKey'))state.visitedRooms.push('wheelKey')
  }else{
   delete state.wheelKey
   state.visitedRooms=state.visitedRooms.filter(id=>id!=='wheelKey')
  }
 }catch{}
 paint()
}
function resetWheel(){try{localStorage.setItem(wheelStorage,'reset')}catch{}}
window.addEventListener('pageshow',wheelProgress)
window.addEventListener('storage',e=>{if(e.key===wheelStorage)wheelProgress()})
const resetScenes=location.hash==="#reset-scenes"
window.addEventListener("hashchange",()=>{if(location.hash==="#reset-scenes")location.reload()})
if(resetScenes){
 resetWheel()
 window.resetCabinetDrawers?.()
 try{localStorage.removeItem(storage)}catch{}
 try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
}else{
 try{Object.assign(state,JSON.parse(localStorage.getItem(storage)))}catch{}
}
function save(){if(testing)return;try{localStorage.setItem(storage,JSON.stringify(state))}catch{}}
const notice=document.createElement('div')
notice.className='sceneNotice'
notice.setAttribute('role','status')
notice.setAttribute('popover','manual')
notice.hidden=true
document.body.append(notice)
let timer
function tell(message,b){
 clearTimeout(timer)
 notice.textContent=message;notice.hidden=false
 notice.showPopover?.()
 const r=b?.getBoundingClientRect()
 notice.style.bottom=r?Math.max(8,innerHeight-r.top+8)+'px':'6vh'
 notice.style.left=r?Math.max(notice.offsetWidth/2+6,Math.min(innerWidth-notice.offsetWidth/2-6,r.left+r.width/2))+'px':'50%'
 timer=setTimeout(()=>{notice.hidePopover?.();notice.hidden=true},3000)
}
function paint(){

 for(const b of buttons){
 const status=state[b.id]||'locked'
 b.dataset.scene=status==='new'&&quiet?'ready':status
 b.title=status==='locked'?hint:names.get(b.id)
 b.setAttribute('aria-label',status==='locked'?'Locked scene '+(buttons.indexOf(b)+1)+'. '+hint:names.get(b.id)+(status==='new'?' · Newly unlocked':''))
 }
}
function unlock(id){
 if(state[id]||!names.has(id))return
 state[id]='new';save();paint()
 tell('✦ Unlocked · '+names.get(id))
}
window.radarDiscovery=unlock
window.studioReady=()=>state.studioTabs===15
window.studioTab=i=>{
 state.studioTabs|=1<<i
 save()
 return window.studioReady()
}
window.vaultReady=()=>['observatory','museum','conservatory'].every(id=>state.temples.includes(id))
window.templeDiscovery=id=>{
 if(state.temples.includes(id))return
 state.temples.push(id)
 if(state.temples.length===2)unlock('tridentKey')
 else save()
}
// Separate actual room visits from eligibility and temporary test access.
let previewing=false
if(!state.visitedRooms){
 const entryKeys=['cutKey','driveKey','wheelKey','atlasKey','brainKey','tridentKey','atelierKey']
 state.visitedRooms=buttons.filter(b=>entryKeys.includes(b.id)?state[b.id]:b.id!=='sxLaunch'&&state[b.id]==='seen').map(b=>b.id)
 if(state.studioTabs&&!state.visitedRooms.includes('blueKey'))state.visitedRooms.push('blueKey')
 if(state.temples.length&&!state.visitedRooms.includes('tridentKey'))state.visitedRooms.push('tridentKey')
 save()
}
wheelProgress()
window.folioTest=()=>testing||previewing
const keys={sxLaunch:'micro',radarProjector:'theater',cutKey:'cut',cabinetKey:'cab',blueKey:'blue',slideKey:'slide',driveKey:'drive',atlasKey:'stars',brainKey:'brain',tridentKey:'city',atelierKey:'paint'}
for(const id of state.visitedRooms)if(keys[id])window.folioStamp(keys[id])
window.recordRoom=id=>{
 if(keys[id])window.folioStamp(keys[id])
 if(testing||previewing||!names.has(id)||state.visitedRooms.includes(id))return
 state.visitedRooms.push(id);save()
}
window.passportLog=()=>({
 themes:scenes.map(([id,name],i)=>[name,state.themes.includes(id),worlds.children[i].querySelector('svg').outerHTML]),
 rooms:buttons.map(b=>[names.get(b.id),state.visitedRooms.includes(b.id),b.querySelector('svg').outerHTML,!!state[b.id]]),
 testing
})
let last,count=0,start=0
row.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(!state[b.id]){
 const now=performance.now()
 if(last!==b||now-start>1800){start=now;count=0}
 last=b
 if(++count<4){e.preventDefault();e.stopImmediatePropagation();tell(hint,b);return}
 previewing=true;setTimeout(()=>{previewing=false},0)
 }
 count=0
 if(state[b.id]){state[b.id]='seen';save();paint()}
 notice.hidePopover?.();notice.hidden=true
},true)
const group=document.createElement('span'),worlds=document.createElement('span')
group.className='streamDiscoveries'
worlds.className='sceneVisits'
worlds.setAttribute('role','group')
worlds.setAttribute('aria-label','Visited scenes')
document.querySelector('.driftHead div').before(group)
group.append(row,worlds)
const scenes=[
 ['jetson','Jetson 3030','future','<circle cx="16" cy="16" r="10"/><ellipse cx="16" cy="16" rx="15" ry="4" transform="rotate(-25 16 16)"/>'],
 ['bridge','Space','bridge','<path d="M16 2 27 29 16 22 5 29Z"/><path d="M16 10v8m-3-4h6"/>'],
 ['stone','Stone Age','stone','<path d="M16 27C-2 27 1 5 16 5s17 19 5 20c-14 1-15-15-5-15 9 0 9 10 2 10-5 0-5-5-2-5"/>'],
 ['jungle','Jungle','jungle:future','<path d="M4 28Q10 18 22 11M8 23C0 7 19 9 28 4Q28 30 8 23ZM14 17l1-5m-1 5 6 1"/>'],
 ['ocean','Undersea','ocean:future','<path d="M3 16c7-10 15-8 21-2l5-5v14l-5-5C18 24 10 26 3 16Z"/><circle cx="10" cy="15" r="1"/><path d="M16 10l-3-4q6 0 8 6"/>'],
 ['corsa','Corsa 27','corsa','<path d="M6 29V5c7-4 13 4 21 0v14c-8 4-14-4-21 0"/><path fill="currentColor" stroke="none" d="M6 5h7v7H6zm7 7h7v7h-7zm7-6h7v7h-7z"/>']
]
for(const [id,name,target,art] of scenes){
 const b=document.createElement('button')
 b.type='button'
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>'
 b.onclick=()=>{
  if(!state.themes.includes(id)){tell(hint,b);return}
  window.returnToScene(target)
 }
 worlds.append(b)
}
function updateVisits(current){
 scenes.forEach(([id,name],i)=>{
  const b=worlds.children[i],visited=state.themes.includes(id)
  b.dataset.scene=visited?'seen':'locked'
  b.title=visited?name:hint
  b.setAttribute('aria-label',visited?'Return to '+name:'Undiscovered scene '+(i+1)+'. '+hint)
  b.setAttribute('aria-current',String(id===current))
 })
}
function theme(){
 const current=['bridge','stone','ocean','jungle','corsa'].find(c=>document.body.classList.contains(c))||'jetson'
 paint()
 if(!state.themes.includes(current)){state.themes.push(current);save()}
 updateVisits(current)
 if(state.themes.length>=3)unlock('blueKey')
}
let change
new MutationObserver(()=>{clearTimeout(change);change=setTimeout(theme,250)}).observe(document.body,{attributes:true,attributeFilter:['class']})
theme()
if(resetScenes)tell("Discovery icons reset")
const secret=document.querySelector(".driftHead div button:nth-child(2)"),promptBox=document.createElement("dialog")
secret.setAttribute("aria-description","Activate four times to reset discoveries or six times to preview all discoveries until reload.")
promptBox.id='resetDiscoveries'
promptBox.setAttribute('aria-labelledby','resetQuestion')
promptBox.innerHTML='<strong id="resetQuestion">Reset discovery icons?</strong><p>The cabinet drawers and study key will reset too. Only the microscope and your current scene will stay orange. Your passport stamps and settings will stay as they are.</p><form method="dialog"><button value="cancel" autofocus>Cancel</button><button value="reset">Reset icons</button></form>'
document.body.append(promptBox)
let resetHits=0,resetStart=0,decision
secret.addEventListener('click',()=>{
 const now=performance.now()
 if(!resetHits||(resetHits<4&&now-resetStart>1800)){resetHits=0;resetStart=now}
 resetHits++
 if(resetHits===4){
  decision=setTimeout(()=>{
   const reset=resetHits===4
   resetHits=0
   if(!reset||promptBox.open)return
   promptBox.returnValue=''
   promptBox.showModal()
  },600)
 }else if(resetHits===6){
  clearTimeout(decision)
  resetHits=0
  // Use an isolated, unsaved discovery record for the rest of this page load.
  testing=true
  state={...state,files:[...state.files],themes:scenes.map(([id])=>id),temples:['observatory','museum','conservatory']}
  for(const b of buttons)state[b.id]='seen'
  last=null;count=0
  theme()
  tell('All discoveries open for testing · Reload to restore progress')
 }
})
promptBox.onclose=()=>{
 if(promptBox.returnValue!=='reset')return
 testing=false
 state={...initialState(),visitedRooms:[]}
 resetWheel()
 window.resetCabinetDrawers?.()
 last=null;count=0
 theme()
 tell('Discovery icons reset')
}
const files=new Map(journalFlight.map(f=>[f[1],false]))
for(const f of synapseData[12])files.set(f[1],f[4]==='Video'||files.get(f[1]))
function opened(url,external){
 if(!files.has(url))return
 if(external&&files.get(url))unlock('radarProjector')
 if(state.files.length>=5||state.files.includes(url))return
 state.files.push(url);save()
 if(state.files.length===5)unlock('slideKey')
}
const stamp=window.travelStamp
window.travelStamp=value=>{stamp?.(value);opened(value,false)}
function follow(e){
 if(e.button>1)return
 const a=e.composedPath().find(n=>n instanceof HTMLAnchorElement)
 if(!a)return
 if(a.closest('.discovery,#valleyBloom,#towLink,#expressStation,[data-hidden-gem]'))unlock('cabinetKey')
 opened(a.href,true)
}
document.addEventListener('click',follow,true)
document.addEventListener('auxclick',follow,true)
document.addEventListener('playing',e=>{if(e.target instanceof HTMLVideoElement&&!e.target.muted)unlock('radarProjector')},true)
})()
