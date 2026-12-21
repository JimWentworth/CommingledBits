;(()=>{
const race=document.querySelector('#timeView'),sign=document.createElement('button')
sign.id='cinemaSign';sign.hidden=true
sign.innerHTML='<span>CINEMA <b>27</b></span>'
for(let i=0;i<34;i++){
 const bulb=document.createElement('i')
 const n=i%17
 const x=n<12?100*n/12:100,y=n<12?0:100*(n-12)/5
 bulb.style.cssText='left:'+(i<17?x:100-x)+'%;top:'+(i<17?y:100-y)+'%;animation-delay:-'+(i%4)*.32+'s'
 sign.append(bulb)
}
sign.setAttribute('aria-label','Turn right into Cinema 27')
function clearMarker(){
 sign.hidden=true
 sign.remove()
 leave()
}
race.addEventListener('close',()=>{if(!race.open)clearMarker()})
let held=false,release,restore,opening=false
window.cinemaMarker=(p,last)=>{
 const age=(p+7)%10
 const visible=document.body.classList.contains('corsa')&&age<4&&p<last-.4
 if(!visible){
  if(sign.parentNode)clearMarker()
  return
 }
 if(!held){
  const w=race.clientWidth,h=race.clientHeight,z=1+.46*p/Math.max(last,1)
  const scale=Math.max(w/1672,h/941)
  const x=.48*w+z*(.02*w+466*scale)
  const y=.57*h+z*(-.07*h-242*scale)
  const size=Math.max(108,Math.min(215,scale*z*230))
  sign.style.width=size+'px'
  sign.style.fontSize=size*.134+'px'
  sign.style.left=Math.min(x,w-size*.6)+'px'
  sign.style.top=Math.max(size*.34,y)+'px'
  sign.style.transform='translate(-50%,-50%) rotate(-4deg)'
  if(!sign.parentNode)race.append(sign)
  sign.hidden=false
 }
}
sign.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")e.stopPropagation()})
function hold(){
 if(race.open&&!held&&!sign.hidden&&!opening){held=true;release=window.cinemaPitStop()}
}
function leave(){
 if(!held)return
 held=false
 if(!opening)release()
}
sign.onpointerenter=hold;sign.onpointerleave=leave;sign.onfocus=hold;sign.onblur=leave
const cinema=document.createElement('dialog')
cinema.id='cinema27';cinema.setAttribute('aria-label','Cinema 27 · Drive-in')
cinema.innerHTML=`<div class="lot"><div class="projector"></div><button class="exit27" aria-label="Resume race"></button></div>
<div class="radio27"><button class="dial27" title="Turn to next screening" aria-label="Next screening"></button>
<div class="tuner27"><small>CINEMA 27　 •　 TOSCANA</small><div class="strip27" role="group" aria-label="Choose a screening"></div>
<div><button class="back27" aria-label="Previous screening">◀</button><button autofocus class="play27">Play</button><button class="next27" aria-label="Next screening">▶</button><a target="_blank" rel="noopener noreferrer">Open ↗</a></div></div>
<button class="sound27" aria-label="Toggle narration">♫</button></div>`
document.body.append(cinema)
const q=s=>cinema.querySelector(s),screen=q('.projector'),tuner=q('.strip27'),play=q('.play27'),sound=q('.sound27'),dial=q('.dial27'),a=q('a')
const program=[{category:'The main feature',title:'Sizzle Reel'},
 ...['GXCkyTAIIkU','yZmd-a1a8gM','xdBAD8WeNK0'].map((id,i)=>({
  category:'YouTube • 0'+(i+1),title:['Darkroom to Deepfake','Doors of Perception','From Synapse to Synthetic Logic'][i],id,
  url:'https://www.youtube.com/watch?v='+id
 }))]
const tiles=program.map((f,i)=>{
 const tile=document.createElement('button')
 const img=document.createElement('img')
 img.alt=''
 img.src=i?'cinema27/'+f.id+'.jpg':'previews/'+window.cinemaReel[0][0][2]
 tile.title=f.title
 tile.setAttribute('aria-label',f.title)
 tile.onclick=()=>choose(i)
 tile.append(img);tuner.append(tile)
 return tile
})
const audio=new Audio(),reel=window.cinemaReel
let index=0,scene=0,timer,playing=false,turn
function stop(){
 cinema.classList.remove("counting")
 clearTimeout(timer);audio.pause();audio.onended=null;playing=false;play.textContent='Play'
}
function card(item,caption,title){
 screen.innerHTML='<img alt=""><section><small></small><h2></h2></section>'
 screen.querySelector('img').src='previews/'+item[2]
 screen.querySelector('small').textContent=caption
 screen.querySelector('h2').textContent=title
 a.href=item[1]
}
const stops=[
 ['future','Jetson Home','sky'],['bridge','Space','meridian'],['stone','Stone Age','valley'],
 ['corsa','Raceway','fiat27'],['ocean:future','Undersea','bathys'],['jungle:future','Jungle','jeep']]
window.previewRoad=roadMap
function roadMap(){window.folioStamp('road');
 scene=0;audio.removeAttribute('src');audio.load()
 play.textContent='Replay';sound.hidden=true;a.hidden=true
 q('.tuner27 small').textContent='27　/　End of reel'
 screen.innerHTML=`<div class="roadMap27"><h2>Where to next?</h2>
 <div class="roads27"><svg aria-hidden="true" viewBox="0 0 300 200" preserveAspectRatio="none"><path d="M50 40 Q100 4 150 40 T250 40 C312 47 302 130 250 140 Q200 106 150 140 T50 140 C-8 130 0 54 50 40Z"/></svg></div></div>`
 const roads=q('.roads27')
 for(const [target,label,img] of stops){
  const pin=document.createElement('button')
  pin.innerHTML='<div class="stamp27"></div><span></span>'
  pin.querySelector(".stamp27").style.backgroundImage='url('+img+'.webp)'
  pin.querySelector('span').textContent=label
  pin.onclick=()=>{
   restore=null;cinema.close();race.close()
   window.cinemaDestination(target)
   document.querySelector('header .logo').focus({preventScroll:true})
  }
  roads.append(pin)
 }
 roads.querySelector('button').focus({preventScroll:true})
}
function feature(n){
 if(index!==0||!cinema.open)return
 stop()
 if(n>=reel.length){roadMap();return}
 a.hidden=false;sound.hidden=false
 scene=n
 const [item,category,title,,,clip]=reel[n]
 card(item,category,title)
 audio.src='reel/'+clip+'.mp3'
 audio.onended=()=>{if(playing)feature(scene+1)}
 resume()
}
function resume(){
 playing=true;play.textContent='Pause'
 audio.play().catch(()=>{if(playing&&index===0)timer=setTimeout(()=>feature(scene+1),12500)})
}
const reviewed=new Set()
let fromRadar=false
function choose(n,auto=false){
 stop();a.hidden=false;scene=0;audio.removeAttribute('src');audio.load()
 index=(n+program.length)%program.length
 tiles.forEach((tile,i)=>tile.setAttribute('aria-pressed',String(index===i)))
 dial.style.transform='rotate('+index*360/program.length+'deg)'
 sound.hidden=index!==0
 const f=program[index]
 q('.tuner27 small').textContent=f.title
 if(!index){
  if(auto)feature(0)
  else card(reel[0][0],'Cinema 27 presents','Sizzle Reel')
 }else{
  screen.innerHTML='<img alt=""><section><small></small><h2></h2></section>'
  const img=screen.querySelector('img')
  img.onerror=()=>{img.onerror=null;img.src='cinema27/'+f.id+'.jpg'}
  img.src='https://i.ytimg.com/vi/'+f.id+'/hqdefault.jpg'
  screen.querySelector('small').textContent=f.category
  screen.querySelector('h2').textContent=f.title
  a.href=f.url
  if(!fromRadar&&cinema.open){
   reviewed.add(index)
   if(reviewed.size===program.length-1)window.radarDiscovery?.('driveKey')
  }
 }
}
play.onclick=()=>{
 if(!index){if(playing)stop();else if(audio.hasAttribute('src')&&!audio.ended)resume();else feature(0);return}
 if(screen.querySelector('iframe')){choose(index);return}
 const f=program[index],frame=document.createElement('iframe')
 frame.title=f.title;frame.allow='fullscreen; autoplay; picture-in-picture; encrypted-media'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src='https://www.youtube-nocookie.com/embed/'+f.id+'?playsinline=1&rel=0&autoplay=1'+(quiet?'&mute=1':'')
 screen.replaceChildren(frame);play.textContent='Back'
 window.radarDiscovery?.("radarProjector")
}
sound.onclick=()=>{audio.muted=!audio.muted;sound.textContent=audio.muted?'×':'♫'}

dial.onclick=q('.next27').onclick=()=>choose(index+1)
q('.back27').onclick=()=>choose(index-1)
dial.onwheel=e=>{e.preventDefault();choose(index+Math.sign(e.deltaY))}
dial.onpointerdown=e=>{
 dial.setPointerCapture(e.pointerId)
 const b=dial.getBoundingClientRect()
 const angle=p=>Math.atan2(p.clientY-b.top-b.height/2,p.clientX-b.left-b.width/2)
 let prev=angle(e),sum=0,drag=false
 dial.onpointermove=p=>{
  const diff=angle(p)-prev;prev=angle(p)
  sum+=Math.atan2(Math.sin(diff),Math.cos(diff))
  if(Math.abs(sum)>.71){choose(index+Math.sign(sum));sum=0;drag=true}
 }
 dial.onlostpointercapture=()=>{dial.onpointermove=null;if(drag){dial.onclick=null;setTimeout(()=>dial.onclick=q('.next27').onclick,250)}}
}
q('.exit27').onclick=()=>cinema.close()
cinema.onkeydown=e=>{
 e.stopPropagation()
 if(e.target.closest(".roads27"))return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(index+(e.key==='ArrowRight'?1:-1));if(tuner.contains(e.target))tiles[index].focus()}
}
cinema.onclose=()=>{
 reviewed.clear();fromRadar=false
 stop();screen.replaceChildren();turn?.cancel();opening=false;held=false
 if(race.open)race.querySelector("#flyNow").focus({preventScroll:true})
 restore?.()
}
race.addEventListener('close',()=>{if(cinema.open)cinema.close()})
window.garageCinema=(radar=false)=>{
 if(opening||cinema.open||race.open)return
 restore=null;opening=true;audio.muted=quiet;sound.textContent=quiet?"×":"♫"
 fromRadar=radar===true
 q(".exit27").setAttribute("aria-label",fromRadar?"Return to Artifact Radar":"Return to Edicola 27");cinema.showModal();window.recordRoom?.('driveKey');choose(0)
 return cinema
}
sign.onclick=()=>{
 q(".exit27").setAttribute("aria-label","Resume race")
 if(opening)return
 opening=true;restore=held?release:window.cinemaPitStop()
 const still=quiet||matchMedia('(prefers-reduced-motion:reduce)').matches
 if(!still)turn=race.animate([{transform:'none'},{transform:'scale(1.32) translateX(-11%) rotate(-6deg)',filter:'brightness(.28) blur(4px)'}],{duration:680,fill:'forwards',easing:'ease-in'})
 timer=setTimeout(()=>{
  if(!race.open){opening=false;turn?.cancel();return}
  audio.muted=quiet;sound.textContent=quiet?'×':'♫'
  cinema.showModal();window.recordRoom?.('driveKey');turn?.cancel()
  if(still){choose(0);return}
  cinema.animate([{opacity:0},{opacity:1}],650)
  q('.lot').animate([{transform:'translateX(-8%) scale(1.22) rotate(3deg)'},{transform:'none'}],{duration:1150,easing:'ease-out'})
  choose(0)
  cinema.classList.add("counting")
  let count=5
  function leader(){
   if(!cinema.open)return
   if(!count){choose(0,true);return}
   screen.innerHTML='<div class="leader27">'+count--+'</div>'
   timer=setTimeout(leader,520)
  }
  leader()
 },still?0:650)
}
})()
