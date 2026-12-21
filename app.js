// Shared vocabulary for persistent controls and dynamically rendered actions.
const themeTerms={
 future:{deck:'Flight deck',launch:'✦  Hyperspeed',verb:'Fly',trip:'flight',report:'Flight'},
 stone:{deck:'Base camp',launch:'◆  Canyon Run',verb:'Run',trip:'run',report:'Trail'},
 bridge:{deck:'Bridge',launch:'✦  Warp Speed',verb:'Engage',trip:'Warp Speed',report:'Mission'},
 corsa:{deck:'Paddock',launch:'⚑  Grand Prix',verb:'Race',trip:'race',report:'Pit'},
 jungle:{deck:'Field camp',launch:'◆  Excursion',verb:'Explore',trip:'excursion',report:'Field'},
 ocean:{deck:'Dive deck',launch:'≋  Deep Dive',verb:'Dive',trip:'dive',report:'Dive'}
}
function deckTerms(){
 const c=document.body.classList
 return themeTerms[c.contains('corsa')?'corsa':c.contains('jungle')?'jungle':c.contains('ocean')?'ocean':c.contains('bridge')?'bridge':c.contains('stone')?'stone':'future']
}
const root='https://jimwentworth.github.io/citl-work-journal/',months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),colors=['#67edd9','#ff9866','#a69bff','#f8d677','#65b2fc','#eb87bb'],types=['Images','Documents','Web','Video','Slides','Other']
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),num=n=>n.toLocaleString('en-US')
function show(i,html){document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',j===i));document.body.classList.toggle("flying",i===0);app.innerHTML=html;scrollTo(0,0);if(i===0)launch()}
// Derive all four readouts from the published indexes bundled with this release.
const journalMetrics=(()=>{
 const unique=(rows,key)=>[...new Map(rows.filter(a=>a[key]).map(a=>[a[key],a])).values()]
 const gallery=unique([...gaugeArchive.arrivals,...journalFlight].filter(a=>a[2]),1)
 const projects=unique(synapseData.filter(row=>typeof row[2]==='string'&&row[2].length>0),2)
 const artifacts=unique(art,1)
 const groups=new Map()
 for(const a of artifacts){
  const name=a[2]?.trim()
  if(!name)continue
  if(!groups.has(name))groups.set(name,[])
  groups.get(name).push(a)
 }
 return {gallery,projects,artifacts,groups:[...groups].sort(([a],[b])=>a.localeCompare(b))}
})()
function browseMetric(i){window.folioStamp('metrics');
 const {gallery,projects,groups}=journalMetrics
 const items=[gallery,projects,groups][i]
 const title=['Gallery links','Projects','Collections'][i]
 openDisplay(title,'<div class=filters><input type=search aria-label="Search '+title+'" placeholder="Search '+title.toLowerCase()+'"></div><p></p><div class=cards></div><button class=link>Load more ↓</button>')
 const input=portal.querySelector('input'),grid=portal.querySelector('.cards'),more=portal.querySelector('.link')
 let limit=24
 function render(){
  const results=items.filter(a=>a[0].toLowerCase().includes(input.value.trim().toLowerCase()))
  portal.querySelector('p').textContent=num(results.length)+' of '+num(items.length)+' '+title.toLowerCase()
  grid.innerHTML=results.slice(0,limit).map(a=>{
   const [name,value,path]=a
   if(i===2)return '<button class=card data-group="'+groups.indexOf(a)+'"><div class=pad><small>'+value.length+(value.length===1?' artifact':' artifacts')+'</small><b>'+esc(name)+'</b></div></button>'
   const url=i===1?root+'projects/'+path:value
   const image=i===0?'<img loading="lazy" alt="" src="'+esc(path.startsWith('https:')?path:'previews/'+path)+'">':''
   return '<a class=card target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+image+'<div class=pad><b>'+esc(name)+' ↗</b></div></a>'
  }).join('')
  more.hidden=limit>=results.length
 }
 grid.onclick=e=>{
  const b=e.target.closest('[data-group]')
  if(!b)return
  const [name,rows]=groups[b.dataset.group]
  openDisplay(esc(name),'<button class=link onclick="browseMetric(2)">← Collections</button><div class=cards>'+rows.map(card).join('')+'</div>')
 }
 input.oninput=()=>{limit=24;render()}
 more.onclick=()=>{limit+=24;render()}
 render()
}
function home(){show(0,banner.innerHTML+'<div class=stats>'+[['Gallery links',journalMetrics.gallery.length,'▤','browseMetric(0)'],['Projects',journalMetrics.projects.length,'✦','browseMetric(1)'],['Collections',journalMetrics.groups.length,'◷','browseMetric(2)'],['Journal artifacts',journalMetrics.artifacts.length,'◈','library()']].map(([k,n,s,c],i)=>`<button class=stat style="--c:${colors[i]}" onclick='${c}'>${dial(i,n)}<div><small>${k}</small><strong>${num(n)}</strong></div></button>`).join('')+`</div><div class=grid><section class=panel><div class=row><h2>Activity timeline<small class="snapshotDate">Through Dec 15, 2026</small></h2><select aria-label="Activity metric" id=metric onchange="chart()"><option>Saved files</option><option>AI-generated</option><option>Active days</option></select></div><div class=plot id=plot></div><p id=peak></p></section><section class=panel><h2>File spectrum<small class="snapshotDate">Through Dec 15, 2026</small></h2><div id=ring class=ring><div>${num(summary.totals[0])}<small>Files</small></div></div><div class=legend id=key></div></section></div><section id="drift" aria-labelledby="driftTitle"><div class="driftHead"><h2 id="driftTitle">Artifact stream</h2><div><button aria-label="Scroll left">←</button><button aria-label="Pause stream">Ⅱ</button><button aria-label="Scroll right">→</button></div></div><div class="artifactTrack"></div></section><footer>Gauges cover all public journal dates. Gallery links and artifact IDs are counted separately. Aggregate activity through December 15, 2026 · Active days count Chicago dates with a saved file. AI-generated files are a subset of saved files. Journal artifacts span all dates and can overlap with saved files. December is partial.</footer>`);chart();let start=0,segments=[];key.innerHTML=types.map((t,i)=>{let n=summary.formats[i],end=start+n/summary.totals[0]*100;segments.push(colors[i]+' '+start+'% '+end+'%');let arc=document.createElement('span');arc.className='arc';arc.style.background='conic-gradient(transparent 0 '+start+'%, '+colors[i]+' '+start+'% '+end+'%, transparent '+end+'% 100%)';arc.style.color=colors[i];ring.append(arc);start=end;return `<button onclick="formatSummary(${i})"><i style="--lamp:${colors[i]};background:${colors[i]}"></i>${t}<b>${n}</b></button>`}).join('');ring.style.background='conic-gradient('+segments+')'
const arcs=ring.querySelectorAll('.arc')
// The leading edge returns to twelve once per revolution. Count only the
// displayed snapshot, leaving category values and the source data untouched.
const spectrumDial=ring,readout=spectrumDial.firstElementChild
let countFrame=0
function finishScan(){
 cancelAnimationFrame(countFrame)
 if(countFrame&&readout.querySelector('small')?.textContent==='Scanning'){
  readout.firstChild.nodeValue=num(summary.totals[0])
  readout.querySelector('small').textContent='Files'
  readout.removeAttribute('aria-label')
 }
 countFrame=0
}
spectrumDial.addEventListener('animationiteration',event=>{
 if(event.animationName!=='spectrumSweep'||event.pseudoElement!=='::after')return
 if(quiet||document.hidden||spectrumDial.querySelector('.lit')||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 finishScan()
 const total=summary.totals[0],start=performance.now()
 readout.setAttribute('aria-label',num(total)+' files')
 readout.querySelector('small').textContent='Scanning'
 readout.firstChild.nodeValue='0'
 function tick(now){
  const progress=Math.max(0,(now-start-100)/2100)
  if(progress>=1||quiet||document.hidden||!spectrumDial.isConnected||matchMedia('(prefers-reduced-motion: reduce)').matches)return finishScan()
  readout.firstChild.nodeValue=num(Math.floor(total*progress*(2-progress)))
  countFrame=requestAnimationFrame(tick)
 }
 countFrame=requestAnimationFrame(tick)
})
for(const [i,b] of [...key.children].entries()){
b.onmouseenter=b.onfocus=()=>{finishScan();arcs.forEach((a,j)=>a.classList.toggle('lit',j===i));ring.firstElementChild.innerHTML=b.lastElementChild.textContent+'<small>'+types[i]+'</small><span class=portion>'+(100*Number(b.lastElementChild.textContent)/summary.totals[0]).toFixed(1)+'%</span>'}
b.onmouseleave=b.onblur=()=>{arcs[i].classList.remove('lit');ring.firstElementChild.innerHTML=num(summary.totals[0])+'<small>Files</small>'}
}}
function selectMetric(i){metric.selectedIndex=i;chart();plot.scrollIntoView({block:'center'})}
function days(){selectMetric(2)}
function formatSummary(i){
 openDisplay('File spectrum',`<p>${types[i]} · ${num(summary.formats[i])} of ${num(summary.totals[0])} files</p><p>Activity is shown as totals only. Browse the work journal for published projects.</p><button class=brief onclick="library()">Journal library →</button>`)
}
function chart(){let j=metric.selectedIndex,v=summary.monthly[j],max=Math.max(...v);plot.innerHTML=v.map((n,i)=>`<button onclick="monthSummary(${i})">${n}<div class=bar style="--lag:${i*.21}s;height:${n/max*76}%"></div><small>${months[i]}</small></button>`).join('');const tip=document.createElement('output');tip.className='monthTip';tip.hidden=true;plot.append(tip)
for(const [i,btn] of [...plot.querySelectorAll('button')].entries()){
const delta=v[i]-v[i-1],msg=months[i]+' · '+v[i]+' '+(j===1?'AI-generated files':metric.value.toLowerCase())+(i?' · '+(delta>0?'+':'')+delta+' vs '+months[i-1]:'')+(i===11?' · through Dec 15':'')
btn.setAttribute('aria-label',msg)
btn.onfocus=btn.onmouseenter=()=>{tip.textContent=msg;tip.hidden=false;tip.style.left=Math.max(2,Math.min(plot.clientWidth-tip.offsetWidth-2,btn.offsetLeft+btn.offsetWidth/2-tip.offsetWidth/2))+'px'}
btn.onblur=btn.onmouseleave=()=>tip.hidden=true
}
peak.innerText=months[v.indexOf(max)]+' led with '+max+' '+(j===1?'AI-generated files':metric.value.toLowerCase())+'.'}
function monthSummary(i){
 const [saved,generated,active]=summary.monthly.map(row=>row[i])
 openDisplay(months[i]+' 2026',`<p>${saved} saved files · ${generated} AI-generated · ${active} active days</p><button class=brief onclick="library()">Journal library →</button>`)
}
function card([name,id,category]){
 return `<a class=card target=_blank rel=noopener href="${root}artifacts/index.html#${id}">${thumbs[id]?'<img loading=lazy alt="" src="'+root+thumbs[id]+'" onerror="this.remove()">':''}<div class=pad><small>${esc(category||'Journal')} ↗</small><b>${esc(name)}</b></div></a>`
}
function library(){window.folioStamp('search');
 openDisplay('Journal library',`<div class=filters><input type=search id=q placeholder="Search journal artifacts" aria-label="Search journal artifacts"><select aria-label="Collection" id=topic></select></div><p id=count></p><div class=cards id=list></div><button id=more class=link>Load more ↓</button>`)
 const choices=[destinations.find(d=>d.items===art),...destinations.filter(d=>d.items!==art)]
 const [query,topic,count,list,more]=portal.querySelectorAll('#q,#topic,#count,#list,#more')
 choices.forEach(d=>topic.add(new Option(d.title)))
 let n=24
 function render(){
  const a=choices[topic.selectedIndex].items.filter(f=>f.join(' ').toLowerCase().includes(query.value.trim().toLowerCase()))
  count.innerText=num(a.length)+' results'
  list.innerHTML=a.slice(0,n).map(card).join('')
  more.style.display=n<a.length?'flex':'none'
 }
 query.oninput=topic.onchange=()=>{n=24;render()}
 more.onclick=()=>{n+=24;render()};render()
}
function talk(){missions()}
function dial(i,n){
let icons=['M9 14h9l3 4h13v14H9z M9 21h25','M22 8Q22 21 35 22Q22 23 22 36Q21 23 9 22Q21 21 22 8Z','M11 16h22v17H11z M16 12v7M28 12v7M11 22h22M17 27h3M24 27h3','M9 17l13-7 13 7-13 7z M9 23l13 7 13-7M9 29l13 7 13-7']
return `<svg viewBox="0 0 44 44" aria-hidden="true"><g fill="currentColor" opacity=".48">${Array.from({length:32},(_,j)=>`<circle cx="22" cy="2" r=".88" transform="rotate(${j*11.25} 22 22)"/>`).join('')}</g><g class="dialLight" style="animation-delay:-${i*1.2}s"><circle cx="22" cy="2" r="1.95" fill="currentColor"/><circle cx="22" cy="2" r="1.18" fill="#fff"/></g><path d="${icons[i]}" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round"/></svg>`}
function searchAll(){library();q.focus()}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!report.open&&!e.target.matches('input,select')){e.preventDefault();searchAll()}})
const central=new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'2-digit',minute:'2-digit',second:'2-digit'})
const glyphs=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg']
const paths=['M3 1H11','M13 3V11','M13 15V23','M3 25H11','M1 15V23','M1 3V11','M3 13H11']
let lastTime=''
function tick(){
const now=new Date(),t=central.format(now)
if(t!==lastTime){
lastTime=t
clock.innerHTML='<span aria-hidden="true">'+[...t.slice(0,8)].map(c=>c===':'?'<b>:</b>':`<svg viewBox="-1 -1 16 28">${paths.map((d,j)=>`<path d="${d}" stroke="currentColor" stroke-width="2.2" opacity="${glyphs[c].includes('abcdefg'[j])?1:.11}"/>`).join('')}</svg>`).join('')+'</span><strong></strong><label>'+t.slice(-2)+'<br>CT</label>'
clock.setAttribute('aria-label',t+' Central time')
}
clock.children[1].textContent=quiet?'':'.'+String(now.getMilliseconds()).padStart(3,'0')
setTimeout(tick,quiet?1000-now.getMilliseconds():40)
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let quiet=reduce.matches
try{quiet ||= localStorage.jetsonQuiet==='true'}catch{}
function mode(v){
quiet=v;document.body.classList.toggle('paused',v)
motion.textContent=v?'Quiet mode · On':'Quiet mode · Off'
motion.setAttribute('aria-label','Quiet mode');motion.setAttribute('aria-pressed',v)
if(v){document.querySelectorAll('.stat strong').forEach(el=>el.textContent=el.dataset.total||el.textContent);if(report.open)report.close()}
}
mode(quiet);tick();motion.onclick=()=>{mode(!quiet);try{localStorage.jetsonQuiet=quiet}catch{}}
reduce.onchange=e=>{if(e.matches)mode(true)}
const candidates=journalFlight.filter(a=>a[3]).map(([name,url,pic,date])=>({file:[name,url,date],pic}))
function launch(){
const cabin=document.createElement('div');cabin.className='cabin';app.prepend(cabin);for(const selector of ['.wind','.strip','.stats','.grid'])cabin.append(app.querySelector(selector))
const wind=document.querySelector('.wind'),taxi=wind.querySelector('.taxi')
for(let i=1;i<=3;i++){let car=taxi.cloneNode(true);car.classList.add('car'+i);wind.append(car)}
wind.querySelector('.sky').insertAdjacentHTML('beforeend','<div class="beacons">'+[[56.6,19],[86,11],[92,22],[51,30],[61,32],[46,42],[70,75],[94,45],[78,66]].map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;animation-delay:-${i*.75}s"></i>`).join('')+'</div>')
const sig=wind.querySelector('.signal')
sig.insertAdjacentHTML('afterend','<span id="flightDay"></span>')
document.getElementById("flightDay").textContent=cabin.querySelector(".strip small:nth-child(2)").textContent
if(!quiet){
typeGreeting(wind.querySelector('h1'))
sig.textContent='◉   Initializing instruments…'
setTimeout(()=>{if(!sig.dataset.era)sig.textContent='✦   A YEAR IN FLIGHT  /  3030'},1550)
document.querySelectorAll('.stat strong').forEach((el,i)=>{
el.dataset.total=el.textContent
const value=el.textContent
el.setAttribute('aria-label',value)
el.innerHTML=[...value].map((ch,k)=>ch===','?',':`<span class=reel aria-hidden=true><span style="--stop:${-10-Number(ch)}em;--wait:${(i+k)*62}ms">${'01234567890123456789'.split('').join('<br>')}</span></span>`).join('')
})
}
const randomize=items=>{
 const copy=items.slice()
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy
}
let recent=[]
function mix(){
 const choices=randomize(candidates.filter(item=>!recent.includes(item)))
 recent=[]
 const seen=new Set()
 for(const group of [choices.slice().sort((a,b)=>candidates.indexOf(a)-candidates.indexOf(b)).slice(0,12),choices]){
  for(const item of randomize(group)){
   const key=item.file[0].toLowerCase().split(/[:—]/)[0]
   if(seen.has(key))continue
   seen.add(key);recent.push(item)
   if(recent.length===8||recent.length===3&&group!==choices)break
  }
  if(recent.length===8)break
 }
}
let index=0
mix()
const coords=[[64,19],[76,47],[68,79],[44,66],[24,72],[13,43],[33,24],[48,39]]
document.querySelector('.grid').insertAdjacentHTML('afterend',`<section class="panel radar"><div class=radarScreen><div class=radarFace><div class=sweep></div><span class=bearings aria-hidden=true><b>N</b><b>E</b><b>S</b><b>W</b></span>${recent.map(({file:f},i)=>`<button aria-label="Preview ${esc(f[0]).replaceAll('"','&quot;')}" style="left:${coords[i][0]}%;top:${coords[i][1]}%;--delay:-${(8-(Math.atan2(coords[i][0]-50,50-coords[i][1])+Math.PI*2)%(2*Math.PI)*4/Math.PI)}s">${i+1}</button>`).join('')}</div></div><div class=readout><h2>Artifact radar</h2><p>Explore eight recent projects. Shuffle to change the mix.</p><div class=receiver aria-live=polite></div><div class=channels><button aria-label="Previous file">◀</button><button aria-label="Next file">▶</button><a class=brief target=_blank rel=noopener>Open artifact ↗</a></div></div></section>`)
const dots=[...document.querySelectorAll('.radarFace button')],controls=document.querySelector('.channels')
const preview=document.createElement('div');preview.className='signalPreview'
document.querySelector('.readout').insertBefore(preview,document.querySelector('.receiver'))
function tune(i){index=(i+8)%8;const {file:f,pic}=recent[index]
preview.innerHTML=`<img src="previews/${pic}" alt="">`
dots.forEach((d,k)=>d.setAttribute('aria-pressed',k===index));document.querySelector('.receiver').innerHTML=`<small>0${index+1} / 08 &nbsp; · &nbsp; ${f[2]} &nbsp; · &nbsp; Journal</small><b>${esc(f[0])}</b>`;controls.lastElementChild.href=f[1]}
dots.forEach((d,i)=>{d.onclick=()=>tune(i);d.onfocus=()=>tune(i)})
const shuffle=document.createElement('button')
shuffle.className='shuffle';shuffle.textContent='⤨ Shuffle';shuffle.setAttribute('aria-label','Shuffle recent projects')
controls.insertBefore(shuffle,controls.lastElementChild)
shuffle.onclick=()=>{mix();dots.forEach((d,k)=>d.setAttribute('aria-label','Preview '+recent[k].file[0]));tune(0)}
controls.children[0].onclick=()=>tune(index-1);controls.children[1].onclick=()=>tune(index+1);tune(0)
}
home()
const switcher=document.getElementById('hudSwitch')
function setHUD(enabled){if(enabled)window.folioStamp('hud');
 if(!quiet&&document.body.classList.contains('hud')!==enabled){
 const cabin=document.querySelector('.cabin')
 for(const node of cabin.querySelectorAll('.stat,.panel'))node.animate([{opacity:.3,transform:'perspective(700px) translateY(9px) rotateX(13deg)'},{opacity:1,transform:getComputedStyle(node).transform}],{duration:390,easing:'ease-out'})
 }
 document.body.classList.toggle('hud',enabled)
 switcher.setAttribute('aria-pressed',enabled)
 switcher.dispatchEvent(new Event('hudchange'))
 switcher.title=enabled?'Return to the standard dashboard':'Show transparent instruments'
}
// The briefing portal always arrives on the original Flight Deck.
const briefingArrival=location.hash==='#jetson'
if(briefingArrival){
 try{
  for(const key of ['jetsonEra','meridianMode','oceanReturn','canopyReturn','corsaReturn'])localStorage.removeItem(key)
 }catch{}
 history.replaceState(history.state,'',location.pathname+location.search)
}
try{setHUD(!briefingArrival&&localStorage.jetsonHUD==='true')}catch{setHUD(false)}
switcher.onclick=()=>{setHUD(!document.body.classList.contains('hud'));try{localStorage.jetsonHUD=switcher.getAttribute('aria-pressed')}catch{}}

function typeGreeting(heading){
 const original=heading.innerHTML
 const first=heading.firstChild.textContent,second=heading.querySelector('em').textContent
 heading.setAttribute('aria-label',first+' '+second)
 const chars=[]
 for(const node of [heading.firstChild,heading.querySelector('em').firstChild]){
  const letters=Array.from(node.textContent,c=>{
   const span=document.createElement('span')
   span.className='bootLetter pending'
   span.textContent=c
   span.setAttribute('aria-hidden','true')
   return span
  })
  chars.push(...letters)
  node.replaceWith(...letters)
 }
 let i=0
 function type(){
  if(!heading.isConnected||!heading.contains(chars[0])||heading.hasAttribute('data-past'))return
  if(quiet||i===chars.length){
   heading.innerHTML=original
   return
  }
  chars[i-1]?.classList.remove('typing')
  chars[i++].className='bootLetter typing'
  setTimeout(type,i===first.length?210:i===chars.length?280:62)
 }
 setTimeout(type,120)
}

// Repeat the discovery sequence every 210 seconds on the original flight deck.
;(()=>{
 const title=document.querySelector('.wind h1')
 const welcome='Greetings,<br><em>Explorer.</em>'
 const hints=[['Scroll to Explore','User Interface'],['Click to View','any Artifact'],['Triple Click to Locate','Hidden Themes'],['Greetings,','Explorer.'],['What Are You','Waiting For?'],['Access','Log Entries.'],['Greetings,','Explorer.']]
 let timer,prompted=0
 let pulses=[]
 function guideMenu(){
  if(quiet||reduce.matches)return
  const buttons=[...document.querySelectorAll('#flightMenu button')].slice(1,5)
  const glow={color:'#ffcf9b',backgroundColor:'#ff85452e',textShadow:'0 0 12px #ff9f5499',boxShadow:'inset 0 -3px 0 #ffbf85, inset 0 -9px 18px #ff813a38, 0 4px 14px #ff813a55'}
  pulses=buttons.flatMap((button,i)=>{
   const timing={duration:1300,delay:i*950,easing:'ease-in-out'}
   const frames=style=>[{offset:0},{offset:.32,...style},{offset:.62,...style},{offset:1}]
   const effects=[button.animate(frames(glow),{...timing,id:'deck-guide'})]
   const icon=button.querySelector('svg')
   if(icon)effects.push(icon.animate(frames({color:'#ffb278'}),timing))
   return effects
  })
 }
 function schedule(){
  clearTimeout(timer)
  pulses.forEach(animation=>animation.cancel())
  pulses=[]
  if(document.body.matches('.stone,.bridge,.ocean,.jungle,.corsa')||title.hasAttribute('data-past')){
   title.classList.remove("deckHint")
   prompted=0
   return
  }
  if(document.body.matches('.hud,.inTime')){
   if(prompted){
    title.classList.remove("deckHint")
    title.innerHTML=welcome
    title.setAttribute('aria-label','Greetings, Explorer.')
    prompted=0
   }
   return
  }
  if(document.hidden||document.querySelector('dialog[open],#expressStation section:not([hidden])'))return
  timer=setTimeout(()=>{
   const [line,accent]=hints[prompted]
   prompted=(prompted+1)%hints.length
   const journal=line==='Access'
   title.classList.toggle('deckHint',line!=='Greetings,')
   const target=journal?document.createElement('a'):title
   if(journal){
    target.href=root+'index.html'
    target.target='_blank'
    target.rel='noopener noreferrer'
    target.className='journalGreeting'
    title.removeAttribute('aria-label')
    title.replaceChildren(target)
   }
   target.innerHTML=line+'<br><em>'+accent+'</em>'
   target.setAttribute('aria-label',line+' '+accent)
   if(!quiet)typeGreeting(target)
   schedule()
   guideMenu()
  },30000)
 }
 const observer=new MutationObserver(changes=>{if(changes.some(c=>c.target===document.body||c.target.matches("dialog,#expressStation section")))schedule()})
 observer.observe(document.body,{attributes:true,subtree:true,attributeFilter:["open","hidden"]})
 new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:["class"]})
 document.addEventListener('visibilitychange',schedule)
 schedule()
})()
