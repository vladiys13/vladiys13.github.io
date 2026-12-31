(() => {
  if (location.hostname !== 'vladiys13.github.io' || window.ym) return;
  const id = 116542122;
  const ym = window.ym = function () { (ym.a ||= []).push(arguments); };
  ym.l = Date.now();
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
  document.head.append(script);
  ym(id, 'init', {ssr:true, webvisor:true, clickmap:true, referrer:document.referrer,
    url:location.href, accurateTrackBounce:true, trackLinks:true});
  let previous = location.href;
  function trackRoute() {
    if (location.pathname === new URL(previous).pathname) return;
    ym(id, 'hit', location.href, {referer:previous, title:document.title});
    previous = location.href;
  }
  if (/^\/work[./]/.test(location.pathname)) {
    for (const method of ['pushState','replaceState']) {
      const original = history[method];
      history[method] = function (...args) {
        const result = original.apply(this,args);
        queueMicrotask(trackRoute);
        return result;
      };
    }
    addEventListener('popstate', trackRoute);
  }
})();
