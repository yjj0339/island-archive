/* Coastal Playground — beach kite mini game. */
(function () {
  'use strict';

  var CP = window.CoastalPlayground;
  var modal = document.getElementById('kiteModal');
  var canvas = document.getElementById('kiteCanvas');
  var ctx = canvas.getContext('2d');
  var elTime = document.getElementById('kiteTime');
  var elScore = document.getElementById('kiteScore');
  var elBest = document.getElementById('kiteBest');
  var elGoal = document.getElementById('kiteGoal');
  var elExit = document.getElementById('kiteExit');
  var elStart = document.getElementById('kiteStart');
  var elBegin = document.getElementById('kiteBegin');
  var elEnd = document.getElementById('kiteEnd');
  var elEndTitle = document.getElementById('kiteEndTitle');
  var elEndScore = document.getElementById('kiteEndScore');
  var elEndBest = document.getElementById('kiteEndBest');
  var elEndNote = document.getElementById('kiteEndNote');
  var elAgain = document.getElementById('kiteAgain');
  var elDone = document.getElementById('kiteDone');
  var elTip = document.getElementById('kiteTip');

  var WEATHERS = ['晴', '微风', '阵雨', '海雾'];
  var DURATION = 45;
  var goal = (CP && CP.DAILY && CP.DAILY.kite) ? CP.DAILY.kite.target : 6;

  var opts = { minutes: 600, weather: 1, best: 0 };
  var open = false;
  var playing = false;
  var ended = false;
  var w = 0, h = 0, dpr = 1;
  var t = 0, last = 0, raf = 0;
  var timeLeft = DURATION;
  var score = 0;
  var best = 0;
  var kite = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  var ribbons = [];
  var puffs = [];
  var spawnTimer = 0;
  var pointer = { active: false, x: 0, y: 0 };
  var birdPhase = 0;

  function clamp(n, a, b) { return n < a ? a : (n > b ? b : n); }
  function dist(ax, ay, bx, by) { return Math.hypot(ax - bx, ay - by); }

  function palette(min) {
    var hh = (((min % 1440) + 1440) % 1440) / 60;
    if (hh < 5 || hh >= 20.5) return { top: '#243048', mid: '#31465e', sea: '#15273e', ink: '#f4ead3', night: 1 };
    if (hh < 8) return { top: '#eab896', mid: '#f4d2b4', sea: '#6f94a0', ink: '#3c3a38', night: 0.35 };
    if (hh < 17) return { top: '#bfe8ea', mid: '#dff2f0', sea: '#69b2bb', ink: '#26363a', night: 0 };
    if (hh < 19.5) return { top: '#f2b07f', mid: '#f6cba4', sea: '#668ea2', ink: '#3c3a38', night: 0.2 };
    return { top: '#2a3a58', mid: '#3d5270', sea: '#1a2d46', ink: '#f4ead3', night: 0.85 };
  }

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, w < 700 ? 1.5 : 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    if (kite.x === 0) resetKite();
    else {
      kite.x = clamp(kite.x, 24, w - 24);
      kite.y = clamp(kite.y, 40, h * 0.76);
    }
  }

  function resetKite() {
    kite.x = w * 0.5;
    kite.y = h * 0.3;
    kite.vx = 0;
    kite.vy = 0;
    kite.tx = kite.x;
    kite.ty = kite.y;
    pointer.active = false;
  }

  function startFlight() {
    ended = false;
    playing = true;
    timeLeft = DURATION;
    score = 0;
    ribbons = [];
    puffs = [];
    spawnTimer = 0;
    resetKite();
    elStart.hidden = true;
    elEnd.hidden = true;
    elTip.hidden = false;
    elTip.textContent = '按住拖动 · 接住彩带';
    updateHud();
    last = performance.now();
    t = 0;
    if (!raf) raf = requestAnimationFrame(loop);
  }

  function updateHud() {
    if (elTime) elTime.textContent = String(Math.max(0, Math.ceil(timeLeft)));
    if (elScore) elScore.textContent = String(score);
    if (elBest) elBest.textContent = best > 0 ? String(best) : '--';
    if (elGoal) elGoal.textContent = Math.min(goal, score) + '/' + goal;
  }

  function spawnRibbon() {
    var paletteColors = ['#e2604a', '#f2c24f', '#6f8fd8', '#12a2a6', '#f0a06c'];
    ribbons.push({
      x: 40 + Math.random() * (w - 80),
      y: h * (0.12 + Math.random() * 0.48),
      vx: (Math.random() - 0.5) * 24,
      vy: (Math.random() - 0.5) * 10,
      phase: Math.random() * Math.PI * 2,
      color: paletteColors[(Math.random() * paletteColors.length) | 0],
      life: 14 + Math.random() * 6
    });
    if (ribbons.length > 18) ribbons.shift();
  }

  function finishFlight(silent) {
    if (!open) return;
    playing = false;
    ended = true;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    var result = null;
    if (CP) {
      try {
        result = CP.report('kite', { daily: score, best: score, ribbons: score });
      } catch (e) {}
    }
    if (result && result.best > best) best = result.best;
    else if (score > best) best = score;
    updateHud();
    elEnd.hidden = false;
    elTip.hidden = true;
    elEndTitle.textContent = score >= goal ? '今天借到了好风。' : '风筝落地了，也好。';
    elEndScore.textContent = String(score);
    elEndBest.textContent = 'BEST ' + (best > 0 ? best : '--');
    var done = CP && CP.dailyRows ? CP.dailyRows().filter(function (d) { return d.id === 'kite'; })[0] : null;
    elEndNote.textContent = '今日目标 ' + Math.min(goal, (done ? done.value : score)) + '/' + goal + ' 条彩带 · ' + WEATHERS[opts.weather];
    if (silent) open = false;
  }

  function closeKite() {
    open = false;
    playing = false;
    ended = false;
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    modal.hidden = true;
    if (window.CoastalIsland) window.CoastalIsland.onKiteEnd();
  }

  function openKite(options) {
    opts = options || opts;
    best = Math.max(0, Number(opts.best) || 0);
    open = true;
    playing = false;
    ended = false;
    score = 0;
    timeLeft = DURATION;
    ribbons = [];
    puffs = [];
    modal.hidden = false;
    elStart.hidden = false;
    elEnd.hidden = true;
    elTip.hidden = true;
    resize();
    resetKite();
    updateHud();
    draw(0);
  }

  /* ---------------- input ---------------- */
  function setPointer(e) {
    pointer.active = true;
    var rect = canvas.getBoundingClientRect();
    pointer.x = clamp(e.clientX - rect.left, 18, w - 18);
    pointer.y = clamp(e.clientY - rect.top, 38, h * 0.76);
    kite.tx = pointer.x;
    kite.ty = pointer.y;
  }
  canvas.addEventListener('pointerdown', function (e) {
    if (!playing) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    setPointer(e);
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!playing || !pointer.active) return;
    e.preventDefault();
    setPointer(e);
  });
  ['pointerup', 'pointercancel'].forEach(function (evt) {
    canvas.addEventListener(evt, function () { pointer.active = false; });
  });

  elBegin.addEventListener('click', startFlight);
  elAgain.addEventListener('click', startFlight);
  elDone.addEventListener('click', closeKite);
  elExit.addEventListener('click', function () {
    if (playing) { finishFlight(false); return; }
    if (ended) { closeKite(); return; }
    closeKite();
  });
  window.addEventListener('resize', function () { if (open) { resize(); if (!playing) draw(0); } });

  /* ---------------- update ---------------- */
  function loop(now) {
    if (!playing) { raf = 0; return; }
    var dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    t += dt;
    timeLeft -= dt;
    if (timeLeft <= 0) {
      timeLeft = 0;
      updateHud();
      draw(t);
      finishFlight(false);
      return;
    }

    var wind = (opts.weather === 1 ? 1 : (opts.weather === 2 ? 1.65 : 0.6)) * (Math.sin(t * 0.7) * 34 + Math.sin(t * 1.9 + 1.2) * 20);

    kite.vx += (kite.tx - kite.x) * 6.5 * dt;
    kite.vy += (kite.ty - kite.y) * 6.5 * dt;
    kite.vx += wind * dt;
    kite.vy += Math.sin(t * 2.2) * 8 * dt;
    kite.vx *= 0.92;
    kite.vy *= 0.92;
    kite.x += kite.vx * dt;
    kite.y += kite.vy * dt;
    kite.x = clamp(kite.x, 20, w - 20);
    kite.y = clamp(kite.y, 36, h * 0.76);

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnRibbon();
      spawnTimer = 0.55 + Math.random() * 0.28;
    }

    for (var i = ribbons.length - 1; i >= 0; i--) {
      var r = ribbons[i];
      r.life -= dt;
      r.x += (r.vx + wind * 0.35) * dt;
      r.y += (r.vy + Math.sin(t * 1.6 + r.phase) * 8) * dt;
      if (r.x < -30) r.x = w + 20;
      if (r.x > w + 30) r.x = -20;
      if (r.life <= 0) { ribbons.splice(i, 1); continue; }
      if (dist(kite.x, kite.y, r.x, r.y) < 32) {
        ribbons.splice(i, 1);
        score += 1;
        puffs.push({ x: r.x, y: r.y, life: 0.6, color: r.color });
        updateHud();
        if (score === goal) {
          elTip.textContent = '今日目标完成 · 继续借风';
        }
      }
    }
    for (var p = puffs.length - 1; p >= 0; p--) {
      puffs[p].life -= dt;
      if (puffs[p].life <= 0) puffs.splice(p, 1);
    }
    birdPhase += dt;
    updateHud();
    draw(t);
    raf = requestAnimationFrame(loop);
  }

  /* ---------------- draw ---------------- */
  function draw(time) {
    if (!w || !h) return;
    var pal = palette(opts.minutes + time / 0.7);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var sky = ctx.createLinearGradient(0, 0, 0, h * 0.82);
    sky.addColorStop(0, pal.top);
    sky.addColorStop(1, pal.mid);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.84);

    var sea = ctx.createLinearGradient(0, h * 0.78, 0, h);
    sea.addColorStop(0, pal.sea);
    sea.addColorStop(1, 'rgba(20,56,60,.9)');
    ctx.fillStyle = sea;
    ctx.fillRect(0, h * 0.78, w, h * 0.22);

    if (pal.night > 0.2) {
      for (var i = 0; i < 46; i++) {
        var sx = ((i * 173) % w);
        var sy = ((i * 89) % (h * 0.6));
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(time + i));
        ctx.fillStyle = 'rgba(255,247,218,' + (tw * pal.night * 0.7).toFixed(3) + ')';
        ctx.fillRect(sx, sy, 1.4, 1.4);
      }
      var mx = w * 0.82, my = h * 0.16;
      var mg = ctx.createRadialGradient(mx, my, 2, mx, my, 46);
      mg.addColorStop(0, 'rgba(255,250,220,.85)');
      mg.addColorStop(1, 'rgba(255,250,220,0)');
      ctx.fillStyle = mg;
      ctx.beginPath(); ctx.arc(mx, my, 46, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff8dc';
      ctx.beginPath(); ctx.arc(mx, my, 12, 0, Math.PI * 2); ctx.fill();
    } else {
      var sunX = w * 0.78, sunY = h * 0.16;
      var sg = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 52);
      sg.addColorStop(0, 'rgba(255,244,190,.7)');
      sg.addColorStop(1, 'rgba(255,244,190,0)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sunX, sunY, 52, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,246,200,.9)';
      ctx.beginPath(); ctx.arc(sunX, sunY, 13, 0, Math.PI * 2); ctx.fill();
    }

    for (var c = 0; c < 4; c++) {
      var cx = ((c * 310 + time * (8 + c * 2)) % (w + 260)) - 130;
      var cy = h * (0.18 + c * 0.11);
      ctx.fillStyle = 'rgba(255,255,255,.24)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, 58, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 34, cy + 4, 38, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(255,255,255,.2)';
    ctx.lineWidth = 1.4;
    for (var wl = 0; wl < 3; wl++) {
      var wy = h * (0.72 + wl * 0.06);
      ctx.beginPath();
      for (var wx = -20; wx <= w + 20; wx += 30) {
        var yy = wy + Math.sin(wx * 0.02 + time * 0.8 + wl) * 3;
        if (wx === -20) ctx.moveTo(wx, yy); else ctx.lineTo(wx, yy);
      }
      ctx.stroke();
    }

    for (var b = 0; b < 3; b++) {
      var bx = ((b * 240 + time * 22) % (w + 120)) - 60;
      var by = h * (0.2 + b * 0.07);
      ctx.strokeStyle = 'rgba(38,54,58,.28)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(bx - 8, by);
      ctx.quadraticCurveTo(bx - 3, by - 5, bx + 1, by);
      ctx.quadraticCurveTo(bx + 5, by - 5, bx + 10, by);
      ctx.stroke();
    }

    if (opts.weather === 2) {
      ctx.strokeStyle = 'rgba(220,240,248,.5)';
      ctx.lineWidth = 1.1;
      for (var ri = 0; ri < 42; ri++) {
        var rx = ((ri * 151 + time * 380) % (w + 60)) - 30;
        var ry = ((ri * 97 + time * 700) % (h * 0.8));
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 5, ry + 13);
        ctx.stroke();
      }
    } else if (opts.weather === 3) {
      ctx.fillStyle = 'rgba(238,242,234,.14)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(250,252,246,.16)';
      ctx.beginPath();
      ctx.ellipse(w * 0.28, h * 0.46, w * 0.4, 40, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.74, h * 0.6, w * 0.36, 32, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (opts.weather === 1) {
      ctx.strokeStyle = 'rgba(255,255,255,.18)';
      ctx.lineWidth = 1.3;
      for (var wi = 0; wi < 5; wi++) {
        var wxx = ((wi * 190 + time * 30) % (w + 140)) - 70;
        var wyy = h * (0.28 + wi * 0.1);
        ctx.beginPath();
        ctx.moveTo(wxx, wyy);
        ctx.quadraticCurveTo(wxx + 24, wyy - 5, wxx + 52, wyy);
        ctx.stroke();
      }
    }

    var kx = kite.x, ky = kite.y;
    var anchorX = w * 0.5 + Math.sin(time * 0.8) * 6;
    var anchorY = h - 8;
    ctx.strokeStyle = 'rgba(255,250,232,.62)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY);
    ctx.quadraticCurveTo((anchorX + kx) / 2 - windSag(), (anchorY + ky) / 2 + 34, kx, ky + 6);
    ctx.stroke();

    for (var r2 = 0; r2 < ribbons.length; r2++) {
      var rb = ribbons[r2];
      var flap = Math.sin(time * 4 + rb.phase) * 3;
      var fade = clamp(rb.life / 2, 0, 1);
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(rb.x, rb.y);
      ctx.rotate(Math.sin(time * 2 + rb.phase) * 0.18);
      ctx.fillStyle = rb.color;
      ctx.beginPath();
      ctx.moveTo(-9, -5);
      ctx.lineTo(9, -5 + flap * 0.4);
      ctx.lineTo(9, 5);
      ctx.lineTo(-9, 5 + flap * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.fillRect(-6, -1, 8, 1.4);
      ctx.restore();
    }

    for (var pf = 0; pf < puffs.length; pf++) {
      var pp = puffs[pf];
      ctx.globalAlpha = clamp(pp.life / 0.6, 0, 1) * 0.7;
      ctx.fillStyle = pp.color;
      ctx.beginPath();
      ctx.arc(pp.x, pp.y, 4 + (1 - pp.life / 0.6) * 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.save();
    ctx.translate(kx, ky);
    ctx.rotate(Math.sin(time * 2.4) * 0.12);
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 1.6;
    ctx.fillStyle = '#f7e4c4';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(19, 0);
    ctx.lineTo(0, 27);
    ctx.lineTo(-19, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e2604a';
    ctx.beginPath();
    ctx.moveTo(0, -24); ctx.lineTo(19, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#6f8fd8';
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(-19, 0); ctx.lineTo(0, 27); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,250,232,.8)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -24); ctx.lineTo(0, 27);
    ctx.moveTo(-19, 0); ctx.lineTo(19, 0);
    ctx.stroke();
    ctx.strokeStyle = '#f2c24f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 27);
    ctx.quadraticCurveTo(-6, 40, 2, 48);
    ctx.stroke();
    for (var tb = 0; tb < 3; tb++) {
      var tx2 = 2 + Math.sin(time * 3 + tb) * 4;
      var ty2 = 33 + tb * 6;
      ctx.fillStyle = tb % 2 ? '#f2c24f' : '#e2604a';
      ctx.beginPath();
      ctx.moveTo(tx2, ty2);
      ctx.lineTo(tx2 + 8, ty2 + 2);
      ctx.lineTo(tx2 + 1, ty2 + 6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    if (playing) {
      ctx.fillStyle = 'rgba(38,54,58,.3)';
      ctx.font = '700 9px "Helvetica Neue", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(WEATHERS[opts.weather] + ' · 风 ' + Math.round(Math.abs(Math.sin(time * 0.7)) * 8 + 3), w - 14, h - 18);
    }
  }

  function windSag() {
    return Math.sin(t * 1.4) * 18;
  }

  window.__kiteGame = {
    open: openKite,
    close: closeKite,
    start: startFlight,
    finish: finishFlight,
    get state() {
      return { open: open, playing: playing, ended: ended, score: score, best: best, timeLeft: timeLeft, goal: goal, weather: opts.weather };
    },
    addScore: function (n) {
      score = Math.max(0, score + (n || 0));
      updateHud();
    },
    setScore: function (n) {
      score = Math.max(0, n || 0);
      updateHud();
    },
    setTime: function (n) { timeLeft = Math.max(0, n || 0); updateHud(); }
  };
})();
