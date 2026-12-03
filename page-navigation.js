/* One quiet way back to the index. Everything else is in quick find. */
(() => {
  const mount = document.getElementById('page-navigation');
  if (!mount) return;
  const nav = document.createElement('nav');
  nav.className = 'page-entry-points';
  nav.setAttribute('aria-label', 'Back to the index');
  nav.innerHTML = '<a href="index.html"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8 8 3l5 5v5H9.5V10h-3v3H3Z"/></svg><span>Index</span></a>';
  mount.replaceWith(nav);
})();
