;(()=>{
const data=synapseData.slice(0,12),files=synapseData[12],base=root+'projects/'
const colors=['#57f8ed','#ffb567','#e792ff','#6dfac2','#f899bd','#87baff','#56f6ed','#ffe78f','#b3a2ff','#7cf7bf','#ff9982','#74bcff']
const groups=data.map((_,i)=>files.filter(f=>f[3].includes(i)))
const links=[]
groups.forEach((a,i)=>groups.forEach((b,j)=>{if(j>i){const shared=a.filter(f=>b.includes(f));if(shared.length)links.push([i,j,shared])}}))
const scope=document.createElement('dialog')
scope.id='synapse';scope.setAttribute('aria-label','Project microscope')
scope.innerHTML=`<div class="sxBar"><strong>✧ SYNAPSE <em>01</em></strong><button class="sxHome" aria-label="Back to projects" title="Back to projects">←</button><a href="${base}" target="_blank" rel="noopener">Journal ↗</a><button class="sxExit" aria-label="Close microscope">×</button></div>
<div class="sxField"><canvas aria-hidden="true"></canvas><div class="sxCells"></div></div>
<div class="sxInfo"><span>Choose a cell to explore its artifacts. Bright paths connect projects that share work.</span></div><div class="sxTray" hidden></div>`
document.body.append(scope)
const q=s=>scope.querySelector(s),tray=q('.sxTray'),field=q('.sxField'),canvas=q('canvas'),g=canvas.getContext('2d')
const make=(p,tag,t)=>{const el=document.createElement(tag);el.textContent=t;p.append(el);return el}
const button=(p,t,f)=>{const b=make(p,'button',t);b.onclick=f;return b}
function link(p,t,u){const a=make(p,'a',t+' ↗');a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a}
let frame,selected=-1,filter='',pair=-1
const cards=data.map(([name],i)=>{
 const b=button(q('.sxCells'),'',()=>project(i))
 b.style.setProperty('--ink',colors[i])
 make(b,'b',name);make(b,'small',groups[i].length?groups[i].length+' artifacts':'Project overview')
 b.onmouseenter=b.onfocus=()=>{if(!tray.hidden)return;selected=i;highlight()}
 b.onmouseleave=()=>{if(!tray.hidden)return;selected=-1;highlight()}
 return b
})
function highlight(){
 const shared=links.filter(l=>l[0]===selected||l[1]===selected)
 cards.forEach((b,i)=>b.classList.toggle('lit',i===selected||shared.some(l=>l[0]===i||l[1]===i)))
 q('.sxInfo span').textContent=selected<0?'Select a project cell. Bright paths show shared artifacts.':data[selected][0]+' · '+(shared.length?shared.length+' connected projects':'No shared artifacts recorded')
 paint()
}
const noise=x=>{const n=Math.sin(x*64.82+4)*30245;return n-Math.floor(n)}
const plate=document.createElement('canvas')
let points=[]
function draw(){
 if(!scope.open||!tray.hidden)return
 const w=field.clientWidth,h=field.clientHeight,d=Math.min(devicePixelRatio,1.5)
 canvas.width=plate.width=w*d;canvas.height=plate.height=h*d
 const c=plate.getContext('2d');c.scale(d,d)
 const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 for(let i=1;i<1400;i++)dot(noise(i)*w,noise(i+1420)*h,noise(i+70)**4*2+.25,i%3?'#7ccaff44':'#a495ff55')
 points=cards.map(b=>[b.offsetLeft+b.offsetWidth/2,b.offsetTop+b.offsetHeight*.37])
 const R=Math.min(46,w<650?w/14:w/30,h/15)
 points.forEach(([x,y],i)=>{
  const col=colors[i]
  const glow=c.createRadialGradient(x,y,0,x,y,R*3.6)
  glow.addColorStop(0,col+'87');glow.addColorStop(.45,col+'21');glow.addColorStop(1,col+'00')
  dot(x,y,R*3.6,glow)
  function branch(a,b,dir,len,n,k){
   const X=a+Math.cos(dir)*len,Y=b+Math.sin(dir)*len
   c.strokeStyle=col+(n>2?'9c':'65');c.lineWidth=n*.52;c.beginPath();c.moveTo(a,b)
   c.quadraticCurveTo((X+a)/2+len*.2,(Y+b)/2-len*.14,X,Y);c.stroke()
   if(n){branch(X,Y,dir+noise(k)-.5,len*.79,n-1,k+101);branch(X,Y,dir+(noise(k+8)>.5?1:-1)*(.4+noise(k+40)),len*.58,n-1,k+37)}
   else dot(X,Y,noise(k)*1.2,col+'a0')
  }
  for(let j=0;j<13;j++)branch(x,y,j*.49+i,R*(.55+noise(i*78+j)),4,i*100+j)
  c.shadowColor=col;c.shadowBlur=12
  dot(x,y,R*.61,col+'66');dot(x,y,R*.48,'#071732')
  c.strokeStyle=col;c.lineWidth=1.6;c.stroke()
  for(let j=0;j<38;j++){const r=noise(j+i)*R*.46;dot(x+r*Math.cos(j),y+r*Math.sin(j),1.3,col)}
  dot(x,y,R*.21,col);dot(x-R*.04,y-R*.04,R*.105,'white');c.shadowBlur=0
 })
 paint()
}
function paint(){
 if(!points.length)return
 g.clearRect(0,0,canvas.width,canvas.height);g.drawImage(plate,0,0)
 g.save();const d=canvas.width/field.clientWidth;g.scale(d,d)
 for(const [i,j] of links){
  const [x,y]=points[i],[X,Y]=points[j],bend=(j-i>3?1:-1)*33
  const hot=selected===i||selected===j
  g.strokeStyle=hot?'#fff7ab':selected<0?'#92f9ffad':'#91ccfd30'
  g.shadowColor=g.strokeStyle;g.shadowBlur=9;g.lineWidth=hot?3:1.5
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)/2,(y+Y)/2+bend,X,Y);g.stroke()
  const t=quiet?.5:(performance.now()/2400+i*.23)%1
  g.fillStyle=g.strokeStyle;g.beginPath();g.arc(x+(X-x)*t,y+(Y-y)*t+2*t*(1-t)*bend,hot?5:3,0,7);g.fill()
 }
 g.restore()
}
function loop(){cancelAnimationFrame(frame);if(!scope.open||!tray.hidden||quiet)return;paint();frame=requestAnimationFrame(loop)}
new ResizeObserver(draw).observe(field)
function home(){
 tray.hidden=true;tray.replaceChildren();selected=-1;scope.classList.remove('inside')
 draw();highlight();loop()
}
function project(i,j=-1,query=''){
 window.travelStamp?.(i);if(j>=0)window.travelStamp?.(j)
 selected=i;pair=j;filter=query
 scope.classList.add('inside');tray.hidden=false;tray.replaceChildren();tray.scrollTop=0
 tray.style.setProperty('--ink',colors[i])
 const head=make(tray,'div','');head.className='sxIntro'
 make(head,'small',j<0?'40×　/　PROJECT':'40×　/　SHARED ARTIFACTS')
 make(head,'h2',data[i][0]+(j<0?'':' × '+data[j][0]))
 if(j<0)make(head,'p',data[i][1])
 link(head,'Project page',base+data[i][2])
 if(j>=0)button(head,'All '+data[i][0],()=>project(i))
 else for(const [l,r,f] of links.filter(a=>a[0]===i||a[1]===i)){
  const k=l===i?r:l;button(head,'↝ '+data[k][0]+' · '+f.length,()=>project(i,k))
 }
 const items=groups[i].filter(f=>j<0||f[3].includes(j))
 if(!items.length){make(tray,'p','No artifacts are linked yet. Follow the project page for updates.');return}
 const search=make(tray,'input','');search.type='search';search.placeholder='Search these artifacts';search.setAttribute('aria-label',search.placeholder);search.value=query
 const count=make(tray,'small',''),grid=make(tray,'div','');grid.className='sxGrid'
 function populate(){
  filter=search.value;grid.replaceChildren()
  const hits=items.filter(f=>(f[0]+' '+f[4]+' '+f[5]).toLowerCase().includes(filter.trim().toLowerCase()))
  count.textContent=hits.length+' / '+items.length
  for(const f of hits){
   const tile=button(grid,'',()=>detail(f))
   photo(tile,f);make(tile,'small',f[4]);make(tile,'b',f[0])
  }
 }
 search.oninput=populate;populate()
 if(!quiet)tray.animate([{opacity:.2,transform:'scale(.91)'},{opacity:1,transform:'none'}],320)
 head.querySelector('a').focus({preventScroll:true})
}
function photo(p,f){
 if(!f[2])return
 const img=make(p,'img','');img.alt='';img.loading='lazy';img.onerror=()=>img.remove();img.src=f[2]
}
function detail(f){
 window.travelStamp?.(f[1])
 const pos=tray.scrollTop
 tray.replaceChildren();tray.scrollTop=0
 const panel=make(tray,'div','');panel.className='sxDetail'
 button(panel,'← '+data[selected][0],()=>{project(selected,pair,filter);tray.scrollTop=pos}).focus()
 make(panel,'small','100×　/　'+f[4]);make(panel,'h2',f[0]);photo(panel,f);make(panel,'p',f[5])
 link(panel,f[6]?'Open original · sign-in may be required':'Open original',f[1])
 for(const k of f[3])if(k!==selected)button(panel,'Also in '+data[k][0],()=>project(k))
}
q('.sxHome').onclick=home;q('.sxExit').onclick=()=>scope.close()
scope.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'&&!tray.hidden){e.preventDefault();home();cards[0].focus()}}
scope.onclose=()=>cancelAnimationFrame(frame)
const radar=document.querySelector('.radarFace')
function enter(){if(scope.open)return;scope.showModal();window.recordRoom?.('sxLaunch');home();if(!quiet)scope.animate([{opacity:0,scale:.65},{opacity:1,scale:1}],420)}
radar.addEventListener('click',e=>{if(e.target.closest('button')||e.detail!==3)return;const r=radar.getBoundingClientRect();if(Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)<r.width*.16)enter()})
const launch=button(document.querySelector('.radar .readout h2'),'',enter)
launch.id='sxLaunch'
launch.title='Project microscope'
launch.setAttribute('aria-label',launch.title)
launch.innerHTML='<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 25h20M15 25a8 8 0 0 0 2-15.75M5 19h10M10 14l-1 2M15 5l1-2m-2-1 4 2M8 13l5-9 5 2.8-5 9z"/><circle cx="17" cy="10" r="2.2" fill="#082e3d"/></svg>'
})()
