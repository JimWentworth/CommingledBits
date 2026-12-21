;(()=>{
const host=document.createElement('section')
host.id='canopyTV'
host.setAttribute('aria-label','Jungle Radio')
document.querySelector('#drift').after(host)
const root=host.attachShadow({mode:'open'})
root.innerHTML=`<link rel="stylesheet" href="canopytv.css">
<div class="jtv"><div class="set"><div class="perch" aria-hidden="true"></div>
<div class="mug" aria-hidden="true"><svg viewBox="0 0 380 393" preserveAspectRatio="xMidYMax meet">
<defs><radialGradient id="honey"><stop stop-color="#fffde0"/><stop offset=".72" stop-color="#ffdf86"/><stop offset="1" stop-color="#b5651d"/></radialGradient></defs>
<g class="smile"><path d="M144 258 Q196 289 246 257 Q240 309 193 305 Q150 301 144 258" fill="#321608" stroke="#f4d184" stroke-width="5"/>
<path d="M152 267 Q197 289 239 267 Q219 303 173 287Z" fill="#ffedbc"/>
<path d="M175 275L178 289M196 278V293M218 275L215 289" stroke="#805237" stroke-width="3"/>
<path d="M171 295Q195 284 219 295Q194 308 171 295" fill="#c55230"/></g>
<g class="eyes">
<g id="bright"><path d="M128 231Q151 187 177 234Q153 247 128 231" fill="url(#honey)" stroke="#073b37" stroke-width="4"/>
<circle cx="159" cy="226" r="11" fill="#142425"/><circle cx="156" cy="221" r="4" fill="#fff"/></g>
<use href="#bright" transform="translate(390 0) scale(-1 1)"/></g></svg></div>
<button id="aerial" aria-label="Adjust antenna" title="Adjust antenna"><i></i><i></i></button>
<div class="box"><div class="glass"><div id="screen"></div><canvas width="230" height="130"></canvas></div>
<div class="panel">
<h2>Jungle Radio</h2><small>CANOPY 04</small>
<div class="tune"><button id="prev" aria-label="Previous channel">◀︎</button><output aria-live="polite"></output><button id="next" aria-label="Next channel">▶︎</button></div>
<div class="dials">
<label><button id="dial" title="Click or drag to tune" aria-label="Channel selector"></button>Channel</label>
<label><button id="vol" role="slider" aria-label="Tuning static volume" aria-valuemin="0" aria-valuemax="100" title="Drag to adjust tuning static"></button>Volume</label>
</div>
<div class="speaker"></div><button id="power" aria-pressed="true">⏻ Power</button>
</div></div></div>
<div class="guide"></div></div>`
const q=s=>root.querySelector(s),screen=q('#screen'),canvas=q('canvas'),ctx=canvas.getContext('2d')
const episodes=[
 [
  "79I5rpPQl3AhyzySUJQ1OC",
  "Cultural and Contextual Influences on Visual Meaning"
 ],
 [
  "5QqQ9ExledsAOJ2HKXPGF2",
  "The Triadic Model of Signs"
 ],
 [
  "324oSONo65ZPyCnFSBMECw",
  "Denotation vs. Connotation: Layers of Meaning"
 ],
 [
  "3PE1e4R6IadWUKAKe5grn4",
  "Layers of Meaning in Advertising"
 ],
 [
  "3sU3AmlmlAdYRxLXSqKlU1",
  "Langue and Parole"
 ],
 [
  "5YZ0J3LTMB5AWFFcVNniGM",
  "The Subjective Nature of Visual Experience"
 ],
 [
  "5HkwuHQZSJlnyIPUrQ4i2w",
  "Visual Literacy: Reading and Writing with Images"
 ],
 [
  "4JWVbxQkRfuuXffeW3NEnQ",
  "Beyond the Sign – Reading Visual Narratives and Power"
 ],
 [
  "5KPUWtmKPYnxRLuB4iGeQD",
  "How We See: The Process of Visual Perception"
 ],
 [
  "2QFLzYKhLSxbWryOibLwun",
  "Week One Introduction"
 ],
 [
  "3x82YhL01u7HNGKWiCSa2f",
  "Week Two Introduction"
 ]
]
window.radioEpisodes=episodes
const channels=episodes.map(([id,title],i)=>[String(i+2).padStart(2,'0'),title,'episode/'+id])
const hidden=channels.length
channels.push(['13','Pirate Radio','show/3hExD1YThlTJTtjlj4obmn'])
let on=true,channel=0,secret=false,volume=.45,ac,frame
function stop(){screen.replaceChildren();cancelAnimationFrame(frame);canvas.hidden=true}
function noise(){
 if(quiet)return
 const t=performance.now()
 function paint(){
  const im=ctx.createImageData(canvas.width,canvas.height),d=new Uint32Array(im.data.buffer)
  for(let i=0;i<d.length;i++)d[i]=0xff000000+0x010101*Math.floor(Math.random()*235)
  ctx.putImageData(im,0,0)
  canvas.hidden=performance.now()-t>260
  if(!canvas.hidden)frame=requestAnimationFrame(paint)
 }
 paint()
 if(!window.AudioContext||!volume)return
 try{
 ac??=new AudioContext();ac.resume().catch(()=>{})
 const buf=ac.createBuffer(1,Math.floor(ac.sampleRate*.16),ac.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const src=ac.createBufferSource(),g=ac.createGain()
 src.buffer=buf;src.connect(g);g.connect(ac.destination)
 g.gain.setValueAtTime(.12*volume,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.16);src.start()
 }catch{}
}
function link(url,name){
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=name+' ↗';return a
}
function embed(src,title){
 const f=document.createElement('iframe')
 f.title=title;f.allow='encrypted-media; fullscreen; picture-in-picture';f.src=src;f.allowFullscreen=true
 screen.append(f)
}
function podcast(path,title){
 const row=document.createElement('div')
 row.className='strip'
 const name=document.createElement('b')
 name.textContent=title
 row.append(name,link('https://open.spotify.com/'+path,'Open in Spotify'))
 screen.append(row)
 embed('https://open.spotify.com/embed/'+path+'?theme=0',title+' on Spotify')
}
function tune(i,sound=true){window.folioStamp(i===hidden?'secret':'radio');
 stop();channel=i;on=true
 const [num,title,id]=channels[i]
 q('.box').classList.remove('off')
 q('#power').setAttribute('aria-pressed','true')
 q('output').textContent=num;q('#dial').style.rotate=(-125+i*23)+'deg'
 q('.box').classList.toggle('pirate',i===hidden)
 q('.mug').classList.toggle('awake',i===hidden)
 root.querySelectorAll('.guide button').forEach((b,j)=>{b.hidden=j===hidden&&!secret;b.setAttribute('aria-pressed',i===j)})
 podcast(id,title)
 if(sound)noise()
}
function step(d){const total=secret?channels.length:hidden;tune((channel+d+total)%total)}
channels.forEach(([n,name],i)=>{
 const b=document.createElement('button');b.textContent=n;b.title=name;b.setAttribute('aria-label',n+' · '+name);b.onclick=()=>tune(i);q('.guide').append(b)
})
q('#power').onclick=()=>{
 if(!on)return tune(channel)
 on=false;q('.mug').classList.remove('awake');stop();q('.box').classList.add('off');q('output').textContent='– –';q('#power').setAttribute('aria-pressed','false')
}
q('#next').onclick=()=>step(1);q('#prev').onclick=()=>step(-1)
q('#aerial').onclick=()=>{secret=true;q('#aerial').classList.toggle('angled');tune(hidden)}
let signalTimer
function setVol(v){
 clearTimeout(signalTimer)
 if(Math.round(v)===13&&on&&channel!==hidden){
  signalTimer=setTimeout(()=>{
   if(!on||volume!==.13||!host.offsetWidth||channel===hidden)return
   secret=true;tune(hidden)
  },350)
 }
 volume=Math.max(0,Math.min(100,Math.round(v)))/100
 q('#vol').style.rotate=(volume*260-130)+'deg'
 q('#vol').setAttribute('aria-valuenow',Math.round(volume*100))
 q('#vol').parentNode.lastChild.textContent='FX '+Math.round(volume*100)
}
function dial(b,adjust,click){
 let origin=null,moved=false
 b.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;origin=e.clientX-e.clientY;moved=false;b.setPointerCapture(e.pointerId)}
 b.onpointermove=e=>{
 if(origin===null)return
 const d=e.clientX-e.clientY-origin
 if(Math.abs(d)>=(b.id==='dial'?27:2)){
  const ticks=b.id==='dial'?d:Math.trunc(d/2)
  adjust(ticks);origin+=b.id==='dial'?d:ticks*2;moved=true
 }
 }
 b.onpointercancel=b.onlostpointercapture=()=>origin=null
 b.onclick=e=>{if(!e.detail||!moved)click()}
 b.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault();e.stopPropagation();adjust(['ArrowUp','ArrowRight'].includes(e.key)?1:-1)
 }
}
dial(q('#dial'),d=>step(Math.sign(d)),()=>step(1))
dial(q('#vol'),d=>setVol(volume*100+d),()=>setVol(volume>=1?0:volume>=.1&&volume<.13?13:Math.min(100,Math.round(volume*100)+10)))
setVol(45)
const guide=q('.guide')
guide.prepend(link('https://open.spotify.com/show/3V4uI3Xdr1rDYwGzJ9HXoq','Visual Communication'))
function sync(){
 if(!host.offsetWidth){if(screen.childElementCount)stop()}
 else if(on&&!screen.childElementCount)tune(channel,false)
}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
new ResizeObserver(sync).observe(host)
sync()
})()
