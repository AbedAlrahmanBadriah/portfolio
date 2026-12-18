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

  function renderProjects() {
    var track = document.getElementById('projects-carousel');
    var dots = document.getElementById('carousel-dots');
    if (!track || !dots) return;

    track.innerHTML = DATA.projects.map(function (p, i) {
      var badge = p.badge ? '<span class="win-pill">★ ' + esc(loc(p.badge)) + '</span>' : '';
      var chips = p.stack.map(function (s) { return '<span class="chip">' + esc(s) + '</span>'; }).join('');
      var activeTab = state.slideTabs[p.id] || 'overview';
      var isOverview = activeTab !== 'code';

      var cp = p.codePreview || { lang: 'Code', note: { en: '', ar: '', he: '' }, snippet: '' };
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
              '<button type="button" class="p-tab" role="tab" aria-selected="' + (!isOverview ? 'true' : 'false') + '" data-tab-pid="' + esc(p.id) + '" data-tab-val="code">' + esc(t('tabCode')) + '</button>' +
            '</div>' +
            '<div class="p-panel" data-panel-pid="' + esc(p.id) + '" data-panel-val="overview"' + (isOverview ? '' : ' hidden') + '>' +
              '<p class="p-desc">' + esc(loc(p.description)) + '</p>' +
            '</div>' +
            '<div class="p-panel" data-panel-pid="' + esc(p.id) + '" data-panel-val="code"' + (!isOverview ? '' : ' hidden') + '>' +
              '<div class="code-card">' +
                '<div class="code-card-head">' +
                  '<span class="code-lang">' + esc(cp.lang) + '</span>' +
                  '<button type="button" class="code-copy-btn" data-copy-code-pid="' + esc(p.id) + '">' + esc(t('copyCode')) + '</button>' +
                '</div>' +
                '<pre class="code-pre"><code>' + esc(cp.snippet) + '</code></pre>' +
              '</div>' +
              '<p class="code-note">' + esc(loc(cp.note)) + '</p>' +
            '</div>' +
            '<div class="p-footer"><div class="chips">' + chips + '</div>' +
              '<a href="' + esc(p.linkUrl) + '" target="_blank" rel="noopener noreferrer" class="p-link">' + esc(loc(p.linkLabel)) + '<span class="ext-arrow" aria-hidden="true">↗</span></a>' +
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

    // Copy code buttons
    track.querySelectorAll('[data-copy-code-pid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var b = this;
        var pid = b.getAttribute('data-copy-code-pid');
        var proj = DATA.projects.filter(function (x) { return x.id === pid; })[0];
        if (!proj || !proj.codePreview) return;
        copyText(proj.codePreview.snippet, function () {
          b.classList.add('is-copied');
          b.textContent = t('copied');
          announce(t('copied'));
          setTimeout(function () {
            b.classList.remove('is-copied');
            b.textContent = t('copyCode');
          }, 1600);
        });
      });
    });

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
      if (e.target.closest('button, a, pre, code')) return;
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
