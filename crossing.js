// Columbia bar atmospheric study. Lengths in metres, time in seconds.
(()=>{
const $=s=>document.querySelector(s),sin=Math.sin,cos=Math.cos,PI=Math.PI
const glass=$('#glass'),brush=glass.getContext('2d'),sky=new Image()
sky.src='bar-sky.webp'
function sizeGlass(){
 const factor=Math.min(1.4,Math.max(.62,glass.clientWidth*devicePixelRatio/1200))
 glass.width=Math.round(1200*factor);glass.height=Math.round(300*factor)
 brush.setTransform(glass.width/1200,0,0,glass.height/300,0,0)
}
sizeGlass()
new ResizeObserver(sizeGlass).observe(glass)
const calm=matchMedia('(prefers-reduced-motion: reduce)')
let volume=62,boosted=false
const handles=[$('#levers')]
function boost(on){
 boosted=on&&running
 handles.forEach(el=>el.setAttribute('aria-pressed',boosted))
}
for(const el of handles){
 el.onpointerdown=e=>{
  if(e.button!==0||!running)return
  el.setPointerCapture(e.pointerId);boost(true)
 }
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>boost(false)
 el.onblur=e=>{if(!handles.includes(e.relatedTarget))boost(false)}
 el.oncontextmenu=e=>e.preventDefault()
 el.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();boost(true)}}
 el.onkeyup=e=>{if([' ','Enter'].includes(e.key))boost(false)}
}
window.addEventListener('blur',()=>boost(false))
window.addEventListener('hashchange',()=>{boost(false);key=turn=0})
document.addEventListener('visibilitychange',()=>boost(false))
const panes=new Path2D('M0 67Q1 34 30 33L300 24Q325 23 329 51L354 248Q355 272 331 273L23 283Q1 280 0 255Z M375 51Q375 25 402 25L798 25Q824 25 823 59L800 252Q797 276 774 276L425 276Q399 276 396 253Z M871 51Q874 22 903 23L1170 26Q1199 27 1200 58L1200 257Q1197 282 1173 282L863 274Q841 273 844 252Z')
// Cut out the bow, individual stanchions and the motor and arm of the wiper.
const deck=new Path2D('M0 0H1200V300H0Z M435 285L437 272 460 266 465 260 480 259 486 261 566 244 568 233 586 231 586 207 600 207 600 231 622 233 622 245 705 261 714 258 726 260 732 266 785 278 785 296 435 296Z M506 0V47H607V42L669 81 733 135 737 130 681 79 632 28 608 22V0Z M611 31L622 32 652 60Z')
const rails=new Path2D('M264 281L269 260Q270 255 275 255Q451 197 600 205Q766 209 940 256L944 279M273 257L271 279M453 212L440 278M509 207L502 266M593 203L593 238M676 209L683 268M743 216L753 280M864 235L868 281M937 257L941 281')
let seed=9131
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const sheet=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
// Smooth periodic noise for moving cloud shadows, normal maps and foam.
const field=new Float32Array(256*256)
for(let n=4;n<=256;n*=2){
 const v=Float32Array.from({length:n*n},()=>rand()-.5),gain=.86*Math.pow(4/n,.62)
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  let X=x*n/256,Y=y*n/256,i=X|0,j=Y|0,u=X-i,f=Y-j
  u*=u*(3-2*u);f*=f*(3-2*f)
  const a=i,b=(i+1)%n,c=j*n,d=(j+1)%n*n
  field[y*256+x]+=gain*((1-f)*(v[a+c]*(1-u)+v[b+c]*u)+f*(v[a+d]*(1-u)+v[b+d]*u))
 }
}
const tex=new Uint8ClampedArray(256*256*4),cloud=sheet(256,256),cg=cloud.getContext('2d'),mist=cg.createImageData(256,256)
for(let i=0;i<field.length;i++){
 let p=i*4
 tex[p]=128+1050*(field[(i+1)%65536]-field[i])
 tex[p+1]=128+1050*(field[(i+256)%65536]-field[i])
 tex[p+2]=128+field[i]*165;tex[p+3]=255
 mist.data.set([24,35,52,Math.max(0,field[i]+.09)*550],p)
}
cg.putImageData(mist,0,0)
cg.globalCompositeOperation='destination-in'
let edge=cg.createLinearGradient(0,0,0,256)
edge.addColorStop(0,'transparent');edge.addColorStop(.22,'black');edge.addColorStop(.84,'black');edge.addColorStop(1,'transparent')
cg.fillStyle=edge;cg.fillRect(0,0,256,256)
const sea=sheet(1440,320)
const vertex=`
precision highp float;
attribute vec2 grid;
uniform float peakPhase;
uniform vec4 motion;
varying vec3 point;
varying vec3 slope;
void wave(vec2 k,float phase,float amp){
 float a=dot(k,point.xz)+phase;
 float s=sin(a),c=cos(a);
 point.y+=amp*(s+.13*(s*s-.5));
 slope.xy+=amp*k*c*(1.+.26*s);
 slope.z+=amp*s;
}
void main(){
 float z=1./mix(.001,.158,grid.y);
 point=vec3(grid.x*z*720./680.,0.,z+motion.y);
 slope=vec3(0.);
 float t=motion.x;
 float delta=.172*point.z+1.3*t-peakPhase;
 wave(vec2(.034,.172),1.30*t,1.04+1.42*exp(-.85*delta*delta));
 wave(vec2(-.108,.241),1.61*t+2.,.54);
 wave(vec2(.29,.129),1.76*t-.8,.36);
 wave(vec2(-.15,.53),2.32*t,.21);
 wave(vec2(.57,.74),3.02*t+2.4,.11);
 wave(vec2(-1.18,1.24),4.08*t,.065);
 float y=680.*(motion.z-point.y)/z;
 gl_Position=vec4(grid.x,1.-(y+6.)/160.,0.,1.);
 point.z=z;
}`
const fragment=`
precision highp float;
uniform sampler2D noiseTex;
uniform vec4 motion;
varying vec3 point;
varying vec3 slope;
void main(){
 float d=point.z;
 vec2 p=point.xz+vec2(0.,motion.y);
 float t=motion.x;
 vec3 a=texture2D(noiseTex,p*.044+vec2(t*.009,t*.038)).rgb;
 vec3 b=texture2D(noiseTex,p*.115-vec2(.055*t,.013*t)).rgb;
 vec3 c=texture2D(noiseTex,p*.37+vec2(.09*t,.07*t)).rgb;
 vec3 spray=texture2D(noiseTex,p*.87+vec2(-.07*t,.05*t)).rgb;
 vec2 grad=slope.xy+((a.rg-.5)*.47+(b.rg-.5)*.29+(c.rg-.5)*.29+(spray.rg-.5)*.25);
 vec3 N=normalize(vec3(-grad.x,1.,-grad.y));
 vec3 V=normalize(vec3(-point.x,motion.z-point.y,-d));
 float facing=clamp(dot(N,V),0.,1.);
 float light=motion.w;
 float glint=exp(-pow(abs(point.x/d+.53)*6.0,2.));
 vec3 deep=mix(vec3(.022,.086,.126),vec3(.085,.28,.32),clamp(.42+point.y*.29+grad.y*.8,0.,1.));
 vec3 sky=vec3(.40,.48,.55)+vec3(.74,.27,.02)*glint*light;
 vec3 col=mix(deep,sky,.12+.75*pow(1.-facing,3.5));
 vec3 R=reflect(-V,N);
 float sun=max(dot(R,normalize(vec3(-.53,.112,1.))),0.);
 col+=vec3(1.,.58,.23)*light*(pow(sun,44.)*.48+pow(sun,470.)*2.+pow(sun,2000.)*3.);
 float white=smoothstep(1.21,1.74,slope.z+.85*(a.b-.5)+.65*(b.b-.5)+.5*(c.b-.5));
 float lace=smoothstep(.70,.99,a.b*.3+b.b*.45+c.b*.48);
 white*=smoothstep(.21,.66, .32*c.b+.68*spray.b+.22*(slope.z-1.3));
 white+=smoothstep(.71,.97, .45*c.b+.6*spray.b)*max(0.,slope.z)*.35;
 col=mix(col,vec3(.78,.88,.9)+glint*vec3(.2,.08,0.),min(.98,white+lace*.31));
 col=mix(col,vec3(.48,.53,.56)+vec3(.39,.14,.02)*glint*light,smoothstep(65.,530.,d)*.8);
 gl_FragColor=vec4(col*(.71+.32*light),1.);
}`
function ocean(){
 const gl=sea.getContext('webgl',{alpha:true,antialias:false,depth:false})
 if(!gl)return null
 sea.addEventListener('webglcontextlost',()=>{drawSea=null})
 const info=gl.getExtension('WEBGL_debug_renderer_info')
 if(info&&/swiftshader|llvmpipe/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))){sea.width=960;sea.height=212;gl.viewport(0,0,960,212)}
 const program=gl.createProgram()
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  let sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh)
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
  gl.attachShader(program,sh)
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 let data=[],indices=[],nx=sea.width<1200?122:230,ny=sea.width<1200?66:116
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  data.push(i*2/nx-1,j/ny)
  let k=j*(nx+1)+i
  if(i*j)indices.push(k-nx-2,k-nx-1,k-1,k-1,k-nx-1,k)
 }
 const buf=(kind,values)=>{gl.bindBuffer(kind,gl.createBuffer());gl.bufferData(kind,values,gl.STATIC_DRAW)}
 buf(gl.ARRAY_BUFFER,new Float32Array(data));buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices))
 const a=gl.getAttribLocation(program,'grid')
 gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(tex.buffer));gl.generateMipmap(gl.TEXTURE_2D)
 const m=gl.getUniformLocation(program,'motion'),peakLoc=gl.getUniformLocation(program,'peakPhase')
 return (t,z,h,l)=>{
  gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(m,t,z,h,l);gl.uniform1f(peakLoc,peak)
  gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
  brush.drawImage(sea,-720,-6,1440,320)
 }
}
let drawSea
try{drawSea=ocean()}catch(e){console.warn(e)}
// A lighter projected swell surface for browsers without WebGL.
const raster=sheet(840,184),rg=raster.getContext('2d'),pixels=rg.createImageData(840,184)
function fallback(t,z,h,l){
 const width=raster.width,buf=pixels.data
 buf.fill(0)
 // Sample successive wave fronts in inverse depth and fill only visible spans.
 const top=new Int16Array(width);top.fill(184)
 for(let i=150;i>=1;i--){
  const d=800/i,q=d+z,scale=680/d
  const m=.172*q+1.3*t,n=.241*q+1.61*t+2,k=.129*q+1.76*t-.8
  const gain=crestGain(m)
  let x=-720/scale
  for(let j=0;j<width;j++,x+=1440/width/scale){
   const idx=((Math.floor(x*11)&255)+((Math.floor(q*11+t*6)&255)<<8))*4
   let noise=tex[idx+2]/255-.5
   const crest=gain*sin(m+.034*x)+.54*sin(n-.108*x)+.36*sin(k+.29*x)+.21*sin(.53*q-.15*x+2.32*t)
   const y=Math.max(0,Math.floor((h-crest-noise*.49)*scale*.58))
   if(y>=top[j])continue
   const glitter=Math.max(0,1-Math.abs(j-210)/122)**3*l
   for(let r=y;r<top[j];r++){
    const u=(r*width+j)*4,ix=(idx+4*((j*31+r*17+Math.floor(t*13))&255))&262140
    const chop=tex[ix]/255-.5
    const foam=Math.max(0,crest+noise+chop-1.02)*162
    const shade=54+34*noise+33*chop+16*crest+foam+35*(1-i/150)
    const sun=glitter*(76+Math.max(0,noise+chop)*380)
    buf[u]=shade-30+sun;buf[u+1]=shade+14+.6*sun;buf[u+2]=shade+25+.21*sun;buf[u+3]=255
   }
   top[j]=y
  }
  
 }
 rg.putImageData(pixels,0,0);brush.drawImage(raster,-720,0,1440,316)
}
function glow(x,y,r,color){
 const a=brush.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,'rgba(255,145,54,0)')
 brush.fillStyle=a;brush.fillRect(x-r,y-r,r*2,r*2)
}
const beads=[],jets=[],salt=sheet(1200,280),sc=salt.getContext('2d')
sc.fillStyle='#ffe5be'
for(let i=0;i<2000;i++){const r=.45+rand()*1.4;sc.fillRect(rand()*1200,rand()*280,r,r)}
function burst(side,strength){
 for(let i=0;i<85;i++){
  let x=600+side*(195+rand()*278)
  jets.push({x,y:286,vx:side*(50+rand()*240),vy:-strength*(45+rand()*330),r:rand()**3*6+.6,life:1})
  if(i<28)beads.push({x:x+side*rand()*130,y:270-rand()**.6*226,r:rand()*2+.45,life:1,v:rand()**4*65})
 }
}
// A fan of spray crosses the foredeck. Its leading droplets stick to the
// glass at the end of their flight and drain as the hull rolls.
const haze=sheet(96,96),fog=haze.getContext('2d')
const halo=fog.createRadialGradient(48,48,0,48,48,48)
halo.addColorStop(0,'#eefaffaa');halo.addColorStop(.54,'#cee6ef4a');halo.addColorStop(1,'#b1dbe000')
fog.fillStyle=halo;fog.fillRect(0,0,96,96)
const drop=sheet(64,80),lens=drop.getContext('2d')
const sheen=lens.createLinearGradient(0,4,12,76)
for(const [at,color] of [[0,'#fff9e6ee'],[.13,'#273a4cc0'],[.42,'#34566644'],[.7,'#a8dae235'],[.9,'#fffde6cf'],[1,'#112b4180']])sheen.addColorStop(at,color)
lens.fillStyle=sheen;lens.strokeStyle='#14354e77';lens.lineWidth=2.6
lens.beginPath();lens.ellipse(32,40,28,36,0,0,2*PI);lens.fill();lens.stroke()
lens.fillStyle='#fffdea';lens.beginPath();lens.ellipse(19,18,7,3,-.78,0,2*PI);lens.fill()
const reflection=sheet(600,150),mirror=reflection.getContext('2d')
function fan(load,side){
 const offset=side*(35+rand()*55)
 for(let i=0;i<280*load;i++){
  const u=rand()*2-1,flight=.31+rand()*.24
  const x=600+offset+u*110
  const vx=u*(280+rand()*275)+side*45
  const end=255-(.52+.48*rand())*(185+55*cos(5*u+t)-60*u*u)*load
  jets.push({x,y:271,vx,vy:(end-271)/flight-270*flight,
   r:.65+rand()**3*3.4,life:1,flight,age:-rand()*.12,mist:i%8===0})
 }
}
function spray(dt,roll){
 const g=brush
 for(let i=jets.length-1;i>=0;i--){
  const p=jets[i]
  if(p.flight){
   p.age+=dt
   if(p.age<0)continue
   if(p.age>=p.flight){
    if(!p.mist&&beads.length<650)beads.push({x:p.x,y:p.y,r:p.r,life:1,v:p.r*p.r*6,hold:rand()*.55})
    jets.splice(i,1);continue
   }
  }
  p.x+=p.vx*dt;p.y+=p.vy*dt+270*dt*dt;p.vy+=dt*540;p.life-=dt*1.15
  if(p.life<=0){jets.splice(i,1);continue}
  if(p.mist){
   const r=24+100*p.age
   g.globalAlpha=.63*sin(PI*p.age/p.flight)
   g.drawImage(haze,p.x-r,p.y-r,2*r,2*r)
   continue
  }
  g.globalAlpha=p.life*.8;g.fillStyle='#f1fbff'
  g.beginPath();g.ellipse(p.x,p.y,p.r*.51,p.r*.76+Math.min(3,Math.hypot(p.vx,p.vy)*.005),Math.atan2(-p.vx,p.vy),0,2*PI);g.fill()
 }
 if(beads.length)mirror.drawImage(glass,0,0,600,150)
 g.lineCap='round'
 for(let i=beads.length-1;i>=0;i--){
  const b=beads[i]
  if(b.delay>0){b.delay-=dt;continue}
  b.life-=dt*(.24+.05*cos(b.r*4))
  if(b.life<=0||b.y>290){beads.splice(i,1);continue}
  b.hold=(b.hold||0)-dt
  const flow=b.hold>0?0:b.v*(.72+.28*sin(t*7+4*b.r))*Math.min(1,-b.hold*5)
  b.y+=dt*flow;b.x+=dt*flow*(roll*1.3-.045+.08*sin(b.y*.09+b.r))
  const r=b.r*(.55+.55*b.life),h=r*(1.2+flow*.005)
  if(flow>30){
   const len=flow*.31
   g.globalAlpha=b.life*.28;g.strokeStyle='#ceeaf5';g.lineWidth=.65*r
   g.beginPath();g.moveTo(b.x,b.y);g.quadraticCurveTo(b.x-roll*len,b.y-len*.5,b.x+2,b.y-len);g.stroke()
  }
  if(r>2){
   g.globalAlpha=b.life*.76;g.beginPath();g.ellipse(b.x,b.y,r,h,0,0,2*PI)
   g.save();g.clip()
   g.drawImage(reflection,b.x*.5-6,b.y*.5-12,12,15,b.x-r,b.y-h,2*r,2*h)
   g.restore()
  }
  g.globalAlpha=.88*b.life;g.drawImage(drop,b.x-r,b.y-h,2*r,2*h)
 }
 g.globalAlpha=1
}
let t=0,travel=0,speed=0,last=0,raf=0,running=false,impact=0,kick=0
// A larger incoming crest travels at the same speed as the primary swell.
let peak=4*2*PI+PI/2,hit=false
const crestGain=phase=>1.04+1.42*Math.exp(-.85*(phase-peak)**2)
function waveSet(phase,gentle){
 if(phase>peak+4){
  peak+=(8+Math.floor(5*rand()))*2*PI
  hit=false
 }
 if(!hit&&phase>=peak-1.42){
  hit=true
  if(gentle)return
  kick=1.33;fan(1.12,sin(t)>0?1:-1)
  breakWave(1.19);burst(-1,1.3);burst(1,1.32);splash(1.38)
  for(let i=0;i<320;i++){
   const s=rand()-.5
   jets.push({x:600+s*220,y:265,vx:s*430,vy:-220-rand()*320,r:.5+rand()**4*5,life:1})
   if(i<170)beads.push({x:600+s*510,y:47+rand()*190,r:.6+rand()**3*3.3,life:1,v:10+rand()**3*100,delay:.27+.25*rand()})
  }
 }
}
// Draw only the two handles above the fixed throttle quadrant.
const sticks=sheet(320,280),lc=sticks.getContext('2d')
sticks.style.cssText='position:absolute;right:0;top:45.80234%;width:19.13876%;pointer-events:none'
$('#levers').before(sticks)
let throwPct=0
function levers(dt){
 throwPct+=((Number(boosted)-throwPct)*(1-Math.exp(-dt*12)))
 lc.clearRect(0,0,320,280)
 if(!helm.naturalWidth||throwPct<.002)return
 for(const [x,base] of [[136,99],[246,204]]){
  // Fill the narrow area vacated by the moving handle with adjacent metal.
  lc.save()
  lc.beginPath();lc.arc(x,67,33,0,2*PI)
  lc.clip();lc.drawImage(helm,1352+x-70,465,34,66,x-33,34,66,66)
  lc.restore()
  const lift=throwPct*21
  lc.save()
  lc.translate(base,264);lc.transform(1,0,-.026*throwPct,1+lift/197,0,0);lc.translate(-base,-264)
  lc.beginPath();lc.moveTo(x-11,88);lc.lineTo(x+9,88);lc.lineTo(base+14,264);lc.lineTo(base-14,264);lc.closePath()
  lc.clip();lc.drawImage(helm,-1352,-431);lc.restore()
  lc.save();lc.translate(x+5*throwPct,67-lift)
  lc.beginPath();lc.arc(0,0,32,0,2*PI);lc.clip()
  lc.drawImage(helm,-1352-x,-498);lc.restore()
 }
}
const height=(x,z)=>crestGain(.172*z+1.3*t)*sin(.034*x+.172*z+1.3*t)+.54*sin(-.108*x+.241*z+1.61*t+2)+.36*sin(.29*x+.129*z+1.76*t-.8)
// Instrument overlay in the helm artwork's pixel coordinates.
const helm=$('figure img'),panel=sheet(640,160),dial=panel.getContext('2d')
panel.setAttribute('aria-hidden','true')
panel.style.cssText='position:absolute;pointer-events:none;left:43.0622%;top:42.50797%;width:38.27751%;height:17.00319%;transition:opacity .35s;opacity:0'
glass.before(panel)
dial.translate(-720,-400)
const rpm=[.45,.45]
let heading=0,signalStart=0
function instruments(dt,yaw,roll,a,b,amount){
 if(!helm.naturalWidth)return
 dial.clearRect(720,400,640,160)
 heading+=(yaw*.27-heading)*(1-Math.exp(-dt*.82))
 // The lubber line stays fixed over the rotating card.
 dial.save()
 dial.clip(new Path2D('M768 451 Q776 409 840 411 Q902 410 911 451 Q840 464 768 451'))
 for(let x=767;x<912;x++){
  const offset=heading*(1-((x-840)/74)**2)
  dial.drawImage(helm,x-offset,410,1,50,x,410,1,50)
 }
 dial.drawImage(helm,838,434,4,26,838,434,4,26)
 dial.restore()
 for(let i=0;i<2;i++){
  const x=i?1330:1150
  rpm[i]+=((i?b:a)-rpm[i])*(1-Math.exp(-dt*4.3))
  const flutter=amount*(.041*sin(t*2.2+i*.67)+.017*sin(t*5.8+i*3)+.009*sin(t*12+i)+.032*kick)
  dial.save();dial.translate(x,552)
  dial.rotate(-.514)
  dial.fillStyle='#211b18';dial.fillRect(-4,-56,9,47)
  dial.rotate((rpm[i]-.45)*2.7+flutter)
  dial.fillStyle='#ffc467';dial.shadowColor='#ff862c';dial.shadowBlur=3
  dial.fill(new Path2D('M-2.4 -10 L-.7 -55 L.7 -55 L2.4 -10Z'))
  dial.restore()
 }
}
const wheel=$('#wheel'),openLog=wheel.onclick
const rim=sheet(540,470),rc=rim.getContext('2d')
rim.style.cssText='position:absolute;left:34.33%;top:50.053%;width:32.297%;pointer-events:none'
wheel.before(rim)
let rudder=0,course=0,drag=null,key=0,turn=0,ready=false
function controls(on){
 wheel.classList.toggle("steering",on)
 wheel.onclick=on?null:openLog
 wheel.style.touchAction=on?'none':'auto'
 wheel.style.cursor=on?'grab':'pointer'
 wheel.querySelector('span').textContent=on?'Drag to steer · ← →':'Open selected stop'
 wheel.setAttribute('aria-label',wheel.textContent)
 rim.hidden=!on
 drag=null;key=turn=rudder=course=heading=0
}
wheel.onpointerdown=e=>{
 if(!running||drag)return
 wheel.setPointerCapture(e.pointerId)
 drag={x:e.clientX,id:e.pointerId};wheel.style.cursor='grabbing'
}
wheel.onpointermove=e=>{
 if(drag?.id===e.pointerId)turn=Math.max(-1,Math.min(1,(e.clientX-drag.x)/(wheel.clientWidth*.34)))
}
wheel.onlostpointercapture=()=>{drag=null;turn=0;wheel.style.cursor=running?'grab':'pointer'}
window.addEventListener('keydown',e=>{
 if(!running||!$('#chart').hidden||!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();key=e.key==='ArrowLeft'?-1:1
})
window.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')key=0})
window.addEventListener('blur',()=>{key=turn=0;drag=null})
// Separate the rim, hub and five spokes from the fixed binnacle.
const spokes=[-90,-27,38,142,207].map(d=>d*PI/180)
const back=sheet(540,470),bc=back.getContext('2d')
function steer(dt){
 rudder+=((drag?turn:key)-rudder)*(1-Math.exp(-dt*5))
 course+=(rudder-course)*(1-Math.exp(-dt*(Math.abs(rudder)>.05?1.15:.58)))
 if(!helm.naturalWidth)return
 if(!ready){
  bc.translate(270,276)
  for(const angle of spokes){
   bc.save();bc.rotate(angle)
   bc.beginPath();bc.rect(58,-22,182,44);bc.clip()
   bc.fillStyle='#272422';bc.fillRect(58,-22,182,44)
   for(const sign of [-1,1]){
    bc.save();bc.beginPath();bc.rect(58,0,182,22*sign);bc.clip()
    bc.translate(0,44*sign);bc.scale(1,-1);bc.rotate(-angle)
    bc.drawImage(helm,-844,-747);bc.restore()
   }
   bc.restore()
  }
  ready=true
 }
 rc.clearRect(0,0,540,470)
 if(Math.abs(rudder)<.01)return
 rc.drawImage(back,0,0)
 rc.save();rc.translate(270,276);rc.rotate(rudder*.24)
 rc.beginPath();rc.arc(0,0,261,0,2*PI);rc.moveTo(228,0);rc.arc(0,0,228,0,2*PI,true)
 rc.moveTo(66,0);rc.arc(0,0,66,0,2*PI)
 for(const angle of spokes){rc.rotate(angle);rc.rect(59,-15,178,30);rc.rotate(-angle)}
 rc.clip();rc.drawImage(helm,-844,-747);rc.restore()
}
// Fade cloud opacity into the horizon rather than clipping around the tower.
const weather=sheet(1440,320),wc=weather.getContext('2d')
const fade=wc.createLinearGradient(0,128,0,221)
fade.addColorStop(0,'#fff');fade.addColorStop(1,'#fff0')
function clouds(g){
 wc.clearRect(0,0,1440,320)
 wc.globalAlpha=.54
 for(let i=-1;i<4;i++)wc.drawImage(cloud,i*510-(t*13)%510,1,511,300)
 wc.globalAlpha=.38
 for(let i=-1;i<5;i++)wc.drawImage(cloud,i*370-(t*22)%370,40,371,207)
 wc.globalAlpha=1;wc.globalCompositeOperation='destination-in';wc.fillStyle=fade;wc.fillRect(0,0,1440,320)
 wc.globalCompositeOperation='source-over';g.drawImage(weather,-720,-315)
}
function beacon(x,seconds){
 const g=brush,phase=(seconds-5)*PI/10,f=Math.max(0,cos(phase))
 const flash=f**110,pulse=(.5+.5*cos(seconds*PI))**5*(1-flash)
 g.save();g.translate(x,-111)
 g.globalAlpha=.91*pulse;g.fillStyle='#ff2810';g.beginPath();g.arc(0,0,2.2,0,2*PI);g.fill()
 glow(0,0,10,'rgba(255,38,9,.76)')
 g.globalCompositeOperation='screen'
 // Integrate overlapping slices of light through the mist.
 if(f>.05){
  const dx=510*sin(phase),dy=12*f
  for(let i=1;i<=90;i++){
   const u=i/90,r=2+u*25
   g.globalAlpha=.34*f**2*(1-u)**1.55/(1+u*3)
   glow(dx*u,dy*u,r,'#fff2cc')
  }
  g.globalAlpha=.35*f**4+.65*flash
  glow(0,0,7,'#fff');glow(0,0,15,'#fffad8')
  g.globalAlpha=flash;glow(0,0,57,'#ffebbc99')
  g.scale(1,.09);glow(0,0,62,'#fffbdc99')
 }
 g.restore()
}
const breakers=[]
function breakWave(strength){
 const side=rand()<.5?-1:1
 const foam=[]
 for(let i=0;i<560;i++){
  const u=rand()*2-1
  foam.push([u,rand(),rand(),rand(),rand()])
 }
 breakers.push({age:0,side,strength,foam})
}
function foredeck(dt){
 const g=brush
 for(let n=breakers.length-1;n>=0;n--){
  const w=breakers[n],s=w.age+=dt
  if(s>1.12){breakers.splice(n,1);continue}
  const a=Math.min(1,s*8)*(1-s/1.12)**.8
  const center=600+w.side*(78-154*s)
  const crest=u=>269+s*s*265-s*w.strength*(352+51*sin(u*6+w.side)+20*sin(u*18)-105*u*u)
  const span=77+122*s
  const seaWash=g.createLinearGradient(0,crest(0)-15,0,283)
  seaWash.addColorStop(0,'#e4f3ef');seaWash.addColorStop(.56,'#84b1b6');seaWash.addColorStop(1,'#41697a65')
  g.globalAlpha=a*.65*Math.exp(-4*Math.max(0,s-.36));g.fillStyle=seaWash;g.beginPath();g.moveTo(center-span,286)
  for(let i=-50;i<=50;i++)g.lineTo(center+i*span/50,crest(i/50)+4*sin(i*.71+s*11)+3*sin(i*1.37-s*8)+2*sin(i*2.67+s*5))
  g.lineTo(center+span,286);g.fill()
  g.fillStyle='#ecfaf8'
  g.beginPath()
  for(const [u,v,j,k,h] of w.foam){
   const x=center+span*u+(v-.5)*s*88,y=crest(u)+j*32-k**5*145*s
   const r=.5+h**4*4*(1-k)
   g.moveTo(x+r,y);g.ellipse(x,y,r,r*(1+k),0,0,2*PI)
  }
  g.globalAlpha=a*.91*Math.exp(-3*Math.max(0,s-.42));g.fill()
  // The lip collapses into streaks travelling aft across the foredeck.
  const run=(s-.19)/.88
  if(run>0&&run<1){
   g.globalAlpha=Math.sin(run*PI)*.66
   g.beginPath()
   for(const [u,v,j,k,h] of w.foam){
    const x=600+u*(73+86*run)+w.side*(28-65*run)
    const y=221+run*69+15*u*u+v*24-28*k
    if(y>278)continue
    g.moveTo(x+6,y);g.ellipse(x,y,1+h*6,.45+j*1.5,-w.side*.14,0,2*PI)
   }
   g.fill()
  }
 }
 g.globalAlpha=1
}
function frame(stamp){
 if(!running)return
 raf=requestAnimationFrame(frame)
 if(!sky.naturalWidth||stamp-last<15)return
 const elapsed=(stamp-last)/1000,dt=Math.min(.12,elapsed);last=stamp
 if(t>1&&elapsed>.055&&sea.width>900&&drawSea){
  sea.width=864;sea.height=192;sea.getContext('webgl').viewport(0,0,864,192)
 }
 const power=boosted?.56:.45,a=power,b=power
 speed+=(1.3+5.8*power-speed)*(1-Math.exp(-dt*(speed<3.6?.8:3)))
 travel+=speed*dt;t+=dt
 const gentle=calm.matches
 const phase=.172*travel+1.3*t
 waveSet(phase,gentle);levers(dt)
 let wave=height(0,travel),bow=height(0,travel+6),aft=height(0,travel-6)
 let swell=wave*.55+.225*(bow+aft)
 const collision=height(0,travel+10)-wave
 if(Math.abs(phase-peak)>2.8&&collision>1.16&&impact<=1.16){
  const load=Math.max(0,Math.min(1,(rpm[0]-.45)/.11))
  kick=.6+power*.6+.13*load
  if(!gentle){
   const side=sin(t*4)>0?1:-1
   breakWave(kick);burst(side,kick)
   if(load>.35){burst(-side,kick*.82);fan(.55+.48*load,side)}
  }
  splash(kick)
 }
 impact=collision;kick*=Math.exp(-dt*3.8)
 const amount=gentle ? .12 : .84+.25*power
 const roll=amount*(.042*(height(3,travel)-height(-3,travel))+.019*sin(t*1.45)+.008*sin(2.63*t))
 const pitch=amount*(12*(bow-aft)+17*Math.exp(-2*(phase-peak+1.16)**2)+6*sin(t*1.24)+kick*7*sin(t*21))
 steer(dt)
 const yaw=-course*(gentle?18:51)+amount*(10*sin(t*.56)+6*sin(t*1.19)+(a-b)*21)
 instruments(dt,yaw,roll,a,b,amount)
 const cloudCover=mist.data[(180*256+(Math.floor((353-t*13)*256/510)&255))*4+3]/255
 const light=Math.max(.15,.71+.22*sin(.35*t)+.07*sin(.81*t+1)-.42*cloudCover)
 const g=brush
 g.clearRect(0,0,1200,300);g.save();g.clip(panes);g.clip(deck,'evenodd')
 g.save();g.translate(600+yaw,185+pitch);g.rotate(roll)
 const coast=16*sin(t*.049)+12*sin(travel*.001)
 g.drawImage(sky,-720+coast,-315,1440,400)
 const sun=-367+coast
 clouds(g)
 if(drawSea)drawSea(t,travel,3.25+swell*.74,light)
 else fallback(t,travel,3.25+swell*.74,light)
 beacon(406+coast,(stamp-signalStart)/1000)
 g.globalCompositeOperation='screen'
 glow(sun,-64,148,'rgba(255,145,52,'+light*.58+')')
 glow(sun,-64,32,'rgba(255,222,136,'+light*.92+')')
 for(let i=0;i<6;i++){
  g.save();g.translate(sun,-64);g.rotate((i-3)*.23+.15*sin(t*.22+i))
  let ray=g.createLinearGradient(0,0,0,208);ray.addColorStop(0,'rgba(255,194,105,'+light*.12+')');ray.addColorStop(1,'#ffe7a900')
  g.fillStyle=ray;g.beginPath();g.moveTo(-5,0);g.lineTo(-30,215);g.lineTo(22,215);g.lineTo(3,0);g.fill();g.restore()
 }
 g.restore()
 

 g.globalAlpha=.13;g.fillStyle='#ffe5be'
 g.drawImage(salt,0,0)
 g.globalAlpha=1;g.globalCompositeOperation='destination-out';g.lineWidth=5.8;g.lineCap='round';g.stroke(rails)
 g.restore()
 g.save();g.clip(panes)
 if(!gentle){foredeck(dt);spray(dt,roll)}else jets.length=beads.length=breakers.length=0
 g.restore()
 const wash=$('#wash')
 wash.style.opacity=light*.46
 wash.style.transform='translateX('+(yaw*.22-roll*90)+'%)'
 if(audio)acoustics(power)
}
let audio,engines,wind,crash,master
function bus(gain){
 const n=audio.createGain();n.gain.value=gain;n.connect(master);return n
}
function sound(){
 if(!window.AudioContext)return
 nextCall=14+Math.random()*6;audio=new AudioContext();audio.resume().catch(()=>{})
 master=audio.createGain();master.connect(audio.destination);master.gain.value=0
 master.gain.setTargetAtTime(volume/100,audio.currentTime,.3)
 let buffer=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate)
 let arr=buffer.getChannelData(0)
 for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
 function surf(freq,gain){
  let n=audio.createBufferSource(),f=audio.createBiquadFilter(),amp=bus(gain)
  n.buffer=buffer;n.loop=true;f.type='lowpass';f.frequency.value=freq
  n.connect(f).connect(amp);n.start(0,rand()*4);return amp.gain
 }
 wind=surf(1100,.12);crash=surf(2600,0)
 engines=[0,1].map((s,i)=>{
  let pan=audio.createStereoPanner();pan.pan.value=i?.55:-.55;pan.connect(master)
  return [.115,.066,.037,.025,.014,.009].map((vol,j)=>{
   const o=audio.createOscillator(),amp=audio.createGain()
   o.frequency.value=26*(j+1);amp.gain.value=vol
   o.connect(amp).connect(pan);o.start();return o.frequency
  })
 })
}
function acoustics(power){
 radio(audio)
 const now=audio.currentTime
 wind.setTargetAtTime(.085+.16*power+.045*sin(t*1.7),now,.2)
 engines.forEach((bank,i)=>bank.forEach((freq,j)=>freq.setTargetAtTime((37+52*power+i*.36+.47*sin(t*2+i))*(j+1),now,.18)))
}
function splash(strength){
 if(!audio)return
 let now=audio.currentTime
 crash.cancelScheduledValues(now);crash.setValueAtTime(.01,now)
 crash.linearRampToValueAtTime(.52*strength,now+.08)
 crash.exponentialRampToValueAtTime(.001,now+1.55)
}
function tune(){
 handles.forEach(el=>el.disabled=!running)
 boost(false)
 ignition.setAttribute('aria-pressed',running)
}
function stop(){
 throwPct=0;lc.clearRect(0,0,320,280);controls(false);breakers.length=0;panel.style.opacity=0;running=false;cancelAnimationFrame(raf);glass.style.opacity=0;$('#wash').style.opacity=0
 jets.length=beads.length=0
 if(audio){const old=audio;master.gain.setTargetAtTime(0,old.currentTime,.05);audio=null;setTimeout(()=>old.close(),320)}
 tune()
}
function toggle(){
 if(running)return stop()
 controls(true);panel.style.opacity=1;signalStart=performance.now();running=true;speed=0;last=performance.now();glass.style.opacity=1

 tune();raf=requestAnimationFrame(frame)
 try{sound()}catch(e){if(audio)audio.close();audio=null}
}
const knob=$('#volume'),ignition=$('#ignition')
let lastVolume=volume,adjust=null
function setLevel(n){
 volume=Math.max(0,Math.min(100,Math.round(n)))
 if(volume)lastVolume=volume
 knob.style.setProperty('--angle',(-138+volume*2.76)+'deg')
 knob.setAttribute('aria-valuenow',volume)
 knob.setAttribute('aria-valuetext',volume?volume+' percent':'Muted')
 if(audio)master.gain.setTargetAtTime(volume/100,audio.currentTime,.05)
}
knob.onpointerdown=e=>{
 if(e.button!==0)return
 knob.setPointerCapture(e.pointerId)
 adjust={id:e.pointerId,x:e.clientX,y:e.clientY,start:volume}
}
knob.onpointermove=e=>{
 if(e.pointerId!==adjust?.id)return
 const delta=e.clientX-adjust.x+adjust.y-e.clientY
 if(Math.abs(delta)>3)adjust.moved=true
 if(adjust.moved)setLevel(adjust.start+delta*.74)
}
knob.onpointerup=e=>{
 if(e.pointerId===adjust?.id&&!adjust.moved)setLevel(volume?0:lastVolume)
 adjust=null
}
knob.onlostpointercapture=knob.onpointercancel=()=>adjust=null
knob.addEventListener('wheel',e=>{e.preventDefault();setLevel(volume-4*Math.sign(e.deltaY))},{passive:false})
knob.onkeydown=e=>{
 const levels={ArrowUp:volume+5,ArrowRight:volume+5,ArrowDown:volume-5,ArrowLeft:volume-5,Home:0,End:100,Enter:volume?0:lastVolume,' ':volume?0:lastVolume}
 if(Object.hasOwn(levels,e.key)){e.preventDefault();setLevel(levels[e.key])}
}
setLevel(volume)
// Simulated VHF exchanges, scheduled on the engine audio clock.
let nextCall=0,exchange=0
const clips=[]
function radio(ctx){
 if(ctx.currentTime<nextCall||!volume||!$('#chart').hidden)return
 const first=exchange*2
 exchange=(exchange+1)%3
 nextCall=ctx.currentTime+48+Math.random()*48
 const clip=i=>clips[i]??=fetch('vhf/'+i+'.mp3').then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data))
 Promise.all([clip(first),clip(first+1)]).then(pair=>{
  if(ctx!==audio||!running||!volume)return
  let start=ctx.currentTime+.05
  for(const buffer of pair){
   const source=ctx.createBufferSource()
   source.buffer=buffer
   const channel=bus(1.45)
   source.connect(channel);source.start(start)
   source.onended=()=>channel.disconnect()
   start+=buffer.duration+.73
  }
 }).catch(()=>{clips[first]=clips[first+1]=undefined})
}
ignition.onclick=toggle
document.addEventListener('visibilitychange',()=>{if(audio)document.hidden?audio.suspend():audio.resume()})
window.addEventListener('pagehide',stop)
tune()
})()
