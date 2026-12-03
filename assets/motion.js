(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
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
