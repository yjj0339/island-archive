/* Hand-drawn pelican + bicycle rig. Drawn in a local coordinate space where
   the ground contact line is y = 0 and the bike is centred on x = 0. */
(() => {
  'use strict';

  const TAU = Math.PI * 2;
  const BB = { x: -6, y: -58 };
  const CRANK_R = 26;
  const WHEEL_R = 68;
  const REAR = { x: -112, y: -68 };
  const FRONT = { x: 112, y: -68 };

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rr = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }
  function hash2(a, b) {
    return hash(a * 1.37 + b * 17.17);
  }

  function makePath(pts, time, seed, jitter, closed = true) {
    const f = Math.floor(time * 9);
    const n = pts.length;
    const p = pts.map((pt, i) => [
      pt[0] + (hash2(seed + i * 4.7, f) - 0.5) * jitter,
      pt[1] + (hash2(seed * 2.3 + i * 8.1, f + 13) - 0.5) * jitter
    ]);
    const path = new Path2D();
    if (n < 3) {
      path.moveTo(p[0][0], p[0][1]);
      for (let i = 1; i < n; i++) path.lineTo(p[i][0], p[i][1]);
      if (closed) path.closePath();
      return path;
    }
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (closed) {
      const m = mid(p[n - 1], p[0]);
      path.moveTo(m[0], m[1]);
      for (let i = 0; i < n; i++) {
        const q = mid(p[i], p[(i + 1) % n]);
        path.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
      }
      path.closePath();
    } else {
      path.moveTo(p[0][0], p[0][1]);
      for (let i = 1; i < n - 1; i++) {
        const q = mid(p[i], p[i + 1]);
        path.quadraticCurveTo(p[i][0], p[i][1], q[0], q[1]);
      }
      path.lineTo(p[n - 1][0], p[n - 1][1]);
    }
    return path;
  }

  function blobPts(cx, cy, rx, ry, seed, wob, rot, n = 22, time = 0) {
    const f = Math.floor(time * 9);
    const pts = [];
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const rad = 1 + (hash2(seed * 3.7 + i * 9.1, f) - 0.5) * wob * 2;
      const x = Math.cos(a) * rx * rad;
      const y = Math.sin(a) * ry * rad;
      pts.push([cx + x * c - y * s, cy + x * s + y * c]);
    }
    return pts;
  }

  function fillPath(ctx, path, fill) {
    ctx.fillStyle = fill;
    ctx.fill(path);
  }
  function inkPath(ctx, path, color, width, alpha = 0.8) {
    ctx.strokeStyle = rr(color, alpha);
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke(path);
  }

  function limb(ctx, P, a, b, wA, wB, fill, time, seed, inkAlpha = 0.6) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const pts = [
      [a[0] + nx * wA * 0.5, a[1] + ny * wA * 0.5],
      [b[0] + nx * wB * 0.5, b[1] + ny * wB * 0.5],
      [b[0] - nx * wB * 0.5, b[1] - ny * wB * 0.5],
      [a[0] - nx * wA * 0.5, a[1] - ny * wA * 0.5]
    ];
    const path = makePath(pts, time, seed, 0.7, true);
    fillPath(ctx, path, fill);
    inkPath(ctx, path, P.ink, 1.15, inkAlpha);
  }

  function drawWheel(ctx, P, cx, cy, angle, speed, scale) {
    const r = WHEEL_R;
    ctx.save();
    ctx.translate(cx, cy);

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.strokeStyle = rr(mix(P.ink, P.frameDeep, 0.3), 0.92);
    ctx.lineWidth = 7.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r - 4.4, 0, TAU);
    ctx.strokeStyle = rr(P.ink, 0.28);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r - 7.4, 0, TAU);
    ctx.strokeStyle = rr(P.chrome, 0.78);
    ctx.lineWidth = 2.1;
    ctx.stroke();

    const spokes = 14;
    const spokeAlpha = clamp(0.62 - Math.abs(speed) * 0.035, 0.24, 0.62);
    ctx.lineCap = 'round';
    for (let i = 0; i < spokes; i++) {
      const a = angle + (i / spokes) * TAU;
      const inner = i % 2 === 0 ? 7 : 10;
      const outer = r - 9;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a + 0.14) * outer, Math.sin(a + 0.14) * outer);
      ctx.strokeStyle = rr(P.chrome, spokeAlpha);
      ctx.lineWidth = 0.95;
      ctx.stroke();
    }

    if (Math.abs(speed) > 0.8) {
      const blur = clamp(Math.abs(speed) * 0.022, 0, 0.1);
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, r - 15 - i * 6, 0, TAU);
        ctx.strokeStyle = rr(P.chrome, blur * (1 - i * 0.35));
        ctx.lineWidth = 3 + i * 2;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.arc(0, 0, 5.4, 0, TAU);
    ctx.fillStyle = rr(P.chrome, 0.95);
    ctx.fill();
    ctx.strokeStyle = rr(P.ink, 0.55);
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.beginPath();
    const va = angle + 0.9;
    ctx.arc(Math.cos(va) * (r - 17), Math.sin(va) * (r - 17), 1.7, 0, TAU);
    ctx.fillStyle = rr(P.brass, 0.9);
    ctx.fill();

    ctx.restore();
  }

  function drawFender(ctx, P, cx, cy, dir) {
    const r = WHEEL_R + 13;
    const a0 = dir > 0 ? -Math.PI * 0.98 : -Math.PI * 0.94;
    const a1 = dir > 0 ? -Math.PI * 0.04 : -Math.PI * 0.1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.strokeStyle = rr(P.cream, 0.97);
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r + 3.2, a0, a1);
    ctx.strokeStyle = rr(P.brass, 0.5);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 3.6, a0 + 0.06, a1 - 0.06);
    ctx.strokeStyle = rr(P.frameDeep, 0.18);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const stayA0 = a0 + 0.16;
    const stayA1 = a1 - 0.14;
    ctx.strokeStyle = rr(P.frameDeep, 0.45);
    ctx.lineWidth = 1.1;
    [stayA0, stayA1].forEach((a) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.stroke();
    });
  }

  function tube(ctx, P, pts, width, time, seed) {
    const path = makePath(pts, time, seed, 0.7, false);
    ctx.strokeStyle = rr(P.frameDeep, 0.85);
    ctx.lineWidth = width + 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(path);
    ctx.strokeStyle = rr(P.frame, 1);
    ctx.lineWidth = width;
    ctx.stroke(path);
    ctx.strokeStyle = rr(P.chrome, 0.22);
    ctx.lineWidth = 0.9;
    ctx.stroke(path);
  }

  function pedalAt(angle) {
    return [BB.x + Math.cos(angle) * CRANK_R, BB.y + Math.sin(angle) * CRANK_R];
  }

  function drawCrank(ctx, P, angle, near, time, seed) {
    const pedal = pedalAt(angle);
    ctx.beginPath();
    ctx.moveTo(BB.x, BB.y);
    ctx.lineTo(pedal[0], pedal[1]);
    ctx.strokeStyle = rr(P.frameDeep, near ? 0.9 : 0.55);
    ctx.lineWidth = 5.6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(BB.x, BB.y);
    ctx.lineTo(pedal[0], pedal[1]);
    ctx.strokeStyle = rr(P.chrome, near ? 0.9 : 0.5);
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.save();
    ctx.translate(pedal[0], pedal[1]);
    const path = makePath(
      [
        [-8, -1],
        [8, -1],
        [8, 4],
        [-8, 4]
      ],
      time,
      seed,
      0.5,
      true
    );
    fillPath(ctx, path, rr(mix(P.ink, P.leather, 0.45), near ? 0.95 : 0.6));
    ctx.fillStyle = rr(P.brass, near ? 0.9 : 0.55);
    ctx.fillRect(4.6, 0.2, 2.6, 2.4);
    ctx.restore();
  }

  function drawChain(ctx, P, crank, time) {
    const cog = 7;
    const ring = 16;
    ctx.save();
    ctx.strokeStyle = rr(P.ink, 0.72);
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(BB.x, BB.y - ring);
    ctx.lineTo(REAR.x, REAR.y - cog);
    ctx.moveTo(BB.x, BB.y + ring);
    ctx.lineTo(REAR.x, REAR.y + cog);
    ctx.stroke();

    ctx.setLineDash([2.2, 4.2]);
    ctx.lineDashOffset = -crank * 5.2;
    ctx.strokeStyle = rr(P.chrome, 0.6);
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(BB.x, BB.y - ring);
    ctx.lineTo(REAR.x, REAR.y - cog);
    ctx.moveTo(BB.x, BB.y + ring);
    ctx.lineTo(REAR.x, REAR.y + cog);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawChainring(ctx, P, time, crank) {
    ctx.save();
    ctx.translate(BB.x, BB.y);
    ctx.beginPath();
    ctx.arc(0, 0, 16.4, 0, TAU);
    ctx.strokeStyle = rr(P.ink, 0.75);
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, 14.6, 0, TAU);
    ctx.strokeStyle = rr(P.chrome, 0.85);
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * TAU + crank;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 16.4, Math.sin(a) * 16.4);
      ctx.lineTo(Math.cos(a) * 19.2, Math.sin(a) * 19.2);
      ctx.strokeStyle = rr(P.chrome, 0.6);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + 0.4 + crank;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 9.4, Math.sin(a) * 9.4, 2.2, 0, TAU);
      ctx.fillStyle = rr(P.frameDeep, 0.28);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 3.6, 0, TAU);
    ctx.fillStyle = rr(P.chrome, 0.95);
    ctx.fill();
    ctx.strokeStyle = rr(P.ink, 0.6);
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();
  }

  function drawFrame(ctx, P, state, crank) {
    const t = state.t;
    tube(ctx, P, [[BB.x, BB.y], [-46, -156]], 5.2, t, 11);
    tube(ctx, P, [[BB.x, BB.y], [68, -126]], 5.4, t, 12);
    tube(ctx, P, [[-44, -152], [64, -142]], 4.8, t, 13);
    tube(ctx, P, [[64, -146], [72, -116]], 6, t, 14);
    tube(ctx, P, [[BB.x, BB.y], [REAR.x, REAR.y]], 3.6, t, 15);
    tube(ctx, P, [[REAR.x, REAR.y], [-46, -156]], 3.4, t, 16);
    tube(
      ctx,
      P,
      [
        [72, -116],
        [84, -100],
        [100, -80],
        [FRONT.x, FRONT.y]
      ],
      4.2,
      t,
      17
    );

    ctx.beginPath();
    ctx.moveTo(-46, -156);
    ctx.lineTo(-50, -170);
    ctx.strokeStyle = rr(P.chrome, 0.9);
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(72, -146);
    ctx.lineTo(80, -163);
    ctx.strokeStyle = rr(P.chrome, 0.9);
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // lugs
    [
      [BB.x, BB.y],
      [68, -124],
      [-44, -154],
      [64, -144]
    ].forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p[0], p[1], 3.2 - i * 0.25, 0, TAU);
      ctx.fillStyle = rr(P.cream, 0.9);
      ctx.fill();
      ctx.strokeStyle = rr(P.frameDeep, 0.35);
      ctx.lineWidth = 0.8;
      ctx.stroke();
    });

    // handlebar, swept back toward the pelican
    const bar = makePath(
      [
        [80, -163],
        [94, -168],
        [91, -175],
        [76, -176],
        [60, -175]
      ],
      t,
      21,
      0.5,
      false
    );
    ctx.strokeStyle = rr(P.frameDeep, 0.8);
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.stroke(bar);
    ctx.strokeStyle = rr(P.chrome, 0.96);
    ctx.lineWidth = 3.2;
    ctx.stroke(bar);

    // grip
    const grip = makePath(blobPts(60, -175, 7.2, 4.4, 33, 0.12, -0.1, 12, t), t, 33, 0.35, true);
    fillPath(ctx, grip, rr(P.leather, 0.98));
    inkPath(ctx, grip, P.ink, 1, 0.65);

    // saddle
    const saddle = makePath(
      [
        [-74, -171],
        [-64, -176],
        [-44, -177],
        [-32, -173],
        [-38, -166],
        [-56, -164],
        [-70, -167]
      ],
      t,
      34,
      0.6,
      true
    );
    fillPath(ctx, saddle, rr(P.leather, 1));
    inkPath(ctx, saddle, P.ink, 1.2, 0.7);
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(-68, -172);
    ctx.quadraticCurveTo(-52, -176, -36, -172);
    ctx.strokeStyle = rr(P.cream, 0.55);
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.setLineDash([]);

    // saddle springs
    [-62, -44].forEach((sx, si) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const yy = -164 + i * 2.6;
        ctx.moveTo(sx - 3, yy);
        ctx.lineTo(sx + 3, yy + 1.3);
      }
      ctx.strokeStyle = rr(P.chrome, 0.65);
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });

    // rear canvas bag
    const bag = makePath(
      [
        [-104, -158],
        [-86, -154],
        [-82, -132],
        [-93, -127],
        [-106, -134]
      ],
      t,
      35,
      0.8,
      true
    );
    fillPath(ctx, bag, rr(mix(P.leather, P.ink, 0.18), 0.95));
    inkPath(ctx, bag, P.ink, 1.2, 0.6);
    ctx.beginPath();
    ctx.moveTo(-100, -152);
    ctx.lineTo(-86, -148);
    ctx.strokeStyle = rr(P.cream, 0.5);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-90, -141, 2, 0, TAU);
    ctx.fillStyle = rr(P.brass, 0.9);
    ctx.fill();

    // chain + chainring
    drawChain(ctx, P, crank, t);
    drawChainring(ctx, P, t, crank);

    // front basket
    drawBasket(ctx, P, state);

    // bell
    ctx.beginPath();
    ctx.arc(88, -171, 5.4, 0, TAU);
    ctx.fillStyle = rr(P.brass, 0.95);
    ctx.fill();
    ctx.strokeStyle = rr(P.ink, 0.55);
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(86.4, -172.6, 1.7, 0, TAU);
    ctx.fillStyle = rr(P.cream, 0.65);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(92, -168.6);
    ctx.lineTo(96, -166.4);
    ctx.strokeStyle = rr(P.ink, 0.55);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // headlamp on the fork
    const lampGlow = ctx.createRadialGradient(82, -128, 1, 82, -128, 34);
    lampGlow.addColorStop(0, rr(P.sun, 0.28));
    lampGlow.addColorStop(0.45, rr(P.sun, 0.08));
    lampGlow.addColorStop(1, rr(P.sun, 0));
    ctx.fillStyle = lampGlow;
    ctx.beginPath();
    ctx.arc(82, -128, 34, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(82, -128, 6, 0, TAU);
    ctx.fillStyle = rr(P.brass, 0.98);
    ctx.fill();
    ctx.strokeStyle = rr(P.ink, 0.5);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(83.6, -129.6, 3.4, 0, TAU);
    ctx.fillStyle = rr(P.sun, 0.9);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(78, -128);
    ctx.lineTo(72, -132);
    ctx.strokeStyle = rr(P.ink, 0.4);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // brake cable
    ctx.beginPath();
    ctx.moveTo(80, -164);
    ctx.quadraticCurveTo(90, -136, 94, -96);
    ctx.quadraticCurveTo(96, -82, 104, -74);
    ctx.strokeStyle = rr(P.ink, 0.28);
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  function drawBasket(ctx, P, state) {
    const t = state.t;
    ctx.save();
    ctx.translate(100, -148);
    const basket = makePath(
      [
        [-18, 8],
        [18, 8],
        [14, 24],
        [-14, 24]
      ],
      t,
      41,
      0.8,
      true
    );
    fillPath(ctx, basket, rr(P.basket, 0.96));
    inkPath(ctx, basket, P.ink, 1.2, 0.6);

    ctx.save();
    ctx.clip(basket);
    ctx.strokeStyle = rr(P.frameDeep, 0.28);
    ctx.lineWidth = 1;
    for (let i = -22; i <= 22; i += 6) {
      ctx.beginPath();
      ctx.moveTo(i, 4);
      ctx.lineTo(i + 7, 28);
      ctx.stroke();
    }
    for (let i = 8; i < 25; i += 6) {
      ctx.beginPath();
      ctx.moveTo(-20, i);
      ctx.lineTo(20, i);
      ctx.stroke();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.ellipse(0, 8, 19, 4.4, 0, 0, TAU);
    ctx.strokeStyle = rr(P.frameDeep, 0.45);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // flowers
    const flowers = [
      { x: -8, y: -14, h: 26, c: P.flowerA, r: 4.4 },
      { x: 4, y: -18, h: 30, c: P.flowerB, r: 4.1 },
      { x: 12, y: -10, h: 22, c: P.flowerC, r: 3.8 }
    ];
    flowers.forEach((f, i) => {
      const sway = Math.sin(t * 2.2 + i * 1.7) * (1.6 + state.speed * 0.8);
      ctx.beginPath();
      ctx.moveTo(f.x * 0.55, 7);
      ctx.quadraticCurveTo(f.x + sway * 0.4, 7 + f.y * 0.5, f.x + sway, 7 + f.y - 2);
      ctx.strokeStyle = rr(P.treeNear, 0.8);
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const fx = f.x + sway;
      const fy = 7 + f.y - 2;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU + i;
        ctx.beginPath();
        ctx.ellipse(fx + Math.cos(a) * f.r * 0.8, fy + Math.sin(a) * f.r * 0.8, f.r * 0.65, f.r * 0.45, a, 0, TAU);
        ctx.fillStyle = rr(f.c, 0.92);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(fx, fy, f.r * 0.34, 0, TAU);
      ctx.fillStyle = rr(P.brass, 0.95);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawLeg(ctx, P, state, hip, pedal, behind, seed) {
    const t = state.t;
    const ankle = [pedal[0] + 1.5, pedal[1] - 6.5];
    let dx = ankle[0] - hip[0];
    let dy = ankle[1] - hip[1];
    let d = Math.hypot(dx, dy) || 1;
    const l1 = 62;
    const l2 = 82;
    const maxD = l1 + l2 - 0.5;
    if (d > maxD) {
      ankle[0] = hip[0] + (dx / d) * maxD;
      ankle[1] = hip[1] + (dy / d) * maxD;
      dx = ankle[0] - hip[0];
      dy = ankle[1] - hip[1];
      d = maxD;
    }
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const ux = dx / d;
    const uy = dy / d;
    const bx = hip[0] + ux * a;
    const by = hip[1] + uy * a;
    const k1 = [bx - uy * h, by + ux * h];
    const k2 = [bx + uy * h, by - ux * h];
    const knee = k1[0] > k2[0] ? k1 : k2;

    const shade = behind ? 0.82 : 1;
    const thighG = ctx.createLinearGradient(hip[0], hip[1], knee[0], knee[1]);
    thighG.addColorStop(0, rr(mix(P.pelican, P.pelicanShade, behind ? 0.55 : 0.2), shade));
    thighG.addColorStop(0.5, rr(mix(P.pelican, P.pelicanShade, behind ? 0.35 : 0.14), shade));
    thighG.addColorStop(0.84, rr(mix(P.pelican, P.pelicanShade, behind ? 0.4 : 0.28), shade));
    thighG.addColorStop(1, rr(mix(P.pelicanShade, P.feet, behind ? 0.25 : 0.4), shade));
    limb(ctx, P, hip, knee, 18, 11, thighG, t, seed + 3, behind ? 0.4 : 0.72);
    limb(ctx, P, knee, ankle, 8.8, 5.2, rr(mix(P.feet, P.pelicanShade, behind ? 0.3 : 0.06), shade), t, seed + 4, behind ? 0.4 : 0.65);

    // feathered trousers at the hip
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(hip[0] - 11 + i * 5, hip[1] + 1);
      ctx.quadraticCurveTo(hip[0] - 6 + i * 5, hip[1] + 9, hip[0] + 1 + i * 4, hip[1] + 5);
      ctx.quadraticCurveTo(hip[0] - 2 + i * 4, hip[1] + 1, hip[0] - 11 + i * 5, hip[1] + 1);
      ctx.fillStyle = rr(mix(P.pelican, P.pelicanShade, 0.24 + i * 0.05), shade);
      ctx.fill();
      ctx.strokeStyle = rr(P.ink, behind ? 0.2 : 0.32);
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(knee[0], knee[1], 3.8, 0, TAU);
    ctx.fillStyle = rr(mix(P.pelican, P.feet, behind ? 0.3 : 0.16), shade);
    ctx.fill();
    ctx.strokeStyle = rr(P.ink, behind ? 0.3 : 0.55);
    ctx.lineWidth = 1;
    ctx.stroke();

    // feather cuff
    ctx.beginPath();
    ctx.moveTo(knee[0] - 5, knee[1] + 3);
    ctx.quadraticCurveTo(knee[0], knee[1] + 8, knee[0] + 5, knee[1] + 3);
    ctx.strokeStyle = rr(P.pelicanShade, behind ? 0.4 : 0.6);
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // subtle scales on the orange shin
    ctx.strokeStyle = rr(P.ink, behind ? 0.12 : 0.22);
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 2; i++) {
      const sx1 = knee[0] + (ankle[0] - knee[0]) * (0.45 + i * 0.2);
      const sy1 = knee[1] + (ankle[1] - knee[1]) * (0.45 + i * 0.2);
      ctx.beginPath();
      ctx.moveTo(sx1 - 3.4, sy1 - 1.2);
      ctx.lineTo(sx1 + 3.4, sy1 + 1.2);
      ctx.stroke();
    }

    // webbed foot
    ctx.save();
    ctx.translate(ankle[0], ankle[1]);
    ctx.scale(1.22, 1.16);
    const foot = makePath(
      [
        [-4, 0],
        [9, 1],
        [18, 6],
        [17, 11],
        [4, 12],
        [-5, 7]
      ],
      t,
      seed + 8,
      0.5,
      true
    );
    fillPath(ctx, foot, rr(mix(P.feet, P.ink, behind ? 0.25 : 0.04), shade));
    inkPath(ctx, foot, P.ink, 1, behind ? 0.35 : 0.6);
    ctx.beginPath();
    ctx.moveTo(1, 3);
    ctx.lineTo(8, 10.4);
    ctx.moveTo(7, 2);
    ctx.lineTo(13, 9.6);
    ctx.moveTo(12, 3);
    ctx.lineTo(16, 8.4);
    ctx.strokeStyle = rr(P.ink, behind ? 0.25 : 0.45);
    ctx.lineWidth = 0.8;
    ctx.stroke();
    // hind toe
    ctx.beginPath();
    ctx.moveTo(-3, 6);
    ctx.quadraticCurveTo(-8, 8, -9, 11.5);
    ctx.strokeStyle = rr(P.ink, behind ? 0.22 : 0.38);
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();
  }

  function drawScarf(ctx, P, state, bob) {
    const t = state.t;
    const wave = Math.sin(t * 4.2 + state.crank * 0.9) * (2 + state.speed * 1.4);
    const wave2 = Math.sin(t * 3.4 + 1.7) * (1.6 + state.speed);

    const r1 = makePath(
      [
        [11, -227 + bob * 0.4],
        [2, -236 + wave * 0.5],
        [-14, -240 - wave],
        [-26, -236 + wave * 1.2],
        [-30, -231 + wave]
      ],
      t,
      51,
      0.5,
      false
    );
    ctx.strokeStyle = rr(P.scarf, 0.92);
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.stroke(r1);
    ctx.strokeStyle = rr(P.scarfLight, 0.55);
    ctx.lineWidth = 2.2;
    ctx.setLineDash([5, 7]);
    ctx.stroke(r1);
    ctx.setLineDash([]);

    const r2 = makePath(
      [
        [9, -224 + bob * 0.4],
        [0, -230 + wave2],
        [-12, -232 - wave2],
        [-20, -229 + wave2 * 1.2]
      ],
      t,
      52,
      0.5,
      false
    );
    ctx.strokeStyle = rr(mix(P.scarf, P.scarfLight, 0.18), 0.9);
    ctx.lineWidth = 5.4;
    ctx.stroke(r2);

    // forked tips
    ctx.fillStyle = rr(P.scarf, 0.92);
    ctx.beginPath();
    ctx.moveTo(-29, -238 + wave * 1.2);
    ctx.lineTo(-37, -241 + wave * 1.35);
    ctx.lineTo(-32, -232 + wave * 1.1);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-19, -232 + wave2);
    ctx.lineTo(-26, -228 + wave2 * 1.2);
    ctx.lineTo(-20, -223 + wave2);
    ctx.closePath();
    ctx.fill();
  }

  function drawPelican(ctx, P, state, bob) {
    const t = state.t;
    const crank = state.crank;

    // grounding shadow between the bird and the saddle
    ctx.save();
    ctx.translate(-49, -172);
    ctx.scale(1, 0.16);
    const ground = ctx.createRadialGradient(0, 0, 2, 0, 0, 42);
    ground.addColorStop(0, rr(P.shadow, 0.24));
    ground.addColorStop(0.7, rr(P.shadow, 0.1));
    ground.addColorStop(1, rr(P.shadow, 0));
    ctx.fillStyle = ground;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, TAU);
    ctx.fill();
    ctx.restore();

    // tail feathers
    const tail = makePath(
      [
        [-68, -208 + bob * 0.6],
        [-86, -212 + bob * 0.7],
        [-98, -205 + bob * 0.5],
        [-90, -199 + bob * 0.5],
        [-95, -191 + bob * 0.4],
        [-81, -195 + bob * 0.4],
        [-79, -188 + bob * 0.3],
        [-62, -197 + bob * 0.5]
      ],
      t,
      61,
      0.9,
      true
    );
    fillPath(ctx, tail, rr(mix(P.pelican, P.pelicanShade, 0.2), 0.98));
    inkPath(ctx, tail, P.ink, 1.3, 0.6);
    ctx.beginPath();
    ctx.moveTo(-86, -204);
    ctx.quadraticCurveTo(-92, -198, -90, -194);
    ctx.moveTo(-94, -207);
    ctx.quadraticCurveTo(-100, -202, -98, -198);
    ctx.strokeStyle = rr(P.pelicanShade, 0.55);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // body — long, low teardrop with a full breast
    const bodyPts = [
      [6, -222 + bob * 0.5],
      [-18, -236 + bob * 0.6],
      [-50, -234 + bob * 0.6],
      [-76, -220 + bob * 0.5],
      [-86, -202 + bob * 0.4],
      [-78, -186 + bob * 0.5],
      [-48, -174 + bob * 0.7],
      [-14, -172 + bob * 0.8],
      [6, -184 + bob * 0.7],
      [12, -204 + bob * 0.6]
    ];
    const body = makePath(bodyPts, t, 62, 0.9, true);
    const bg = ctx.createLinearGradient(-68, -240, 22, -168);
    bg.addColorStop(0, rr(P.pelican, 1));
    bg.addColorStop(0.55, rr(P.pelican, 0.98));
    bg.addColorStop(1, rr(mix(P.pelican, P.pelicanShade, 0.55), 0.99));
    fillPath(ctx, body, bg);

    ctx.save();
    ctx.clip(body);
    const under = ctx.createLinearGradient(0, -186, 0, -168);
    under.addColorStop(0, rr(P.pelicanShade, 0));
    under.addColorStop(1, rr(P.pelicanShade, 0.6));
    ctx.fillStyle = under;
    ctx.fillRect(-100, -196, 130, 40);

    // soft chest feathers
    ctx.strokeStyle = rr(P.pelicanShade, 0.22);
    ctx.lineWidth = 0.9;
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(-16 + i * 10 + row * 4, -184 + row * 8 + bob * 0.5, 5.6, 0.3, Math.PI - 0.3);
        ctx.stroke();
      }
    }

    // warm-grey mantle across the back
    const mantle = ctx.createLinearGradient(-70, -238, 10, -200);
    mantle.addColorStop(0, rr(mix(P.wing, P.pelicanShade, 0.1), 0.5));
    mantle.addColorStop(1, rr(P.pelican, 0));
    ctx.fillStyle = mantle;
    ctx.fillRect(-100, -244, 130, 54);
    ctx.restore();
    inkPath(ctx, body, P.ink, 1.6, 0.72);

    // soft shadow beneath the folded wing
    const wingShadow = ctx.createRadialGradient(-44, -198, 3, -44, -198, 52);
    wingShadow.addColorStop(0, rr(P.pelicanShade, 0.24));
    wingShadow.addColorStop(0.6, rr(P.pelicanShade, 0.1));
    wingShadow.addColorStop(1, rr(P.pelicanShade, 0));
    ctx.fillStyle = wingShadow;
    ctx.beginPath();
    ctx.ellipse(-44, -198 + bob * 0.5, 58, 17, -0.12, 0, TAU);
    ctx.fill();

    // dark pelican flight feathers under the folded wing
    for (let i = 0; i < 4; i++) {
      const bx = -50 - i * 6;
      const by = -214 + i * 4.2 + bob * 0.5;
      const tx = -98 + i * 3.6;
      const ty = -212 + i * 5.4 + bob * 0.5;
      const feather = makePath(
        [
          [bx, by - 5],
          [tx + 2, ty],
          [tx, ty + 2.5],
          [bx - 5, by + 9]
        ],
        t,
        79 + i,
        0.7,
        true
      );
      fillPath(ctx, feather, rr(mix(P.ink, P.wing, 0.32 + i * 0.05), 0.9));
      inkPath(ctx, feather, P.ink, 0.9, 0.42);
    }

    // folded wing cover with a scalloped trailing edge
    const wing = makePath(
      [
        [4, -224 + bob * 0.5],
        [-18, -236 + bob * 0.6],
        [-48, -234 + bob * 0.6],
        [-74, -222 + bob * 0.5],
        [-84, -208 + bob * 0.5],
        [-76, -201 + bob * 0.5],
        [-64, -203 + bob * 0.5],
        [-52, -197 + bob * 0.5],
        [-40, -200 + bob * 0.5],
        [-28, -195 + bob * 0.5],
        [-16, -198 + bob * 0.5],
        [-4, -201 + bob * 0.5],
        [4, -208 + bob * 0.5]
      ],
      t,
      63,
      0.7,
      true
    );
    const wg = ctx.createLinearGradient(-70, -238, 0, -194);
    wg.addColorStop(0, rr(mix(P.pelican, P.wing, 0.28), 0.98));
    wg.addColorStop(0.55, rr(mix(P.pelican, P.wing, 0.13), 0.98));
    wg.addColorStop(1, rr(P.pelican, 0.98));
    fillPath(ctx, wing, wg);
    inkPath(ctx, wing, P.ink, 1.2, 0.52);

    // feather divisions fanning toward the trailing edge
    for (let i = 0; i < 5; i++) {
      const fx = -4 - i * 15;
      ctx.beginPath();
      ctx.moveTo(fx + 8, -224 + i * 3.6 + bob * 0.5);
      ctx.quadraticCurveTo(fx - 14, -210 + i * 3.8, fx - 32, -199 + i * 1.1 + bob * 0.5);
      ctx.strokeStyle = rr(P.pelicanShade, i % 2 ? 0.3 : 0.42);
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // a darker trailing edge grounds the wing against the body
    ctx.beginPath();
    ctx.moveTo(-80, -202 + bob * 0.5);
    ctx.quadraticCurveTo(-56, -186 + bob * 0.5, -28, -189 + bob * 0.5);
    ctx.strokeStyle = rr(mix(P.wing, P.ink, 0.35), 0.42);
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // leading-edge highlight
    ctx.beginPath();
    ctx.moveTo(-70, -225 + bob * 0.5);
    ctx.quadraticCurveTo(-38, -238 + bob * 0.5, 0, -225 + bob * 0.5);
    ctx.strokeStyle = rr(P.sun, 0.4);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // scarf rides over the back so it reads as tied to the neck
    drawScarf(ctx, P, state, bob);

    // neck — tapered S-curve, filled so it narrows into the shoulder
    const nb = bob * 0.8 + Math.sin(crank * 2 - 0.6) * 0.9;
    const neck = makePath(
      [
        [2, -212 + bob * 0.4],
        [8, -230 + bob * 0.6],
        [14, -252 + nb],
        [22, -272 + nb],
        [34, -285 + nb],
        [45, -291 + nb],
        [54, -284 + nb],
        [43, -267 + nb],
        [33, -246 + nb],
        [24, -227 + bob * 0.6],
        [12, -214 + bob * 0.4]
      ],
      t,
      64,
      0.5,
      true
    );
    const ng = ctx.createLinearGradient(2, -214, 52, -290);
    ng.addColorStop(0, rr(mix(P.pelican, P.pelicanShade, 0.16), 1));
    ng.addColorStop(0.55, rr(P.pelican, 1));
    ng.addColorStop(1, rr(P.pelican, 1));
    fillPath(ctx, neck, ng);
    inkPath(ctx, neck, P.ink, 1.5, 0.62);

    // shading down the back of the neck + a few shoulder feathers
    ctx.beginPath();
    ctx.moveTo(2, -216 + bob * 0.4);
    ctx.quadraticCurveTo(12, -252, 33, -284 + nb);
    ctx.strokeStyle = rr(P.pelicanShade, 0.38);
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.strokeStyle = rr(P.pelicanShade, 0.5);
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(4 + i * 4.2, -222 - i * 6 + bob * 0.4);
      ctx.quadraticCurveTo(9 + i * 4.2, -226 - i * 6 + bob * 0.4, 14 + i * 4.2, -224 - i * 6 + bob * 0.4);
      ctx.stroke();
    }

    // head group — nudged up along the new neck
    ctx.save();
    ctx.translate(11, -19);
    const headC = [33, -267 + nb];
    const head = makePath(blobPts(headC[0], headC[1], 20, 18, 65, 0.07, 0.08, 20, t), t, 65, 0.5, true);
    const hg = ctx.createRadialGradient(headC[0] + 5, headC[1] - 6, 2, headC[0], headC[1], 18);
    hg.addColorStop(0, rr(P.pelican, 1));
    hg.addColorStop(1, rr(mix(P.pelican, P.pelicanShade, 0.25), 1));
    fillPath(ctx, head, hg);
    ctx.save();
    ctx.clip(head);
    const cap = ctx.createRadialGradient(headC[0] + 4, headC[1] - 9, 1, headC[0] + 2, headC[1] - 2, 20);
    cap.addColorStop(0, rr(P.sun, 0.3));
    cap.addColorStop(0.6, rr(P.sun, 0.1));
    cap.addColorStop(1, rr(P.sun, 0));
    ctx.fillStyle = cap;
    ctx.fillRect(headC[0] - 20, headC[1] - 22, 44, 44);
    // soft cheek tone under the eye
    const cheek = ctx.createRadialGradient(headC[0] + 7, headC[1] + 3, 1, headC[0] + 6, headC[1] + 2, 12);
    cheek.addColorStop(0, rr(P.pelicanShade, 0.26));
    cheek.addColorStop(1, rr(P.pelicanShade, 0));
    ctx.fillStyle = cheek;
    ctx.fillRect(headC[0] - 20, headC[1] - 22, 44, 44);
    ctx.restore();
    inkPath(ctx, head, P.ink, 1.4, 0.72);

    // soft nape feathers
    ctx.strokeStyle = rr(P.pelicanShade, 0.7);
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(23, -277 + nb);
    ctx.quadraticCurveTo(15, -282 + nb, 9, -278 + nb);
    ctx.moveTo(26, -272 + nb);
    ctx.quadraticCurveTo(19, -276 + nb, 14, -272 + nb);
    ctx.stroke();

    // beak
    const beak = makePath(
      [
        [42, -276 + nb],
        [66, -275 + nb],
        [92, -269 + nb],
        [112, -261 + nb],
        [120, -255 + nb],
        [118, -250 + nb],
        [110, -250 + nb],
        [96, -255 + nb],
        [74, -259 + nb],
        [52, -264 + nb],
        [43, -266 + nb]
      ],
      t,
      66,
      0.4,
      true
    );
    const beakG = ctx.createLinearGradient(44, -278, 112, -254);
    beakG.addColorStop(0, rr(P.beak, 1));
    beakG.addColorStop(0.6, rr(P.beak, 0.98));
    beakG.addColorStop(1, rr(P.beakEdge, 0.98));
    fillPath(ctx, beak, beakG);
    inkPath(ctx, beak, P.ink, 1.3, 0.68);

    // soft shadow where the upper mandible overhangs the pouch
    ctx.beginPath();
    ctx.moveTo(52, -264 + nb);
    ctx.quadraticCurveTo(80, -259 + nb, 112, -252 + nb);
    ctx.strokeStyle = rr(mix(P.beakEdge, P.ink, 0.28), 0.28);
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.stroke();

    const pouch = makePath(
      [
        [43, -266 + nb],
        [46, -254 + nb],
        [58, -242 + nb],
        [79, -233 + nb],
        [99, -237 + nb],
        [114, -249 + nb],
        [118, -252 + nb],
        [108, -254 + nb],
        [92, -251 + nb],
        [72, -254 + nb],
        [54, -262 + nb]
      ],
      t,
      67,
      0.6,
      true
    );
    const pouchG = ctx.createLinearGradient(50, -262, 102, -242);
    pouchG.addColorStop(0, rr(mix(P.pouch, P.pelican, 0.15), 0.96));
    pouchG.addColorStop(0.6, rr(P.pouch, 0.96));
    pouchG.addColorStop(1, rr(mix(P.pouch, P.beakEdge, 0.25), 0.96));
    fillPath(ctx, pouch, pouchG);
    inkPath(ctx, pouch, P.ink, 1.1, 0.55);

    ctx.strokeStyle = rr(P.beakEdge, 0.55);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(50, -256 + nb);
    ctx.quadraticCurveTo(72, -248 + nb, 96, -246 + nb);
    ctx.moveTo(62, -255 + nb);
    ctx.quadraticCurveTo(80, -249 + nb, 102, -247 + nb);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(48, -262 + nb);
    ctx.quadraticCurveTo(66, -249 + nb, 90, -241 + nb);
    ctx.strokeStyle = rr(P.cream, 0.22);
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // gape line + warm upper ridge
    ctx.beginPath();
    ctx.moveTo(44, -266 + nb);
    ctx.quadraticCurveTo(62, -265 + nb, 80, -260 + nb);
    ctx.strokeStyle = rr(mix(P.beakEdge, P.ink, 0.25), 0.4);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(48, -274 + nb);
    ctx.quadraticCurveTo(78, -269 + nb, 108, -258 + nb);
    ctx.strokeStyle = rr(P.sun, 0.4);
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // nostril + hook
    ctx.beginPath();
    ctx.moveTo(57, -276 + nb);
    ctx.quadraticCurveTo(61, -274 + nb, 61, -271 + nb);
    ctx.strokeStyle = rr(P.ink, 0.4);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(116, -257 + nb);
    ctx.quadraticCurveTo(122, -254 + nb, 117, -251 + nb);
    ctx.strokeStyle = rr(P.beakEdge, 0.8);
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // eye
    const blink = (t + 1.7) % 5.6 < 0.12;
    const ex = headC[0] + 7;
    const ey = headC[1] - 6;
    if (blink) {
      ctx.beginPath();
      ctx.moveTo(ex - 3.4, ey);
      ctx.quadraticCurveTo(ex, ey + 1.4, ex + 3.4, ey);
      ctx.strokeStyle = rr(P.ink, 0.85);
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(ex, ey, 4.7, 0, TAU);
      ctx.fillStyle = rr(mix(P.sun, P.pelican, 0.55), 0.7);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex, ey, 3.4, 0, TAU);
      ctx.fillStyle = rr(mix(P.ink, P.frameDeep, 0.3), 0.96);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ex - 1.15, ey - 1.15, 1.15, 0, TAU);
      ctx.fillStyle = 'rgba(255,252,244,0.95)';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(ex - 4.6, ey - 5.4);
    ctx.quadraticCurveTo(ex + 1, ey - 7.4, ex + 5, ey - 5);
    ctx.strokeStyle = rr(P.pelicanShade, 0.8);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // neck scarf knot
    const knot = makePath(blobPts(10, -230 + bob * 0.5, 6.6, 5, 68, 0.14, -0.2, 14, t), t, 68, 0.5, true);
    fillPath(ctx, knot, rr(P.scarf, 0.98));
    inkPath(ctx, knot, P.ink, 1.1, 0.5);
    ctx.beginPath();
    ctx.arc(8, -232, 2.1, 0, TAU);
    ctx.fillStyle = rr(P.scarfLight, 0.75);
    ctx.fill();

    // near wing reaching for the bar
    const wingPts = [
      [2, -224 + bob * 0.4],
      [28, -216 + bob * 0.3],
      [49, -193 + bob * 0.2],
      [60, -172],
      [65, -164],
      [51, -176],
      [31, -192],
      [9, -208],
      [-8, -215 + bob * 0.4]
    ];
    const arm = makePath(wingPts, t, 69, 0.7, true);
    const ag = ctx.createLinearGradient(0, -226, 60, -168);
    ag.addColorStop(0, rr(P.pelican, 1));
    ag.addColorStop(0.65, rr(mix(P.pelican, P.pelicanShade, 0.2), 1));
    ag.addColorStop(1, rr(mix(P.wing, P.pelican, 0.5), 1));
    fillPath(ctx, arm, ag);
    inkPath(ctx, arm, P.ink, 1.4, 0.7);

    // layered primaries trailing back under the elbow
    for (let i = 0; i < 3; i++) {
      const p = makePath(
        [
          [40 + i * 4, -196 + i * 4],
          [16 + i * 5, -208 + i * 6],
          [12 + i * 4, -200 + i * 5],
          [30 + i * 3, -190 + i * 4]
        ],
        t,
        74 + i,
        0.6,
        true
      );
      fillPath(ctx, p, rr(mix(P.wing, P.cream, 0.4), 0.85));
      inkPath(ctx, p, P.ink, 1, 0.42);
    }

    ctx.strokeStyle = rr(mix(P.wing, P.ink, 0.16), 0.55);
    ctx.lineWidth = 1.05;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(37 + i * 5, -190 + i * 3);
      ctx.quadraticCurveTo(49 + i * 4, -179 + i * 2, 57 + i * 2, -169);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(44, -196);
    ctx.quadraticCurveTo(48, -187, 50, -178);
    ctx.strokeStyle = rr(P.pelicanShade, 0.75);
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6, -223);
    ctx.quadraticCurveTo(30, -213, 52, -181);
    ctx.strokeStyle = rr(P.cream, 0.3);
    ctx.lineWidth = 2;
    ctx.stroke();

    // feather tips at the wrist
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(58 + i * 2.4, -171 + i * 1.8, 6.2, 2.3, 0.5, 0, TAU);
      ctx.fillStyle = rr(mix(P.wing, P.pelican, 0.55), 0.85);
      ctx.fill();
    }

    // feather fingers over grip
    const hand = makePath(blobPts(60, -170, 8.2, 5.4, 70, 0.1, 0.15, 12, t), t, 70, 0.4, true);
    fillPath(ctx, hand, rr(mix(P.pelican, P.pelicanShade, 0.18), 1));
    inkPath(ctx, hand, P.ink, 1.1, 0.55);
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.ellipse(63.5 + i * 2.6, -166.5 + i * 2.2, 5.2, 2.6, 0.55, 0, TAU);
      ctx.fillStyle = rr(mix(P.pelican, P.pelicanShade, 0.26), 0.95);
      ctx.fill();
    }

    // warm rim light from the low sun
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-72, -228 + bob * 0.5);
    ctx.quadraticCurveTo(-30, -242 + bob * 0.6, 8, -228 + bob * 0.5);
    ctx.strokeStyle = rr(P.sun, 0.55);
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(headC[0] + 12.5, headC[1] - 20.5, 12.6, -2.35, -0.55);
    ctx.strokeStyle = rr(P.sun, 0.55);
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(7, -222 + bob * 0.4);
    ctx.quadraticCurveTo(31, -213, 51, -184);
    ctx.strokeStyle = rr(P.sun, 0.42);
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // near leg last so it rides over the frame
    const nearPedal = pedalAt(state.crank);
    const nearHip = [-38, -171 + bob * 0.6];
    drawLeg(ctx, P, state, nearHip, nearPedal, false, 80);
  }

  function drawRider(ctx, P, L, state) {
    const crank = state.crank;
    const bob = Math.sin(crank * 2) * 2.4 + Math.sin(crank * 0.5) * 0.5;

    ctx.save();
    ctx.translate(L.bikeX, L.groundY);
    ctx.scale(L.scale, L.scale);

    drawWheel(ctx, P, REAR.x, REAR.y, state.wheel, state.wheelSpeed, L.scale);
    drawWheel(ctx, P, FRONT.x, FRONT.y, state.wheel + 0.4, state.wheelSpeed, L.scale);
    drawFender(ctx, P, REAR.x, REAR.y, -1);
    drawFender(ctx, P, FRONT.x, FRONT.y, 1);

    // far side of the drivetrain sits behind the frame
    drawCrank(ctx, P, crank + Math.PI, false, state.t, 71);
    drawLeg(ctx, P, state, [-48, -169 + bob * 0.5], pedalAt(crank + Math.PI), true, 72);

    drawFrame(ctx, P, state, crank);
    drawCrank(ctx, P, crank, true, state.t, 73);
    drawPelican(ctx, P, state, bob);

    ctx.restore();
  }

  function drawShadow(ctx, P, L, state) {
    const s = L.scale;
    const long = clamp(1 + (P.sunY - 0.26) * 2.4, 0.72, 1.42);
    ctx.save();
    ctx.translate(L.bikeX, L.groundY);

    const cast = ctx.createRadialGradient(0, 0, 8, 0, 0, 230);
    cast.addColorStop(0, rr(P.shadow, 0.36));
    cast.addColorStop(0.42, rr(P.shadow, 0.22));
    cast.addColorStop(1, rr(P.shadow, 0));
    ctx.save();
    ctx.translate(-62 * s * long, 5 * s);
    ctx.scale(long, 0.115);
    ctx.fillStyle = cast;
    ctx.beginPath();
    ctx.arc(0, 0, 230 * s, 0, TAU);
    ctx.fill();
    ctx.restore();

    // darker, narrower shadow stretching away from the low sun
    const stretch = ctx.createRadialGradient(0, 0, 2, 0, 0, 155);
    stretch.addColorStop(0, rr(P.shadow, 0.32));
    stretch.addColorStop(0.5, rr(P.shadow, 0.14));
    stretch.addColorStop(1, rr(P.shadow, 0));
    ctx.save();
    ctx.translate(-64 * s * long, 4 * s);
    ctx.scale(long * 1.06, 0.12);
    ctx.fillStyle = stretch;
    ctx.beginPath();
    ctx.arc(0, 0, 155 * s, 0, TAU);
    ctx.fill();
    ctx.restore();

    [REAR.x, FRONT.x].forEach((wx) => {
      const contact = ctx.createRadialGradient(0, 0, 1, 0, 0, 38);
      contact.addColorStop(0, rr(P.shadow, 0.5));
      contact.addColorStop(0.55, rr(P.shadow, 0.24));
      contact.addColorStop(1, rr(P.shadow, 0));
      ctx.save();
      ctx.translate(wx * s, 3 * s);
      ctx.scale(1, 0.2);
      ctx.fillStyle = contact;
      ctx.beginPath();
      ctx.arc(0, 0, 38 * s, 0, TAU);
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.ellipse(wx * s, 1.5 * s, 25 * s, 3.4 * s, 0, 0, TAU);
      ctx.fillStyle = rr(P.shadow, 0.26);
      ctx.fill();
    });

    ctx.restore();
  }

  window.PelicanRider = { draw: drawRider, drawShadow };
})();
