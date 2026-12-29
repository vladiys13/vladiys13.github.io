function initMenu(settings,root=document){
if(root===document)initMenu.settings=settings;
const $$=q=>root.querySelectorAll(q);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
for (const el of $$('header nav>*,.brief,.pill,#draft')){
  const face=document.createElement('span');
  face.className='face';
  face.append(...el.childNodes);
  const back=face.cloneNode(true);
  back.className='back';
  back.setAttribute('aria-hidden','true');
  back.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  el.append(face,back);
}
const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
for(const el of $$('header nav>*,.brief,.pill,#draft,.round,.down')){
  let x=0,y=0,vx=0,vy=0,tx=0,ty=0,lastTime=0,frame=0,returning=false,cap=0;
  function step(now){
    const dt=Math.min(.05,Math.max(0,(now-lastTime)/1000));
    lastTime=now;
    const omega=4744/(returning?settings.returnTime:settings.approach);
    const decay=Math.exp(-omega*dt);
    const ax=vx+omega*(x-tx), ay=vy+omega*(y-ty);
    x=tx+(x-tx+ax*dt)*decay;
    y=ty+(y-ty+ay*dt)*decay;
    vx=(vx-omega*ax*dt)*decay;
    vy=(vy-omega*ay*dt)*decay;
    if(Math.hypot(x-tx,y-ty,vx/omega,vy/omega)<.025 || motion.matches){
      x=motion.matches?0:tx;y=motion.matches?0:ty;
      vx=vy=frame=0;
    }else frame=requestAnimationFrame(step);
    x=Math.max(-cap,Math.min(cap,x));
    el.style.translate=x||y?x+'px '+y+'px':'';
  }
  function aim(a,b){
    tx=a;ty=b;
    if(!frame){lastTime=performance.now();frame=requestAnimationFrame(step)}
  }
  const zone=el.closest('#contact-card') || el;
  zone.addEventListener('pointermove',e=>{
    if((zone===el && !finePointer.matches) || motion.matches || e.pointerType!=='mouse')return;
    const box=el.getBoundingClientRect();
    const dx=e.clientX-box.left-box.width/2+x;
    const dy=e.clientY-box.top-box.height/2+y;
    if(zone!==el && (Math.abs(dx)>box.width/2+20 || Math.abs(dy)>box.height/2+16)){
      if(!returning){returning=true;aim(0,0)}
      return;
    }
    const group=el.parentElement;
    const grouped=group.matches('nav,.arrows,.pills,.case-channels,.ov-actions');
    const gap=grouped?parseFloat(getComputedStyle(group).columnGap):0;
    const limit=grouped?Math.max(0,(gap-4)/2):el.matches('.brief,.round,.down,.pill')?5:9;
    cap=grouped?Math.max(0,(gap-2)/2):limit*2;
    const gain=settings.strength/100;
    returning=false;
    aim(Math.max(-cap,Math.min(cap,gain*limit*Math.tanh(dx/22))),gain*5*Math.tanh(dy/10));
  });
  for(const name of ['pointerleave','pointercancel','blur','click'])(name==='pointerleave'?zone:el).addEventListener(name,()=>{returning=true;aim(0,0)});
}
}
if(!document.querySelector('.hero')){
  initMenu({strength:200,approach:170,returnTime:240});
}
