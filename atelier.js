;(()=>{
const originals=[["studio-epochs.webp", "A History of Art"], ["studio-forest.webp", "The Brick Forest"], ["studio-rain.webp", "The Orange Umbrella"], ["studio-path.webp", "A Path of Color"]]

const feed='https://widgets.pinterest.com/v3/pidgets/boards/Commingledbits/digital-art/pins/'
const backup=[["https://i.pinimg.com/564x/1a/84/70/1a8470b7b2582ee712173fd78a18a393.jpg", "548242954664682518"], ["https://i.pinimg.com/564x/61/f3/3b/61f33b9612da48ad4db3d648e4cf5432.jpg", "548242954664682510"], ["https://i.pinimg.com/564x/26/b0/b4/26b0b4b5b85fbef0bb6426fc6f33fb6d.jpg", "548242954664682508"], ["https://i.pinimg.com/564x/b9/ba/6d/b9ba6d58a9a6f5fda5c9376bf0fa9f65.jpg", "548242954664682507"], ["https://i.pinimg.com/564x/03/7c/2f/037c2f3da4059bb101d733122383ec88.jpg", "548242954664682506"], ["https://i.pinimg.com/564x/20/d0/e1/20d0e161e969dfdb2bc2f43292ecc58a.jpg", "548242954664682505"], ["https://i.pinimg.com/564x/f4/2f/28/f42f28c8b68a7cc725d3e93ef00b126a.jpg", "548242954664682503"], ["https://i.pinimg.com/564x/1a/84/70/1a8470b7b2582ee712173fd78a18a393.jpg", "548242954664682502"], ["https://i.pinimg.com/564x/5d/ed/c5/5dedc5e305427fcaabf81aa30202fe69.jpg", "548242954664682500"]]
let recent=backup
function pins(data){
 const result=[]
 for(const pin of data?.data?.pins||[]){
  const url=pin.images?.['564x']?.url||pin.images?.['236x']?.url
  if(!/^https:\/\/i\.pinimg\.com\//.test(url)||!/^\d+$/.test(pin.id))continue
  result.push([url,String(pin.id)])
  if(result.length===10)break
 }
 return result
}
window.openAtelier=()=>{
 let source="digital"
 let works=recent.slice(),refreshing=false,changed=false
 const controller=new AbortController()

 let at=0
 const host=document.createElement('div')
 document.body.append(host)
 const ui=host.attachShadow({mode:'open'})
 ui.innerHTML=`<style>
 dialog{margin:0;border:0;padding:0;width:100%;height:100%;max-width:none;max-height:none;background:#120904;color:#ffecc6;font:16px Georgia,serif;overflow:hidden}
 .room{position:absolute;width:min(max(123vw,191dvh),calc(131vw - 48px));aspect-ratio:1672/941;left:50%;top:54%;transform:translate(-50%,-50%);background:url(atelier.webp) center/100% 100%}
 @media(max-aspect-ratio:4/3){dialog:not(.zoom) .room{mask-image:linear-gradient(transparent,#000 10%,#000 90%,transparent)}}
 .room:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 23% 9% at 25% 30%,#ffbd7040,transparent);transform:skewY(14deg);animation:sun 8s ease-in-out infinite alternate;pointer-events:none}
 @keyframes sun{to{opacity:.28;translate:1% 1%}}
 @media(prefers-reduced-motion:reduce){.room:before{animation:none}}
 header,footer{position:absolute;left:0;right:0;text-align:center;padding:20px 4px;background:linear-gradient(#100803eb,transparent);text-shadow:0 2px 6px black}
 header{top:0;font:italic bold clamp(22px,4vh,44px) Georgia}
 footer{bottom:0;background:linear-gradient(transparent,#100703f5 45%);padding-top:40px}
 button{font:inherit;cursor:pointer;color:inherit;background:#21140dcc;border:1px solid #c69252aa;border-radius:30px;padding:10px 15px;min-height:42px}
 button:hover,button:focus-visible{border-color:#ffdc98;box-shadow:0 0 16px #ffc57166}
 .back{position:absolute;left:14.35%;top:49%;transform:translate(-50%,-50%);width:max(44px,3%);height:max(44px,6%);padding:0;border:0;background:transparent}
 .back:hover{box-shadow:none}
 .back:focus-visible{outline:2px solid #ffe4ad;outline-offset:1px}
 .bust{position:absolute;left:68%;top:46%;width:4.7%;height:10%;min-width:0;min-height:0;transform:translate(-50%,-50%);background:none;padding:0;border:0}
 .bust:is(:hover,:focus-visible){box-shadow:none;background:radial-gradient(ellipse,#ffdf9344,transparent 72%)}
 .bust:focus-visible{outline:2px solid #ffda86}
 .zoom .bust,.zoom .back,.zoom .lamp{display:none}
 .lamp{position:absolute;left:88.22%;top:43.3%;width:max(44px,4%);height:max(44px,7%);transform:translate(-50%,-50%);border-radius:50%}
 .lamp:before{content:'';position:absolute;inset:-15%;background:radial-gradient(closest-side,#fff4aacc,#ffad365e 28%,#ff810021 63%,transparent);animation:wick 3.7s ease-in-out infinite}
 @keyframes wick{0%,42%,77%,100%{opacity:.52}12%,49%,81%{opacity:.9}17%,45%,69%{opacity:.33}30%,62%,92%{opacity:.75}}
 .lamp:is(:hover,:focus-visible):before{animation:none;scale:1.25}
 .lamp:focus-visible{outline:2px solid #ffe4ad}
 @media(prefers-reduced-motion:reduce){.lamp:before{animation:none}}
 .backing{position:absolute;left:34.9282%;top:26.993%;width:30.2632%;height:34.86%;background:url(atelier-backing.webp) center/100% 100%;pointer-events:none}
 .room{container-type:inline-size}
 .canvas{position:absolute;left:50.06%;bottom:38.68%;width:var(--w,29%);height:var(--h,34%);transform:translateX(-50%);padding:0;border:0;border-radius:0;background:transparent;cursor:zoom-in}
 img{display:block;width:100%;height:100%;object-fit:contain}
 dialog:not(.zoom) .canvas{box-shadow:0 .12cqw .2cqw #110602aa,.45cqw .45cqw .9cqw #0b0403aa}
 dialog:not(.zoom) .canvas:after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 .09cqw #f6c782,inset 0 0 0 .28cqw #44200f,inset 0 0 0 .42cqw #be8746,inset 0 0 0 .52cqw #f6d496,inset 0 0 0 .74cqw #62381c,inset 0 0 1cqw 1cqw #1707004d;pointer-events:none}
 dialog:not(.zoom) .canvas img{filter:sepia(.07) brightness(.98)}
 .zoom .backing{display:none}
 .zoom .room{inset:0;width:100%;height:100%;transform:none;background:#0e0805f5}
 .zoom .canvas{inset:12% 4% 20%;width:92%;height:68%;transform:none;cursor:zoom-out}
 .zoom .room:before{display:none}
 output{display:block;margin:0 auto 10px;font:italic bold 21px Georgia}
 @media(max-aspect-ratio:1/1){dialog{background:radial-gradient(ellipse,#492710,#100703 72%)}header{font-size:23px}}
 .zoom .canvas img{filter:none}
 output a{color:inherit;text-decoration-thickness:1px;text-underline-offset:4px}
 .artSource{position:absolute;padding:0;min-height:0;background:transparent;border:0;border-radius:0;color:#fff1ce}
 .digital{left:25.55%;top:28.65%;width:9.1%;height:13.3%}
 .collection{left:66.25%;top:23.9%;width:7.5%;height:16.4%}
 .artSource:is(:hover,:focus-visible){box-shadow:0 0 14px #ffce78aa,inset 0 0 0 2px #ffe2a0}
 .artSource span{position:absolute;top:104%;left:50%;transform:translateX(-50%);font:italic 15px Georgia;white-space:nowrap;text-shadow:0 1px 2px #000;padding:4px 8px;background:#180c05e8;border-radius:2px;visibility:hidden}
 .artSource:is(:hover,:focus-visible) span{visibility:visible}
 .artSource[aria-pressed=true]:after{content:"";position:absolute;left:36%;right:36%;bottom:0;height:3px;background:#fdd798;box-shadow:0 0 7px #ffba4f}
 .zoom .artSource{display:none}
 @media(max-width:680px){.artSource{min-height:38px;min-width:34px}.artSource span{font-size:12px}}
 @media(min-aspect-ratio:2/1){dialog:not(.zoom) .room{width:111vw;top:56%}}
 .prev{margin-right:16px}
 </style><dialog aria-label="Painter’s Studio"><div class="room"><div class="backing"></div><button class="canvas"><img></button><button class="artSource digital" aria-pressed="true"><span>Digital art</span></button><button class="artSource collection" aria-pressed="false"><span>Studio originals</span></button><button class="bust" aria-label="Enter the Agora"></button><button class="back" aria-label="Leave Painter’s Studio"></button><a class="lamp" href="https://chatgpt.com/images/" target="_blank" rel="noopener noreferrer" aria-label="Open your ChatGPT Images in a new tab"></a></div>
 <header>Painter’s Studio</header>
 <footer><output aria-live="polite"></output><button class="prev" aria-label="Previous artwork">‹</button>
 <button class="next" aria-label="Next artwork">›</button></footer></dialog>`
 const q=s=>ui.querySelector(s), d=q('dialog'), img=q('img')
 // The tray and clamp are fixed in the original 1672 x 941 room.
 function fitPainting(){
  if(!img.naturalWidth)return
  const scale=Math.min(492/img.naturalWidth,(matchMedia('(max-aspect-ratio: 3/2)').matches?380:324)/img.naturalHeight)
  const canvas=q('.canvas')
  canvas.style.setProperty('--w',100*img.naturalWidth*scale/1672+'%')
  canvas.style.setProperty('--h',100*img.naturalHeight*scale/941+'%')
 }
 img.onload=fitPainting
 window.addEventListener('resize',fitPainting,{signal:controller.signal})
 function draw(step){
 if(step)changed=true
 at=(at+step+works.length)%works.length
 const [src,id]=works[at],board=works!==originals
 d.classList.toggle('board',board)
 q('.digital').setAttribute('aria-pressed',source==='digital')
 q('.collection').setAttribute('aria-pressed',source==='collection')
 const label=board?'Digital art · '+(at+1)+' / '+works.length:id
 const out=q('output')
 if(board){
  const link=document.createElement('a')
  link.href='https://www.pinterest.com/pin/'+id+'/'
  link.target='_blank';link.rel='noopener noreferrer'
  link.textContent=label+' ↗';link.setAttribute('aria-label',label+' on Pinterest')
  out.replaceChildren(link)
 }else out.textContent=label
 img.alt=label
 if(img.getAttribute('src')!==src)img.src=src
 if(img.complete)fitPainting()
 if(board&&works.length>1){const next=new Image();next.referrerPolicy="no-referrer";next.src=works[(at+1)%works.length][0]}
 q('.canvas').setAttribute('aria-label',(d.classList.contains('zoom')?'Reduce ':'Enlarge ')+label)
 }
 img.referrerPolicy='no-referrer'
 img.onerror=()=>{
  if(works===originals)return
  works.splice(at,1)
  if(!works.length)works=originals
  draw(0)
 }
 async function refresh(){
  if(source!=="digital"||refreshing||document.hidden||!d.open)return
  refreshing=true
  try{
   const response=await fetch(feed,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal})
   if(!response.ok)return
   const next=pins(await response.json())
   if(!next.length||!d.open)return
   recent=next
   if(source!=="digital")return
   const index=next.findIndex(([url,id])=>id===works[at][1])
   if((changed||d.classList.contains('zoom'))&&index<0)return
   at=changed||d.classList.contains('zoom')?index:0
   works=next.slice();draw(0)
  }catch{/* Keep the last successful collection when Pinterest is unavailable. */}
  finally{refreshing=false}
 }
 function choose(name){
  source=name;at=0;changed=false
  works=name==='digital'?recent.slice():originals
  draw(0)
  if(name==='digital')refresh()
 }
 q('.digital').onclick=()=>choose('digital')
 q('.collection').onclick=()=>choose('collection')
 q('.canvas').onclick=()=>{d.classList.toggle('zoom');draw(0)}
 q('.bust').onclick=()=>window.openAgora()
 q('.prev').onclick=()=>draw(-1)
 q('.next').onclick=()=>draw(1)
 q('.back').onclick=()=>d.close()
 d.onkeydown=e=>{e.stopPropagation();if(e.key==='ArrowLeft')draw(-1);if(e.key==='ArrowRight')draw(1)}
 d.oncancel=e=>{if(d.classList.contains('zoom')){e.preventDefault();q('.canvas').click()}}
 const timer=setInterval(refresh,300000)
 document.addEventListener('visibilitychange',refresh,{signal:controller.signal})
 d.onclose=()=>{clearInterval(timer);controller.abort();host.remove()}
 d.showModal();window.recordRoom?.('atelierKey');draw(0);refresh()
}
if(new URLSearchParams(location.search).get('studio')==='paint'){
 window.addEventListener('DOMContentLoaded',()=>window.openAtelier(),{once:true})
}
})()
