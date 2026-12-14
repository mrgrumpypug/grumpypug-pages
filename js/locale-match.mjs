// Locale matching is local, deterministic, and does not create identifiers.
export const locales = ['en', 'cs', 'fr', 'de', 'zh-Hans', 'zh-Hant'];
export function explicitLanguage(value) {
  return typeof value === 'string'
    ? locales.find(code => code.toLowerCase() === value.toLowerCase())
    : undefined;
}
export function matchLanguage(tags) {
  for (const tag of tags ?? []) {
    if (typeof tag !== 'string') continue;
    try {
      const locale = new Intl.Locale(tag);
      if (locale.language === 'en') return 'en';
      if (['fr','de'].includes(locale.language)) return locale.language;
      if (locale.language === 'cs') return 'cs';
      if (['zh', 'cmn'].includes(locale.language)) {
        if (locale.script === 'Hant') return 'zh-Hant';
        if (locale.script === 'Hans') return 'zh-Hans';
        return ['TW', 'HK', 'MO'].includes(locale.region) ? 'zh-Hant' : 'zh-Hans';
      }
    } catch { /* Invalid language tag: try the next preference. */ }
  }
  return 'en';
}
