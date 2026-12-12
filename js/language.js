import { explicitLanguage, matchLanguage } from './locale-match.mjs';

// Language links are ordinary, crawlable links even without JavaScript.
const pickers = [...document.querySelectorAll('a[data-language]')];
function preserveAddress(link) {
  const url = new URL(link.href);
  if (url.origin !== location.origin) return;
  url.search = location.search;
  url.hash = location.hash;
  link.href = url.href;
}
for (const link of pickers) preserveAddress(link);
window.addEventListener('hashchange', () => pickers.forEach(preserveAddress));
window.addEventListener('pageshow', () => pickers.forEach(preserveAddress));
document.addEventListener('click', event => {
  const link = event.target instanceof Element ? event.target.closest('a[data-language]') : null;
  if (link) preserveAddress(link);
});

// Respect an explicitly chosen URL. Use only a route actually offered by the page.
if (!document.querySelector('meta[http-equiv="refresh" i]') &&
    !explicitLanguage(location.pathname.split('/')[1])) {
  const preferred = matchLanguage(navigator.languages?.length ? navigator.languages : [navigator.language]);
  const link = pickers.find(a => a.dataset.language === preferred);
  if (link && preferred !== 'en') {
    const url = new URL(link.href);
    const expected = '/' + preferred.toLowerCase() + location.pathname.replace(/\/?$/, '/');
    if (url.origin === location.origin && url.pathname === expected && url.href !== location.href) {
      location.replace(url.href);
    }
  }
}
