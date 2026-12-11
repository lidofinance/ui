import { themeCookieKey } from '@lidofinance/lido-shared-ui'

/**
 * Inline script that sets `data-lido-theme` on `<html>` before the first paint: `?theme=`, then the theme cookie, then the system theme.
 * app-ui tokens switch on the attribute only, so the system theme is written explicitly and put back whenever the attribute is removed.
 * Must stay a fixed string: `THEME_SCRIPT_HASH` is its CSP hash.
 */
export const THEME_SCRIPT = `(function () {
  var root = document.documentElement;
  var pick = function () {
    try {
      var query = (new URLSearchParams(location.search).get('theme') || '').toLowerCase();
      if (query === 'light' || query === 'dark') return query;
      var cookie = document.cookie.match(/(?:^|; )${themeCookieKey}=(light|dark)(?:;|$)/);
      if (cookie) return cookie[1];
    } catch (e) {}
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  root.dataset.lidoTheme = pick();
  new MutationObserver(function () {
    if (!root.dataset.lidoTheme) root.dataset.lidoTheme = pick();
  }).observe(root, { attributes: true, attributeFilter: ['data-lido-theme'] });
})();`

/** CSP source for `THEME_SCRIPT`, quotes included: add it to `script-src`. */
export const THEME_SCRIPT_HASH =
  "'sha256-2FUwjugEmtSIycqu0B1TelASh+FZVZlIFP+VmRj06EI='"
