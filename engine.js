;(()=>{
const projects=['The Learning Brain','AI in Practice','AI Fluency Toolkit','Summer AI Studio']
const titles=[['Brain map','Map the connections','Design sprint','Eight lenses'],['Life of a memory','Beyond the prompt','Prompt library','Field guide'],['Mozart effect','AI knowledge','Faculty workshop','Studio results']]
const sets=[[["A map of the learning brain", "https://jimwentworth.github.io/learning-brain/site/map/index.html", "gallery/98.jpg"], ["Map the connections", "https://jimwentworth.github.io/ai-in-practice/posts/conceptual-atlas.html", "gallery/47.jpg"], ["Course Design Sprint \u2014 Interactive Activity", "https://jimwentworth.github.io/AI-Fluency-Toolkit/tasks/faculty-institute/activities/sprint-activity.html", "gallery/23.jpg"], ["8 Lenses for AI Integration \u2014 Summer AI Studio", "https://jimwentworth.github.io/CITL/Studio/ai-integration-activity.html", "gallery/96.jpg"], ["The hippocampus: making new memories", "https://jimwentworth.github.io/learning-brain/site/hippocampus/index.html", "gallery/534.jpg"], ["Better thinking, better prompting", "https://jimwentworth.github.io/ai-in-practice/posts/problem-solving.html", "gallery/18.jpg"], ["Editing images using a JSON context file", "https://jimwentworth.github.io/AI-Fluency-Toolkit/knowledge-library/topics/editing-images-with-json.html", "gallery/28.jpg"], ["Start With Your Context", "https://jimwentworth.github.io/CITL/Studio/start-with-your-context.html", "gallery/495.jpg"]], [["The life of a memory: encode, consolidate, retrieve", "https://jimwentworth.github.io/learning-brain/site/m01/index.html", "gallery/538.jpg"], ["Beyond the basic prompt", "https://jimwentworth.github.io/ai-in-practice/posts/prompt-patterns.html", "gallery/19.jpg"], ["Prompt Library \u2014 AI Fluency Toolkit", "https://jimwentworth.github.io/AI-Fluency-Toolkit/prompt-library/index.html", "gallery/50.jpg"], ["A Field Guide to AI in the Classroom \u2014 Summer AI Studio 2026 \u2014 Illinois", "https://jimwentworth.github.io/CITL/Studio/Summer_AI_Studio_Outcomes.html", "gallery/97.jpg"], ["The parietal lobe: space, attention and number", "https://jimwentworth.github.io/learning-brain/site/par/index.html", "gallery/540.jpg"], ["Building AI fluency, one concept at a time", "https://jimwentworth.github.io/ai-in-practice/posts/ai-concepts-for-faculty.html", "gallery/20.jpg"], ["Retrieval-Augmented Generation (RAG)", "https://jimwentworth.github.io/AI-Fluency-Toolkit/knowledge-library/topics/rag.html", "gallery/51.jpg"], ["Integration Design Assignment", "https://jimwentworth.github.io/CITL/Studio/integration-design-assignment.html", "gallery/385.jpg"]], [["The Mozart effect: how a small finding grew", "https://jimwentworth.github.io/learning-brain/site/n06/index.html", "gallery/539.jpg"], ["Giving AI the right knowledge", "https://jimwentworth.github.io/ai-in-practice/posts/giving-ai-knowledge.html", "gallery/39.jpg"], ["Worked Faculty AI Workshop", "https://jimwentworth.github.io/AI-Fluency-Toolkit/tasks/faculty-workshop/WORKED-WORKSHOP.html", "gallery/66.jpg"], ["Summer AI Studio Results", "https://jimwentworth.github.io/CITL/Studio/AI-Studio-Survey-Results.html", "gallery/507.jpg"], ["The prefrontal cortex: the mind\u2019s workbench", "https://jimwentworth.github.io/learning-brain/site/pfc/index.html", "gallery/542.jpg"], ["Making interactive learning accessible", "https://jimwentworth.github.io/ai-in-practice/posts/model-matching.html", "gallery/46.jpg"], ["Eight Lenses for AI Integration \u2014 Toolkit Activity", "https://jimwentworth.github.io/AI-Fluency-Toolkit/tasks/faculty-institute/activities/lenses-activity.html", "gallery/30.jpg"], ["Participant Survey Results | Summer AI Studio 2026", "https://jimwentworth.github.io/CITL/Studio/Summer_AI_Studio_Participant_Survey_Results_2026.html", "gallery/443.jpg"]]]
const routes=[['bridge','Space','meridian'],['stone','Stone Age','valley'],['corsa','Raceway','fiat27'],['ocean:future','Undersea','bathys'],['jungle:future','Jungle','jeep']]
let lastRouteSet=''
titles[0].push('Hippocampus','Better prompting','Image editing','Your context')
titles[1].push('Parietal lobe','AI concepts','Retrieval','Design assignment')
titles[2].push('Prefrontal cortex','Accessible learning','Eight lenses','Survey results')
let misses=0
const ticket=document.createElement('div')
ticket.className='goldPass'
ticket.setAttribute('role','group')
ticket.setAttribute('aria-label','Golden Ticket destinations')
ticket.hidden=true

const rootEl=document.createElement('section')
rootEl.id='ideaEngine'
rootEl.setAttribute('aria-labelledby','ideaHeading')
rootEl.innerHTML=`<div class="ieHead"><h2 id="ideaHeading">Discovery Engine</h2></div>
<div class="ieDeck"><div class="ieColumns"></div><button class="iePull" aria-label="Pull to spin the reels"><span>PULL</span><i></i><b>⌄</b></button></div>
<div class="ieOutput"><div class="ieNotes"></div><small role="status">MATCH THREE</small></div>
`
document.querySelector('#drift').after(rootEl)
const q=s=>rootEl.querySelector(s),pull=q('.iePull'),notes=q('.ieNotes')
let current=[0,1,3],busy=false,drag=null,audio
const storage='jetson.discovery.matches.v1',saved=new Set()
try{for(const id of JSON.parse(localStorage.getItem(storage)||'[]'))if(Number.isInteger(id)&&projects[id])saved.add(id)}catch{}
const digit=(id,c)=>id[c]
const columns=sets.map((items,c)=>{
 const col=document.createElement('div')
 col.innerHTML=`<div><small>${['Reel 1','Reel 2','Reel 3'][c]}</small></div><a target="_blank" rel="noopener"><span></span></a>`
 q('.ieColumns').append(col)
 const a=col.querySelector('a'),track=a.firstChild
 function tile(n){
  const [name,,pic]=items[n],part=document.createElement('span')
  part.innerHTML='<img alt=""><strong></strong>';part.firstChild.src='previews/'+pic;part.lastChild.textContent=titles[c][n]+' ↗';return part
 }
 function land(id){
  const n=digit(id,c)
  a.href=items[n][1];a.title=items[n][0];a.setAttribute('aria-label',projects[n%4]+' — '+a.title+' (opens in new tab)')
  col.querySelector('small').textContent=projects[n%4];track.replaceChildren(tile(n));a.inert=false
 }
 land(current)
 return {track,land,tile,a}
})
const label=q('.ieOutput small')
const blurbs=[
 ['Explore the brain regions involved in learning and how they work together.','See how a concept map can reveal connections between ideas.','Plan a course redesign in a focused, hands-on sprint.','Examine a teaching activity through eight lenses for AI use.'],
 ['Follow a memory from its first encoding to later recall.','Explore ways to move a conversation with AI beyond the first prompt.','Browse reusable prompts for teaching and course design.','Find practical ways to bring AI into classroom activities.'],
 ['See how a small finding about music became a popular claim about intelligence.','Learn how to give AI the background material it needs for a task.','Walk through a worked example of a faculty AI workshop.','See what faculty created during the Summer AI Studio.']
]
blurbs[0].push('Explore how the hippocampus helps form new memories.','Break a problem into steps before asking AI for help.','Use a JSON file to describe what an image edit should preserve.','Identify where AI might fit your own course.')
blurbs[1].push('See how attention, numbers and space connect in the brain.','Build AI fluency by exploring one concept at a time.','See how retrieval brings source material into an AI response.','Plan an activity that integrates AI into a course.')
blurbs[2].push('Explore how the brain holds and works with information.','Explore accessibility in an interactive matching exercise.','Examine AI integration from eight perspectives.','Read what participants reported about their Studio experience.')
rootEl.append(ticket)
window.previewTicket=reward
function reward(){window.folioStamp('ticket');
 const choices=[]
 for(let i=0;i<3;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<5;k++){
  if([i,j,k].join()!==lastRouteSet)choices.push([i,j,k])
 }
 const selected=choices[Math.floor(Math.random()*choices.length)]
 lastRouteSet=selected.join()
 ticket.innerHTML='<div>✦ GOLDEN TICKET<b>Where to next?</b></div>'
 for(const index of selected){
  const [target,name,art]=routes[index]
  const button=document.createElement('button')
  button.type='button'
  button.textContent=target==='ocean:future'?'Take a dive!':name
  button.style.backgroundImage='linear-gradient(transparent 12%,#001225ee),url('+art+'.webp)'
  button.onclick=()=>{
   ticket.hidden=true
   window.cinemaDestination(target)
   document.querySelector('header .logo')?.focus({preventScroll:true})
  }
  ticket.append(button)
 }
 ticket.hidden=false
 if(!quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  ticket.animate([{opacity:0,transform:'translateY(-16px)'},{opacity:1,transform:'none'}],420)
  if(audio?.state==='running') [523,659,784,1047].forEach((hz,i)=>{
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+.11*i
   o.frequency.value=hz
   g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.0001,t+.32)
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.33)
  })
 }
}
function result(){
 notes.replaceChildren(...current.map((n,c)=>{
  const link=document.createElement('a'),title=document.createElement('b')
  link.href=sets[c][n][1];link.target='_blank';link.rel='noopener'
  title.textContent=titles[c][n]+' ↗'
  link.append(title,blurbs[c][n])
  return link
 }))
 notes.inert=false
 const ids=current.map(n=>n%4)
 const pair=ids.find(n=>ids.filter(x=>x===n).length>=2)
 const win=new Set(ids).size===1
 rootEl.classList.toggle('ieWin',win)
 columns.forEach(({a},c)=>a.classList.toggle('iePair',ids[c]===pair))
 label.textContent=win?'Project matched':pair!==undefined?'Two of three':'Match three'
 if(win){
  reward()
  saved.add(pair)
  try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{}
  label.textContent='Golden Ticket! Choose a destination.'
 }
}
result()
function roll(previous,misses,random=Math.random){
 const first=Math.floor(random()*4)
 const boost=Math.max(0,misses-4)/5
 const second=boost>=1||random()<boost?first:Math.floor(random()*4)
 const third=first!==second?Math.floor(random()*4):boost>=1||random()<.5+boost/2?first:(first+1+Math.floor(random()*3))%4
 return [first,second,third].map((id,c)=>previous[c]%4===id?(previous[c]+4)%8:id+(random()<.5?0:4))
}
function clickSound(n){
 if(quiet||!audio||audio.state!=='running')return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.setValueAtTime(390+n*105,t);o.frequency.exponentialRampToValueAtTime(88,t+.075)
 g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.0001,t+.11)
 o.connect(g);g.connect(audio.destination);o.start();o.stop(t+.12)
}
async function spin(){window.folioStamp('slot');
 if(busy||pull.disabled)return
 const next=roll(current,misses)
 ticket.hidden=true
 busy=true
 rootEl.classList.remove('ieWin')
 columns.forEach(({a})=>a.classList.remove('iePair'))
 label.textContent='Spinning'
 const animate=!quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 if(animate&&window.AudioContext){try{audio??=new AudioContext();audio.resume().catch(()=>{});clickSound(0)}catch{}}
 rootEl.classList.add('ieSpinning')
 notes.inert=true
 await Promise.all(columns.map(async({a,track,tile,land},c)=>{

  a.inert=true
  if(animate){
   const n=digit(current,c),end=digit(next,c),steps=8+c*4
   for(let j=1;j<=steps;j++)track.append(tile(j===steps?end:(n+j)%8))
   const motion=track.animate([{transform:'translateY(0)'},{transform:'translateY(-'+steps*100+'%)'}],{duration:900+c*410,easing:'cubic-bezier(.38,.01,.15,1)'})
   await motion.finished.catch(()=>{})
   clickSound(c+1)
  }
  land(next)
 }))
 misses=new Set(next.map(n=>n%4)).size===1?0:misses+1
 current=next;busy=false;rootEl.classList.remove('ieSpinning');result()
 if(animate)notes.animate([{opacity:.15,filter:'blur(2px)'},{opacity:1,filter:'none'}],350)
}
function reset(){drag=null;pull.style.removeProperty('--pull');pull.classList.remove('ieDragging')}
pull.onpointerdown=e=>{
 if(!e.isPrimary||busy||e.button!==0||pull.disabled)return
 drag=e.clientY;pull.setPointerCapture(e.pointerId);pull.classList.add('ieDragging')
}
pull.onpointermove=e=>{if(drag!==null)pull.style.setProperty('--pull',Math.max(0,Math.min(1,(e.clientY-drag)/(pull.offsetHeight*.55))))}
pull.onpointerup=e=>{if(drag===null)return;const dy=e.clientY-drag;reset();if(Math.abs(dy)<7||dy>pull.offsetHeight*.21)spin()}
pull.onpointercancel=pull.onlostpointercapture=reset
pull.onclick=e=>{if(!e.detail)spin()}
window.treasureDive({projects,sets,titles,routes})
})()
