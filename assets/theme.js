// ComicLand theme switch (#492): System -> Light -> Dark, shared with every
// ComicLand site (web app, blog, status): localStorage 'comicland-theme' =
// system | light | dark, applied as <html data-comicland-theme> (the brand
// tokens.css reads it; absent or "system" follows the OS) and as the root
// color-scheme (site.css's light-dark() colours resolve off it). Loaded in
// <head> without defer, so the stored choice applies before first paint.
window.ComicLandTheme = (function () {
  var KEY = 'comicland-theme';
  var STATES = ['system', 'light', 'dark'];
  function stored() { try { return window.localStorage.getItem(KEY); } catch (err) { return null; } }
  function current() { var v = stored(); return STATES.indexOf(v) !== -1 ? v : 'system'; }
  function apply(mode) {
    var root = document.documentElement;
    root.style.colorScheme = mode === 'light' ? 'light' : mode === 'dark' ? 'dark' : 'light dark';
    root.setAttribute('data-comicland-theme', mode);
    document.dispatchEvent(new CustomEvent('comiclandthemechange', { detail: { mode: mode } }));
  }
  function set(mode) { try { window.localStorage.setItem(KEY, mode); } catch (err) {} apply(mode); }
  function cycle() { set(STATES[(STATES.indexOf(current()) + 1) % STATES.length]); }
  apply(current());
  return { current: current, set: set, cycle: cycle };
})();

// The rail button (#theme-toggle): its icon and label follow the choice.
(function () {
  var ICONS = {
    system: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="8.5" rx="1"/><path d="M5.5 14h5M8 11v3"/></svg>',
    light: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="3.25"/><path d="M8 1v1.5M8 13.5V15M2.5 8H1M15 8h-1.5M3.5 3.5l1 1M11.5 11.5l1 1M12.5 3.5l-1 1M4.5 11.5l-1 1"/></svg>',
    dark: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M13.5 9.5A6 6 0 0 1 6.5 2.5a6 6 0 1 0 7 7z"/></svg>'
  };
  var LABELS = { system: 'System', light: 'Light', dark: 'Dark' };
  function render(mode) {
    var button = document.getElementById('theme-toggle');
    if (!button) { return; }
    button.innerHTML = ICONS[mode] || ICONS.system;
    button.title = 'Theme: ' + (LABELS[mode] || LABELS.system) + ' (click to change)';
    button.setAttribute('aria-label', button.title);
  }
  function init() {
    var button = document.getElementById('theme-toggle');
    if (button) { button.addEventListener('click', function () { window.ComicLandTheme.cycle(); }); }
    render(window.ComicLandTheme.current());
  }
  document.addEventListener('comiclandthemechange', function (e) { render(e.detail.mode); });
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
