(function () {
  'use strict';

  var body = document.body;
  var collapse = document.querySelector('[data-shared-sidebar-collapse]');
  var key = 'mrs-desktop-sidebar-collapsed';

  function setCollapsed(collapsed) {
    body.classList.toggle('shared-sidebar-collapsed', collapsed);
    if (collapse) {
      collapse.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      collapse.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    }
    try { localStorage.setItem(key, collapsed ? '1' : '0'); } catch (_) {}
  }

  var saved = false;
  try { saved = localStorage.getItem(key) === '1'; } catch (_) {}
  setCollapsed(saved);

  if (collapse) collapse.addEventListener('click', function () {
    setCollapsed(!body.classList.contains('shared-sidebar-collapsed'));
  });

  var desktopTheme = document.querySelector('[data-shared-theme-toggle]');
  if (desktopTheme) desktopTheme.addEventListener('click', function () {
    var root = document.documentElement;
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    root.setAttribute('data-theme-preference', 'user');
    try { localStorage.setItem('mrs-theme', next); } catch (_) {}
  });
})();
