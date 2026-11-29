/* ComicLand brand shell (#292): opens and closes the phone menu. Source:
   comicland-coord/brand/files; vendored by brand/sync.sh, never edited in place. */
(function () {
  function setOpen(shell, button, open) {
    if (open) { shell.setAttribute('data-open', ''); } else { shell.removeAttribute('data-open'); }
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function init() {
    var shell = document.querySelector('.cl-shell');
    var button = shell && shell.querySelector('.cl-menu-toggle');
    if (!button) { return; }
    button.addEventListener('click', function () {
      setOpen(shell, button, !shell.hasAttribute('data-open'));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && shell.hasAttribute('data-open')) {
        setOpen(shell, button, false);
        button.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (shell.hasAttribute('data-open') && !shell.contains(event.target)) {
        setOpen(shell, button, false);
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
