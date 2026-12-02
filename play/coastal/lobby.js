/* Coastal Playground — walkable island lobby. */
(function () {
  'use strict';

  var CP = window.CoastalPlayground;
  var Art = window.IslandArt;
  var WORLD = Art ? Art.WORLD : { w: 1000, h: 1080 };

  var canvas = document.getElementById('islandCanvas');
  var ctx = canvas.getContext('2d');
  var spotsEl = document.getElementById('spots');
  var statsRail = document.getElementById('statsRail');
  var nearPrompt = document.getElementById('nearPrompt');
  var nearKicker = document.getElementById('nearKicker');
  var nearTitle = document.getElementById('nearTitle');
  var nearMeta = document.getElementById('nearMeta');
  var nearGo = document.getElementById('nearGo');
  var dockDaily = document.getElementById('dockDaily');
  var dockAch = document.getElementById('dockAch');
  var clockChip = document.getElementById('clockChip');
  var clockPhase = document.getElementById('clockPhase');
  var clockTime = document.getElementById('clockTime');
  var weatherChip = document.getElementById('weatherChip');
  var weatherName = document.getElementById('weatherName');
  var weatherMark = document.getElementById('weatherMark');
  var toastEl = document.getElementById('toast');
  var sheetModal = document.getElementById('panelModal');
  var sheetBody = document.getElementById('sheetBody');
  var sheetTitle = document.getElementById('sheetTitle');
  var sheetKicker = document.getElementById('sheetKicker');
  var sheetClose = document.getElementById('sheetClose');

  var WEATHERS = [
    { key: 'clear', name: '晴', cls: 'w-clear' },
    { key: 'breeze', name: '微风', cls: 'w-breeze' },
    { key: 'rain', name: '阵雨', cls: 'w-rain' },
    { key: 'fog', name: '海雾', cls: 'w-fog' }
  ];

  var SPOTS = [
    { id: 'pool', kind: 'game', label: '泳池', name: 'Pool Pals', x: 290, y: 320, accent: '#3ba9dd', deep: '#0b4d74', soft: '#d9f4ff' },
    { id: 'atoll', kind: 'game', label: '环礁', name: 'Atoll Jelly', x: 720, y: 320, accent: '#12a2a6', deep: '#083c44', soft: '#d8f6f3' },
    { id: 'bike', kind: 'game', label: '单车', name: 'Pelican Bike', x: 250, y: 710, accent: '#d99a3c', deep: '#5a3a18', soft: '#fff0d6' },
    { id: 'coast', kind: 'game', label: '海岸', name: 'Pelican Ride', x: 760, y: 710, accent: '#e2604a', deep: '#633025', soft: '#ffe6d9' },
    { id: 'kite', kind: 'kite', label: '风筝滩', name: '沙滩风筝', x: 500, y: 880, accent: '#6f8fd8', deep: '#2e3f74', soft: '#e6ecff' },
    { id: 'daily', kind: 'daily', label: '潮汐板', name: '今日潮汐板', x: 500, y: 400, accent: '#e2604a', deep: '#7a3025', soft: '#ffe9df' },
    { id: 'ach', kind: 'ach', label: '石阵', name: '成就石阵', x: 500, y: 630, accent: '#dfab38', deep: '#6e4b10', soft: '#fff2cf' }
  ];

  var ICONS = {
    pool: '<circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 12h14M12 5v14" stroke="currentColor" stroke-width="1.3" opacity=".55"/>',
    atoll: '<path d="M5 18c3.4-6 7.6-9 13-9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M16 4c3.7 1.4 5.5 4.2 5.5 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="8" cy="17.5" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    bike: '<circle cx="8" cy="15" r="4.2" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="15" r="4.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 15l3.2-6h4.4L17 15M11 9h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
    coast: '<path d="M9.5 20h5V9h-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 9h8M10.5 6h3l1.5 3h-6z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M4 20h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
    kite: '<path d="M12 3l6 6-6 7-6-7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 3v13M6 9h12M12 16c-1 2.4-.2 4 2 5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>',
    daily: '<path d="M12 4c4.5 0 7.5 3.2 7.5 7.4 0 3.8-3.1 6.4-7.5 6.4S4.5 15.2 4.5 11.4C4.5 7.2 7.5 4 12 4Z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 18.2V4.6M8 17l1.8-11M16 17l-1.8-11" fill="none" stroke="currentColor" stroke-width="1.1"/>',
    ach: '<path d="M8 20l-1-9 2-6h6l2 6-1 9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.5 11h5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>'
  };

  var view = { w: 0, h: 0, fit: 0.5, ox: 0, oy: 0, dpr: 1 };
  var staticCanvas = null;
  var staticScale = 0;
  var state = {
    minutes: 9 * 60 + 20,
    weather: 1,
    weatherTimer: 0,
    t: 0,
    last: 0,
    lastMinute: -1,
    modal: null,
    kite: false,
    dragging: false,
    pending: null,
    near: null,
    paused: false,
    player: { x: 500, y: 760, tx: 500, ty: 760, dir: 1, moving: false }
  };
  var status = { sum: null, dailies: [], achs: [], dailyDone: 0, achDone: 0 };
  var keys = {};
  var running = false;
  var rafId = 0;
  var toastTimer = 0;
  var lastFocus = null;
  var stars = [];

  function clamp(n, a, b) { return n < a ? a : (n > b ? b : n); }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function timeLabel(min) {
    var m = ((min % 1440) + 1440) % 1440;
    return pad(Math.floor(m / 60)) + ':' + pad(Math.floor(m % 60));
  }
  function phaseLabel(min) {
    var h = (((min % 1440) + 1440) % 1440) / 60;
    if (h < 5) return '夜色';
    if (h < 8) return '晨光';
    if (h < 11) return '上午';
    if (h < 15) return '正午';
    if (h < 18) return '午后';
    if (h < 20) return '暮色';
    return '夜色';
  }
  function spotById(id) {
    for (var i = 0; i < SPOTS.length; i++) if (SPOTS[i].id === id) return SPOTS[i];
    return null;
  }
  function gameMeta(id) {
    if (!status.sum) return null;
    for (var i = 0; i < status.sum.cards.length; i++) {
      if (status.sum.cards[i].id === id) return status.sum.cards[i];
    }
    return null;
  }
  function dailyMeta(id) {
    for (var i = 0; i < status.dailies.length; i++) if (status.dailies[i].id === id) return status.dailies[i];
    return null;
  }

  /* ---------------- status ---------------- */
  function refreshStatus() {
    if (!CP) return;
    var sum = CP.summary();
    var dailies = CP.dailyRows();
    var achs = CP.achievementList();
    var dailyDone = 0;
    var achDone = 0;
    dailies.forEach(function (d) { if (d.done) dailyDone += 1; });
    achs.forEach(function (a) { if (a.unlocked) achDone += 1; });
    status = { sum: sum, dailies: dailies, achs: achs, dailyDone: dailyDone, achDone: achDone };
    updateStatsRail();
    updateSpotMeta();
    if (dockDaily) dockDaily.textContent = dailyDone + '/' + dailies.length;
    if (dockAch) dockAch.textContent = achDone + '/' + achs.length;
    if (state.modal) renderPanel(state.modal);
    updateNearPrompt();
  }

  function updateStatsRail() {
    if (!statsRail || !status.sum) return;
    var sum = status.sum;
    function row(label, value, max, cls) {
      var pct = max ? clamp(Math.round(value / max * 100), 0, 100) : 0;
      return '<div class="rail-row ' + (cls || '') + '"><span>' + label + ' <b>' + value + '/' + max + '</b></span><i><u style="width:' + pct + '%"></u></i></div>';
    }
    statsRail.innerHTML =
      '<div class="rail-date"><span>LOCAL SAVE</span><b>' + sum.dateLabel + '</b></div>' +
      row('STARS', sum.totalStars, sum.maxStars) +
      row('LEVELS', sum.clearedLevels, sum.totalLevels) +
      row('ACH', status.achDone, status.achs.length, 'is-gold') +
      row('DAILY', status.dailyDone, status.dailies.length, 'is-coral');
  }

  function updateSpotMeta() {
    SPOTS.forEach(function (s) {
      var el = spotsEl.querySelector('[data-spot="' + s.id + '"]');
      if (!el) return;
      var meta = el.querySelector('.spot-label em');
      if (!meta) return;
      var text = '';
      if (s.kind === 'game') {
        var c = gameMeta(s.id);
        var d = dailyMeta(s.id);
        if (c) text = '★' + c.stars + '/' + c.maxStars + ' · ' + c.cleared + '/' + c.levelCount + '关';
        el.classList.toggle('is-done', !!(d && d.done));
      } else if (s.kind === 'kite') {
        var k = gameMeta('kite');
        var kd = dailyMeta('kite');
        if (k) text = k.best ? 'BEST ' + k.best : '新玩法';
        if (kd && kd.done) text += ' · 今日✓';
        el.classList.toggle('is-done', !!(kd && kd.done));
      } else if (s.kind === 'daily') {
        text = status.dailyDone + '/' + status.dailies.length + ' 完成';
        el.classList.toggle('is-done', status.dailyDone === status.dailies.length);
      } else {
        text = status.achDone + '/' + status.achs.length + ' 点亮';
        el.classList.toggle('is-done', status.achDone === status.achs.length);
      }
      meta.textContent = text;
    });
  }

  /* ---------------- spots ---------------- */
  function buildSpots() {
    spotsEl.innerHTML = SPOTS.map(function (s) {
      return '<button class="spot' + (s.kind === 'game' || s.kind === 'kite' ? '' : ' is-marker') + '" type="button" data-spot="' + s.id + '" ' +
        'aria-label="' + s.label + '" style="--accent:' + s.accent + ';--deep:' + s.deep + ';--soft:' + s.soft + '">' +
        '<span class="spot-pin"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' + (ICONS[s.id] || ICONS.ach) + '</svg></span>' +
        '<span class="spot-label"><b>' + s.label + '</b><em>--</em></span>' +
        '</button>';
    }).join('');
    spotsEl.querySelectorAll('.spot').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        onSpotClick(btn.getAttribute('data-spot'));
      });
    });
    updateSpotPositions();
  }

  function updateSpotPositions() {
    SPOTS.forEach(function (s) {
      var el = spotsEl.querySelector('[data-spot="' + s.id + '"]');
      if (!el) return;
      el.style.left = (view.ox + s.x * view.fit) + 'px';
      el.style.top = (view.oy + s.y * view.fit) + 'px';
    });
  }

  function onSpotClick(id) {
    if (state.kite) return;
    var s = spotById(id);
    if (!s) return;
    if (state.modal) closePanel();
    if (state.near && state.near.id === id && dist(state.player.x, state.player.y, s.x, s.y) < 120) {
      enterSpot(id);
      return;
    }
    walkTo(s);
    toast('正在走向 ' + s.label);
  }

  function walkTo(s) {
    if (!s) return;
    var ty = s.y + 76;
    if (s.id === 'kite') ty = s.y - 66;
    if (s.kind === 'daily' || s.kind === 'ach') ty = s.y + 74;
    var pt = clampToIsland(s.x, ty);
    state.player.tx = pt.x;
    state.player.ty = pt.y;
    state.pending = s.id;
  }

  function enterSpot(id) {
    var s = spotById(id);
    if (!s) return;
    if (s.kind === 'game') {
      var path = (CP && CP.GAMES[id] && CP.GAMES[id].path) || ({
        pool: '../poolpals/index.html',
        atoll: '../atoll/index.html',
        coast: '../pelican-ride/index.html',
        bike: '../pelican-bike/index.html'
      })[id];
      if (path) window.location.href = path;
      return;
    }
    if (s.kind === 'kite') { openKite(); return; }
    openPanel(s.kind);
  }

  /* ---------------- near prompt ---------------- */
  function updateNearPrompt() {
    if (!nearPrompt) return;
    var s = state.near;
    if (!s || state.modal || state.kite) {
      nearPrompt.hidden = true;
      return;
    }
    nearPrompt.hidden = false;
    nearPrompt.setAttribute('data-spot', s.id);
    if (s.kind === 'game') {
      var c = gameMeta(s.id);
      nearKicker.textContent = '可以进入 · ' + (c ? c.tag : '');
      nearTitle.textContent = s.name;
      nearMeta.textContent = c ? (c.cleared + '/' + c.levelCount + ' 关 · ★ ' + c.stars + '/' + c.maxStars + ' · ' + c.bestText) : '三段关卡';
      nearGo.textContent = '进入';
    } else if (s.kind === 'kite') {
      var k = gameMeta('kite');
      var kd = dailyMeta('kite');
      nearKicker.textContent = '沙滩轻玩法';
      nearTitle.textContent = '沙滩风筝';
      nearMeta.textContent = (k && k.best ? 'BEST ' + k.best + ' · ' : '') + '今日 ' + (kd ? kd.value : 0) + '/' + (kd ? kd.target : 6) + ' 条';
      nearGo.textContent = '放风筝';
    } else if (s.kind === 'daily') {
      nearKicker.textContent = '岛上的实体标记';
      nearTitle.textContent = '今日潮汐板';
      nearMeta.textContent = status.dailyDone + '/' + status.dailies.length + ' 项完成';
      nearGo.textContent = '查看';
    } else {
      nearKicker.textContent = '岛上的实体标记';
      nearTitle.textContent = '成就石阵';
      nearMeta.textContent = status.achDone + '/' + status.achs.length + ' 块石头亮着';
      nearGo.textContent = '查看';
    }
  }

  /* ---------------- panels ---------------- */
  function openPanel(kind) {
    if (!CP) return;
    state.modal = kind;
    lastFocus = document.activeElement;
    sheetModal.hidden = false;
    renderPanel(kind);
    if (sheetClose) sheetClose.focus({ preventScroll: true });
  }
  function closePanel() {
    if (!state.modal) return;
    state.modal = null;
    sheetModal.hidden = true;
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function renderPanel(kind) {
    if (!sheetBody || !status.sum) return;
    var sum = status.sum;
    var dailies = status.dailies;
    var achs = status.achs;
    if (kind === 'overview') {
      sheetKicker.textContent = 'ISLAND DIRECTORY';
      sheetTitle.textContent = '岛上目录';
      var cards = sum.cards.map(function (c) {
        var mark = c.id === 'kite' ? '05' : ('0' + (CP.GAME_ORDER.indexOf(c.id) + 1));
        var meta = c.kind === 'beach'
          ? 'BEST ' + (c.best || 0) + ' · 今日 ' + (dailyMeta('kite') ? dailyMeta('kite').value : 0) + '/' + (dailyMeta('kite') ? dailyMeta('kite').target : 6)
          : c.cleared + '/' + c.levelCount + ' 关 · ★ ' + c.stars + '/' + c.maxStars + ' · ' + c.bestText;
        var action = c.kind === 'beach'
          ? '<button class="ov-link" type="button" data-play="kite">放飞</button>'
          : '<a class="ov-link" href="' + c.path + '">直达</a>';
        return '<div class="ov-row">' +
          '<span class="ov-mark" style="--accent:' + c.accent + ';--deep:' + c.deep + ';--soft:' + c.soft + '">' + mark + '</span>' +
          '<div class="ov-main"><b>' + c.cn + '</b><span>' + meta + '</span></div>' +
          '<div class="ov-actions"><button class="ov-btn" type="button" data-walk="' + c.id + '">前往</button>' + action + '</div>' +
          '</div>';
      }).join('');
      sheetBody.innerHTML =
        '<div class="ov-stats">' +
          '<div><span>STARS</span><b>' + sum.totalStars + '/' + sum.maxStars + '</b></div>' +
          '<div><span>LEVELS</span><b>' + sum.clearedLevels + '/' + sum.totalLevels + '</b></div>' +
          '<div><span>ACHIEVEMENTS</span><b>' + status.achDone + '/' + achs.length + '</b></div>' +
          '<div><span>DAILY</span><b>' + status.dailyDone + '/' + dailies.length + '</b></div>' +
        '</div>' +
        '<p class="sheet-lede">四张游戏卡现在变成了岛上的四个地点，沙滩上还有第五处风筝滩。走到地点即可进入；也可以从这里直接前往。</p>' +
        '<div class="ov-list">' + cards + '</div>' +
        '<p class="ov-note"><span>进度保存在同一浏览器的 localStorage。</span><button type="button" id="refreshBtn2">刷新进度</button></p>';
    } else if (kind === 'daily') {
      sheetKicker.textContent = 'TIDE BOARD · DAILY FIVE';
      sheetTitle.textContent = '今日潮汐板';
      var rows = dailies.map(function (d) {
        return '<div class="daily-row2' + (d.done ? ' is-done' : '') + '" style="--accent:' + d.accent + '">' +
          '<span class="daily-dot2" aria-hidden="true"></span>' +
          '<div class="daily-copy2"><b>' + d.name + ' · ' + d.title + '</b><span>' + d.label + (d.done ? ' · 已完成' : '') + '</span></div>' +
          '<div class="daily-bar2" aria-hidden="true"><i style="width:' + d.pct + '%"></i></div>' +
          '<span class="daily-val2">' + (d.done ? 'DONE' : d.value + '/' + d.target + ' ' + d.unit) + '</span>' +
          '</div>';
      }).join('');
      sheetBody.innerHTML =
        '<p class="sheet-lede">潮汐板上的五枚贝壳对应五个地点。按本地日期每天刷新，完成一项就点亮一枚；五项全亮会解锁「今日全勤」。</p>' +
        '<div class="ov-list">' + rows + '</div>' +
        '<p class="ov-note"><span>走近潮汐板可以查看这块实体标记。</span><b>' + status.dailyDone + '/' + dailies.length + '</b></p>';
    } else {
      sheetKicker.textContent = 'STONE CIRCLE · ACHIEVEMENTS';
      sheetTitle.textContent = '成就石阵';
      var achRows = achs.map(function (a) {
        return '<div class="ach-row2' + (a.unlocked ? ' is-on' : '') + '">' +
          '<span class="ach-stone2">' + (a.unlocked ? a.code : '·') + '</span>' +
          '<div class="ach-copy2"><b>' + a.title + '</b><span>' + a.desc + '</span></div>' +
          '<span class="ach-state2">' + (a.unlocked ? '亮着' : '沉睡') + '</span>' +
          '</div>';
      }).join('');
      sheetBody.innerHTML =
        '<p class="sheet-lede">每一块石头对应一个跨项目成就。解锁后，岛上的石阵会亮起一块；走近就能看见。</p>' +
        '<div class="ov-list">' + achRows + '</div>' +
        '<p class="ov-note"><span>成就会在读取进度时自动补算。</span><b>' + status.achDone + '/' + achs.length + '</b></p>';
    }
    sheetBody.scrollTop = 0;
  }

  sheetBody.addEventListener('click', function (e) {
    var walk = e.target.closest('[data-walk]');
    if (walk) {
      var s = spotById(walk.getAttribute('data-walk'));
      closePanel();
      if (s) { walkTo(s); toast('正在走向 ' + s.label); }
      return;
    }
    var play = e.target.closest('[data-play]');
    if (play) { closePanel(); openKite(); return; }
    if (e.target.closest('#refreshBtn2')) {
      refreshStatus();
      renderPanel(state.modal);
      toast('进度已刷新');
    }
  });
  sheetClose.addEventListener('click', closePanel);
  sheetModal.addEventListener('click', function (e) { if (e.target === sheetModal) closePanel(); });

  document.querySelectorAll('[data-panel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (state.kite) return;
      openPanel(btn.getAttribute('data-panel'));
    });
  });

  /* ---------------- clock / weather ---------------- */
  function updateClockChip() {
    if (!clockTime) return;
    clockTime.textContent = timeLabel(state.minutes);
    clockPhase.textContent = phaseLabel(state.minutes);
  }
  function applyWeather(index) {
    state.weather = ((index % WEATHERS.length) + WEATHERS.length) % WEATHERS.length;
    var w = WEATHERS[state.weather];
    weatherName.textContent = w.name;
    weatherMark.className = 'weather-mark ' + w.cls;
  }
  function setWeather(index, announce) {
    applyWeather(index);
    state.weatherTimer = 0;
    if (announce) toast('海风转向 · ' + WEATHERS[state.weather].name);
  }
  clockChip.addEventListener('click', function () {
    state.minutes = (state.minutes + 180) % 1440;
    updateClockChip();
    toast(timeLabel(state.minutes) + ' · ' + phaseLabel(state.minutes));
  });
  weatherChip.addEventListener('click', function () {
    setWeather(state.weather + 1, true);
  });

  /* ---------------- palette ---------------- */
  function mix(a, b, t) {
    return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)];
  }
  function rgb(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
  var KEY = [
    { h: 0, top: [24, 40, 66], sea: [12, 27, 44], tint: [28, 48, 78], alpha: 0.44, night: 1 },
    { h: 5, top: [238, 184, 154], sea: [74, 98, 112], tint: [255, 184, 132], alpha: 0.1, night: 0.42 },
    { h: 7.5, top: [190, 232, 236], sea: [105, 178, 185], tint: [255, 255, 255], alpha: 0, night: 0 },
    { h: 16, top: [190, 232, 236], sea: [105, 178, 185], tint: [255, 255, 255], alpha: 0, night: 0 },
    { h: 18.5, top: [246, 188, 140], sea: [90, 126, 150], tint: [255, 142, 92], alpha: 0.13, night: 0.2 },
    { h: 20.5, top: [42, 62, 94], sea: [16, 33, 54], tint: [30, 50, 84], alpha: 0.4, night: 0.86 },
    { h: 24, top: [24, 40, 66], sea: [12, 27, 44], tint: [28, 48, 78], alpha: 0.44, night: 1 }
  ];
  function palette(min) {
    var h = (((min % 1440) + 1440) % 1440) / 60;
    for (var i = 0; i < KEY.length - 1; i++) {
      if (h >= KEY[i].h && h <= KEY[i + 1].h) {
        var t = (h - KEY[i].h) / (KEY[i + 1].h - KEY[i].h);
        var a = KEY[i], b = KEY[i + 1];
        return {
          top: mix(a.top, b.top, t), sea: mix(a.sea, b.sea, t),
          tint: mix(a.tint, b.tint, t), alpha: a.alpha + (b.alpha - a.alpha) * t,
          night: a.night + (b.night - a.night) * t
        };
      }
    }
    return KEY[0];
  }

  /* ---------------- layout ---------------- */
  function buildStatic() {
    var s = Math.min(1.55, Math.max(1.2, view.dpr));
    if (staticCanvas && staticScale === s) return;
    staticScale = s;
    staticCanvas = document.createElement('canvas');
    staticCanvas.width = Math.round(WORLD.w * s);
    staticCanvas.height = Math.round(WORLD.h * s);
    var g = staticCanvas.getContext('2d');
    g.scale(s, s);
    if (Art) Art.buildStatic(g, SPOTS);
  }

  function resize() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.5 : 2);
    view.w = w; view.h = h; view.dpr = dpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var mobile = w < 680;
    var padX = mobile ? 8 : 30;
    var top = mobile ? 58 : 76;
    var bottom = mobile ? 92 : 102;
    var availW = w - padX * 2;
    var availH = h - top - bottom;
    var fit = Math.min(availW / WORLD.w, availH / WORLD.h);
    view.fit = Math.min(fit, 1.28);
    view.ox = (w - WORLD.w * view.fit) / 2;
    view.oy = top + (availH - WORLD.h * view.fit) / 2;
    buildStatic();
    updateSpotPositions();
    if (!stars.length) {
      for (var i = 0; i < 70; i++) {
        stars.push({ x: Math.random(), y: Math.random() * 0.52, s: 0.6 + Math.random() * 1.4, p: Math.random() * 6.28 });
      }
    }
    draw(performance.now() / 1000);
  }

  /* ---------------- world helpers ---------------- */
  function clampToIsland(x, y, p) {
    var cx = 500, cy = 552, rx = 398, ry = 438;
    var nx = (x - cx) / rx;
    var ny = (y - cy) / ry;
    var d = Math.hypot(nx, ny);
    if (d > 0.94) {
      nx = nx / d * 0.94;
      ny = ny / d * 0.94;
    }
    var cxOut = cx + nx * rx;
    var cyOut = cy + ny * ry;
    if (p) { p.x = cxOut; p.y = cyOut; return; }
    return { x: cxOut, y: cyOut };
  }

  function pointerTarget(e) {
    var x = (e.clientX - view.ox) / view.fit;
    var y = (e.clientY - view.oy) / view.fit;
    var out = clampToIsland(x, y);
    state.player.tx = out.x;
    state.player.ty = out.y;
    state.pending = null;
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (state.modal || state.kite) return;
    state.dragging = true;
    canvas.classList.add('is-dragging');
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    pointerTarget(e);
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!state.dragging || state.modal || state.kite) return;
    pointerTarget(e);
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (evt) {
    canvas.addEventListener(evt, function () {
      state.dragging = false;
      canvas.classList.remove('is-dragging');
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.code === 'Escape') {
      if (state.modal) { closePanel(); return; }
      if (state.kite) { var x = document.getElementById('kiteExit'); if (x) x.click(); return; }
    }
    if (state.modal || state.kite) return;
    var code = e.code;
    if (code === 'ArrowUp' || code === 'KeyW' || code === 'ArrowDown' || code === 'KeyS' || code === 'ArrowLeft' || code === 'KeyA' || code === 'ArrowRight' || code === 'KeyD') {
      keys[code] = true;
      e.preventDefault();
      state.pending = null;
    } else if ((code === 'KeyE' || code === 'Space') && state.near) {
      e.preventDefault();
      enterSpot(state.near.id);
    }
  });
  document.addEventListener('keyup', function (e) { delete keys[e.code]; });
  window.addEventListener('blur', function () { keys = {}; });

  /* ---------------- update ---------------- */
  function update(dt) {
    if (!state.paused) {
      state.minutes = (state.minutes + dt / 0.7) % 1440;
      var nm = Math.floor(state.minutes);
      if (nm !== state.lastMinute) {
        state.lastMinute = nm;
        updateClockChip();
      }
      state.weatherTimer += dt;
      if (state.weatherTimer > 78) setWeather(state.weather + 1, false);
    }
    if (state.modal || state.kite) return;

    var p = state.player;
    var kx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0);
    var ky = (keys.ArrowDown || keys.KeyS ? 1 : 0) - (keys.ArrowUp || keys.KeyW ? 1 : 0);
    var speed = 175;
    if (kx || ky) {
      var len = Math.hypot(kx, ky) || 1;
      p.x += (kx / len) * speed * dt;
      p.y += (ky / len) * speed * dt;
      p.tx = p.x; p.ty = p.y;
      p.dir = kx >= 0 ? 1 : -1;
      p.moving = true;
    } else {
      var dx = p.tx - p.x;
      var dy = p.ty - p.y;
      var d = Math.hypot(dx, dy);
      if (d > 2) {
        var step = Math.min(d, speed * dt);
        p.x += dx / d * step;
        p.y += dy / d * step;
        p.dir = dx >= 0 ? 1 : -1;
        p.moving = true;
      } else {
        p.moving = false;
      }
    }
    clampToIsland(p.x, p.y, p);
    if (state.pending) {
      var s = spotById(state.pending);
      if (s && dist(p.x, p.y, s.x, s.y) < 122) state.pending = null;
    }

    var near = null;
    var best = 1e9;
    for (var i = 0; i < SPOTS.length; i++) {
      var sp = SPOTS[i];
      var dd = dist(p.x, p.y, sp.x, sp.y);
      if (dd < 118 && dd < best) { best = dd; near = sp; }
    }
    var old = state.near ? state.near.id : '';
    state.near = near;
    if ((near ? near.id : '') !== old) updateNearPrompt();
  }

  /* ---------------- draw ---------------- */
  function draw(t) {
    var w = view.w, h = view.h;
    var pal = palette(state.minutes);
    if (!w || !h) return;
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var grd = ctx.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, rgb(pal.top));
    grd.addColorStop(1, rgb(pal.sea));
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, w, h);

    if (pal.night > 0.04) {
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.8 + st.p));
        ctx.fillStyle = 'rgba(255,247,218,' + (tw * pal.night * 0.72).toFixed(3) + ')';
        ctx.fillRect(st.x * w, st.y * h, st.s, st.s);
      }
    }

    var dayT = clamp((state.minutes - 330) / 750, 0, 1);
    if (pal.night > 0.52) {
      var mx = w * (0.16 + 0.68 * dayT);
      var my = h * 0.14 - Math.sin(dayT * Math.PI) * h * 0.05;
      var mg = ctx.createRadialGradient(mx, my, 2, mx, my, 54);
      mg.addColorStop(0, 'rgba(255,250,220,.9)');
      mg.addColorStop(1, 'rgba(255,250,220,0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(mx, my, 54, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff8dc';
      ctx.beginPath(); ctx.arc(mx, my, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,247,218,.28)';
      ctx.beginPath(); ctx.arc(mx - 5, my - 3, 3, 0, Math.PI * 2); ctx.arc(mx + 5, my + 4, 2, 0, Math.PI * 2); ctx.fill();
    } else {
      var sx = w * (0.12 + 0.76 * dayT);
      var sy = h * 0.15 - Math.sin(dayT * Math.PI) * h * 0.06;
      var sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, 70);
      sg.addColorStop(0, 'rgba(255,238,170,.85)');
      sg.addColorStop(1, 'rgba(255,238,170,0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sx, sy, 70, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,244,190,.92)';
      ctx.beginPath(); ctx.arc(sx, sy, 17, 0, Math.PI * 2); ctx.fill();
    }

    for (var layer = 0; layer < 4; layer++) {
      var base = h * (0.12 + layer * 0.27);
      ctx.beginPath();
      for (var x = -20; x <= w + 20; x += 28) {
        var y = base + Math.sin(x * 0.011 + t * (0.45 + layer * 0.08) + layer) * 5;
        if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.1 + layer * 0.035).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    if (staticCanvas) {
      ctx.drawImage(staticCanvas, view.ox, view.oy, WORLD.w * view.fit, WORLD.h * view.fit);
    }

    if (pal.alpha > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = pal.alpha;
      ctx.fillStyle = rgb(pal.tint);
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    ctx.save();
    ctx.translate(view.ox, view.oy);
    ctx.scale(view.fit, view.fit);
    if (Art) Art.drawWorldLights(ctx, SPOTS, status, t, pal.night);
    ctx.restore();

    if (state.near && !state.modal && !state.kite) {
      var np = state.near;
      var nx = view.ox + np.x * view.fit;
      var ny = view.oy + np.y * view.fit;
      ctx.save();
      ctx.strokeStyle = 'rgba(255,244,214,.8)';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.arc(nx, ny, 30 + Math.sin(t * 2) * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    var p = state.player;
    var px = view.ox + p.x * view.fit;
    var py = view.oy + p.y * view.fit;
    var psc = clamp(view.fit * 2.05, 0.76, 1.32);
    if (Art) Art.drawPlayer(ctx, px, py, p.dir, t, psc);

    drawWeather(t, pal);

    if (state.dragging) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,250,232,.4)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 6]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(view.ox + p.tx * view.fit, view.oy + p.ty * view.fit);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawWeather(t, pal) {
    var w = view.w, h = view.h;
    if (state.weather === 2) {
      ctx.save();
      ctx.strokeStyle = 'rgba(218,238,245,.55)';
      ctx.lineWidth = 1.2;
      for (var i = 0; i < 54; i++) {
        var rx = ((i * 197 + t * 430) % (w + 80)) - 40;
        var ry = ((i * 131 + t * 760) % (h + 100)) - 20;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 7, ry + 17);
        ctx.stroke();
      }
      ctx.restore();
    } else if (state.weather === 3) {
      ctx.save();
      ctx.fillStyle = 'rgba(232,238,232,.16)';
      ctx.fillRect(0, 0, w, h);
      for (var f = 0; f < 5; f++) {
        var fx = ((f * 260 + t * 14) % (w + 420)) - 200;
        var fy = h * (0.3 + f * 0.11);
        var fg = ctx.createRadialGradient(fx, fy, 10, fx, fy, 190);
        fg.addColorStop(0, 'rgba(250,252,246,.2)');
        fg.addColorStop(1, 'rgba(250,252,246,0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.ellipse(fx, fy, 190, 46, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (state.weather === 1) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,.20)';
      ctx.lineWidth = 1.4;
      for (var k = 0; k < 6; k++) {
        var wx = ((k * 193 + t * 38) % (w + 200)) - 100;
        var wy = h * (0.18 + k * 0.12);
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.quadraticCurveTo(wx + 32, wy - 7, wx + 66, wy);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  /* ---------------- toast ---------------- */
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 1700);
  }

  /* ---------------- loop ---------------- */
  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, Math.max(0, (now - state.last) / 1000));
    state.last = now;
    state.t = now / 1000;
    update(dt);
    draw(state.t);
    rafId = requestAnimationFrame(frame);
  }
  function start() {
    if (running) return;
    running = true;
    state.last = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  /* ---------------- kite bridge ---------------- */
  function openKite() {
    if (!window.__kiteGame) { toast('风筝还在沙滩上晾着'); return; }
    if (state.modal) closePanel();
    state.kite = true;
    state.paused = true;
    nearPrompt.hidden = true;
    stop();
    window.__kiteGame.open({
      minutes: state.minutes,
      weather: state.weather,
      best: CP ? CP.readKiteBest() : 0
    });
  }
  function kiteClosed() {
    state.kite = false;
    state.paused = false;
    refreshStatus();
    start();
  }
  window.CoastalIsland = {
    onKiteEnd: kiteClosed,
    openKite: openKite,
    status: function () { return status; },
    toast: toast
  };

  /* ---------------- init ---------------- */
  buildSpots();
  resize();
  applyWeather(state.weather);
  updateClockChip();
  refreshStatus();
  window.addEventListener('resize', resize);
  window.addEventListener('focus', refreshStatus);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else { refreshStatus(); start(); }
  });
  window.addEventListener('storage', function (e) {
    if (e.key === 'coastal-playground-v1' || e.key === 'coastal-kite-v1' || (e.key && /-progress-v1$/.test(e.key))) refreshStatus();
  });
  start();

  window.__island = {
    state: state,
    spots: SPOTS,
    get status() { return status; },
    player: state.player,
    teleport: function (x, y) {
      var pt = clampToIsland(x, y);
      state.player.x = pt.x; state.player.y = pt.y;
      state.player.tx = pt.x; state.player.ty = pt.y;
      update(0.016);
    },
    setTime: function (minutes) {
      state.minutes = ((minutes % 1440) + 1440) % 1440;
      updateClockChip();
    },
    setWeather: setWeather,
    walkTo: function (id) { walkTo(spotById(id)); },
    nearSpot: function () { return state.near ? state.near.id : null; },
    enter: enterSpot,
    openPanel: openPanel,
    closePanel: closePanel,
    openKite: openKite,
    refresh: refreshStatus,
    get nearPromptVisible() { return !nearPrompt.hidden; }
  };
})();
