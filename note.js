(()=>{
  const drafts=document.querySelector('#drafts');
  const [,prev,next]=drafts.querySelectorAll('button');
  const captions=['Бумажный макет первого экрана','Витрина','Порядок блоков','Фотоархив','Набросок манифеста'];
  let page=0;
  function flip(step){
    page=(page+step+captions.length)%captions.length;
    const photo=drafts.querySelector('img');
    photo.src='assets/draft'+page+'.webp';
    photo.alt=captions[page];
    drafts.querySelector('span').textContent='0'+(page+1)+' / 05';
  }
  prev.onclick=()=>flip(-1);
  next.onclick=()=>flip(1);
  drafts.onkeydown=e=>{
    if(e.key==='ArrowRight')flip(1);
    if(e.key==='ArrowLeft')flip(-1);
  };
  const peek=document.querySelector('#peek');
  const fineHover=matchMedia('(hover:hover) and (pointer:fine)');
  let peekTimer=0;
  const hide=()=>{
    clearTimeout(peekTimer);
    peek.hidden=true;
  };
  document.addEventListener('pointerdown',hide,true);
  document.addEventListener('keydown',hide);
  window.addEventListener('resize',hide,{passive:true});
  for(const word of document.querySelectorAll('[data-shot]')){
    function show(){
      const box=word.getBoundingClientRect();
      if(peek.dataset.shot!==word.dataset.shot){
        peek.dataset.shot=word.dataset.shot;
        peek.src='assets/'+word.dataset.shot+'.webp';
      }
      peek.hidden=false;
      const w=peek.offsetWidth,h=peek.offsetHeight;
      const x=Math.min(innerWidth-w-16,Math.max(16,box.left+(box.width-w)/2));
      const y=box.bottom+h+24<innerHeight?box.bottom+16:box.top-h-16;
      peek.style.left=x+'px';
      peek.style.top=Math.max(16,y)+'px';
    }
    word.onpointerenter=word.onpointermove=e=>{
      if(e.pointerType==='mouse')show();
    };
    word.onpointerleave=e=>{
      if(e.pointerType==='mouse')hide();
    };
    word.onblur=hide;
    word.onfocus=show;
    if(!word.dataset.open){
      word.onclick=()=>{
        show();
        if(!fineHover.matches){
          clearTimeout(peekTimer);
          peekTimer=setTimeout(hide,1800);
        }
      };
    }
    word.addEventListener('click',()=>{if(word.dataset.open)hide()});
  }
  window.addEventListener('scroll',()=>{
    if(!peek.hidden&&(!fineHover.matches||!document.querySelector('[data-shot]:hover')))hide();
  },{passive:true});
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;

  const article=document.querySelector('#manifest article');
  const paragraphs=[...article.querySelectorAll(':scope > p')];
  const words=[];
  for(const p of paragraphs){
    for(const node of [...p.childNodes]){
      if(node.nodeType===Node.ELEMENT_NODE){
        words.push(node);
        continue;
      }
      if(node.nodeType!==Node.TEXT_NODE)continue;
      const parts=node.textContent.split(/([ \n\t\r]+)/);
      node.replaceWith(...parts.map(text=>{
        if(!text.trim())return text;
        const span=document.createElement('span');
        span.textContent=text;
        if(!/[\p{L}\p{N}]/u.test(text)&&words.length){
          span.dataset.punctuation='true';
        }
        words.push(span);
        return span;
      }));
    }
  }
  let count=0;
  const tokens=words.map(el=>{
    if(!el.dataset.punctuation)count++;
    const path=(el.matches('.mark')&&el.querySelector('path'));
    if(path)path.setAttribute('pathLength','1');
    return {el,index:count-1,path};
  });
  const clamp=x=>Math.max(0,Math.min(1,x));
  let scheduled=false,paintedOnce=false;
  function paintText(){
    scheduled=false;
    const top=paragraphs[0].getBoundingClientRect().top;
    const bottom=paragraphs.at(-1).getBoundingClientRect().bottom;
    if(paintedOnce&&(bottom<-120||top>innerHeight+120))return;
    paintedOnce=true;
    const progress=clamp((innerHeight*.83-top)/(innerHeight*.30+bottom-top));
    const spread=6;
    const cursor=progress*(count-1+spread);
    for(const {el,index,path} of tokens){
      const amount=clamp((cursor-index)/spread);
      el.style.opacity=.14+.86*amount;
      if(path){
        path.style.strokeDasharray='1';
        path.style.strokeDashoffset=1-clamp((amount-.45)/.55);
      }
    }
  }
  function queueText(){
    if(!scheduled){scheduled=true;requestAnimationFrame(paintText)}
  }
  addEventListener('scroll',queueText,{passive:true});
  addEventListener('resize',queueText,{passive:true});
  addEventListener('pageshow',queueText);
  new ResizeObserver(queueText).observe(article);
  paintText();

  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;
      observer.unobserve(el);
      el.animate([{opacity:.32,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:570,easing:'ease-out'});
    }
  },{threshold:.28});
  document.querySelectorAll('.sign,.scrap').forEach(el=>observer.observe(el));
})();
