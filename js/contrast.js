(() => {
  const media = matchMedia('(prefers-contrast: more)');
  const buttons = document.querySelectorAll('.contrast-toggle');
  let choice;
  try { choice = localStorage.getItem('contrast'); } catch {}
  function sync() {
    const high = choice ? choice === 'high' : media.matches;
    document.documentElement.dataset.contrast = high ? 'high' : 'standard';
    for (const button of buttons) button.setAttribute('aria-pressed', String(high));
  }
  for (const button of buttons) button.addEventListener('click', () => {
    choice = document.documentElement.dataset.contrast === 'high' ? 'standard' : 'high';
    try { localStorage.setItem('contrast', choice); } catch {}
    sync();
  });
  media.addEventListener('change', sync);
  sync();
})();
