;(()=>{
const host=document.createElement('section')
host.id='officina27'
host.setAttribute('aria-label','Edicola 27 · Project newsstand')
document.querySelector('#drift').after(host)
const root=host.attachShadow({mode:'open'}),q=s=>root.querySelector(s)
const issues=[
['Mente','The Learning Brain','#10504f','#ffdc8f',[
 ['site/map/','A map of the learning brain','Pick a region on the map to explore the science behind learning.'],
 ['site/lb09/','Memory systems','What changes when a skill becomes automatic?'],
 ['site/p06/','Gestalt and perception','See how your brain groups the pieces of a page before you read it.']]],
['Studio','Summer AI Studio','#ffe4a2','#ae280d',[
 ['Studio/ai-integration-activity.html','Eight lenses for AI','Consider eight different ways AI could fit into a course.'],
 ['Studio/strategy_to_prototype.html','From strategy to prototype','Turn a teaching strategy into an activity you can try with students.'],
 ['Studio/Summer_AI_Studio_Outcomes.html','AI in the classroom','Browse the field guide to projects developed by the summer cohort.']]],
['Officina','AI Fluency Toolkit','#f7be35','#241f18',[
 ['Toolkit/prompt-library/index.html','The prompt library','Find a starting point for a task and adapt it to your own course.'],
 ['topics/image-reference-generation.html','Working from references','Explore how a reference image can guide the look of a new illustration.'],
 ['activities/sprint-activity.html','Course design sprint','Try a short design exercise with a course you teach.']]],
['Occhio','Visual Communication','#162e55','#fff2c8',[
 ['color_mixing_lab.html','Color mixing laboratory','Compare what happens when you mix light and when you mix pigments.'],
 ['viscom_concepts.html','Visual atlas','Explore connections between visual communication concepts.'],
 ['viscom_game.html','Test your eye','Put your visual literacy to work in an interactive game.']]],
['Pellicola','Shockwave Recreations','#a02016','#ffedbd',[
 ['colorado-movie/','Colorado, then and now','Compare two eras in this restored multimedia piece.'],
 ['slr-movie/','Mastering the light','Revisit an interactive introduction to SLR photography.'],
 ['history-movie/','A history of color in art','Follow the use of color through the history of art.']]],
['Pratica','AI in Practice','#f3d7b6','#2d2240',[
 ['posts/problem-solving.html','Better thinking, better prompting','Start with the problem you need to solve before writing a prompt.'],
 ['posts/giving-ai-knowledge.html','Giving AI the right knowledge','Consider which sources an AI assistant needs to answer a question well.'],
 ['posts/reflective-brain.html','The reflective brain','How can students tell what they actually know?']]]
]
root.innerHTML=`<link rel="stylesheet" href="pit.css"><div class="stall"><header><h2>Edicola <em>27</em></h2><span>Choose a magazine</span></header><div class="rack"></div><button class="coffee" aria-label="Espresso · Visit Cinema 27" title="Cinema 27"><i></i><i></i><i></i></button></div>
<dialog aria-labelledby="edition"><div class="book"><div class="art"></div><article><button class="close" aria-label="Close magazine">×</button><small id="edition"></small><div class="page"></div><nav><button aria-label="Previous page">←</button><output></output><button aria-label="Next page">→</button></nav></article></div></dialog>`
const dlg=q('dialog'),rack=q('.rack')
let current=0,page=0,last
function show(delta){
 const [name,project,bg,ink,items]=issues[current]
 page=(page+delta+items.length)%items.length
 const [key,title,desc]=items[page],file=journalFlight.find(f=>f[1].includes(key))
 const box=q('.page')
 box.innerHTML='<h3></h3><p></p>'
 q('h3').textContent=title;q('p').textContent=desc
 if(file){
 box.innerHTML+='<a target="_blank" rel="noopener"><img alt=""><b>Open artifact</b></a>'
 q('a').href=file[1];q('img').src='previews/'+file[2]
 }else box.append('This issue is temporarily unavailable.')
 q('output').textContent=(page+1)+' / '+items.length
 if(delta&&!quiet&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
 box.animate([{transform:'perspective(900px) rotateY('+delta*55+'deg)',opacity:.2},{transform:'none',opacity:1}],{duration:330,easing:'ease-out'})
}
issues.forEach(([name,project,bg,ink],idx)=>{
 const cover=document.createElement('button')
 cover.className='cover'
 cover.style.cssText='--bg:'+bg+';--ink:'+ink+';--x:'+idx%3*50+'%;--y:'+Math.floor(idx/3)*100+'%;--tilt:'+[-4,2,-2,3,-3,4][idx]+'deg'
 cover.innerHTML='<small>N° 0'+(idx+1)+'　·　ITALIA</small><strong>'+name+'</strong><div class="print"></div><span>'+project+'</span>'
 cover.onclick=()=>{
 current=idx;page=0;last=cover
 const copy=cover.cloneNode(true);copy.disabled=true;copy.setAttribute('aria-hidden','true')
 q('.art').replaceChildren(copy);q('#edition').textContent=project;show(0);dlg.showModal();window.folioStamp('stand');
 }
 rack.append(cover)
})
q('.coffee').onclick=()=>window.garageCinema()
q('.close').onclick=()=>dlg.close()
q('nav button').onclick=()=>show(-1)
q('nav button:last-child').onclick=()=>show(1)
dlg.onkeydown=e=>{e.stopPropagation();if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(e.key==='ArrowLeft'?-1:1)}}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
dlg.onclose=()=>last.focus({preventScroll:true})
})()
