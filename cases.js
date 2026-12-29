// Порядок карточек в каталоге и списке.
window.VLADIYS_CASES=[
  {id:'one2fan',title:'One2Fan',detail:'Руководитель продакшна · 35+ блогеров и 400 млн просмотров в месяц',services:['production', 'direction']},
  {id:'vois',still:4,title:'VOIS',detail:'Продакшн полного цикла · короткие видео для соцсетей и пины для Pinterest',services:['advertising']},
  {id:'skyeng',title:'Skyeng × AI',detail:'Концепция и режиссура · ролик с цифровым двойником основателя за 48 часов',services:['advertising', 'direction']},
  {id:'crypto-falcon',title:'Crypto Falcon',detail:'Креативный продюсер · пошаговые выпуски на YouTube, рост ×13,6 к среднему',services:['strategy', 'production']},
  {id:'brain',title:'Яна Эдельштейн',detail:'YouTube-продюсирование · 3 канала, 180 видео и 660 тыс. просмотров за 50 дней',services:['strategy']},
  {id:'zabeg',title:'ЗаБег.РФ',detail:'Идея и AI-анимация · история трёх поколений к десятому полумарафону',services:['advertising']},
  {id:'usmanova',title:'Екатерина Усманова',detail:'Стратегия и монтаж · серия Shorts из десятилетнего архива в 300+ видео',services:['direction']},
  {id:'auto',title:'US Auto App',detail:'Контент-стратегия на США · 1,95 млн просмотров за 4 недели, медиана ×8',services:['strategy']},
  {id:'anar-dreams',title:'Anar Dreams',detail:'Креативная режиссура и монтаж · 5 англоязычных Shorts с AI-аватаром',services:['advertising', 'direction']},
  {id:'singapore',title:'Singapore FinTech Festival',detail:'Полный цикл за 24 часа · ролик для стенда британской команды Synthar',services:['advertising', 'production']},
  {id:'mixit',title:'MIXIT',detail:'Креативный аудит и сценарий · посекундный разбор интеграций у блогеров',services:['strategy']}
];
// Только по старым прямым ссылкам, пока нет материалов для полного кейса.
window.VLADIYS_ARCHIVE=[
  {id:'abteam',title:'AB Team',detail:'7 млн подписчиков'},
  {id:'nevestate',title:'Nevestate'},
  {id:'odekolon',title:'Одеколон'},
  {id:'wollmer',title:'Wollmer'},
  {id:'developer',title:'Девелопер',detail:'Asian Gold'},
  {id:'qio',title:'QiO+'},
  {id:'imteam',title:'IMTEAM'}
];
document.querySelectorAll('[data-case-count]').forEach(el=>{
  el.textContent=String(window.VLADIYS_CASES.length);
});
