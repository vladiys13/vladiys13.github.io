const root=document.querySelector('#verse'),find=q=>root.querySelector(q);
const YT_CHANNEL='https://www.youtube.com/@vladiys.effectus';


const films=[
  {title:'Питер за 3 дня — места из моих сохранёнок',img:'assets/world/piter3.webp',url:'https://youtu.be/wVB44u4rTV0',type:'Влог · 2:53'},
  {title:'Пошёл на горнолыжку через лес (ради 500 ₽)',img:'assets/world/forest500.webp',url:'https://youtu.be/7Pp8wz4Txls',type:'Влог · 2:00'},
  {title:'Качалка — это скучно. Как я нашёл выход?',img:'assets/world/gymboring.webp',url:'https://youtu.be/ZMrp6QTeRZg',type:'Фильм · 3:11'},
  {title:'Что можно снять на телефон за 8 тысяч',img:'assets/world/phone8k.webp',url:'https://www.youtube.com/shorts/0ae5KjpuwuE',type:'Shorts · Съёмка'},
];

function makeMixCard(item){
  const a=document.createElement('a');
  a.className='mix-card';
  a.href=item.url;
  a.target='_blank';
  a.rel='noopener';
  a.innerHTML=`<span class="mix-img"><img src="${item.img}" alt="${item.title}" loading="lazy"></span><b>${item.title}</b><small>${item.type}</small>`;
  return a;
}

function bindTabs(selector,render){
  const buttons=root.querySelectorAll(selector+' button');
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
    render(i);
  });
  render(0);
}

find('#feature').replaceChildren(...films.map(makeMixCard));

/* IV. МАСТЕРСКАЯ — стопка бумажных черновиков */
const deckFrames=[
  {src:'assets/draft0.webp',cap:'Первый бумажный макет сайта на ватмане'},
  {src:'assets/sirin.webp',cap:'Полная иллюстрация Сирин в стиле Билибина'},
  {src:'assets/firebird-sketch.webp',cap:'Эскиз Жар-птицы перед анимацией'},
  {src:'assets/draft2.webp',cap:'Перестановка блоков ножницами на столе'},
  {src:'assets/frogs.webp',cap:'Поиск характера для главной жабы'},
  {src:'assets/draft4.webp',cap:'Финальная схема сетки перед вёрсткой'}
];

const stack=find('#stack'),countEl=find('#count'),capEl=find('#desk-cap');
for(let i=deckFrames.length-1;i>=0;i--){
  const img=new Image();
  img.src=deckFrames[i].src;
  img.alt=deckFrames[i].cap;
  stack.append(img);
}
let slide=0;
function syncDeck(){
  countEl.textContent=String(slide+1).padStart(2,'0')+' / '+String(deckFrames.length).padStart(2,'0');
  capEl.textContent=deckFrames[slide].cap;
}
function nextCard(){
  stack.prepend(stack.lastChild);
  slide=(slide+1)%deckFrames.length;
  syncDeck();
}
syncDeck();
stack.onclick=nextCard;

let touchX=0;
stack.addEventListener('touchstart',e=>{touchX=e.touches[0].clientX},{passive:true});
stack.addEventListener('touchend',e=>{
  if(Math.abs(e.changedTouches[0].clientX-touchX)>36)nextCard();
},{passive:true});

/* V. ГАЛЕРЕЯ — чистые стоп-кадры и визуальные серии + лайтбокс */
const galleryItems=[
  {title:'ЗСД и вертолёт на закате',tag:'Петербург · Стоп-кадр',src:'assets/still20.webp',cat:'piter'},
  {title:'Дом с атлантами на Сапёрном',tag:'Петербург · Архитектура',src:'assets/ig6.webp',cat:'piter'},
  {title:'Три арки · контровой свет',tag:'Свет и форма',src:'assets/hero/arches.webp',cat:'light'},
  {title:'Красный зал в Манеже',tag:'Свет и форма · Цвет',src:'assets/ig8.webp',cat:'light'},
  {title:'Финский залив после заката',tag:'Петербург · Свет',src:'assets/04.webp',cat:'light'},
  {title:'Канал Грибоедова ночью',tag:'Петербург',src:'assets/ig2.webp',cat:'piter'},
  {title:'Неон в витрине',tag:'Свет и форма',src:'assets/ig7.webp',cat:'light'},
  {title:'Гимнастические кольца под куполом',tag:'Спорт',src:'assets/hero/rings.webp',cat:'sport'},
  {title:'Спуск в Охта Парке',tag:'Спорт · Движение',src:'assets/02.webp',cat:'sport'}
];

const viewer=document.querySelector('#world-viewer');
if(viewer){
  viewer.addEventListener('click',()=>viewer.close());
}

function makeGalleryCard(item){
  const btn=document.createElement('button');
  btn.type='button';
  btn.className='g-card';
  btn.setAttribute('aria-label','Увеличить: '+item.title);
  btn.innerHTML=`<span class="tile-frame"><img src="${item.src}" alt="${item.title}" loading="lazy"></span><b>${item.title}</b><small>${item.tag}</small>`;
  btn.onclick=()=>{
    if(!viewer)return;
    const img=viewer.querySelector('img');
    img.src=item.src;
    img.alt=item.title;
    viewer.querySelector('.wv-cap').textContent=item.title+' · '+item.tag;
    viewer.showModal();
  };
  return btn;
}

const gCats=[null,'piter','light','sport'];
if(!find('#gallery').hidden) bindTabs('#gallery-filters',i=>{
  const cat=gCats[i];
  const list=cat?galleryItems.filter(it=>it.cat===cat):galleryItems;
  find('#tiles').replaceChildren(...list.map(makeGalleryCard));
});

/* Режим жабы (пасхалка по всей странице) */
const mode=find('#mode'),intro=find('.intro p'),filmsNote=find('#films-note'),deskTag=find('#desk-tag');
const origIntro=intro.textContent,origFilms=filmsNote.textContent,origDesk=deskTag.textContent;
mode.onclick=()=>{
  const on=root.classList.toggle('croak');
  mode.setAttribute('aria-pressed',String(on));
  intro.textContent=on?'Он говорит, что снимает кино. Я пока видела только, как он полчаса выбирает шрифт и спорит со мной на монтаже.':origIntro;
  filmsNote.textContent=on?'Жаба посмотрела все четыре. Требует пятый про себя.':origFilms;
  deskTag.textContent=on?'Осторожно, творческий беспорядок':origDesk;
};

const handsToggle=find('.hands-toggle');
const handsVisible=new Set();
let handsPaused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function syncHands(){
  const label=handsPaused?'Смотреть':'Пауза';
  const faces=handsToggle.querySelectorAll('.face,.back');
  if(faces.length)faces.forEach(n=>n.textContent=label);
  else handsToggle.textContent=label;
  for(const clip of find('#hands').querySelectorAll('video')){
    if(handsPaused || document.hidden || !handsVisible.has(clip))clip.pause();
    else if(clip.paused)clip.play().catch(error=>{
      if(error.name==='NotAllowedError'){handsPaused=true;syncHands();}
    });
  }
}
const handsObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.intersectionRatio>=.12)handsVisible.add(entry.target);
    else handsVisible.delete(entry.target);
  }
  syncHands();
},{threshold:.12});
find('#hands').querySelectorAll('video').forEach(clip=>handsObserver.observe(clip));
handsToggle.onclick=()=>{handsPaused=!handsPaused;syncHands();};
document.addEventListener('visibilitychange',syncHands);
syncHands();
