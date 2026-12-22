;(()=>{
const groups=[
['At the console','brief:Professional briefing|week:Weekly print brief|feature:Featured media|nav:Flight deck|dest:Destinations|project:Project gallery|log:Mission log|audio:Activity briefing|search:Journal search|hud:Heads Up Display|passport:Explorer’s passport'],
['Instruments','metrics:Gauge details|timeline:Activity timeline|spectrum:Format spectrum|stream:Artifact stream|radar:Artifact radar|micro:Project Microscope|stars:Project Constellation|brain:Neural Network|slot:Artifact reels|ticket:Golden ticket|inspect:Artifact inspection|jump:Random portal'],
['On the move','rj:Hyperspeed|rm:Warp Speed|rs:Canyon run|rg:Jungle expedition|ro:Undersea run|rc:Corsa 27 race|train:Express train|stand:Edicola 27|car:Passing car|road:End-of-reel map|drive:Cinema 27'],
['Hidden signals','branch:Butterfly Effect|reef:Connected Reef|radio:Jungle Radio|secret:Channel 13|vis:Digital Visualizer|cave:Cave painting|wall:Handprint wall|retro:Retrospective|time:Time Machine|sizzle:Sizzle Reel|chests:Treasure chests|dive:Sunlit Lagoon'],
['Beneath the waves','whale:Whale encounter|city:Atlantis|obs:Observatory|museum:Museum|aqua:Aquarium|vault:Media Vault|web:Webpage Archive|chart:Pirate chart|tv:Vault television|tape:Reel-to-reel'],
['The workshops','theater:Projection Room|cut:Cutting Room Floor|cab:Curiosity Cabinet|blue:Blueprint Room|slide:Slide Table|paint:Painter’s Studio|agora:Agora|talk:Philosopher dialogue|lock:Time Safe|casino:Salon 29'],
['After hours','study:Secret Study|mix:Inspiration Machine|scope:Telescope|type:Typewriter|papers:Loose sheets|globe:Study globe|library:Moonlit Library|guide:Student Guide|projector:Pierrot Slide Room|paris:Café des Poètes'],
['The carnival','rack:Rack Ball Toss|midway:Midnight Midway|mcafe:Paris Café|jazz:Village After Hours|canopy:Canopy Penthouse|billiards:Blue Velvet Billiards|sideshow:Midnight Sideshow|beer:Beer Garden|beach:Moonlight Beach'],
['Architecture of Influence','rotunda:Upper Library|nursery:The Nursery|volume2:Building 58|volume3:The Original|volume4:The Desert of the Real|volume5:The Festival|volume6:The Open Door'],
['The Academic Years','lab:The Night Lab|map:Academic road map|capemay:Cape May · Coast Guard boot camp|harrison:Fort Benjamin Harrison · Public Affairs|lowry:Lowry AFB · Photojournalism|parkland:Parkland College|denver:CU Denver · Auraria|siu:Southern Illinois|portrait:Portrait Gallery|typewall:Type Room|darkroom:Darkroom|parlor:Denver Photo Gallery|hall:Gallery Hall|eighties:1980s Gallery|nineties:1990s Gallery|student:Student Gallery · BFA|church:Student Work|maclab:North Classroom · Mac Lab|critique:Critique Room|hopper:Card Reader|suite87:Tape Edit Suite|vpdisc:Video Professor · Photoshop|nreldisc:NREL · Renewable Energy|designDisc:Elements of Design|redrocks:Red Rocks Community College|illinois:Illinois Urbana-Champaign|ceps:CU Boulder · CEPS|practices:Sustainable Practices|cepsMix:Live session production'],
['Miniature Museum','mini:Museum rotunda|case0:Village After Hours|case1:Café des Poètes|case2:Blue Velvet Billiards|case3:The Darkroom|case4:Canopy Penthouse|case5:Painter’s Studio'],
['Independent rooms','booth:Broadcast Control|pool:Pool Garden|press:Press Room']
].map(([title,list])=>[title,list.split('|').map(x=>x.split(':'))])
const key='jetson.folio.1.',valid=new Set(groups.flatMap(g=>g[1].map(x=>x[0])))
let bypass=location.hash==='#wheel-preview'||new URLSearchParams(location.search).has('scene')
const visited=id=>{try{return !!localStorage.getItem(key+id)}catch{return false}}
function stamp(id){
 if(bypass||!valid.has(id)||window.folioTest?.()||visited(id))return
 try{localStorage.setItem(key+id,'1')}catch{}
}
window.folioStamp=stamp
try{
 const past=JSON.parse(localStorage.getItem('jetson.midway.visited.v1'))||[]
 const places={'Paris Café':'mcafe','Jazz Club':'jazz','Canopy Penthouse':'canopy','Billiards':'billiards','Sideshow':'sideshow','Beer Garden':'beer','Moonlight Beach':'beach'}
 for(const name of past)stamp(places[name])
 const old=JSON.parse(localStorage.getItem('jetson.discovery.v1'))||{}
 if(old.branchKey)stamp(old.reef?'reef':'branch')
 for(const temple of old.temples||[])stamp(({observatory:'obs',museum:'museum',conservatory:'aqua'})[temple])
}catch{}
window.ledger={groups,visited}
const file=location.pathname.split('/').pop(),n=new URLSearchParams(location.search).get('v')
stamp(({'':'nav','index.html':'nav','briefing.html':'brief','weekly-brief.html':'week','pierrot.html':'library','rotunda.html':'rotunda','influence.html':'volume'+n,'nursery.html':'nursery','miniatures.html':'mini','cafe.html':'paris','chronoscope.html':'time','web-archive.html':'web','Card-Reader.html':'hopper','Tape-Edit-Suite.html':'suite87','Pool-Garden.html':'pool','Press-Room.html':'press','Broadcast-Control.html':'booth'})[file])
if(file==='index.html'||!file){
 document.addEventListener('DOMContentLoaded',()=>{
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)stamp(e.target.dataset.folio)}),{threshold:.15})
 for(const [s,id] of Object.entries({'#plot':'timeline','#ring':'spectrum','.radar':'radar','.driftHead':'stream'})){
 const el=document.querySelector(s);if(el){el.dataset.folio=id;io.observe(el)}
 }
 })
}
})()

