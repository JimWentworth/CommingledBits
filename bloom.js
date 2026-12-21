;(()=>{
 const wind=document.querySelector('.wind'),sky=wind.querySelector('.sky')
 const item=journalFlight.find(a=>a[0]==='From Impulse to Idea')
 if(!item)return
 const plant=document.createElement('div')
 plant.id='valleyBloom'
 plant.innerHTML=`<button type="button" aria-label="Reveal a hidden bloom" aria-expanded="false"></button><div class="bloomReach">
 <svg viewBox="0 0 150 160" aria-hidden="true"><path d="M10 156 Q85 122 54 82 Q46 54 100 12" fill="none" stroke="#284425" stroke-width="10" stroke-linecap="round"/><path d="M10 156 Q85 122 54 82 Q46 54 100 12" fill="none" stroke="#b7bf40" stroke-width="4"/>
 <path d="M56 115 Q10 119 6 63 Q50 70 56 115M56 103 Q89 60 136 90 Q105 128 56 103" fill="#477d32" stroke="#1e4926" stroke-width="2"/><path d="M11 71 Q33 80 55 115M57 103 Q93 92 125 92" fill="none" stroke="#ccd54d" stroke-width="3"/></svg>
 <a target="_blank" rel="noopener"><span class="petalRing" aria-hidden="true"></span><img alt=""><strong></strong></a></div>`
 wind.append(plant)
 const seed=plant.querySelector('button'),gem=plant.querySelector('a'),ring=gem.firstElementChild
 gem.href=item[1];gem.setAttribute('aria-label','Open '+item[0]+' in a new tab')
 gem.querySelector('img').src='previews/'+item[2]
 gem.querySelector('strong').textContent=item[0]+' ↗'
 for(let i=0;i<16;i++){const p=document.createElement('i');p.style.setProperty('--angle',i*22.5+'deg');ring.append(p)}
 let timer
 function reveal(){clearTimeout(timer);plant.classList.add('sprout');seed.setAttribute('aria-expanded','true')}
 function shut(){clearTimeout(timer);plant.classList.remove('sprout');seed.setAttribute('aria-expanded','false')}
 function place(){
  const s=sky.getBoundingClientRect(),w=wind.getBoundingClientRect(),phone=innerWidth<=620,tablet=innerWidth<=900
  const scale=phone?s.height*.66/724:tablet?s.height/724:Math.max(s.width/2172,s.height/724)
  const x=s.left-w.left+(s.width-2172*scale)*(phone?.84:tablet?.65:.5)+762*scale
  const y=s.top-w.top+(s.height-724*scale)*(phone?1:.5)+484*scale
  plant.style.left=Math.max(35,x)+'px';plant.style.top=y+'px'
  plant.style.fontSize=Math.min(1.25,Math.max(.63,scale))+'px'
  plant.classList.toggle('edge',x<28)
 }
 new ResizeObserver(place).observe(sky)
 window.addEventListener('resize',place)
 new MutationObserver(()=>{shut();place()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 seed.onpointerenter=e=>{if(e.pointerType!=='touch')reveal()}
 seed.onclick=reveal
 plant.onpointerenter=()=>clearTimeout(timer)
 plant.onpointerleave=e=>{if(e.pointerType!=='touch'&&!plant.matches(':focus-visible, :has(:focus-visible)'))timer=setTimeout(shut,350)}
 plant.onfocusin=reveal
 plant.onfocusout=e=>{if(!plant.contains(e.relatedTarget))shut()}
 plant.onkeydown=e=>{if(e.key==='Escape'){seed.focus();shut()}}
 document.addEventListener('pointerdown',e=>{if(!plant.contains(e.target))shut()})
 place()
})()
