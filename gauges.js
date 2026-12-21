;(()=>{
const gauges=[...document.querySelectorAll('.stats .stat')]
const names=['File explorer','The Learning Brain','Journal timeline','New arrivals']
const d=document.createElement('dialog')
d.id='gaugeView';d.setAttribute('aria-labelledby','gvTitle')
d.innerHTML='<div class="gvHead"><div><small>JETSON　 /　 PUBLIC ARCHIVE</small><h2 id="gvTitle"></h2></div><button aria-label="Close">×</button></div><div class="gvContent"></div>'
document.body.append(d)
const pane=d.lastChild,close=d.querySelector('button')
let current,cleanup=()=>{},serial=0
close.onclick=()=>d.close()
d.onclose=()=>{serial++;cleanup();pane.replaceChildren();gauges[current].focus({preventScroll:true})}
function node(parent,tag,label,cls){
 const e=document.createElement(tag)
 if(label)e.textContent=label
 if(cls)e.className=cls
 parent.append(e);return e
}
function link(parent,label,url,cls){
 const a=node(parent,'a',label,cls)
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function photo(p,item){
 const img=node(p,'img');img.alt='';img.loading='lazy'
 img.src=item[2].startsWith('https:')?item[2]:'previews/'+item[2]
 img.onerror=()=>{img.hidden=true}
}
const catalog=[...gaugeArchive.arrivals,...journalFlight].filter((a,i,all)=>all.findIndex(b=>b[1]===a[1])===i)
function group([name,url]){
 const t=gaugeArchive.types[name]||gaugeArchive.arrivals.find(a=>a[1]===url)?.[4]||''
 if(/Video|Podcast/i.test(t)||/youtu\.be|youtube\.com|\/video\/|\.mp4|\.mp3/i.test(url)||/\(Video\)|Flythrough|Debate|Final Cut/.test(name))return 'Video & audio'
 if(/Word|Docs|Document|Article/.test(t)||/\/document\/|\.pdf/.test(url))return 'Documents'
 if(/Gallery|Media collection|Prezi/.test(t)||/\/presentation\//.test(url))return 'Galleries & slides'
 return 'Web & interactive'
}
function explorer(){
 node(pane,'p','Browse public journal previews by format. Private files are excluded.')
 const search=node(pane,'input');search.type='search';search.placeholder='Search the public collection';search.setAttribute('aria-label',search.placeholder)
 const filters=node(pane,'div','','gvFilters'),grid=node(pane,'div','','gvGrid')
 const data=catalog.map(a=>[a,group(a)])
 let filter='All'
 function render(){
  const results=data.filter(([a,k])=>(filter==='All'||filter===k)&&a[0].toLowerCase().includes(search.value.trim().toLowerCase()))
  grid.replaceChildren()
  for(const b of filters.children)b.setAttribute('aria-pressed',String(b.textContent===filter))
  let start=0
  function more(){
   const items=results.slice(start,start+24)
   for(const [a,k] of items){
    const card=link(grid,'',a[1]);photo(card,a);node(card,'small',k);node(card,'b',a[0]+' ↗')
   }
   start+=items.length
   if(start<results.length){
    const btn=node(grid,'button','Show more · '+(results.length-start)+' left')
    btn.onclick=()=>{btn.remove();more()}
   }
  }
  if(!results.length)node(grid,'p','No matches. Try another format or search term.')
  more()
 }
 for(const k of ['All',...new Set(data.map(a=>a[1]))])node(filters,'button',k).onclick=()=>{filter=k;render()}
 search.oninput=render;render()
}
// Read published pages only. Keep the bundled public snapshot if offline.
function journal(){
 const diary=new Map(gaugeArchive.weeks.map(([date,...info])=>[date,info]))
 const bar=node(pane,'div','','gvRow')
 node(bar,'p','Latest daily and weekly entries')
 link(bar,'Full archive ↗',root+'archive/index.html')
 const list=node(pane,'div','','gvJournal')
 function row(date){
  const [title,summary]=diary.get(date)
  const a=link(list,'',root+'journal/'+date+'.html')
  node(a,'time',new Date(date+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}))
  const body=node(a,'div');node(body,'b',title)
  if(summary)node(body,'p',summary)
  node(a,'span','↗');return a
 }
 for(const date of diary.keys())row(date)

}
function arrivals(){
 const id=serial
 let slides=catalog.filter(a=>a[3]?.startsWith('Added')).slice(0,15),pos=0,playing=!quiet,timer,used=false
 const stage=node(pane,'div','','gvStage'),info=node(pane,'div','','gvInfo')
 info.setAttribute('aria-live','polite')
 const nav=node(pane,'div','','gvControl')
 const prev=node(nav,'button','←'),play=node(nav,'button'),next=node(nav,'button','→')
 prev.setAttribute('aria-label','Previous artifact');next.setAttribute('aria-label','Next artifact')
 link(pane,'Full journal gallery ↗',root+'artifacts/gallery.html','gvMore')
 function begin(){
  clearTimeout(timer)
  play.textContent=playing?'Pause':'Play'
  if(playing&&!document.hidden&&!stage.matches(':hover')&&!info.matches(':hover')&&!stage.contains(document.activeElement)&&!info.contains(document.activeElement))timer=setTimeout(()=>move(1,false),6000)
 }
 function move(step,manual=true){
  if(manual){playing=false;used=true}
  pos=(pos+step+slides.length)%slides.length
  stage.replaceChildren();info.replaceChildren()
  const selected=slides[pos]
  for(let j=-1;j<=1;j++){
   const a=slides[(pos+j+slides.length)%slides.length]
   const card=j?node(stage,'button'):link(stage,'',a[1])
   card.setAttribute('aria-label',(j?'Show ':'Open ')+a[0])
   if(j)card.onclick=()=>move(j)
   photo(card,a)
   if(!quiet&&step)card.animate([{opacity:.35,translate:step*35+'px 0'},{opacity:1,translate:'0 0'}],{duration:390})
  }
  node(info,'small',selected[3]+'  ·  '+(pos+1)+' / '+slides.length)
  link(info,selected[0]+' ↗',selected[1])
  begin()
 }
 prev.onclick=()=>move(-1);next.onclick=()=>move(1)
 play.onclick=()=>{used=true;playing=!playing;begin()}
 for(const el of [stage,info]){
  el.onmouseenter=el.onmouseleave=el.onfocusin=begin
  el.onfocusout=()=>queueMicrotask(begin)
 }
 let touch
 stage.ontouchstart=e=>touch=e.touches[0].clientX
 stage.ontouchend=e=>{const dx=e.changedTouches[0].clientX-touch;if(Math.abs(dx)>45)move(dx<0?1:-1)}
 pane.onclick=e=>{if(e.target.closest('a')){playing=false;used=true;begin()}}
 d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}
 document.addEventListener('visibilitychange',begin)
 cleanup=()=>{playing=false;clearTimeout(timer);document.removeEventListener('visibilitychange',begin);pane.onclick=null;d.onkeydown=null}
 move(0,false)

}
d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();d.close()}})
let pending,count=0,delay
gauges.forEach((g,i)=>{
 const original=g.onclick
 g.setAttribute('aria-description','Activate three times for '+names[i])
 g.onclick=e=>{
  clearTimeout(delay)
  if(pending!==g){if(pending)delete pending.dataset.pulses;pending=g;count=0}
  g.dataset.pulses=String(++count)
  if(count<3){
   delay=setTimeout(()=>{count=0;delete g.dataset.pulses;if(!document.querySelector('dialog[open]'))original.call(g,e)},460)
   return
  }
  count=0;delete g.dataset.pulses
  if(i===1)return g.dispatchEvent(new Event('openNetwork'))
  current=i;serial++;cleanup=()=>{};d.dataset.view=i
  d.querySelector('h2').textContent=names[i]
  d.showModal();[explorer,null,journal,arrivals][i]()
  d.scrollTop=0;close.focus({preventScroll:true})
 }
})
})()
