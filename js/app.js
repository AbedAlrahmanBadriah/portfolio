(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA;
  var DEMOS = window.PORTFOLIO_DEMOS;

  var appState = {
    lang: document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en',
    theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    activeSkillFilter: 'all',
    selectedSkillId: 'cpp',
    activeCourseFilter: 'all',
    paletteOpen: false,
    paletteReturnFocus: null,
    paletteIndex: 0
  };

  var liveRegion = document.getElementById('a11y-live-region');

  function announce(msg) {
    if (!liveRegion) return;
    liveRegion.textContent = '';
    setTimeout(function () {
      liveRegion.textContent = msg;
    }, 20);
  }

  function t(key) {
    var dict = DATA.i18n[appState.lang] || DATA.i18n.en;
    return dict[key] !== undefined ? dict[key] : (DATA.i18n.en[key] || key);
  }

  /* ========================================================================
     Theme & Language Controls
     ======================================================================== */
  var themeToggleBtn = document.getElementById('theme-toggle');
  var langToggleBtn = document.getElementById('lang-toggle');
  var langToggleText = document.getElementById('lang-toggle-text');
  var metaThemeColor = document.getElementById('meta-theme-color');

  function applyTheme(nextTheme) {
    appState.theme = nextTheme;
    document.documentElement.setAttribute('data-theme', nextTheme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', nextTheme === 'dark' ? '#14171A' : '#F4F1EA');
    }
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', nextTheme === 'dark' ? 'true' : 'false');
      themeToggleBtn.setAttribute(
        'aria-label',
        nextTheme === 'dark'
          ? (appState.lang === 'ar' ? 'التبديل إلى الوضع النهاري المريح' : 'Switch to warm daylight theme')
          : (appState.lang === 'ar' ? 'التبديل إلى الوضع الليلي الهادئ' : 'Switch to night charcoal theme')
      );
    }
    try {
      localStorage.setItem('abed_portfolio_theme', nextTheme);
    } catch (e) {}
  }

  function applyLanguage(nextLang) {
    appState.lang = nextLang;
    var isAr = nextLang === 'ar';
    document.documentElement.setAttribute('lang', nextLang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val.indexOf('<code>') !== -1) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    var weatherInput = document.getElementById('weather-city-input');
    if (weatherInput) {
      weatherInput.setAttribute('placeholder', t('weatherSearchPlaceholder'));
    }

    var paletteInput = document.getElementById('palette-input');
    if (paletteInput) {
      paletteInput.setAttribute('placeholder', t('palettePlaceholder'));
    }

    if (langToggleText) {
      langToggleText.textContent = isAr ? 'EN' : 'عربي';
    }
    if (langToggleBtn) {
      langToggleBtn.setAttribute('aria-label', isAr ? 'Switch language to English' : 'التبديل إلى اللغة العربية');
    }

    applyTheme(appState.theme);
    renderSkills();
    renderCoursework();
    if (weatherUI) weatherUI.refresh();
    try {
      localStorage.setItem('abed_portfolio_lang', nextLang);
    } catch (e) {}
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      var next = appState.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      announce(next === 'dark' ? 'Night theme enabled' : 'Daylight theme enabled');
    });
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', function () {
      var next = appState.lang === 'ar' ? 'en' : 'ar';
      applyLanguage(next);
      announce(next === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English');
    });
  }

  /* ========================================================================
     Mobile Drawer
     ======================================================================== */
  var mobileMenuBtn = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileDrawer.hidden = !open;
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  /* ========================================================================
     Hero Spec Card Tabs (with Arrow Key Navigation)
     ======================================================================== */
  var specTabs = Array.prototype.slice.call(document.querySelectorAll('[data-spec-tab]'));
  var specPanels = {
    summary: document.getElementById('spec-panel-summary'),
    stack: document.getElementById('spec-panel-stack'),
    languages: document.getElementById('spec-panel-languages')
  };

  function activateSpecTab(name) {
    specTabs.forEach(function (btn) {
      var active = btn.getAttribute('data-spec-tab') === name;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.keys(specPanels).forEach(function (key) {
      if (specPanels[key]) specPanels[key].hidden = key !== name;
    });
  }

  specTabs.forEach(function (btn, idx) {
    btn.addEventListener('click', function () {
      activateSpecTab(btn.getAttribute('data-spec-tab'));
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        var dir = e.key === 'ArrowRight' ? 1 : -1;
        var nextIdx = (idx + dir + specTabs.length) % specTabs.length;
        specTabs[nextIdx].focus();
        activateSpecTab(specTabs[nextIdx].getAttribute('data-spec-tab'));
      }
    });
  });

  /* ========================================================================
     WeatherApp Interactive Simulator Wiring
     ======================================================================== */
  var weatherUI = (function initWeatherLab() {
    var controller = DEMOS.createWeatherController({
      fixtures: DATA.weatherFixtures,
      lang: appState.lang
    });

    var form = document.getElementById('weather-search-form');
    var input = document.getElementById('weather-city-input');
    var fetchBtn = document.getElementById('weather-fetch-btn');
    var atomicEl = document.getElementById('weather-atomic-state');
    var stageEl = document.getElementById('weather-stage-label');
    var cityEl = document.getElementById('weather-display-city');
    var condEl = document.getElementById('weather-display-condition');
    var tempEl = document.getElementById('weather-temp');
    var humEl = document.getElementById('weather-humidity');
    var windEl = document.getElementById('weather-wind');
    var favToggleBtn = document.getElementById('weather-fav-toggle');
    var favToggleText = document.getElementById('weather-fav-btn-text');
    var favListEl = document.getElementById('weather-favorites-list');
    var stlTraceEl = document.getElementById('weather-stl-trace');
    var jsonCodeEl = document.querySelector('#weather-json-code code');
    var replayBtn = document.getElementById('weather-replay-thread');
    var quickBtns = Array.prototype.slice.call(document.querySelectorAll('.quick-cities .chip-btn'));
    var pipeSteps = Array.prototype.slice.call(document.querySelectorAll('.pipe-step'));
    var viewTabs = Array.prototype.slice.call(document.querySelectorAll('[data-weather-view]'));
    var viewPanels = {
      client: document.getElementById('weather-view-client'),
      threads: document.getElementById('weather-view-threads'),
      json: document.getElementById('weather-view-json')
    };

    function switchView(viewName) {
      viewTabs.forEach(function (btn) {
        btn.setAttribute('aria-selected', btn.getAttribute('data-weather-view') === viewName ? 'true' : 'false');
      });
      Object.keys(viewPanels).forEach(function (k) {
        if (viewPanels[k]) viewPanels[k].hidden = k !== viewName;
      });
    }

    viewTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.getAttribute('data-weather-view'));
      });
    });

    function render(snapshot, stageLabel, activePipe) {
      if (!snapshot) snapshot = controller.getSnapshot();
      var d = snapshot.currentData;

      if (atomicEl) {
        atomicEl.textContent = snapshot.isFetching ? 'true' : 'false';
        atomicEl.classList.toggle('is-fetching', snapshot.isFetching);
      }
      if (fetchBtn) {
        fetchBtn.disabled = snapshot.isFetching;
      }
      if (stageEl && stageLabel) {
        stageEl.textContent = stageLabel;
      }
      if (cityEl) cityEl.textContent = d.city;
      if (condEl) condEl.textContent = appState.lang === 'ar' ? d.conditionAr : d.conditionEn;
      if (tempEl) tempEl.textContent = d.temp.toFixed(1) + ' °C';
      if (humEl) humEl.textContent = d.humidity + '%';
      if (windEl) windEl.textContent = d.wind.toFixed(1) + ' m/s';
      if (stlTraceEl) stlTraceEl.textContent = snapshot.lastStlTrace;
      if (jsonCodeEl) jsonCodeEl.textContent = snapshot.jsonPayload;

      if (favToggleBtn && favToggleText) {
        favToggleBtn.setAttribute('aria-pressed', snapshot.isFavorited ? 'true' : 'false');
        favToggleText.textContent = snapshot.isFavorited ? t('favoritedLabel') : t('addFavoriteLabel');
      }

      quickBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-city').toLowerCase() === d.city.toLowerCase());
      });

      if (activePipe) {
        pipeSteps.forEach(function (step) {
          step.classList.toggle('is-active', step.getAttribute('data-pipe') === activePipe);
        });
      }

      if (favListEl) {
        favListEl.innerHTML = '';
        if (snapshot.favorites.length === 0) {
          var emptyNote = document.createElement('span');
          emptyNote.className = 'mono-tag';
          emptyNote.textContent = appState.lang === 'ar' ? 'القائمة فارغة (empty vector)' : 'favorites.empty() == true';
          favListEl.appendChild(emptyNote);
        } else {
          snapshot.favorites.forEach(function (cityName) {
            var item = document.createElement('div');
            item.className = 'fav-chip';
            item.setAttribute('role', 'listitem');

            var selBtn = document.createElement('button');
            selBtn.type = 'button';
            selBtn.className = 'fav-chip-select';
            selBtn.textContent = cityName;
            selBtn.addEventListener('click', function () {
              if (input) input.value = cityName;
              controller.fetchCity(cityName, function (snap, label, pipe) {
                render(snap, label, pipe);
              });
            });

            var remBtn = document.createElement('button');
            remBtn.type = 'button';
            remBtn.className = 'fav-chip-remove';
            remBtn.setAttribute('aria-label', 'Remove ' + cityName + ' from favorites');
            remBtn.textContent = '×';
            remBtn.addEventListener('click', function () {
              render(controller.toggleFavorite(cityName));
            });

            item.appendChild(selBtn);
            item.appendChild(remBtn);
            favListEl.appendChild(item);
          });
        }
      }
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = input ? input.value : 'Jerusalem';
        controller.fetchCity(q, function (snap, label, pipe) {
          render(snap, label, pipe);
        });
      });
    }

    quickBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var city = btn.getAttribute('data-city');
        if (input) input.value = city;
        controller.fetchCity(city, function (snap, label, pipe) {
          render(snap, label, pipe);
        });
      });
    });

    if (favToggleBtn) {
      favToggleBtn.addEventListener('click', function () {
        var snap = controller.getSnapshot();
        render(controller.toggleFavorite(snap.currentCity));
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        var snap = controller.getSnapshot();
        controller.fetchCity(snap.currentCity, function (nextSnap, label, pipe) {
          render(nextSnap, label, pipe);
        });
      });
    }

    render(controller.getSnapshot(), 'IDLE · UI Frame Ready', 'ui');

    return {
      refresh: function () {
        controller.setLang(appState.lang);
        render(controller.getSnapshot());
      }
    };
  })();

  /* ========================================================================
     Digger Game Engine UI Wiring
     ======================================================================== */
  (function initDiggerLab() {
    var engine = DEMOS.createDiggerEngine(DATA.diggerLevels);

    var gridEl = document.getElementById('digger-grid');
    var scoreEl = document.getElementById('digger-score');
    var livesEl = document.getElementById('digger-lives');
    var stonesEl = document.getElementById('digger-stones');
    var gemsEl = document.getElementById('digger-gems');
    var traceEl = document.getElementById('digger-trace');
    var boardTxtEl = document.querySelector('#digger-board-txt code');
    var resetBtn = document.getElementById('digger-reset-btn');
    var levelBtns = Array.prototype.slice.call(document.querySelectorAll('[data-digger-level]'));
    var dpadBtns = Array.prototype.slice.call(document.querySelectorAll('[data-move]'));
    var viewTabs = Array.prototype.slice.call(document.querySelectorAll('[data-digger-view]'));
    var viewPanels = {
      play: document.getElementById('digger-view-play'),
      arch: document.getElementById('digger-view-arch'),
      board: document.getElementById('digger-view-board')
    };

    function switchView(viewName) {
      viewTabs.forEach(function (btn) {
        btn.setAttribute('aria-selected', btn.getAttribute('data-digger-view') === viewName ? 'true' : 'false');
      });
      Object.keys(viewPanels).forEach(function (k) {
        if (viewPanels[k]) viewPanels[k].hidden = k !== viewName;
      });
    }

    viewTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchView(btn.getAttribute('data-digger-view'));
      });
    });

    function renderDigger() {
      var st = engine.getState();
      if (scoreEl) scoreEl.textContent = st.score;
      if (livesEl) livesEl.textContent = st.lives;
      if (stonesEl) stonesEl.textContent = st.stones;
      if (gemsEl) gemsEl.textContent = st.gems;
      if (traceEl) traceEl.textContent = st.trace;
      if (boardTxtEl) boardTxtEl.textContent = st.rawTxt;

      levelBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', Number(btn.getAttribute('data-digger-level')) === st.levelIdx);
      });

      if (!gridEl) return;
      gridEl.innerHTML = '';

      for (var y = 0; y < st.rows; y += 1) {
        for (var x = 0; x < st.cols; x += 1) {
          var cell = document.createElement('div');
          cell.className = 'digger-cell';
          var ch = st.grid[y][x];

          if (st.digger.x === x && st.digger.y === y) {
            cell.classList.add('cell-digger');
            cell.textContent = 'D';
            cell.setAttribute('aria-label', 'Digger');
          } else if (st.guard.x === x && st.guard.y === y) {
            cell.classList.add('cell-guard');
            cell.textContent = 'G';
            cell.setAttribute('aria-label', 'Guard');
          } else if (ch === '#') {
            cell.classList.add('cell-wall');
            cell.textContent = '#';
          } else if (ch === '@') {
            cell.classList.add('cell-stone');
            cell.textContent = '@';
          } else if (ch === '*') {
            cell.classList.add('cell-gem');
            cell.textContent = '*';
          } else {
            cell.textContent = '·';
          }
          gridEl.appendChild(cell);
        }
      }
    }

    dpadBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        engine.move(btn.getAttribute('data-move'));
        renderDigger();
      });
    });

    if (gridEl) {
      gridEl.addEventListener('keydown', function (e) {
        var map = {
          ArrowUp: 'up', w: 'up', W: 'up',
          ArrowDown: 'down', s: 'down', S: 'down',
          ArrowLeft: 'left', a: 'left', A: 'left',
          ArrowRight: 'right', d: 'right', D: 'right',
          ' ': 'wait'
        };
        var dir = map[e.key];
        if (dir) {
          e.preventDefault();
          engine.move(dir);
          renderDigger();
        }
      });
    }

    levelBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        engine.loadLevel(Number(btn.getAttribute('data-digger-level')));
        renderDigger();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        engine.reset();
        renderDigger();
      });
    }

    renderDigger();
  })();

  /* ========================================================================
     Interactive Skills Matrix & Inspector
     ======================================================================== */
  var skillsGridEl = document.getElementById('skills-grid');
  var skillFilterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-skill-filter]'));
  var inspectorCategoryEl = document.getElementById('inspector-category');
  var inspectorNameEl = document.getElementById('inspector-name');
  var inspectorSummaryEl = document.getElementById('inspector-summary');
  var inspectorLinksEl = document.getElementById('inspector-links');

  function findSkillById(skillId) {
    for (var i = 0; i < DATA.skillGroups.length; i += 1) {
      var group = DATA.skillGroups[i];
      for (var j = 0; j < group.items.length; j += 1) {
        if (group.items[j].id === skillId) {
          return { group: group, skill: group.items[j] };
        }
      }
    }
    return { group: DATA.skillGroups[0], skill: DATA.skillGroups[0].items[0] };
  }

  function renderInspector(skillId) {
    appState.selectedSkillId = skillId;
    var found = findSkillById(skillId);
    var isAr = appState.lang === 'ar';

    if (inspectorCategoryEl) {
      inspectorCategoryEl.textContent = isAr ? found.group.titleAr : found.group.titleEn;
    }
    if (inspectorNameEl) {
      inspectorNameEl.textContent = found.skill.name;
    }
    if (inspectorSummaryEl) {
      inspectorSummaryEl.textContent = isAr ? found.skill.summaryAr : found.skill.summaryEn;
    }
    if (inspectorLinksEl) {
      inspectorLinksEl.innerHTML = '';
      var evidence = isAr ? found.skill.evidenceAr : found.skill.evidenceEn;
      evidence.forEach(function (entry) {
        var li = document.createElement('li');
        li.textContent = entry;
        inspectorLinksEl.appendChild(li);
      });
    }
  }

  function renderSkills() {
    if (!skillsGridEl) return;
    skillsGridEl.innerHTML = '';
    var isAr = appState.lang === 'ar';

    DATA.skillGroups.forEach(function (group) {
      if (appState.activeSkillFilter !== 'all' && appState.activeSkillFilter !== group.id) {
        return;
      }

      var card = document.createElement('div');
      card.className = 'skill-group';

      var title = document.createElement('h3');
      title.className = 'skill-group-title';
      title.textContent = isAr ? group.titleAr : group.titleEn;

      var list = document.createElement('div');
      list.className = 'skill-chip-list';

      group.items.forEach(function (skill) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'skill-chip' + (skill.id === appState.selectedSkillId ? ' is-selected' : '');
        btn.setAttribute('aria-pressed', skill.id === appState.selectedSkillId ? 'true' : 'false');
        btn.setAttribute('dir', 'ltr');
        btn.textContent = skill.name;
        btn.addEventListener('click', function () {
          renderInspector(skill.id);
          renderSkills();
        });
        list.appendChild(btn);
      });

      card.appendChild(title);
      card.appendChild(list);
      skillsGridEl.appendChild(card);
    });

    renderInspector(appState.selectedSkillId);
  }

  skillFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      appState.activeSkillFilter = btn.getAttribute('data-skill-filter');
      skillFilterBtns.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      if (appState.activeSkillFilter !== 'all') {
        var foundGroup = DATA.skillGroups.find(function (g) {
          return g.id === appState.activeSkillFilter;
        });
        if (foundGroup && foundGroup.items.length) {
          var inGroup = foundGroup.items.some(function (i) { return i.id === appState.selectedSkillId; });
          if (!inGroup) appState.selectedSkillId = foundGroup.items[0].id;
        }
      }
      renderSkills();
    });
  });

  /* ========================================================================
     Coursework Track Filter
     ======================================================================== */
  var courseFilterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-course-filter]'));

  function renderCoursework() {
    var isAr = appState.lang === 'ar';
    ['jmc', 'jce'].forEach(function (inst) {
      var container = document.querySelector('.coursework-list[data-institution="' + inst + '"]');
      if (!container) return;
      container.innerHTML = '';

      DATA.courses[inst].forEach(function (course) {
        var chip = document.createElement('span');
        chip.className = 'course-chip';
        chip.textContent = isAr ? course.labelAr : course.labelEn;

        if (appState.activeCourseFilter !== 'all') {
          var match = course.tracks.indexOf(appState.activeCourseFilter) !== -1;
          chip.classList.add(match ? 'is-highlighted' : 'is-dimmed');
        }
        container.appendChild(chip);
      });
    });
  }

  courseFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      appState.activeCourseFilter = btn.getAttribute('data-course-filter');
      courseFilterBtns.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderCoursework();
    });
  });

  /* ========================================================================
     Clipboard Copy Helpers
     ======================================================================== */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-copy-value');
      var badge = btn.querySelector('.copy-badge') || btn.querySelector('span');
      copyText(val).then(function () {
        btn.classList.add('is-copied');
        if (badge) badge.textContent = t('copiedBadge');
        announce(val + ' copied to clipboard');
        setTimeout(function () {
          btn.classList.remove('is-copied');
          if (badge) badge.textContent = t('copyBadge');
        }, 1800);
      });
    });
  });

  /* ========================================================================
     Contact Message Composer (Accessible Validation + Mailto / Copy)
     ======================================================================== */
  var contactForm = document.getElementById('contact-form');
  var nameInput = document.getElementById('sender-name');
  var emailInput = document.getElementById('sender-email');
  var messageInput = document.getElementById('sender-message');
  var errorSummary = document.getElementById('form-error-summary');
  var errorList = document.getElementById('form-error-list');
  var copyDraftBtn = document.getElementById('copy-draft-btn');
  var formStatusMsg = document.getElementById('form-status-msg');

  function setFieldError(input, errEl, msg) {
    if (!input || !errEl) return;
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', errEl.id);
      errEl.textContent = msg;
      errEl.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      errEl.textContent = '';
      errEl.hidden = true;
    }
  }

  function validateForm() {
    var errors = [];
    var nameErr = document.getElementById('sender-name-error');
    var emailErr = document.getElementById('sender-email-error');
    var msgErr = document.getElementById('sender-message-error');

    var nameVal = nameInput ? nameInput.value.trim() : '';
    var emailVal = emailInput ? emailInput.value.trim() : '';
    var msgVal = messageInput ? messageInput.value.trim() : '';

    if (!nameVal) {
      setFieldError(nameInput, nameErr, t('errNameRequired'));
      errors.push({ id: 'sender-name', text: t('errNameRequired') });
    } else {
      setFieldError(nameInput, nameErr, '');
    }

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    if (!emailOk) {
      setFieldError(emailInput, emailErr, t('errEmailInvalid'));
      errors.push({ id: 'sender-email', text: t('errEmailInvalid') });
    } else {
      setFieldError(emailInput, emailErr, '');
    }

    if (!msgVal) {
      setFieldError(messageInput, msgErr, t('errMessageRequired'));
      errors.push({ id: 'sender-message', text: t('errMessageRequired') });
    } else {
      setFieldError(messageInput, msgErr, '');
    }

    if (errors.length > 0 && errorSummary && errorList) {
      errorList.innerHTML = '';
      errors.forEach(function (err) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + err.id;
        a.textContent = err.text;
        a.addEventListener('click', function (ev) {
          ev.preventDefault();
          var target = document.getElementById(err.id);
          if (target) target.focus();
        });
        li.appendChild(a);
        errorList.appendChild(li);
      });
      errorSummary.hidden = false;
      errorSummary.focus();
      return null;
    }

    if (errorSummary) errorSummary.hidden = true;
    return { name: nameVal, email: emailVal, message: msgVal };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = validateForm();
      if (!valid) return;

      var subject = encodeURIComponent('Portfolio Inquiry from ' + valid.name);
      var body = encodeURIComponent(
        'Name: ' + valid.name + '\nEmail: ' + valid.email + '\n\n' + valid.message
      );
      if (formStatusMsg) formStatusMsg.textContent = t('mailtoOpenedStatus');
      window.location.href = 'mailto:abedbadriah2002@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  if (copyDraftBtn) {
    copyDraftBtn.addEventListener('click', function () {
      var valid = validateForm();
      if (!valid) return;
      var draft = 'To: abedbadriah2002@gmail.com\nFrom: ' + valid.name + ' <' + valid.email + '>\n\n' + valid.message;
      copyText(draft).then(function () {
        if (formStatusMsg) formStatusMsg.textContent = t('draftCopiedStatus');
        announce(t('draftCopiedStatus'));
      });
    });
  }

  /* ========================================================================
     Command Palette (Ctrl+K or Trigger Button)
     ======================================================================== */
  var paletteBackdrop = document.getElementById('command-palette');
  var paletteTrigger = document.getElementById('palette-trigger');
  var paletteClose = document.getElementById('palette-close');
  var paletteInput = document.getElementById('palette-input');
  var paletteResults = document.getElementById('palette-results');

  function getPaletteCommands() {
    var isAr = appState.lang === 'ar';
    return [
      {
        label: isAr ? 'الانتقال: مشروع WeatherApp ومحاكاة الخيوط' : 'Jump to WeatherApp & Thread Simulator',
        tag: '#project-weatherapp',
        action: function () { document.getElementById('project-weatherapp').scrollIntoView(); }
      },
      {
        label: isAr ? 'الانتقال: لعبة Digger التفاعلية' : 'Jump to Digger Console Game & AI',
        tag: '#project-digger',
        action: function () { document.getElementById('project-digger').scrollIntoView(); }
      },
      {
        label: isAr ? 'الانتقال: مصفوفة المهارات التقنية' : 'Jump to Technical Skills Matrix',
        tag: '#skills',
        action: function () { document.getElementById('skills').scrollIntoView(); }
      },
      {
        label: isAr ? 'الانتقال: التعليم والمساقات' : 'Jump to Education & Coursework',
        tag: '#education',
        action: function () { document.getElementById('education').scrollIntoView(); }
      },
      {
        label: isAr ? 'الانتقال: التواصل' : 'Jump to Contact & Message Draft',
        tag: '#contact',
        action: function () { document.getElementById('contact').scrollIntoView(); }
      },
      {
        label: isAr ? 'تبديل المظهر (نهاري / ليلي)' : 'Toggle Theme (Daylight / Charcoal)',
        tag: 'theme',
        action: function () { applyTheme(appState.theme === 'dark' ? 'light' : 'dark'); }
      },
      {
        label: isAr ? 'تبديل اللغة إلى English' : 'Switch Language to العربية (RTL)',
        tag: 'lang',
        action: function () { applyLanguage(appState.lang === 'ar' ? 'en' : 'ar'); }
      },
      {
        label: isAr ? 'نسخ البريد الإلكتروني (abedbadriah2002@gmail.com)' : 'Copy Email (abedbadriah2002@gmail.com)',
        tag: 'copy',
        action: function () {
          copyText('abedbadriah2002@gmail.com').then(function () {
            announce('Email copied to clipboard');
          });
        }
      },
      {
        label: isAr ? 'فتح GitHub في تبويب جديد' : 'Open GitHub Profile',
        tag: 'external',
        action: function () { window.open('https://github.com/AbedAlrahmanBadriah', '_blank', 'noopener,noreferrer'); }
      }
    ];
  }

  function renderPalette(query) {
    if (!paletteResults) return;
    var q = (query || '').trim().toLowerCase();
    var cmds = getPaletteCommands().filter(function (c) {
      return !q || c.label.toLowerCase().indexOf(q) !== -1 || c.tag.toLowerCase().indexOf(q) !== -1;
    });
    if (appState.paletteIndex >= cmds.length) appState.paletteIndex = 0;
    paletteResults.innerHTML = '';

    cmds.forEach(function (cmd, idx) {
      var li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', idx === appState.paletteIndex ? 'true' : 'false');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item-btn' + (idx === appState.paletteIndex ? ' is-active' : '');
      btn.innerHTML = '<span></span><span class="palette-item-tag" dir="ltr"></span>';
      btn.firstChild.textContent = cmd.label;
      btn.lastChild.textContent = cmd.tag;

      btn.addEventListener('click', function () {
        closePalette();
        cmd.action();
      });

      li.appendChild(btn);
      paletteResults.appendChild(li);
    });
  }

  function openPalette() {
    if (!paletteBackdrop) return;
    appState.paletteReturnFocus = document.activeElement;
    appState.paletteOpen = true;
    appState.paletteIndex = 0;
    paletteBackdrop.hidden = false;
    if (paletteInput) {
      paletteInput.value = '';
      paletteInput.focus();
    }
    renderPalette('');
  }

  function closePalette() {
    if (!paletteBackdrop) return;
    appState.paletteOpen = false;
    paletteBackdrop.hidden = true;
    if (appState.paletteReturnFocus && typeof appState.paletteReturnFocus.focus === 'function') {
      appState.paletteReturnFocus.focus();
    }
  }

  if (paletteTrigger) paletteTrigger.addEventListener('click', openPalette);
  if (paletteClose) paletteClose.addEventListener('click', closePalette);
  if (paletteBackdrop) {
    paletteBackdrop.addEventListener('click', function (e) {
      if (e.target === paletteBackdrop) closePalette();
    });
  }

  if (paletteInput) {
    paletteInput.addEventListener('input', function () {
      appState.paletteIndex = 0;
      renderPalette(paletteInput.value);
    });
    paletteInput.addEventListener('keydown', function (e) {
      var items = paletteResults ? paletteResults.querySelectorAll('.palette-item-btn') : [];
      if (e.key === 'ArrowDown' && items.length) {
        e.preventDefault();
        appState.paletteIndex = (appState.paletteIndex + 1) % items.length;
        renderPalette(paletteInput.value);
      } else if (e.key === 'ArrowUp' && items.length) {
        e.preventDefault();
        appState.paletteIndex = (appState.paletteIndex - 1 + items.length) % items.length;
        renderPalette(paletteInput.value);
      } else if (e.key === 'Enter' && items.length) {
        e.preventDefault();
        items[appState.paletteIndex].click();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (appState.paletteOpen) closePalette();
      else openPalette();
    } else if (e.key === 'Escape') {
      if (appState.paletteOpen) closePalette();
      if (mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false);
    }
  });

  /* ========================================================================
     Scroll Reveal & Active Navigation Observer
     ======================================================================== */
  var revealEls = document.querySelectorAll('.reveal');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[data-nav]'));
  var trackedSections = ['projects', 'skills', 'education', 'contact']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    trackedSections.forEach(function (sec) { navObserver.observe(sec); });
  }

  /* Initial Hydrate */
  applyLanguage(appState.lang);
})();
