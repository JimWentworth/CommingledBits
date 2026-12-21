;(()=>{
const wind=document.querySelector('.wind')
const shell=`<svg viewBox="0 0 160 85" aria-hidden="true"><defs><linearGradient id="nacre" x2="0" y2="1"><stop stop-color="#fff1ce"/><stop offset=".25" stop-color="#ff9c97"/><stop offset=".7" stop-color="#a03c68"/><stop offset="1" stop-color="#361e55"/></linearGradient></defs>
<path d="M5 56 Q-1 33 17 32 Q17 13 35 19 Q42 3 57 10 Q80 -7 103 10 Q120 3 125 19 Q144 13 143 32 Q161 34 155 56 Q145 73 80 75 Q15 73 5 56Z" fill="url(#nacre)" stroke="#ffcca9" stroke-width="2"/>
<path d="M80 73Q21 50 17 32M80 73Q38 38 35 19M80 73Q57 35 57 10M80 73V5M80 73Q103 35 103 10M80 73Q122 38 125 19M80 73Q139 50 143 32" fill="none" stroke="#ffddb5" stroke-width="4" opacity=".65"/>
<path d="M5 55 Q80 81 155 55 Q145 70 80 79 Q15 69 5 55" fill="#502455" stroke="#ffbd99" stroke-width="3"/></svg>`
const vine=`<svg viewBox="0 0 90 160" aria-hidden="true"><path d="M38 -6C85 60 2 99 48 149" stroke="#203514" stroke-width="8" fill="none"/><path d="M36 -5C83 60 0 99 46 149" stroke="#a8bc53" stroke-width="2.5" fill="none"/>
<path d="M52 40Q45 6 3 10 Q19 53 52 40M48 72Q92 76 87 33Q57 38 48 72M34 102Q30 73 0 72 Q4 108 34 102M34 120Q70 129 78 87 Q44 90 34 120" fill="#499236" stroke="#213f16" stroke-width="2"/><path d="M50 39L11 15M49 70L81 42M34 102L6 78M35 120L70 96" stroke="#bbda62" stroke-width="2"/><path d="M46 145 Q72 120 78 151Q55 162 46 145 Q16 159 13 132Q36 125 46 145" fill="#b0ce39" stroke="#39661e" stroke-width="2"/></svg>`
const leaf=`<svg viewBox="0 0 220 182" aria-hidden="true"><defs><linearGradient id="jade" x2=".8" y2="1"><stop stop-color="#c4eb55"/><stop offset=".45" stop-color="#468928"/><stop offset="1" stop-color="#0b4829"/></linearGradient></defs><path d="M110 4Q201 -7 210 84L174 68L206 99Q189 147 151 150L159 122L138 154L110 180L77 156L61 122L67 147Q18 131 13 91L50 70L10 80Q24 0 110 4" fill="url(#jade)" stroke="#b5d848" stroke-width="3"/><path d="M110 3V179M110 59L55 22M110 59L165 22M110 126L19 87M110 126L201 87" stroke="#c0dc70" stroke-width="3" fill="none"/></svg>`
for(const [kind,label,title,art,extra=''] of [
 ['ocean','clam','The Reflective Brain: Knowing What You Know',shell],
 ['jungle','vine','The Student AI Guidebook',vine],
 ['bridge','upper star','Map the connections','<i></i>','gemNorth'],
 ['bridge','lower star','Match six AI concepts','<i></i>','gemSouth'],
 ['bridge','star','The Future We Bargain For','<i></i>']
]){
 const item=journalFlight.find(f=>f[0]===title)
 if(!item)continue
 const box=document.createElement('div')
 box.className='discovery '+kind+'Gem '+extra
 box.innerHTML=`<button type="button" aria-expanded="false" aria-label="Reveal the ${label} artifact">${art}</button><a target="_blank" rel="noopener">${kind==='jungle'?leaf:''}<span><img alt=""></span><b></b></a>`
 wind.append(box)
 const btn=box.querySelector('button'),link=box.querySelector('a')
 link.href=item[1];link.setAttribute('aria-label','Open '+title+' in a new tab')
 link.querySelector('img').src='previews/'+item[2]
 link.querySelector('b').textContent=title.split(':')[0]+' ↗'
 let timer
 function toggle(on){
  clearTimeout(timer)
  box.classList.toggle('revealed',on)
  btn.setAttribute('aria-expanded',on)
 }
 btn.onpointerenter=e=>{if(e.pointerType==='mouse')toggle(true)}
 btn.onclick=()=>toggle(true)
 box.onpointerenter=()=>clearTimeout(timer)
 box.onpointerleave=e=>{if(e.pointerType==='mouse'&&!box.matches(':has(:focus-visible)'))timer=setTimeout(()=>toggle(false),400)}
 box.onfocusin=()=>toggle(true)
 box.onfocusout=e=>{if(!box.contains(e.relatedTarget))toggle(false)}
 box.onkeydown=e=>{if(e.key==='Escape'){btn.focus();toggle(false)}}
 document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))toggle(false)})
 new MutationObserver(()=>toggle(false)).observe(document.body,{attributes:true,attributeFilter:['class']})
}
})()
