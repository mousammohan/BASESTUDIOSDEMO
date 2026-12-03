/* Service links reuse the existing inquiry wizard, preserving other entered fields. */
(() => {
  const select = document.querySelector('#inquiry select[name="type"]');
  if (!select) return;
  document.querySelectorAll('a[data-service]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const service = link.dataset.service;
      if (![...select.options].some(option => option.value === service)) return;
      select.value = service;
      select.dispatchEvent(new Event('input', {bubbles:true}));
      select.dispatchEvent(new Event('change', {bubbles:true}));
      const review = document.querySelector('#wizard-review');
      if (review) for (const row of review.children) {
        if (row.querySelector('dt')?.textContent === 'Project type') row.querySelector('dd').textContent = service;
      }
    });
  });
})();
