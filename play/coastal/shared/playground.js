/* Coastal Playground — shared progress, daily challenges & achievements.
   Served next to the four games so every page uses the same origin storage. */
(function () {
  'use strict';

  var GAME_ORDER = ['pool', 'atoll', 'coast', 'bike', 'kite'];
  var GAMES = {
    pool: {
      id: 'pool', name: 'Pool Pals', cn: '泳池篮球', tag: '01 · POOL HOOPS',
      path: '../poolpals/index.html', saveKey: 'poolpals-hoops-progress-v1', levels: 3,
      accent: '#3ba9dd', deep: '#0b4d74', soft: '#d9f4ff',
      blurb: '夜间泳池、浮标与漂移篮筐。操控玩具，把球送进网里。'
    },
    atoll: {
      id: 'atoll', name: 'Atoll Jelly', cn: '环礁果冻', tag: '02 · LAGOON SIM',
      path: '../atoll/index.html', saveKey: 'atoll-jelly-progress-v1', levels: 3,
      accent: '#12a2a6', deep: '#083c44', soft: '#d8f6f3',
      blurb: '拖动岛体改变泻湖，喂鱼、塑形，再让水上飞机落下来。'
    },
    coast: {
      id: 'coast', name: 'Pelican Ride', cn: '海岸骑行', tag: '03 · COAST RIDE',
      path: '../pelican-ride/index.html', saveKey: 'pelican-coast-progress-v1', levels: 3,
      accent: '#e2604a', deep: '#633025', soft: '#ffe6d9',
      blurb: '沿着手绘海岸慢骑，换车道捡贝壳，把每一段暮色骑完。'
    },
    bike: {
      id: 'bike', name: 'Pelican Bike', cn: '单车计时', tag: '04 · TIME TRIAL',
      path: '../pelican-bike/index.html', saveKey: 'pelican-bike-progress-v1', levels: 3,
      accent: '#d99a3c', deep: '#5a3a18', soft: '#fff0d6',
      blurb: '穿过起点、检查点与终点门，在海岸线上刷新自己的计时。'
    },
    kite: {
      id: 'kite', name: 'Sand Kite', cn: '沙滩风筝', tag: '05 · BEACH KITE',
      path: '#kite', saveKey: 'coastal-kite-v1', levels: 0,
      accent: '#6f8fd8', deep: '#2e3f74', soft: '#e6ecff',
      blurb: '在风筝滩借海风放线，接住漂过的彩带。没有失败，只有今天飞得多高。'
    }
  };

  var DAILY = {
    pool: { title: '泳池热身', label: '单局得分达到 8 分', target: 8, unit: '分' },
    atoll: { title: '泻湖投喂', label: '单局喂鱼达到 8 条', target: 8, unit: '条' },
    coast: { title: '拾贝散步', label: '单局拾取 3 枚贝壳', target: 3, unit: '枚' },
    bike: { title: '海风冲刺', label: '完成一次计时赛', target: 1, unit: '次' },
    kite: { title: '借风一程', label: '单次飞行接到 6 条彩带', target: 6, unit: '条' }
  };

  var STATE_KEY = 'coastal-playground-v1';
  var KITE_KEY = 'coastal-kite-v1';
  var ACHIEVEMENTS = [
    { id: 'first-splash', code: '01', title: '第一颗水花', desc: '完成任意泳池关卡',
      test: function (c) { return c.progress.pool.cleared > 0; } },
    { id: 'lagoon-keeper', code: '02', title: '泻湖守护者', desc: '完成任意泻湖关卡',
      test: function (c) { return c.progress.atoll.cleared > 0; } },
    { id: 'shell-runner', code: '03', title: '拾贝人', desc: '完成任意海岸关卡',
      test: function (c) { return c.progress.coast.cleared > 0; } },
    { id: 'finish-line', code: '04', title: '冲线', desc: '完成任意计时赛',
      test: function (c) { return c.progress.bike.cleared > 0; } },
    { id: 'star-nine', code: '05', title: '星光九枚', desc: '四项目累计获得 9 颗星',
      test: function (c) { return c.totalStars >= 9; } },
    { id: 'daily-sweep', code: '06', title: '今日全勤', desc: '单日完成五项每日挑战',
      test: function (c) { return c.dailyDone >= GAME_ORDER.length; } },
    { id: 'kite-first', code: '07', title: '借风的人', desc: '在风筝滩完成一次飞行',
      test: function (c) { return c.stats.kiteRuns > 0; } }
  ];

  function clamp(n, a, b) { return n < a ? a : (n > b ? b : n); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function dateLabel() {
    var d = new Date();
    return pad(d.getMonth() + 1) + '.' + pad(d.getDate());
  }

  function blankState() {
    return {
      v: 1,
      stats: { plays: 0, clears: 0, fish: 0, shells: 0, hoops: 0, races: 0, ribbons: 0, kiteRuns: 0 },
      daily: { date: '', values: {}, done: {} },
      achievements: {}
    };
  }

  function loadState() {
    var base = blankState();
    try {
      var raw = JSON.parse(window.localStorage.getItem(STATE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        if (raw.stats) {
          for (var k in base.stats) {
            if (Object.prototype.hasOwnProperty.call(raw.stats, k)) {
              base.stats[k] = Math.max(0, parseInt(raw.stats[k], 10) || 0);
            }
          }
        }
        if (raw.daily && typeof raw.daily === 'object') {
          base.daily.date = raw.daily.date || '';
          base.daily.values = raw.daily.values || {};
          base.daily.done = raw.daily.done || {};
        }
        if (raw.achievements && typeof raw.achievements === 'object') {
          base.achievements = raw.achievements;
        }
      }
    } catch (e) {}
    ensureDaily(base);
    return base;
  }

  function ensureDaily(s) {
    var today = dateKey();
    if (s.daily.date !== today) {
      s.daily.date = today;
      s.daily.values = {};
      s.daily.done = {};
    }
    GAME_ORDER.forEach(function (g) {
      if (typeof s.daily.values[g] !== 'number') s.daily.values[g] = 0;
      s.daily.done[g] = !!s.daily.done[g] || s.daily.values[g] >= DAILY[g].target;
    });
    return s;
  }

  function saveState(s) {
    try { window.localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function readProgress(game) {
    var g = GAMES[game];
    var levels = [];
    var raw = null;
    try { raw = JSON.parse(window.localStorage.getItem(g.saveKey) || 'null'); } catch (e) {}
    for (var i = 0; i < g.levels; i += 1) {
      var s = (raw && raw.levels && raw.levels[i]) || {};
      var best;
      if (game === 'bike') {
        var t = parseFloat(s.best);
        best = isFinite(t) && t > 0 ? t : null;
      } else {
        best = Math.max(0, parseInt(s.best, 10) || 0);
      }
      var stars = clamp(parseInt(s.stars, 10) || 0, 0, 3);
      var cleared = !!s.cleared;
      if (cleared && stars === 0) stars = 1;
      levels.push({ best: best, cleared: cleared, stars: stars });
    }
    return levels;
  }

  function formatTime(t) {
    if (!isFinite(t) || t <= 0) return '--';
    var m = Math.floor(t / 60);
    var s = t - m * 60;
    return pad(m) + ':' + (s < 10 ? '0' : '') + s.toFixed(1);
  }

  function bestText(game, best) {
    if (game === 'bike') return best ? 'BEST ' + formatTime(best) : 'BEST --';
    if (game === 'kite') return best ? 'BEST ' + best : 'BEST --';
    return 'BEST ' + (best || 0);
  }

  function readKiteBest() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(KITE_KEY) || 'null');
      var n = raw && parseFloat(raw.best);
      return isFinite(n) && n > 0 ? n : 0;
    } catch (e) { return 0; }
  }

  function summary() {
    var cards = [];
    var totalStars = 0;
    var clearedLevels = 0;
    GAME_ORDER.forEach(function (id) {
      var g = GAMES[id];
      var levels = readProgress(id);
      var stars = 0;
      var cleared = 0;
      var best = id === 'bike' ? null : (id === 'kite' ? readKiteBest() : 0);
      levels.forEach(function (l) {
        stars += l.stars;
        if (l.cleared) cleared += 1;
        if (id === 'bike') {
          if (l.best && (best === null || l.best < best)) best = l.best;
        } else if (id !== 'kite' && l.best > best) {
          best = l.best;
        }
      });
      totalStars += stars;
      clearedLevels += cleared;
      cards.push({
        id: id, name: g.name, cn: g.cn, tag: g.tag, path: g.path,
        accent: g.accent, deep: g.deep, soft: g.soft, blurb: g.blurb,
        levels: levels, levelCount: g.levels, stars: stars, maxStars: g.levels * 3,
        cleared: cleared, best: best, bestText: bestText(id, best),
        kind: g.levels > 0 ? 'game' : 'beach'
      });
    });
    return {
      cards: cards, totalStars: totalStars, maxStars: 36,
      clearedLevels: clearedLevels, totalLevels: 12,
      date: dateKey(), dateLabel: dateLabel()
    };
  }

  function countDailyDone(s) {
    var n = 0;
    GAME_ORDER.forEach(function (g) { if (s.daily.done[g]) n += 1; });
    return n;
  }

  function dailyRows() {
    var s = ensureDaily(loadState());
    return GAME_ORDER.map(function (id) {
      var d = DAILY[id];
      var value = Math.min(d.target, s.daily.values[id] || 0);
      return {
        id: id, name: GAMES[id].name, cn: GAMES[id].cn, accent: GAMES[id].accent,
        title: d.title, label: d.label, target: d.target, unit: d.unit,
        value: value, done: !!s.daily.done[id], pct: Math.round(value / d.target * 100)
      };
    });
  }

  function achievementList() {
    evaluateAchievements();
    var s = ensureDaily(loadState());
    var sum = summary();
    var prog = {};
    sum.cards.forEach(function (c) {
      prog[c.id] = { cleared: c.cleared, stars: c.stars };
    });
    var ctx = {
      progress: prog, totalStars: sum.totalStars,
      clearedLevels: sum.clearedLevels, dailyDone: countDailyDone(s), stats: s.stats
    };
    return ACHIEVEMENTS.map(function (a) {
      return {
        id: a.id, code: a.code, title: a.title, desc: a.desc,
        unlocked: !!s.achievements[a.id], test: a.test, ctx: ctx
      };
    });
  }

  function evaluateAchievements() {
    var s = ensureDaily(loadState());
    var sum = summary();
    var prog = {};
    sum.cards.forEach(function (c) { prog[c.id] = { cleared: c.cleared, stars: c.stars }; });
    var ctx = { progress: prog, totalStars: sum.totalStars, clearedLevels: sum.clearedLevels, dailyDone: countDailyDone(s), stats: s.stats };
    var newly = [];
    ACHIEVEMENTS.forEach(function (a) {
      if (!s.achievements[a.id]) {
        var ok = false;
        try { ok = !!a.test(ctx); } catch (e) {}
        if (ok) {
          s.achievements[a.id] = new Date().toISOString();
          newly.push(a.id);
        }
      }
    });
    saveState(s);
    return newly;
  }

  function report(game, payload) {
    if (!GAMES[game]) return null;
    var p = payload || {};
    var s = ensureDaily(loadState());
    s.stats.plays += 1;
    if (p.cleared) s.stats.clears += 1;
    s.stats.fish += Math.max(0, p.fish || 0);
    s.stats.shells += Math.max(0, p.shells || 0);
    s.stats.hoops += Math.max(0, p.hoops || 0);
    s.stats.races += Math.max(0, p.races || 0);
    if (game === 'kite') {
      s.stats.ribbons += Math.max(0, p.ribbons || 0);
      s.stats.kiteRuns += 1;
      var kb = Math.max(0, Number(p.best) || 0);
      if (kb > readKiteBest()) {
        try { window.localStorage.setItem(KITE_KEY, JSON.stringify({ best: kb, date: dateKey() })); } catch (e) {}
      }
    }
    var val = Math.max(0, Number(p.daily) || 0);
    if (val > (s.daily.values[game] || 0)) s.daily.values[game] = val;
    if ((s.daily.values[game] || 0) >= DAILY[game].target) s.daily.done[game] = true;
    saveState(s);
    var newly = evaluateAchievements();
    return {
      dailyDone: !!s.daily.done[game],
      dailyValue: Math.min(DAILY[game].target, s.daily.values[game] || 0),
      dailyTarget: DAILY[game].target,
      best: readKiteBest(),
      achievements: newly
    };
  }

  function resetState() {
    try { window.localStorage.removeItem(STATE_KEY); } catch (e) {}
    return loadState();
  }

  window.CoastalPlayground = {
    GAMES: GAMES, GAME_ORDER: GAME_ORDER, DAILY: DAILY, ACHIEVEMENTS: ACHIEVEMENTS,
    STATE_KEY: STATE_KEY, KITE_KEY: KITE_KEY,
    dateKey: dateKey, dateLabel: dateLabel, formatTime: formatTime,
    readProgress: readProgress, readKiteBest: readKiteBest, summary: summary, dailyRows: dailyRows,
    achievementList: achievementList, report: report, resetState: resetState,
    loadState: loadState, saveState: saveState
  };
})();
