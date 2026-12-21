;(()=>{
const sky=document.querySelector('.wind .sky')
const canvas=document.createElement('canvas')
canvas.width=2172;canvas.height=724;canvas.setAttribute('aria-hidden','true')
sky.append(canvas)
const ctx=canvas.getContext('2d')
ctx.scale(2,2)
const paints=[['#ff7851','#da2515','#740f16'],['#fff8cd','#ffae46','#9d4318'],['#e1ffff','#27b3bf','#115276'],['#ffc7ac','#d93528','#761122']]
function vehicle(x,y,size,dx,dy,paint,alpha){
ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.scale(size,size)
const angle=Math.atan2(dy*2.9,dx),c=Math.cos(angle),s=Math.sin(angle)
const point=([u,v,h])=>[u*c-v*s,(u*s+v*c)*.345-h]
function poly(color,...vertices){
 ctx.fillStyle=color;ctx.beginPath()
 for(const p of vertices)ctx.lineTo(...point(p))
 ctx.closePath();ctx.fill()
}
function lamp(u,v,h,r,color){
 const [a,b]=point([u,v,h]);ctx.fillStyle=color;ctx.shadowBlur=8*size;ctx.shadowColor=color
 ctx.beginPath();ctx.ellipse(a,b,r,r*.62,0,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0
}
ctx.fillStyle='#24143377';ctx.beginPath();ctx.ellipse(0,1,24,8,Math.atan2(dy,dx),0,Math.PI*2);ctx.fill()
for(const v of [-6,6]){
const [a,b]=point([-23,v,4]),[d,e]=point([-67,v,4])
const trail=ctx.createLinearGradient(a,b,d,e);trail.addColorStop(0,'#80ffffef');trail.addColorStop(1,'#1dffff00')
poly(trail,[-21,v-1.4,4],[-21,v+1.4,4],[-67,v,4])
}
const [light,body,shade]=paint
const base=[[23,-7,6],[23,7,6],[12,10,8],[-22,10,9],[-22,-10,9],[12,-10,8]]
for(let i=0;i<6;i++){
 let a=base[i],b=base[(i+1)%6]
 if(point(a)[0]<point(b)[0])continue
 poly(shade,a,b,[b[0],b[1],2],[a[0],a[1],2])
 poly('#ffdaa0',[a[0],a[1],4],[b[0],b[1],4],[b[0],b[1],3],[a[0],a[1],3])
}
poly(body,...base)
poly(light,[22,-6,6],[12,-9,8],[-22,-9,9],[-20,-8,9],[12,-8,8])
poly('#132940',[-13,-8,9],[10,-8,9],[10,8,9],[-13,8,9])
poly('#294a66',[-13,-8,9],[-7,-6,15],[3,-6,15],[10,-8,9],[10,8,9],[3,6,15],[-7,6,15],[-13,8,9])
poly('#ffc897',[-8,-6,15],[3,-6,15],[3,6,15],[-8,6,15])
poly(body,[-7,-5,15],[2,-5,15],[2,6,15],[-7,6,15])
for(const v of [-9,9]){
 poly(body,[-24,v,12],[-9,v,8],[-22,v,7])
 poly(light,[-24,v,12],[-9,v,8],[-23,v,11])
}
for(const v of [-6,6])lamp(s>0?23:-22,v,5,2.3,s>0?'#fff6bd':'#8cffff')
ctx.restore()
}
const lanes=[
 [14,5,[[110,314,1.38],[236,283,1.05],[328,261,.79],[380,247,.59],[397,237,.45],[389,230,.39],[360,222,.32],[318,215,.28],[275,210,.24],[238,205,.2],[218,201,.16],[226,196,.13],[253,193,.09],[283,192,.06]]],
 [13,5,[[857,273,1.15],[762,255,.86],[698,242,.7],[656,232,.53],[636,225,.42],[634,220,.34],[650,215,.27],[682,210,.22],[712,207,.17],[735,203,.12],[751,201,.07]]],
 [10,3,[[413,322,1.7],[458,290,1.28],[488,268,.94],[508,250,.69],[521,236,.48],[531,225,.33],[538,217,.22],[543,211,.13],[546,207,.07]]],
 [10,3,[[555,207,.06],[560,212,.1],[566,218,.16],[575,227,.24],[585,238,.36],[600,253,.53],[620,272,.8],[645,297,1.07],[670,321,1.42]]]
]
function sample(path,t){
 const u=t*(path.length-1),i=Math.floor(u),f=u-i
 const [a,b,c,d]=[-1,0,1,2].map(k=>path[Math.max(0,Math.min(path.length-1,i+k))])
 return b.map((v,j)=>v+.5*f*(c[j]-a[j]+f*(2*a[j]-5*v+4*c[j]-d[j]+f*(3*(v-c[j])+d[j]-a[j]))))
}
let time=0,prev=0,id=0,visible=true
function draw(now){
 if(now-prev>=32){
 time+=Math.min(80,now-prev)/1000;prev=now
 ctx.clearRect(0,0,1086,362)
 const cars=[]
 lanes.forEach(([duration,count,path],lane)=>{
 for(let j=0;j<count;j++){
 const t=(time/duration+j/count+.078+lane*.054)%1
 const [x,y,z]=sample(path,t),[a,b]=sample(path,Math.min(1,t+.002))
 cars.push([x,y,z,a-x,b-y,paints[(j+lane)%4],Math.min(1,t*26,(1-t)*22)])
 }})
 cars.sort((a,b)=>a[1]-b[1]).forEach(car=>vehicle(...car))
 }
 id=requestAnimationFrame(draw)
}
function sync(){
 cancelAnimationFrame(id)
 if(document.body.matches('.hud:not(.paused):not(.ocean):not(.jungle):not(.corsa)')&&visible&&!document.hidden){prev=performance.now()-35;draw(performance.now())}
}
new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']})
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(sky)
document.addEventListener('visibilitychange',sync)
sync()
})()
