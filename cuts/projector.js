;(()=>{
const top=document.querySelector('#cutRoom .cutTop')
const trigger=document.createElement('button')
trigger.id='projectorKey';trigger.title='The Projection Room'
trigger.setAttribute('aria-label','Open the Projection Room')
trigger.innerHTML='<svg width="25" height="25" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="9" cy="8" r="5"/><circle cx="20" cy="8" r="5"/><path d="M4 14h19v10H4zM23 17l6-3v10l-6-3M12 24l-4 6m9-6 4 6M8 19h5"/></svg>'
top?.insertBefore(trigger,top.lastElementChild)
const host=document.createElement('div')
document.body.append(host)
const root=host.attachShadow({mode:'open'}),q=s=>root.querySelector(s)
root.innerHTML=`<link rel="stylesheet" href="cuts/projector.css"><dialog aria-label="The Projection Room">
<div class="house">
<button class="lamp" aria-label="Enter the Night Lab" style="position:absolute;left:2%;top:16%;width:5%;height:23%;background:none;border:0"></button>
<button class="door left" aria-label="Exit left to previous screen"></button>
<video class="screen" controls playsinline preload="metadata"></video>
<button class="door right" aria-label="Exit right to Cutting Room Floor"></button>
</div>
<footer><small>THE PROJECTION ROOM　 /　 THE LEARNING BRAIN</small>
<h2 aria-live="polite"></h2>
<nav><button aria-label="Previous video">‹</button><button id="play">Play</button><button aria-label="Next video">›</button><select aria-label="Choose an episode"></select><a target="_blank" rel="noopener">Open lesson</a></nav>
<div role="status"></div></footer></dialog>`
const episodes=[["Brain regions", "map", "A map of the learning brain"], ["Brain regions", "hippocampus", "The hippocampus: making new memories"], ["Brain regions", "hipmap", "The hippocampus as a map"], ["Brain regions", "ent", "The entorhinal cortex: the brain\u2019s grid"], ["Brain regions", "pfc", "The prefrontal cortex: the mind\u2019s workbench"], ["Brain regions", "amy", "The amygdala: why emotion sticks"], ["Brain regions", "bg", "The basal ganglia: habits and skills"], ["Brain regions", "cer", "The cerebellum: timing and practice"], ["Brain regions", "see", "Learning to see: faces and words"], ["Brain regions", "par", "The parietal lobe: space, attention and number"], ["Brain regions", "rew", "The reward system: learning from surprise"], ["Brain regions", "team", "Teamwork: how a memory moves through the brain"], ["The Learning Brain", "lb01", "Neuroplasticity: your brain is not finished"], ["The Learning Brain", "lb02", "Attention: a competition in the brain"], ["The Learning Brain", "lb03", "Priming: warming up the network"], ["The Learning Brain", "lb04", "The power of prediction: learning from the gap"], ["The Learning Brain", "lb05", "Focused and diffuse modes: why stepping away helps"], ["The Learning Brain", "lb06", "Working memory limits: why less is more"], ["The Learning Brain", "lb07", "Storytelling: why stories stick"], ["The Learning Brain", "lb08", "Spatial memory: give ideas a place"], ["The Learning Brain", "lb09", "Memory systems and automaticity: how skills run on their own"], ["The Learning Brain", "lb10", "Retrieval practice: pull it out to make it stay"], ["The Learning Brain", "lb11", "Spacing and sleep: time apart makes it last"], ["The Learning Brain", "lb12", "Errors and feedback: learning from the gap"], ["The Learning Brain", "lb13", "Motivation and reward: make them want to know"], ["The Learning Brain", "lb14", "Stress and emotion: challenge, not threat"], ["The Learning Brain", "lb15", "Adult plasticity and belief: earned, specific, kept by use"], ["The Learning Brain", "lb16", "Social learning: learning from each other"], ["The Learning Brain", "lb17", "Metacognition: feeling you know is not knowing"], ["The Learning Brain", "lb18", "Transfer: same idea, new clothes"], ["Memory", "m01", "The life of a memory: encode, consolidate, retrieve"], ["Memory", "m02", "Attention is the gate: nothing gets in unattended"], ["Memory", "m03", "Depth and meaning: what you think about is what you keep"], ["Memory", "m04", "Make it, don\u2019t take it: the generation effect"], ["Memory", "m05", "Building on what\u2019s there: prior knowledge"], ["Memory", "m06", "From fragile to stable: consolidation"], ["Memory", "m07", "What sleep does: filing the day"], ["Memory", "m08", "Reconsolidation: remembering opens a memory"], ["Memory", "m09", "Why we forget: interference and lost paths"], ["Memory", "m10", "Cues and context: how memories come back"], ["Memory", "m11", "Retrieval rewrites memory"], ["Memory", "m12", "Designing for memory: from science to course"], ["Generative AI", "a01", "Prediction machines: only one is trying to understand"], ["Generative AI", "a02", "Offloading: what were you meant to learn?"], ["Generative AI", "a03", "The jagged frontier: where AI helps and misleads"], ["Generative AI", "a04", "Crutch or tutor: producing the answer is what teaches"], ["Generative AI", "a05", "A tutor built on learning science: design decides"], ["Generative AI", "a06", "Confident and wrong: fluency is not understanding"], ["Generative AI", "a07", "Automation bias: practise disagreeing"], ["Generative AI", "a08", "Thinking alongside AI: from making to checking"], ["Generative AI", "a09", "Writing is thinking: protect an unaided stage"], ["Generative AI", "a10", "Creativity and sameness: keep ideas different"], ["Generative AI", "a11", "Trust, but verify: fabricated citations and lateral reading"], ["Generative AI", "a12", "Designing for both: before, during and after AI"], ["Habits of the Learner", "h01", "Habits, not willpower: how study becomes automatic"], ["Habits of the Learner", "h02", "Sleep on a schedule: timing matters, not just hours"], ["Habits of the Learner", "h03", "Larks, owls and 8 a.m.: chronotype and learning"], ["Habits of the Learner", "h04", "Exercise and the brain: when to move for learning"], ["Habits of the Learner", "h05", "Food, caffeine and the glucose myth"], ["Habits of the Learner", "h06", "Stress and the exam: two techniques tested with students"], ["Habits of the Learner", "h07", "Phones and attention: what really costs you"], ["Habits of the Learner", "h08", "Illusions of learning: familiar is not learned"], ["Habits of the Learner", "h09", "Dunning\u2013Kruger, carefully"], ["Habits of the Learner", "h10", "Intrinsic motivation: find your own reason"], ["Habits of the Learner", "h11", "Mindset, with realistic effects"], ["Habits of the Learner", "h12", "Procrastination and the Pomodoro technique"], ["Belonging", "b01", "Do I belong here? Belonging uncertainty"], ["Belonging", "b02", "Belonging at scale: the message has to be true"], ["Belonging", "b03", "What the room says: ambient belonging"], ["Belonging", "b04", "Stereotype threat, carefully"], ["Belonging", "b05", "Values affirmation: a promising idea, tested"], ["Belonging", "b06", "Wise feedback: high standards and belief"], ["Belonging", "b07", "The teacher\u2019s mindset"], ["Belonging", "b08", "First in the family: the hidden curriculum"], ["Belonging", "b09", "Seeing yourself: same-race teachers"], ["Belonging", "b10", "Structure is inclusive: active learning narrows gaps"], ["Belonging", "b11", "Impostor feelings: common, real, and not evidence"], ["Belonging", "b12", "Designing for belonging: before, during and after"], ["Neuromyths", "n01", "Why neuromyths stick"], ["Neuromyths", "n02", "Learning styles: what the evidence shows"], ["Neuromyths", "n03", "The 10% myth: you use your whole brain"], ["Neuromyths", "n04", "Left brain, right brain: no such types"], ["Neuromyths", "n05", "Brain-training games"], ["Neuromyths", "n06", "The Mozart effect: how a small finding grew"], ["Neuromyths", "n07", "Sugar highs: what we expect to see"], ["Neuromyths", "n08", "Brain Gym and \u201cbrain-based\u201d products"], ["Neuromyths", "n09", "Multiple intelligences in the classroom"], ["Neuromyths", "n10", "\u201cIt\u2019s all over by age three\u201d"], ["Neuromyths", "n11", "Digital natives and multitaskers"], ["Neuromyths", "n12", "Spotting the next myth: five questions"], ["Digital Learning", "d01", "Words and pictures: the multimedia principle"], ["Digital Learning", "d02", "Cut the extras: seductive details and coherence"], ["Digital Learning", "d03", "Don\u2019t read your slides: redundancy and modality"], ["Digital Learning", "d04", "How long should a video be?"], ["Digital Learning", "d05", "Questions inside the video"], ["Digital Learning", "d06", "Speed-watching: lecture videos at double speed"], ["Digital Learning", "d07", "Laptop or longhand? The note-taking evidence"], ["Digital Learning", "d08", "The laptop next to you: devices and attention"], ["Digital Learning", "d09", "Paper or screen? Reading comprehension"], ["Digital Learning", "d10", "Online, blended, face to face: design over medium"], ["Digital Learning", "d11", "Lecture recordings: review, don\u2019t replace"], ["Digital Learning", "d12", "Designing for screens: before, during and after"], ["Assessment That Teaches", "e01", "Tests that teach: the testing effect"], ["Assessment That Teaches", "e02", "Quizzing in real classes"], ["Assessment That Teaches", "e03", "Do quizzes cause anxiety?"], ["Assessment That Teaches", "e04", "Test before you teach: the pretesting effect"], ["Assessment That Teaches", "e05", "Feedback that works"], ["Assessment That Teaches", "e06", "Specifications grading: promise and evidence"], ["Assessment That Teaches", "e07", "Better multiple choice"], ["Assessment That Teaches", "e08", "The case for cumulative exams"], ["Assessment That Teaches", "e09", "Mastery and retakes"], ["Assessment That Teaches", "e10", "Make the task transparent"], ["Assessment That Teaches", "e11", "Integrity in the age of AI"], ["Assessment That Teaches", "e12", "Designing assessment that teaches"], ["Assessment That Teaches", "test-that-teaches", "The test that teaches"], ["Perception", "p01", "Perception is a best guess"]]
const room=q('dialog'),play=q('#play'),video=q('video'),list=q('select'),status=q('[role=status]')
let current=0,group
episodes.forEach(([category,id,title],i)=>{
 if(group?.label!==category){
 group=document.createElement('optgroup');group.label=category;list.append(group)
 }
 group.append(new Option(String(i+1).padStart(3,'0')+' · '+title,i))
})
function update(){
 play.textContent=video.paused?'Play':'Pause'
}
function start(){
 const src=video.src
 if(video.error)video.load()
 video.play().catch(e=>{
 if(room.open&&video.src===src&&e.name!=='AbortError')
 status.textContent=e.name==='NotAllowedError'?'Press Play to continue.':'Video unavailable. Try Open lesson.'
 })
}
function show(i,run=false){
 current=(i+episodes.length)%episodes.length
 const [category,id,title]=episodes[current]
 const base='https://jimwentworth.github.io/learning-brain/site/'+id+'/'
 video.pause();video.replaceChildren()
 list.value=String(current)
 status.textContent=''
 q('h2').textContent=title
 video.setAttribute('aria-label',title)
 q('nav a').href=base
 video.poster=base+'poster.jpg'
 video.src=base+'episode.mp4'
 if(id==='p01'){
 const track=document.createElement('track')
 Object.assign(track,{kind:'captions',label:'English',srclang:'en',src:'cuts/p01.vtt',default:true})
 video.append(track)
 }
 video.load();update()
 if(run)start()
}
q('.lamp').onclick=()=>location.assign('The-Night-Lab.html')
const rack=document.getElementById('finial')
if(!rack){
const scopeKey=document.querySelector('#sxLaunch')
const shortcut=trigger.cloneNode(true)
shortcut.id='radarProjector'
shortcut.title='Projection Room · The Learning Brain'
shortcut.setAttribute('aria-label',shortcut.title)
shortcut.querySelector('svg').setAttribute('aria-hidden','true')
const tools=document.createElement('span')
tools.className='radarShortcuts'
tools.setAttribute('role','group')
tools.setAttribute('aria-label','Discoveries')
scopeKey.after(tools)
tools.append(scopeKey,shortcut,document.getElementById('cutKey'))

shortcut.onclick=trigger.onclick=e=>{e.stopPropagation();origin=e.currentTarget;room.returnValue="";room.showModal();window.recordRoom?.('radarProjector');show(current);play.focus({preventScroll:true})}
}
let origin=trigger
if(!rack&&location.hash==='#from-rack'){
 history.replaceState(null,'',location.pathname+location.search)
 window.addEventListener('DOMContentLoaded',()=>document.getElementById('cutRoom').dispatchEvent(new Event('projectionExit')))
}
play.onclick=()=>video.paused?start():video.pause()
video.onplay=video.onpause=update
video.onplaying=()=>{status.textContent='';if(origin.dataset.scene!=='locked')window.radarDiscovery?.('radarProjector')}
video.onwaiting=()=>{if(!video.paused)status.textContent='Loading video…'}
video.onerror=()=>{if(room.open&&video.hasAttribute('src'))status.textContent='Video unavailable. Try Open lesson.'}
video.onended=()=>{if(current<episodes.length-1)show(current+1,true)}
list.onchange=()=>show(Number(list.value),true)
q('nav button').onclick=()=>show(current-1,true)
q('nav button:nth-child(3)').onclick=()=>show(current+1,true)
q('nav a').onclick=()=>video.pause()
q(".door.left").onclick=()=>room.close("back")
q(".door.right").onclick=()=>room.close("cuts")
room.onkeydown=e=>{
 e.stopPropagation()
 if(e.target===list||e.target===video)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1),true)}
}
room.onclose=()=>{video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.replaceChildren();video.load()
 if(rack){
  if(room.returnValue==='cuts')location.replace('index.html#from-rack')
  else {m.inert=false;m.style.removeProperty('visibility');m.focus({preventScroll:true})}
  return
 }
 const cuts=document.getElementById("cutRoom")
 if(room.returnValue==="cuts"&&!cuts.open)cuts.dispatchEvent(new Event("projectionExit"))
 else origin.focus({preventScroll:true})
}
if(rack){
 const palace=new Image()
 palace.src='cuts/palace.webp'
 let busy=false
 room.addEventListener('keydown',e=>{if(!busy&&e.key==='Escape')room.close('back')})
 rack.onclick=async()=>{
  if(busy||!['idle','over'].includes(mode))return
  busy=true
  const curtain=document.createElement('div')
  try{
   await palace.decode()
   if(!q('link').sheet||!['idle','over'].includes(mode)||atlas.open)return
   const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
   m.inert=true
   m.style.cssText+=';z-index:10;transform-origin:0 0;will-change:transform'
   room.inert=true
   room.returnValue=''
   room.show();window.folioStamp('theater');
   show(current)
   const a=m.getBoundingClientRect(),b=video.getBoundingClientRect()
   const scale=Math.min(b.width/a.width,b.height/a.height)
   const x=b.x-a.x+(b.width-a.width*scale)/2,y=b.y-a.y+(b.height-a.height*scale)/2
   curtain.style.cssText='position:fixed;overflow:hidden;pointer-events:none;z-index:11;left:'+b.x+'px;top:'+b.y+'px;width:'+b.width+'px;height:'+b.height+'px'
   const panels=[-1,1].map(side=>{
    const panel=document.createElement('div')
    panel.style.cssText='position:absolute;inset:0;width:51%;left:'+(side<0?0:49)+'%;background:linear-gradient(#0b000097,transparent 30%,#16000080),repeating-linear-gradient(90deg,#190207,#4f060e 3%,#72101a 5%,#41060c 8%,#130106 10%);box-shadow:inset 0 -4px #98632d;transform:translateX('+side*101+'%)'
    curtain.append(panel)
    return panel
   })
   if(motion){
    video.style.visibility='hidden'
    q('footer').style.opacity=0
    document.body.append(curtain)
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
    const ease='cubic-bezier(.42,0,.18,1)'
    await m.animate([{transform:'none'},{transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}],{duration:1060,easing:ease,fill:'forwards',id:'rackPull'}).finished
    const drapes=panels.map(el=>el.animate([{transform:getComputedStyle(el).transform},{transform:'translateX(0)'}],{duration:710,easing:ease,fill:'forwards'}))
    await Promise.all(drapes.map(d=>d.finished))
    m.style.visibility='hidden'
    video.style.visibility=''
    q('footer').style.opacity=''
    q('footer').animate([{opacity:0},{opacity:1}],650)
    drapes.forEach(d=>d.reverse())
    await Promise.all(drapes.map(d=>d.finished))
   }
   m.style.visibility='hidden'
   room.inert=false
   play.focus({preventScroll:true})
  }catch{
   if(room.open)room.close('back')
   m.inert=false
   m.style.visibility=''
  }finally{
   curtain.remove()
   m.getAnimations().filter(a=>a.id==='rackPull').forEach(a=>a.cancel())
   for(const key of ['z-index','will-change','transform-origin'])m.style.removeProperty(key)
   video.style.visibility=''
   q('footer').style.opacity=''
   busy=false
  }
 }
}
})()
