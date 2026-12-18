/* ==========================================================================
   js/app.js — Portfolio v7 (Swipeable Carousel + Code Preview Tabs)
   Exact v6 design · Cursor spotlight · Scroll reveals · 3-lang · Ctrl+K
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA;
  var THEME_KEY = 'abed_portfolio_theme';
  var LANG_KEY = 'abed_portfolio_lang';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    lang: normalizeLang(readStorage(LANG_KEY) || 'ar'),
    theme: readStorage(THEME_KEY) || 'dark',
    courseTrack: 'all',
    langOpen: false,
    paletteOpen: false,
    paletteIdx: 0,
    paletteQuery: '',
    slideIdx: 0,
    slideTabs: {} // { [projectId]: 'overview' | 'code' }
  };

  function normalizeLang(l) { return (l === 'en' || l === 'ar' || l === 'he') ? l : 'ar'; }
  function readStorage(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function writeStorage(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function t(k) { var d = DATA.i18n[state.lang] || DATA.i18n.ar; return d[k] !== undefined ? d[k] : (DATA.i18n.en[k] || k); }
  function loc(o) { return typeof o === 'string' ? o : (o[state.lang] || o.en || ''); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function announce(msg) { var el = document.getElementById('a11y-live-region'); if (el) { el.textContent = ''; setTimeout(function () { el.textContent = msg; }, 30); } }
  function copyText(text, cb) {
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta); if (cb) cb();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { if (cb) cb(); }).catch(fb);
    else fb();
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    var m = document.getElementById('meta-theme-color');
    if (m) m.setAttribute('content', state.theme === 'dark' ? '#0B0C0E' : '#F7F5F0');
    var btn = document.getElementById('theme-btn');
    if (btn) {
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = state.theme === 'dark'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    writeStorage(THEME_KEY, state.theme);
  }

  function renderLangMenu() {
    var cur = DATA.languages.filter(function (x) { return x.code === state.lang; })[0] || DATA.languages[0];
    document.getElementById('lang-label').textContent = cur.label;
    var menu = document.getElementById('lang-menu');
    menu.innerHTML = DATA.languages.map(function (l) {
      return '<button type="button" role="option" class="lang-opt" aria-selected="' + (l.code === state.lang ? 'true' : 'false') + '" data-lang="' + l.code + '">' +
        '<span>' + esc(l.label) + '</span><span class="code">' + l.code.toUpperCase() + '</span></button>';
    }).join('');
    menu.querySelectorAll('[data-lang]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var code = this.getAttribute('data-lang');
        closeLangMenu(); applyLang(code); document.getElementById('lang-btn').focus();
      });
    });
  }
  function openLangMenu() {
    state.langOpen = true; document.getElementById('lang-btn').setAttribute('aria-expanded', 'true');
    var menu = document.getElementById('lang-menu'); menu.hidden = false;
    var act = menu.querySelector('[aria-selected="true"]') || menu.querySelector('[data-lang]'); if (act) act.focus();
  }
  function closeLangMenu() {
    state.langOpen = false; document.getElementById('lang-btn').setAttribute('aria-expanded', 'false');
    document.getElementById('lang-menu').hidden = true;
  }

  /* ==========================================================================
     Swipeable Carousel + Per-Slide Overview / Code Preview Tabs
     ========================================================================== */
  function updateCarouselUI() {
    var total = DATA.projects.length;
    var idx = Math.max(0, Math.min(state.slideIdx, total - 1));
    state.slideIdx = idx;

    var counter = document.getElementById('carousel-counter');
    if (counter) counter.textContent = pad2(idx + 1) + ' / ' + pad2(total);

    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    if (prevBtn) { prevBtn.disabled = idx === 0; prevBtn.setAttribute('aria-label', t('prevSlide')); }
    if (nextBtn) { nextBtn.disabled = idx === total - 1; nextBtn.setAttribute('aria-label', t('nextSlide')); }

    document.querySelectorAll('.carousel-dot').forEach(function (dot, i) {
      var active = i === idx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function goToSlide(idx, instant) {
    var track = document.getElementById('projects-carousel');
    if (!track) return;
    var slides = track.querySelectorAll('.carousel-slide');
    if (!slides.length) return;
    var clamped = Math.max(0, Math.min(idx, slides.length - 1));
    state.slideIdx = clamped;
    var slideRect = slides[clamped].getBoundingClientRect();
    var trackRect = track.getBoundingClientRect();
    var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    var delta = isRtl ? (slideRect.right - trackRect.right) : (slideRect.left - trackRect.left);
    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: (instant || reducedMotion) ? 'auto' : 'smooth'
    });
    updateCarouselUI();
  }

  /* ==========================================================================
     Light live demos — faithful mini-versions of each project's real logic,
     in the site's own design. No source code is shown to visitors.
     ========================================================================== */
  var demoState = {};

  function demoShell(pid, hintKey, bodyHtml) {
    return '<div class="demo" data-demo="' + esc(pid) + '">' +
      '<p class="demo-hint">' + esc(t(hintKey)) + '</p>' + bodyHtml + '</div>';
  }

  /* --- Hekayet Hajar: discover places, collect passport stamps (+10) --- */
  var HEKAYET_PLACES = [
    { id: 'glass', name: { en: 'Al-Qandil Glass Workshop', ar: 'ورشة زجاج القنديل', he: 'סדנת הזכוכית אל-קנדיל' } },
    { id: 'bakery', name: { en: "The Old Ka'ak Oven", ar: 'فرن الكعك القديم', he: 'תנור הכעך הישן' } },
    { id: 'spices', name: { en: 'Saffron Spice Shop', ar: 'عطارة الزعفران', he: 'חנות התבלינים זעפרן' } },
    { id: 'damascus', name: { en: 'Damascus Gate', ar: 'باب العامود', he: 'שער שכם' } }
  ];
  function hekayetState() {
    if (!demoState.hekayet) demoState.hekayet = { stamped: {} };
    return demoState.hekayet;
  }
  function renderHekayetDemo() {
    var st = hekayetState();
    var count = Object.keys(st.stamped).length;
    var btns = HEKAYET_PLACES.map(function (pl) {
      var done = !!st.stamped[pl.id];
      return '<button type="button" class="demo-place' + (done ? ' is-stamped' : '') + '" data-place="' + pl.id + '" aria-pressed="' + (done ? 'true' : 'false') + '">' +
        '<span>' + esc(loc(pl.name)) + '</span><span class="demo-stamp" aria-hidden="true">' + (done ? '✓ +10' : 'QR') + '</span></button>';
    }).join('');
    return demoShell('hekayet-hajar', 'demoHekayetHint',
      '<div class="demo-places">' + btns + '</div>' +
      '<div class="demo-meta"><span><strong>' + (count * 10) + '</strong> ' + esc(t('demoPoints')) + '</span>' +
      '<span>' + count + ' / ' + HEKAYET_PLACES.length + ' ' + esc(t('demoStamps')) + '</span></div>' +
      '<div class="demo-progress" aria-hidden="true"><span style="width:' + (count / HEKAYET_PLACES.length * 100) + '%"></span></div>');
  }

  /* --- Digger: collect gems, guard chases with greedy Manhattan steps --- */
  var DIGGER_ROWS = [
    '#########',
    '#D..#..G#',
    '#.#...#.#',
    '#..#....#',
    '#....#.*#',
    '#########'
  ];
  function diggerInit() {
    var walls = {}, gems = {}, digger = { x: 1, y: 1 }, guard = { x: 7, y: 1 };
    DIGGER_ROWS.forEach(function (row, y) {
      row.split('').forEach(function (ch, x) {
        if (ch === '#') walls[x + ',' + y] = true;
        else if (ch === '*') gems[x + ',' + y] = true;
        else if (ch === 'D') digger = { x: x, y: y };
        else if (ch === 'G') guard = { x: x, y: y };
      });
    });
    // extra gems on open floor
    [[3, 1], [5, 3], [1, 4]].forEach(function (g) { gems[g[0] + ',' + g[1]] = true; });
    return { walls: walls, gems: gems, digger: digger, guard: guard, score: 0, lives: 3, msg: '' };
  }
  function diggerState() {
    if (!demoState.digger) demoState.digger = diggerInit();
    return demoState.digger;
  }
  function renderDiggerDemo() {
    var st = diggerState();
    var cells = '';
    for (var y = 0; y < DIGGER_ROWS.length; y++) {
      for (var x = 0; x < DIGGER_ROWS[0].length; x++) {
        var k = x + ',' + y, cls = 'demo-cell', ch = '';
        if (st.walls[k]) { cls += ' is-wall'; }
        else if (st.digger.x === x && st.digger.y === y) { cls += ' is-digger'; ch = 'D'; }
        else if (st.guard.x === x && st.guard.y === y) { cls += ' is-guard'; ch = 'G'; }
        else if (st.gems[k]) { cls += ' is-gem'; ch = '◆'; }
        cells += '<span class="' + cls + '">' + ch + '</span>';
      }
    }
    var gemLeft = Object.keys(st.gems).length;
    return demoShell('digger', 'demoDiggerHint',
      '<div class="demo-board" dir="ltr" role="img" aria-label="Digger mini board">' + cells + '</div>' +
      '<div class="demo-meta"><span>' + esc(t('demoScore')) + ' <strong>' + st.score + '</strong></span>' +
      '<span>' + esc(t('demoLives')) + ' <strong>' + st.lives + '</strong></span>' +
      '<span>' + esc(t('demoGems')) + ' <strong>' + gemLeft + '</strong></span></div>' +
      (st.msg ? '<p class="demo-msg">' + esc(st.msg) + '</p>' : '') +
      '<div class="demo-pad" dir="ltr">' +
        '<span></span><button type="button" data-move="up" aria-label="Up">↑</button><span></span>' +
        '<button type="button" data-move="left" aria-label="Left">←</button>' +
        '<button type="button" data-move="down" aria-label="Down">↓</button>' +
        '<button type="button" data-move="right" aria-label="Right">→</button>' +
      '</div>' +
      '<button type="button" class="demo-btn demo-btn-ghost" data-digger-reset>' + esc(t('demoReset')) + '</button>');
  }
  function diggerMove(dir) {
    var st = diggerState();
    var d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir];
    if (!d) return;
    var nx = st.digger.x + d[0], ny = st.digger.y + d[1];
    if (st.walls[nx + ',' + ny]) return;
    st.digger = { x: nx, y: ny };
    st.msg = '';
    if (st.gems[nx + ',' + ny]) { delete st.gems[nx + ',' + ny]; st.score += 10; }
    if (!Object.keys(st.gems).length) { st.msg = t('demoDiggerWin'); demoState.digger = diggerInit(); demoState.digger.msg = st.msg; demoState.digger.score = st.score; return; }
    // guard: greedy step reducing Manhattan distance (as in the game)
    var options = [[0, -1], [0, 1], [-1, 0], [1, 0]].map(function (o) {
      var gx = st.guard.x + o[0], gy = st.guard.y + o[1];
      return { x: gx, y: gy, dist: Math.abs(gx - st.digger.x) + Math.abs(gy - st.digger.y), wall: !!st.walls[gx + ',' + gy] };
    }).filter(function (o) { return !o.wall; }).sort(function (a, b) { return a.dist - b.dist; });
    if (options.length) st.guard = { x: options[0].x, y: options[0].y };
    if (st.guard.x === st.digger.x && st.guard.y === st.digger.y) {
      st.lives -= 1;
      if (st.lives <= 0) { var keep = st.score; demoState.digger = diggerInit(); demoState.digger.msg = t('demoDiggerCaught'); demoState.digger.score = keep; }
      else { st.digger = { x: 1, y: 1 }; st.guard = { x: 7, y: 1 }; st.msg = t('demoDiggerCaught'); }
    }
  }

  /* --- Guess the Number: simulated select() server, exact server messages --- */
  function guessInit() {
    return {
      number: Math.floor(Math.random() * 100) + 1,
      log: ['Welcome to the game, your id is 1', 'Player 2 joined the game', 'Player 3 joined the game'],
      ranges: { 2: [1, 100], 3: [1, 100] },
      over: false, busy: false
    };
  }
  function guessState() {
    if (!demoState.guess) demoState.guess = guessInit();
    return demoState.guess;
  }
  function renderGuessDemo() {
    var st = guessState();
    return demoShell('guess-the-number', 'demoGuessHint',
      '<div class="demo-log" dir="ltr" aria-live="polite">' +
        st.log.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') + '</div>' +
      (st.over
        ? '<button type="button" class="demo-btn" data-guess-new>' + esc(t('demoNewGame')) + '</button>'
        : '<form class="demo-form" data-guess-form>' +
            '<input type="number" min="1" max="100" inputmode="numeric" required placeholder="' + esc(t('demoGuessPh')) + '" aria-label="' + esc(t('demoGuessBtn')) + '">' +
            '<button type="submit" class="demo-btn">' + esc(t('demoGuessBtn')) + '</button></form>'));
  }
  function guessTurn(pid, value, rerender) {
    var st = guessState();
    st.log.push('Player ' + pid + ' guessed ' + value);
    if (value === st.number) {
      st.log.push('Player ' + pid + ' wins');
      st.log.push('The correct number is ' + st.number);
      st.over = true;
    } else {
      st.log.push('The guess ' + value + ' is too ' + (value < st.number ? 'low' : 'high'));
      [2, 3].forEach(function (id) {
        if (value < st.number) st.ranges[id][0] = Math.max(st.ranges[id][0], value + 1);
        else st.ranges[id][1] = Math.min(st.ranges[id][1], value - 1);
      });
    }
    if (st.log.length > 9) st.log = st.log.slice(st.log.length - 9);
    rerender();
    return st.over;
  }

  /* --- Markov Chain: frequency-weighted generation, max 20 words --- */
  var MARKOV_CORPUS = 'hello John, hello Marry. hello John, hello Marry. hello Ahmad hello Anny. hello Omar hello Farry. ' +
    'the old city wakes before the sun. the market opens and the city smells of bread and spices. ' +
    'every door in the old city has a story. the story begins at the gate and ends at the market. ' +
    'bread and spices fill the morning market. the sun rises over the old city walls.';
  function markovModel() {
    if (demoState.markovModel) return demoState.markovModel;
    var words = MARKOV_CORPUS.split(/\s+/);
    var freq = {};
    for (var i = 0; i + 1 < words.length; i++) {
      if (words[i].slice(-1) === '.') continue; // as in fill_database
      (freq[words[i]] = freq[words[i]] || []).push(words[i + 1]);
    }
    demoState.markovModel = { words: words, freq: freq };
    return demoState.markovModel;
  }
  function markovGenerate() {
    var m = markovModel();
    var starts = m.words.filter(function (w) { return w.slice(-1) !== '.' && m.freq[w]; });
    var cur = starts[Math.floor(Math.random() * starts.length)];
    var out = [cur];
    while (out.length < 20 && cur.slice(-1) !== '.') {
      var nexts = m.freq[cur];
      if (!nexts || !nexts.length) break;
      cur = nexts[Math.floor(Math.random() * nexts.length)];
      out.push(cur);
    }
    if (out.length < 2) return markovGenerate();
    return out.join(' ');
  }
  function renderMarkovDemo() {
    if (!demoState.markov) demoState.markov = { tweets: [] };
    var st = demoState.markov;
    return demoShell('markov-chain', 'demoMarkovHint',
      '<div class="demo-log" dir="ltr" aria-live="polite">' +
        (st.tweets.length
          ? st.tweets.map(function (tw, i) { return '<div>Tweet ' + (i + 1) + ': ' + esc(tw) + '</div>'; }).join('')
          : '<div class="demo-log-dim">./tweets_generator 12345 5 corpus.txt</div>') + '</div>' +
      '<button type="button" class="demo-btn" data-markov-gen>' + esc(t('demoGenerate')) + '</button>');
  }

  /* --- HTTP Server: thread pool (4 threads) serving files, exact statuses --- */
  var HTTP_ROUTES = [
    { method: 'GET', path: '/index.html', status: 'HTTP/1.0 200 OK', detail: 'text/html' },
    { method: 'GET', path: '/photo.png', status: 'HTTP/1.0 200 OK', detail: 'image/png' },
    { method: 'GET', path: '/files', status: 'HTTP/1.0 302 Found', detail: 'Location: /files/' },
    { method: 'GET', path: '/files/', status: 'HTTP/1.0 200 OK', detail: 'text/html · directory listing' },
    { method: 'GET', path: '/missing.txt', status: 'HTTP/1.0 404 Not Found', detail: 'File not found.' },
    { method: 'POST', path: '/index.html', status: 'HTTP/1.0 501 Not supported', detail: 'Method is not supported.' }
  ];
  function httpState() {
    if (!demoState.http) demoState.http = { threads: [null, null, null, null], queue: [], log: ['./server 8080 4 10 100'] };
    return demoState.http;
  }
  function renderHttpDemo() {
    var st = httpState();
    var btns = HTTP_ROUTES.map(function (r, i) {
      return '<button type="button" class="demo-place" data-route="' + i + '" dir="ltr">' +
        '<span>' + esc(r.method + ' ' + r.path) + '</span></button>';
    }).join('');
    var threads = st.threads.map(function (th, i) {
      return '<span class="demo-thread' + (th ? ' is-busy' : '') + '">' + esc(t('demoThread')) + ' ' + (i + 1) +
        (th ? ' · ' + esc(th) : ' · idle') + '</span>';
    }).join('');
    return demoShell('http-server', 'demoHttpHint',
      '<div class="demo-places">' + btns + '</div>' +
      '<div class="demo-threads" dir="ltr">' + threads + '</div>' +
      '<div class="demo-meta"><span>' + esc(t('demoQueue')) + ' <strong>' + st.queue.length + '</strong></span></div>' +
      '<div class="demo-log" dir="ltr" aria-live="polite">' +
        st.log.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') + '</div>');
  }
  function httpDispatch(track, route) {
    var st = httpState();
    var free = st.threads.indexOf(null);
    if (free === -1) { st.queue.push(route); refreshDemo(track, 'http-server'); return; }
    st.threads[free] = route.method + ' ' + route.path;
    refreshDemo(track, 'http-server');
    setTimeout(function () {
      var s2 = httpState();
      s2.threads[free] = null;
      s2.log.push(route.method + ' ' + route.path + ' -> ' + route.status + ' · ' + route.detail);
      if (s2.log.length > 7) s2.log = s2.log.slice(s2.log.length - 7);
      refreshDemo(track, 'http-server');
      if (s2.queue.length) httpDispatch(track, s2.queue.shift());
    }, 650 + Math.random() * 500);
  }

  function renderDemoPanel(p) {
    if (p.demo === 'hekayet') return renderHekayetDemo();
    if (p.demo === 'digger') return renderDiggerDemo();
    if (p.demo === 'guess') return renderGuessDemo();
    if (p.demo === 'markov') return renderMarkovDemo();
    if (p.demo === 'http') return renderHttpDemo();
    return '';
  }

  function refreshDemo(track, pid) {
    var panel = track.querySelector('[data-panel-pid="' + pid + '"][data-panel-val="demo"]');
    var proj = DATA.projects.filter(function (x) { return x.id === pid; })[0];
    if (!panel || !proj) return;
    panel.innerHTML = renderDemoPanel(proj);
    bindDemo(track, pid);
    var log = panel.querySelector('.demo-log');
    if (log) log.scrollTop = log.scrollHeight;
  }

  function bindDemo(track, pid) {
    var panel = track.querySelector('[data-panel-pid="' + pid + '"][data-panel-val="demo"]');
    if (!panel) return;
    panel.querySelectorAll('[data-place]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var st = hekayetState();
        st.stamped[this.getAttribute('data-place')] = true;
        refreshDemo(track, pid);
      });
    });
    panel.querySelectorAll('[data-move]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        diggerMove(this.getAttribute('data-move'));
        refreshDemo(track, pid);
      });
    });
    var reset = panel.querySelector('[data-digger-reset]');
    if (reset) reset.addEventListener('click', function () { demoState.digger = diggerInit(); refreshDemo(track, pid); });
    var form = panel.querySelector('[data-guess-form]');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var st = guessState();
      if (st.busy || st.over) return;
      var input = form.querySelector('input');
      var value = parseInt(input.value, 10);
      if (!value || value < 1 || value > 100) return;
      var rerender = function () { refreshDemo(track, pid); };
      if (guessTurn(1, value, rerender)) return;
      st.busy = true;
      [2, 3].forEach(function (pid2, idx) {
        setTimeout(function () {
          var s2 = guessState();
          if (s2.over) { s2.busy = false; return; }
          var r = s2.ranges[pid2];
          var guess = Math.floor((r[0] + r[1]) / 2);
          var done = guessTurn(pid2, guess, rerender);
          if (done || pid2 === 3) s2.busy = false;
        }, 450 * (idx + 1));
      });
    });
    var newGame = panel.querySelector('[data-guess-new]');
    if (newGame) newGame.addEventListener('click', function () { demoState.guess = guessInit(); refreshDemo(track, pid); });
    panel.querySelectorAll('[data-route]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        httpDispatch(track, HTTP_ROUTES[parseInt(this.getAttribute('data-route'), 10)]);
      });
    });
    var gen = panel.querySelector('[data-markov-gen]');
    if (gen) gen.addEventListener('click', function () {
      if (!demoState.markov) demoState.markov = { tweets: [] };
      demoState.markov.tweets.push(markovGenerate());
      if (demoState.markov.tweets.length > 5) demoState.markov.tweets.shift();
      refreshDemo(track, pid);
    });
  }

  function renderProjects() {
    var track = document.getElementById('projects-carousel');
    var dots = document.getElementById('carousel-dots');
    if (!track || !dots) return;

    track.innerHTML = DATA.projects.map(function (p, i) {
      var badge = p.badge ? '<span class="win-pill">★ ' + esc(loc(p.badge)) + '</span>' : '';
      var chips = p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('');
      var activeTab = state.slideTabs[p.id] || 'overview';
      var isOverview = activeTab !== 'demo';
      return '<div class="carousel-slide" data-slide-idx="' + i + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' / ' + DATA.projects.length + '">' +
        '<article class="p-card" data-spot>' +
          '<div class="p-poster p-poster-v7 ' + p.posterTheme + '">' +
            '<span class="p-big-num" aria-hidden="true">' + esc(p.num) + '</span>' +
            '<div class="p-poster-top"><span class="p-tag-mono">' + esc(p.yearTag) + '</span>' + badge + '</div>' +
            '<div><h3 class="p-poster-title">' + esc(loc(p.title)) + '</h3><p class="p-poster-sub">' + esc(p.subtitle) + '</p></div>' +
          '</div>' +
          '<div class="p-body">' +
            '<div class="p-tabs" role="tablist" aria-label="' + esc(loc(p.title)) + '">' +
              '<button type="button" class="p-tab" role="tab" aria-selected="' + (isOverview ? 'true' : 'false') + '" data-tab-pid="' + esc(p.id) + '" data-tab-val="overview">' + esc(t('tabOverview')) + '</button>' +
              '<button type="button" class="p-tab" role="tab" aria-selected="' + (!isOverview ? 'true' : 'false') + '" data-tab-pid="' + esc(p.id) + '" data-tab-val="demo">' + esc(t('tabDemo')) + '</button>' +
            '</div>' +
            '<div class="p-panel" data-panel-pid="' + esc(p.id) + '" data-panel-val="overview"' + (isOverview ? '' : ' hidden') + '>' +
              '<p class="p-desc">' + esc(loc(p.description)) + '</p>' +
            '</div>' +
            '<div class="p-panel" data-panel-pid="' + esc(p.id) + '" data-panel-val="demo"' + (!isOverview ? '' : ' hidden') + '>' +
              renderDemoPanel(p) +
            '</div>' +
            '<div class="p-footer"><div class="chips">' + chips + '</div>' +
              (p.linkUrl ? '<a href="' + esc(p.linkUrl) + '" target="_blank" rel="noopener noreferrer" class="p-link">' + esc(loc(p.linkLabel)) + '<span class="ext-arrow" aria-hidden="true">↗</span></a>' : '') +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>';
    }).join('');

    dots.innerHTML = DATA.projects.map(function (p, i) {
      return '<button type="button" class="carousel-dot' + (i === state.slideIdx ? ' is-active' : '') + '" role="tab" aria-selected="' + (i === state.slideIdx ? 'true' : 'false') + '" aria-label="' + esc(loc(p.title)) + '" data-dot-idx="' + i + '"></button>';
    }).join('');

    // Tab switching per slide
    track.querySelectorAll('[data-tab-pid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = this.getAttribute('data-tab-pid');
        var val = this.getAttribute('data-tab-val');
        state.slideTabs[pid] = val;
        track.querySelectorAll('[data-tab-pid="' + pid + '"]').forEach(function (tb) {
          tb.setAttribute('aria-selected', tb.getAttribute('data-tab-val') === val ? 'true' : 'false');
        });
        track.querySelectorAll('[data-panel-pid="' + pid + '"]').forEach(function (pnl) {
          pnl.hidden = pnl.getAttribute('data-panel-val') !== val;
        });
      });
    });

    DATA.projects.forEach(function (proj) { bindDemo(track, proj.id); });

    // Dots click
    dots.querySelectorAll('[data-dot-idx]').forEach(function (dot) {
      dot.addEventListener('click', function () {
        goToSlide(parseInt(this.getAttribute('data-dot-idx'), 10), false);
      });
    });

    bindSpotlights();
    updateCarouselUI();
    goToSlide(state.slideIdx, true);
  }

  function bindCarouselControls() {
    var track = document.getElementById('projects-carousel');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    if (!track) return;

    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(state.slideIdx - 1, false); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(state.slideIdx + 1, false); });

    // Sync slideIdx from native scroll / touch swipe
    var scrollTimer = null;
    track.addEventListener('scroll', function () {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        var slides = track.querySelectorAll('.carousel-slide');
        if (!slides.length) return;
        var trackRect = track.getBoundingClientRect();
        var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        var bestIdx = 0;
        var bestDist = Infinity;
        slides.forEach(function (sl, i) {
          var r = sl.getBoundingClientRect();
          var dist = isRtl ? Math.abs(r.right - trackRect.right) : Math.abs(r.left - trackRect.left);
          if (dist < bestDist) { bestDist = dist; bestIdx = i; }
        });
        if (bestIdx !== state.slideIdx) {
          state.slideIdx = bestIdx;
          updateCarouselUI();
        }
      }, 65);
    }, { passive: true });

    // Pointer / mouse drag support
    var isDown = false, startX = 0, startScroll = 0, moved = false;
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return; // let touch use native scroll-snap smoothly
      if (e.target.closest('button, a, input, select, textarea, .demo')) return;
      isDown = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
      track.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!isDown) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) moved = true;
      track.scrollLeft = startScroll - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!isDown) return;
      isDown = false;
      track.classList.remove('is-dragging');
      if (moved) {
        var slides = track.querySelectorAll('.carousel-slide');
        var trackRect = track.getBoundingClientRect();
        var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        var bestIdx = state.slideIdx, bestDist = Infinity;
        slides.forEach(function (sl, i) {
          var r = sl.getBoundingClientRect();
          var dist = isRtl ? Math.abs(r.right - trackRect.right) : Math.abs(r.left - trackRect.left);
          if (dist < bestDist) { bestDist = dist; bestIdx = i; }
        });
        goToSlide(bestIdx, false);
      }
    });

    // Keyboard Left/Right navigation when carousel is focused
    track.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input, textarea, select, .demo')) return;
      var isRtl = document.documentElement.getAttribute('dir') === 'rtl';
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(state.slideIdx + (isRtl ? -1 : 1), false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(state.slideIdx + (isRtl ? 1 : -1), false);
      }
    });
  }

  function renderSkills() {
    document.getElementById('skills-bento').innerHTML = DATA.skillBoxes.map(function (b) {
      return '<div class="skill-box reveal">' +
        '<span class="skill-box-idx">' + esc(b.idx) + '</span>' +
        '<h3 class="skill-box-title">' + esc(loc(b.title)) + '</h3>' +
        '<div class="chips">' + b.items.map(function (it) { return '<span class="chip">' + esc(it) + '</span>'; }).join('') + '</div>' +
      '</div>';
    }).join('');
    initReveals();
  }

  function renderCourses() {
    var bar = document.getElementById('course-filters');
    var tracks = [
      { id: 'all', label: t('trackAll') }, { id: 'systems', label: t('trackSystems') },
      { id: 'oop', label: t('trackOop') }, { id: 'webnet', label: t('trackWebnet') }, { id: 'math', label: t('trackMath') }
    ];
    bar.innerHTML = tracks.map(function (tr) {
      return '<button type="button" class="filter-pill" aria-pressed="' + (state.courseTrack === tr.id ? 'true' : 'false') + '" data-track="' + tr.id + '">' + esc(tr.label) + '</button>';
    }).join('');
    bar.querySelectorAll('[data-track]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.courseTrack = this.getAttribute('data-track'); renderCourses(); });
    });
    ['jmc', 'jce'].forEach(function (inst) {
      document.getElementById('courses-' + inst).innerHTML = DATA.courses[inst].map(function (c) {
        var hit = state.courseTrack === 'all' || c.tracks.indexOf(state.courseTrack) !== -1;
        return '<li class="c-tag' + (state.courseTrack !== 'all' ? (hit ? ' is-hit' : ' is-dim') : '') + '">' + esc(loc(c)) + '</li>';
      }).join('');
    });
  }

  function applyLang(lang) {
    state.lang = normalizeLang(lang);
    document.documentElement.setAttribute('lang', state.lang);
    document.documentElement.setAttribute('dir', state.lang === 'en' ? 'ltr' : 'rtl');
    writeStorage(LANG_KEY, state.lang);
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    renderLangMenu();
    renderProjects();
    renderSkills();
    renderCourses();
    if (state.paletteOpen) renderPalette();
  }

  /* Tactile Cursor Spotlight on Bento Cards */
  function bindSpotlights() {
    if (reducedMotion) return;
    document.querySelectorAll('[data-spot]').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  function initReveals() {
    var nodes = document.querySelectorAll('.reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); obs.unobserve(en.target); } });
    }, { threshold: 0.08 });
    nodes.forEach(function (n) { if (!n.classList.contains('is-visible')) obs.observe(n); });
  }

  function initNavSpy() {
    if (!('IntersectionObserver' in window)) return;
    var secs = ['projects', 'skills', 'journey', 'contact'].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          document.querySelectorAll('.nav-link').forEach(function (a) {
            a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id);
          });
        }
      });
    }, { rootMargin: '-32% 0px -52% 0px' });
    secs.forEach(function (s) { obs.observe(s); });
  }

  function getActions() {
    var l = state.lang;
    return [
      { label: t('navProjects'), tag: '01', run: function () { jump('#projects'); } },
      { label: t('navSkills'), tag: '02', run: function () { jump('#skills'); } },
      { label: t('navJourney'), tag: '03', run: function () { jump('#journey'); } },
      { label: t('navContact'), tag: '04', run: function () { jump('#contact'); } },
      { label: l === 'ar' ? 'تبديل المظهر (داكن / فاتح)' : (l === 'he' ? 'החלפת ערכת נושא' : 'Toggle Theme'), tag: 'theme', run: function () { applyTheme(state.theme === 'dark' ? 'light' : 'dark'); } },
      { label: 'English', tag: 'LTR', run: function () { applyLang('en'); } },
      { label: 'العربية', tag: 'RTL', run: function () { applyLang('ar'); } },
      { label: 'עברית', tag: 'RTL', run: function () { applyLang('he'); } },
      { label: l === 'ar' ? 'نسخ البريد الإلكتروني' : (l === 'he' ? 'העתקת אימייל' : 'Copy Email'), tag: 'copy', run: function () { copyText(DATA.meta.email, function () { announce(t('copied')); }); } },
      { label: 'GitHub', tag: 'link', run: function () { window.open(DATA.meta.githubUrl, '_blank', 'noopener,noreferrer'); } }
    ];
  }
  function jump(sel) { var el = document.querySelector(sel); if (el) el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }); }
  function openPalette() {
    state.paletteOpen = true; state.paletteQuery = ''; state.paletteIdx = 0;
    document.getElementById('palette-backdrop').hidden = false;
    var inp = document.getElementById('palette-input'); inp.value = ''; inp.focus(); renderPalette();
  }
  function closePalette() { state.paletteOpen = false; document.getElementById('palette-backdrop').hidden = true; }
  function renderPalette() {
    var ul = document.getElementById('palette-list');
    var q = state.paletteQuery.toLowerCase().trim();
    var list = getActions().filter(function (a) { return !q || a.label.toLowerCase().indexOf(q) !== -1 || a.tag.toLowerCase().indexOf(q) !== -1; });
    if (state.paletteIdx >= list.length) state.paletteIdx = Math.max(0, list.length - 1);
    ul.innerHTML = list.map(function (a, i) {
      return '<li><button type="button" class="palette-item' + (i === state.paletteIdx ? ' is-active' : '') + '" data-i="' + i + '"><span>' + esc(a.label) + '</span><span class="palette-tag">' + esc(a.tag) + '</span></button></li>';
    }).join('');
    ul.querySelectorAll('[data-i]').forEach(function (btn) {
      btn.addEventListener('click', function () { var idx = parseInt(this.getAttribute('data-i'), 10); closePalette(); if (list[idx]) list[idx].run(); });
    });
  }

  function validateForm() {
    var nameEl = document.getElementById('sender-name');
    var emailEl = document.getElementById('sender-email');
    var msgEl = document.getElementById('sender-message');
    var errs = [];
    [['sender-name', 'err-name'], ['sender-email', 'err-email'], ['sender-message', 'err-message']].forEach(function (p) {
      document.getElementById(p[0]).removeAttribute('aria-invalid'); document.getElementById(p[1]).textContent = '';
    });
    if (!nameEl.value.trim()) { nameEl.setAttribute('aria-invalid', 'true'); document.getElementById('err-name').textContent = t('errName'); errs.push({ id: 'sender-name', text: t('errName') }); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) { emailEl.setAttribute('aria-invalid', 'true'); document.getElementById('err-email').textContent = t('errEmail'); errs.push({ id: 'sender-email', text: t('errEmail') }); }
    if (!msgEl.value.trim()) { msgEl.setAttribute('aria-invalid', 'true'); document.getElementById('err-message').textContent = t('errMsg'); errs.push({ id: 'sender-message', text: t('errMsg') }); }
    var sum = document.getElementById('form-summary');
    if (errs.length) {
      sum.hidden = false;
      sum.innerHTML = '<strong>' + esc(t('errTitle')) + '</strong><ul>' + errs.map(function (e) { return '<li><a href="#' + e.id + '">' + esc(e.text) + '</a></li>'; }).join('') + '</ul>';
      return null;
    }
    sum.hidden = true;
    return { name: nameEl.value.trim(), email: emailEl.value.trim(), message: msgEl.value.trim() };
  }

  function bindEvents() {
    document.getElementById('theme-btn').addEventListener('click', function () { applyTheme(state.theme === 'dark' ? 'light' : 'dark'); });
    document.getElementById('palette-btn').addEventListener('click', openPalette);
    document.getElementById('top-btn').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }); });

    var ddWrap = document.getElementById('lang-dd'), ddBtn = document.getElementById('lang-btn'), ddMenu = document.getElementById('lang-menu');
    ddBtn.addEventListener('click', function (e) { e.stopPropagation(); if (state.langOpen) closeLangMenu(); else openLangMenu(); });
    ddMenu.addEventListener('keydown', function (e) {
      var opts = Array.prototype.slice.call(ddMenu.querySelectorAll('[data-lang]'));
      var idx = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[(idx + 1) % opts.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(idx - 1 + opts.length) % opts.length].focus(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeLangMenu(); ddBtn.focus(); }
    });
    document.addEventListener('click', function (e) { if (state.langOpen && !ddWrap.contains(e.target)) closeLangMenu(); });

    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var b = this, val = b.getAttribute('data-copy');
        copyText(val, function () { b.classList.add('is-copied'); b.textContent = t('copied'); announce(t('copied')); setTimeout(function () { b.classList.remove('is-copied'); b.textContent = t('copy'); }, 1600); });
      });
    });

    document.getElementById('contact-form').addEventListener('submit', function (e) {
      e.preventDefault(); var d = validateForm(); if (!d) return;
      document.getElementById('form-status').textContent = t('statusSent'); announce(t('statusSent'));
      window.location.href = 'mailto:' + DATA.meta.email + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + d.name) + '&body=' + encodeURIComponent('Name: ' + d.name + '\nEmail: ' + d.email + '\n\n' + d.message);
    });
    document.getElementById('copy-draft-btn').addEventListener('click', function () {
      var d = validateForm(); if (!d) return;
      copyText('To: ' + DATA.meta.email + '\nFrom: ' + d.name + ' <' + d.email + '>\n\n' + d.message, function () {
        document.getElementById('form-status').textContent = t('statusCopied'); announce(t('statusCopied'));
      });
    });

    var pBack = document.getElementById('palette-backdrop');
    pBack.addEventListener('click', function (e) { if (e.target === pBack) closePalette(); });
    var pInp = document.getElementById('palette-input');
    pInp.addEventListener('input', function () { state.paletteQuery = this.value; state.paletteIdx = 0; renderPalette(); });
    pInp.addEventListener('keydown', function (e) {
      var q = state.paletteQuery.toLowerCase().trim();
      var list = getActions().filter(function (a) { return !q || a.label.toLowerCase().indexOf(q) !== -1 || a.tag.toLowerCase().indexOf(q) !== -1; });
      if (e.key === 'ArrowDown') { e.preventDefault(); state.paletteIdx = (state.paletteIdx + 1) % Math.max(1, list.length); renderPalette(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); state.paletteIdx = (state.paletteIdx - 1 + Math.max(1, list.length)) % Math.max(1, list.length); renderPalette(); }
      else if (e.key === 'Enter' && list[state.paletteIdx]) { e.preventDefault(); closePalette(); list[state.paletteIdx].run(); }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (state.paletteOpen) closePalette(); else openPalette(); }
      else if (e.key === 'Escape') { if (state.paletteOpen) closePalette(); if (state.langOpen) closeLangMenu(); }
    });

    bindCarouselControls();
  }

  function init() { applyTheme(state.theme); applyLang(state.lang); bindEvents(); initReveals(); initNavSpy(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
