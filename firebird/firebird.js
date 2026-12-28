(()=>{
const base=document.currentScript.src;
const init=()=>document.querySelectorAll('img[data-firebird],img[src*="Bird_001" i]').forEach(async img=>{
 if(img.closest('picture')||img.dataset.firebirdReady)return;
 img.dataset.firebirdReady='1';
 const [a,b]=['sketch','hybrid'].map(name=>{const i=new Image();i.src=new URL(name+'.webp',base);return i;});
 try{await Promise.all([a.decode(),b.decode()]);}catch{return;}
 const c=document.createElement('canvas');
 for(const attr of img.attributes){
  if(!['src','srcset','sizes','width','height','alt','loading'].includes(attr.name))c.setAttribute(attr.name,attr.value);
 }
 c.width=1024;c.height=1536;c.style.pointerEvents='none';
 if(img.alt){c.setAttribute('role','img');c.setAttribute('aria-label',img.alt);}
 else c.setAttribute('aria-hidden','true');
 const ctx=c.getContext('2d');if(!ctx)return;
 const tale=img.closest('.tale');
 const buf=document.createElement('canvas');
 buf.width=1024;buf.height=1536;
 const bctx=buf.getContext('2d');if(!bctx)return;
 let progress=0,raf=0;
 const drawFrame=t=>{
  progress=Math.max(0,Math.min(1,t));
  bctx.clearRect(0,0,1024,1536);
  bctx.drawImage(a,0,0);
  if(progress>=1){
   bctx.drawImage(b,0,0);
  }else if(progress>0){
   const r=progress*1180;
   bctx.save();
   bctx.scale(1,1.55);
   bctx.translate(0,-103);
   const g=bctx.createRadialGradient(512,290,0,512,290,r);
   g.addColorStop(0,'white');
   g.addColorStop(.79,'white');
   g.addColorStop(1,'transparent');
   bctx.globalCompositeOperation='destination-out';
   bctx.fillStyle=g;
   bctx.fillRect(0,0,1024,1200);
   bctx.restore();
   bctx.save();
   bctx.globalCompositeOperation='destination-over';
   bctx.drawImage(b,0,0);
   bctx.restore();
  }
  paint();
 };
 const paint=()=>{
  if(tale&&tale.offsetWidth){
   const h=Math.max(746,Math.round(1024*tale.offsetHeight/tale.offsetWidth));
   if(c.height!==h)c.height=h;
   ctx.clearRect(0,0,1024,h);
   ctx.drawImage(buf,0,0,1024,526,0,0,1024,526);
   ctx.drawImage(buf,0,526,1024,790,0,526,1024,h-746);
   ctx.drawImage(buf,0,1316,1024,220,0,h-220,1024,220);
  }else{
   if(c.height!==1536)c.height=1536;
   ctx.clearRect(0,0,1024,1536);
   ctx.drawImage(buf,0,0);
  }
 };
 const play=()=>{
  if(raf)cancelAnimationFrame(raf);
  const start=performance.now();
  const frame=now=>{
   const t=(now-start)/1600;
   drawFrame(t);
   if(t<1)raf=requestAnimationFrame(frame);
   else raf=0;
  };
  drawFrame(0);
  raf=requestAnimationFrame(frame);
 };
 img.replaceWith(c);
 if(tale&&window.ResizeObserver)new ResizeObserver(paint).observe(tale);
 const replay=tale&&tale.querySelector('.ink-replay');
 if(replay){
  replay.hidden=false;
  replay.setAttribute('aria-label','Повторить анимацию Жар-птицы');
  replay.onclick=play;
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver){
  drawFrame(1);
  return;
 }
 drawFrame(0);
 const io=new IntersectionObserver(entries=>{
  if(!entries.some(e=>e.isIntersecting))return;
  io.disconnect();
  play();
 },{rootMargin:'0px 0px -22% 0px'});
 io.observe(c);
});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
