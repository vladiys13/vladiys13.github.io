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
    "focus": "РУКОВОДИТЕЛЬ ПРОДАКШНА · США, ЕВРОПА, АЗИЯ",
    "metric": "400 млн просмотров в месяц по всей сети",
    "kind": "РУКОВОДИТЕЛЬ ПРОДАКШНА",
    "manifesto": {
      "title": "ЧТО СНИМАЕМ СЕГОДНЯ?",
      "body": "Каждую неделю больше 35 блогеров получали от меня ответ на этот вопрос."
    },
    split:{
      layout:'overview',
      work:'Креативная стратегия, продюсирование, руководство продакшном',
      contributionTitle:'Подход',
      thesis:'Выстроил производство коротких видео для 35+ блогеров One2Fan. Вместе с командой превращал повседневные съёмки и архивные кадры в короткие истории.',
      scope:[
        'КРЕАТИВНОЕ РУКОВОДСТВО',
        'ПЛЕЙБУКИ И ИДЕИ ДЛЯ АВТОРОВ',
        'ПЕРЕМОНТАЖ АРХИВНЫХ ВИДЕО',
        'УПРАВЛЕНИЕ ПОСТПРОДАКШНОМ'
      ],
      task:'В ленте сотни похожих танцев и лайфстайл-роликов. Как зацепить зрителя с первых секунд? Команда One2Fan хотела помочь блогерам чаще выпускать видео без сложных съёмок. Авторам нужны были свежие идеи и для новых роликов, и для тех, что уже лежали в архиве.',
      contribution:[
        'Иногда весь сюжет помещался в одну подпись. В кадре мог быть обычный танец или прогулка по улице. Я искал, какую деталь добавить в текст, чтобы зритель заметил в происходящем конфликт или уловил самоиронию автора.',
        'Такие приёмы я собрал в плейбуки для авторов. Каждую неделю предлагал блогерам идеи для съёмок, а в архиве искал кадры, которым можно было придать новый смысл. Отобранные видео передавал монтажёрам с отдельным ТЗ на перемонтаж.',
        'Я перестроил работу постпродакшна, и команда стала выпускать втрое больше роликов без дополнительных съёмок.'
      ],
      outcome:'Сеть вышла на 400 млн органических просмотров в месяц. От 11% до 15,8% зрителей, перешедших по ссылкам из роликов на One2Fan, регистрировались на платформе.'
    },
    "gallery": [
      { "type": "video", "src": "/assets/o2f/o2f-v1.mp4", "label": "40,2 млн просмотров" },
      { "type": "video", "src": "/assets/o2f/o2f-v2.mp4", "label": "5,8 млн просмотров" },
      { "type": "video", "src": "/assets/o2f/o2f-v3.mp4", "label": "39,1 млн просмотров" },
      { "type": "video", "src": "/assets/o2f/o2f-v4.mp4", "label": "7,7 млн просмотров" }
    ],
    "facts": [
      ["Клиент", "One2Fan"],
      ["Моя роль", "Креативный продюсер и руководитель продакшна"],
      ["Год", "2026"],
      ["Формат", "Reels, Shorts, TikTok"]
    ],
    "stats": [
      ["400", "Просмотров в месяц", "млн"],
      ["17,9", "Подписчиков у блогеров", "млн"],
      ["−70%", "Расходы на монтаж"]
    ],
    "archive": {
      "tag": "БЛОГЕРЫ",
      "items": [
        { "src": "/assets/o2f/o2f-1.jpg", "alt": "One2Fan — кадр 01" },
        { "src": "/assets/o2f/o2f-2.jpg", "alt": "One2Fan — кадр 02" },
        { "src": "/assets/o2f/o2f-8.jpg", "alt": "One2Fan — кадр 03" },
        { "src": "/assets/o2f/o2f-6.png", "alt": "One2Fan — кадр 04" },
        { "src": "/assets/o2f/o2f-7.png", "alt": "One2Fan — кадр 05" }
      ],
      "profiles": [
        "/assets/o2f/o2f-3.png",
        "/assets/o2f/o2f-4.png",
        "/assets/o2f/o2f-5.png"
      ]
    }
  },
  "crypto-falcon": {
    layout:'episodes',
    focus:'КРЕАТИВНЫЙ ПРОДЮСЕР · YOUTUBE · 2025',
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
      layout:'overview',
      contributionTitle:'Подход',
      work:'Креативная стратегия, продюсирование, рекламные интеграции',
      thesis:'Пошаговые YouTube-выпуски для Crypto Falcon, собранные вокруг реальных вопросов и страхов новичков на бирже.',
      scope:[
        'КРЕАТИВНАЯ СТРАТЕГИЯ КАНАЛА',
        'СЦЕНАРИИ И ПРОДЮСИРОВАНИЕ',
        'НАТИВНЫЕ ИНТЕГРАЦИИ',
        'УПАКОВКА ПОД ПОИСК YOUTUBE'
      ],
      task:'Привлечь новую аудиторию в Telegram-канал Crypto Falcon и увеличить количество регистраций на бирже Bybit по реферальной ссылке проекта.',
      contribution:[
        'Вместо сложных обзорных лекций в кадре мы взяли самые частые запросы аудитории: как купить крипту с телефона и как вывести деньги с биржи на карту без блокировки счёта.',
        'Вместе с командой превратили эти темы в пошаговые ролики с мемами, разбором типичных ошибок и естественными переходами в Telegram-канал и на Bybit. Параллельно обновил заголовки и обложки под поисковые запросы YouTube.'
      ],
      outcome:'Выпуск про вывод денег на карту набрал в 13,6 раза больше просмотров, чем в среднем по каналу по данным vidIQ, и продолжил приводить целевых зрителей из поиска.'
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
    "focus": "YOUTUBE-ПРОДЮСИРОВАНИЕ · 3 КАНАЛА · 2026",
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
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Контент-стратегия, YouTube-продюсирование",
      "thesis": "Перезапуск и ведение сразу трёх YouTube-каналов Яны Эдельштейн на архивных материалах команды.",
      "scope": [
        "КОНТЕНТ-СТРАТЕГИЯ НА ТРИ КАНАЛА",
        "ПЕРЕСБОРКА АРХИВА И ЭФИРОВ",
        "МОНТАЖ SHORTS И ВЫПУСКОВ",
        "УПАКОВКА И ПОИСК YOUTUBE"
      ],
      "channels": ["yanaedelshtein", "nauka.budushego", "secret_materials"],
      "task": "Вернуть регулярный выход видео и вырастить органические охваты сразу на трёх YouTube-каналах проекта без новых съёмок с экспертом.",
      "contribution": [
        "Взял все три канала в одни руки. Чтобы площадки росли равномерно, подбирал темы и собирал Shorts в связке с теми большими выпусками, которые уже лежали на каждом конкретном канале.",
        "Перемонтировал записи прямых эфиров и адаптировал материалы из Instagram и Telegram под формат YouTube. За 50 дней собрал и опубликовал 177 Shorts и три полных выпуска, оформил обложки и настроил заголовки под поиск."
      ],
      "outcome": "Суммарные просмотры выросли в 2,1 раза и достигли 660 тыс. за 50 дней, просмотры в Shorts увеличились в 4,8 раза, а каналы прибавили 3,3 тыс. новых подписчиков."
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
    "focus": "КОНТЕНТ-СТРАТЕГИЯ · РЫНОК США · 2026",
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
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Контент-стратегия, тестирование креативов",
      "thesis": "Продвижение мобильного спидометра на рынок США через сеть коротких видео без единой новой съёмки.",
      "scope": [
        "КОНТЕНТ-СТРАТЕГИЯ НА РЫНОК США",
        "ТЕСТИРОВАНИЕ КРЕАТИВОВ",
        "ВОРОНКА В ПОДПИСКУ ЧЕРЕЗ ГАЙД",
        "ПРОДАКШН SHORTS И REELS"
      ],
      "task": "В каждой машине уже есть спидометр. Нужно было убедить водителей из США платить 8 долларов за такое же приложение на iPhone и приводить платных подписчиков на готовых исходниках.",
      "contribution": [
        "Построил воронку через пользу: в роликах мы предлагали зрителям забрать бесплатный гайд по безопасности на дороге, а уже внутри знакомили их с приложением.",
        "На одиннадцати аккаунтах тестировал разные заходы первых секунд. Лучше всего сработали кадры из-за руля при дневном свете и байт на спор в комментариях. В одном из роликов про мотоцикл мы назвали мощность двигателя и лишь потом уточнили, что речь об одном цилиндре, после чего зрители массово пошли считать и спорить под видео."
      ],
      "outcome": "Сеть собрала 1,95 млн просмотров за четыре недели при восьмикратном росте медианы на ролик. Пять видео пробили отметку в 100 тыс. просмотров, а лучший выпуск набрал 413 тыс. просмотров и 690 комментариев."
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
        "413",
        "Лучший ролик в сетке",
        "тыс."
      ]
    ]
  },
  "mixit": {
    "layout": "default",
    "focus": "КРЕАТИВНЫЙ АУДИТ И СЦЕНАРИЙ · БЬЮТИ · 2026",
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
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Креативный аудит, сценарии",
      "thesis": "Посекундный разбор блогерских интеграций MIXIT и сценарий нативной рекламы, где продукт встроен в действие.",
      "scope": [
        "КРЕАТИВНЫЙ АУДИТ ИНТЕГРАЦИЙ",
        "РАЗБОР МОНТАЖА И УДЕРЖАНИЯ",
        "СЦЕНАРИЙ НАТИВНОЙ РЕКЛАМЫ",
        "РАСКАДРОВКА И РЕФЕРЕНСЫ"
      ],
      "task": "За сутки разобрать два вышедших рекламных ролика MIXIT у блогеров, найти точки потери внимания и предложить новый тридцатисекундный сценарий для Eva Energy.",
      "contribution": [
        "Отсмотрел интеграции со стиком SPF и зубной пастой по секундам. Прямо поверх стоп-кадров отметил места, где упаковка выпадает из фокуса, крупный план лица перетягивает внимание с продукта, а лишние реплики тормозят динамику.",
        "Для Eva Energy вписал рекламу в её привычную рубрику про обвесы на сумку. В начале ролика Ева цепляет на ручку брелок с ракушкой, и только когда она снимает крышку и проводит стиком поверх макияжа, зритель понимает, что это защита от солнца MIXIT."
      ]
    }
  },
  "usmanova": {
    "layout": "reels-strip",
    "focus": "КОНТЕНТ-СТРАТЕГИЯ, СЦЕНАРИЙ И МОНТАЖ · BIRCH · 2026",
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
      {type:'video',src:'/assets/videos/usmanova-1.mp4',poster:'/assets/videos/usmanova-1.jpg',label:'01 · Shorts'},
      {type:'video',src:'/assets/videos/usmanova-2.mp4',poster:'/assets/videos/usmanova-2.jpg',label:'02 · Shorts'},
      {type:'video',src:'/assets/videos/usmanova-3.mp4',poster:'/assets/videos/usmanova-3.jpg',label:'03 · Shorts'},
      {type:'video',src:'/assets/videos/usmanova-4.mp4',poster:'/assets/videos/usmanova-4.jpg',label:'04 · Shorts'},
      {type:'video',src:'/assets/videos/usmanova-5.mp4',poster:'/assets/videos/usmanova-5.jpg',label:'05 · Shorts'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "ДЕСЯТЬ ЛЕТ В АРХИВЕ",
      "body": "За десять лет на канале Екатерины Усмановой накопилось больше 300 видео. Из фрагментов разных тренировок я собрал новую серию Shorts."
    },
    "split": {
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Контент-стратегия, сценарий, монтаж",
      "thesis": "Новая серия динамичных Shorts для фитнес-канала Екатерины Усмановой, собранная целиком из старых выпусков.",
      "scope": [
        "РАБОТА С ВИДЕОАРХИВОМ",
        "ДРАМАТУРГИЯ И СБОРКА НА МОНТАЖЕ",
        "СИНТЕЗ И РЕСТАВРАЦИЯ ГОЛОСА",
        "КОНТЕНТ-СТРАТЕГИЯ ДЛЯ YOUTUBE"
      ],
      "task": "Вернуть внимание зрителей к полным тренировкам на YouTube-канале с десятилетней историей, используя накопленную базу из 300+ видео без новых съёмок с экспертом.",
      "contribution": [
        "Отсматривал архивные тренировки разных лет и искал, как заново подать знакомые темы в коротком формате. Новые сюжеты собирал прямо на монтаже: голосовое объяснение Екатерины мог взять из одного выпуска, а наглядный показ техники из другого.",
        "Там, где между кусками разных лет не хватало смысловой связки или чистого звука, дособирал фразы голосом Екатерины с помощью ИИ."
      ]
    }
  },
  "anar-dreams": {
    "layout": "reels-strip",
    "focus": "КРЕАТИВНАЯ РЕЖИССУРА И МОНТАЖ · MERLIN AI · 2023",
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
      {type:'video',src:'/assets/videos/anar-1.mp4',poster:'/assets/videos/anar-1.jpg'},
      {type:'video',src:'/assets/videos/anar-2.mp4',poster:'/assets/videos/anar-2.jpg'},
      {type:'video',src:'/assets/videos/anar-3.mp4',poster:'/assets/videos/anar-3.jpg'},
      {type:'video',src:'/assets/videos/anar-4.mp4',poster:'/assets/videos/anar-4.jpg'},
      {type:'video',src:'/assets/videos/anar-5.mp4',poster:'/assets/videos/anar-5.jpg'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "«ЗАКРОЙ ЭТО ВИДЕО»",
      "body": "С этой фразы начинается один из пяти англоязычных Shorts, которые мы сделали в Merlin AI. Во всех пяти роликах со зрителями говорит цифровой двойник Анара."
    },
    "split": {
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Креативная режиссура, монтаж",
      "thesis": "Серия англоязычных Shorts с цифровым двойником Анара для запуска воронки на зарубежную аудиторию.",
      "scope": [
        "РЕДАКТУРА СЦЕНАРИЕВ НА АНГЛИЙСКОМ",
        "КРЕАТИВНАЯ РЕЖИССУРА",
        "РАБОТА С AI-АВАТАРОМ",
        "ФИНАЛЬНЫЙ МОНТАЖ"
      ],
      "task": "Зацепить англоязычных зрителей темой нейросетей в коротких видео и перевести их на бесплатный курс автора без живых съёмок.",
      "contribution": [
        "В 2023 году цифровые аватары были ещё ранними, поэтому статичная говорящая голова сразу выдавала генерацию. Я выстроил режиссуру и монтаж так, чтобы искусственность не бросалась в глаза, а внимание с первой секунды забирал хук: один из роликов стартует прямо с фразы «Закрой это видео».",
        "В каждом выпуске менял композицию кадра. В одной сцене цифровой двойник Анара говорит крупным планом, а в другой уходит в небольшой круг в углу экрана, пока на весь кадр герой спит среди пачек денег. Весь монтаж и чистовую доработку пяти роликов сделал сам."
      ]
    }
  },
  "singapore": {
    "layout": "cinema",
    "focus": "ПРОДЮСИРОВАНИЕ И ПОЛНЫЙ ЦИКЛ · СИНГАПУР · 2023",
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
      {type:'video',src:'/assets/videos/singapore.mp4',poster:'/assets/videos/singapore.jpg',label:'Singapore FinTech Festival'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "СУТКИ НА РОЛИК. СЕКУНДЫ НА ВНИМАНИЕ.",
      "body": "За 24 часа я сам сделал ролик для стенда Synthar на Singapore FinTech Festival. Пока работал, напрямую обсуждал с британской командой сценарий, показывал монтаж и сразу вносил правки."
    },
    "split": {
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Продюсирование, AI-продакшн полного цикла",
      "thesis": "Проморолик цифрового ведущего Synthar для выставочного стенда на международном форуме в Сингапуре.",
      "scope": [
        "СЦЕНАРИЙ НА АНГЛИЙСКОМ ЯЗЫКЕ",
        "СОЗДАНИЕ AI-ВЕДУЩЕГО И ОЗВУЧКИ",
        "ТИПОГРАФИКА ДЛЯ ЭКРАНА БЕЗ ЗВУКА",
        "ПРОДАКШН ПОЛНОГО ЦИКЛА"
      ],
      "task": "В сжатый срок собрать видео для экрана на Singapore FinTech Festival, которое за несколько секунд объясняет проходящим мимо гостям принцип работы сервиса Synthar.",
      "contribution": [
        "В шумном павильоне выставки звук с экрана никто не слышит, поэтому я выстроил ролик вокруг наглядного интерфейса и крупной типографики. Показал весь путь пользователя от ввода текста до готового видео на почте так, чтобы суть продукта считывалась с любого места.",
        "Весь цикл от англоязычного сценария и сборки цифрового ведущего до синтеза речи и монтажа вёл один. По ходу работы напрямую связывался с британской командой Synthar, показывал черновые сборки и сразу вносил правки."
      ],
      "outcome": "От постановки задачи до готового файла прошло ровно 24 часа. Ролик крутился на стенде компании, после чего команда Synthar вживую показала технологию на сцене фестиваля."
    }
  },
  "skyeng": {
    "layout": "cinema",
    "focus": "КОНЦЕПЦИЯ И КРЕАТИВНАЯ РЕЖИССУРА · MERLIN AI · 2023",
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
      {type:'video',src:'/assets/videos/skyeng.mp4',poster:'/assets/videos/skyeng.jpg',label:'Skyeng × AI'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "ОДИН ГОЛОС. ТРИ ЯЗЫКА.",
      "body": "Основатель Skyeng переходит с английского на испанский, а потом на китайский. Всё это время в кадре его цифровой двойник."
    },
    "split": {
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "Разработка концепции, креативная режиссура",
      "thesis": "Открывающий ролик для профильной конференции о том, как генеративный ИИ меняет образование и коммуникацию.",
      "scope": [
        "РАЗРАБОТКА КОНЦЕПЦИИ",
        "КРЕАТИВНАЯ РЕЖИССУРА",
        "РАБОТА С МУЛЬТИЯЗЫЧНЫМ АВАТАРОМ",
        "AI-ПРОДАКШН ДЛЯ СЦЕНЫ"
      ],
      "task": "В 2023 году рынок только присматривался к нейросетям. За двое суток нужно было собрать для большого экрана наглядный ролик о том, на что уже способен цифровой двойник реального спикера.",
      "contribution": [
        "Придумал центральный приём ролика: основатель Skyeng в кадре свободно переходит с английского языка на испанский, а затем на китайский, пока за его спиной сменяются вехи технического прогресса от первой лампочки до запуска спутника.",
        "Режиссуру выстроил вокруг финального твиста. Зрители в зале следили за сменой эпох на фоне и только в конце понимали, что перед ними всё это время выступал не живой основатель, а его цифровой двойник."
      ]
    }
  },
  "zabeg": {
    "layout": "centered",
    "focus": "ИДЕЯ, РЕЖИССУРА И AI-АНИМАЦИЯ · 2025",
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
      {type:'video',src:'/assets/videos/zabeg.mp4',poster:'/assets/videos/zabeg.jpg',label:'Семейный старт'}
    ],
    "heroMinimal": true,
    "manifesto": {
      "title": "БЕГ У НИХ СЕМЕЙНЫЙ",
      "body": "К десятому полумарафону «ЗаБег.РФ» мы придумали историю о семье, в которой на старт выходят сразу три поколения."
    },
    "split": {
      "layout": "overview",
      "contributionTitle": "Подход",
      "work": "AI-продакшн полного цикла",
      "thesis": "Минутная анимационная история о беге, который связывает близких людей через города и часовые пояса.",
      "scope": [
        "ИДЕЯ И СЦЕНАРИЙ",
        "ГЕНЕРАЦИЯ ГЕРОЕВ И ЛОКАЦИЙ",
        "МОНТАЖ ЧЕРЕЗ ДВИЖЕНИЕ",
        "AI-АНИМАЦИЯ ПОЛНОГО ЦИКЛА"
      ],
      "task": "К юбилейному десятому полумарафону «ЗаБег.РФ» показать в коротком ролике, как общий старт объединяет семью, даже если в день забега между родными тысячи километров.",
      "contribution": [
        "Собрали сюжет вокруг трёх поколений одной семьи: отец с сыном выходят на пробежку в горах Алтая, а бабушка с внуком бегут по улицам Барселоны.",
        "Все сцены сгенерировал и выстроил по крупности так, чтобы шаг одного героя в конце кадра точно подхватывал следующий герой уже в другой точке мира. За счёт непрерывного движения возникает ощущение, что вся семья бежит одну дистанцию плечом к плечу."
      ]
    }
  },
  vois:{
    layout:'reels-row',
    heroMinimal:true,
    focus:'АВТОР РОЛИКОВ · 2025',
    metric:'3 ролика за день',
    kind:'БЬЮТИ · СОЛО-ПРОДАКШН',
    desc:'Серия коротких видео и пинов о косметике VOIS.',
    split:{
      work:'Сценарии, генерация кадров, монтаж и дизайн пинов',
      layout:'overview',
      contributionTitle:'Подход',
      thesis:'Как рассказать о косметике с помощью ИИ, сохранив доверие зрителя.',
      scope:[
        'КРЕАТИВНАЯ КОНЦЕПЦИЯ',
        'СЦЕНАРИИ И AI-ПРОДАКШН',
        'МОНТАЖ',
        'ПИНЫ ДЛЯ PINTEREST'
      ],
      task:'Наладить регулярный выпуск коротких видео о продуктах VOIS без студийных съёмок и отдельной команды.',
      contribution:[
        'Я решил не врать зрителю и не пытаться выдать ИИ-аватары за живых блогеров с отзывами. Вместо этого подобрал форматы и концепции под саму технологию, чтобы ролики держали внимание до конца и набирали просмотры.',
        'Поскольку генеративное видео тогда ещё было сырым, шероховатости я прятал за счёт визуала и плотного монтажа. Весь цикл от идеи и сценария до сборки кадров и монтажа вёл сам в темпе до трёх роликов за день, а отдельно сделал серию из десяти пинов для Pinterest.'
      ]
    },
    facts:[
      ['Клиент','VOIS'],
      ['Год','2025'],
      ['Моя роль','Автор роликов и пинов'],
      ['Направление','Beauty'],
      ['Формат','Короткие видео для соцсетей и пины для Pinterest']
    ],
    gallery:[
      {type:'video',src:'/assets/videos/vois-keratin.mp4',poster:'/assets/videos/vois-keratin.jpg',label:'01 · Кератин'},
      {type:'video',src:'/assets/videos/vois-oil.mp4',poster:'/assets/videos/vois-oil.jpg',label:'02 · Массажное масло'},
      {type:'video',src:'/assets/videos/vois-hyaluronic.mp4',poster:'/assets/videos/vois-hyaluronic.jpg',label:'03 · Гиалуроновая сыворотка'},
      {type:'video',src:'/assets/videos/vois-niacinamide.mp4',poster:'/assets/videos/vois-niacinamide.jpg',label:'04 · Ниацинамид'}
    ],
    archive:{
      tag:'PINTEREST',
      items:[
        {src:'/assets/vois/pin1.webp',alt:'VOIS Pinterest 01'},
        {src:'/assets/vois/pin2.webp',alt:'VOIS Pinterest 02'},
        {src:'/assets/vois/pin3.webp',alt:'VOIS Pinterest 03'},
        {src:'/assets/vois/pin4.png',alt:'VOIS Pinterest 04'},
        {src:'/assets/vois/pin5.png',alt:'VOIS Pinterest 05'},
        {src:'/assets/vois/pin6.png',alt:'VOIS Pinterest 06'},
        {src:'/assets/vois/pin7.png',alt:'VOIS Pinterest 07'},
        {src:'/assets/vois/pin8.png',alt:'VOIS Pinterest 08'},
        {src:'/assets/vois/pin9.png',alt:'VOIS Pinterest 09'},
        {src:'/assets/vois/pin10.png',alt:'VOIS Pinterest 10'}
      ]
    }
  }
};

let visible=catalog.map((_,i)=>i);
const list=document.querySelector('main');
// The published build has real project URLs. Local file previews still use hashes.
const staticRoutes=document.documentElement.hasAttribute('data-static-routes') && location.protocol!=='file:';
const caseURL=id=>staticRoutes && catalog.some(c=>c.id===id) ? '/work/'+id+'/' : (staticRoutes?'/work.html':'')+'#case-'+id;
function currentCaseHash(){
  const match=staticRoutes && location.pathname.match(/^\/work\/([^/]+)\/(?:index\.html)?$/);
  return match && !location.hash.startsWith('#case-') ? '#case-'+match[1] : location.hash;
}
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
  v.src=shot.poster?shot.src:shot.src+'#t=0.1';
  if(shot.poster)v.poster=shot.poster;
  v.muted=true;
  v.defaultMuted=true;
  v.loop=true;
  v.playsInline=true;
  v.setAttribute('muted','');
  v.setAttribute('playsinline','');
  v.setAttribute('webkit-playsinline','');
  v.preload=shot.poster?'metadata':'auto';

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

// The site navigation stays accessible above the case, but the covered catalogue must not receive focus.
const coveredCatalogue=document.querySelectorAll('body > .work-intro, body > main, body > .site-footer');
let returnToCard;
function openCase(i,push=true){
  profileViewer.close();
  closeTheater(true);
  stopModalVideos(true);
  current=i;
  const c=casesData[i];
  const rich=richCases[c.id];
  const url=caseURL(c.id);
  noteObserver.disconnect();
  mixitReview.hidden=c.id!=='mixit';
  if(!mixitReview.hidden)selectMixitTab(0);
  if(push && currentCaseHash()!=='#case-'+c.id)history.pushState({fromWork:true},'',url);
  else if(!staticRoutes || location.pathname!==url)history.replaceState(history.state,'',url);
  if(staticRoutes)document.title=c.title+' | Владислав Иванов · VLADIYS';

  const editorialEl=modal.querySelector('.case-editorial');
  const heroEl=modal.querySelector('.case-hero');
  const kickerEl=modal.querySelector('.case-kicker');
  const leadEl=modal.querySelector('.case-lead');
  const showcaseEl=modal.querySelector('.case-showcase');
  const minimalHero=Boolean(rich?.heroMinimal);
  const isOverview=rich?.split?.layout==='overview';
  editorialEl.classList.toggle('is-hero-minimal',minimalHero);
  editorialEl.classList.toggle('is-overview',isOverview);
  modal.querySelector('.crumb-path').innerHTML='РАБОТЫ / <b>'+c.title.toUpperCase()+'</b>';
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
  kickerEl.textContent=(rich?.focus||'').split(' · ')[0];
  kickerEl.hidden=!kickerEl.textContent;
  const hasManifesto=Boolean(rich?.manifesto) && !isOverview;
  leadEl.textContent=rich?.desc||c.detail||'';
  leadEl.hidden=hasManifesto||isOverview||!leadEl.textContent;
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
      const sources=[
        '/assets/cases/yt-'+id+'.jpg',
        ...(id==='_XX9vMeZhKA'?['hqdefault']:['maxresdefault','sddefault','hqdefault']).map(size=>'https://i.ytimg.com/vi/'+id+'/'+size+'.jpg')
      ];
      function nextPreview(){
        const src=sources.shift();
        if(src){
          img.src=src;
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
  if(rich?.manifesto && !isOverview){
    manifestoEl.hidden=false;
    const m=rich.manifesto;
    manifestoEl.innerHTML=`<h3 class="manifesto-title">${m.title}</h3>${m.mark?`<img class="manifesto-mark" src="${m.mark}" alt="">`:''}<p class="manifesto-body">${m.body}</p>${m.credit?`<p class="manifesto-credit">${m.credit}</p>`:''}`;
    if(m.breakdown){
      manifestoEl.insertAdjacentHTML('beforeend', `<div class="case-channels"><a class="pill" href="${m.breakdown}" target="_blank" rel="noopener noreferrer">СМОТРЕТЬ РАЗБОР</a></div>`);
    }
    if(m.channels){
      const links=document.createElement('div');
      links.className='case-channels';
      for(const handle of m.channels){
        const link=document.createElement('a');
        link.className='pill';
        link.href='https://www.youtube.com/@'+handle;
        link.textContent='@'+handle;
        link.target='_blank';
        link.rel='noopener noreferrer';
        links.append(link);
      }
      manifestoEl.append(links);
    }
    if(window.initMenu && initMenu.settings)initMenu(initMenu.settings,manifestoEl);
  }else if(isOverview && (rich?.split?.channels?.length || rich?.manifesto?.channels?.length)){
    manifestoEl.hidden=false;
    const links=document.createElement('div');
    links.className='case-channels';
    for(const handle of (rich.split.channels||rich.manifesto.channels)){
      const link=document.createElement('a');
      link.className='pill';
      link.href='https://www.youtube.com/@'+handle;
      link.textContent='@'+handle;
      link.target='_blank';
      link.rel='noopener noreferrer';
      links.append(link);
    }
    manifestoEl.replaceChildren(links);
    if(window.initMenu && initMenu.settings)initMenu(initMenu.settings,manifestoEl);
  }else{
    manifestoEl.hidden=true;
    manifestoEl.replaceChildren();
  }

  const splitEl=modal.querySelector('.case-split');
  splitEl.revealObserver?.disconnect();
  splitEl.classList.remove('is-ready','is-revealed');
  splitEl.classList.toggle('case-brief',rich?.split?.layout==='brief');
  splitEl.classList.toggle('case-overview',isOverview);
  // Keep the shared results node when rebuilding the previous brief.
  const previousStats=splitEl.querySelector('.case-stats');
  if(previousStats)splitEl.after(previousStats);
  if(rich?.split){
    splitEl.hidden=false;
    const s=rich.split;
    const facts=Object.fromEntries(rich.facts);
    const detailsBlock=content=>`
        <div class="brief-acc">
          <button type="button" class="brief-acc-btn" aria-controls="case-details-panel" aria-expanded="false"><span>Детали</span><span class="brief-acc-arrow" aria-hidden="true"><svg viewBox="0 0 19.02 10.33" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M1 1l8.51 8.15L18.02 1"/></svg></span></button>
          <div class="brief-acc-panel" id="case-details-panel" aria-hidden="true">
            <div class="brief-acc-inner">
              ${content}
            </div>
          </div>
        </div>
    `;
    const detailsList=`
      <dl>
        <div><dt>${rich.facts[0][0]}</dt><dd>${rich.facts[0][1]}</dd></div>
        ${facts['Студия'] ? '<div><dt>Студия</dt><dd>'+facts['Студия']+'</dd></div>' : ''}
        ${facts['Заказчик'] ? '<div><dt>Заказчик</dt><dd>'+facts['Заказчик']+'</dd></div>' : ''}
        <div><dt>Что я делал</dt><dd>${s.work}</dd></div>
        ${facts['Формат'] ? '<div><dt>Формат</dt><dd>'+facts['Формат']+'</dd></div>' : ''}
        ${facts['Год'] ? '<div><dt>Год</dt><dd>'+facts['Год']+'</dd></div>' : ''}
      </dl>
    `;
    splitEl.innerHTML=s.layout==='overview' ? `
      <div class="ov-wrap">
        <div class="ov-grid">
          <div class="ov-left">
            <p class="ov-thesis">${s.thesis}</p>
            <div class="ov-actions"></div>
            ${detailsBlock(detailsList)}
          </div>
          <div class="ov-right">
            <div class="ov-sec"><h3>Задача</h3><p>${s.task}</p></div>
            <div class="ov-sec"><h3>${s.contributionTitle || 'Что я делал'}</h3>${(Array.isArray(s.contribution)?s.contribution:[s.contribution]).map(p=>`<p>${p}</p>`).join('')}</div>
            ${s.outcome?`<div class="ov-sec"><h3>Результат</h3><p>${s.outcome}</p></div>`:''}
          </div>
        </div>
      </div>` : s.layout==='brief' ? `
      <div class="brief-copy">
        <div class="brief-section"><h3>Задача</h3><p>${s.task}</p></div>
        <div class="brief-section"><h3>Подход</h3><p>${s.approach}</p></div>
        <div class="brief-actions"></div>
        ${detailsBlock(detailsList)}
      </div>` : `
      <h3 class="archive-tag"><span>[</span>О ПРОЕКТЕ<span>]</span></h3>
      <div><h4>[ Задача ]</h4><p class="split-task">${s.task}</p></div>
      <figure><img src="${s.image}" alt="${s.imageAlt}" loading="lazy"></figure>
      <div class="split-answer">
        <h4>[ Подход ]</h4><p>${s.approach}</p>
        <small><b>Клиент</b> ${facts['Клиент']}<br><b>Что я делал</b> ${s.work}<br>${facts['Год'] ? '<b>Год</b> '+facts['Год'] : '<b>Форматы</b> '+facts['Формат']}</small>
      </div>`;
    if(s.layout!=='brief' && s.layout!=='overview' && matchMedia('(orientation: landscape) and (min-width:761px) and (prefers-reduced-motion:no-preference)').matches){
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
  if(hasManifesto||isOverview||!rich){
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
  statsEl.classList.toggle('double-result',rich?.stats?.length===2);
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
  ctaEl.textContent='Обсудить проект';
  ctaEl.href='https://t.me/vladiys13?text='+encodeURIComponent('Привет, Влад! Хочу обсудить проект в духе '+c.title+'.');
  const briefActions=splitEl.querySelector('.brief-actions');
  const ovActions=splitEl.querySelector('.ov-actions');
  ctaEl.closest('.case-cta-band').hidden=Boolean(briefActions||ovActions);
  if(ovActions){
    ovActions.innerHTML=`
      <a class="ov-pill pill" href="${ctaEl.href}" target="_blank" rel="noopener">Обсудить проект</a>
      <a class="ov-pill is-ghost pill" href="/services.html">Все услуги</a>`;
    if(window.initMenu && initMenu.settings)initMenu(initMenu.settings,ovActions);
  }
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
      makePill('Все услуги и форматы','/services.html',true,false)
    );
    splitEl.append(statsEl,briefActions,splitEl.querySelector('.brief-acc'));
  }
  if(isOverview||rich?.split?.layout==='brief'){
    const accBtn=splitEl.querySelector('.brief-acc-btn');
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

  if(!modal.open){
    returnToCard=list.children[i];
    modal.show();
    coveredCatalogue.forEach(el=>{el.inert=true});
  }
  titleEl.tabIndex=-1;
  titleEl.focus({preventScroll:true});
  modal.scrollTo({top:0,behavior:'instant'});
}

function closeCase(){
  closeTheater(true);
  stopModalVideos(true);
  if(!modal.open)return;
  if(history.state?.fromWork)history.back();
  else{
    history.replaceState(null,'',staticRoutes?'/work.html#grid':'#grid');
    dismissCase();
  }
}

function dismissCase(){
  modal.close();
  restoreCatalogue();
}
modal.addEventListener('close',restoreCatalogue);
function restoreCatalogue(){
  if(modal.open || !coveredCatalogue[0].inert)return;
  if(staticRoutes)document.title='VLADIYS · Работы';
  coveredCatalogue.forEach(el=>{el.inert=false});
  profileViewer.close();
  closeTheater(true);
  stopModalVideos(true);
  returnToCard?.focus({preventScroll:true});
  returnToCard=null;
}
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
  const h=currentCaseHash();
  if(h.startsWith('#case-')){
    const idx=casesData.findIndex(c=>'#case-'+c.id===h);
    if(idx>=0){openCase(idx,false);return}
  }
  if(modal.open)dismissCase();
});

document.getElementById('static-case')?.remove();
list.replaceChildren();
catalog.forEach((project,i)=>{
  const {title}=project;
  const item=document.createElement('a');
  item.href=caseURL(project.id);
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
  item.onclick=e=>{
    if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    openCase(i,true);
  };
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

const initialView=currentCaseHash();
let grid=true;
document.body.classList.add('grid');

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
  if(['#grid','','#list'].includes(currentCaseHash())){
    if(modal.open)dismissCase();
  }
});
