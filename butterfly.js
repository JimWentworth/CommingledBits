;(()=>{
const lessons=[["AI Essentials", "Understanding Generative AI", "A module on how models generate answers becomes a live experiment. Faculty vary temperature and compare what changes.", ["AI Essentials for Faculty — Workshop", "AI Essentials Workshop - Prompts & Temperature", "AI Essentials Workshop - Core Concepts"], 1],
["Customizing AI", "Designing AI Interactions for Consistency", "A reusable set of instructions gives workshop participants a way to test consistency across several conversations.", ["Customizing AI for Consistency & Personalization – Workshop", "Prompt Library — AI Fluency Toolkit", "Project Folder RAG - LLM Workshop"], 3],
["Multimodal AI", "Engaging with Multimodal AI", "Participants take a script into video production and consider how a viewer who cannot see the images will follow along.", ["Multimodal AI Workshop - University of Illinois", "GenAI Workshop: Hands-On Interactive Activity", "AI Workflow Guides for Faculty | University of Illinois"], 4],
["Student writing", "Writing With and Without Generative AI", "Which parts of writing should students do independently? A department can use that question to frame shared expectations.", ["AI Use in Student Writing — Departmental Framework", "Writing is thinking: protect an unaided stage", "Writing to learn"], 8],
["Integrity", "Finding and Using Scholarly Sources with Generative AI", "A fabricated citation makes a useful opening for a departmental discussion about evidence and academic integrity.", ["Hands-On Introduction to Generative AI – Academic Integrity for Faculty", "Hands-On Introduction to Generative AI – Faculty, Students, and Academic Integrity", "AI Essentials Workshop - Hallucinations and Rag"], 7],
["Campus demos", "Using Generative AI as a Collaborator", "A presenter can invite colleagues to revise a prompt together and compare the results in real time.", ["GenAI on Campus – Interactive Workshop Portal", "GenAI Workshop: Hands-On Interactive Activity", "Prompting Basics - LLM Workshop"], 2],
["Eight lenses", "Purposeful AI Integration in the Classroom", "The Studio turns a broad question about purposeful integration into eight ways to reconsider a course activity.", ["8 Lenses for AI Integration — Summer AI Studio", "A Field Guide to AI in the Classroom — Summer AI Studio 2026 — Illinois", "Summer AI Studio — Official CITL Program Website"], 11],
["Prototyping", "Using Generative AI to Enhance Learning", "Faculty move from a learning goal to a prototype they can test, refine and present to colleagues.", ["Summer AI Studio — From Strategy to Prototype", "Summer AI Studio — AI Sandbox", "Summer AI Studio — Presentation Guide"], 6],
["Studio results", "The Cognitive Impacts of Generative AI", "What did faculty hope would change for learners? Compare the starting survey with what participants reported afterward.", ["Summer AI Studio Results", "CITL Summer AI Studio 2026 — Baseline Survey Dashboard", "Participant Survey Results | Summer AI Studio 2026"], 5],
["Faculty training", "Generative AI Literacy", "The toolkit gives another campus a starting point for designing its own faculty learning program.", ["Training Development — AI Fluency Toolkit", "Faculty Engagement Framework — AI Fluency Toolkit", "Institutional Context — AI Fluency Toolkit"], 0],
["Prompt library", "Using and Creating Custom AI Agents", "The instructions behind a custom agent can travel as reusable prompts and examples for other instructors.", ["Prompt Library — AI Fluency Toolkit", "Knowledge Library — AI Fluency Toolkit", "Agent Mode Demo - LLM Workshop"], 10],
["Reuse guide", "Environmentally Responsible AI Use", "Adopters decide which materials to carry forward, what to adapt and where local guidance on responsible use belongs.", ["Reuse the Toolkit", "AI Fluency Toolkit — Institutional Development and Reuse", "Eight Lenses for AI Integration — Toolkit Activity"], 9]]
const clusters=[['Workshops',0,1,2],['Department talks',3,4,5],['Summer AI Studio',6,7,8],['Fluency Toolkit',9,10,11]]
const colors=['#95ffe2','#ffd77f','#a8d5ff','#ffc39d']
const key=document.createElement('button')
key.id='morpho'
key.setAttribute('aria-label','Green firefly · Explore the AI Fluency Certificate')
const wind=document.querySelector('.wind')
wind.append(key)
for(let i=0;i<7;i++){
 const n=document.createElement('span')
 n.className='bfWild'
 n.classList.toggle("leftward",Boolean(i%2))
 n.setAttribute('aria-hidden','true')
 n.style.cssText='--alt:'+(14+Math.random()*48)+'%;--x:'+(7+i*14)+'%;--travel:'+(27+Math.random()*23)+'s;--start:-'+(i*3+Math.random()*4)+'s;--size:'+(3+Math.random()*2)+'px;--beat:'+(4.2+Math.random()*3)+'s;--bob:'+(5.5+Math.random()*5)+'s;--dir:'+(i%2?'reverse':'normal')
 wind.append(n)
}
const fin=document.createElement('button')
fin.id='reefMessenger'
fin.setAttribute('aria-label','Explore the Connected Reef')
fin.innerHTML='<canvas width="144" height="96" aria-hidden="true"></canvas>'
wind.append(fin)
const gc=fin.firstChild.getContext('2d')
function swim(t){
 if(!fin.offsetWidth||d.open)return
 gc.clearRect(0,0,144,96)
 window.paintReefFish(gc,82,48,4,1,1,t*.008,.07*Math.sin(t*.004))
 if(!document.body.classList.contains('paused')&&!matchMedia('(prefers-reduced-motion:reduce)').matches)frame=requestAnimationFrame(swim)
}
let frame
function refresh(){cancelAnimationFrame(frame);swim(0)}
new ResizeObserver(refresh).observe(fin)
new MutationObserver(refresh).observe(document.body,{attributes:true,attributeFilter:['class']})
const d=document.createElement('dialog')
d.id='butterflyEffect';d.setAttribute('aria-label','The Butterfly Effect')
d.innerHTML=`<div class="bfShell"><div class="bfHead"><div><small>AI FLUENCY CERTIFICATE　 /　 12 MODULES</small><h2>The Butterfly Effect</h2></div><button aria-label="Close exhibition">×</button></div>
<div class="bfBody"><div class="bfTree"><svg aria-hidden="true"></svg><div class="bfSeed"><small>ORIGIN</small><b>AI Fluency Certificate modules</b><a href="${root}artifacts/ai-fluency-module-cards/" target="_blank" rel="noopener noreferrer">Module gallery ↗</a></div></div>
<article><button class="bfBack">← All branches</button><div class="bfTop"><img alt=""><div><small></small><h3></h3></div></div><p></p><small>EXPLORE RELATED WORK</small><div class="bfLinks"></div><div class="bfNav"><button>← Previous</button><button>Next →</button></div></article></div></div>`
document.body.append(d)
const q=s=>d.querySelector(s),tree=q('.bfTree'),paths=q('.bfTree svg'),buttons=[],branches=[],detail=q('article')
const mobile=matchMedia('(max-width:850px)')
let selected=0
const node=(p,tag,label,cls)=>{const n=document.createElement(tag);n.className=cls;n.textContent=label;p.append(n);return n}
clusters.forEach(([label,...ids],i)=>{
 const branch=node(tree,'div','','bfBranch')
 branch.style.setProperty('--tint',colors[i])
 branches.push(node(branch,'span',label,'bfFork'))
 const group=node(branch,'div','','bfGroup')
 ids.forEach(k=>{
  const b=node(group,'button','','bfLeaf')
  node(b,'small','✦','')
  node(b,'span',lessons[k][0],'')
  buttons[k]=b
  b.onclick=()=>select(k,true)
 })
})
function draw(){
 if(!d.open||!tree.clientWidth)return
 const box=tree.getBoundingClientRect()
 paths.replaceChildren()
 function connect(a,b,i,leaf){
  const r=a.getBoundingClientRect(),s=b.getBoundingClientRect()
  const x=r.right-box.left,y=r.top+r.height/2-box.top,u=s.left-box.left,v=s.top+s.height/2-box.top
  const p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d',mobile.matches&&leaf===undefined?
   'M'+(r.left+r.width/2-box.left)+' '+(r.bottom-box.top)+' C0 '+(r.bottom-box.top)+' 0 '+v+' '+u+' '+v:
   'M'+x+' '+y+' C'+((x+u)/2)+' '+y+' '+((x+u)/2)+' '+v+' '+u+' '+v)
  p.setAttribute('pathLength','1');p.style.stroke=colors[i]
  p.style.setProperty('--delay',(i*.11+(leaf===undefined?0:.55))+'s')
  p.dataset.leaves=leaf===undefined?clusters[i].slice(1).join(','):String(leaf)
  paths.append(p)
 }
 branches.forEach((b,i)=>{
  connect(q('.bfSeed'),b,i)
  clusters[i].slice(1).forEach(k=>connect(b,buttons[k],i,k))
 })
 light(selected)
}
function light(i){
 for(const p of paths.children)p.classList.toggle('bfHot',p.dataset.leaves.split(',').includes(String(i)))
}
function select(i,focus){
 selected=(i+12)%12
 const [name,title,desc,links,source]=lessons[selected]
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===selected)))
 light(selected)
 q('.bfTop img').src='butterfly/'+(source+1)+'.webp'
 q('.bfTop small').textContent='FROM MODULE '+String(source+1).padStart(2,'0')
 q('h3').textContent=title;q('p').textContent=name+' — '+desc
 const list=q('.bfLinks');list.replaceChildren()
 for(const label of links){
  const item=journalFlight.find(a=>a[0]===label)
  if(!item)continue
  const a=node(list,'a','','');a.href=item[1];a.target='_blank';a.rel='noopener noreferrer'
  const img=node(a,'img','','');img.alt='';img.src='previews/'+item[2]
  node(a,'span',label,'');node(a,'b','↗','')
 }
 if(focus){
  d.classList.add('reading')
  detail.scrollTop=0
  if(mobile.matches){tree.inert=true;q('.bfBack').focus({preventScroll:true})}
  if(!quiet)detail.animate([{opacity:.4,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:300})
 }
}
function back(){tree.inert=false;d.classList.remove('reading');buttons[selected].focus()}
q('.bfHead button').onclick=()=>d.close()
q('.bfBack').onclick=back
q('.bfNav button').onclick=()=>select(selected-1,true)
q('.bfNav button:last-child').onclick=()=>select(selected+1,true)
d.onkeydown=e=>{
 e.stopPropagation()
 if(e.key==='Escape'){e.preventDefault();if(mobile.matches&&tree.inert)back();else d.close()}
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();select(selected+(e.key==='ArrowLeft'?-1:1),true);if(!mobile.matches)buttons[selected].focus()}
}
d.onclose=()=>{tree.inert=false;d.classList.remove('reading');opener.focus({preventScroll:true});refresh()}
new ResizeObserver(draw).observe(tree)
mobile.addEventListener('change',()=>{tree.inert=mobile.matches&&d.classList.contains('reading');draw()})
let opener=key
fin.onclick=key.onclick=e=>{
 const reef=e.currentTarget===fin
 window.branchDiscovery?.(reef)
 openBranch(e.currentTarget,reef)
}
window.openRadarBranch=openBranch
function openBranch(source,reef){
 opener=source
 d.classList.toggle('reefView',reef)
 q('h2').textContent=reef?'The Connected Reef':'The Butterfly Effect';d.setAttribute('aria-label',q('h2').textContent);d.showModal();window.folioStamp(reef?'reef':'branch');window.recordRoom?.('branchKey');d.scrollTop=0;select(0,false);draw();q('.bfHead button').focus({preventScroll:true})}
})()
