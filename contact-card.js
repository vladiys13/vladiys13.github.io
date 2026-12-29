(()=>{
 const EMAIL='vlad001303@gmail.com';
 const trigger=document.querySelector('header .brief');
 const card=document.createElement('dialog');
 card.id='contact-card';
 card.setAttribute('aria-label','Контакты Владислава');
 card.innerHTML=`
 <div class="cc-head">
   <span class="cc-close-zone"><button class="cc-close" type="button" aria-label="Закрыть контакты">Закрыть</button></span>
 </div>
 <p class="cc-prompt">Что хотите снять, для кого и к какому сроку? Если пока есть только идея, расскажите о ней в Telegram.</p>
 <div class="cc-links">
   <a href="https://t.me/vladiys13" target="_blank" rel="noopener" data-pill="НАПИСАТЬ">ТГ: @vladiys13</a>
   <a href="mailto:${EMAIL}" data-copy="${EMAIL}" data-pill="КОПИРОВАТЬ">${EMAIL}</a>
   <a href="https://www.instagram.com/vladiys.effectus/" target="_blank" rel="noopener" data-pill="ПОСМОТРЕТЬ">IG: @vladiys.effectus</a>
 </div>
 <span class="cc-cursor" aria-hidden="true">ПОСМОТРЕТЬ</span>
 <figure aria-hidden="true">
   <svg viewBox="0 0 360 270"><defs><path id="sirin-spark" fill="currentColor" stroke="none" d="M0 -23 Q2 -2 20 0 Q2 2 0 23 Q-2 2 -20 0 Q-2 -2 0 -23Z"/></defs><path d="M25 168 A158 42 -14 0 1 335 92"/><g class="orbit" style="offset-path:path('M25 168 A158 42 -14 0 1 335 92')"><use href="#sirin-spark" transform="rotate(-23)"/></g></svg>
   <img data-src="/assets/sirin-contact.webp?v=2" decoding="async" alt="">
   <svg viewBox="0 0 360 270"><path d="M335 92 A158 42 -14 0 1 25 168"/><g class="orbit" style="offset-path:path('M335 92 A158 42 -14 0 1 25 168')"><use href="#sirin-spark" transform="rotate(-23)"/></g></svg>
 </figure>`;
 document.body.append(card);

 const closeZone=card.querySelector('.cc-close-zone');
 const closeBtn=card.querySelector('.cc-close');
 const cursorPill=card.querySelector('.cc-cursor');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
 let closing=false;
 let settleTimer=0;

 /* KARO-styled cursor follower pill on link hover (Emilie Aubry interaction) */
 let cx=-999,cy=-999,tx=-999,ty=-999,rafId=0,cursorVisible=false;
 function setTarget(e){
   const r=card.getBoundingClientRect();
   const pw=cursorPill.offsetWidth||110;
   tx=Math.max(8,Math.min(e.clientX-r.left+14,card.clientWidth-pw-8));
   ty=Math.max(8,e.clientY-r.top+card.scrollTop+14);
 }
 function tickCursor(){
   if(reduced.matches){cx=tx;cy=ty;}
   else{cx+=(tx-cx)*0.24;cy+=(ty-cy)*0.24;}
   cursorPill.style.transform=`translate3d(${cx}px,${cy}px,0)`;
   if(cursorVisible && !reduced.matches && (Math.abs(tx-cx)>0.2 || Math.abs(ty-cy)>0.2)){
     rafId=requestAnimationFrame(tickCursor);
   }else{
     rafId=0;
   }
 }
 card.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch')return;
   setTarget(e);
   if(cx<-900){cx=tx;cy=ty;}
   if(cursorVisible && !rafId)rafId=requestAnimationFrame(tickCursor);
 });
 card.querySelectorAll('.cc-links a').forEach(link=>{
   link.addEventListener('pointerenter',e=>{
     if(e.pointerType==='touch')return;
     const isCopied=link.dataset.copied==='1';
     cursorPill.textContent=isCopied?'СКОПИРОВАНО ✓':(link.dataset.pill||'ПОСМОТРЕТЬ');
     cursorPill.classList.toggle('is-copied',isCopied);
     cursorVisible=true;
     setTarget(e);
     cx=tx;cy=ty;
     cursorPill.style.transform=`translate3d(${cx}px,${cy}px,0)`;
     cursorPill.classList.add('is-visible');
   });
   link.addEventListener('pointerleave',()=>{
     cursorVisible=false;
     cursorPill.classList.remove('is-visible','is-copied');
   });
 });

 /* Magnetic hover on Close pill */
 closeZone.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch'||reduced.matches)return;
   const r=closeZone.getBoundingClientRect();
   const x=((e.clientX-r.left)/r.width-0.5)*20;
   const y=((e.clientY-r.top)/r.height-0.5)*12;
   closeBtn.classList.add('is-magnet');
   closeBtn.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
 });
 closeZone.addEventListener('pointerleave',()=>{
   closeBtn.classList.remove('is-magnet');
   closeBtn.style.transform='';
 });

 const copyTimers=new WeakMap();
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[data-copy]');
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   if(!navigator.clipboard?.writeText)return;
   e.preventDefault();
   const value=a.dataset.copy;
   const inCard=a.matches('.cc-links a');
   const hasPill=inCard && cursorVisible;
   const orig=a.dataset.origText||a.textContent;
   a.dataset.origText=orig;
   navigator.clipboard.writeText(value).then(()=>{
     a.dataset.copied='1';
     if(hasPill){
       cursorPill.textContent='СКОПИРОВАНО ✓';
       cursorPill.classList.add('is-copied');
     }else{
       a.textContent='Скопировано: '+value;
     }
     clearTimeout(copyTimers.get(a));
     copyTimers.set(a,setTimeout(()=>{
       if(!hasPill)a.textContent=a.dataset.origText||orig;
       delete a.dataset.copied;
       if(cursorVisible && a.matches('.cc-links a:hover')){
         cursorPill.textContent=a.dataset.pill||'КОПИРОВАТЬ';
         cursorPill.classList.remove('is-copied');
       }
     },1500));
   }).catch(()=>{
     location.href=a.href;
   });
 });

 function preloadArt(){
   const img=card.querySelector('img[data-src]');
   if(!img)return;
   img.src=img.dataset.src;
   img.removeAttribute('data-src');
 }
 function sync(){if(typeof playback==='function')playback()}

 function openCard(){
   if(closing)return;
   preloadArt();
   if(card.open){closeCard();return}
   if(trigger){
     const r=trigger.getBoundingClientRect();
     if(r.width)card.style.setProperty('--brief-w',Math.round(r.width)+'px');
   }
   card.classList.remove('leaving','settled');
   card.showModal();
   if(document.activeElement===closeBtn)closeBtn.blur();
   clearTimeout(settleTimer);
   settleTimer=setTimeout(()=>{if(card.open&&!closing)card.classList.add('settled')},520);
   sync();
 }

 function closeCard(){
   if(!card.open||closing)return;
   clearTimeout(settleTimer);
   cursorVisible=false;
   cursorPill.classList.remove('is-visible');
   closeBtn.classList.remove('is-magnet');
   closeBtn.style.transform='';
   card.classList.remove('settled');
   if(reduced.matches){card.close();return}
   closing=true;
   card.classList.add('leaving');
   const done=()=>{
     if(!closing)return;
     closing=false;
     card.classList.remove('leaving');
     if(card.open)card.close();
   };
   const anims=card.getAnimations({subtree:false});
   if(anims.length)Promise.allSettled(anims.map(a=>a.finished)).then(done);
   setTimeout(done,540);
 }

 if(trigger){
   trigger.addEventListener('pointerenter',preloadArt,{once:true,passive:true});
   trigger.addEventListener('focus',preloadArt,{once:true,passive:true});
   trigger.onclick=openCard;
 }
 closeBtn.onclick=closeCard;

 card.addEventListener('click',e=>{
   if(e.target!==card)return;
   const box=card.getBoundingClientRect();
   if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)closeCard();
 });
 card.addEventListener('cancel',e=>{
   e.preventDefault();
   closeCard();
 });
 card.addEventListener('close',()=>{
   closing=false;
   cursorVisible=false;
   cursorPill.classList.remove('is-visible');
   clearTimeout(settleTimer);
   card.classList.remove('leaving','settled');
   sync();
   if(trigger&&!document.querySelector('dialog[open]'))trigger.focus({preventScroll:true});
 });

 function fromLink(){
   if(['#connect','#request'].includes(location.hash)){
     history.replaceState(null,'',location.pathname+location.search);
     openCard();
   }
 }
 addEventListener('hashchange',fromLink);
 fromLink();
})();
