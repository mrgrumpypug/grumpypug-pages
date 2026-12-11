// Use the browser setting for unprefixed pages. An explicit locale in the URL wins.
document.addEventListener('click', event => {
  const link = event.target.closest?.('[data-language]');
  if (!link || !location.search && !location.hash) return;
  const url = new URL(link.href);
  url.search = location.search;
  url.hash = location.hash;
  link.href = url.href;
});

(() => {
  const locales = ['en', 'cs', 'zh-hans', 'zh-hant'];
  if (locales.includes(location.pathname.split('/')[1])) return;
  for (const tag of navigator.languages || [navigator.language]) {
    const parts = tag.toLowerCase().split('-');
    if (parts[0] === 'en') return;
    let locale;
    if (parts[0] === 'cs') locale = 'cs';
    if (parts[0] === 'zh' || parts[0] === 'cmn') {
      locale = parts.includes('hant') || (!parts.includes('hans') && parts.some(part => ['tw', 'hk', 'mo'].includes(part)))
        ? 'zh-hant' : 'zh-hans';
    }
    if (!locale) continue;
    location.replace('/' + locale + location.pathname + location.search + location.hash);
    return;
  }
})();
