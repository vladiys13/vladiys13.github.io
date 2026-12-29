(()=>{
  const page=document.querySelector('#services-page');
  if(!page){
    if(location.hash==='#services')location.replace('/services.html');
    return;
  }
  const contact=page.querySelector('.svc-actions a');
  const items=[...page.querySelectorAll('.svc-item')];
  let lastOpened=null;

  function updateContact(){
    if(!contact)return;
    const active=(lastOpened && lastOpened.classList.contains('is-open'))
      ? lastOpened
      : items.find(el=>el.classList.contains('is-open') && !el.hasAttribute('data-info'));
    const label=active && active.querySelector('.svc-trigger span');
    const message=label
      ? 'Привет, Влад! Хочу обсудить проект по направлению «'+label.textContent+'».'
      : 'Привет, Влад! Хочу обсудить проект.';
    contact.href='https://t.me/vladiys13?text='+encodeURIComponent(message);
  }

  items.forEach(item=>{
    const btn=item.querySelector('.svc-trigger');
    const panel=item.querySelector('.svc-panel');
    if(!btn)return;
    btn.addEventListener('click',()=>{
      const open=item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded',String(open));
      if(panel)panel.setAttribute('aria-hidden',String(!open));
      if(open && !item.hasAttribute('data-info'))lastOpened=item;
      updateContact();
    });
  });

  updateContact();
})();
