(function (global) {
  'use strict';

  function hashCity(name) {
    var h = 0;
    for (var i = 0; i < name.length; i += 1) {
      h = (h * 31 + name.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function resolveWeatherFixture(query, fixtures) {
    var raw = (query || '').trim();
    if (!raw) return fixtures.jerusalem;
    var key = raw.toLowerCase();
    if (fixtures[key]) return fixtures[key];

    var h = hashCity(key);
    var temps = [14.2, 16.9, 19.5, 22.4, 24.8, 9.7, 27.1];
    var hums = [42, 51, 58, 66, 73, 47, 62];
    var winds = [2.4, 3.1, 4.5, 5.8, 1.9, 6.3, 3.8];
    var conds = [
      { main: 'Clear', en: 'Clear Sky · Simulated Fixture', ar: 'سماء صافية · محاكاة محلية' },
      { main: 'Clouds', en: 'Partly Cloudy · Simulated Fixture', ar: 'غائم جزئياً · محاكاة محلية' },
      { main: 'Breeze', en: 'Light Breeze · Simulated Fixture', ar: 'نسيم خفيف · محاكاة محلية' }
    ];
    var cond = conds[h % conds.length];
    return {
      city: raw.replace(/\b\w/g, function (c) { return c.toUpperCase(); }),
      country: 'SIM',
      temp: temps[h % temps.length],
      feelsLike: +(temps[h % temps.length] - 0.6).toFixed(1),
      humidity: hums[h % hums.length],
      wind: winds[h % winds.length],
      conditionEn: cond.en,
      conditionAr: cond.ar,
      weatherMain: cond.main,
      isCustomFixture: true
    };
  }

  function createWeatherController(options) {
    var fixtures = options.fixtures;
    var state = {
      currentCity: 'Jerusalem',
      currentData: fixtures.jerusalem,
      favorites: ['Jerusalem', 'Haifa'],
      isFetching: false,
      lastStlTrace: 'std::find_if -> match("Jerusalem")',
      lang: options.lang || 'en'
    };
    var activeTimerIds = [];

    function clearTimers() {
      while (activeTimerIds.length) {
        clearTimeout(activeTimerIds.pop());
      }
    }

    function prefersReducedMotion() {
      return typeof global.matchMedia === 'function' &&
        global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function buildJsonPayload(data) {
      return JSON.stringify({
        source: 'Simulated OpenWeatherMap Fixture',
        city: data.city,
        sys: { country: data.country },
        main: {
          temp: data.temp,
          feels_like: data.feelsLike,
          humidity: data.humidity
        },
        wind: { speed: data.wind },
        weather: [{ main: data.weatherMain }]
      }, null, 2);
    }

    function isFavorited(cityName) {
      var target = cityName.toLowerCase();
      return state.favorites.some(function (item) {
        return item.toLowerCase() === target;
      });
    }

    function toggleFavorite(cityName) {
      var target = cityName.toLowerCase();
      var idx = state.favorites.findIndex(function (item) {
        return item.toLowerCase() === target;
      });
      if (idx !== -1) {
        var removed = state.favorites[idx];
        state.favorites = state.favorites.filter(function (item) {
          return item.toLowerCase() !== target;
        });
        state.lastStlTrace = 'std::remove_if -> erased("' + removed + '")';
      } else {
        state.favorites.push(cityName);
        state.lastStlTrace = 'std::find_if -> end() | push_back("' + cityName + '")';
      }
      return getSnapshot();
    }

    function selectFavorite(cityName) {
      state.lastStlTrace = 'std::find_if -> match("' + cityName + '")';
      return fetchCity(cityName);
    }

    function fetchCity(cityQuery, onUpdate) {
      clearTimers();
      var nextData = resolveWeatherFixture(cityQuery, fixtures);
      var exists = isFavorited(nextData.city);
      state.lastStlTrace = exists
        ? 'std::find_if -> match("' + nextData.city + '")'
        : 'std::find_if -> not_found("' + nextData.city + '")';

      if (prefersReducedMotion()) {
        state.isFetching = false;
        state.currentCity = nextData.city;
        state.currentData = nextData;
        if (onUpdate) onUpdate(getSnapshot(), 'IDLE · UI Frame Ready', 'stl');
        return getSnapshot();
      }

      state.isFetching = true;
      if (onUpdate) onUpdate(getSnapshot(), 'std::thread -> cpp-httplib GET /weather', 'worker');

      activeTimerIds.push(setTimeout(function () {
        if (onUpdate) onUpdate(getSnapshot(), 'nlohmann::json::parse(res->body)', 'json');
      }, 150));

      activeTimerIds.push(setTimeout(function () {
        state.isFetching = false;
        state.currentCity = nextData.city;
        state.currentData = nextData;
        if (onUpdate) onUpdate(getSnapshot(), 'IDLE · ImGui Frame Updated (60 FPS)', 'ui');
      }, 320));

      return getSnapshot();
    }

    function getSnapshot() {
      return {
        currentCity: state.currentCity,
        currentData: state.currentData,
        favorites: state.favorites.slice(),
        isFavorited: isFavorited(state.currentCity),
        isFetching: state.isFetching,
        lastStlTrace: state.lastStlTrace,
        jsonPayload: buildJsonPayload(state.currentData)
      };
    }

    function destroy() {
      clearTimers();
    }

    return {
      fetchCity: fetchCity,
      toggleFavorite: toggleFavorite,
      selectFavorite: selectFavorite,
      getSnapshot: getSnapshot,
      setLang: function (lang) { state.lang = lang; },
      destroy: destroy
    };
  }

  /* ========================================================================
     Digger Game Engine (Board.txt parser + Guard Manhattan Greedy AI)
     ======================================================================== */
  var DELTAS = {
    up: { dx: 0, dy: -1, label: 'Up' },
    down: { dx: 0, dy: 1, label: 'Down' },
    left: { dx: -1, dy: 0, label: 'Left' },
    right: { dx: 1, dy: 0, label: 'Right' },
    wait: { dx: 0, dy: 0, label: 'Wait' }
  };

  function createDiggerEngine(levels) {
    var currentLevelIdx = 0;
    var state = null;

    function loadLevel(idx) {
      currentLevelIdx = idx;
      var def = levels[idx] || levels[0];
      var grid = [];
      var digger = { x: 1, y: 1 };
      var guard = { x: 9, y: 3 };
      var gems = 0;

      for (var y = 0; y < def.rows.length; y += 1) {
        var rowChars = def.rows[y].split('');
        for (var x = 0; x < rowChars.length; x += 1) {
          var ch = rowChars[x];
          if (ch === 'D') {
            digger = { x: x, y: y };
            rowChars[x] = '.';
          } else if (ch === 'G') {
            guard = { x: x, y: y };
            rowChars[x] = '.';
          } else if (ch === '*') {
            gems += 1;
          }
        }
        grid.push(rowChars);
      }

      state = {
        levelIdx: currentLevelIdx,
        levelName: def.name,
        rawTxt: def.rows.join('\n') + '\n# StoneAllowance=' + def.stones,
        grid: grid,
        rows: grid.length,
        cols: grid[0].length,
        digger: { x: digger.x, y: digger.y },
        guard: { x: guard.x, y: guard.y },
        spawnDigger: { x: digger.x, y: digger.y },
        spawnGuard: { x: guard.x, y: guard.y },
        score: 0,
        lives: 3,
        stones: def.stones,
        gems: gems,
        status: 'playing',
        trace: 'Guard AI: Ready · Manhattan(|dx|, |dy|)'
      };
      return getState();
    }

    function isGuardPassable(x, y) {
      if (y < 0 || y >= state.rows || x < 0 || x >= state.cols) return false;
      var cell = state.grid[y][x];
      return cell !== '#' && cell !== '@';
    }

    function stepGuard() {
      var dx = state.digger.x - state.guard.x;
      var dy = state.digger.y - state.guard.y;
      var absX = Math.abs(dx);
      var absY = Math.abs(dy);

      var stepX = dx === 0 ? 0 : (dx > 0 ? 1 : -1);
      var stepY = dy === 0 ? 0 : (dy > 0 ? 1 : -1);

      var primary = absX >= absY
        ? { dx: stepX, dy: 0, axis: stepX > 0 ? 'Right' : 'Left', rule: '|dx|=' + absX + ' >= |dy|=' + absY }
        : { dx: 0, dy: stepY, axis: stepY > 0 ? 'Down' : 'Up', rule: '|dy|=' + absY + ' > |dx|=' + absX };

      var secondary = absX >= absY
        ? { dx: 0, dy: stepY, axis: stepY > 0 ? 'Down' : 'Up' }
        : { dx: stepX, dy: 0, axis: stepX > 0 ? 'Right' : 'Left' };

      if ((primary.dx !== 0 || primary.dy !== 0) && isGuardPassable(state.guard.x + primary.dx, state.guard.y + primary.dy)) {
        state.guard.x += primary.dx;
        state.guard.y += primary.dy;
        state.trace = 'Guard: ' + primary.rule + ' -> Step ' + primary.axis;
        return;
      }

      if ((secondary.dx !== 0 || secondary.dy !== 0) && isGuardPassable(state.guard.x + secondary.dx, state.guard.y + secondary.dy)) {
        state.guard.x += secondary.dx;
        state.guard.y += secondary.dy;
        state.trace = 'Guard: Primary blocked -> Fallback ' + secondary.axis + ' (|dx|=' + absX + ', |dy|=' + absY + ')';
        return;
      }

      state.trace = 'Guard: Cornered by obstacle (#/@) · Hold position';
    }

    function checkCollision() {
      if (state.digger.x === state.guard.x && state.digger.y === state.guard.y) {
        state.lives -= 1;
        if (state.lives <= 0) {
          state.status = 'gameover';
          state.trace = 'Game Over · Out of lives (Press Reset to replay)';
        } else {
          state.digger = { x: state.spawnDigger.x, y: state.spawnDigger.y };
          state.guard = { x: state.spawnGuard.x, y: state.spawnGuard.y };
          state.trace = 'Caught by Guard! Entities reset · Score (' + state.score + ') & board preserved';
        }
        return true;
      }
      return false;
    }

    function move(direction) {
      if (state.status !== 'playing') return getState();
      var delta = DELTAS[direction];
      if (!delta) return getState();

      if (direction !== 'wait') {
        var nx = state.digger.x + delta.dx;
        var ny = state.digger.y + delta.dy;
        if (ny < 0 || ny >= state.rows || nx < 0 || nx >= state.cols) {
          state.trace = 'Digger: Out of bounds';
          return getState();
        }
        var target = state.grid[ny][nx];
        if (target === '#') {
          state.trace = 'Digger: Blocked by wall (#)';
          return getState();
        }
        if (target === '@') {
          if (state.stones <= 0) {
            state.trace = 'Digger: Stone allowance exhausted (@)';
            return getState();
          }
          state.stones -= 1;
          state.score += 5;
          state.grid[ny][nx] = '.';
        } else if (target === '*') {
          state.gems -= 1;
          state.score += 25;
          state.grid[ny][nx] = '.';
        }

        state.digger.x = nx;
        state.digger.y = ny;

        if (state.gems === 0) {
          state.status = 'won';
          state.trace = 'Stage Cleared! Final Score: ' + state.score;
          return getState();
        }
      }

      if (!checkCollision()) {
        stepGuard();
        checkCollision();
      }
      return getState();
    }

    function getState() {
      return {
        levelIdx: state.levelIdx,
        levelName: state.levelName,
        rawTxt: state.rawTxt,
        grid: state.grid.map(function (r) { return r.slice(); }),
        rows: state.rows,
        cols: state.cols,
        digger: { x: state.digger.x, y: state.digger.y },
        guard: { x: state.guard.x, y: state.guard.y },
        score: state.score,
        lives: state.lives,
        stones: state.stones,
        gems: state.gems,
        status: state.status,
        trace: state.trace
      };
    }

    loadLevel(0);

    return {
      loadLevel: loadLevel,
      reset: function () { return loadLevel(currentLevelIdx); },
      move: move,
      getState: getState
    };
  }

  var api = {
    resolveWeatherFixture: resolveWeatherFixture,
    createWeatherController: createWeatherController,
    createDiggerEngine: createDiggerEngine
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    global.PORTFOLIO_DEMOS = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
