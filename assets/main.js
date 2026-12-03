(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#studio-menu');
  if (toggle && menu) {
    const closeButton = menu.querySelector('.menu-close');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let closing = false, timer;
    function finishClose(target, restoreFocus = true) {
      clearTimeout(timer);
      if (!menu.open) return;
      menu.close(); menu.classList.remove('is-closing'); closing = false;
      document.documentElement.classList.remove('menu-locked');
      toggle.setAttribute('aria-expanded', 'false');
      if (target) {
        if (window.baseNavigate) window.baseNavigate(target);
        else {
          const section = document.getElementById(target.slice(1));
          if(section){if(location.hash!==target) history.pushState(null,'',target);section.scrollIntoView({behavior:reduced.matches?'auto':'smooth'});}
        }
      } else if (restoreFocus && toggle.getClientRects().length) toggle.focus({preventScroll:true});
    }
    function closeMenu(target) {
      if (!menu.open || closing) return;
      closing = true;
      if (reduced.matches) return finishClose(target);
      menu.classList.add('is-closing');
      timer = setTimeout(() => finishClose(target), 240);
    }
    toggle.addEventListener('click', () => {
      if (menu.open) return;
      document.documentElement.classList.add('menu-locked');
      menu.showModal(); toggle.setAttribute('aria-expanded', 'true');
      closeButton.focus({preventScroll:true});
    });
    closeButton.addEventListener('click', () => closeMenu());
    menu.addEventListener('cancel', event => { event.preventDefault(); closeMenu(); });
    menu.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', event => {
      event.preventDefault(); closeMenu(a.getAttribute('href'));
    }));
    matchMedia('(min-width:1101px)').addEventListener('change', event => { if(event.matches) finishClose(null,false); });
  }
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=String(new Date().getFullYear()));
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target);}}),{threshold:.05});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
})();
