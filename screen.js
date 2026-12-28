const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const root = document.documentElement;
const header = $('header');
const hero = $('.hero');
const shots = $$('.shot');
const titles = ['Берег','Кольца','Три арки','Лыжи'];
const subtitles = ['Сестрорецк','Тренировка','Приезд друга','Охта Парк'];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const settings = {
  strength: 200, approach: 170, returnTime: 240,
  sketchMode: 'wall', mark: 'wings', size: 111, shade: 12,
  noise: 2, ornament: 70, speed: 3, scrollFx: true,
  effect: 'lace', laceHold: 30, flow: 'left', pace: 56
};
let active = 0, paused = motion.matches || !!navigator.connection?.saveData;
let stopped = true, elapsed = 0, last = 0, timer = 0;
const two = n => String(n).padStart(2, '0');
const css = (prop, val) => root.style.setProperty('--' + prop, val);

function shotDuration() {
  const duration=shots[active].duration;
  return (Number.isFinite(duration) && duration>0 ? duration : settings.speed)*1000;
}
function paintProgress() {
  css('elapsed', Math.min(1, elapsed / shotDuration()));
}
function tick(t) {
  if (stopped) return;
  const clip = shots[active];
  if (clip.ended) elapsed = shotDuration();
  else if (!clip.paused) elapsed = clip.currentTime * 1000;
  else if (last) elapsed += t - last;
  last = t;
  if (elapsed >= shotDuration()) show(active + 1);
  paintProgress();
  timer = requestAnimationFrame(tick);
}
function playShot(){
  const clip=shots[active];
  if(!clip.src)clip.src=clip.dataset.src;
  clip.play().catch(()=>{}); // При запрете автозапуска остаётся постер.
  const next=shots[(active+1)%shots.length];
  if(!next.src){
    next.preload='auto';
    next.src=next.dataset.src;
  }
}
let heroReady = false;
window.addEventListener('load', () => {
  setTimeout(() => { heroReady = true; playback(); }, 300);
}, { once: true });
function playback() {
  if (!heroReady) return;
  const stop = paused || document.hidden || !!$('dialog[open]') || window.scrollY > hero.offsetHeight * .09;
  root.classList.toggle('paused', paused);
  const playBtn = $('#play');
  if (playBtn) {
    playBtn.setAttribute('aria-label', paused ? 'Воспроизвести кадры' : 'Пауза смены кадров');
    playBtn.setAttribute('aria-pressed', String(paused));
  }
  root.classList.toggle('stopped', stop);
  if (stop === stopped) return;
  stopped = stop;
  last = 0;
  if (stopped) {
    shots[active].pause();
    cancelAnimationFrame(timer);
  } else {
    playShot();
    timer = requestAnimationFrame(tick);
  }
}
function togglePlay() { paused = !paused; playback(); }

function show(index) {
  shots[active].pause();
  active = (index + shots.length) % shots.length;
  hero.dataset.frame = active;
  shots.forEach((shot, i) => shot.classList.toggle('current', i === active));
  if(shots[active].readyState)shots[active].currentTime=0;
  if(!stopped)playShot();
  $$('.bars button').forEach(btn => {
    if (+btn.dataset.i === active) btn.setAttribute('aria-current', 'true');
    else btn.removeAttribute('aria-current');
    btn.classList.toggle('past', +btn.dataset.i < active);
  });
  elapsed = 0; last = 0;
  paintProgress();
}

shots.forEach((_, i) => {
  const name = two(i + 1) + ' · ' + titles[i];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.dataset.i = i;
  btn.setAttribute('aria-label', name);
  btn.innerHTML = '<i class="bar-num">' + two(i + 1) + '</i><span class="bar-meta"><b>' + titles[i] + '</b><em>' + subtitles[i] + '</em></span>';
  btn.onclick = () => show(i);
  $('.bars').append(btn);
});

$('#play').onclick = togglePlay;
document.addEventListener('visibilitychange', playback);
motion.addEventListener('change', () => { if (motion.matches) paused = true; onScroll(); });

let touch;
hero.addEventListener('touchstart', e => {
  touch = e.touches.length === 1 && !e.target.closest('a,button') ? e.touches[0] : null;
}, { passive: true });
hero.addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.7) show(active - Math.sign(dx));
  touch = null;
}, { passive: true });

initMenu(settings);

function openPanel(id) {
  const dialog = $('#' + id);
  if (!dialog) return;
  dialog.showModal();
  playback();
}
$$('[data-open]').forEach(btn => btn.onclick = () => openPanel(btn.dataset.open));
$$('dialog').forEach(dialog => {
  const dismiss = () => dialog.close();
  dialog.oncancel = e => { e.preventDefault(); dismiss(); };
  const closeBtn = dialog.querySelector('.close');
  if (closeBtn) closeBtn.onclick = dismiss;
  dialog.onclose = playback;
  dialog.onclick = e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY > r.bottom || e.clientY < r.top)) dismiss();
  };
});

const ribbon = $('.frogs');
function setRibbon() {
  const width = Math.round(ribbon.getBoundingClientRect().height * 460 / 106);
  css('tile', width + 'px');
  css('period', width / settings.pace + 's');
  css('direction', settings.flow === 'right' ? 'reverse' : 'normal');
  ribbon.disabled = settings.flow === 'still' || motion.matches;
}
ribbon.onclick = () => ribbon.setAttribute('aria-pressed', String(ribbon.getAttribute('aria-pressed') !== 'true'));
new ResizeObserver(setRibbon).observe(ribbon);
motion.addEventListener('change', setRibbon);

function renderEffect(t) {
  if (settings.effect === 'lace' && settings.laceHold > 0) {
    const hold = settings.laceHold / 100;
    const distance = Math.abs(2 * t - 1);
    const edge = Math.max(0, (distance - hold) / (1 - hold));
    t = .5 + Math.sign(t - .5) * .5 * (.24 * distance + .76 * edge ** 1.5);
  }
  const relief = Math.sin(t * Math.PI);
  hero.dataset.effect = settings.effect;
  css('relief', relief);
  css('light', Math.round(150 * t - 25) + '%');
}

function onScroll() {
  const y = window.scrollY;
  const h = hero.offsetHeight || 1;
  const progress = Math.max(0, Math.min(1, y / (h * .41)));
  const p = settings.scrollFx && !motion.matches ? progress : 0;
  renderEffect(p);
  css('life', Math.max(0, 1 - progress * 1.45));
  $('.transport').inert = progress > .64;
  if (header) header.classList.toggle('on-light', y > h * .85);
  playback();
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll, { passive: true });

$('.stamp').onclick = () => {
  show(0);
  if (window.scrollY < 10) playEntrance(true);
};

document.onkeydown = e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.target.matches('input,textarea,select')) return;
  if ($('dialog[open]')) return;
  if (window.scrollY > hero.offsetHeight * .15) return;
  if (e.code === 'ArrowRight') show(active + 1);
  if (e.code === 'ArrowLeft') show(active - 1);
  if (e.code === 'Space' && !e.target.closest('button,a')) { e.preventDefault(); togglePlay(); }
};

css('zoom', settings.size / 100);
css('shade', settings.shade / 100);
css('noise', settings.noise / 100);
css('print', settings.ornament / 100);
css('speed', settings.speed + 's');
$('#universe').href = 'world.html#' + settings.sketchMode;
setRibbon();

$$('[data-open-contact]').forEach(btn => {
  btn.onclick = () => { const b = $('header .brief'); if (b) b.click(); };
});
$$('[data-open-services]').forEach(btn => {
  btn.onclick = () => { location.href = 'services.html'; };
});

const resultFrog = $('.result-frog');
if (resultFrog) {
  const showFrog = on => {
    resultFrog.classList.toggle('on', on);
    resultFrog.setAttribute('aria-pressed', String(on));
  };
  resultFrog.onpointerenter = e => { if (e.pointerType === 'mouse') showFrog(true); };
  resultFrog.onpointerleave = e => { if (e.pointerType === 'mouse') showFrog(false); };
  resultFrog.onclick = e => { if (e.pointerType !== 'mouse') showFrog(!resultFrog.classList.contains('on')); };
}

const finale = $('#finale');
const trailLayer = $('.finale-trail');
if (finale && trailLayer && matchMedia('(hover:hover) and (pointer:fine)').matches) {
  const trailShots = [
    'assets/draft0.webp', 'assets/still4.webp', 'assets/draft2.webp',
    'assets/still5.webp', 'assets/still20.webp', 'assets/still22.webp',
    'assets/ig1.webp', 'assets/ig5.webp', 'assets/01.webp', 'assets/03.webp'
  ];
  let lastX = -999, lastY = -999, shotIdx = 0;
  finale.addEventListener('pointermove', e => {
    if (motion.matches || e.pointerType !== 'mouse') return;
    const rect = finale.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (Math.hypot(x - lastX, y - lastY) < 92) return;
    lastX = x; lastY = y;
    const img = document.createElement('img');
    img.className = 'finale-photo';
    img.src = trailShots[shotIdx++ % trailShots.length];
    img.alt = '';
    img.style.left = x + 'px';
    img.style.top = y + 'px';
    img.style.setProperty('--r', ((Math.random() * 16) - 8).toFixed(1) + 'deg');
    trailLayer.append(img);
    requestAnimationFrame(() => img.classList.add('show'));
    setTimeout(() => {
      img.classList.remove('show');
      img.classList.add('fade');
      setTimeout(() => img.remove(), 440);
    }, 820);
  });
}
show(0);
onScroll();

async function playEntrance(replay = false) {
  if (!replay && !root.classList.contains('waiting')) return;
  if (replay) {
    root.classList.remove('intro');
    void root.offsetWidth;
    root.classList.remove('waiting');
    root.classList.add('intro');
    return;
  }
  await Promise.race([
    Promise.allSettled([$('h1 img:not([hidden])').decode()]),
    new Promise(resolve => setTimeout(resolve, 450))
  ]);
  root.classList.remove('waiting');
}
playEntrance();

for (const card of $$('.role-card')) {
  const video = card.querySelector('.frame video');
  if (!video) continue;
  let hovered = false;
  function syncPreview() {
    if ((!hovered && !card.matches(':focus-visible')) || document.hidden || motion.matches || navigator.connection?.saveData) {
      video.classList.remove('playing');
      video.pause();
      if (video.readyState) video.currentTime = 0;
      return;
    }
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(() => {});
  }
  video.addEventListener('playing', () => {
    if (!video.paused) video.classList.add('playing');
  });
  card.addEventListener('pointerenter', e => {
    hovered = e.pointerType === 'mouse' || e.pointerType === 'pen';
    syncPreview();
  });
  card.addEventListener('pointerleave', () => { hovered = false; syncPreview(); });
  card.addEventListener('focus', syncPreview);
  card.addEventListener('blur', syncPreview);
  document.addEventListener('visibilitychange', syncPreview);
  motion.addEventListener('change', syncPreview);
}
