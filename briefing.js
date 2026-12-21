const brief=(()=>{
const lines=[
 ['Flight briefing',"Explorer, here is your status update. No human needed here."],
 ['Student AI guide',"Your student guide now has short videos and transcripts. A student can follow the bike shop example from a first idea to a career question.",'https://docs.google.com/document/d/18ASTI62c1ncrqlHR8fi2vg7O6MiB0DKs/edit','Read the guide'],
 ['Learning with AI',"You turned the debate over learning with AI into a video. Viewers can track the rounds and see the evidence as each side makes its case."],
 ['OLLI course accepted',"And your spring course, Making Sense of AI, got the green light. The master slides are ready for a first pass."],
 null,
 ['Test the toolkit',"Give the toolkit a test drive. Can a colleague adapt the example without calling you for directions?",'https://jimwentworth.github.io/AI-Fluency-Toolkit/','Open the toolkit'],
 ['Confirm OLLI details',"And before you print those spring dates, confirm the classroom and time."],
 ['Transmission complete',"That’s your briefing, Explorer. I’ll keep an eye on traffic. You keep an eye on the robots."]
]
const storage='jetson-tasks-20261215',done=new Set(),player=new Audio(),ctx=signalGraph.getContext('2d')
try{JSON.parse(localStorage.getItem(storage)||'[]').forEach(i=>done.add(i))}catch{}
const dial=document.getElementById('rateKnob')
let pace=1
function changeRate(value){
 pace=Math.min(2,Math.max(.75,Math.round(value*20)/20))
 player.preservesPitch=true
 player.defaultPlaybackRate=pace
 player.playbackRate=pace
 const label=pace.toFixed(2)+'×'
 dial.setAttribute('aria-valuenow',pace)
 dial.setAttribute('aria-valuetext',label+' normal speed')
 dial.style.setProperty('--needle',(-135+216*(pace-.75))+'deg')
 speedValue.textContent=label
 slower.disabled=pace<=.75;faster.disabled=pace>=2
 try{localStorage.jetsonRate=String(pace)}catch{}
}
try{const saved=Number(localStorage.jetsonRate);if(Number.isFinite(saved)&&saved>=.75&&saved<=2)pace=saved}catch{}
changeRate(pace)
slower.onclick=()=>changeRate(pace-.05)
faster.onclick=()=>changeRate(pace+.05)
normalRate.onclick=dial.ondblclick=()=>changeRate(1)
function rotate(e){
 const rect=dial.getBoundingClientRect(),x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2
 if(Math.hypot(x,y)<5)return
 const angle=Math.atan2(x,-y)*180/Math.PI
 if(Math.abs(angle)>155)return
 changeRate(.75+(angle+135)/216)
}
dial.onpointerdown=e=>{dial.focus();dial.setPointerCapture(e.pointerId);rotate(e)}
dial.onpointermove=e=>{if(dial.hasPointerCapture(e.pointerId))rotate(e)}
dial.onkeydown=e=>{
 const rates={ArrowLeft:pace-.05,ArrowDown:pace-.05,ArrowUp:pace+.05,ArrowRight:pace+.05,Home:.75,End:2,Enter:1}
 if(Object.hasOwn(rates,e.key)){e.preventDefault();changeRate(rates[e.key])}
}
let current=0,frame=0,context,meter,buffer,playing=false,run=0
function paint(){
 ctx.clearRect(0,0,780,140)
 if(meter)meter.getByteFrequencyData(buffer)
 for(let j=0;j<89;j++){
 const k=Math.abs(44-j),power=playing&&meter?buffer[k+1]/255:0
 const height=3+power*power*128
 ctx.fillStyle=k<5?'#ffb981':'#61ffeb';ctx.shadowBlur=9;ctx.shadowColor=ctx.fillStyle
 ctx.fillRect(12+j*8.6,70-height/2,4.8,height)
 }
 elapsed.value=player.duration?player.currentTime/player.duration:0
 if(playing)frame=requestAnimationFrame(paint)
}
function stop(){
 run++;playing=false;player.pause();cancelAnimationFrame(frame);paint()
}
function next(){let i=current+1;while(i<=6&&(!lines[i]||done.has(i)))i++;return i}
function cue(i,audible){
 stop();current=i
 const [title,line,url,label]=lines[i]
 briefTitle.textContent=i===0?deckTerms().report+' briefing':title;spoken.textContent=line
 sourceLink.style.display=url?'inline-flex':'none';sourceLink.href=url||'';sourceLink.textContent=label+' ↗'
 report.querySelectorAll('[data-track]').forEach(b=>b.setAttribute('aria-current',Number(b.dataset.track)===i))
 skip.disabled=i===7;elapsed.value=0
 player.src='radio/'+i+'.mp3';player.playbackRate=pace
 airState.textContent=quiet?'Quiet mode · Read along':'Ready'
 toggleRadio.textContent=quiet?'Next':'Play'
 if(audible&&!quiet)play()
}
function play(){
 const token=++run
 if(!context&&window.AudioContext){
 try{context=new AudioContext();meter=context.createAnalyser();meter.fftSize=512;meter.smoothingTimeConstant=.68;buffer=new Uint8Array(meter.frequencyBinCount);context.createMediaElementSource(player).connect(meter);meter.connect(context.destination)}catch{meter=null}
 }
 context?.resume().catch(()=>{})
 player.play().then(()=>{
 if(token!==run)return
 playing=true;airState.textContent='On air · '+(current<4?deckTerms().report+' report':current<7?'Next up':'Sign-off');toggleRadio.textContent='Pause';cancelAnimationFrame(frame);paint()
 }).catch(()=>{if(token===run){airState.textContent='Audio unavailable';toggleRadio.textContent='Retry'}})
}
player.onended=()=>{if(!report.open)return;if(current<7)cue(next(),true);else{stop();elapsed.value=1;airState.textContent='Off air';toggleRadio.textContent='Replay'}}
toggleRadio.onclick=()=>{if(quiet){cue(current===7?0:next(),false);return}if(playing){stop();airState.textContent='Paused';toggleRadio.textContent='Resume'}else if(player.ended)cue(0,true);else play()}
rewind.onclick=()=>cue(0,true)
skip.onclick=()=>{if(current<7)cue(next(),true)}
for(let i=1;i<=6;i++){if(!lines[i])continue
 const row=document.createElement('div'),btn=document.createElement('button')
 btn.textContent=lines[i][0];btn.dataset.track=i;btn.onclick=()=>cue(i,true)
 if(i>3){
 const input=document.createElement('input');input.type='checkbox';input.checked=done.has(i);input.setAttribute('aria-label','Mark complete: '+lines[i][0])
 input.onchange=()=>{if(input.checked)done.add(i);else done.delete(i)
 try{localStorage.setItem(storage,JSON.stringify([...done]));saveNote.textContent='Saved on this device'}catch{saveNote.textContent='Saved for this session'}
 if(input.checked&&current===i)cue(next(),playing)}
 row.append(input)
 }
 row.append(btn);(i<4?successes:reminders).append(row)
}
report.addEventListener('close',stop)
document.addEventListener("DOMContentLoaded",()=>{
const bird=document.createElement('button'),tasks=document.createElement('dialog')
bird.id='toucanTasks'
bird.title='Open Manifest'
bird.setAttribute('aria-label','Toucan · Open Manifest')
const banner=document.querySelector('.wind'),backdrop=banner.querySelector('.sky')
banner.append(bird)
function perch(){
 const a=backdrop.getBoundingClientRect(),b=banner.getBoundingClientRect()
 const phone=matchMedia('(max-width:710px)').matches
 const scale=phone?a.height*.63/724:Math.max(a.width/2172,a.height/724)
 const x=(a.width-2172*scale)*(phone?.96:matchMedia('(max-width:1080px)').matches?.92:.5)+2038*scale
 const y=(a.height-724*scale)*(phone?1:.5)+59*scale
 bird.style.left=(a.left-b.left+x)+'px'
 bird.style.top=(a.top-b.top+y)+'px'
 bird.style.width=Math.max(44,128*scale)+'px'
 bird.style.height=Math.max(44,105*scale)+'px'
}
new ResizeObserver(perch).observe(backdrop)
new MutationObserver(perch).observe(document.body,{attributes:true,attributeFilter:['class']})
tasks.id='trailList'
tasks.setAttribute('aria-labelledby','trailHeading')
tasks.innerHTML='<button aria-label="Close Manifest">×</button><small>FIELD NOTES　 /　 BRIEFING</small><h2 id="trailHeading">Manifest</h2><div></div><footer aria-live="polite"></footer>'
document.body.append(tasks)
const entries=tasks.querySelector('div'),foot=tasks.querySelector('footer')
const voice=new Audio(),listen=document.createElement('button')
listen.className='birdVoice'
foot.after(listen)
let speaking=0
function hush(){
 speaking=0
 voice.pause()
 listen.textContent='↻ Replay'
 entries.querySelector('[aria-current]')?.removeAttribute('aria-current')
}
function squawk(i=1,between=false){
 hush()
 if(quiet||!tasks.open)return
 while(i<=6&&(!lines[i]||done.has(i)))i++
 if(i>6)return
 speaking=i
 voice.src=i===1||between?'radio/squawk.wav':'radio/'+i+'.mp3'
 if(between)voice.currentTime=.41
 voice.preservesPitch=false
 voice.playbackRate=between?(i===5?1.13:.91):i===1?1:[1.08,1.10,1.07][i-4]
 voice.onended=()=>{if(speaking===i)squawk(between?i:i===1?4:i+1,i!==1&&!between)}
 if(i!==1&&!between)entries.querySelector('[data-item="'+i+'"]')?.setAttribute('aria-current','true')
 listen.textContent='■ Stop'
 voice.play().catch(e=>{if(e.name!=='AbortError')hush()})
}

listen.onclick=()=>speaking?hush():squawk()
tasks.addEventListener('close',hush)
function tally(){
 const n=entries.querySelectorAll('input:checked').length
 foot.textContent=n+' of '+entries.children.length+' complete'
}
bird.onclick=()=>{
 entries.replaceChildren()
 reminders.querySelectorAll('input').forEach(original=>{
  const i=Number(original.parentNode.querySelector('[data-track]').dataset.track)
  const [title,description,url,link]=lines[i]
  const row=document.createElement('section')
  row.dataset.item=i
  row.innerHTML='<label><input type="checkbox"><span><strong></strong><span></span></span></label>'
  row.querySelector('strong').textContent=title
  row.querySelector('span span').textContent=description
  const box=row.querySelector('input')
  box.checked=original.checked
  box.onchange=()=>{if(original.checked!==box.checked)original.click();tally();if(box.checked&&speaking===i)squawk(i+1)}
  if(url){
   const a=document.createElement('a')
   a.textContent=link+' ↗';a.href=url;a.target='_blank';a.rel='noopener noreferrer';row.append(a)
  }
  entries.append(row)
 })
 tally();tasks.showModal();window.folioStamp('audio');listen.hidden=quiet;squawk()
}
tasks.querySelector('button').onclick=()=>tasks.close()
tasks.onkeydown=e=>e.stopPropagation()
tasks.onclick=e=>{if(e.target===tasks){const r=tasks.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)tasks.close()}}
})
return ()=>{projectDisplay(report,0);cue(0,true)}
})()
