;(()=>{
const key=new URLSearchParams(location.search).get('scene')
if(!key)return
const d=s=>document.querySelector(s),show=s=>d(s).scrollIntoView({block:'center',behavior:'instant'}),trip=s=>{for(let i=0;i<3;i++)d(s).click()}
const env={j:'future',m:'bridge',s:'stone',g:'jungle:future',o:'ocean:future',c:'corsa'}
const world=env[key]||(/^r[jmsgoc]$/.test(key)&&env[key.slice(1)])||env[({vis:'m',cave:'s',wall:'s',radio:'g',secret:'g',chests:'o',stand:'c',car:'c',whale:'o',dive:'o',city:'o',vault:'o',obs:'o',aqua:'o',museum:'o',tape:'o',tv:'o',chart:'o',drive:'c',road:'c'})[key]]
if(world)window.returnToScene(world)
const btn={cab:'cabinetKey',blue:'blueKey',slide:'slideKey',micro:'sxLaunch',cut:'cutKey',theater:'radarProjector'}
const block={slot:'ideaEngine',radio:'canopyTV',secret:'canopyTV',cave:'caveQuiz',chests:'treasureDive',stand:'officina27',ticket:'ideaEngine',stream:'drift'}
const run=()=>{
 if(btn[key])return d('#'+btn[key]).onclick({stopPropagation(){},currentTarget:d('#'+btn[key])})
 if(block[key])show('#'+block[key])
 if(/^r[jmsgoc]$/.test(key))return window.previewFlight()
 if(['study','mix','map','type','scope','papers'].includes(key)){
 window.previewStudy();if(key!=='study')setTimeout(()=>window.previewDesk(key),1100);return
 }
 if(['city','obs','aqua','museum'].includes(key)){
 openAtlantis();if(key!=='city')d('#treasureDive').shadowRoot.querySelector('#'+({obs:'observatory',museum:'museum',aqua:'conservatory'})[key]).click();return
 }
 if(['vault','tv','tape'].includes(key)){combinationVault();if(key!=='vault')setTimeout(()=>window.previewReel(key),600);return}
 const actions={
 nav:()=>scrollTo(0,0),dest:()=>routes(),project:()=>{pos=destinations.length-1;routes();d('#enterWorld').click()},log:()=>missions(),audio:()=>brief(d('.brief')),search:()=>searchAll(),hud:()=>setHUD(true),passport:()=>window.previewBook(),metrics:()=>trip('.stat'),timeline:()=>show('#plot'),spectrum:()=>show('#ring'),radar:()=>show('.radar'),
 jump:()=>window.previewFlight(key),inspect:()=>window.previewFlight(key),ticket:()=>window.previewTicket(),train:()=>trip('#expressStation button'),vis:()=>d('#holoDeck').shadowRoot.querySelector('#expand').click(),wall:()=>d('#caveQuiz').shadowRoot.querySelector('#hands').showModal(),secret:()=>d('#canopyTV').shadowRoot.querySelector('#aerial').click(),car:()=>trip('#fiatPass'),whale:()=>trip('#subHatch'),drive:()=>garageCinema(true),road:()=>{garageCinema(true);window.previewRoad()},branch:()=>openRadarBranch(d('#wheelKey'),false),reef:()=>openRadarBranch(d('#wheelKey'),true),stars:()=>openProjectAtlas(d('#atlasKey')),brain:()=>openBrainNetwork(d('#brainKey')),paint:()=>openAtelier(),retro:()=>window.previewRetro(),sizzle:()=>trip('#driftTitle'),lock:()=>openCombination(()=>{},()=>{}),casino:()=>window.previewCasino(),agora:()=>openAgora(),talk:()=>{openAgora();window.previewTalk()},dive:()=>d('#treasureDive').shadowRoot.querySelector('.crab').click(),chart:()=>openSeaChart()}
 actions[key]?.()
}
setTimeout(run,180)
})()
