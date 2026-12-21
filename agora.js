;(()=>{
// Contemporary discussion prompts, written for the gallery.
const voices=[
 ['Plato',9.9,'The copy','An AI paints the view from this gallery so well that no one can tell it from a photograph. What would you learn by coming here?',
  ['I would see what the artist left out.','What did you leave out when you chose where to stand?'],
  ['The image gives me enough.','If the image showed a doorway that never existed, how would you know which parts to trust?'],
  'What would you ask a student to notice before revealing how the image was made?'],
 ['Aristotle',24.55,'The habit','A student uses AI to revise every first draft. What is the student practicing?',
  ['Judgment, by choosing which edits to keep.','If every suggestion sounds convincing, how could the student practice rejecting a bad one?'],
  ['Dependence, by skipping the hard part.','A writing tutor also suggests edits. What would the tutor need to do differently?'],
  'Which decision would you make the student repeat, unaided, on the next draft?'],
 ['Socrates',38.5,'The examination','You give me a flawless answer that an AI wrote. How can I tell whether you understand it?',
  ['Ask me to explain it in my own words.','Suppose you memorized a second explanation. What could I ask that you could not rehearse?'],
  ['Give me a problem I have never seen.','If you solve it by luck, what would persuade me that you knew why it worked?'],
  'What question would you ask yourself before calling that answer your own?'],
 ['Hypatia',62,'The proof','Two models reach the same answer by different routes. You have time to check one thing. Where do you start?',
  ['Test a case where the rule might fail.','If it passes your test, what have you established about all the cases you did not try?'],
  ['Look for a shared assumption.','If both models learned from the same mistaken example, where would you look for independent evidence?'],
  'What is the smallest piece of evidence that would change your mind?'],
 ['Diogenes',76.35,'The performance','A polished AI presentation wins the highest mark. A rough sketch contains the only original idea. Who earned the grade?',
  ['The presenter who made the idea clear.','If the audience remembers the slides but cannot explain the idea, what did the polish accomplish?'],
  ['The student with the sketch.','If nobody else can decipher the sketch, how can you tell what is original?'],
  'What would your rubric reward if you removed every trace of polish?'],
 ['Epicurus',90.65,'The gift of time','AI saves your class an hour each week. What would you give that hour to?',
  ['A conversation we never have time for.','Which question deserves an hour, and who rarely gets enough time to answer?'],
  ['I would give the hour back.','If every teacher immediately filled the hour with more work, who would benefit from the saving?'],
  'Which task would you keep slow, even if a tool could finish it in seconds?']
]
window.openAgora=()=>{
 const host=document.createElement('div')
 const ui=host.attachShadow({mode:'open'})
 ui.innerHTML=`<link rel="stylesheet" href="agora.css"><dialog id="hall" aria-label="The Agora" autofocus>
 <div id="gallery"><div class="fire"></div><div class="fire east"></div><div class="sun"></div></div>
 <button id="back">← Painter’s Studio</button>
 <dialog id="talk" aria-labelledby="name"><button id="close" aria-label="Return to gallery">×</button>
 <div id="portrait"></div><div id="page"><small id="theme"></small><h2 id="name"></h2>
 <div id="lines" aria-live="polite"></div></div></dialog></dialog>`
 document.body.append(host)
 const q=s=>ui.querySelector(s),hall=q('#hall'),talk=q('#talk'),lines=q('#lines')
 const still=quiet||matchMedia('(prefers-reduced-motion: reduce)').matches
 if(still)hall.classList.add('still')
 function add(tag,text,action){
  const el=document.createElement(tag);el.textContent=text
  if(action)el.onclick=action
  lines.append(el);return el
 }
  window.previewTalk=()=>speak(0)
function speak(i,choice){
  const [name,x,topic,question,a,b,end]=voices[i]
  q('#portrait').style.backgroundPosition=((x-7)/86*100)+'% 32%'
  q('#name').textContent=name
  q('#theme').textContent='The Agora　 /　 '+topic
  lines.replaceChildren()
  if(choice){
   add('blockquote',choice[0])
   add('p',choice[1])
   add('button','One more question',()=>{
    lines.replaceChildren();add('p',end)
    add('button','Hear another voice →',()=>speak((i+1)%voices.length))
    add('button','Return to the gallery',()=>talk.close())
    lines.querySelector('button').focus()
   })
   add('button','Reconsider',()=>speak(i))
  }else{
   add('p',question)
   for(const answer of [a,b])add('button',answer[0],()=>{
    ui.querySelectorAll('.statue')[i].classList.add('visited')
    speak(i,answer)
   })
  }
  if(!talk.open){talk.showModal();window.folioStamp('talk')}
  else lines.querySelector('button').focus({preventScroll:true})
  talk.scrollTop=0
 }
 voices.forEach(([name,x],i)=>{
  const bust=document.createElement('button')
  bust.className='statue';bust.style.left=x+'%'
  const label=document.createElement('span');label.textContent=name
  bust.append(label);bust.onclick=()=>speak(i);q('#gallery').append(bust)
 })
 q('#close').onclick=()=>talk.close()
 q('#back').onclick=()=>hall.close()
 talk.onclick=e=>{
  if(e.target!==talk)return
  const r=talk.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)talk.close()
 }
 hall.onkeydown=e=>e.stopPropagation()
 hall.onclose=()=>host.remove()
 hall.showModal();window.folioStamp('agora');
 if(!still)hall.animate([{opacity:0,transform:'scale(1.09)',filter:'blur(6px) brightness(1.8)'},{opacity:1,transform:'none',filter:'none'}],{duration:850,easing:'ease-out'})
}
})()
