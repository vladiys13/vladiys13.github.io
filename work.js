const catalog=window.VLADIYS_CASES;
const casesData=catalog.concat(window.VLADIYS_ARCHIVE);
const serviceFilters = {
  advertising:'Реклама',
  strategy:'Контент-стратегия',
  production:'Продюсирование',
  direction:'Креативное руководство'
};
const topics=[['Все',null],...Object.entries(serviceFilters).map(([key,label])=>[
  label,catalog.filter(c=>c.services.includes(key)).map(c=>c.id)
])];

const richCases={
  "one2fan": {
    "layout": "reels-row",
    "heroMinimal": true,
    "metric": "400 млн просмотров в месяц по всей сети",
    "kind": "РУКОВОДИТЕЛЬ ПРОДАКШНА",
    "manifesto": {
      "title": "ЧТО СНИМАЕМ СЕГОДНЯ?",
      "body": "Каждую неделю больше 35 блогеров получали от меня ответ на этот вопрос."
    },
    split:{
      work:'Креативная стратегия, продюсирование, руководство продакшном',
      layout:'brief',
      task:'Наладить регулярный выпуск коротких видео для зрителей в США, Европе и Азии.',
      approach:'Я предлагал блогерам идеи, подбирал треки и показывал, с какого кадра начать. Ещё до съёмки продумывал несколько вариантов монтажа и расписывал, какие кадры нужны для каждого. Так мы с командой собирали до трёх версий ролика без досъёмок.'
    },
    "gallery": [
      { "type": "video", "src": "assets/o2f/o2f-v1.mp4", "label": "40,2 млн просмотров" },
      { "type": "video", "src": "assets/o2f/o2f-v2.mp4", "label": "5,8 млн просмотров" },
      { "type": "video", "src": "assets/o2f/o2f-v3.mp4", "label": "39,1 млн просмотров" },
      { "type": "video", "src": "assets/o2f/o2f-v4.mp4", "label": "7,7 млн просмотров" }
    ],
    "facts": [
      ["Клиент", "One2Fan"],
      ["Моя роль", "Креативный продюсер и руководитель продакшна"],
      ["Год", "2026"],
      ["Формат", "Reels, Shorts, TikTok"]
    ],
    "stats": [
      ["400", "Просмотров в месяц", "млн"],
      ["×3", "Объём выпуска"],
      ["−70%", "Расходы на монтаж"]
    ],
    "archive": {
      "tag": "БЛОГЕРЫ",
      "items": [
        { "src": "assets/o2f/o2f-1.jpg", "alt": "One2Fan — кадр 01" },
        { "src": "assets/o2f/o2f-2.jpg", "alt": "One2Fan — кадр 02" },
        { "src": "assets/o2f/o2f-8.jpg", "alt": "One2Fan — кадр 03" },
        { "src": "assets/o2f/o2f-6.png", "alt": "One2Fan — кадр 04" },
        { "src": "assets/o2f/o2f-7.png", "alt": "One2Fan — кадр 05" }
      ],
      "profiles": [
        "assets/o2f/o2f-3.png",
        "assets/o2f/o2f-4.png",
        "assets/o2f/o2f-5.png"
      ]
    }
  },
  "crypto-falcon": {
    layout:'episodes',
    gallery:[
      {id:'Cy-yMIGyDVg',start:27,title:'Как купить крипту на Bybit с телефона?'},
      {id:'DMyxxMsXF3Q',start:1,title:'Как вывести деньги с биржи на карту без блокировки счёта?',featuredResult:true}
    ],
    "metric": "Выпуск про вывод денег на карту набрал в 13,6 раза больше просмотров, чем в среднем на канале",
    "kind": "КРЕАТИВНАЯ СТРАТЕГИЯ",
    heroMinimal:true,
    desc:'Пошаговые видео о криптовалюте для новичков на YouTube.',
    manifesto:{
      title:'Я НА БИРЖЕ. ЧТО ДАЛЬШЕ?',
      body:'Как купить крипту с телефона? А как потом вывести деньги? Для Crypto Falcon я превратил вопросы новичков в серию выпусков на YouTube.'
    },
    split:{
      layout:'brief',
      work:'Креативная стратегия, продюсирование, рекламные интеграции',
      task:'Привлечь новую аудиторию в Telegram-канал Crypto Falcon и увеличить количество регистраций на Bybit по реферальной ссылке проекта.',
      approach:'За основу я взял вопросы, с которыми сталкиваются новички в криптовалюте. Вместе с командой мы превратили их в серию пошаговых видео с мемами, разбором типичных ошибок и нативными интеграциями Bybit и Telegram-канала.'
    },
    facts:[
      ['Клиент','Crypto Falcon'],
      ['Год','2025'],
      ['Роль','Креативный продюсер'],
      ['Формат','YouTube']
    ],
    stats:[['×13,6','Просмотры выпуска относительно среднего по каналу']],
    statSource:'По данным vidIQ'
  },
  "brain": {
    "layout": "episodes",
    "gallery": [
      {"id": "gY2dNMSQxeQ", "start": 0, "title": "Яна Эдельштейн — выпуск на YouTube"}
    ],
    "metric": "660 тыс. просмотров за 50 дней",
    "kind": "ПЕРЕЗАПУСК ТРЁХ КАНАЛОВ",
    "facts": [
      ["Клиент", "Яна Эдельштейн"],
      ["Год", "2026"],
      ["Роль", "Контент-стратегия, YouTube-продюсирование"],
      ["Направление", "Education / YouTube"],
      ["Формат", "Выпуски, Shorts, прямые эфиры и посты"]
    ],

    "heroMinimal": true,
    "manifesto": {
      "title": "ТРИ КАНАЛА В ОДНИХ РУКАХ",
      "body": "Я перезапустил три YouTube-канала Яны Эдельштейн и сам вёл все три. Из материалов команды я собрал и опубликовал 180 выпусков и Shorts.",
      "channels": ["yanaedelshtein", "nauka.budushego", "secret_materials"]
    },
    "split": {
      "layout": "brief",
      "work": "Контент-стратегия, YouTube-продюсирование",
      "task": "Выстроить системный выпуск контента на трёх YouTube-каналах и вырастить органический охват.",
      "approach": "Отвечал за контент-сетку: подбирал темы, распределял ролики и график выхода между каналами. Перемонтировал записи эфиров, адаптировал публикации из Instagram и Telegram под YouTube, делал обложки и оптимизировал видео под поиск."
    },
    "stats": [
      [
        "660",
        "Просмотров за 50 дней",
        "тыс."
      ],
      [
        "×2,1",
        "Рост суммарных просмотров"
      ],
      [
        "3,3",
        "Новых подписчиков",
        "тыс."
      ]
    ]
  },
  "auto": {
    "layout": "episodes",
    "gallery": [
      {"id": "_XX9vMeZhKA", "start": 0, "title": "US Auto App — видеоразбор"}
    ],
    "metric": "1,95 млн просмотров за 4 недели",
    "kind": "СТРАТЕГИЯ · 11 АККАУНТОВ",
    "facts": [
      ["Клиент", "US Auto App"],
      ["Год", "2026"],
      ["Роль", "Контент-стратегия, тестирование креативов"],
      ["Направление", "Mobile App · USA"],
      ["Формат", "Shorts и Reels"]
    ],

    "heroMinimal": true,
    "manifesto": {
      "title": "ЗАЧЕМ ВТОРОЙ СПИДОМЕТР?",
      "body": "В машине уже есть спидометр. Как убедить водителя платить 8 долларов за такой же на iPhone?"
    },
    "split": {
      "layout": "brief",
      "work": "Контент-стратегия, тестирование креативов",
      "task": "Привлечь платных подписчиков из США без новых съёмок. В роликах мы предлагали зрителям запросить гайд по безопасности, а через него знакомили с приложением.",
      "approach": "На 11 аккаунтах я тестировал разные варианты начала ролика. Лучше всего работал вид из-за руля при дневном свете. В одном видео про мотоцикл мы назвали мощность и только потом уточнили, что речь об одном цилиндре. Зрители принялись считать и спорить."
    },
    "stats": [
      [
        "1,95",
        "Просмотров за 4 недели",
        "млн"
      ],
      [
        "×8",
        "Рост медианы просмотров на ролик"
      ],
      [
        "690",
        "Комментариев под роликом о мотоцикле"
      ]
    ]
  },
  "mixit": {
    "layout": "default",
    "metric": "Два разбора и сценарий интеграции",
    "kind": "АУДИТ РЕКЛАМЫ У БЛОГЕРОВ",
    "facts": [
      ["Проект", "MIXIT · Тестовое задание"],
      ["Год", "2026"],
      ["Роль", "Креативный аудит, сценарии"],
      ["Направление", "Beauty"],
      ["Формат", "Интеграции у блогеров"]
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "ЧТО ВИСИТ НА СУМКЕ?",
      "body": "В моём сценарии для Eva Energy Ева украшает сумку брелоками. Только когда она снимает крышку, становится понятно, что брелок с ракушкой на самом деле солнцезащитный стик MIXIT."
    },
    "split": {
      "layout": "brief",
      "work": "Креативный аудит, сценарии",
      "task": "За день разобрать два рекламных ролика MIXIT и написать сценарий на 30 секунд для Eva Energy.",
      "approach": "Я разобрал оба ролика по секундам и показал, где зритель теряет продукт из виду. Для Евы взял за основу её рубрику о переделке вещей. Стик появляется в тот момент, когда она выбирает украшения для сумки."
    }
  },
  "usmanova": {
    "layout": "reels-strip",
    "metric": "Более 300 видео в архиве",
    "kind": "КОНТЕНТ-СТРАТЕГИЯ · ФИТНЕС",
    "facts": [
      ["Проект", "Екатерина Усманова"],
      ["Заказчик", "Продюсерский центр BIRCH"],
      ["Год", "2026"],
      ["Роль", "Контент-стратегия, сценарий, монтаж"],
      ["Направление", "Fitness"],
      ["Формат", "YouTube, Shorts"]
    ],
    "gallery": [
      {type:'video',src:'assets/videos/usmanova-1.mp4',poster:'assets/videos/usmanova-1.jpg',label:'01 · Shorts'},
      {type:'video',src:'assets/videos/usmanova-2.mp4',poster:'assets/videos/usmanova-2.jpg',label:'02 · Shorts'},
      {type:'video',src:'assets/videos/usmanova-3.mp4',poster:'assets/videos/usmanova-3.jpg',label:'03 · Shorts'},
      {type:'video',src:'assets/videos/usmanova-4.mp4',poster:'assets/videos/usmanova-4.jpg',label:'04 · Shorts'},
      {type:'video',src:'assets/videos/usmanova-5.mp4',poster:'assets/videos/usmanova-5.jpg',label:'05 · Shorts'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "ДЕСЯТЬ ЛЕТ В АРХИВЕ",
      "body": "За десять лет на канале Екатерины Усмановой накопилось больше 300 видео. Из фрагментов разных тренировок я собрал новую серию Shorts."
    },
    "split": {
      "layout": "brief",
      "work": "Контент-стратегия, сценарий, монтаж",
      "task": "Вернуть внимание к полным тренировкам на YouTube без новых съёмок.",
      "approach": "Я пересматривал старые тренировки и придумывал, как по-новому раскрыть каждую тему. Сценарий собирал прямо на монтаже. Мог взять объяснение Екатерины из одного выпуска, а показ упражнения из другого. Для одного из роликов я восстановил её голос с помощью ИИ."
    }
  },
  "anar-dreams": {
    "layout": "reels-strip",
    "metric": "5 роликов",
    "kind": "АНГЛОЯЗЫЧНЫЕ SHORTS",
    "facts": [
      ["Проект", "Anar Dreams"],
      ["Студия", "Merlin AI"],
      ["Год", "2023"],
      ["Роль", "Креативная режиссура, монтаж"],
      ["Направление", "International / Personal Brand"],
      ["Формат", "Shorts, Reels"]
    ],
    "gallery": [
      {type:'video',src:'assets/videos/anar-1.mp4',poster:'assets/videos/anar-1.jpg'},
      {type:'video',src:'assets/videos/anar-2.mp4',poster:'assets/videos/anar-2.jpg'},
      {type:'video',src:'assets/videos/anar-3.mp4',poster:'assets/videos/anar-3.jpg'},
      {type:'video',src:'assets/videos/anar-4.mp4',poster:'assets/videos/anar-4.jpg'},
      {type:'video',src:'assets/videos/anar-5.mp4',poster:'assets/videos/anar-5.jpg'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "«ЗАКРОЙ ЭТО ВИДЕО»",
      "body": "С этой фразы начинается один из пяти англоязычных Shorts, которые мы сделали в Merlin AI. Во всех пяти роликах со зрителями говорит цифровой двойник Анара."
    },
    "split": {
      "layout": "brief",
      "work": "Креативная режиссура, монтаж",
      "task": "Заинтересовать англоязычных зрителей нейросетями и побудить их перейти из Shorts на бесплатный курс Анара.",
      "approach": "Я редактировал сценарии команды, согласовывал варианты аватара и подбирал кадры. В одном ролике Анар говорит прямо в камеру. В другом я оставил его в маленьком круге в углу, а на весь экран показал человека, который спит среди пачек денег. Монтаж и финальные правки всех пяти роликов я взял на себя."
    }
  },
  "singapore": {
    "layout": "cinema",
    "metric": "Ролик для стенда за 24 часа",
    "kind": "СОБЫТИЕ · СИНГАПУР",
    "facts": [
      ["Клиент", "Synthar"],
      ["Студия", "Merlin AI"],
      ["Год", "2023"],
      ["Роль", "Продюсирование, AI-продакшн полного цикла"],
      ["Направление", "Events / FinTech"],
      ["Формат", "Ролик для стенда · 16:9"]
    ],
    "gallery": [
      {type:'video',src:'assets/videos/singapore.mp4',poster:'assets/videos/singapore.jpg',label:'Singapore FinTech Festival'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "СУТКИ НА РОЛИК. СЕКУНДЫ НА ВНИМАНИЕ.",
      "body": "За 24 часа я сам сделал ролик для стенда Synthar на Singapore FinTech Festival. Пока работал, напрямую обсуждал с британской командой сценарий, показывал монтаж и сразу вносил правки."
    },
    "split": {
      "layout": "brief",
      "work": "Продюсирование, AI-продакшн полного цикла",
      "task": "За несколько секунд показать посетителям выставки, как Synthar создаёт видео с цифровым ведущим. Ролик должен был быть понятен и без звука.",
      "approach": "Я написал сценарий, создал аватара и синтезировал голос. В начале ролика ведущий говорит на нескольких языках. Дальше я показал, как пользователь выбирает сценарий и получает готовое видео на почту. При монтаже вынес ключевые фразы на экран крупным текстом. После показа ролика на стенде команда Synthar продемонстрировала технологию вживую на сцене фестиваля."
    }
  },
  "skyeng": {
    "layout": "cinema",
    "metric": "Ролик за 48 часов",
    "kind": "AI-ПРОДАКШН · КОНФЕРЕНЦИЯ",
    "facts": [
      ["Проект", "Skyeng"],
      ["Студия", "Merlin AI"],
      ["Год", "2023"],
      ["Роль", "Разработка концепции, креативная режиссура"],
      ["Направление", "EdTech"],
      ["Формат", "Ролик для конференции"],
    ],
    "gallery": [
      {type:'video',src:'assets/videos/skyeng.mp4',poster:'assets/videos/skyeng.jpg',label:'Skyeng × AI'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "ОДИН ГОЛОС. ТРИ ЯЗЫКА.",
      "body": "Основатель Skyeng переходит с английского на испанский, а потом на китайский. Всё это время в кадре его цифровой двойник."
    },
    "split": {
      "layout": "brief",
      "work": "Разработка концепции, креативная режиссура",
      "task": "В 2023 году бизнес только присматривался к генеративному ИИ. На конференции нужно было показать, как цифровой двойник уже тогда мог заменить ведущего в кадре и ускорить выпуск видео на разных языках.",
      "approach": "Я предложил показать за спиной ведущего историю технического прогресса от изобретения лампочки до запуска спутника. А будущее всё это время было в центре кадра. Сам ведущий был цифровым двойником."
    }
  },
  "zabeg": {
    "layout": "centered",
    "metric": "Анимация · 60 секунд",
    "kind": "AI-АНИМАЦИЯ · ЗАБЕГ.РФ",
    "facts": [
      ["Клиент", "ЗаБег.РФ"],
      ["Год", "2025"],
      ["Роль", "AI-продакшн полного цикла"],
      ["Направление", "Спорт / Events"],
      ["Формат", "AI-ролик"]
    ],
    "gallery": [
      {type:'video',src:'assets/videos/zabeg.mp4',poster:'assets/videos/zabeg.jpg',label:'Семейный старт'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "БЕГ У НИХ СЕМЕЙНЫЙ",
      "body": "К десятому полумарафону «ЗаБег.РФ» мы придумали историю о семье, в которой на старт выходят сразу три поколения."
    },
    "split": {
      "layout": "brief",
      "work": "AI-продакшн полного цикла",
      "task": "За минуту показать, как полумарафон объединяет людей, даже если между ними тысячи километров.",
      "approach": "Отец с сыном бегут на Алтае, а бабушка с внуком бегут по Барселоне. Я подобрал кадры так, чтобы один герой продолжал движение другого. Так кажется, будто все они бегут вместе."
    }
  },
  vois:{
    layout:'reels-row',
    heroMinimal:true,
    metric:'3 ролика за день',
    kind:'БЬЮТИ · СОЛО-ПРОДАКШН',
    desc:'Для VOIS я сам создавал цифровых двойников моделей, писал сценарии, генерировал кадры и монтировал ролики.',
    manifesto:{
      title:'3 РОЛИКА ЗА ДЕНЬ.',
      body:'Для VOIS я в одиночку делал Reels и Shorts с цифровыми двойниками моделей. Ещё я подготовил серию пинов для Pinterest.'
    },
    split:{
      work:'Оцифровка моделей, сценарии, генерация кадров с помощью ИИ, монтаж',
      layout:'brief',
      task:'Наладить ежедневный выпуск роликов о косметике VOIS без съёмок.',
      approach:'Я сам оцифровал моделей. Затем для каждого ролика писал сценарий, генерировал кадры с помощью ИИ и монтировал видео.'
    },
    facts:[
      ['Клиент','VOIS'],
      ['Год','2025'],
      ['Моя роль','Автор роликов и пинов'],
      ['Направление','Beauty'],
      ['Формат','Reels, Shorts и пины для Pinterest']
    ],
    gallery:[
      {type:'video',src:'assets/videos/vois-keratin.mp4',poster:'assets/videos/vois-keratin.jpg',label:'01 · Кератин'},
      {type:'video',src:'assets/videos/vois-oil.mp4',poster:'assets/videos/vois-oil.jpg',label:'02 · Массажное масло'},
      {type:'video',src:'assets/videos/vois-hyaluronic.mp4',poster:'assets/videos/vois-hyaluronic.jpg',label:'03 · Гиалуроновая сыворотка'},
      {type:'video',src:'assets/videos/vois-niacinamide.mp4',poster:'assets/videos/vois-niacinamide.jpg',label:'04 · Ниацинамид'}
    ],
    archive:{
      tag:'PINTEREST',
      items:[
        {src:'assets/vois/pin1.webp',alt:'VOIS Pinterest 01'},
        {src:'assets/vois/pin2.webp',alt:'VOIS Pinterest 02'},
        {src:'assets/vois/pin3.webp',alt:'VOIS Pinterest 03'},
        {src:'assets/vois/pin4.png',alt:'VOIS Pinterest 04'},
        {src:'assets/vois/pin5.png',alt:'VOIS Pinterest 05'},
        {src:'assets/vois/pin6.png',alt:'VOIS Pinterest 06'},
        {src:'assets/vois/pin7.png',alt:'VOIS Pinterest 07'},
        {src:'assets/vois/pin8.png',alt:'VOIS Pinterest 08'},
        {src:'assets/vois/pin9.png',alt:'VOIS Pinterest 09'},
        {src:'assets/vois/pin10.png',alt:'VOIS Pinterest 10'}
      ]
    }
  }
};

let visible=catalog.map((_,i)=>i);
const list=document.querySelector('main');
const modal=document.querySelector('#case-modal');
const profileViewer=document.querySelector('#profile-viewer');
const mixitReview=document.querySelector('.mixit-review');
const noteObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.add('drawn');
    noteObserver.unobserve(entry.target);
  }
},{threshold:0.2});
const mixitTabs=[...mixitReview.querySelectorAll('[role=tab]')];
function selectMixitTab(index){
  noteObserver.disconnect();
  mixitTabs.forEach((tab,i)=>{
    const active=i===index;
    tab.tabIndex=active?0:-1;
    tab.setAttribute('aria-selected',String(active));
    const panel=document.getElementById(tab.getAttribute('aria-controls'));
    panel.hidden=!active;
    panel.querySelectorAll('figure button').forEach(button=>{
      button.classList.remove('drawn');
      if(active)noteObserver.observe(button);
    });
  });
}
mixitTabs.forEach((tab,i)=>{
  tab.onclick=()=>selectMixitTab(i);
  tab.onkeydown=event=>{
    const n=mixitTabs.length;
    const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
    if(next===undefined)return;
    event.preventDefault();
    event.stopPropagation();
    selectMixitTab(next);
    mixitTabs[next].focus();
  };
});
mixitReview.querySelectorAll('figure button').forEach(button=>{
  const image=button.querySelector('img');
  button.setAttribute('aria-label','Увеличить кадр: '+image.alt);
  button.onclick=()=>{
    const large=profileViewer.querySelector('img');
    large.src=image.src;
    large.alt=image.alt;
    profileViewer.showModal();
  };
});
profileViewer.addEventListener('click',()=>profileViewer.close());

function profileGallery(sources){
  const row=document.createElement('div');
  row.className='profile-gallery';
  sources.forEach((src,i)=>{
    const button=document.createElement('button');
    button.type='button';
    const img=new Image();
    img.src=src;
    img.loading='lazy';
    img.alt='Профиль One2Fan '+(i+1);
    button.setAttribute('aria-label','Увеличить: '+img.alt);
    button.append(img);
    button.onclick=()=>{
      const large=profileViewer.querySelector('img');
      large.src=src;
      large.alt=img.alt;
      profileViewer.showModal();
    };
    row.append(button);
  });
  return row;
}
const num=i=>String(i+1).padStart(2,'0');
let active=-1,current=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');

function select(i){
  if(i===active)return;
  if(active>=0)list.children[active].classList.remove('active');
  active=i;
  list.children[i].classList.add('active');

}

let filterTimer=0;
function filterWorks(ids,animate=false){
  const apply=()=>{
    visible=catalog.map((_,i)=>i).filter(i=>!ids||ids.includes(casesData[i].id));
    [...list.children].forEach((el,i)=>el.hidden=!visible.includes(i));
  };
  document.querySelectorAll('.topics button').forEach((b,i)=>b.setAttribute('aria-pressed',String(topics[i][1]===ids)));
  clearTimeout(filterTimer);
  if(!animate || !grid || matchMedia('(prefers-reduced-motion: reduce)').matches){
    list.classList.remove('is-filtering');
    apply();
    return;
  }
  list.classList.add('is-filtering');
  filterTimer=setTimeout(()=>{
    apply();
    requestAnimationFrame(()=>list.classList.remove('is-filtering'));
  },150);
}

// Сначала работы, близкие по задаче, затем остальные из текущей подборки.
const related={
  one2fan:['auto','usmanova','brain','vois'],
  vois:['skyeng','mixit','anar-dreams','singapore'],
  'crypto-falcon':['brain','auto','anar-dreams','one2fan'],
  skyeng:['singapore','anar-dreams','vois','zabeg'],
  usmanova:['brain','one2fan','anar-dreams','zabeg'],
  zabeg:['skyeng','singapore','usmanova','vois'],
  brain:['usmanova','crypto-falcon','one2fan','auto'],
  auto:['one2fan','crypto-falcon','brain','usmanova'],
  'anar-dreams':['skyeng','vois','usmanova','singapore'],
  singapore:['skyeng','zabeg','anar-dreams','vois'],
  mixit:['vois','one2fan','crypto-falcon','auto']
};
function pickRelated(idx){
  const preferred=related[casesData[idx].id]||[];
  const picks=preferred.map(id=>catalog.findIndex(c=>c.id===id)).filter(i=>i>=0);
  const order=[...new Set([...picks,...catalog.map((_,i)=>i)])].filter(i=>i!==idx);
  return [...order.filter(i=>visible.includes(i)),...order.filter(i=>!visible.includes(i))];
}

function renderAlsoLike(idx){
  const trackEl=modal.querySelector('.also-track');
  const picks=pickRelated(idx);
  trackEl.replaceChildren(...picks.map(i=>{
    const c=casesData[i];
    const card=document.createElement('button');
    card.type='button';
    card.className='also-card';
    const sub=c.detail||richCases[c.id]?.metric||'';
    card.innerHTML=`

      <span class="also-meta">
        <b>${c.title}</b>
        ${sub?'<em>'+sub+'</em>':''}
        <span class="also-pill">СМОТРЕТЬ</span>
      </span>
    `;
    card.onclick=()=>openCase(i,false);
    return card;
  }));
  trackEl.scrollLeft=0;
}

modal.querySelector('.also-prev').onclick=()=>{
  const t=modal.querySelector('.also-track');
  const step=Math.max(t.clientWidth*0.8,260);
  if(t.scrollLeft<=4)t.scrollTo({left:t.scrollWidth,behavior:'smooth'});
  else t.scrollBy({left:-step,behavior:'smooth'});
};
modal.querySelector('.also-next').onclick=()=>{
  const t=modal.querySelector('.also-track');
  const step=Math.max(t.clientWidth*0.8,260);
  if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)t.scrollTo({left:0,behavior:'smooth'});
  else t.scrollBy({left:step,behavior:'smooth'});
};

const theater=document.getElementById('ea-theater');
const thStage=theater.querySelector('.ea-stage');
const thVideo=theater.querySelector('video');
const thTitle=theater.querySelector('.ea-title');
const thClose=theater.querySelector('.ea-close');
const thCredits=theater.querySelector('.ea-credits-layer');
const thCreditsGrid=theater.querySelector('.ea-credits-grid');
const thProgress=theater.querySelector('.ea-progress');
const thFill=theater.querySelector('.ea-progress-fill');
const thBtnPlay=theater.querySelector('[data-act=play]');
const thBtnPause=theater.querySelector('[data-act=pause]');
const thBtnMute=theater.querySelector('[data-act=mute]');
const thBtnUnmute=theater.querySelector('[data-act=unmute]');
const thBtnCredits=theater.querySelector('[data-act=credits]');
let theaterSourceEl=null;
let theaterClosing=false;
let theaterTimer=0;

function syncTheaterState(){
  const playing=!thVideo.paused&&!thVideo.ended;
  thBtnPlay.classList.toggle('active',playing);
  thBtnPause.classList.toggle('active',!playing);
  thBtnMute.classList.toggle('active',thVideo.muted);
  thBtnUnmute.classList.toggle('active',!thVideo.muted);
}

function syncTheaterProgress(){
  const dur=thVideo.duration||0;
  const pct=dur?(thVideo.currentTime/dur)*100:0;
  thFill.style.width=pct+'%';
  thProgress.setAttribute('aria-valuenow',String(Math.round(pct)));
}

thVideo.addEventListener('play',syncTheaterState);
thVideo.addEventListener('pause',syncTheaterState);
thVideo.addEventListener('ended',syncTheaterState);
thVideo.addEventListener('volumechange',syncTheaterState);
thVideo.addEventListener('timeupdate',syncTheaterProgress);
thVideo.addEventListener('loadedmetadata',syncTheaterProgress);

thBtnPlay.onclick=()=>thVideo.play().catch(()=>{});
thBtnPause.onclick=()=>thVideo.pause();
thVideo.onclick=()=>{if(thVideo.paused)thVideo.play().catch(()=>{});else thVideo.pause()};
thBtnMute.onclick=()=>{thVideo.muted=true;syncTheaterState()};
thBtnUnmute.onclick=()=>{thVideo.muted=false;syncTheaterState()};
thBtnCredits.onclick=()=>{
  const show=!thCredits.classList.contains('is-visible');
  thCredits.classList.toggle('is-visible',show);
  thCredits.setAttribute('aria-hidden',String(!show));
  thBtnCredits.classList.toggle('active',show);
};
thCredits.onclick=()=>{
  thCredits.classList.remove('is-visible');
  thCredits.setAttribute('aria-hidden','true');
  thBtnCredits.classList.remove('active');
};

const seekTheater=e=>{
  const r=thProgress.getBoundingClientRect();
  const ratio=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
  if(isFinite(thVideo.duration)&&thVideo.duration>0){
    thVideo.currentTime=ratio*thVideo.duration;
    syncTheaterProgress();
  }
};
let thDragging=false;
thProgress.addEventListener('pointerdown',e=>{
  thDragging=true;
  thProgress.setPointerCapture(e.pointerId);
  seekTheater(e);
});
thProgress.addEventListener('pointermove',e=>{if(thDragging)seekTheater(e)});
thProgress.addEventListener('pointerup',e=>{thDragging=false;thProgress.releasePointerCapture?.(e.pointerId)});

function theaterFlipTransform(el){
  const r=el.getBoundingClientRect();
  const s=Math.max(.08,Math.min(r.width/innerWidth,r.height/innerHeight));
  const cx=r.left+r.width/2;
  const cy=r.top+r.height/2;
  const dx=cx-innerWidth/2;
  const dy=cy-innerHeight/2;
  return `translate3d(${dx}px,${dy}px,0) scale(${s})`;
}

function openTheater(shot,sourceEl,caseObj,richObj,startTime=0){
  clearTimeout(theaterTimer);
  theaterClosing=false;
  theaterSourceEl=sourceEl;
  stopModalVideos();

  thTitle.textContent=shot.label?caseObj.title+' — '+shot.label:caseObj.title;
  thCredits.classList.remove('is-visible');
  thCredits.setAttribute('aria-hidden','true');
  thBtnCredits.classList.remove('active');

  const rows=[
    ['ПРОЕКТ',richObj?.facts?.find(([key])=>key==='Проект')?.[1]||caseObj.title],
    ...(richObj?.facts||[]).filter(([key,value])=>['Заказчик','Студия','Год','Роль','Моя роль','Формат'].includes(key)||(key==='Клиент' && value!==caseObj.title)),
    ['О ПРОЕКТЕ',richObj?.metric||caseObj.detail||caseObj.title]
  ];

  thCreditsGrid.innerHTML=rows.map(([k,val])=>`<div class="ea-credit-item"><small>${k}</small><p>${val}</p></div>`).join('');

  thVideo.src=shot.src;
  if(shot.poster)thVideo.poster=shot.poster;
  thVideo.muted=false;
  thFill.style.width='0%';
  if(startTime>0){
    const applyStart=()=>{if(isFinite(thVideo.duration)&&startTime<thVideo.duration)thVideo.currentTime=startTime;syncTheaterProgress()};
    if(thVideo.readyState>=1)applyStart();
    else thVideo.addEventListener('loadedmetadata',applyStart,{once:true});
  }
  syncTheaterState();

  theater.hidden=false;
  theater.setAttribute('aria-hidden','false');

  if(!reduced.matches && sourceEl){
    thStage.style.transformOrigin='center center';
    thStage.style.transition='none';
    thStage.style.transform=theaterFlipTransform(sourceEl);
    thStage.getBoundingClientRect();
    thStage.style.transition='transform .48s cubic-bezier(.22,1,.36,1)';
    requestAnimationFrame(()=>{
      theater.classList.add('is-open');
      thStage.style.transform='translate3d(0,0,0) scale(1)';
    });
  }else{
    thStage.style.transition='none';
    thStage.style.transform='none';
    theater.classList.add('is-open');
  }

  thVideo.play().catch(()=>{
    thVideo.muted=true;
    thVideo.play().catch(()=>{});
  });
}

function closeTheater(immediate=false){
  clearTimeout(theaterTimer);
  if(theater.hidden||theaterClosing)return;
  thVideo.pause();
  thCredits.classList.remove('is-visible');
  thBtnCredits.classList.remove('active');

  const finish=()=>{
    theaterClosing=false;
    theater.classList.remove('is-open');
    theater.hidden=true;
    theater.setAttribute('aria-hidden','true');
    thStage.style.transition='';
    thStage.style.transform='';
    thVideo.removeAttribute('src');
    thVideo.load();
    theaterSourceEl=null;
  };

  if(immediate||reduced.matches||!theaterSourceEl){
    finish();
    return;
  }
  theaterClosing=true;
  theater.classList.remove('is-open');
  thStage.style.transformOrigin='center center';
  thStage.style.transition='transform .38s cubic-bezier(.4,0,.2,1)';
  thStage.style.transform=theaterFlipTransform(theaterSourceEl);
  theaterTimer=setTimeout(finish,390);
}

thClose.onclick=()=>closeTheater(false);

function createHoverVideoThumb(shot,caseObj,richObj){
  const box=document.createElement('div');
  box.className='ea-thumb';
  box.tabIndex=0;
  box.setAttribute('role','button');
  box.setAttribute('aria-label','Развернуть видео '+(shot.label||caseObj.title));

  const v=document.createElement('video');
  v.src=shot.src;
  if(shot.poster)v.poster=shot.poster;
  v.muted=true;
  v.loop=true;
  v.playsInline=true;
  v.preload='metadata';

  const hint=document.createElement('span');
  hint.className='ea-thumb-hint';
  hint.textContent='СМОТРЕТЬ СО ЗВУКОМ';

  box.addEventListener('pointerenter',()=>{
    v.muted=true;
    v.play().catch(()=>{});
  });
  box.addEventListener('pointerleave',()=>{
    v.pause();
  });
  const launch=()=>{openTheater(shot,box,caseObj,richObj,v.currentTime||0)};
  box.addEventListener('click',launch);
  box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();launch()}});

  box.append(v,hint);
  return box;
}

function stopModalVideos(release=false){
  modal.querySelectorAll('video').forEach(v=>{try{v.pause();if(release){v.removeAttribute('src');v.load()}}catch{}});
  list.querySelectorAll('video').forEach(v=>{try{v.pause()}catch{}});
  list.querySelectorAll('.is-previewing').forEach(el=>el.classList.remove('is-previewing'));
}

function buildShotFigure(shot,sIdx,caseObj,richObj){
  const wrap=document.createElement('figure');
  wrap.className='case-shot'+(shot.type==='video'?' is-video':'');
  if(shot.type==='video'){
    wrap.append(createHoverVideoThumb(shot,caseObj,richObj));
    if(shot.label){
      const cap=document.createElement('figcaption');
      cap.textContent=shot.label;
      wrap.append(cap);
    }
  }else{
    const img=new Image();
    img.src=shot.src;
    img.alt=shot.alt||caseObj.title;
    if(sIdx>0)img.loading='lazy';
    wrap.append(img);
  }
  return wrap;
}

function openCase(i,push=true){
  profileViewer.close();
  closeTheater(true);
  stopModalVideos(true);
  current=i;
  const c=casesData[i];
  const rich=richCases[c.id];
  const hash='#case-'+c.id;
  noteObserver.disconnect();
  mixitReview.hidden=c.id!=='mixit';
  if(!mixitReview.hidden)selectMixitTab(0);
  if(push && location.hash!==hash)history.pushState({fromWork:true},'',hash);
  else history.replaceState(history.state,'',hash);

  const editorialEl=modal.querySelector('.case-editorial');
  const heroEl=modal.querySelector('.case-hero');
  const kickerEl=modal.querySelector('.case-kicker');
  const leadEl=modal.querySelector('.case-lead');
  const showcaseEl=modal.querySelector('.case-showcase');
  const minimalHero=Boolean(rich?.heroMinimal);
  editorialEl.classList.toggle('is-hero-minimal',minimalHero);
  modal.querySelector('.crumb-path').innerHTML='РАБОТЫ / <b>'+c.title.toUpperCase()+'</b>';
  kickerEl.hidden=true;
  kickerEl.textContent='';
  const titleEl=modal.querySelector('#case-name');
  titleEl.setAttribute('aria-label',c.title);
  titleEl.classList.toggle('long-title',c.title.split(' ').some(word=>word.length>10));
  if(reduced.matches){
    titleEl.textContent=c.title;
  }else{
    let charIdx=0;
    const words=c.title.split(' ');
    titleEl.innerHTML=words.map(w=>{
      const chars=[...w].map(ch=>`<span class="title-char" style="--i:${charIdx++}">${ch}</span>`).join('');
      return `<span class="title-word" aria-hidden="true">${chars}</span>`;
    }).join(' ');
  }
  const hasManifesto=Boolean(rich?.manifesto);
  leadEl.textContent=rich?.desc||c.detail||'';
  leadEl.hidden=hasManifesto||!leadEl.textContent;
  if(minimalHero)showcaseEl.after(leadEl);
  else heroEl.append(leadEl);
  const shots=rich?.gallery??[];
  showcaseEl.hidden=!shots.length;
  const layout=rich?.layout||'default';
  showcaseEl.className='case-showcase is-'+layout+(shots.length===1?' is-single':'');
  if(layout==='episodes'){
    showcaseEl.replaceChildren(...shots.map(({id,start,title,featuredResult},n)=>{
      const url='https://www.youtube.com/watch?v='+id+'&t='+start+'s';
      const card=document.createElement('div');
      card.className='episode'+(featuredResult?' episode-result':'');
      card.innerHTML=`
        <span class="episode-pill-zone">
          <a class="brief-contact" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title} — смотреть в новой вкладке">
            <span>Смотреть</span><span aria-hidden="true"><span>Смотреть</span></span>
          </a>
        </span>
        <a class="episode-cover" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title}"><span class="episode-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8.5 5.5v13l10.5-6.5z" fill="currentColor"/></svg></span></a>`;
      const zone=card.firstElementChild;
      const pill=zone.firstElementChild;
      const cover=card.lastElementChild;
      zone.addEventListener('pointermove',e=>{
        if(e.pointerType==='touch'||reduced.matches)return;
        const r=zone.getBoundingClientRect();
        const x=((e.clientX-r.left)/r.width-0.5)*28;
        const y=((e.clientY-r.top)/r.height-0.5)*16;
        pill.classList.add('is-magnet');
        pill.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      });
      zone.addEventListener('pointerleave',()=>{
        pill.classList.remove('is-magnet');
        pill.style.transform='';
      });
      const img=new Image();
      img.alt='';
      const sizes=id==='_XX9vMeZhKA'?['hqdefault']:['maxresdefault','sddefault','hqdefault'];
      function nextPreview(){
        const size=sizes.shift();
        if(size){
          img.src='https://i.ytimg.com/vi/'+id+'/'+size+'.jpg';
          return;
        }
        const label=document.createElement('span');
        label.className='episode-fallback';
        label.textContent=title;
        cover.append(label);
      }
      img.onerror=nextPreview;
      img.onload=()=>img.naturalWidth>200?cover.prepend(img):nextPreview();
      nextPreview();
      return card;
    }));
  }else if(layout==='reels-strip'){
    const wrap=document.createElement('div');
    wrap.className='strip-wrap';
    const prev=document.createElement('button');
    prev.type='button';
    prev.className='strip-nav strip-prev';
    prev.setAttribute('aria-label','Предыдущие ролики');

    const track=document.createElement('div');
    track.className='strip-track';
    track.append(...shots.map((shot,sIdx)=>buildShotFigure(shot,sIdx,c,rich)));
    const next=document.createElement('button');
    next.type='button';
    next.className='strip-nav strip-next';
    next.setAttribute('aria-label','Следующие ролики');

    prev.onclick=()=>{
      const step=Math.max(track.clientWidth*0.66,240);
      if(track.scrollLeft<=4)track.scrollTo({left:track.scrollWidth,behavior:'smooth'});
      else track.scrollBy({left:-step,behavior:'smooth'});
    };
    next.onclick=()=>{
      const step=Math.max(track.clientWidth*0.66,240);
      if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4)track.scrollTo({left:0,behavior:'smooth'});
      else track.scrollBy({left:step,behavior:'smooth'});
    };
    wrap.append(prev,track,next);
    showcaseEl.replaceChildren(wrap);
  }else{
    const gridEl=document.createElement('div');
    gridEl.className='showcase-grid';
    gridEl.append(...shots.map((shot,sIdx)=>buildShotFigure(shot,sIdx,c,rich)));
    showcaseEl.replaceChildren(gridEl);
  }

  const manifestoEl=modal.querySelector('.case-manifesto');
  if(rich?.manifesto){
    manifestoEl.hidden=false;
    const m=rich.manifesto;
    manifestoEl.innerHTML=`<h3 class="manifesto-title">${m.title}</h3>${m.mark?`<img class="manifesto-mark" src="${m.mark}" alt="">`:''}<p class="manifesto-body">${m.body}</p>${m.credit?`<p class="manifesto-credit">${m.credit}</p>`:''}`;
    if(m.breakdown){
      manifestoEl.insertAdjacentHTML('beforeend', `<div class="case-channels"><a href="${m.breakdown}" target="_blank" rel="noopener noreferrer">СМОТРЕТЬ РАЗБОР</a></div>`);
    }
    if(m.channels){
      const links=document.createElement('div');
      links.className='case-channels';
      for(const handle of m.channels){
        const link=document.createElement('a');
        link.href='https://www.youtube.com/@'+handle;
        link.textContent='@'+handle;
        link.target='_blank';
        link.rel='noopener noreferrer';
        links.append(link);
      }
      manifestoEl.append(links);
    }
  }else{
    manifestoEl.hidden=true;
    manifestoEl.replaceChildren();
  }

  const splitEl=modal.querySelector('.case-split');
  splitEl.revealObserver?.disconnect();
  splitEl.classList.remove('is-ready','is-revealed');
  splitEl.classList.toggle('case-brief',rich?.split?.layout==='brief');
  // Keep the shared results node when rebuilding the previous brief.
  const previousStats=splitEl.querySelector('.case-stats');
  if(previousStats)splitEl.after(previousStats);
  if(rich?.split){
    splitEl.hidden=false;
    const s=rich.split;
    const facts=Object.fromEntries(rich.facts);
    splitEl.innerHTML=s.layout==='brief' ? `
      <div class="brief-copy">
        <div class="brief-section"><h3>Задача</h3><p>${s.task}</p></div>
        <div class="brief-section"><h3>Подход</h3><p>${s.approach}</p></div>
        <div class="brief-actions"></div>
        <div class="brief-acc">
          <button type="button" class="brief-acc-btn" aria-expanded="false"><span>Детали</span><span class="brief-acc-arrow" aria-hidden="true"><svg viewBox="0 0 19.02 10.33" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M1 1l8.51 8.15L18.02 1"/></svg></span></button>
          <div class="brief-acc-panel" aria-hidden="true">
            <div class="brief-acc-inner">
              <dl>
                <div><dt>${rich.facts[0][0]}</dt><dd>${rich.facts[0][1]}</dd></div>
                ${facts['Студия'] ? '<div><dt>Студия</dt><dd>'+facts['Студия']+'</dd></div>' : ''}
                ${facts['Заказчик'] ? '<div><dt>Заказчик</dt><dd>'+facts['Заказчик']+'</dd></div>' : ''}
                <div><dt>Что я делал</dt><dd>${s.work}</dd></div>
                <div><dt>${facts['Год']?'Год':'Формат'}</dt><dd>${facts['Год']||facts['Формат']}</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </div>` : `
      <h3 class="archive-tag"><span>[</span>О ПРОЕКТЕ<span>]</span></h3>
      <div><h4>[ Задача ]</h4><p class="split-task">${s.task}</p></div>
      <figure><img src="${s.image}" alt="${s.imageAlt}" loading="lazy"></figure>
      <div class="split-answer">
        <h4>[ Подход ]</h4><p>${s.approach}</p>
        <small><b>Клиент</b> ${facts['Клиент']}<br><b>Что я делал</b> ${s.work}<br>${facts['Год'] ? '<b>Год</b> '+facts['Год'] : '<b>Форматы</b> '+facts['Формат']}</small>
      </div>`;
    if(s.layout!=='brief' && matchMedia('(orientation: landscape) and (min-width:761px) and (prefers-reduced-motion:no-preference)').matches){
      splitEl.classList.add('is-ready');
      const observer=new IntersectionObserver(([entry])=>{
        if(entry.isIntersecting && splitEl.revealObserver===observer){
          splitEl.classList.add('is-revealed');
          observer.disconnect();
        }
      },{root:modal,rootMargin:'0px 0px -'+Math.round(modal.clientHeight*.65)+'px 0px'});
      splitEl.revealObserver=observer;
      observer.observe(splitEl);
    }
  }else{
    splitEl.hidden=true;
    splitEl.replaceChildren();
  }

  const storyBand=modal.querySelector('.case-story-band');
  const storyBody=modal.querySelector('.case-story-body');
  const factsEl=modal.querySelector('.case-facts');
  const statsEl=modal.querySelector('.case-stats');
  if(hasManifesto||!rich){
    storyBand.hidden=true;
    storyBody.replaceChildren();
    factsEl.replaceChildren();
  }else{
    storyBand.hidden=false;
    const storyBlocks=rich.accordions;
    storyBody.replaceChildren(...storyBlocks.map(([title,body])=>{
      const b=document.createElement('div');
      b.className='story-block';
      b.innerHTML=`<h4>${title}</h4><p>${body}</p>`;
      return b;
    }));
    const facts=rich.facts;
    factsEl.replaceChildren(...facts.map(([k,val])=>{
      const div=document.createElement('div');
      div.innerHTML=`<dt>${k}</dt><dd>${val}</dd>`;
      return div;
    }));
  }
  statsEl.classList.toggle('triple-result',rich?.stats?.length===3);
  statsEl.classList.toggle('single-result',Boolean(rich?.split && rich.stats?.length===1));
  if(rich?.stats&&rich.stats.length){
    statsEl.hidden=false;
    statsEl.replaceChildren(...rich.stats.map(([val,label,unit])=>{
      const item=document.createElement('div');
      item.className='stat-item';
      const valHtml=String(val).replace(/,/g,'<i class="stat-comma">,</i>');
      item.innerHTML=`<strong>${valHtml}${unit?' <em>'+unit+'</em>':''}</strong><span>${label}</span>`;
      if(rich.statSource){
        const source=document.createElement('cite');
        source.textContent=rich.statSource;
        item.append(source);
      }
      return item;
    }));
  }else{
    statsEl.hidden=true;
    statsEl.replaceChildren();
  }

  const archiveEl=modal.querySelector('.case-archive');
  const profiles=rich?.archive?.profiles;
  editorialEl.classList.toggle('has-profiles',Boolean(profiles));
  archiveEl.before(statsEl);
  if(rich?.archive?.items?.length){
    archiveEl.hidden=false;
    const head=document.createElement('div');
    head.className='archive-head';
    const {tag,left,right}=rich.archive;
    head.innerHTML=`<p class="archive-tag"><span>[</span><span>${tag||'ARCHIVE'}</span><span>]</span></p>`;
    if(left||right)head.insertAdjacentHTML('beforeend',`<div class="archive-meta"><span>${left||''}</span><span>${right||''}</span></div>`);
    const gridWrap=document.createElement('div');
    gridWrap.className='archive-grid';
    gridWrap.append(...rich.archive.items.map(it=>{
      const fig=document.createElement('figure');
      fig.className='archive-cell';
      const img=new Image();
      img.src=it.src;
      img.alt=it.alt||c.title;
      img.loading='lazy';
      fig.append(img);
      return fig;
    }));
    archiveEl.replaceChildren(head,gridWrap);
    if(profiles)archiveEl.append(profileGallery(profiles));
  }else{
    archiveEl.hidden=true;
    archiveEl.replaceChildren();
  }

  const ctaEl=modal.querySelector('.case-cta-band .cta-solid');
  ctaEl.textContent='Обсудить похожий проект';
  ctaEl.href='https://t.me/vladiys13?text='+encodeURIComponent('Привет, Влад! Хочу обсудить проект в духе '+c.title+'.');
  const briefActions=splitEl.querySelector('.brief-actions');
  ctaEl.closest('.case-cta-band').hidden=Boolean(briefActions);
  if(briefActions){
    const makePill=(text,href,solid,ext)=>{
      const a=document.createElement('a');
      a.className='brief-contact'+(solid?' is-solid':'');
      a.href=href;
      if(ext){a.target='_blank';a.rel='noopener';}
      a.innerHTML=`<span>${text}</span><span aria-hidden="true"><span>${text}</span></span>`;
      a.addEventListener('pointermove',e=>{
        if(e.pointerType!=='mouse'||reduced.matches)return;
        const r=a.getBoundingClientRect();
        const x=((e.clientX-r.left)/r.width-0.5)*14;
        const y=((e.clientY-r.top)/r.height-0.5)*8;
        a.classList.add('is-magnet');
        a.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      });
      a.addEventListener('pointerleave',()=>{
        a.classList.remove('is-magnet');
        a.style.transform='';
      });
      return a;
    };
    briefActions.replaceChildren(
      makePill('Обсудить проект',ctaEl.href,false,true),
      makePill('Все услуги и форматы','services.html',true,false)
    );
    const accBtn=splitEl.querySelector('.brief-acc-btn');
    splitEl.append(statsEl,briefActions,splitEl.querySelector('.brief-acc'));
    const accPanel=splitEl.querySelector('.brief-acc-panel');
    if(accBtn&&accPanel){
      accBtn.onclick=()=>{
        const open=accBtn.getAttribute('aria-expanded')==='true';
        accBtn.setAttribute('aria-expanded',String(!open));
        accPanel.setAttribute('aria-hidden',String(open));
        if(reduced.matches){
          accPanel.style.height=open?'0px':'auto';
          return;
        }
        if(!open){
          accPanel.style.height=accPanel.offsetHeight+'px';
          accPanel.offsetHeight;
          accPanel.style.height=accPanel.scrollHeight+'px';
        }else{
          accPanel.style.height=accPanel.scrollHeight+'px';
          accPanel.offsetHeight;
          accPanel.style.height='0px';
        }
      };
      accPanel.addEventListener('transitionend',e=>{
        if(e.propertyName==='height'&&accBtn.getAttribute('aria-expanded')==='true'){
          accPanel.style.height='auto';
        }
      });
    }
  }

  renderAlsoLike(i);

  if(!modal.open)modal.show();
  if(document.activeElement===modal.querySelector('.dismiss'))document.activeElement.blur();
  modal.scrollTo({top:0,behavior:'instant'});
}

function closeCase(){
  closeTheater(true);
  stopModalVideos(true);
  if(!modal.open)return;
  if(history.state?.fromWork)history.back();
  else{
    history.replaceState(null,'',grid?'#grid':'#list');
    modal.close();
  }
}

modal.addEventListener('close',()=>{profileViewer.close();closeTheater(true);stopModalVideos(true)});
modal.querySelector('.dismiss').onclick=closeCase;
addEventListener('keydown',e=>{
  if(profileViewer.open)return;
  const contactOpen=document.getElementById('contact-card')?.open;
  if(contactOpen)return;
  if(!theater.hidden){
    if(e.key==='Escape'){e.preventDefault();closeTheater(false);return}
    if(e.code==='Space'){e.preventDefault();if(thVideo.paused)thVideo.play().catch(()=>{});else thVideo.pause()}
    return;
  }
  if(!modal.open)return;
  if(e.key==='Escape'){e.preventDefault();closeCase();return}
  if(e.key==='ArrowRight'){
    const pos=visible.indexOf(current);
    const nextIdx=visible[(pos+1+visible.length)%visible.length];
    if(nextIdx!==undefined)openCase(nextIdx,false);
  }
  if(e.key==='ArrowLeft'){
    const pos=visible.indexOf(current);
    const prevIdx=visible[pos<0?visible.length-1:(pos-1+visible.length)%visible.length];
    if(prevIdx!==undefined)openCase(prevIdx,false);
  }
});

addEventListener('popstate',()=>{
  const h=location.hash;
  if(h.startsWith('#case-')){
    const idx=casesData.findIndex(c=>'#case-'+c.id===h);
    if(idx>=0){openCase(idx,false);return}
  }
  if(modal.open)modal.close();
});

catalog.forEach((project,i)=>{
  const {title}=project;
  const item=document.createElement('button');
  item.type='button';
  item.dataset.case=casesData[i].id;
  item.textContent=title;
  const heading=document.createElement('span');
  heading.className='title-line';
  heading.append(...Array.from(item.childNodes));

  item.onpointerenter=()=>{if(!grid)select(i)};
  item.onfocus=()=>{if(!grid)select(i)};
  const caption=document.createElement('span');
  caption.className='caption';
  caption.innerHTML='<span><b>'+title+'</b><em>'+project.detail+'</em></span>';
  item.replaceChildren(heading,caption);
  item.onclick=()=>openCase(i,true);
  list.append(item);
});

/* Karo Store: посимвольный выезд заголовка «Работы» и мягкий параллакс превью за курсором */
const shopTitle=document.querySelector('.work-intro h1');
if(shopTitle && !shopTitle.querySelector('.shop-char')){
  const raw=shopTitle.textContent.trim();
  const word=document.createElement('span');
  word.className='shop-word';
  [...raw].forEach((ch,idx)=>{
    const span=document.createElement('span');
    span.className='shop-char';
    span.style.setProperty('--i',idx);
    span.textContent=ch;
    word.append(span);
  });
  shopTitle.setAttribute('aria-label',raw);
  shopTitle.replaceChildren(word);
}
if(matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
  list.addEventListener('pointermove',e=>{
    if(!grid)return;
    const thumb=e.target.closest('.thumb');
    if(!thumb)return;
    const r=thumb.getBoundingClientRect();
    const px=((e.clientX-r.left)/r.width-.5)*-3.2;
    const py=((e.clientY-r.top)/r.height-.5)*-3.2;
    thumb.style.setProperty('--px',px.toFixed(2)+'%');
    thumb.style.setProperty('--py',py.toFixed(2)+'%');
  });
  list.addEventListener('pointerout',e=>{
    const thumb=e.target.closest('.thumb');
    if(!thumb || thumb.contains(e.relatedTarget))return;
    thumb.style.removeProperty('--px');
    thumb.style.removeProperty('--py');
  });
}

topics.forEach(([label,ids],ti)=>{
  const button=document.createElement('button');
  button.type='button';
  button.style.setProperty('--ti',ti);
  button.textContent='/'+label;
  button.onclick=()=>filterWorks(ids,true);
  document.querySelector('.topics').append(button);
});
filterWorks(null,false);

function track(){
  if(grid||modal.open)return;
  list.style.setProperty('--scroll-y',scrollY+'px');
  const y=innerHeight/2;
  const i=[...list.children].findIndex(b=>b.getBoundingClientRect().bottom>=y);
  select(i<0?visible.at(-1):i);
}

const [asList,toggleView,asGrid]=document.querySelectorAll('.views button');
const initialView=location.hash;
let grid=initialView!=='#list';
document.body.classList.toggle('grid',grid);
function syncToggle(){
  asList.setAttribute('aria-pressed',String(!grid));
  asGrid.setAttribute('aria-pressed',String(grid));
  toggleView.setAttribute('aria-checked',String(grid));
}
syncToggle();

const viewsBar=document.querySelector('.views');
const siteFooter=document.querySelector('.site-footer');
if(viewsBar && siteFooter && 'IntersectionObserver' in window){
  new IntersectionObserver(entries=>{
    const hit=entries.some(e=>e.isIntersecting);
    viewsBar.classList.toggle('is-docked',grid && hit);
  },{threshold:0.05}).observe(siteFooter);
}

function setGrid(value){
  if(grid===value){syncToggle();return;}
  filterWorks(null);
  grid=value;
  document.body.classList.toggle('grid',grid);
  if(!grid && viewsBar)viewsBar.classList.remove('is-docked');
  if(!grid && active<0)select(0);
  history.replaceState(null,'',location.pathname+location.search+(grid?'#grid':'#list'));
  syncToggle();
  window.scrollTo(0,grid?0:list.children[Math.max(active,0)].offsetTop+list.children[Math.max(active,0)].offsetHeight/2-innerHeight/2);
  track();
}
asList.onclick=()=>setGrid(false);
asGrid.onclick=()=>setGrid(true);
toggleView.onclick=()=>setGrid(!grid);
addEventListener('scroll',track,{passive:true});
track();

if(initialView==='#still4'){
  openCase(catalog.findIndex(c=>c.id==='vois'),false);
}else if(initialView.startsWith('#case-')){
  const requested=casesData.findIndex(c=>'#case-'+c.id===initialView);
  if(requested>=0){
    list.children[requested]?.scrollIntoView({block:'center'});
    openCase(requested,false);
  }
}
addEventListener('hashchange',()=>{
  if(location.hash==='#grid'||location.hash==='#list'){
    if(modal.open)modal.close();
    setGrid(location.hash==='#grid');
  }
});
