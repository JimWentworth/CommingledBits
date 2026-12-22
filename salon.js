;(()=>{
 const host=document.createElement('div')
 document.body.append(host)
 const ui=host.attachShadow({mode:'open'}),q=s=>ui.querySelector(s)
 const seq=[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26]
 const color=n=>!n?'green':seq.indexOf(n)%2?'red':'black'
 const still=()=>quiet||matchMedia('(prefers-reduced-motion:reduce)').matches
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 ui.innerHTML=`<link rel="stylesheet" href="salon.css">
 <dialog id="safe" aria-label="Time safe"><div class="beyond"></div><div class="ironDoor"><button class="exit" aria-label="Return to Slide Table">×</button>
 <div class="dial" role="slider" aria-label="Combination" aria-valuemin="0" aria-valuemax="75" aria-valuenow="0" tabindex="0">
 ${repeat(76,i=>'<i style="--a:'+360/76*i+'deg"><span>'+(i&&i%5===0?i:'')+'</span></i>')}
 <svg class="engraving" aria-hidden="true" viewBox="-250 -250 500 500">
 <defs><linearGradient id="gilt" x2=".8" y2="1"><stop stop-color="#fff0ac"/><stop offset=".5" stop-color="#a66a2e"/><stop offset="1" stop-color="#ffe8a0"/></linearGradient>
 <g id="curl" stroke="url(#gilt)" fill="none" stroke-width="1.7">
 <path d="M0 -226Q-21 -245 0 -259Q21 -245 0 -226ZM0 -233Q-7 -243 0 -252Q7 -243 0 -233Z"/>
 ${[1,-1].map(d=>'<path transform="scale('+d+' 1)" d="M0 -225C26 -228 10 -255 32 -253C48 -251 39 -232 30 -239C23 -245 35 -249 34 -243M7 -225Q29 -228 39 -234Q19 -232 23 -244M11 -254Q12 -247 19 -254"/>').join('')}
 <circle cy="-243" r="3" fill="#168882"/></g></defs>
 ${repeat(20,i=>'<use href="#curl" transform="rotate('+18*i+')"/>')}
 ${repeat(160,i=>'<circle transform="rotate('+2.25*i+')" cy="-218" r="2" fill="url(#gilt)"/>')}
 </svg><div class="knob"></div><output>00</output></div></div></dialog>
 <dialog id="casino" aria-label="Salon 29"><button class="exit" aria-label="Leave the salon">×</button>
 <div class="mist"><canvas class="cigarette" width="240" height="380" aria-hidden="true"></canvas></div>
 <button id="lamps" aria-label="Enter the Secret Study"></button>
 <button id="portrait" aria-label="Open combination lock"></button>
 <div class="lightWash"><div id="flare"></div></div><header><small>◆　MONTE CARLO　◆</small><h1>Salon 29</h1><div id="history" aria-label="Recent numbers"></div></header>
 <main><div class="rim"><div class="track"><div class="wheel">
 ${seq.map((n,i)=>'<i class="'+color(n)+'" style="--a:'+i*360/37+'deg"><b>'+n+'</b></i>').join('')}
 <div class="hub"><em></em></div></div><div class="ball"></div></div></div>
 <section><div id="readout"><output aria-live="polite">Choose a number or a group</output></div>
 <div class="layout"><button class="green" data-pick="0">0</button>
 ${repeat(36,i=>{const n=3*(i%12+1)-Math.floor(i/12);return '<button class="'+color(n)+'" data-pick="'+n+'">'+n+'</button>'})}
 ${['1st 12','2nd 12','3rd 12','1–18','Even','Red','Black','Odd','19–36'].map((v,i)=>'<button class="'+v.toLowerCase()+'" style="grid-column:'+(2+(i<3?i*4:(i-3)*2))+' / span '+(i<3?4:2)+'" data-pick="'+v+'">'+v+'</button>').join('')}</div>
 <footer><span id="selection" aria-live="polite">Tap a pick to place a chip</span><div id="rack" role="img"></div><button id="undo" disabled aria-label="Take back one chip">Undo</button><button id="spin" disabled>Spin</button></footer></section></main></dialog>`
 const reveal=document.createElement('dialog')
 reveal.id='reveal'
 ui.append(reveal)
 reveal.oncancel=e=>e.preventDefault()
 reveal.onkeydown=e=>e.stopPropagation()
 function arrive(race){
  if(still()||!reveal.animate)return
  reveal.setAttribute('aria-label',race?'Corsa 27':'Salon 29')
  reveal.innerHTML=race?
   '<div class="circuit"></div><div class="gridLights">'+repeat(5,i=>'<span style="--delay:'+i*125+'ms"></span>')+'</div><div class="roundel">27</div><div class="rush"></div>':
   '<div class="velvet"></div><div class="velvet right"></div>'
  reveal.showModal()
  const duration=race?1580:900
  const motion=reveal.animate([{opacity:1},{opacity:1,offset:race ? .77 : .84},{opacity:0}],{duration,fill:'forwards'})
  const clear=()=>{reveal.close();reveal.replaceChildren();motion.cancel()}
  motion.finished.then(clear,clear)
 }
 const safe=q('#safe'),dial=q('.dial'),casino=q('#casino')
 let value=0,timer,drag=null
 const plume=q('.cigarette'),fog=plume.getContext('2d')
 let smokeFrame=0,lastSmoke=-100
 function smoke(ms){
  if(!casino.open||document.hidden||still())return
  smokeFrame=requestAnimationFrame(smoke)
  if(ms-lastSmoke<40)return
  lastSmoke=ms
  const t=ms/1000
  fog.clearRect(0,0,240,380)
  const ember=fog.createRadialGradient(120,368,0,120,368,9)
  ember.addColorStop(0,'#ffd693');ember.addColorStop(.23,'#ff7236');ember.addColorStop(1,'#fb4c1300')
  fog.globalAlpha=.55+.18*Math.sin(t*2.1)+.09*Math.cos(t*3.1)
  fog.fillStyle=ember;fog.fillRect(111,359,18,18)
  fog.globalAlpha=1
  const haze=fog.createLinearGradient(0,368,0,18)
  haze.addColorStop(0,'#e9d6ba05');haze.addColorStop(.13,'#f3e1ca12');haze.addColorStop(.5,'#ded9d211');haze.addColorStop(1,'#d6d3ce00')
  fog.strokeStyle=haze
  for(let j=0;j<11;j++){
   fog.beginPath();fog.lineWidth=1.2+j*.9
   for(let i=0;i<=80;i++){
    const u=i/80,p=t-5.2*u,drift=u*(22*Math.sin(p*1.24)+29*Math.cos(p*.65)+15*Math.sin(p*2.4))
    const x=120+drift+u*5*(j-5)+Math.sin(2*p+j*.54)*u*14+4*Math.sin(14*u-t)*Math.min(1,u*9)
    fog.lineTo(x,368-350*u+u*10*Math.cos(2*p+j*.2))
   }
   fog.stroke()
  }
 }
 function syncSmoke(){
  cancelAnimationFrame(smokeFrame)
  if(casino.open&&!document.hidden&&!still())smokeFrame=requestAnimationFrame(smoke)
  else fog.clearRect(0,0,240,380)
 }
 new MutationObserver(syncSmoke).observe(casino,{attributes:true,attributeFilter:['open','class']})
 document.addEventListener('visibilitychange',syncSmoke)
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',syncSmoke)
 function openPark(){
 const dialog=document.createElement('dialog')
 dialog.setAttribute('aria-label','Jetson park map')
 document.body.append(dialog)
 dialog.style.cssText='position:fixed;inset:0;margin:0;border:0;padding:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#102f37;overflow:auto;overscroll-behavior:contain'
 const wrap=document.createElement('div');dialog.append(wrap);const root=wrap.attachShadow({mode:'open'})
 const zones=[["I\u3000Flight Deck", "#15516b", "#95ccdd", [["brief", "Professional briefing", "briefing.html", "Entry & navigation"], ["week", "Weekly print brief", "weekly-brief.html", "Entry & navigation"], ["feature", "Featured media", "briefing.html?feature", "Entry & navigation"], ["nav", "Shared dashboard", "index.html?scene=nav#jetson", "Entry & navigation"], ["dest", "Destinations", "index.html?scene=dest#jetson", "Entry & navigation"], ["project", "Project gallery", "index.html?scene=project#jetson", "Entry & navigation"], ["log", "Mission log", "index.html?scene=log#jetson", "Entry & navigation"], ["audio", "Flight briefing", "index.html?scene=audio#jetson", "Entry & navigation"], ["search", "Scan journal", "index.html?scene=search#jetson", "Entry & navigation"], ["hud", "Heads Up Display", "index.html?scene=hud#jetson", "Entry & navigation"], ["passport", "Explorer\u2019s passport", "index.html?scene=passport#jetson", "Entry & navigation"], ["metrics", "Gauge details", "index.html?scene=metrics#jetson", "Entry & navigation"], ["timeline", "Activity timeline", "index.html?scene=timeline#jetson", "Entry & navigation"], ["spectrum", "File spectrum", "index.html?scene=spectrum#jetson", "Entry & navigation"], ["stream", "Artifact stream", "index.html?scene=stream#jetson", "Entry & navigation"], ["radar", "Artifact Radar", "index.html?scene=radar#jetson", "Entry & navigation"], ["micro", "Project Microscope", "index.html?scene=micro#jetson", "Discovery bar"], ["cut", "Cutting Room Floor", "index.html?scene=cut#jetson", "Discovery bar"], ["theater", "Projection Room", "index.html?scene=theater#jetson", "Discovery bar"], ["cab", "Curiosity Cabinet", "index.html?scene=cab#jetson", "Discovery bar"], ["blue", "Blueprint Room", "index.html?scene=blue#jetson", "Discovery bar"], ["slide", "Slide Table", "index.html?scene=slide#jetson", "Discovery bar"], ["drive", "Cinema 27", "index.html?scene=drive#jetson", "Discovery bar"], ["stars", "Project Constellation", "index.html?scene=stars#jetson", "Discovery bar"], ["brain", "Neural Network", "index.html?scene=brain#jetson", "Discovery bar"], ["city", "Atlantis", "index.html?scene=city#jetson", "Discovery bar"], ["paint", "Painter\u2019s Studio", "index.html?scene=paint#jetson", "Discovery bar"]]], ["II\u3000Worlds & Wilds", "#265d41", "#aed59c", [["j", "Jetson 3030", "index.html?scene=j#jetson", "Six worlds"], ["m", "Meridian 07", "index.html?scene=m#jetson", "Six worlds"], ["s", "Stone Age", "index.html?scene=s#jetson", "Six worlds"], ["g", "Canopy 04", "index.html?scene=g#jetson", "Six worlds"], ["o", "Nautilus", "index.html?scene=o#jetson", "Six worlds"], ["c", "Corsa 27", "index.html?scene=c#jetson", "Six worlds"], ["rj", "Hyperspeed", "index.html?scene=rj#jetson", "Runs & rewards"], ["rm", "Warp Speed", "index.html?scene=rm#jetson", "Runs & rewards"], ["rs", "Canyon run", "index.html?scene=rs#jetson", "Runs & rewards"], ["rg", "Jungle expedition", "index.html?scene=rg#jetson", "Runs & rewards"], ["ro", "Undersea run", "index.html?scene=ro#jetson", "Runs & rewards"], ["rc", "Corsa 27 \u00b7 Grand Prix", "index.html?scene=rc#jetson", "Runs & rewards"], ["jump", "Random portal", "index.html?scene=jump#jetson", "Runs & rewards"], ["ticket", "Golden ticket", "index.html?scene=ticket#jetson", "Runs & rewards"], ["map", "World selector", "index.html?scene=map#jetson", "Runs & rewards"], ["inspect", "Artifact inspection", "index.html?scene=inspect#jetson", "Runs & rewards"], ["slot", "Artifact reels", "index.html?scene=slot#jetson", "Landing activities"], ["train", "Express train", "index.html?scene=train#jetson", "Landing activities"], ["vis", "Digital Visualizer", "index.html?scene=vis#jetson", "Landing activities"], ["cave", "Cave painting", "index.html?scene=cave#jetson", "Landing activities"], ["wall", "Handprint wall", "index.html?scene=wall#jetson", "Landing activities"], ["radio", "Jungle Radio", "index.html?scene=radio#jetson", "Landing activities"], ["secret", "Channel 13", "index.html?scene=secret#jetson", "Landing activities"], ["chests", "Treasure chests", "index.html?scene=chests#jetson", "Landing activities"], ["stand", "Edicola 27", "index.html?scene=stand#jetson", "Landing activities"], ["car", "Passing car", "index.html?scene=car#jetson", "Landing activities"], ["whale", "Whale encounter", "index.html?scene=whale#jetson", "Landing activities"], ["branch", "The Butterfly Effect", "index.html?scene=branch#jetson", "Landing activities"]]], ["III\u3000Midnight Midway", "#932f30", "#efa484", [["midway", "Midnight Midway \u00b7 Ferris wheel", "midway.html?room=map", "Midnight Midway"], ["mcafe", "Paris Caf\u00e9 \u00b7 Midway", "midway.html?room=0", "Midnight Midway"], ["jazz", "Village After Hours", "midway.html?room=1", "Midnight Midway"], ["canopy", "Canopy Penthouse", "midway.html?room=2", "Midnight Midway"], ["billiards", "Blue Velvet Billiards", "midway.html?room=3", "Midnight Midway"], ["rack", "Rack Ball Toss", "midway.html?room=9", "Midnight Midway"], ["sideshow", "Midnight Sideshow", "midway.html?room=10", "Midnight Midway"], ["beer", "After-hours Beer Garden", "midway.html?room=11", "Midnight Midway"], ["beach", "Moonlight Beach", "midway.html?room=12", "Midnight Midway"], ["dive", "Sunlit Lagoon", "index.html?scene=dive#jetson", "Below the surface"], ["obs", "Observatory", "index.html?scene=obs#jetson", "Below the surface"], ["museum", "Museum", "index.html?scene=museum#jetson", "Below the surface"], ["aqua", "Aquarium", "index.html?scene=aqua#jetson", "Below the surface"], ["vault", "Media Vault", "index.html?scene=vault#jetson", "Below the surface"], ["web", "Webpage Archive", "web-archive.html", "Below the surface"], ["chart", "Pirate chart", "index.html?scene=chart#jetson", "Below the surface"], ["tv", "Vault television", "index.html?scene=tv#jetson", "Below the surface"], ["tape", "Reel-to-reel", "index.html?scene=tape#jetson", "Below the surface"], ["booth", "Broadcast Control", "Broadcast-Control.html", "Standalone experiments"], ["pool", "Pool Garden \u00b7 Dusk", "Pool-Garden.html", "Standalone experiments"], ["press", "Coast Guard 7th \u00b7 Press Room", "Press-Room.html", "Standalone experiments"], ["mini", "The Miniature Museum \u00b7 Six soundscapes", "miniatures.html", "Standalone experiments"], ["time", "Time Machine", "chronoscope.html", "Hidden spaces"], ["retro", "Retrospective", "index.html?scene=retro#jetson", "Hidden spaces"], ["sizzle", "Sizzle Reel", "index.html?scene=sizzle#jetson", "Hidden spaces"], ["lock", "Time Safe \u00b7 00\u201375", "index.html?scene=lock#jetson", "Hidden spaces"], ["casino", "Salon 29", "index.html?scene=casino#jetson", "Hidden spaces"]]], ["IV\u3000Library & Lab", "#533968", "#c9b4de", [["study", "Secret Study", "index.html?scene=study#jetson", "Hidden spaces"], ["mix", "Inspiration Machine", "index.html?scene=mix#jetson", "Hidden spaces"], ["type", "Typewriter", "index.html?scene=type#jetson", "Hidden spaces"], ["scope", "Telescope", "index.html?scene=scope#jetson", "Hidden spaces"], ["papers", "Loose sheets", "index.html?scene=papers#jetson", "Hidden spaces"], ["agora", "Agora", "index.html?scene=agora#jetson", "Hidden spaces"], ["talk", "Philosopher dialogue", "index.html?scene=talk#jetson", "Hidden spaces"], ["road", "End-of-reel map", "index.html?scene=road#jetson", "Hidden spaces"], ["library", "Moonlit Library", "pierrot.html", "Hidden spaces"], ["projector", "Pierrot Slide Room", "pierrot.html?projection", "Hidden spaces"], ["guide", "Leatherbound Student Guide", "pierrot.html?guide", "Hidden spaces"], ["paris", "Caf\u00e9 des Po\u00e8tes", "cafe.html", "Hidden spaces"], ["reef", "Connected Reef", "index.html?scene=reef#jetson", "Hidden spaces"], ["rotunda", "Upper Library", "rotunda.html", "Architecture of Influence"], ["nursery", "The Nursery \u00b7 The Veldt", "nursery.html", "Architecture of Influence"], ["volume2", "Building 58 \u00b7 Kurt Vonnegut", "influence.html?v=2", "Architecture of Influence"], ["volume3", "The Original \u00b7 Walter Benjamin", "influence.html?v=3", "Architecture of Influence"], ["volume4", "The Desert of the Real \u00b7 Jean Baudrillard", "influence.html?v=4", "Architecture of Influence"], ["volume5", "The Festival \u00b7 Ursula K. Le Guin", "influence.html?v=5", "Architecture of Influence"], ["volume6", "The Open Door \u00b7 Aldous Huxley", "influence.html?v=6", "Architecture of Influence"], ["suite87", "The Tape Edit Suite", "The-Night-Lab.html#suite87", "The Academic Years"], ["hopper", "The Card Reader", "The-Night-Lab.html#hopper", "The Academic Years"], ["darkroom", "The Darkroom", "The-Night-Lab.html#darkroom", "The Academic Years"], ["portrait", "Portrait Gallery", "The-Night-Lab.html#portrait", "The Academic Years"], ["typewall", "Type Room \u00b7 Who Does the Thinking?", "The-Night-Lab.html#typewall", "The Academic Years"], ["nightlab", "The Night Lab \u00b7 1991\u20132000", "The-Night-Lab.html#lab", "The Academic Years"], ["academic", "Academic road map", "campus.html", "The Academic Years"]]]]
 const coords=[[[24.0, 5.0], [4.0, 16.0], [11.0, 15.0], [7.0, 9.0], [25.0, 13.0], [21.0, 21.0], [27.0, 27.0], [17.0, 25.0], [15.0, 10.0], [31.0, 8.0], [36.0, 9.0], [43.0, 13.0], [46.0, 7.0], [45.0, 19.0], [39.0, 25.0], [42.0, 30.0], [5.0, 27.0], [9.0, 36.0], [30.0, 33.0], [36.0, 22.0], [20.0, 33.0], [34.0, 29.0], [33.0, 39.0], [19.0, 39.0], [43.0, 39.0], [7.0, 23.0], [38.0, 36.0], [13.0, 30.0]], [[75.0, 5.0], [53.0, 7.0], [61.0, 10.0], [71.0, 12.0], [52.0, 19.0], [63.0, 34.0], [85.0, 30.0], [58.0, 6.0], [80.0, 13.0], [76.0, 16.0], [58.0, 26.0], [69.0, 30.0], [93.0, 25.0], [51.0, 32.0], [55.0, 39.0], [65.0, 38.0], [74.0, 36.0], [97.0, 16.0], [93.0, 38.0], [88.0, 8.0], [84.0, 15.0], [91.0, 18.0], [52.0, 13.0], [62.0, 21.0], [73.0, 22.0], [81.0, 26.0], [78.0, 32.0], [80.0, 20.0], [96.0, 9.0]], [[21.0, 47.0], [8.0, 53.0], [38.0, 61.0], [43.0, 60.0], [32.0, 54.0], [41.0, 67.0], [17.0, 61.0], [23.0, 56.0], [36.0, 68.0], [14.0, 78.0], [18.0, 87.0], [33.0, 85.0], [26.0, 91.0], [41.0, 82.0], [37.0, 93.0], [31.0, 96.0], [9.0, 90.0], [22.0, 96.0], [44.0, 89.0], [20.0, 66.0], [10.0, 70.0], [29.0, 73.0], [4.0, 65.0], [46.0, 69.0], [4.0, 76.0], [28.0, 64.0], [24.0, 78.0], [4.0, 49.0]], [[74.0, 44.0], [66.0, 63.0], [69.0, 80.0], [59.0, 74.0], [84.0, 52.0], [74.0, 73.0], [87.0, 85.0], [82.0, 90.0], [57.0, 83.0], [76.0, 65.0], [62.0, 57.0], [70.0, 68.0], [54.0, 67.0], [56.0, 94.0], [78.0, 58.0], [93.0, 76.0], [91.0, 63.0], [95.0, 55.0], [72.0, 52.0], [63.0, 69.0], [85.0, 71.0], [60.0, 63.0], [66.0, 54.0], [90.0, 94.0], [84.0, 96.0], [96.0, 67.0], [94.0, 86.0], [75.0, 91.0]]]
 zones[3][3].push(['parlor','Denver Photo Gallery','photography.html','The Academic Years'],['critique','Critique Room','photography.html#critique','The Academic Years'])
 zones[3][3].push(['hall','Gallery Hall','photography.html#hall','The Academic Years'])
 zones[3][3].push(['eighties','1980s Gallery','photography.html#eighties','The Academic Years'],['nineties','1990s Gallery','photography.html#nineties','The Academic Years'])
 zones[3][3].push(['vpdisc','Video Professor · Learn Photoshop','disc-shelf.html#vpdisc','The Academic Years'],['nreldisc','NREL · Renewable Energy Training','disc-shelf.html#nreldisc','The Academic Years'])
 zones[3][3].push(['designDisc','Elements of Design','disc-shelf.html#designDisc','The Academic Years'])
 coords[3].push([55,78],[79,76],[72,82],[83,64],[88,72],[61,88],[68,93],[78,96])
 zones[3][3].push(['ceps','CU Boulder · CEPS','boulder.html#ceps','The Academic Years'],['practices','Sustainable Practices','boulder.html#practices','The Academic Years'],['cepsMix','Live session production','boulder.html#mix','The Academic Years']);coords[3].push([49,85],[42,91],[55,95])
 zones[3][3].push(['student','Student Gallery · BFA','student.html','The Academic Years'],['church','Student Work','church.html','The Academic Years'],['maclab','North Classroom · Mac Lab','maclab.html','The Academic Years']);coords[3].push([37,83],[66,88],[60,79])
 for(const [k,title,x,y] of [['parkland','Parkland College',46,65],['denver','CU Denver · Auraria Campus',51,72],['siu','SIU Carbondale',44,78],['redrocks','Red Rocks Community College',51,91],['illinois','Illinois Urbana-Champaign',62,96],['lowry','Lowry AFB · Coast Guard photojournalism',48,97],['campusIndex','Campus index',71,89],['harrison','Fort Benjamin Harrison · Public Affairs',56,68],['capemay','Cape May · Coast Guard boot camp',64,73]]){
 zones[3][3].push([k,title,'campuses.html'+(k==='campusIndex'?'':'#'+k),'The Academic Years'])
 coords[3].push([x,y])
 }
 root.innerHTML=`<style>
 *{box-sizing:border-box} .atlas{height:100dvh;display:flex;flex-direction:column;font:14px system-ui;color:#fff6da;background:#073e37}
 header,footer{display:flex;align-items:center;padding:9px 14px;gap:7px;flex-wrap:wrap}
 strong{font:bold 23px Georgia;letter-spacing:-.5px;margin-right:auto;color:#ffe6a1}
 button,input{background:#124e46;font:inherit;color:inherit;border:1px solid #cfbc86;border-radius:6px;cursor:pointer;padding:7px 12px}
 button:hover,button:focus-visible{background:#935026}input{background:#fff7da;color:#133d30;width:165px;cursor:text}
 .body{flex:1;display:flex;min-height:0;border-block:2px solid #dabb76}
 .pan{flex:1;overflow:auto;display:flex;min-width:0;background:#05332f;overscroll-behavior:contain;cursor:grab}
 main{margin:auto;flex:none;position:relative;container-type:inline-size;user-select:none;aspect-ratio:1536/1024;background:url(grounds.webp) center/100% 100% no-repeat}
 h2{position:absolute;transform:translate(-50%,-50%) rotate(-4deg);margin:0;pointer-events:none;color:#ffedaa;font:italic 1000 2.45cqw/1 Georgia;letter-spacing:-.09cqw;white-space:nowrap;-webkit-text-stroke:.55cqw var(--ink);paint-order:stroke fill;text-shadow:0 .36cqw var(--ink),0 .48cqw .18cqw #000;filter:drop-shadow(0 0 1px #fff)}
 a{color:inherit;text-decoration:none;cursor:pointer}
 .pin{position:absolute;display:grid;place-items:center;transform:translate(-50%,-50%);border:1.6px solid #fffad7;box-shadow:0 1px 3px 1px #12251bbb;width:clamp(17px,2.02cqw,42px);aspect-ratio:1;border-radius:50%;background:var(--ink);font:bold clamp(9px,1.06cqw,20px) Arial;color:white}
 .pin.hot,.pin:focus-visible{z-index:2;background:#ffe15a;color:#11261e;outline:3px solid #142b24;transform:translate(-50%,-50%) scale(1.35)}
 aside{width:clamp(245px,21vw,360px);background:#fff4d6;color:#192e27;overflow:auto;overscroll-behavior:contain}
 h3{position:sticky;top:0;background:var(--ink);color:white;font:bold 19px Georgia;padding:10px;margin:0;z-index:1}
 h4{margin:13px 10px 4px;font:700 11px system-ui;text-transform:uppercase;letter-spacing:1px;color:#705532}
 aside a{display:flex;align-items:center;gap:7px;padding:5px 9px;font-size:13px;border-bottom:1px solid #decda5}
 aside a.hot,aside a:focus-visible{background:#ffdc82}aside b{min-width:24px;text-align:center;color:var(--ink)}
 img{width:44px;height:30px;object-fit:cover;border-radius:3px}
 footer{font-size:13px;min-height:48px}footer img{width:52px}footer span{margin-left:auto;color:#e0d39b}
 [hidden]{display:none!important}
 @media(max-width:760px){strong{font-size:18px}header{gap:4px;padding:6px}button,input{font-size:13px;padding:6px 8px}input{width:124px}aside{width:100%;height:40%}.body{flex-direction:column}.pin{width:2.65cqw;font-size:1.37cqw;border-width:1px}footer span{display:none}footer{padding:5px}}
 </style><div class="atlas"><header><strong>Jetson 3030 · Park Map</strong><input type=search placeholder="Find a stop" aria-label="Find a stop"><output></output><button>Directory</button><button aria-label="Zoom out">−</button><button aria-label="Zoom in">+</button><button>Fit</button><button>Close ×</button></header><div class="body"><div class="pan"><main></main></div><aside></aside></div><footer><img hidden alt=""><b>Choose a numbered stop to visit</b><span>Drag to explore　·　Stops open in a new tab ↗</span></footer></div>`
 const el=s=>root.querySelector(s),pan=el('.pan'),board=el('main'),list=el('aside'),input=el('input'),output=el('output')
 const [toggle,minus,plus,fit,exit]=root.querySelectorAll('button')
 const rows=[],heads=[],colors=['#004a80','#186132','#a12125','#562966']
 let active,zoom=1,drag
 function light(row,fromMap){
 if(active)for(const a of active.links)a.classList.remove('hot')
 active=row
 for(const a of row.links)a.classList.add('hot')
 el('footer img').hidden=false;el('footer img').src=row.img
 el('footer b').textContent=row.number+' · '+row.label
 if(fromMap&&!list.hidden){const r=row.links[1].getBoundingClientRect(),l=list.getBoundingClientRect();if(r.top<l.top+46||r.bottom>l.bottom)list.scrollTop+=r.top-l.top-l.height/2}
 }
 function center(row){pan.scrollTo(row.x*board.offsetWidth/100-pan.clientWidth/2,row.y*board.offsetHeight/100-pan.clientHeight/2)}
 zones.forEach(([title,,,items],i)=>{
 const ink=colors[i],heading=document.createElement('h2'),[x,y]=coords[i][0]
 heading.textContent=title.split('　')[1];heading.style.cssText='left:'+x+'%;top:'+y+'%;--ink:'+ink;board.append(heading)
 const block=document.createElement('section');block.style.setProperty('--ink',ink);list.append(block)
 block.innerHTML='<h3>'+heading.textContent+'</h3>'
 let group=''
 items.forEach(([key,label,url,category],j)=>{
 if(group!==category){group=category;const h=document.createElement('h4');h.textContent=group;block.append(h);heads.push(h)}
 const [x,y]=coords[i][j+1],number=rows.length+1,img=key==='campusIndex'?'park-thumbs/academic.jpg':['parkland','denver','siu','redrocks','illinois','lowry','harrison','capemay','student','church','maclab'].includes(key)?'park-thumbs/'+key+'-map.webp':['vpdisc','nreldisc','designDisc'].includes(key)?key+'.svg':'park-thumbs/'+key+'.jpg'
 const row={category,x,y,label,number,img,links:[],terms:[number,label,category,heading.textContent].join(' ').toLowerCase()};rows.push(row)
 for(const map of [true,false]){
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',number+' · '+label+' (new tab)')
 if(map){a.className='pin';a.textContent=number;a.style.cssText='left:'+x+'%;top:'+y+'%;--ink:'+ink;a.title=label;board.append(a)}
 else{a.innerHTML='<b>'+number+'</b><img alt="" src="'+img+'"><span></span>';a.lastChild.textContent=label;block.append(a)}
 row.links.push(a)
 a.onmouseenter=a.onfocus=()=>{light(row,map);if(!map&&zoom>1)center(row)}
 }
 })
 })
 function directory(on){list.hidden=!on;toggle.setAttribute('aria-expanded',String(on))}
 function search(){
 const q=input.value.toLowerCase().trim()
 const exact=rows.some(r=>r.category.toLowerCase()===q);const found=rows.filter(r=>{const ok=exact?r.category.toLowerCase()===q:/^\d+$/.test(q)?r.number===Number(q):r.terms.includes(q);for(const a of r.links)a.hidden=!ok;return ok})
 for(const h of heads){let a=h.nextElementSibling;while(a?.hidden&&a.tagName==='A')a=a.nextElementSibling;h.hidden=a?.tagName!=='A'}
 for(const b of list.children)b.hidden=!b.querySelector('a:not([hidden])')
 output.textContent=found.length+' / '+rows.length
 if(q){directory(true);list.scrollTop=0;if(found.length){light(found[0],false);center(found[0])}}
 return found
 }
 function scale(z){const w=pan.clientWidth,h=pan.clientHeight,fx=(pan.scrollLeft+w/2)/(board.offsetWidth||w),fy=(pan.scrollTop+h/2)/(board.offsetHeight||h)
 zoom=Math.max(1,Math.min(6,z));board.style.width=Math.min(w,h*(1536/1024))*zoom+'px'
 pan.scrollTo(fx*board.offsetWidth-w/2,fy*board.offsetHeight-h/2)}
 pan.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.target.closest('a'))return;pan.setPointerCapture(e.pointerId);drag=[e.clientX+pan.scrollLeft,e.clientY+pan.scrollTop]}
 pan.onpointermove=e=>{if(drag)pan.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY)}
 pan.onlostpointercapture=()=>drag=null
 input.oninput=search;input.onkeydown=e=>{if(e.key==='Enter')search()[0]?.links[0].focus()}
 toggle.onclick=()=>directory(list.hidden);minus.onclick=()=>scale(zoom/1.4);plus.onclick=()=>scale(zoom*1.4);fit.onclick=()=>scale(1)
 exit.onclick=()=>dialog.close();dialog.onkeydown=e=>e.stopPropagation()
 const observer=new ResizeObserver(()=>scale(zoom));dialog.onclose=()=>{observer.disconnect();dialog.remove()}
 dialog.showModal();directory(innerWidth>760);search();scale(innerWidth<650?2:1);observer.observe(pan)
 }
 const stops=[7,17,27,29,40,57]
 function enterLibrary(leave){
  const library=document.createElement('dialog'),frame=document.createElement('iframe')
  library.setAttribute('aria-label','Moonlit Library')
  library.style.cssText='width:100vw;height:100dvh;max-width:none;max-height:none;padding:0;margin:0;background:#060401;overflow:hidden'
  frame.title='Moonlit Library and Pierrot Screening Room'
  frame.style.cssText='display:block;border:0;width:100%;height:100%;color-scheme:dark'
  function exit(e){
   if(!library.open||e.source!==frame.contentWindow||e.origin!==location.origin)return
   if(e.data==='librarySafe'&&!safe.open){
    openLock(()=>{
     if(['17','27','29'].includes(safe.returnValue))library.close()
     else frame.focus()
    },leave,casino.open,true)
    if(!still())safe.animate([{opacity:0},{opacity:1}],{duration:750,easing:'ease-in-out'})
   }
   if(e.data==='lowerLibrary'){library.oncancel=null;frame.title='Moonlit Library and Pierrot Screening Room'}
   if(e.data==='upperLibrary'){library.oncancel=ev=>ev.preventDefault();frame.title='The Architecture of Influence'}
   if(e.data==='leavePierrot')library.close()
   if(e.data==='pierrotAtelier'){
    window.radarDiscovery?.('atelierKey')
    window.openAtelier()
   }
   if(e.data==='pierrotChart')window.openSeaChart(()=>{library.close();leave()})
   if(e.data==='pierrotMuseum'){
    library.close()
    leave()
    window.returnToScene('ocean:future')
    window.enterPierrotMuseum()
   }
  }
  window.addEventListener('message',exit)
  library.onclose=()=>{window.removeEventListener('message',exit);library.remove()}
  frame.onload=()=>{
   if(!library.open)return
   frame.focus()
   if(!still())frame.animate([{opacity:0},{opacity:1}],{duration:750,easing:'ease-out'})
  }
  frame.src='pierrot.html'+(quiet?'#quiet':'')
  library.append(frame);ui.append(library);library.showModal()
 }
 let audio
 function prepareSound(){
  if(quiet||!window.AudioContext)return
  try{
   audio??=new AudioContext()
   if(audio.state==='suspended')audio.resume().catch(()=>{})
  }catch{}
 }
 function tick(offset){
  if(!audio||quiet)return
  try{
   const t=audio.currentTime+offset,tone=audio.createOscillator(),gain=audio.createGain()
   tone.type='triangle'
   tone.frequency.setValueAtTime(1550,t)
   tone.frequency.exponentialRampToValueAtTime(460,t+.022)
   gain.gain.setValueAtTime(.0001,t)
   gain.gain.exponentialRampToValueAtTime(.045,t+.001)
   gain.gain.exponentialRampToValueAtTime(.0001,t+.038)
   tone.connect(gain);gain.connect(audio.destination)
   tone.onended=()=>{tone.disconnect();gain.disconnect()}
   tone.start(t);tone.stop(t+.04)
  }catch{}
 }
 let opening=false
 safe.oncancel=e=>{if(opening)e.preventDefault()}
 function releaseDoor(){
  if(opening||!safe.open)return
  opening=true;safe.classList.add('released')
  q('.ironDoor').inert=true
  tick(0);tick(.12);tick(.25)
  if(audio&&!quiet){
   const t=audio.currentTime
   for(const [hz,delay] of [[104,.12],[63,.26],[124,.3]]){
    const osc=audio.createOscillator(),amp=audio.createGain()
    osc.frequency.setValueAtTime(hz,t+delay)
    osc.frequency.exponentialRampToValueAtTime(hz*.42,t+delay+.46)
    amp.gain.setValueAtTime(.09,t+delay)
    amp.gain.exponentialRampToValueAtTime(.0001,t+delay+.54)
    osc.connect(amp);amp.connect(audio.destination);osc.start(t+delay);osc.stop(t+delay+.55)
   }
  }
  const door=q('.ironDoor'),scene=q('.beyond')
  if(!still()){
   door.animate([{transform:'rotateY(0)'},{transform:'rotateY(-3deg)',offset:.16},{transform:'rotateY(-98deg)'}],{duration:1650,delay:265,easing:'cubic-bezier(.45,0,.45,1)',fill:'forwards'})
   scene.animate([{opacity:.34,transform:'scale(.87)'},{opacity:1,transform:'scale(1)'}],{duration:1500,delay:500,fill:'both',easing:'ease-in-out'})
  }else door.style.opacity='0'
  setTimeout(()=>location.replace('midway.html'),still()?180:2030)
 }
 function set(n,sweep=false){
  if(opening)return
  clearTimeout(timer)
  const old=value
  value=(n+76)%76
  if(safe.open&&old!==value&&!quiet){
   prepareSound()
   // Follow the shorter arc between sampled drag positions, including 75 ↔ 0.
   const distance=(value-old+114)%76-38
   let offset=0
   if(sweep){
    for(let i=1;i<=Math.abs(distance);i++){
     if(stops.includes((old+i*Math.sign(distance)+76)%76)){
      tick(offset);offset+=.047
     }
    }
   }else if(stops.includes(value))tick(0)
  }
  q('.knob').style.transform='rotate('+value*360/76+'deg)'
  dial.setAttribute('aria-valuenow',value)
  q('.dial output').textContent=String(value).padStart(2,'0')
  if(drag===null&&stops.includes(value))timer=setTimeout(()=>{
   if(!safe.open||drag!==null)return
   if(value===40)return releaseDoor()
   safe.close(String(value))
  },780)
 }
 function point(e,sweep=true){
  const r=dial.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
  if(Math.hypot(x,y)>r.width*.1)set(Math.round(Math.atan2(x,-y)*38/Math.PI),sweep)
 }
 dial.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  clearTimeout(timer);drag=e.pointerId;dial.setPointerCapture(drag);prepareSound();point(e,false)
 }
 dial.onpointermove=e=>{if(e.pointerId===drag)point(e)}
 dial.onpointerup=e=>{if(e.pointerId===drag){point(e);drag=null;set(value)}}
 dial.onpointercancel=()=>{drag=null;clearTimeout(timer)}
 dial.onwheel=e=>{e.preventDefault();if(e.deltaY)set(value+Math.sign(e.deltaY))}
 safe.onkeydown=e=>{
  e.stopPropagation()
  if(e.key.startsWith('Arrow')){e.preventDefault();set(value+(['ArrowRight','ArrowUp'].includes(e.key)?1:-1))}
  if(e.key==='Home')set(0)
  if(e.key==='End')set(75)
 }
 q('#safe .exit').onclick=()=>safe.close('')
 let leaveTable,travel=false
 window.openCombination=(restore,leave)=>{
  if(safe.open||casino.open)return
  leaveTable=leave
  openLock(restore,leave,false)
 }
  window.previewCasino=()=>{leaveTable=()=>{};resetHand();casino.showModal();window.preloadStudy()}
function openLock(restore,leave,fromSalon,fromLibrary=false){
  if(safe.open)return
  q("#safe .exit").setAttribute("aria-label",fromLibrary?"Return to Library":fromSalon?"Return to Salon 29":"Return to Slide Table")
  drag=null;set(0);safe.returnValue=''
  safe.onclose=()=>{
   clearTimeout(timer);restore()
   if(!fromLibrary&&safe.returnValue==='7')enterLibrary(leave)
   if(safe.returnValue==='57')return openPark()
   if(safe.returnValue==='17'){leave();window.combinationVault()}
   if(safe.returnValue==='27'){leave();window.returnToScene('corsa');arrive(true)}
   if(safe.returnValue==='29'){
    if(!fromSalon){casino.classList.toggle('still',still());if(!chips)resetHand();casino.showModal();window.folioStamp('casino');window.preloadStudy()}
    arrive(false)
   }
  }
  safe.showModal();window.folioStamp('lock');dial.focus();q('.beyond').style.backgroundImage='url(midway/67bb37941cecdb1b.png)'
 }
 const board=q('.layout'),spin=q('#spin'),status=q('#readout output'),wheel=q('.wheel'),ball=q('.ball')
 let chips=5,stake=0,pick,turn=0,orbit=0,busy=false,round=0
 const groups={'1st 12':n=>n<=12,'2nd 12':n=>n>12&&n<=24,'3rd 12':n=>n>24,'1–18':n=>n<=18,'19–36':n=>n>18,Even:n=>!(n%2),Odd:n=>n%2,Red:n=>color(n)==='red',Black:n=>color(n)==='black'}
 const award=p=>groups[p]?1:5
 function won(p,n){return groups[p]?n!==0&&!!groups[p](n):Number(p)===n}
 const undo=q('#undo'),selection=q('#selection')
 const count=n=>n+(n===1?' chip':' chips')
 function rack(){
  const r=q('#rack'),available=chips-stake
  r.setAttribute('aria-label',count(available)+' available, '+count(stake)+' on the table')
  const piles=Math.ceil(available/5)
  r.innerHTML=repeat(Math.min(piles,6),i=>'<span>'+repeat(Math.min(5,available-5*i),j=>'<em class="blue" style="bottom:'+j*1.35+'cqw"></em>')+'</span>')+(piles>6?'<small>+'+(available-30)+'</small>':'')
 }
 function place(){
  rack()
  undo.disabled=spin.disabled=!stake
  for(const el of board.children){
   const selected=el.dataset.pick===pick
   el.setAttribute('aria-pressed',selected)
   el.dataset.stake=selected?stake:''
  }
  if(!stake){
   selection.textContent='Tap a pick to place a chip'
   status.textContent='Choose a number or a group'
   return
  }
  const hits=seq.filter(n=>won(pick,n)).length
  selection.textContent=pick+' · '+count(stake)+' · '+(100*hits/seq.length).toFixed(1)+'% chance · +'+count(award(pick)*stake)
  status.textContent=stake===chips?'All chips placed': 'Tap the same pick to add a chip'
 }
 rack()
 // Only count time spent at the empty table, never time in a nested room.
 let emptyTime=0,emptySince=null,emptyTimer
 function atTable(){
  return casino.open&&!chips&&!busy&&!travel&&!document.hidden&&!safe.open&&
   !ui.querySelector('dialog[open]:not(#casino)')&&
   !Array.from(document.querySelectorAll('body > div')).some(el=>el.shadowRoot?.querySelector('#study[open]'))
 }
 function syncEmpty(){
  clearTimeout(emptyTimer)
  const now=performance.now()
  if(emptySince!==null)emptyTime+=now-emptySince
  emptySince=null
  if(chips||!casino.open){emptyTime=0;return}
  if(!atTable())return
  if(emptyTime>=30000){
   if(holdId!==null)return
   emptyTime=0;openNightCafe();return
  }
  emptySince=now
  emptyTimer=setTimeout(syncEmpty,Math.ceil(30000-emptyTime))
 }
 function openNightCafe(){
  const cafe=document.createElement('dialog'),frame=document.createElement('iframe')
  cafe.className='afterSalon';cafe.setAttribute('aria-label','Café des Poètes')
  frame.title='Café des Poètes'
  function receive(e){
   if(!cafe.open||e.source!==frame.contentWindow||e.origin!==location.origin)return
   if(e.data==='cafeReturn')cafe.close()
   if(e.data==='midwayGate')location.replace('midway.html')
  }
  window.addEventListener('message',receive)
  cafe.onclose=()=>{
   window.removeEventListener('message',receive);cafe.remove()
   if(casino.open)refill.focus({preventScroll:true})
   syncEmpty()
  }
  frame.onload=()=>{if(cafe.open){frame.focus();if(!still())frame.animate([{opacity:0},{opacity:1}],1050)}}
  frame.src='cafe.html?from=salon'+(quiet?'#quiet':'')
  cafe.append(frame);ui.append(cafe);cafe.showModal()
  if(!still())cafe.animate([{opacity:0},{opacity:1}],650)
 }
 document.addEventListener('visibilitychange',syncEmpty)
 casino.addEventListener('close',syncEmpty)
 safe.addEventListener('close',syncEmpty)
 const refill=q('#selection')
 let holdId=null,refillTimer
 function cancelRefill(){
  clearTimeout(refillTimer);holdId=null;queueMicrotask(syncEmpty)
 }
 function startRefill(id){
  if(holdId!==null||chips||busy||!casino.open||document.hidden)return
  holdId=id
  refillTimer=setTimeout(()=>{
   if(holdId!==id||chips||busy||!casino.open||document.hidden)return cancelRefill()
   resetHand()
   status.textContent='Five blue chips · Choose a number or a group'
   tick(0)
  },10000)
 }
 refill.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||chips)return
  e.preventDefault();refill.setPointerCapture(e.pointerId);startRefill(e.pointerId)
 }
 refill.onpointermove=e=>{
  if(e.pointerId!==holdId)return
  const r=refill.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cancelRefill()
 }
 refill.onpointerup=refill.onlostpointercapture=refill.onpointercancel=e=>{if(holdId===e.pointerId)cancelRefill()}
 refill.oncontextmenu=e=>{if(!chips)e.preventDefault()}
 refill.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)startRefill(e.key)}}
 refill.onkeyup=e=>{if(holdId===e.key)cancelRefill()}
 refill.onblur=cancelRefill
 window.addEventListener('blur',cancelRefill)
 document.addEventListener('visibilitychange',cancelRefill)
 casino.addEventListener('close',cancelRefill)
 function resetHand(){
  cancelRefill()
  for(const name of ['tabindex','role','aria-label'])refill.removeAttribute(name)
  chips=5;stake=0;pick=null;place()
  board.inert=false
  board.querySelector('.hit')?.classList.remove('hit')
 }
 board.onclick=e=>{
  const b=e.target.closest('[data-pick]')
  if(!b||busy||travel||!chips)return
  if(!pick||pick===b.dataset.pick)stake=Math.min(chips,stake+1)
  pick=b.dataset.pick
  board.querySelector('.hit')?.classList.remove('hit')
  place()
 }
 undo.onclick=()=>{
  if(busy||travel||!stake)return
  stake--
  if(!stake)pick=null
  place()
 }
 q('#portrait').onclick=()=>{
  if(busy||travel)return
  openLock(()=>q('#portrait').focus(),()=>{casino.close();leaveTable()},true);syncEmpty()
 }
 q('#lamps').onclick=async()=>{
  if(busy||travel)return
  travel=true;syncEmpty()
  const id=round
  if(!still()){
   await q('#flare').animate([{opacity:0,transform:'scale(.02)'},{opacity:1,transform:'scale(1)'}],{duration:540,easing:'ease-in'}).finished
  }
  travel=false
  if(!casino.open||id!==round)return
  window.enterStudy(casino,null,q('#lamps'),leaveTable)
  for(const el of document.querySelectorAll('body > div'))el.shadowRoot?.querySelector('#study[open]')?.addEventListener('close',syncEmpty,{once:true})
 }
 casino.onkeydown=e=>e.stopPropagation()
 q('#casino .exit').onclick=()=>casino.close()
 casino.onclose=()=>{round++;busy=false;undo.disabled=spin.disabled=!stake;board.inert=!chips;wheel.getAnimations().forEach(a=>a.cancel());ball.getAnimations().forEach(a=>a.cancel());if(pick&&chips)status.textContent='Ready to spin'}
 spin.onclick=async()=>{
  if(!pick||busy||travel||!chips)return
  const id=++round,index=Math.floor(Math.random()*37),n=seq[index],duration=still()?120:4400
  busy=undo.disabled=spin.disabled=board.inert=true
  board.querySelector('.hit')?.classList.remove('hit')
  status.textContent='No more bets…'
  const to=turn+1080+Math.random()*360,target=to+index*360/37
  const end=target-360*(Math.ceil((target-orbit)/360)+5)
  const roll=(el,a,b)=>el.animate([{transform:'rotate('+a+'deg)'},{transform:'rotate('+b+'deg)'}],{duration,easing:'cubic-bezier(.12,.54,.23,1)'})
  try{await Promise.all([roll(wheel,turn,to).finished,roll(ball,orbit,end).finished])}catch{return}
  if(!casino.open||id!==round)return
  turn=to%360;orbit=end%360
  wheel.style.transform='rotate('+turn+'deg)';ball.style.transform='rotate('+orbit+'deg)'
  const delta=won(pick,n)?award(pick)*stake:-stake
  chips+=delta
  stake=0;pick=null;place()
  status.textContent=n+' '+color(n)+' · '+(delta>0?'+':'−')+count(Math.abs(delta))
  board.querySelector('[data-pick="'+n+'"]').classList.add('hit')
  const chip=document.createElement('b'),history=q('#history')
  chip.className=color(n);chip.textContent=n;history.prepend(chip)
  if(history.children.length>7)history.lastChild.remove()
  busy=false
  board.inert=!chips
  if(!chips){
   status.textContent+=' · Out of chips'
   syncEmpty()
   refill.textContent='Round over'
   refill.tabIndex=0;refill.setAttribute('role','button')
   refill.setAttribute('aria-label','Round over. Hold for ten seconds to replenish chips')
   q('#casino .exit').focus()
  }
 }
})()

