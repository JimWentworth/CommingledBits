;(()=>{
// Sections and related readings from the public Learning Brain navigation.
const groups=[["Brain regions",[["map","A map of the learning brain",["team","lb01","n03"]],["hippocampus","The hippocampus: making new memories",["m01","m07","lb08"]],["hipmap","The hippocampus as a map",["lb08","m10","team"]],["ent","The entorhinal cortex: the brain’s grid",["lb08","m10","team"]],["pfc","The prefrontal cortex: the mind’s workbench",["lb06","a07","lb05"]],["amy","The amygdala: why emotion sticks",["lb14","h06","b04"]],["bg","The basal ganglia: habits and skills",["h01","lb09","rew"]],["cer","The cerebellum: timing and practice",["lb09","h04","h01"]],["see","Learning to see: faces and words",["d01","d09","lb01"]],["par","The parietal lobe: space, attention and number",["lb02","d08","n04"]],["rew","The reward system: learning from surprise",["lb13","lb04","h10"]],["team","Teamwork: how a memory moves through the brain",["m01","m06","hippocampus"]]]],["The Learning Brain",[["lb01","Neuroplasticity: your brain is not finished",["lb15","n10","map"]],["lb02","Attention: a competition in the brain",["m02","h07","par"]],["lb03","Priming: warming up the network",["e04","m05","m10"]],["lb04","The power of prediction: learning from the gap",["rew","a01","e04"]],["lb05","Focused and diffuse modes: why stepping away helps",["h12","pfc","a10"]],["lb06","Working memory limits: why less is more",["d02","d04","pfc"]],["lb07","Storytelling: why stories stick",["m03","d02","m05"]],["lb08","Spatial memory: give ideas a place",["hipmap","ent","m10"]],["lb09","Memory systems and automaticity: how skills run on their own",["bg","h01","cer"]],["lb10","Retrieval practice: pull it out to make it stay",["e01","m11","h08"]],["lb11","Spacing and sleep: time apart makes it last",["m07","e08","d06"]],["lb12","Errors and feedback: learning from the gap",["e05","rew","b06"]],["lb13","Motivation and reward: make them want to know",["h10","rew","b10"]],["lb14","Stress and emotion: challenge, not threat",["amy","h06","b04"]],["lb15","Adult plasticity and belief: earned, specific, kept by use",["lb01","h11","n10"]],["lb16","Social learning: learning from each other",["b10","a08","b09"]],["lb17","Metacognition: feeling you know is not knowing",["h08","h09","a06"]],["lb18","Transfer: same idea, new clothes",["n05","m10","lb07"]]]],["Memory",[["m01","The life of a memory: encode, consolidate, retrieve",["team","hippocampus","lb10"]],["m02","Attention is the gate: nothing gets in unattended",["lb02","h07","d08"]],["m03","Depth and meaning: what you think about is what you keep",["lb07","d07","lb18"]],["m04","Make it, don’t take it: the generation effect",["a04","lb10","d07"]],["m05","Building on what’s there: prior knowledge",["lb03","a02","n02"]],["m06","From fragile to stable: consolidation",["team","lb11","hippocampus"]],["m07","What sleep does: filing the day",["lb11","h02","hippocampus"]],["m08","Reconsolidation: remembering opens a memory",["m11","lb10","amy"]],["m09","Why we forget: interference and lost paths",["lb11","e08","lb10"]],["m10","Cues and context: how memories come back",["lb18","hipmap","lb08"]],["m11","Retrieval rewrites memory",["lb10","e01","m08"]],["m12","Designing for memory: from science to course",["e12","d12","lb11"]]]],["Generative AI",[["a01","Prediction machines: only one is trying to understand",["lb04","a06","n12"]],["a02","Offloading: what were you meant to learn?",["m04","h08","d07"]],["a03","The jagged frontier: where AI helps and misleads",["a11","n11","lb17"]],["a04","Crutch or tutor: producing the answer is what teaches",["lb10","e01","m04"]],["a05","A tutor built on learning science: design decides",["e05","lb12","b06"]],["a06","Confident and wrong: fluency is not understanding",["h08","lb17","n01"]],["a07","Automation bias: practise disagreeing",["pfc","n12","lb17"]],["a08","Thinking alongside AI: from making to checking",["pfc","lb16","e11"]],["a09","Writing is thinking: protect an unaided stage",["e11","d07","m04"]],["a10","Creativity and sameness: keep ideas different",["lb05","d02","lb03"]],["a11","Trust, but verify: fabricated citations and lateral reading",["n12","n11","a06"]],["a12","Designing for both: before, during and after AI",["e12","d12","b12"]]]],["Habits of the Learner",[["h01","Habits, not willpower: how study becomes automatic",["bg","lb09","h12"]],["h02","Sleep on a schedule: timing matters, not just hours",["m07","lb11","hippocampus"]],["h03","Larks, owls and 8 a.m.: chronotype and learning",["m07","lb11","h05"]],["h04","Exercise and the brain: when to move for learning",["n08","cer","lb01"]],["h05","Food, caffeine and the glucose myth",["n07","h02","pfc"]],["h06","Stress and the exam: two techniques tested with students",["amy","lb14","e03"]],["h07","Phones and attention: what really costs you",["d08","lb02","n11"]],["h08","Illusions of learning: familiar is not learned",["lb17","e01","a06"]],["h09","Dunning–Kruger, carefully",["lb17","a06","b11"]],["h10","Intrinsic motivation: find your own reason",["lb13","rew","b07"]],["h11","Mindset, with realistic effects",["b07","lb15","b11"]],["h12","Procrastination and the Pomodoro technique",["lb05","h01","e08"]]]],["Belonging",[["b01","Do I belong here? Belonging uncertainty",["b11","lb14","amy"]],["b02","Belonging at scale: the message has to be true",["b12","n12","lb14"]],["b03","What the room says: ambient belonging",["b09","d02","d01"]],["b04","Stereotype threat, carefully",["amy","lb14","h06"]],["b05","Values affirmation: a promising idea, tested",["n12","h06","b01"]],["b06","Wise feedback: high standards and belief",["e05","lb12","a05"]],["b07","The teacher’s mindset",["h11","lb15","e09"]],["b08","First in the family: the hidden curriculum",["e10","b10","lb16"]],["b09","Seeing yourself: same-race teachers",["b03","lb16","lb13"]],["b10","Structure is inclusive: active learning narrows gaps",["lb16","d10","b08"]],["b11","Impostor feelings: common, real, and not evidence",["h09","b01","h06"]],["b12","Designing for belonging: before, during and after",["e12","d12","a12"]]]],["Neuromyths",[["n01","Why neuromyths stick",["n06","a06","lb17"]],["n02","Learning styles: what the evidence shows",["d01","lb10","n09"]],["n03","The 10% myth: you use your whole brain",["map","lb01","n05"]],["n04","Left brain, right brain: no such types",["par","n09","lb01"]],["n05","Brain-training games",["lb18","lb10","h04"]],["n06","The Mozart effect: how a small finding grew",["n12","d02","lb03"]],["n07","Sugar highs: what we expect to see",["h05","b07","n01"]],["n08","Brain Gym and “brain-based” products",["h04","cer","n12"]],["n09","Multiple intelligences in the classroom",["n02","d01","lb18"]],["n10","“It’s all over by age three”",["lb01","lb15","b08"]],["n11","Digital natives and multitaskers",["d08","h07","a03"]],["n12","Spotting the next myth: five questions",["a11","n01","e06"]]]],["Digital Learning",[["d01","Words and pictures: the multimedia principle",["see","n02","lb06"]],["d02","Cut the extras: seductive details and coherence",["lb06","lb07","b03"]],["d03","Don’t read your slides: redundancy and modality",["lb06","d01","lb02"]],["d04","How long should a video be?",["lb06","lb02","lb05"]],["d05","Questions inside the video",["e02","e07","m02"]],["d06","Speed-watching: lecture videos at double speed",["test-that-teaches","lb11","d11"]],["d07","Laptop or longhand? The note-taking evidence",["m04","a09","lb10"]],["d08","The laptop next to you: devices and attention",["h07","lb02","par"]],["d09","Paper or screen? Reading comprehension",["see","a02","h08"]],["d10","Online, blended, face to face: design over medium",["b10","e02","d12"]],["d11","Lecture recordings: review, don’t replace",["lb11","e08","h12"]],["d12","Designing for screens: before, during and after",["e12","a12","m12"]]]],["Assessment That Teaches",[["e01","Tests that teach: the testing effect",["lb10","m11","h08"]],["e02","Quizzing in real classes",["lb10","d05","b10"]],["e03","Do quizzes cause anxiety?",["h06","lb14","amy"]],["e04","Test before you teach: the pretesting effect",["lb03","lb04","m05"]],["e05","Feedback that works",["lb12","b06","a05"]],["e06","Specifications grading: promise and evidence",["e09","b06","h10"]],["e07","Better multiple choice",["lb10","m10","e02"]],["e08","The case for cumulative exams",["lb11","m09","d11"]],["e09","Mastery and retakes",["b07","h11","lb12"]],["e10","Make the task transparent",["b08","b10","e05"]],["e11","Integrity in the age of AI",["a09","a11","a04"]],["e12","Designing assessment that teaches",["m12","d12","b12"]],["test-that-teaches","The test that teaches",["lb10","m11","h08"]]]],["Perception",[["p01","Perception is a best guess",["lb04","see","p08"]],["p02","Filling in: the blind spot",["lb17","see","p06"]],["p03","Looking without seeing",["lb02","m02","h07"]],["p04","Only the centre is sharp: eye movements and reading",["d03","d01","p10"]],["p05","The brain corrects the light: colour and contrast",["d01","see","p11"]],["p06","Gestalt: how the brain groups a page",["d01","d02","p10"]],["p07","Hearing with your eyes",["d03","d11","p05"]],["p08","Expectation shapes what you see and hear",["lb03","lb04","m05"]],["p09","Learning to see like an expert",["see","lb18","lb11"]],["p10","Where experts look",["lb02","see","d01"]],["p11","Graphs that fool the eye",["n12","a06","p05"]],["p12","Designing for perception",["d12","b12","p01"]]]],["Language and Learning",[["w01","Language in the brain: a network, not two boxes",["n04","see","w05"]],["w02","How words are learned",["lb10","m05","w07"]],["w03","Reading is learned, not natural",["see","lb01","d09"]],["w04","The hidden vocabulary of your discipline",["m05","e10","w02"]],["w05","Is younger always better?",["lb15","n10","w01"]],["w06","The bilingual advantage, carefully",["n01","n12","w01"]],["w07","Learning a language as an adult",["lb10","lb11","w02"]],["w08","Lectures in a second language",["d11","d03","w04"]],["w09","Writing to learn",["a09","m04","e10"]],["w10","Explaining to learn",["m04","lb16","lb17"]],["w11","Gesture and learning",["d01","lb08","w08"]],["w12","Designing for language",["b12","d12","w01"]]]]]
const base='https://jimwentworth.github.io/learning-brain/site/'
const gauge=document.querySelector('.stats .stat:nth-child(2)')
const notes=[
 'How do brain regions work together to form a memory?',
 'Why does practice change the brain, and when does learning transfer?',
 'What happens between noticing an idea and recalling it later?',
 'When does an AI tutor help a student think for themselves?',
 'How do sleep, stress and routines shape a study session?',
 'What tells a student that they belong in a classroom?',
 'Why do familiar myths about the brain persist?',
 'How can images and words work together without competing for attention?',
 'How can a test help students remember what they learned?',
 'How does the brain turn incomplete signals into a coherent scene?',
 'How do reading, writing and explanation build understanding?'
]
const sections=new Map()
groups.forEach(([,items],i)=>items.forEach(([id,title])=>{sections.set(id,i)}))
const neighbors=groups.map(([,items],i)=>{
 const scores=new Map()
 for(const [,,ids] of items)for(const id of ids){
  const j=sections.get(id)
  if(j!==undefined&&j!==i)scores.set(j,(scores.get(j)||0)+1)
 }
 return [...scores].sort((a,b)=>b[1]-a[1]).slice(0,3).map(a=>a[0])
})
const d=document.createElement('dialog')
d.id='neural';d.setAttribute('aria-label','The Learning Brain')
const folds=['M98 28C96 5 70 6 63 19Q39 16 35 40Q16 43 18 65Q2 78 13 97Q3 119 23 130Q22 154 42 158Q51 184 73 179Q91 197 98 175Z','M63 19Q50 46 79 56Q97 62 84 80T93 110','M35 40Q32 65 57 63Q68 63 66 80T49 97Q28 104 39 121T62 125','M13 97Q26 92 27 79T51 74','M23 130Q45 128 47 148T70 158Q90 157 83 174','M98 124Q72 109 72 127T58 144','M98 47Q74 46 78 28','M42 158Q35 144 27 147','M98 148Q83 145 81 135','M44 97Q60 99 53 112','M18 65L31 70','M73 179Q70 166 59 170','M66 80Q84 90 72 102']
const half=folds.map((p,i)=>'<path d="'+p+'" fill="'+(i?'none':'#053a50')+'"/>').join('')+[[35,40],[63,19],[66,80],[83,174],[47,148],[78,28],[39,121],[72,102],[84,80],[81,135]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3"/>').join('')
d.innerHTML=`<div class="nnShell">
<div class="nnHead"><div><small>NEURAL NETWORK　 /　 139 TOPICS</small><h2>The Learning Brain</h2></div><button aria-label="Close neural network">×</button></div>
<div class="nnMap"><svg class="nnLines" aria-hidden="true"></svg>
<a class="nnCore" href="${base}" target="_blank" rel="noopener noreferrer" aria-label="Open the complete Learning Brain project"><svg viewBox="0 0 200 200" aria-hidden="true"><g>${half}</g><g transform="translate(200 0) scale(-1 1)">${half}</g></svg><span>Full project ↗</span></a></div>
<div class="nnHint"><small></small><p></p></div></div>
<section class="nnRead" hidden><button class="nnBack">← Network</button><small></small><h2></h2><p></p><div></div></section>`
document.body.append(d)
const q=s=>d.querySelector(s),map=q('.nnMap'),lines=q('.nnLines'),panel=q('.nnRead')
let chosen=-1,edges=[]
const points=[[50,8],[27,16],[19,35],[14,55],[22,75],[36,91],[64,91],[78,75],[86,55],[81,35],[73,16]]
const nodes=groups.map(([title],i)=>{
 const b=document.createElement('button')
 b.className='nnNode';b.textContent=title
 b.style.cssText='left:'+points[i][0]+'%;top:'+points[i][1]+'%;--delay:'+i*65+'ms'
 b.onpointerenter=b.onfocus=()=>highlight(i)
 b.onclick=()=>read(i)
 map.append(b);return b
})
function highlight(i){
 chosen=i
 const related=neighbors[i]||[]
 nodes.forEach((b,j)=>{b.classList.toggle('active',j===i);b.classList.toggle('linked',related.includes(j))})
 for(const [p,a,b] of edges)p.classList.toggle('hot',a===i&&(b===-1||related.includes(b)))
 q('.nnHint small').textContent=i<0?'11 SECTIONS　 /　 139 TOPICS':groups[i][0]+'　 /　 '+groups[i][1].length+' TOPICS'
 q('.nnHint p').textContent=i<0?'Select a neuron to explore its topics, or open the full project at the center.':notes[i]
}
function draw(){
 if(!d.open)return
 const bounds=map.getBoundingClientRect()
 const coords=[...nodes,q('.nnCore svg')].map(b=>{const r=b.getBoundingClientRect();return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top]})
 lines.replaceChildren();edges=[]
 neighbors.forEach((list,i)=>{
  for(const j of [-1,...list]){
   const [x,y]=coords[i],[u,v]=coords[j<0?nodes.length:j]
   const p=document.createElementNS('http://www.w3.org/2000/svg','path')
   const bend=(i%2?1:-1)*.18
   p.setAttribute('d','M'+x+' '+y+' Q'+((x+u)/2+(v-y)*bend)+' '+((y+v)/2-(u-x)*bend)+' '+u+' '+v)
   p.setAttribute('pathLength','100')
   lines.append(p);edges.push([p,i,j])
  }
 })
 highlight(chosen)
}
new ResizeObserver(draw).observe(map)
function read(i){
 q('.nnShell').inert=true
 highlight(i)
 const [title,items]=groups[i]
 q('.nnRead small').textContent=items.length+' TOPICS'
 q('.nnRead h2').textContent=title
 q('.nnRead p').textContent=notes[i]
 const list=q('.nnRead div');list.replaceChildren()
 function add(label,url){
  const a=document.createElement('a')
  a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';list.append(a)
 }
 items.forEach(([id,t],j)=>add(String(j+1).padStart(2,'0')+'　'+t,base+id+'/index.html'))
 const h=document.createElement('h3');h.textContent='Related sections';list.append(h)
 neighbors[i].forEach(j=>{const b=document.createElement('button');b.textContent=groups[j][0];b.onclick=()=>read(j);list.append(b)})
 panel.hidden=false;panel.scrollTop=0;q('.nnBack').focus({preventScroll:true})
}
function back(){q('.nnShell').inert=false;panel.hidden=true;nodes[chosen]?.focus({preventScroll:true})}
q('.nnBack').onclick=back
d.onclick=e=>{if(!panel.hidden&&e.target===d)back()}
q('.nnHead button').onclick=()=>d.close()
d.oncancel=e=>{if(!panel.hidden){e.preventDefault();back()}}
d.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();panel.hidden?d.close():back()}}
let returnTo=gauge
d.onclose=()=>{q('.nnShell').inert=false;panel.hidden=true;returnTo.focus({preventScroll:true})}
window.openBrainNetwork=source=>{returnTo=source;d.showModal();window.recordRoom?.('brainKey');chosen=-1;draw()}
gauge.addEventListener('openNetwork',()=>{window.radarDiscovery?.('brainKey');window.travelStamp?.(0);window.openBrainNetwork(gauge)})
})()
