// PP-Pedia search. Dependency-free; reads window.PP_SEARCH_INDEX (assets/search-index.js).
(function () {
  var box = document.getElementById('pp-search');
  var list = document.getElementById('pp-search-list');
  var index = window.PP_SEARCH_INDEX;
  if (!box || !list || !index) return;
  box.closest('.wiki-search').hidden = false;

  var MAX = 10, MIN = 2;
  var KIND_RANK = { page: 0, section: 1, event: 2 };
  var results = [], active = -1;

  function haystack(e) {
    if (!e._h) e._h = (e.t + ' ' + e.s + ' ' + e.x + ' ' + (e.n || '')).toLowerCase();
    return e._h;
  }

  function search(q) {
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var scored = [];
    for (var i = 0; i < index.length; i++) {
      var e = index[i], h = haystack(e), score = 0, ok = true;
      for (var j = 0; j < terms.length; j++) {
        var at = h.indexOf(terms[j]);
        if (at < 0) { ok = false; break; }
        var head = (e.k === 'event' ? e.x : e.s + ' ' + e.t).toLowerCase();
        score += head.indexOf(terms[j]) >= 0 ? 10 : 3;
      }
      if (!ok) continue;
      if (e.k === 'page') score += 6;
      scored.push({ e: e, score: score, i: i });
    }
    scored.sort(function (a, b) {
      return b.score - a.score || KIND_RANK[a.e.k] - KIND_RANK[b.e.k] || a.i - b.i;
    });
    return scored.slice(0, MAX).map(function (r) { return r.e; });
  }

  function line(cls, text) {
    var s = document.createElement('span');
    s.className = cls; s.textContent = text; return s;
  }

  function render(q) {
    list.textContent = '';
    results.forEach(function (e, i) {
      var li = document.createElement('li');
      li.id = 'pp-opt-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      var a = document.createElement('a');
      a.href = e.u; a.tabIndex = -1;
      a.appendChild(line('sr-title', e.t));
      a.appendChild(line('sr-sub', e.s));
      if (e.x) a.appendChild(line('sr-snip', e.x));
      li.appendChild(a);
      list.appendChild(li);
    });
    if (!results.length) {
      var li = document.createElement('li');
      li.className = 'sr-empty'; li.setAttribute('role', 'presentation');
      li.textContent = 'No results for “' + q + '”';
      list.appendChild(li);
    }
    setActive(-1);
  }

  function open(isOpen) {
    list.hidden = !isOpen;
    box.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (!isOpen) setActive(-1);
  }

  function setActive(i) {
    var items = list.querySelectorAll('[role="option"]');
    if (active >= 0 && items[active]) items[active].setAttribute('aria-selected', 'false');
    active = i;
    if (i >= 0 && items[i]) {
      items[i].setAttribute('aria-selected', 'true');
      box.setAttribute('aria-activedescendant', items[i].id);
      items[i].scrollIntoView({ block: 'nearest' });
    } else {
      box.removeAttribute('aria-activedescendant');
    }
  }

  function go(i) {
    if (results[i]) window.location.href = results[i].u;
  }

  box.addEventListener('input', function () {
    var q = box.value.trim();
    if (q.length < MIN) { results = []; open(false); return; }
    results = search(q);
    render(q);
    open(true);
  });

  box.addEventListener('keydown', function (ev) {
    var n = results.length;
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      if (!n) return;
      ev.preventDefault();
      if (list.hidden) open(true);
      var step = ev.key === 'ArrowDown' ? 1 : -1;
      setActive(active < 0 ? (step > 0 ? 0 : n - 1) : (active + step + n) % n);
    } else if (ev.key === 'Enter') {
      if (!list.hidden && n) { ev.preventDefault(); go(active >= 0 ? active : 0); }
    } else if (ev.key === 'Escape') {
      if (!list.hidden) { ev.preventDefault(); open(false); }
      else if (box.value) box.value = '';
    }
  });

  box.addEventListener('focus', function () {
    if (results.length && box.value.trim().length >= MIN) open(true);
  });

  list.addEventListener('mousedown', function (ev) { ev.preventDefault(); });
  document.addEventListener('click', function (ev) {
    if (!ev.target.closest('.wiki-search')) open(false);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== '/' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    var t = ev.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    ev.preventDefault();
    box.focus(); box.select();
  });
})();
