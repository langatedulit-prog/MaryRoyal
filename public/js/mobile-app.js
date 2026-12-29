(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var themeKey = 'mrs-theme';
  var sheet = document.querySelector('[data-mobile-sheet]');
  var moreButton = document.querySelector('[data-mobile-more]');
  var sheetBackdrop = document.querySelector('[data-mobile-sheet-backdrop]');
  var sheetClose = document.querySelector('[data-mobile-sheet-close]');
  var pageTitle = document.querySelector('[data-mobile-page-title]');
  var searchOpen = document.querySelector('[data-mobile-search-open]');
  var searchSheet = document.querySelector('[data-mobile-search-sheet]');
  var searchBackdrop = document.querySelector('[data-mobile-search-backdrop]');
  var searchClose = document.querySelector('[data-mobile-search-close]');
  var searchInput = document.querySelector('[data-mobile-search-input]');
  var searchResults = document.querySelector('[data-mobile-search-results]');
  var searchStatus = document.querySelector('[data-mobile-search-status]');
  var installSheet = document.querySelector('[data-mobile-install-sheet]');
  var installDismiss = document.querySelector('[data-mobile-install-dismiss]');
  var installPromptButton = document.querySelector('[data-mobile-install-prompt]');
  var installPrompt = null;

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function openSearch() {
    body.classList.add('mobile-search-open');
    if (searchSheet) searchSheet.setAttribute('aria-hidden','false');
    if (searchInput) searchInput.focus();
  }

  function closeSearch() {
    body.classList.remove('mobile-search-open');
    if (searchSheet) searchSheet.setAttribute('aria-hidden','true');
    if (searchOpen) searchOpen.focus();
  }

  if (searchOpen) searchOpen.addEventListener('click', openSearch);
  if (searchBackdrop) searchBackdrop.addEventListener('click', closeSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  function dismissInstall() {
    body.classList.remove('mobile-install-open');
    if (installSheet) installSheet.setAttribute('aria-hidden','true');
    try { localStorage.setItem('mrs-install-dismissed','1'); } catch (_) {}
  }

  if (installDismiss) installDismiss.addEventListener('click', dismissInstall);
  if (installPromptButton) installPromptButton.addEventListener('click', function () {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.finally(function () {
        installPrompt = null;
        dismissInstall();
      });
    } else {
      dismissInstall();
      alert('Use your browser menu and choose Add to Home Screen.');
    }
  });

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    installPrompt = event;
  });

  try {
    if (window.innerWidth < 768 && localStorage.getItem('mrs-install-dismissed') !== '1') {
      setTimeout(function () {
        if (!installSheet) return;
        body.classList.add('mobile-install-open');
        installSheet.setAttribute('aria-hidden','false');
      }, 3200);
    }
  } catch (_) {}

  var searchTimer;
  if (searchInput) searchInput.addEventListener('input', function () {
    clearTimeout(searchTimer);
    var query = searchInput.value.trim();
    if (query.length < 2) {
      searchResults.innerHTML = '';
      searchStatus.textContent = query ? 'Type at least 2 characters.' : '';
      return;
    }
    searchStatus.textContent = 'Searching…';
    searchTimer = setTimeout(function () {
      fetch('/api/global-search?q=' + encodeURIComponent(query), { credentials:'same-origin' })
        .then(function (response) { if (!response.ok) throw new Error('Search unavailable'); return response.json(); })
        .then(function (data) {
          searchResults.innerHTML = '';
          var results = data.results || [];
          searchStatus.textContent = results.length ? results.length + ' result' + (results.length === 1 ? '' : 's') : 'No matches.';
          results.forEach(function (result) {
            var item = document.createElement('li');
            var link = document.createElement('a');
            link.href = result.href;
            var title = document.createElement('strong');
            title.textContent = result.label;
            var detail = document.createElement('span');
            detail.textContent = (result.category || '') + (result.detail ? ' · ' + result.detail : '');
            link.appendChild(title);
            link.appendChild(detail);
            item.appendChild(link);
            searchResults.appendChild(item);
          });
        })
        .catch(function () {
          searchStatus.textContent = 'Search is temporarily unavailable.';
          searchResults.innerHTML = '';
        });
    }, 220);
  });

  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-theme-preference', persist ? 'user' : 'system');
    if (persist) localStorage.setItem(themeKey, theme);
    document.querySelectorAll('[data-mobile-theme-toggle]').forEach(function (button) {
      button.setAttribute('aria-label', theme === 'dark' ? 'Use light theme' : 'Use dark theme');
      button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
  }

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest('[data-mobile-theme-toggle]');
    if (toggle) setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
  });

  function openSheet() {
    if (!sheet) return;
    body.classList.add('mobile-sheet-open');
    sheet.setAttribute('aria-hidden', 'false');
    sheetClose && sheetClose.focus();
  }

  function closeSheet() {
    body.classList.remove('mobile-sheet-open');
    if (sheet) sheet.setAttribute('aria-hidden', 'true');
    moreButton && moreButton.focus();
  }

  if (moreButton) moreButton.addEventListener('click', openSheet);
  if (sheetBackdrop) sheetBackdrop.addEventListener('click', closeSheet);
  if (sheetClose) sheetClose.addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && body.classList.contains('mobile-sheet-open')) closeSheet();
    if (event.key === 'Escape' && body.classList.contains('mobile-search-open')) closeSearch();
  });

  var touchStartY = null;
  if (sheet) {
    sheet.addEventListener('touchstart', function (event) {
      touchStartY = event.touches[0].clientY;
    }, { passive: true });
    sheet.addEventListener('touchend', function (event) {
      if (touchStartY === null) return;
      var delta = event.changedTouches[0].clientY - touchStartY;
      touchStartY = null;
      if (delta > 90) closeSheet();
    }, { passive: true });
  }

  var titleMap = {
    '/dashboard': 'Dashboard',
    '/attendance': 'Attendance',
    '/learning': 'E-learning',
    '/curriculum': 'Curriculum',
    '/exams': 'Exams',
    '/finance': 'Finance',
    '/learners': 'Learners',
    '/staff': 'Staff',
    '/classes': 'Classes',
    '/leave': 'Leave',
    '/welfare': 'Welfare',
    '/messages': 'Messages',
    '/diary': 'Diary',
    '/timetable': 'Timetable',
    '/payroll': 'Payroll',
    '/dev': 'Developer',
    '/support': 'Support'
  };

  function resolveTitle() {
    var explicit = body.getAttribute('data-mobile-title');
    if (explicit) return explicit;
    var path = body.getAttribute('data-current-path') || '';
    var match = Object.keys(titleMap).sort(function (a,b) { return b.length - a.length; }).find(function (key) {
      return path === key || path.startsWith(key + '/');
    });
    return match ? titleMap[match] : 'Mary Royal';
  }

  if (pageTitle) pageTitle.textContent = resolveTitle();
  body.classList.add('mobile-page-enter');

  var dashTitle = document.querySelector('.dash-title');
  if (dashTitle) {
    var fullName = dashTitle.textContent.replace(/^Good (day|morning|afternoon|evening),?\s*/i,'').trim();
    var hour = new Date().getHours();
    var greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    dashTitle.textContent = greeting + ', ' + (fullName.split(' ')[0] || fullName);
    var date = document.createElement('p');
    date.className = 'mobile-dashboard-date';
    date.textContent = new Intl.DateTimeFormat('en-KE', {
      weekday:'long', day:'numeric', month:'long', year:'numeric'
    }).format(new Date());
    var copy = dashTitle.closest('.dash-head-copy');
    if (copy) copy.insertBefore(date, dashTitle.nextSibling);
  }

  function tableCards() {
    if (window.innerWidth >= 768) return;
    document.querySelectorAll('table:not(.mobile-table-preserve):not([data-mobile-table-built])').forEach(function (table) {
      if (table.closest('.mobile-table-preserve')) return;
      if (table.querySelector('input,select,textarea,button,form')) {
        table.classList.add('mobile-table-preserve');
        var responsive = table.closest('.table-responsive');
        if (responsive) responsive.classList.add('mobile-table-preserve-wrap');
        return;
      }
      var headers = Array.from(table.querySelectorAll('thead th')).map(function (th) {
        return th.textContent.replace(/\s+/g,' ').trim();
      });
      if (!headers.length && table.rows.length) {
        headers = Array.from(table.rows[0].cells).map(function (th) {
          return th.textContent.replace(/\s+/g,' ').trim();
        });
      }
      if (!headers.length) { table.classList.add('mobile-table-preserve'); return; }
      var rows = Array.from(table.tBodies).flatMap(function (tbody) { return Array.from(tbody.rows); });
      if (!rows.length && table.rows.length > 1) rows = Array.from(table.rows).slice(1);
      if (!rows.length) { table.classList.add('mobile-table-preserve'); return; }
      if (rows.some(function (row) { return Array.from(row.cells).some(function (cell) { return cell.colSpan > 1; }); })) {
        table.classList.add('mobile-table-preserve');
        return;
      }
      var cards = document.createElement('div');
      cards.className = 'mobile-table-cards';
      var sortLinks = Array.from(table.querySelectorAll('thead a[href]'));
      if (sortLinks.length) {
        var sortNav = document.createElement('nav');
        sortNav.className = 'mobile-table-sort';
        sortNav.setAttribute('aria-label', 'Sort records');
        sortLinks.forEach(function (link) {
          var copy = link.cloneNode(true);
          copy.removeAttribute('id');
          sortNav.appendChild(copy);
        });
        cards.appendChild(sortNav);
      }
      rows.forEach(function (row) {
        var cells = Array.from(row.cells);
        var values = cells.map(function (cell) {
          return cell.textContent.replace(/\s+/g,' ').trim();
        });
        var card = document.createElement('article');
        card.className = 'mobile-table-card';
        var avatar = document.createElement('div');
        avatar.className = 'mobile-table-card__avatar';
        var titleIndex = headers.findIndex(function (header) {
          return /name|title|learner|subject|class|item|description/i.test(header);
        });
        if (titleIndex < 0) titleIndex = values[1] ? 1 : 0;
        var titleText = values[titleIndex] || values[1] || values[0] || 'Record';
        avatar.textContent = titleText.slice(0,2).toUpperCase();
        var bodyEl = document.createElement('div');
        bodyEl.className = 'mobile-table-card__body';
        var title = document.createElement('div');
        title.className = 'mobile-table-card__title';
        title.textContent = titleText;
        var meta = document.createElement('div');
        meta.className = 'mobile-table-card__meta';
        meta.textContent = values.filter(function (value,index) {
          return index !== titleIndex && value;
        }).slice(0,2).join(' · ');
        var details = document.createElement('div');
        details.className = 'mobile-table-card__details';
        cells.forEach(function (cell, index) {
          if (index === titleIndex || !values[index]) return;
          var detail = document.createElement('div');
          detail.className = 'mobile-table-card__detail';
          var label = document.createElement('strong');
          label.textContent = headers[index] || 'Detail';
          detail.appendChild(label);
          detail.appendChild(document.createTextNode(values[index]));
          details.appendChild(detail);
        });
        bodyEl.appendChild(title);
        bodyEl.appendChild(meta);
        bodyEl.appendChild(details);
        card.appendChild(avatar);
        card.appendChild(bodyEl);
        var links = Array.from(row.querySelectorAll('a[href]'));
        var seen = new Set();
        var actions = document.createElement('div');
        actions.className = 'mobile-table-card__actions';
        links.forEach(function (link) {
          var href = link.getAttribute('href');
          if (seen.has(href)) return;
          seen.add(href);
          var copy = link.cloneNode(true);
          copy.removeAttribute('id');
          if (!copy.textContent.trim()) copy.textContent = link.getAttribute('aria-label') || link.getAttribute('title') || 'View record';
          actions.appendChild(copy);
        });
        if (seen.size) {
          bodyEl.appendChild(actions);
        }
        cards.appendChild(card);
      });
      table.setAttribute('data-mobile-table-built','true');
      table.insertAdjacentElement('afterend', cards);
    });
  }

  tableCards();
  window.addEventListener('resize', tableCards);

  document.querySelectorAll('[data-mobile-filter-chip]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var group = chip.closest('[data-mobile-filter-group]');
      if (group) group.querySelectorAll('[data-mobile-filter-chip]').forEach(function (item) {
        item.classList.remove('active');
        item.setAttribute('aria-pressed','false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed','true');
    });
  });

  document.querySelectorAll('[data-toast-dismiss]').forEach(function (button) {
    button.addEventListener('click', function () {
      var toast = button.closest('.toast');
      if (toast) toast.remove();
    });
  });

  if ('serviceWorker' in navigator && location.protocol === 'https:' || location.hostname === 'localhost') {
    navigator.serviceWorker.register('/static/sw.js').catch(function () {});
  }
})();
