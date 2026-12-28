// Порядок карточек в каталоге и списке.
window.VLADIYS_CASES=[
  {id:'one2fan',title:'One2Fan',detail:'Продюсирование сети из 35+ блогеров',services:['production', 'direction']},
  {id:'vois',still:4,title:'VOIS',detail:'Цифровые модели для Reels, Shorts и Pinterest',services:['advertising']},
  {id:'skyeng',title:'Skyeng × AI',detail:'Ролик для конференции в команде Merlin AI',services:['advertising', 'direction']},
  {id:'crypto-falcon',title:'Crypto Falcon',detail:'YouTube и рекламные интеграции',services:['strategy', 'production']},
  {id:'brain',title:'Яна Эдельштейн',detail:'Перезапуск трёх YouTube-каналов',services:['strategy']},
  {id:'zabeg',title:'ЗаБег.РФ',detail:'Анимация для юбилейного полумарафона',services:['advertising']},
  {id:'usmanova',title:'Екатерина Усманова',detail:'Shorts из десятилетнего архива',services:['direction']},
  {id:'auto',title:'US Auto App',detail:'Контент для водителей в США',services:['strategy']},
  {id:'anar-dreams',title:'Anar Dreams',detail:'Пять англоязычных Shorts',services:['advertising', 'direction']},
  {id:'singapore',title:'Singapore FinTech Festival',detail:'Ролик для стенда за 24 часа',services:['advertising', 'production']},
  {id:'mixit',title:'MIXIT',detail:'Аудит и сценарий',services:['strategy']}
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
