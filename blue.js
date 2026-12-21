;(()=>{
const launch=document.createElement('button')
launch.id='blueKey';launch.title='Blueprint Room';launch.setAttribute('aria-label',launch.title)
launch.innerHTML='<svg width="27" height="27" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="16" cy="7" r="3"/><path d="M16 1v3M15 10 6 29l2-9 5-11m4 1 9 19-2-9-5-11M4 16Q16 26 28 16M16 18v5"/></svg>'
document.querySelector('.radarShortcuts').append(launch)
const host=document.createElement('div');document.body.append(host)
const ui=host.attachShadow({mode:'open'}),q=s=>ui.querySelector(s)
const sheets=[
[0,'Anatomy of a lesson',[
['Locate','site/map/','Start with a place','A brain map gives learners a visual way into the collection. Pick a region to see what it contributes to learning.','Explore the map'],
['Explain','site/hippocampus/','Give memory a story','The hippocampus lesson uses the case of H.M. to explain why forming new memories and recalling older ones can come apart.','Read the case'],
['Apply','test-that-teaches/','Turn recall into practice','A test can change what a student remembers. Follow the assessment lesson to see how a question can double as a learning activity.','Explore retrieval'],
['Connect','learning-brain/site/index.html','Build a collection','The same subject can be approached through anatomy, learning habits or teaching decisions. Compare the different paths in the topic index.','Browse the collection']]],
[1,'From course idea to field guide',[
['Frame','Studio/ai-integration-activity.html','Choose a teaching goal','Eight lenses give faculty different ways to think about AI in a course. Try two lenses on the same assignment.','Try eight lenses'],
['Test','Studio/ai-sandbox-activity.html','Try a small experiment','The sandbox gives faculty space to explore a tool before asking students to use it.','Enter the sandbox'],
['Build','Studio/strategy_to_prototype.html','Make the strategy concrete','The prototype activity turns a strategy into something an instructor can test. Look for the decisions that move from instructor to student.','View the activity'],
['Share','Studio/Summer_AI_Studio_Outcomes.html','Bring designs back to faculty','The field guide collects classroom examples so other instructors can compare approaches and adapt a design.','Open the field guide']]],
[3,'Reusable training materials',[
['Context','Toolkit/starter-kit/index.html','Start with local conditions','The toolkit draws on the Illinois fluency certificate. The institutional context helps another campus decide which pieces need to change.','Review the context'],
['Design','DEVELOPMENT-CASE-STUDY.html','Inspect a worked example','The asynchronous training case study shows how the team developed a fluency program. Use it to compare development decisions with your own.','Read the case study'],
['Prompts','Toolkit/prompt-library/index.html','Make the prompts reusable','The prompt library separates instructions from individual activities. Choose a prompt and adapt the audience and output for your course.','Browse prompts'],
['Practice','activities/sprint-activity.html','Put the pieces to work','A course design sprint gives faculty a concrete task for trying the material with a course they already teach.','Try the sprint']]],
[4,'Inside a nine-page guide',[
['Script','18ASTI62','Keep the words accessible','The source document collects the guide text and all nine video transcripts. Compare a script with its illustrated page.','Open the source text'],
['Read','student-ai-guidebook-jw.','Give students a starting point','The first page combines a short reading, a captioned video and an activity. Each offers a different way into the same question.','Open page one','#1'],
['Try','student-ai-guidebook-jw.','Give AI a specific role','Page two explores AI as a partner in brainstorming. Look for the point where a student has to make a judgment about an idea.','Open page two','#2'],
['Reflect','student-ai-guidebook-jw.','End with expertise','The final page asks how AI can help someone develop expertise while keeping the work of learning in their own hands.','Open page nine','#9']]]
]
ui.innerHTML=`<link rel="stylesheet" href="blue.css"><dialog aria-label="Blueprint Room"><header><div><small>Project archive　 /　 Design studies</small><h1>Blueprint Room</h1></div><button class="lamp" aria-label="Drafting lamp" aria-description="Tap to dim or brighten. Hold for two seconds to leave the Blueprint Room." aria-pressed="true"><svg aria-hidden="true" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" pathLength="100"/></svg>
</button>
</header><nav aria-label="Project sheets"></nav><main><section><div class="ruler"></div><div class="plan"></div><footer><button class="lens" aria-pressed="false">Magnifier</button><button class="paint" hidden aria-label="Painter’s Studio" title="Painter’s Studio"><svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20c5 0-1-7 5-7C26 15 22 2 12 2M6 10a1.5 1.5 0 1 0 .01 0M10 6a1.5 1.5 0 1 0 .01 0M16 7a1.5 1.5 0 1 0 .01 0M8 15a1.5 1.5 0 1 0 .01 0"/></svg></button><span>Select a numbered detail</span></footer></section><aside aria-live="polite"><small></small><h2></h2><p></p><a class="file" target="_blank" rel="noopener"><img alt=""><b></b></a><a class="record" target="_blank" rel="noopener">Project record ↗</a></aside></main></dialog>`
const room=q('dialog'),plan=q('.plan'),lens=q('.lens')
q('.paint').onclick=()=>{
 if(!window.studioReady())return
 window.radarDiscovery('atelierKey')
 window.openAtelier()
}
const paths=[
'M181 227 Q145 214 159 172 Q149 126 195 112 Q204 74 252 76 Q296 46 326 75 Q370 59 397 92 Q444 85 457 130 Q492 158 464 199 Q474 233 433 244 Q434 283 376 285 L402 328 L370 334 Q327 312 313 265 Q286 278 265 247 Q231 270 213 236 Q195 245 181 227Z M195 112 Q180 144 221 150 T243 190 Q216 201 213 236 M252 76 Q228 121 270 128 T295 176 Q256 191 265 247 M326 75 Q294 117 342 139 T352 199 L313 265 M397 92 Q362 136 402 147 T432 192 M457 130 Q419 125 419 154 M181 227 Q174 177 207 177 M376 285 Q338 243 391 220 Q434 202 433 244 M284 213 Q361 166 368 235 Q319 212 310 239Z M370 262 Q404 237 421 248 M377 271 Q402 254 416 261',
'M146 143L319 69 494 143Z M151 151H488V168H151Z M145 296H495V310H145Z M132 311H507V324H132Z M301 295V240Q320 212 339 240V295 M176 137H463L320 82Z '+[177,225,273,367,415,463].map(x=>'M'+(x-12)+' 169h24v8h-24z m4 8v110h16v-110m-8 0v110m-12 0h24v8h-24z').join(' '),
[0,59,118].map(y=>'M155 '+(131+y)+'l159 -66 164 66 -164 68z m0 0v14l159 68 164 -68v-14 M314 '+(199+y)+'v14').join(' ')+' M237 132l76 -31 79 31 -79 33z M313 101v64 M237 132H392',
'M320 124Q250 73 144 103V291Q250 266 320 319Q405 266 496 291V103Q395 73 320 124V319 M144 117L130 121V307Q222 289 320 327Q423 289 510 307V121L496 117 M165 125Q238 110 296 143V218Q225 187 165 201Z M218 145V181L250 169Z '+Array.from({length:10},(_,i)=>'M350 '+(146+i*14)+'q55 -28 123 -18').join(' ')+' M166 229Q225 218 293 248 M166 247Q225 236 293 266'
]
const points=[[[199,112],[284,213],[397,92],[402,282]],[[177,151],[225,227],[396,146],[462,296]],[[230,101],[200,211],[417,163],[375,292]],[[177,117],[229,166],[438,128],[419,259]]]
let selected=0,detail=0,zoom=false
function inspect(i){
 detail=i
 const [tag,key,title,copy,action,hash='']=sheets[selected][2][i]
 const file=journalFlight.find(f=>f[1].includes(key))
 q('aside small').textContent='Detail 0'+(i+1)+'　 /　 '+tag
 q('h2').textContent=title;q('p').textContent=copy
 q('img').src='previews/'+file[2];q('.file').href=file[1]+hash;q('b').textContent=action+' ↗'
 plan.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
let doorwayTimer=null
function leaveDoor(){
 clearTimeout(doorwayTimer)
 doorwayTimer=null
 plan.classList.remove('at-door')
}
function checkDoor(x,y){
 const inDoor=selected===1 && Math.abs(x-320)<=19 && y>=226+14*((x-320)/19)**2 && y<=295
 if(!inDoor){leaveDoor();return}
 if(doorwayTimer!==null)return
 plan.classList.add('at-door')
 doorwayTimer=setTimeout(()=>{
  leaveDoor()
  if(room.open && zoom && selected===1 && !document.hidden)
   location.assign('https://go.illinois.edu/ai-studio')
 },1600)
}
for(const event of ['pointerleave','pointercancel'])plan.addEventListener(event,leaveDoor)
room.addEventListener('close',leaveDoor)
room.addEventListener('scroll',leaveDoor)
window.addEventListener('blur',leaveDoor)
window.addEventListener('pagehide',leaveDoor)
document.addEventListener('visibilitychange',leaveDoor)
function draw(n){
 leaveDoor()
 selected=n
 const [id,name,items]=sheets[n]
 q('.record').href=root+'projects/'+synapseData[id][2]
 q('nav').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 plan.innerHTML=`<svg viewBox="0 0 640 400" aria-hidden="true"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#91dfff" opacity=".25" fill="none"/></pattern></defs><g id="plate"><rect width="640" height="400" fill="url(#grid)"/><g fill="none" stroke="#a3dffa" opacity=".55" stroke-dasharray="6 5"><circle cx="320" cy="200" r="158"/><circle cx="320" cy="200" r="119"/><path d="M320 30V353M70 200H570M146 52V340M494 52V340M146 340H494"/></g><path d="${paths[n]}" stroke="#e0f8ff" fill="none" stroke-width="2" stroke-linejoin="round"/><g stroke="#fbd58b" fill="none">${points[n].map(([x,y],i)=>'<path d="M'+x+' '+y+' L'+(i<2?120:520)+' '+(i%2?280:100)+' H'+(i<2?63:577)+'"/><circle cx="'+x+'" cy="'+y+'" r="4"/>').join('')}</g><g fill="#cff4ff" font-family="monospace" font-size="14"><text x="20" y="28">FIG. 0${n+1}　 /　 ${name.toUpperCase()}</text><path d="M12 356H628" stroke="#9bdffc"/><text x="20" y="383">${synapseData[id][0].toUpperCase()}</text><text x="502" y="383">SHEET 0${n+1} / 04</text></g></g><g id="glass" visibility="hidden"><clipPath id="rim"><circle r="68"/></clipPath><g clip-path="url(#rim)"><rect x="-68" y="-68" width="136" height="136" fill="#073364"/><use href="#plate"/><path class="doorLight" d="M301 295V240Q320 212 339 240V295Z" fill="#ffcd69" stroke="#fff0c2" opacity="0"/></g><path d="M48 48l42 42" stroke="#d7a949" stroke-width="14"/><circle r="68" fill="none" stroke="#f1cd84" stroke-width="6"/></g></svg>`
 items.forEach(([tag],i)=>{
 const b=document.createElement('button')
 b.innerHTML='0'+(i+1)+'<span>'+tag+'</span>'
 b.style.left=i<2?'10%':'90%';b.style.top=i%2?'70%':'25%'
 b.onclick=()=>inspect(i);plan.append(b)
 })
 inspect(0)
 if(zoom)magnify(320,200)
 if(!quiet&&!matchMedia('(prefers-reduced-motion:reduce)').matches)plan.animate([{opacity:.4,transform:'perspective(900px) rotateX(-18deg)'},{opacity:1,transform:'none'}],400)
}
function magnify(x,y){
 q('#glass').setAttribute('visibility','visible')
 q('#glass').setAttribute('transform','translate('+x+' '+y+')')
 q('.doorLight').setAttribute('transform','translate('+(-x*2)+' '+(-y*2)+') scale(2)')
 q('use').setAttribute('transform','translate('+(-x*2)+' '+(-y*2)+') scale(2)')
}
function move(e){if(!zoom)return;const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(plan.querySelector("svg").getScreenCTM().inverse());magnify(pt.x,pt.y);checkDoor(pt.x,pt.y)}
plan.onpointermove=plan.onpointerdown=move
lens.onclick=()=>{leaveDoor();zoom=!zoom;lens.setAttribute('aria-pressed',zoom);plan.classList.toggle('zoom',zoom);if(zoom)magnify(320,200);else q('#glass').setAttribute('visibility','hidden')}
sheets.forEach(([id],i)=>{const b=document.createElement('button');b.textContent=synapseData[id][0];b.onclick=()=>{draw(i);q('.paint').hidden=!window.studioTab(i)};q('nav').append(b)})
launch.onclick=e=>{e.stopPropagation();room.classList.toggle("still",!!quiet);q('.paint').hidden=!window.studioReady();room.showModal();window.recordRoom?.('blueKey');draw(selected);room.scrollTop=0}
const lamp=q('.lamp')
let hold,source
function stopHold(){
 clearTimeout(hold);source=null;lamp.classList.remove('holding')
}
function beginHold(id){
 if(source!=null)return
 source=id;lamp.classList.add('holding')
 hold=setTimeout(()=>{stopHold();room.close()},2000)
}
function toggleLamp(){
 lamp.setAttribute('aria-pressed',!room.classList.toggle('dim'))
}
lamp.onpointerdown=e=>{
 if(e.isPrimary&&e.button===0){lamp.setPointerCapture(e.pointerId);beginHold(e.pointerId)}
}
lamp.onpointermove=e=>{
 if(source!==e.pointerId)return
 const r=lamp.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)stopHold()
}
lamp.onpointerup=e=>{if(source===e.pointerId){stopHold();toggleLamp()}}
lamp.onpointercancel=lamp.onlostpointercapture=e=>{if(source===e.pointerId)stopHold()}
lamp.onkeydown=e=>{
 if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)beginHold(e.key)}
}
lamp.onkeyup=e=>{if(source===e.key){e.preventDefault();stopHold();toggleLamp()}}
lamp.onclick=e=>{if(!e.detail&&room.open&&source==null)toggleLamp()}
lamp.oncontextmenu=e=>e.preventDefault()
lamp.onblur=stopHold
window.addEventListener('blur',stopHold)
document.addEventListener('visibilitychange',stopHold)
room.onkeydown=e=>{e.stopPropagation();if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();inspect((detail+(e.key==='ArrowRight'?1:3))%4)}}
room.onclose=()=>{stopHold();launch.focus({preventScroll:true})}
})()
