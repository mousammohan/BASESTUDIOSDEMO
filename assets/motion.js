(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  // Play once per tab session, skip deep links and respect reduced motion.
  const intro = document.querySelector('#studio-intro');
  let seen = false;
  try { seen = sessionStorage.getItem('base-intro-stack-v1') === '1'; } catch (_) {}
  if (intro && !reduced.matches && !seen && (!location.hash || location.hash === '#top') && scrollY < 20 && !document.hidden) {
    let done = false, releaseTimer, fallbackTimer, countFrame;
    const skip = intro.querySelector('.intro-skip');
    function releaseHero() { root.classList.remove('intro-hold'); }
    function finishIntro() {
      if (done) return;
      done = true;
      clearTimeout(releaseTimer); clearTimeout(fallbackTimer); cancelAnimationFrame(countFrame);
      releaseHero(); root.classList.remove('intro-active'); intro.hidden = true;
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onPreference);
      removeEventListener('pageshow', onRestore);
      if (document.activeElement === skip) document.querySelector('.header .brand')?.focus({preventScroll:true});
    }
    function onKey(event) { if (event.key === 'Tab' || event.key === 'Escape') finishIntro(); }
    function onVisibility() { if (document.hidden) finishIntro(); }
    function onPreference(event) { if (event.matches) finishIntro(); }
    function onRestore(event) { if (event.persisted) finishIntro(); }
    skip.addEventListener('click', finishIntro);
    intro.addEventListener('animationend', event => { if (event.target === intro && event.animationName === 'stack-screen-exit') finishIntro(); });
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onPreference);
    addEventListener('pageshow', onRestore);
    root.classList.add('intro-active','intro-hold'); intro.hidden = false;
    try { sessionStorage.setItem('base-intro-stack-v1','1'); } catch (_) {}
    const count = intro.querySelector('.stack-count');
    const track = intro.querySelector('.stack-track i');
    const start = performance.now();
    function tick(now) {
      if (done) return;
      const t = Math.min(1, (now-start)/1750);
      const value = Math.round(100 * (t*t*(3-2*t)));
      if (count) count.textContent = String(value).padStart(3,'0');
      if (track) track.style.transform = `scaleX(${value/100})`;
      if (t < 1) countFrame = requestAnimationFrame(tick);
    }
    countFrame = requestAnimationFrame(tick);
    releaseTimer = setTimeout(releaseHero, 2650);
    fallbackTimer = setTimeout(finishIntro, 3350);
  }
  if (reduced.matches) return;
  // Preserve the heading's semantic text; wrap only individual words for clipping.
  const heading = document.querySelector('#hero-title');
  if (heading) {
    let i = 0;
    const walk = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(node => {
      const fragment = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).filter(Boolean).forEach(word => {
        if (/^\s+$/.test(word)) { fragment.append(word); return; }
        const mask = document.createElement('span'); mask.className = 'hero-title-word';
        mask.style.setProperty('--word', i++);
        const inner = document.createElement('span'); inner.textContent = word;
        mask.append(inner); fragment.append(mask);
      });
      node.replaceWith(fragment);
    });
  }
  root.classList.add('motion-enhanced');
  document.querySelectorAll('.service-list,.process-grid,.why-grid').forEach(group => {
    Array.from(group.children).forEach((el,i) => el.style.setProperty('--reveal-delay', `${(i % 3)*65}ms`));
  });
  document.querySelectorAll('#navlinks a').forEach((el,i)=>el.style.setProperty('--menu-i', i));
  const progress = document.querySelector('.reading-progress');
  let pending = false;
  const draw = () => {
    pending = false;
    const max = root.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1,Math.max(0,scrollY/max)) : 0})`;
  };
  const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(draw); } };
  addEventListener('scroll',schedule,{passive:true}); addEventListener('resize',schedule,{passive:true}); schedule();
  const art = document.querySelector('.hero-art');
  if (art && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let frame = 0;
    art.addEventListener('pointermove',e=>{
      if (reduced.matches) return;
      const r=art.getBoundingClientRect();
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{
        art.style.setProperty('--art-x',`${((e.clientX-r.left)/r.width-.5)*14}px`);
        art.style.setProperty('--art-y',`${((e.clientY-r.top)/r.height-.5)*14}px`);
      });
    });
    art.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);art.style.setProperty('--art-x','0px');art.style.setProperty('--art-y','0px');});
  }
  reduced.addEventListener('change',e=>{if(e.matches){root.classList.remove('motion-enhanced','motion-ready');document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));}});
})();
