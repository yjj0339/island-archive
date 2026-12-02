/* Coastal Playground — island illustration & small island actors. */
(function () {
  'use strict';

  var WORLD = { w: 1000, h: 1080 };

  function rr(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function ell(g, x, y, rx, ry, fill, stroke, lw) {
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.stroke(); }
  }

  function line(g, x1, y1, x2, y2, color, lw, dash) {
    g.beginPath();
    g.moveTo(x1, y1);
    g.lineTo(x2, y2);
    g.strokeStyle = color;
    g.lineWidth = lw || 2;
    if (dash) g.setLineDash(dash);
    g.stroke();
    g.setLineDash([]);
  }

  function palm(g, x, y, s) {
    s = s || 1;
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.strokeStyle = '#8d6b43';
    g.lineWidth = 5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 18);
    g.quadraticCurveTo(-5, -8, 2, -30);
    g.stroke();
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      g.save();
      g.translate(2, -30);
      g.rotate(a);
      g.fillStyle = i % 2 ? '#6f9f63' : '#85b373';
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(15, -8, 28, 1);
      g.quadraticCurveTo(14, 4, 0, 0);
      g.fill();
      g.restore();
    }
    g.fillStyle = '#c98a4a';
    g.beginPath();
    g.arc(-3, -32, 4, 0, Math.PI * 2);
    g.arc(4, -30, 4, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function bush(g, x, y, s, color) {
    s = s || 1;
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = color || '#7fae72';
    g.beginPath();
    g.arc(-7, 0, 10, 0, Math.PI * 2);
    g.arc(4, -3, 12, 0, Math.PI * 2);
    g.arc(12, 3, 8, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.16)';
    g.beginPath();
    g.arc(2, -7, 6, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  function rock(g, x, y, s) {
    s = s || 1;
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = '#9aa79a';
    g.strokeStyle = '#738173';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(-10, 4);
    g.lineTo(-6, -5);
    g.lineTo(3, -8);
    g.lineTo(10, -1);
    g.lineTo(7, 6);
    g.lineTo(-4, 7);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }

  function flower(g, x, y, color) {
    g.fillStyle = color || '#f0a06c';
    for (var i = 0; i < 4; i++) {
      var a = (i / 4) * Math.PI * 2;
      g.beginPath();
      g.arc(x + Math.cos(a) * 2.3, y + Math.sin(a) * 2.3, 1.6, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#f6d36d';
    g.beginPath();
    g.arc(x, y, 1.4, 0, Math.PI * 2);
    g.fill();
  }

  function drawPool(g, x, y) {
    g.save();
    g.translate(x, y);
    rr(g, -88, -64, 176, 128, 20);
    g.fillStyle = '#f1ddb9';
    g.fill();
    g.strokeStyle = '#d4b485';
    g.lineWidth = 3;
    g.stroke();
    rr(g, -66, -26, 132, 78, 16);
    g.fillStyle = '#74cfe2';
    g.fill();
    g.strokeStyle = '#2f89a3';
    g.lineWidth = 3;
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.55)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-48, -6); g.quadraticCurveTo(-30, -12, -12, -6);
    g.moveTo(2, 22); g.quadraticCurveTo(22, 15, 44, 24);
    g.stroke();
    line(g, 66, -26, 66, 52, '#e6e0ce', 4);
    for (var i = 0; i < 3; i++) line(g, 62, -18 + i * 8, 70, -18 + i * 8, '#e6e0ce', 2);
    g.fillStyle = '#e2604a';
    rr(g, -82, -62, 54, 24, 6);
    g.fill();
    g.fillStyle = '#fbf1e0';
    for (var s = 0; s < 4; s++) {
      g.fillRect(-80 + s * 13, -60, 6, 20);
    }
    line(g, 57, -54, 57, -22, '#5c6b6b', 4);
    g.strokeStyle = '#e2604a';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(57, -20, 14, 5, 0, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.75)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(43, -20); g.lineTo(71, -20);
    g.stroke();
    g.restore();
  }

  function drawAtoll(g, x, y) {
    g.save();
    g.translate(x, y);
    ell(g, 0, 0, 88, 60, '#e9d9b8', '#d0b98d', 3);
    ell(g, 0, 4, 72, 46, '#5fc9bd', '#2d9d9a', 2.5);
    ell(g, -18, -4, 26, 13, '#8ce4d8');
    g.strokeStyle = 'rgba(255,255,255,.52)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(16, 12, 32, 12, -0.2, 0, Math.PI * 1.5);
    g.stroke();
    for (var i = 0; i < 3; i++) {
      var hx = [-54, -8, 42][i];
      var hy = [-42, -54, -20][i];
      g.fillStyle = '#f5e6c8';
      g.fillRect(hx - 12, hy - 6, 24, 20);
      g.fillStyle = '#b9864f';
      g.beginPath();
      g.moveTo(hx - 17, hy - 6);
      g.lineTo(hx, hy - 22);
      g.lineTo(hx + 17, hy - 6);
      g.closePath();
      g.fill();
      g.strokeStyle = '#96683b';
      g.lineWidth = 1.5;
      g.stroke();
    }
    palm(g, 66, 22, 0.9);
    bush(g, -66, 26, 0.75, '#78a96e');
    g.restore();
  }

  function drawCoast(g, x, y) {
    g.save();
    g.translate(x, y);
    g.fillStyle = '#d8ba8d';
    g.strokeStyle = '#b39162';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-92, 16);
    g.lineTo(-40, -36);
    g.lineTo(24, -52);
    g.lineTo(86, -10);
    g.lineTo(92, 48);
    g.lineTo(20, 64);
    g.lineTo(-52, 52);
    g.closePath();
    g.fill();
    g.stroke();
    g.fillStyle = '#f7ead1';
    g.fillRect(0, -72, 28, 84);
    g.strokeStyle = '#e2604a';
    g.lineWidth = 6;
    g.fillStyle = '#e2604a';
    g.fillRect(0, -42, 28, 14);
    g.fillRect(0, -14, 28, 14);
    g.fillStyle = '#26363a';
    g.fillRect(-3, -78, 34, 8);
    g.fillStyle = '#f6d36d';
    g.fillRect(4, -86, 20, 10);
    g.fillStyle = 'rgba(255,243,204,.55)';
    g.beginPath();
    g.moveTo(14, -86);
    g.lineTo(-46, -142);
    g.lineTo(74, -142);
    g.closePath();
    g.fill();
    g.fillStyle = '#f1ddb9';
    g.strokeStyle = '#c8a97a';
    g.lineWidth = 2;
    rr(g, -66, 8, 48, 34, 6);
    g.fill();
    g.stroke();
    g.fillStyle = '#b9864f';
    g.beginPath();
    g.moveTo(-72, 10); g.lineTo(-42, -8); g.lineTo(-12, 10); g.closePath();
    g.fill();
    g.strokeStyle = '#fbf1e0';
    g.lineWidth = 1.5;
    for (var i = 0; i < 5; i++) {
      line(g, -34 + i * 15, 34, -34 + i * 15, 42, '#fbf1e0', 2);
      line(g, -34 + i * 15, 42, -26 + i * 15, 48, '#fbf1e0', 2);
    }
    g.restore();
  }

  function drawBike(g, x, y) {
    g.save();
    g.translate(x, y);
    rr(g, -86, -52, 172, 112, 16);
    g.fillStyle = '#d9b98a';
    g.fill();
    g.strokeStyle = '#b18a58';
    g.lineWidth = 3;
    g.stroke();
    g.strokeStyle = 'rgba(105,74,40,.4)';
    g.lineWidth = 1.5;
    for (var i = 0; i < 7; i++) line(g, -80, -42 + i * 15, 80, -42 + i * 15, 'rgba(105,74,40,.32)', 1.5);
    g.fillStyle = '#f4e4c4';
    g.strokeStyle = '#8d6b43';
    g.lineWidth = 2.5;
    rr(g, -62, -46, 54, 42, 4);
    g.fill();
    g.stroke();
    g.fillStyle = '#b9864f';
    g.beginPath();
    g.moveTo(-68, -44); g.lineTo(-35, -64); g.lineTo(-2, -44); g.closePath();
    g.fill();
    g.stroke();
    g.strokeStyle = '#26363a';
    g.lineWidth = 3;
    g.beginPath();
    g.arc(30, 4, 22, 0, Math.PI * 2);
    g.stroke();
    g.lineWidth = 1.5;
    for (var k = 0; k < 8; k++) {
      var a = (k / 8) * Math.PI * 2;
      line(g, 30, 4, 30 + Math.cos(a) * 20, 4 + Math.sin(a) * 20, 'rgba(38,54,58,.7)', 1.5);
    }
    g.fillStyle = '#e2604a';
    g.beginPath();
    g.arc(30, 4, 5, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#6e5636';
    g.lineWidth = 5;
    line(g, -52, 28, -8, 28, '#6e5636', 5);
    g.restore();
  }

  function drawKiteSpot(g, x, y) {
    g.save();
    g.translate(x, y);
    g.fillStyle = 'rgba(244,225,190,.8)';
    g.beginPath();
    g.ellipse(0, 0, 82, 44, 0, 0, Math.PI * 2);
    g.fill();
    g.save();
    g.rotate(-0.12);
    g.fillStyle = '#f1ddb9';
    g.strokeStyle = '#d1b184';
    g.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? '#f7e9cf' : '#e2604a';
      g.fillRect(-40 + i * 20, -26, 20, 46);
      g.strokeRect(-40 + i * 20, -26, 20, 46);
    }
    g.restore();
    g.strokeStyle = '#8d6b43';
    g.lineWidth = 3;
    line(g, 56, 14, 56, -44, '#8d6b43', 3);
    g.save();
    g.translate(56, -48);
    g.rotate(0.25);
    g.fillStyle = '#e2604a';
    g.beginPath();
    g.moveTo(0, -18); g.lineTo(13, 0); g.lineTo(0, 18); g.lineTo(-13, 0); g.closePath();
    g.fill();
    g.strokeStyle = '#b54a39';
    g.lineWidth = 1.5;
    g.stroke();
    g.strokeStyle = '#fbf1e0';
    g.lineWidth = 1.5;
    line(g, -13, 0, 13, 0, '#fbf1e0', 1.5);
    line(g, 0, -18, 0, 18, '#fbf1e0', 1.5);
    g.restore();
    g.strokeStyle = '#6f8fd8';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(62, -38);
    g.quadraticCurveTo(84, -18, 70, 2);
    g.stroke();
    g.restore();
  }

  function drawDailyBoard(g, x, y) {
    g.save();
    g.translate(x, y);
    g.fillStyle = '#8d6b43';
    g.fillRect(-40, 14, 7, 26);
    g.fillRect(33, 14, 7, 26);
    g.fillStyle = '#d7b181';
    g.strokeStyle = '#a67c4c';
    g.lineWidth = 2.5;
    rr(g, -50, -26, 100, 46, 5);
    g.fill();
    g.stroke();
    g.fillStyle = '#fbf1e0';
    g.font = '700 8px "Helvetica Neue", sans-serif';
    g.textAlign = 'center';
    g.fillText('TIDE BOARD', 0, -12);
    g.strokeStyle = 'rgba(166,124,76,.55)';
    g.lineWidth = 1;
    line(g, -38, -6, 38, -6, 'rgba(166,124,76,.55)', 1);
    g.restore();
  }

  function stonePos(i) {
    var a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
    return { x: 500 + Math.cos(a) * 46, y: 630 + Math.sin(a) * 46, a: a };
  }

  function drawStones(g) {
    ell(g, 500, 630, 74, 58, '#e7d2ad', '#c9ab7f', 2);
    for (var i = 0; i < 7; i++) {
      var p = stonePos(i);
      g.save();
      g.translate(p.x, p.y);
      g.rotate(p.a + Math.PI / 2);
      g.fillStyle = '#b7b3a4';
      g.strokeStyle = '#8d8b7c';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(-7, 9);
      g.lineTo(-8, -5);
      g.lineTo(-3, -12);
      g.lineTo(5, -10);
      g.lineTo(8, -1);
      g.lineTo(6, 9);
      g.closePath();
      g.fill();
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,.22)';
      g.beginPath();
      g.ellipse(-1, -6, 4, 2.5, -0.4, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.fillStyle = '#d9b98a';
    g.beginPath();
    g.arc(500, 630, 9, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#a67c4c';
    g.lineWidth = 1.5;
    g.stroke();
  }

  function buildStatic(g, spots) {
    g.clearRect(0, 0, WORLD.w, WORLD.h);
    g.save();
    g.translate(500, 560);
    g.fillStyle = 'rgba(20,56,60,.16)';
    g.beginPath();
    g.ellipse(8, 18, 436, 472, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();

    ell(g, 500, 552, 430, 466, '#e8d3ad', '#cdb287', 4);
    ell(g, 500, 545, 412, 448, '#f7e6c4', '#d9bd94', 3);
    g.strokeStyle = 'rgba(255,255,255,.55)';
    g.lineWidth = 5;
    g.setLineDash([14, 18]);
    g.beginPath();
    g.ellipse(500, 552, 424, 460, 0, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);

    g.save();
    g.beginPath();
    g.moveTo(500, 168);
    g.bezierCurveTo(690, 168, 838, 300, 842, 470);
    g.bezierCurveTo(846, 620, 760, 780, 610, 852);
    g.bezierCurveTo(500, 906, 420, 890, 340, 840);
    g.bezierCurveTo(200, 756, 162, 620, 176, 470);
    g.bezierCurveTo(190, 306, 330, 168, 500, 168);
    g.closePath();
    g.fillStyle = '#a9ca8b';
    g.fill();
    g.strokeStyle = '#87ad72';
    g.lineWidth = 4;
    g.stroke();
    g.clip();

    ell(g, 470, 470, 300, 300, 'rgba(128,171,110,.36)');
    ell(g, 660, 700, 150, 110, 'rgba(240,224,180,.30)');
    ell(g, 320, 380, 140, 100, 'rgba(240,224,180,.22)');
    g.fillStyle = 'rgba(255,255,255,.10)';
    for (var i = 0; i < 26; i++) {
      var gx = 220 + ((i * 137) % 560);
      var gy = 220 + ((i * 211) % 600);
      g.beginPath();
      g.ellipse(gx, gy, 10 + (i % 4) * 4, 3 + (i % 3) * 2, (i % 5) * 0.3, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();

    var paths = [
      [500, 540, 290, 320, 384, 400],
      [500, 540, 720, 320, 620, 400],
      [500, 540, 250, 710, 356, 646],
      [500, 540, 760, 710, 646, 646],
      [500, 540, 500, 880, 500, 730]
    ];
    paths.forEach(function (p) {
      g.beginPath();
      g.moveTo(p[0], p[1]);
      g.quadraticCurveTo(p[4], p[5], p[2], p[3]);
      g.strokeStyle = '#d4b88d';
      g.lineWidth = 30;
      g.lineCap = 'round';
      g.stroke();
      g.strokeStyle = '#f3e1bf';
      g.lineWidth = 23;
      g.stroke();
    });

    ell(g, 500, 548, 126, 100, '#f2dfba', '#d4b88d', 2.5);
    g.strokeStyle = 'rgba(255,255,255,.4)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(500, 548, 108, 82, 0, 0, Math.PI * 2);
    g.stroke();

    for (var r = 0; r < 14; r++) {
      var a = r * 1.9;
      var rx = 500 + Math.cos(a) * (250 + (r % 5) * 24);
      var ry = 530 + Math.sin(a) * (260 + (r % 4) * 30);
      rock(g, rx, ry, 0.5 + (r % 3) * 0.16);
    }
    for (var f = 0; f < 18; f++) {
      var fa = f * 2.3;
      flower(g, 500 + Math.cos(fa) * (180 + (f % 6) * 24), 530 + Math.sin(fa) * (200 + (f % 5) * 26), f % 3 === 0 ? '#f0a06c' : (f % 3 === 1 ? '#f6d36d' : '#e8eef0'));
    }

    drawPool(g, 290, 320);
    drawAtoll(g, 720, 320);
    drawCoast(g, 760, 710);
    drawBike(g, 250, 710);
    drawKiteSpot(g, 500, 880);
    drawDailyBoard(g, 500, 400);
    drawStones(g);

    palm(g, 622, 500, 1.05);
    palm(g, 366, 716, 0.82);
    palm(g, 210, 500, 0.75);
    bush(g, 404, 330, 0.8);
    bush(g, 610, 760, 0.68, '#739f68');
    bush(g, 330, 600, 0.6);
    bush(g, 690, 470, 0.55, '#8ab878');

    for (var s = 0; s < 22; s++) {
      var sx = 200 + ((s * 97) % 600);
      var sy = 200 + ((s * 163) % 660);
      g.fillStyle = 'rgba(120,150,95,.35)';
      g.fillRect(sx, sy, 2, 5);
    }
  }

  function drawWorldLights(g, spots, status, t, night) {
    var byId = {};
    (spots || []).forEach(function (s) { byId[s.id] = s; });

    if (night > 0.02) {
      var coast = byId.coast;
      if (coast) {
        var lx = coast.x;
        var ly = coast.y - 78;
        g.save();
        g.translate(lx, ly);
        g.rotate(Math.sin(t * 0.45) * 0.9 - 0.25);
        var grd = g.createLinearGradient(0, 0, 360, 0);
        grd.addColorStop(0, 'rgba(255,243,196,' + (0.42 * night).toFixed(3) + ')');
        grd.addColorStop(1, 'rgba(255,243,196,0)');
        g.fillStyle = grd;
        g.beginPath();
        g.moveTo(0, -8);
        g.lineTo(380, -72);
        g.lineTo(380, 72);
        g.lineTo(0, 8);
        g.closePath();
        g.fill();
        g.restore();
        g.fillStyle = 'rgba(255,248,210,' + (0.9 * night).toFixed(3) + ')';
        g.beginPath();
        g.arc(lx, ly, 6, 0, Math.PI * 2);
        g.fill();
      }
      var warm = [
        { x: 272, y: 292, r: 16 },
        { x: 706, y: 330, r: 12 },
        { x: 258, y: 700, r: 14 }
      ];
      warm.forEach(function (w, i) {
        var a = night * (0.16 + 0.06 * Math.sin(t * 2 + i));
        var rg = g.createRadialGradient(w.x, w.y, 1, w.x, w.y, w.r);
        rg.addColorStop(0, 'rgba(255,226,150,' + (0.5 * a + 0.14 * night).toFixed(3) + ')');
        rg.addColorStop(1, 'rgba(255,226,150,0)');
        g.fillStyle = rg;
        g.beginPath();
        g.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        g.fill();
      });
      for (var k = 0; k < 6; k++) {
        var fx = 420 + Math.sin(t * 0.5 + k * 2.1) * 90;
        var fy = 560 + Math.cos(t * 0.4 + k * 1.7) * 80;
        var fa = 0.2 + 0.18 * Math.sin(t * 3 + k);
        g.fillStyle = 'rgba(255,238,160,' + (fa * night).toFixed(3) + ')';
        g.beginPath();
        g.arc(fx, fy, 1.8, 0, Math.PI * 2);
        g.fill();
      }
    }

    var dailies = status && status.dailies ? status.dailies : [];
    for (var d = 0; d < 5; d++) {
      var dx = 500 - 32 + d * 16;
      var dy = 400;
      var done = dailies[d] && dailies[d].done;
      g.beginPath();
      g.arc(dx, dy, 4.6, 0, Math.PI * 2);
      if (done) {
        g.fillStyle = '#f0a06c';
        g.shadowColor = 'rgba(240,160,108,.9)';
        g.shadowBlur = 9;
        g.fill();
        g.shadowBlur = 0;
        g.strokeStyle = '#fff4df';
        g.lineWidth = 1;
        g.stroke();
      } else {
        g.strokeStyle = 'rgba(166,124,76,.65)';
        g.lineWidth = 1.4;
        g.stroke();
      }
    }

    var achs = status && status.achs ? status.achs : [];
    for (var i = 0; i < 7; i++) {
      var p = stonePos(i);
      var on = achs[i] && achs[i].unlocked;
      g.beginPath();
      g.arc(p.x, p.y - 2, 3.1, 0, Math.PI * 2);
      if (on) {
        g.fillStyle = '#ffd978';
        g.shadowColor = 'rgba(255,217,120,.95)';
        g.shadowBlur = 10;
        g.fill();
        g.shadowBlur = 0;
      } else {
        g.fillStyle = 'rgba(70,80,70,.22)';
        g.fill();
      }
    }
  }

  function drawPlayer(g, x, y, dir, t, scale) {
    scale = scale || 1;
    var bob = Math.sin(t * 9) * 1.2;
    g.save();
    g.translate(x, y);
    g.scale(scale, scale);
    g.fillStyle = 'rgba(20,56,60,.22)';
    g.beginPath();
    g.ellipse(0, 10, 15, 6, 0, 0, Math.PI * 2);
    g.fill();
    g.translate(0, bob);
    g.strokeStyle = '#a6402f';
    g.lineWidth = 2;
    g.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      var lx = -13 + i * 13;
      g.beginPath();
      g.moveTo(lx, 7);
      g.lineTo(lx - 4 + Math.sin(t * 11 + i) * 2, 14);
      g.stroke();
      g.beginPath();
      g.moveTo(lx, 7);
      g.lineTo(lx + 4 + Math.sin(t * 11 + i + 1) * 2, 14);
      g.stroke();
    }
    g.fillStyle = '#e2604a';
    g.strokeStyle = '#a6402f';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(0, 0, 14, 11, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,.32)';
    g.beginPath();
    g.ellipse(-4, -4, 6, 3.5, -0.3, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#f7d9a6';
    g.beginPath();
    g.ellipse(0, -9, 9, 3.5, -0.06, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#c49a5d';
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = '#26363a';
    g.beginPath();
    g.arc(-4.4, -4, 2, 0, Math.PI * 2);
    g.arc(4.4, -4, 2, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(-4.0, -4.6, 0.7, 0, Math.PI * 2);
    g.arc(4.8, -4.6, 0.7, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#a6402f';
    g.lineWidth = 2.2;
    var claw = Math.sin(t * 5) * 1.6;
    g.beginPath();
    g.moveTo(-13, 0); g.lineTo(-20, -4 + claw); g.lineTo(-17, 3 + claw);
    g.moveTo(13, 0); g.lineTo(20, -4 - claw); g.lineTo(17, 3 - claw);
    g.stroke();
    g.restore();
  }

  window.IslandArt = {
    WORLD: WORLD,
    buildStatic: buildStatic,
    drawWorldLights: drawWorldLights,
    drawPlayer: drawPlayer,
    stonePos: stonePos
  };
})();
