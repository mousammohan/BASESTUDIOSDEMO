(() => {
  'use strict';
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
  const curtain=document.querySelector('.page-curtain'),header=document.querySelector('.header'),sections=[...document.querySelectorAll('[data-tone]')];
  let navigating=false,frame=0;
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  function updateTone(){frame=0;const probe=header.getBoundingClientRect().bottom+20;let tone='light';for(const section of sections){const r=section.getBoundingClientRect();if(r.top<=probe&&r.bottom>probe)tone=section.dataset.tone;section.classList.toggle('tone-active',r.top<innerHeight*.72&&r.bottom>innerHeight*.25);}header.dataset.tone=tone;}
  function scheduleTone(){if(!frame)frame=requestAnimationFrame(updateTone);}
  addEventListener('scroll',scheduleTone,{passive:true});addEventListener('resize',scheduleTone,{passive:true});updateTone();root.classList.add('premium-ready');
  function jump(target,hash,instant){if(location.hash!==hash)history.pushState(null,'',hash);target.setAttribute('tabindex','-1');target.focus({preventScroll:true});if(hash==='#top')window.scrollTo({top:0,behavior:instant?'instant':'smooth'});else target.scrollIntoView({behavior:instant?'instant':'smooth',block:'start'});updateTone();}
  window.baseNavigate=async hash=>{const target=document.getElementById(hash.slice(1));if(!target||navigating)return;if(reduced.matches||!curtain){jump(target,hash,true);return;}const distance=hash==='#top'?Math.abs(scrollY):Math.abs(target.getBoundingClientRect().top-header.offsetHeight);if(distance<innerHeight*.55){jump(target,hash,false);return;}navigating=true;root.classList.add('curtain-moving');curtain.classList.add('covering');try{await wait(305);jump(target,hash,true);await wait(40);curtain.classList.remove('covering');curtain.classList.add('leaving');await wait(365);}finally{curtain.classList.remove('covering','leaving');root.classList.remove('curtain-moving');navigating=false;}};
  document.addEventListener('click',event=>{const a=event.target.closest('a[href^="#"]');if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||a.closest('dialog')||a.classList.contains('skip'))return;const hash=a.getAttribute('href');if(!document.getElementById(hash.slice(1)))return;event.preventDefault();window.baseNavigate(hash);});
  document.querySelectorAll('.btn,.nav-cta,.menu-toggle,.about-copy .textlink,.back-top').forEach(el=>{el.classList.add('magnetic');let rect;const reset=()=>{rect=null;el.classList.remove('magnet-live');el.style.removeProperty('--mag-x');el.style.removeProperty('--mag-y');};el.addEventListener('pointerenter',()=>{if(fine.matches&&!reduced.matches){rect=el.getBoundingClientRect();el.classList.add('magnet-live');}});el.addEventListener('pointermove',e=>{if(!rect||!fine.matches||reduced.matches||e.pointerType!=='mouse')return;el.style.setProperty('--mag-x',`${Math.max(-7,Math.min(7,(e.clientX-rect.left-rect.width/2)*.15))}px`);el.style.setProperty('--mag-y',`${Math.max(-5,Math.min(5,(e.clientY-rect.top-rect.height/2)*.22))}px`);});el.addEventListener('pointerleave',reset);el.addEventListener('blur',reset);el.addEventListener('pointercancel',reset);fine.addEventListener('change',reset);reduced.addEventListener('change',reset);});
  const wordmark=document.querySelector('.footer-wordmark');if(wordmark){if('IntersectionObserver' in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){wordmark.classList.add('wordmark-in');observer.disconnect();}},{threshold:.15});observer.observe(wordmark);}else wordmark.classList.add('wordmark-in');}
  // Guided inquiry — existing navigation and motion above are unchanged.
  const form = document.querySelector('#inquiry.guided-inquiry');
  if (!form) return;
  const steps = [...form.querySelectorAll('.wizard-step')], dots = [...form.querySelectorAll('.wizard-track span')];
  const back = form.querySelector('#wizard-back'), count = form.querySelector('#wizard-count'), nextLabel = form.querySelector('#wizard-next-label'), status = form.querySelector('.form-status');
  let current = 0, specificService = "";
  const serviceMap = {"Website Design":"New website","Website Development":"New website","Business Websites":"New website","Website Redesign":"Website redesign","E-commerce Websites":"E-commerce","Landing Page Design":"Landing page","Website Maintenance":"Maintenance","Brand Identity & Digital Presence":"Something else"};
  const read = key => String(new FormData(form).get(key) || '').trim();
  function notice(message = '') { status.textContent = message; status.hidden = !message; }
  function showStep(index, focus = true) {
    current = index;
    steps.forEach((step, i) => { step.hidden = i !== index; step.classList.remove('step-enter'); });
    steps[index].classList.add('step-enter');
    count.textContent = `0${index + 1} / 0${steps.length}`;
    if(index===2){form.querySelector("#summary-type").textContent=specificService || read("type");form.querySelector("#summary-budget").textContent=read("budget");}
    dots.forEach((dot, i) => { dot.classList.toggle('complete', i < index); dot.classList.toggle('current', i === index); });
    back.hidden = index === 0;
    nextLabel.textContent = index === steps.length - 1 ? 'Continue to WhatsApp' : 'Continue';
    notice();
    if (focus) { steps[index].querySelector('legend').focus({preventScroll:true}); const rect=form.getBoundingClientRect(); const top=header.getBoundingClientRect().bottom+12; if(rect.top<top) window.scrollBy({top:rect.top-top,behavior:reduced.matches?'instant':'smooth'}); }
  }
  function validStep(index) {
    const step = steps[index], firstRadio = step.querySelector('input[type="radio"]');
    if (firstRadio && !read(firstRadio.name)) { notice('Please choose an option to continue.'); firstRadio.focus({preventScroll:true}); return false; }
    for (const input of step.querySelectorAll('input:not([type="radio"]), textarea')) {
      input.setCustomValidity(input.required && !input.value.trim() ? 'Please complete this field.' : '');
      if (!input.reportValidity()) return false;
    }
    return true;
  }
  form.noValidate = true;
  showStep(0, false); form.hidden = false;
  form.addEventListener('input', event => { if (event.target.name === 'type') specificService = ''; if (event.target.setCustomValidity) event.target.setCustomValidity(''); notice(); });
  back.addEventListener('click', () => { if (current > 0) showStep(current - 1); });
  document.querySelectorAll('a[data-service]').forEach(link => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const match = [...form.querySelectorAll('input[name="type"]')].find(input => input.value === serviceMap[link.dataset.service]);
    if (match) { match.checked = true; specificService = link.dataset.service; showStep(0, false); }
  }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validStep(current)) return;
    if (current < steps.length - 1) { showStep(current + 1); return; }
    for (let i=0; i<steps.length; i++) {
      if ((i<2 && !read(['type','budget'][i])) || (i===2 && !read('name'))) { showStep(i); validStep(i); return; }
    }
    const details = [['Project type','type'],['Budget','budget'],['Name','name'],['Project details','description']];
    const message = 'Hello basestudios! I would like to enquire about a project.\n\n' + details.filter(([,key])=>read(key)).map(([label,key])=>`${label}: ${key === "type" && specificService ? specificService : read(key)}`).join('\n\n') + '\n\nPlease let me know the next steps.';
    notice('Opening WhatsApp. Review your message and tap Send.');
    window.location.assign('https://wa.me/917994963016?text=' + encodeURIComponent(message));
  });
})();
