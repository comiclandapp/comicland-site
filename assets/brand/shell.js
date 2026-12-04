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
      // Ignore clicks whose target left the document by the time the event
      // reaches here: the theme button redraws its own icon, so a tap on its
      // <svg> detaches that node and this handler would shut the menu on the
      // same tap (#492). A detached target is not an outside click.
      if (!document.contains(event.target)) { return; }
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
