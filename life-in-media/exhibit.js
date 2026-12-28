(()=>{
const root=document.documentElement,key="life-in-media-view",url=new URL(location.href);
function preference(){
 let mode=url.searchParams.get("view");
 try{if(!mode)mode=localStorage.getItem(key)}catch{}
 return mode==="classic"?"classic":"exhibition"
}
root.dataset.view=preference();
document.addEventListener("DOMContentLoaded",()=>{
 const find=s=>document.querySelector(s),home=find('#top nav'),head=find('header');
 const panel=document.createElement('div');
 panel.className='looks';panel.setAttribute('role','group');panel.setAttribute('aria-label','Portfolio view');
 panel.innerHTML='<button data-mode="exhibition">Exhibition</button><button data-mode="classic">Classic</button>';
 if(head)head.append(panel);else document.body.prepend(panel);
 if(head)new ResizeObserver(()=>root.style.setProperty("--bar-height",Math.ceil(head.getBoundingClientRect().height+14)+"px")).observe(head);
 function update(mode){
  root.dataset.view=mode;
  for(const b of panel.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  if(home&&!isExhibit())cover(0);
 }
 function isExhibit(){return root.dataset.view==='exhibition'}
 panel.onclick=e=>{
  const mode=e.target.dataset.mode;if(!mode)return;
  update(mode);
  try{localStorage.setItem(key,mode)}catch{}
  const u=new URL(location.href);u.searchParams.delete('view');history.replaceState(null,'',u);url.searchParams.delete('view');
 };
 if(home){
  const main=find('main'),title=find('h1'),art=find('main img');
  title.innerHTML='A Life <em>in Media</em>';
  const covers=[[art.src,'Back to the basement','bfa.html'],['portfolio-fce8980cb7d2.webp','Rain on glass','bfa.html'],['portfolio-4c3f4825fd04.webp','Glasses and Braille','bfa.html#glasses-and-braille'],['portfolio-72ed11357ef1.webp','Suspended','bfa.html'],['veldt.svg','An early Photoshop experiment','digital.html#digital']];
  const caption=document.createElement('div');
  caption.className='plate';
  caption.innerHTML='<a aria-live="polite"></a><button aria-label="Previous featured work">←</button><button aria-label="Next featured work">→</button>';
  main.append(caption);
  let current=0;const original=art.alt;
  cover=j=>{
   current=(j+covers.length)%covers.length;
   const [src,label,link]=covers[current];
   art.src=src;art.alt=current?label:original;
   caption.firstChild.href=link;
   caption.firstChild.innerHTML='<span>0'+(current+1)+' / 05</span>'+label+' ↗';
  };
  caption.children[1].onclick=()=>cover(current-1);
  caption.children[2].onclick=()=>cover(current+1);
  cover(0);
 }
 update(preference());
 window.addEventListener('pageshow',()=>update(preference()));
});
let cover;
})();
