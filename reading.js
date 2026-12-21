(()=>{
const v=Number(new URLSearchParams(location.search).get('v')),data=volumes[v-2]||volumes[0]
const [number,title,author,work,question]=data
const $=id=>document.querySelector(id),main=$('main'),world=$('#world'),pic=$('#photo'),fx=$('#effects'),note=$('#note'),opening=$('#interlude'),back=$('#ribbon'),c=$('canvas').getContext('2d')
const quiet=location.hash==='#quiet'||matchMedia('(prefers-reduced-motion:reduce)').matches
document.title=title+' · '+author
back.textContent=number
opening.innerHTML='<small>'+author+'</small><h1>'+title+'</h1><em>'+work+'</em><p>'+question+'</p>'
let nt,delay
function say(s,ms=6000){clearTimeout(nt);note.textContent=s;note.style.opacity=s?1:0;nt=setTimeout(()=>note.style.opacity=0,ms)}
function home(){location.replace('rotunda.html'+location.hash)}
back.onclick=home
back.onmouseenter=()=>opening.style.opacity=1
back.onmouseleave=()=>opening.style.opacity=0
window.addEventListener('keydown',e=>{if(e.key==='Escape')home()})
function place(el,x,y,w,h){el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';return el}
function hot(label,x,y,w,h,fn){
 const b=place(document.createElement('button'),x,y,w,h);b.className='hot';b.setAttribute('aria-label',label);b.onclick=fn;main.insertBefore(b,opening);return b
}
function layer(x,y,w,h){const el=place(document.createElement('div'),x,y,w,h);fx.append(el);return el}
function animate(el,frames,time=900){if(!quiet)return el.animate(frames,{duration:time,easing:'ease-in-out'})}
function loop(draw){function step(t){draw(t/1000);if(!quiet)requestAnimationFrame(step)}step(0)}
function gallery(){
 let count=0
 const positions=[1,-1,2,-2].map(i=>[i,0])
 for(let y of [-1,1])for(let x of [0,1,-1,2,-2])positions.push([x,y])
 function print(){
  if(count===positions.length){fx.replaceChildren();count=0;say('One print remains. What can its surface tell you about where it has been?');return}
  animate(world,[{filter:'brightness(1.35)'},{filter:'none'}],380)
  for(let i=0,n=count?Math.min(4,positions.length-count):2;i<n;i++){
   const [x,y]=positions[count++],copy=layer(43.2+x*15.3,26.3+y*23.5,14,22)
   copy.style.background='url('+pic.src+') 50.23% 33.72% / 714.286% 454.545%'
   copy.style.boxShadow='0 .6cqw .85cqw #030503b0'
   animate(copy,[{opacity:0,transform:'translateY(1cqw)'},{opacity:1,transform:'none'}],700+150*i)
  }
  say(count===14?'Fifteen images share a wall. Which one carries a history?':'The press can repeat the image. Can it repeat your first encounter?')
 }
 hot('Turn the printing press',0,49,23,39,print)
 hot('Examine the original photograph',43,26,14,22,()=>{animate(world,[{transform:'scale(1)'},{transform:'scale(2.4) translateY(6%)',offset:.35},{transform:'scale(2.4) translateY(6%)',offset:.75},{transform:'scale(1)'}],4400);say('Think of a photograph you have held. Would a perfect copy carry the same weight?')})
}
function hotel(){
 let depth=0
 const mirror=layer(41.9,24.6,16.4,34)
 mirror.style.overflow='hidden'
 function ring(){
  depth=(depth+1)%4
  const msg=['The desert is back. Did you ever leave the lobby?','A second lobby occupies the view. Where was the first?','The copy now supplies the view for another copy.','The landscape is gone. The hotel still promises a view.']
  mirror.replaceChildren()
  let parent=mirror
  for(let i=0;i<depth;i++){
   const child=document.createElement('div')
   child.style.cssText='position:absolute;inset:0;background:center / auto 100% url('+pic.src+');overflow:hidden;filter:hue-rotate('+depth*12+'deg)'
   parent.append(child)
   const next=place(document.createElement('div'),33,24.6,34,34);next.style.position='absolute';child.append(next);parent=next
  }
  if(depth===3)parent.style.background='#080502'
  animate(mirror,[{opacity:0},{opacity:1}])
  say(msg[depth])
 }
 hot('Ring the service bell',77,57,22,31,ring)
 hot('Walk through the doorway',41,23,18,37,async()=>{
  world.style.transformOrigin='50% 42%'
  if(!quiet)await animate(world,[{transform:'scale(1)'},{transform:'scale(5.9)',opacity:.08}],1150).finished
  ring();animate(world,[{opacity:0},{opacity:1}])
 })
 const glint=layer(45,59,10,38);glint.style.background='linear-gradient(90deg,transparent,#fc993446,transparent)'
 if(!quiet)glint.animate([{opacity:.2},{opacity:.84}],{duration:4200,iterations:Infinity,direction:'alternate'})
}
function festival(){
 let known=false,away=false
 const shadow=layer(0,0,100,100)
 shadow.style.background='radial-gradient(ellipse at 26% 78%,#171009aa,#090704f9 68%)'
 shadow.style.transition='opacity 1.5s';shadow.style.opacity=0
 const door=layer(0,57,49,43)
 door.style.clipPath='polygon(0 6%,55% 0,100% 64%,21% 100%)'
 door.style.background='repeating-linear-gradient(168deg,#211609 0,#080604 4%,#070502 9%)'
 door.style.opacity=0;door.style.transition='opacity .8s'
 function close(){shadow.style.opacity=door.style.opacity=0}
 hot('Lift the iron ring',2,61,39,31,()=>{
  if(away)return
  if(+door.style.opacity){close();say('The music carries on overhead.');return}
  known=true;shadow.style.opacity=door.style.opacity=1
  say('A child lives here in misery. The city’s happiness depends on keeping the child here.',15000)
 })
 hot('Look toward the festival',15,17,46,40,()=>{
  if(away)return
  close();say(known?'You know what the celebration costs. What changes when you stay?':'Imagine a city where everyone is happy. What would it take to convince you?')
 })
 hot('Follow the mountain path',79,16,21,55,()=>{
  if(away){away=false;world.style.transform='';world.style.filter='';say('');return}
  close();away=true;world.style.transformOrigin='94% 43%';world.style.transform='scale(4.8)';world.style.filter='brightness(.52)'
  say(known?'You walk away. What happens to the child?':'The road climbs beyond the sound of the procession.',12000)
 })
 loop(t=>{c.clearRect(0,0,1672,941);if(away||+door.style.opacity)return
 for(let i=0;i<26;i++){
  let y=(i*37+t*24)%490;c.fillStyle='rgba(255,218,153,'+(.48*Math.sin(y/490*Math.PI))+')'
  c.fillRect(265+i*25+55*Math.sin(i+t*.54),y+50,3,2)
 }})
}
function mill(){
 let on=true
 const glow=layer(20,70,9,13)
 glow.style.background='radial-gradient(#ff562699,transparent 68%)'
 const stop=hot('Stop the machinery',18,67,12,18,()=>{
  on=!on;stop.ariaLabel=on?'Stop the machinery':'Restart the machinery'
  pic.style.filter=on?'':'brightness(.63) saturate(.58)'
  say(on?'The machine remembers the motions. Who remembers the machinist?':'The tape holds Rudy’s movements. The empty stool marks where he once worked.')
 })
 hot('Inspect the recorded movements',5,7,29,37,()=>say('An engineer recorded the motions of a skilled machinist. Now his hands can be absent from every shift.'))
 hot('Examine the gloves',39,55,22,38,()=>say('If you could keep one part of the work for yourself, what would you keep?'))
 let phase=0,last=0
 loop(t=>{
  c.clearRect(0,0,1672,941)
  if(on)phase+=Math.min(.1,t-last);last=t
  glow.style.opacity=on?.74+.24*Math.sin(t*4):.15
  for(const [x,y,w,h,rate] of [[69,75,38,49,1.1],[140,87,26,39,1.37]]){
   c.save();c.scale(1672/500,941/281);c.translate(x,y);c.transform(w,6,0,h,0,0);c.beginPath();c.arc(0,0,.98,0,Math.PI*2);c.clip()
   c.rotate(phase*rate);c.transform(1/w,-6/w/h,0,1/h,0,0);c.drawImage(pic,-x,-y,500,281);c.restore()
  }
  if(!on)return
  for(let j=0;j<48;j++){
   const u=(j*.618+t*(1.2+j%7*.12))%1,x=1288-u*(j%5*57-48),y=395-150*u*(j%8)/8+245*u*u
   c.fillStyle='rgba(255,197,89,'+(1-u)+')';c.fillRect(x,y,2,5)
  }
 })
}
function study(){
 let timer,focus
 const items=[
 ['Look closely at the flowers',49,46,'How long did you look before you named the flower?'],
 ['Examine the folds of silk',88,68,'Follow the light through a single fold. Where does blue end?'],
 ['Look into the garden',15,30,'What slips past your attention as you cross a threshold?'],
 ['Study the typewriter',22,72,'Which details disappear when experience becomes language?']]
 for(const [label,x,y,text] of items){
  function inspect(){
   clearTimeout(timer)
   if(focus===x){reset();return}
   focus=x;world.style.transformOrigin=x+'% '+y+'%'
   world.style.transform='scale(2.35)';pic.style.filter='saturate(1.65) contrast(1.1) brightness(1.08)'
   say(text);timer=setTimeout(reset,8500)
  }
  const b=hot(label,x-11,y-18,22,36,inspect)
  b.onpointerenter=e=>{if(e.pointerType==='mouse'&&!focus)timer=setTimeout(inspect,1250)}
  b.onpointerleave=()=>{if(!focus)clearTimeout(timer)}
 }
 function reset(){focus=null;world.style.transform='';pic.style.filter='';say('')}
 loop(t=>{c.clearRect(0,0,1672,941)
 for(let i=0;i<65;i++){
  const x=200+19*i+24*Math.sin(t*.3+i),y=50+(i*117+t*9)%640
  c.fillStyle='rgba(255,241,175,'+(.34+.29*Math.sin(t+i))+')';c.beginPath();c.arc(x,y,1+i%3*.5,0,7);c.fill()
 }})
}
pic.onload=()=>{
 ;[mill,gallery,hotel,festival,study][volumes.indexOf(data)]()
 delay=setTimeout(()=>opening.style.opacity=0,3200)
}
main.addEventListener('pointerdown',()=>{clearTimeout(delay);opening.style.opacity=0})
pic.alt=title
pic.src='volume'+(volumes.indexOf(data)+2)+'.webp'
})()
