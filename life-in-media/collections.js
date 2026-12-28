const photos=[...document.querySelectorAll('main article img,main figure img')],viewer=document.querySelector('dialog');
let current=0;
function view(i){
 current=(i+photos.length)%photos.length;
 const p=photos[current],img=viewer.querySelector('img');
 img.src=p.src;img.alt=p.alt;
 viewer.querySelector('div').textContent=(current+1)+' / '+photos.length+'   ·   '+(p.closest('figure')?.querySelector('figcaption')?.textContent||p.alt);
 if(!viewer.open)viewer.showModal();
}
photos.forEach((p,i)=>{
 const a=p.closest('a')||document.createElement('a');
 if(!p.closest('a')){p.before(a);a.append(p);a.href=p.src}
 a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();view(i)}
});
const [prev,closeBtn,next]=viewer.querySelectorAll('button');
prev.onclick=()=>view(current-1);next.onclick=()=>view(current+1);closeBtn.onclick=()=>viewer.close();
viewer.onkeydown=e=>{if(e.key==='ArrowRight')view(current+1);if(e.key==='ArrowLeft')view(current-1)};
