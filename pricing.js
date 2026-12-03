// Preserve the older ?lang links by opening the corresponding static page.
const supportedLocales = new Set([
  'en', 'be', 'bg', 'bs', 'cs', 'da', 'de', 'de-at', 'de-ch', 'el', 'el-cy', 'en-ie',
  'es', 'et', 'fi', 'fr', 'fr-lu', 'hr', 'hu', 'is', 'it', 'lt', 'lv', 'mk', 'mt',
  'nb', 'nl', 'nl-be', 'pl', 'pt', 'ro', 'ro-md', 'sk', 'sl', 'sq', 'sq-xk', 'sr-me',
  'sr-rs', 'sv', 'tr', 'uk'
]);
const url = new URL(window.location.href);
const locale = url.searchParams.get('lang')?.toLowerCase();
if (supportedLocales.has(locale)) {
  const destination = locale === 'en' ? '/pricing.html' : '/' + locale + '/pricing.html';
  if (url.pathname !== destination) {
    url.pathname = destination;
    url.searchParams.delete('lang');
    window.location.replace(url.href);
  }
}
