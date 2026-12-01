/* Coastal 2D scene: layered parallax, hand-painted light, pelican + bicycle. */
(() => {
  'use strict';

  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });
  const TAU = Math.PI * 2;

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const rr = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }
  function hash2(a, b) {
    return hash(a * 1.37 + b * 17.17);
  }
  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
  }

  const MOODS = [
    {
      id: 'dawn',
      name: '晨光',
      clock: '06:24',
      sunX: 0.72,
      sunY: 0.3,
      sunSize: 0.82,
      skyTop: '#9DB9D6',
      skyMid: '#D9D4E3',
      skyLow: '#F7CDC0',
      haze: '#FBE5DA',
      cloud: '#FFF4EC',
      cloudShade: '#E9C9C2',
      sun: '#FFF1D6',
      sunEdge: '#F3B995',
      glow: '#F2B29B',
      seaTop: '#7F9FB0',
      seaBottom: '#B7AE9D',
      seaHaze: '#E7D2BE',
      seaGlint: '#FFE6C8',
      farLand: '#9CB1AF',
      midLand: '#7C968B',
      nearLand: '#5F7A6C',
      treeFar: '#6D8B7C',
      treeMid: '#526E5F',
      treeNear: '#405C4C',
      grassFar: '#88A07C',
      grassMid: '#66815F',
      grassNear: '#45604C',
      grassInk: '#2F473A',
      pathTop: '#E3C9A6',
      pathBottom: '#C09A6E',
      pathLine: '#A17E59',
      flowerA: '#E28470',
      flowerB: '#F7E8D2',
      flowerC: '#DCA25F',
      ink: '#494235',
      softInk: '#635747',
      pelican: '#FFF9F0',
      pelicanShade: '#E5CFBB',
      pelicanCool: '#C9C4BE',
      wing: '#DCCBB9',
      beak: '#F2A861',
      beakEdge: '#D87940',
      pouch: '#F4B279',
      feet: '#E79151',
      scarf: '#D86A50',
      scarfLight: '#F1A78E',
      frame: '#3A6862',
      frameDeep: '#244741',
      chrome: '#F6EAD7',
      cream: '#F7EAD7',
      leather: '#A8623F',
      brass: '#D8A25A',
      basket: '#C6965F',
      shadow: '#4A4033',
      dust: '#EAD3B7',
      warm: '#F7C79E',
      cool: '#8FA9BE',
      ray: '#FFE3C0'
    },
    {
      id: 'noon',
      name: '午后',
      clock: '13:10',
      sunX: 0.72,
      sunY: 0.165,
      sunSize: 0.72,
      skyTop: '#6FB5E0',
      skyMid: '#B7DDEC',
      skyLow: '#EEF0D3',
      haze: '#F8F2DE',
      cloud: '#FFFDF4',
      cloudShade: '#D8E0D4',
      sun: '#FFFBE2',
      sunEdge: '#FFE2A0',
      glow: '#FFE7AE',
      seaTop: '#5E9BB3',
      seaBottom: '#A6C6B4',
      seaHaze: '#DAE7D7',
      seaGlint: '#FFF4CE',
      farLand: '#9CB9AD',
      midLand: '#6F9684',
      nearLand: '#4F7A62',
      treeFar: '#6F927C',
      treeMid: '#4F7560',
      treeNear: '#2E5538',
      grassFar: '#82A75F',
      grassMid: '#5C8A4C',
      grassNear: '#37623A',
      grassInk: '#29492F',
      pathTop: '#EED6AC',
      pathBottom: '#CBA976',
      pathLine: '#B08D63',
      flowerA: '#E86F55',
      flowerB: '#FFF7E4',
      flowerC: '#E0A33F',
      ink: '#3F4438',
      softInk: '#5A5C48',
      pelican: '#FFFDF6',
      pelicanShade: '#E7D7C0',
      pelicanCool: '#C6CDC7',
      wing: '#E0D8C5',
      beak: '#F6B25E',
      beakEdge: '#DD8334',
      pouch: '#F8BC78',
      feet: '#EE9A4E',
      scarf: '#D95E42',
      scarfLight: '#F6A585',
      frame: '#2F6A64',
      frameDeep: '#1E4A44',
      chrome: '#FFF6E3',
      cream: '#FFF7E6',
      leather: '#B06A43',
      brass: '#E0B062',
      basket: '#CFA36A',
      shadow: '#49402F',
      dust: '#F2DFC0',
      warm: '#FFE9BC',
      cool: '#7FA9C4',
      ray: '#FFF0C9'
    },
    {
      id: 'dusk',
      name: '暮色',
      clock: '18:42',
      sunX: 0.79,
      sunY: 0.375,
      sunSize: 1.16,
      skyTop: '#7489B4',
      skyMid: '#D49FA0',
      skyLow: '#F8AD6F',
      haze: '#F9C58C',
      cloud: '#FFEBDD',
      cloudShade: '#D9A9A1',
      sun: '#FFDFA6',
      sunEdge: '#FF955C',
      glow: '#FF955C',
      seaTop: '#547D8D',
      seaBottom: '#A98A6C',
      seaHaze: '#DDB28F',
      seaGlint: '#FFD7A0',
      farLand: '#7E9399',
      midLand: '#5A716F',
      nearLand: '#405A52',
      treeFar: '#5A7769',
      treeMid: '#41604F',
      treeNear: '#2B4237',
      grassFar: '#6B7F5E',
      grassMid: '#49604A',
      grassNear: '#2F4837',
      grassInk: '#21362B',
      pathTop: '#DFB184',
      pathBottom: '#B47E55',
      pathLine: '#96694A',
      flowerA: '#E8785D',
      flowerB: '#FBEAD3',
      flowerC: '#E3A05C',
      ink: '#3B382F',
      softInk: '#574D3F',
      pelican: '#FFF7EA',
      pelicanShade: '#E2C3A6',
      pelicanCool: '#C4BDB6',
      wing: '#D8BFA8',
      beak: '#F5A65C',
      beakEdge: '#DC763B',
      pouch: '#F7B277',
      feet: '#E98E4C',
      scarf: '#D85A48',
      scarfLight: '#F2A086',
      frame: '#355F59',
      frameDeep: '#213F3A',
      chrome: '#F8E7CE',
      cream: '#F8E7CF',
      leather: '#A85F3B',
      brass: '#DE9F4F',
      basket: '#C49157',
      shadow: '#453A2C',
      dust: '#EBC9A6',
      warm: '#FFCB94',
      cool: '#7E8DAE',
      ray: '#FFC993'
    }
  ];

  function makePalette(def) {
    const p = {};
    for (const key in def) {
      const v = def[key];
      if (typeof v === 'string' && v[0] === '#') p[key] = hexToRgb(v);
      else p[key] = v;
    }
    return p;
  }

  const palettes = MOODS.map(makePalette);
  const pal = {};
  let targetPal = {};
  for (const key in palettes[2]) {
    pal[key] = Array.isArray(palettes[2][key]) ? palettes[2][key].slice() : palettes[2][key];
    targetPal[key] = palettes[2][key];
  }

  const state = {
    W: 0,
    H: 0,
    dpr: 1,
    t: 0,
    last: 0,
    distance: 0,
    speed: 1,
    playing: true,
    crank: 0,
    wheel: 0,
    wheelSpeed: 0,
    mood: 2,
    mouse: { x: 0, y: 0, tx: 0, ty: 0 },
    dust: [],
    dustAcc: 0,
    hintTimer: 0
  };

  const L = {
    W: 0,
    H: 0,
    compact: false,
    scale: 1,
    bikeX: 0,
    groundY: 0,
    horizon: 0,
    seaBottom: 0,
    pathTop: 0
  };

  const CLOUDS = [
    { x: 0.17, y: 0.2, s: 1.5, a: 0.75 },
    { x: 0.46, y: 0.11, s: 0.85, a: 0.42 },
    { x: 0.69, y: 0.27, s: 1.05, a: 0.55 },
    { x: 0.9, y: 0.15, s: 1.3, a: 0.62 }
  ];

  let grainPattern = null;
  let paperPattern = null;

  function buildGrain() {
    const c = document.createElement('canvas');
    c.width = 180;
    c.height = 180;
    const g = c.getContext('2d');
    const id = g.createImageData(180, 180);
    for (let i = 0; i < id.data.length; i += 4) {
      const v = 108 + Math.random() * 74;
      id.data[i] = v;
      id.data[i + 1] = v;
      id.data[i + 2] = v;
      id.data[i + 3] = 255;
    }
    g.putImageData(id, 0, 0);
    grainPattern = ctx.createPattern(c, 'repeat');

    // broad, cloudy pigment variation for a hand-painted surface
    const small = document.createElement('canvas');
    small.width = 48;
    small.height = 48;
    const sg = small.getContext('2d');
    const sid = sg.createImageData(48, 48);
    for (let i = 0; i < sid.data.length; i += 4) {
      const v = 86 + Math.random() * 92;
      sid.data[i] = v;
      sid.data[i + 1] = v;
      sid.data[i + 2] = v;
      sid.data[i + 3] = 255;
    }
    sg.putImageData(sid, 0, 0);
    const pc = document.createElement('canvas');
    pc.width = 512;
    pc.height = 512;
    const pg = pc.getContext('2d');
    pg.imageSmoothingEnabled = true;
    pg.drawImage(small, 0, 0, 512, 512);
    paperPattern = ctx.createPattern(pc, 'repeat');
  }

  function resize() {
    state.W = window.innerWidth;
    state.H = window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(state.W * state.dpr);
    canvas.height = Math.round(state.H * state.dpr);
    canvas.style.width = state.W + 'px';
    canvas.style.height = state.H + 'px';
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

    const W = state.W;
    const H = state.H;
    const short = H < 520;
    const compact = W < 700 || short;
    L.W = W;
    L.H = H;
    L.compact = compact;
    L.scale = clamp(Math.min(W / 1060, H / 760), short ? 0.46 : 0.62, 1.5);
    L.bikeX = W * (short ? 0.6 : compact ? 0.5 : 0.465);
    L.groundY = H * (short ? 0.68 : compact ? 0.775 : 0.835);
    L.horizon = H * 0.52;
    L.seaBottom = H * 0.615;
    L.pathTop = H * (short ? 0.62 : compact ? 0.7 : 0.72);
  }

  function applyPalette(dt) {
    const k = 1 - Math.exp(-dt * 3.1);
    for (const key in targetPal) {
      const b = targetPal[key];
      if (Array.isArray(b)) {
        const a = pal[key];
        a[0] += (b[0] - a[0]) * k;
        a[1] += (b[1] - a[1]) * k;
        a[2] += (b[2] - a[2]) * k;
      } else {
        pal[key] += (b - pal[key]) * k;
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* background                                                          */
  /* ------------------------------------------------------------------ */

  function drawSky() {
    const { W, H, horizon } = L;
    const sky = ctx.createLinearGradient(0, 0, 0, horizon + 50);
    sky.addColorStop(0, rr(pal.skyTop, 1));
    sky.addColorStop(0.48, rr(pal.skyMid, 1));
    sky.addColorStop(0.82, rr(pal.skyLow, 1));
    sky.addColorStop(1, rr(pal.haze, 1));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizon + 70);

    const sx = pal.sunX * W + state.mouse.x * 6;
    const sy = pal.sunY * H;
    const sr = H * 0.05 * pal.sunSize;

    ctx.save();
    const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.52);
    glow.addColorStop(0, rr(pal.sun, 0.52));
    glow.addColorStop(0.12, rr(pal.glow, 0.34));
    glow.addColorStop(0.36, rr(pal.glow, 0.12));
    glow.addColorStop(1, rr(pal.glow, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, horizon + 80);
    ctx.restore();

    const core = ctx.createRadialGradient(sx - sr * 0.22, sy - sr * 0.26, sr * 0.1, sx, sy, sr * 1.05);
    core.addColorStop(0, 'rgba(255,253,246,0.98)');
    core.addColorStop(0.4, rr(pal.sun, 0.98));
    core.addColorStop(1, rr(pal.sunEdge, 0.92));
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, TAU);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sx, sy, sr * 1.22, 0, TAU);
    ctx.strokeStyle = rr(pal.sun, 0.2);
    ctx.lineWidth = 1;
    ctx.stroke();

    // clouds
    const span = W * 1.5;
    CLOUDS.forEach((c, ci) => {
      let x = ((c.x * W - state.distance * 0.014 - state.t * 2.4 - ci * 7) % span + span) % span - W * 0.24 + state.mouse.x * 10;
      const y = c.y * H;
      const base = H * 0.052 * c.s;
      const puffs = [
        [0, 0, 1],
        [0.72, -0.16, 0.68],
        [-0.7, 0.06, 0.74],
        [0.28, 0.18, 0.58],
        [-0.28, -0.24, 0.5]
      ];
      puffs.forEach((p, pi) => {
        const px = x + p[0] * base * 1.15;
        const py = y + p[1] * base * 0.8;
        const rad = base * p[2];
        const g = ctx.createRadialGradient(px - rad * 0.3, py - rad * 0.36, rad * 0.05, px, py, rad * 1.08);
        g.addColorStop(0, rr(pal.cloud, 0.5 * c.a));
        g.addColorStop(0.55, rr(pal.cloud, 0.26 * c.a));
        g.addColorStop(1, rr(pal.cloud, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(px, py, rad * 1.24, rad * 0.62, 0, 0, TAU);
        ctx.fill();
        if (pi === 2) {
          ctx.fillStyle = rr(pal.cloudShade, 0.09 * c.a);
          ctx.beginPath();
          ctx.ellipse(px, py + rad * 0.34, rad * 1.1, rad * 0.26, 0, 0, TAU);
          ctx.fill();
        }
      });
    });

    // high, wind-stretched cirrus
    for (let i = 0; i < 6; i++) {
      const span2 = W * 1.6;
      let x = ((hash2(i, 1.4) * W - state.distance * 0.018 - state.t * 1.6) % span2 + span2) % span2 - W * 0.3 + state.mouse.x * 8;
      const y = H * (0.05 + hash2(i, 2.8) * 0.24);
      const len = W * (0.08 + hash2(i, 3.6) * 0.14);
      const arch = (hash2(i, 4.4) - 0.5) * H * 0.018;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.4, y - arch, x + len, y + arch * 0.4);
      ctx.strokeStyle = rr(pal.cloud, 0.07);
      ctx.lineWidth = 1.4 + hash2(i, 6.6) * 1.8;
      ctx.stroke();
    }
  }

  function drawSea() {
    const { W, horizon, seaBottom } = L;
    const g = ctx.createLinearGradient(0, horizon, 0, seaBottom);
    g.addColorStop(0, rr(pal.seaHaze, 0.96));
    g.addColorStop(0.16, rr(pal.seaTop, 0.95));
    g.addColorStop(1, rr(mix(pal.seaBottom, pal.haze, 0.18), 0.95));
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, W, seaBottom - horizon + 2);

    // horizon haze
    const hz = ctx.createLinearGradient(0, horizon - 34, 0, horizon + 42);
    hz.addColorStop(0, rr(pal.haze, 0));
    hz.addColorStop(0.46, rr(pal.haze, 0.5));
    hz.addColorStop(1, rr(pal.haze, 0));
    ctx.fillStyle = hz;
    ctx.fillRect(0, horizon - 34, W, 78);

    ctx.beginPath();
    ctx.moveTo(0, horizon + 0.5);
    ctx.lineTo(W, horizon + 0.5);
    ctx.strokeStyle = rr(pal.haze, 0.6);
    ctx.lineWidth = 1;
    ctx.stroke();

    // wave dashes
    const rows = 15;
    for (let r = 0; r < rows; r++) {
      const f = (r + 1) / rows;
      const y = horizon + 4 + Math.pow(f, 1.55) * (seaBottom - horizon - 8);
      const alpha = 0.12 + f * 0.2;
      const dashW = 6 + f * 23;
      for (let j = 0; j < 13; j++) {
        const wx = j * 160 + hash2(r, j) * 120 + r * 37;
        let x = ((wx - state.distance * 0.055) % (W + 200) + (W + 200)) % (W + 200) - 100 + state.mouse.x * 18;
        if (x < -60 || x > W + 60) continue;
        if (hash2(r * 3.1, j * 1.7) > 0.62) continue;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dashW * (0.5 + hash2(j, r + 9)), y);
        ctx.strokeStyle = rr(pal.seaGlint, alpha * (0.6 + 0.4 * Math.sin(state.t * 1.2 + r)));
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }

    // sun path on the water
    const sx = pal.sunX * W + state.mouse.x * 16;
    for (let i = 0; i < 30; i++) {
      const f = i / 30;
      const y = horizon + 5 + Math.pow(f, 1.7) * (seaBottom - horizon - 8);
      const spread = 16 + f * 80;
      const x = sx + Math.sin(i * 2.3 + state.t * 0.7) * spread * 0.5;
      const len = 2 + f * 24;
      const tw = 0.55 + 0.45 * Math.sin(state.t * 2.2 + i * 1.7);
      ctx.beginPath();
      ctx.moveTo(x - len * 0.5, y);
      ctx.lineTo(x + len * 0.5, y);
      ctx.strokeStyle = rr(pal.seaGlint, (0.16 + f * 0.4) * tw);
      ctx.lineWidth = 1.1 + f * 1.4;
      ctx.stroke();
    }

    // boats
    drawBoat(W * 0.615, horizon + (seaBottom - horizon) * 0.24, 0.72, 0.9);
    drawBoat(W * 0.3, horizon + (seaBottom - horizon) * 0.48, 1, 0.75);
  }

  function drawBoat(x, y, s, a) {
    const bob = Math.sin(state.t * 0.9 + x) * 1.2;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.scale(s, s);
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.moveTo(-9, 0);
    ctx.quadraticCurveTo(0, 4, 11, 0);
    ctx.strokeStyle = rr(pal.ink, 0.45);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1, -1);
    ctx.lineTo(-1, -17);
    ctx.lineTo(9, -3);
    ctx.closePath();
    ctx.fillStyle = rr(pal.cloud, 0.8);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-2, -2);
    ctx.lineTo(-11, -12);
    ctx.lineTo(-2, -10);
    ctx.closePath();
    ctx.fillStyle = rr(pal.cloud, 0.55);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function headlandProfile(t, h) {
    const env = Math.pow(Math.sin(Math.PI * t), 0.72);
    return h * env * (0.68 + 0.2 * Math.sin(t * Math.PI * 3.1 + 1.2) + 0.12 * Math.sin(t * Math.PI * 7.3));
  }

  function drawHeadland() {
    const { W, horizon, H } = L;
    const span = W * 1.7;
    let shift = (state.distance * 0.06) % span;
    for (let k = -1; k <= 1; k++) {
      const cx = W * 0.88 + k * span - shift + state.mouse.x * 12;
      const width = W * 0.4;
      if (cx + width < -100 || cx - width > W + 100) continue;
      const height = H * 0.085;
      const left = cx - width * 0.5;

      ctx.beginPath();
      ctx.moveTo(left, horizon + 2);
      const steps = 34;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        ctx.lineTo(left + t * width, horizon + 2 - headlandProfile(t, height));
      }
      ctx.lineTo(left + width, horizon + 2);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, horizon - height, 0, L.seaBottom);
      g.addColorStop(0, rr(mix(pal.farLand, pal.haze, 0.24), 0.94));
      g.addColorStop(1, rr(mix(pal.farLand, pal.haze, 0.46), 0.9));
      ctx.fillStyle = g;
      ctx.fill();

      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = left + t * width;
        const y = horizon + 2 - headlandProfile(t, height);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = rr(pal.haze, 0.3);
      ctx.lineWidth = 1;
      ctx.stroke();

      // lighthouse near the headland point
      const lt = 0.66;
      const lx = left + lt * width;
      const ly = horizon + 2 - headlandProfile(lt, height);
      const lh = H * 0.026;
      ctx.beginPath();
      ctx.moveTo(lx - 2.4, ly);
      ctx.lineTo(lx - 1.5, ly - lh);
      ctx.lineTo(lx + 1.6, ly - lh);
      ctx.lineTo(lx + 2.6, ly);
      ctx.closePath();
      ctx.fillStyle = rr(pal.cream, 0.85);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(lx, ly - lh, 2.4, Math.PI, 0);
      ctx.fillStyle = rr(pal.scarf, 0.72);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(lx - 3.4, ly - lh * 0.55);
      ctx.lineTo(lx + 3.4, ly - lh * 0.55);
      ctx.strokeStyle = rr(pal.scarf, 0.5);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, ly - lh * 0.74, 8.5, 0, TAU);
      ctx.fillStyle = rr(pal.sun, 0.12);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(lx, ly - lh * 0.74, 1.6, 0, TAU);
      ctx.fillStyle = rr(pal.sun, 0.75);
      ctx.fill();
    }
  }

  function drawIslet() {
    const { W, H, horizon } = L;
    const cx = W * 0.145 + state.mouse.x * 10;
    const w = W * 0.17;
    const h = H * 0.032;
    const left = cx - w / 2;
    ctx.beginPath();
    ctx.moveTo(left, horizon + 1);
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const y = horizon + 1 - h * Math.pow(Math.sin(Math.PI * t), 0.9) * (0.72 + 0.28 * Math.sin(t * Math.PI * 2.6 + 1.1));
      ctx.lineTo(left + t * w, y);
    }
    ctx.lineTo(left + w, horizon + 1);
    ctx.closePath();
    ctx.fillStyle = rr(mix(pal.farLand, pal.haze, 0.46), 0.82);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(left, horizon + 1);
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const y = horizon + 1 - h * Math.pow(Math.sin(Math.PI * t), 0.9) * (0.72 + 0.28 * Math.sin(t * Math.PI * 2.6 + 1.1));
      ctx.lineTo(left + t * w, y);
    }
    ctx.strokeStyle = rr(pal.haze, 0.3);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + w * 0.18, horizon - h * 0.34, 1.4, 4.2, 0.12, 0, TAU);
    ctx.fillStyle = rr(mix(pal.treeFar, pal.haze, 0.4), 0.6);
    ctx.fill();
  }

  function ridgeY(x, base, amp, freq, phase) {
    return (
      base +
      Math.sin(x * freq + phase) * amp +
      Math.sin(x * freq * 2.63 + phase * 1.4) * amp * 0.42 +
      Math.sin(x * freq * 6.1 + phase * 0.6) * amp * 0.16
    );
  }

  function drawRidge(opts) {
    const { W } = L;
    const { base, amp, freq, phase, factor, color, alpha = 1, ticks = true, tickColor } = opts;
    const offset = state.distance * factor + state.mouse.x * factor * 34;
    const startX = -30;
    const endX = W + 30;
    const step = 16;

    ctx.beginPath();
    ctx.moveTo(startX, L.H + 10);
    for (let x = startX; x <= endX; x += step) {
      const y = ridgeY(x + offset, base, amp, freq, phase);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(endX, L.H + 10);
    ctx.closePath();
    ctx.fillStyle = rr(color, alpha);
    ctx.fill();

    ctx.beginPath();
    for (let x = startX; x <= endX; x += step) {
      const y = ridgeY(x + offset, base, amp, freq, phase);
      if (x === startX) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rr(mix(color, pal.haze, 0.35), 0.3);
    ctx.lineWidth = 1.1;
    ctx.stroke();

    if (ticks) {
      for (let x = startX; x <= endX; x += 26) {
        const wx = x + offset;
        const y = ridgeY(wx, base, amp, freq, phase);
        const h = 2.5 + hash2(wx * 0.07, base) * 5;
        ctx.beginPath();
        ctx.moveTo(x + hash2(wx, 2) * 12, y + 1);
        ctx.lineTo(x + hash2(wx, 3) * 12, y - h);
        ctx.strokeStyle = rr(tickColor || pal.grassInk, 0.16);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  function drawCypress(x, baseY, h, light, dark, alpha, detail) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x + h * 0.02, baseY - h * 0.34);
    ctx.strokeStyle = rr(mix(pal.ink, dark, 0.4), 0.55);
    ctx.lineWidth = Math.max(1.1, h * 0.018);
    ctx.stroke();

    const g = ctx.createLinearGradient(x - h * 0.1, baseY - h, x + h * 0.12, baseY - h * 0.1);
    g.addColorStop(0, rr(light, 0.98));
    g.addColorStop(0.55, rr(dark, 0.98));
    g.addColorStop(1, rr(dark, 0.9));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.quadraticCurveTo(x + h * 0.13, baseY - h * 0.72, x + h * 0.12, baseY - h * 0.42);
    ctx.quadraticCurveTo(x + h * 0.14, baseY - h * 0.16, x, baseY - h * 0.1);
    ctx.quadraticCurveTo(x - h * 0.14, baseY - h * 0.18, x - h * 0.13, baseY - h * 0.44);
    ctx.quadraticCurveTo(x - h * 0.12, baseY - h * 0.74, x, baseY - h);
    ctx.closePath();
    ctx.fill();

    if (detail) {
      ctx.strokeStyle = rr(pal.ink, 0.22);
      ctx.lineWidth = 0.9;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(x - h * 0.02, baseY - h * 0.7);
        ctx.quadraticCurveTo(x + h * 0.03, baseY - h * 0.48, x - h * 0.01, baseY - h * 0.25);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawFence(factor, spacing, baseFn, alpha) {
    const offset = state.distance * factor + state.mouse.x * factor * 36;
    const start = Math.floor((offset - 160) / spacing);
    const end = Math.ceil((offset + L.W + 160) / spacing);
    let prev = null;
    for (let i = start; i <= end; i++) {
      const wx = i * spacing + hash2(i, 4.9) * 36;
      const x = wx - offset;
      const y = baseFn(wx) + 1;
      const h = 14 + hash2(i, 7.2) * 13;
      if (x < -60 || x > L.W + 60) {
        prev = null;
        continue;
      }
      ctx.strokeStyle = rr(mix(pal.leather, pal.ink, 0.18), 0.42 * alpha);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.7, y - h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - h + 1);
      ctx.lineTo(x, y - h - 2.4);
      ctx.strokeStyle = rr(pal.cream, 0.35 * alpha);
      ctx.lineWidth = 1;
      ctx.stroke();
      if (prev) {
        [0.56, 0.78].forEach((f) => {
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y - h * f);
          ctx.lineTo(x, y - h * f);
          ctx.strokeStyle = rr(mix(pal.leather, pal.cream, 0.38), 0.34 * alpha);
          ctx.lineWidth = 1;
          ctx.stroke();
        });
      }
      prev = { x, y, h };
    }
  }

  function drawOlive(x, baseY, h, light, dark, alpha, detail) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const lean = (hash(x * 0.13) - 0.5) * h * 0.16;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + lean * 0.4, baseY - h * 0.18, x + lean, baseY - h * 0.34);
    ctx.strokeStyle = rr(mix(pal.ink, pal.leather, 0.25), 0.55);
    ctx.lineWidth = Math.max(1, h * 0.02);
    ctx.stroke();

    const cx = x + lean;
    const cy = baseY - h * 0.52;
    const blobs = [
      [0, 0, 0.42],
      [-0.2, 0.07, 0.32],
      [0.22, 0.05, 0.34],
      [0.02, -0.1, 0.3]
    ];
    blobs.forEach((b, i) => {
      const bx = cx + b[0] * h;
      const by = cy + b[1] * h;
      const rad = b[2] * h;
      const g = ctx.createRadialGradient(bx - rad * 0.3, by - rad * 0.4, rad * 0.1, bx, by, rad);
      g.addColorStop(0, rr(light, 0.95));
      g.addColorStop(0.72, rr(dark, 0.92));
      g.addColorStop(1, rr(dark, 0.55));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(bx, by, rad, rad * 0.78, (hash2(i, x) - 0.5) * 0.5, 0, TAU);
      ctx.fill();
    });

    if (detail) {
      ctx.strokeStyle = rr(pal.ink, 0.22);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + (hash2(i, 2) - 0.5) * h * 0.8, cy - h * 0.2 + i * h * 0.12);
        ctx.lineTo(cx + (hash2(i, 5) - 0.5) * h * 0.9, cy - h * 0.16 + i * h * 0.12);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawTreeLayer(factor, spacing, baseFn, hMin, hMax, light, dark, alpha, detail) {
    const offset = state.distance * factor + state.mouse.x * factor * 34;
    const start = Math.floor((offset - 140) / spacing);
    const end = Math.ceil((offset + L.W + 140) / spacing);
    for (let i = start; i <= end; i++) {
      const wx = i * spacing + hash(i * 2.3 + 1.7) * spacing * 0.72;
      const x = wx - offset;
      if (x < -120 || x > L.W + 120) continue;
      const baseY = baseFn(wx) + 2;
      const h = (hMin + hash(i * 5.7 + 2.1) * (hMax - hMin)) * L.H;
      if (hash(i * 7.1 + 4.4) < 0.62) {
        drawCypress(x, baseY, h, light, dark, alpha, detail);
      } else {
        drawOlive(x, baseY, h * 0.95, light, dark, alpha, detail);
      }
    }
  }

  function drawMeadow() {
    const { H, W, seaBottom } = L;
    const farBase = H * 0.642;
    const midBase = H * 0.676;
    const nearBase = H * 0.703;

    // solid field band so the sea and hills always meet cleanly
    const band = ctx.createLinearGradient(0, seaBottom - 8, 0, L.pathTop + 6);
    band.addColorStop(0, rr(mix(pal.grassFar, pal.haze, 0.42), 1));
    band.addColorStop(0.5, rr(mix(pal.grassFar, pal.grassMid, 0.55), 1));
    band.addColorStop(1, rr(pal.grassNear, 1));
    ctx.fillStyle = band;
    ctx.fillRect(0, seaBottom - 8, W, L.pathTop - seaBottom + 14);

    drawRidge({
      base: farBase,
      amp: H * 0.019,
      freq: 0.0022,
      phase: 0.7,
      factor: 0.18,
      color: mix(pal.grassFar, pal.haze, 0.26),
      alpha: 0.96
    });
    drawTreeLayer(
      0.2,
      150,
      (x) => ridgeY(x, farBase, H * 0.019, 0.0022, 0.7),
      0.02,
      0.042,
      mix(pal.treeFar, pal.haze, 0.16),
      mix(pal.treeFar, pal.haze, 0.36),
      0.9,
      false
    );

    drawRidge({
      base: midBase,
      amp: H * 0.015,
      freq: 0.0031,
      phase: 2.1,
      factor: 0.35,
      color: mix(pal.grassFar, pal.grassMid, 0.6),
      alpha: 0.98
    });
    drawTreeLayer(
      0.38,
      220,
      (x) => ridgeY(x, midBase, H * 0.015, 0.0031, 2.1),
      0.038,
      0.078,
      pal.treeMid,
      mix(pal.treeNear, pal.treeMid, 0.2),
      0.96,
      true
    );

    drawRidge({
      base: nearBase,
      amp: H * 0.011,
      freq: 0.0044,
      phase: 4.4,
      factor: 0.62,
      color: mix(pal.grassMid, pal.grassNear, 0.55),
      alpha: 1,
      tickColor: pal.grassInk
    });

    drawFence(0.55, 230, (x) => ridgeY(x, nearBase, H * 0.011, 0.0044, 4.4), 0.8);

    // painterly field texture: short grass strokes on the middle slope
    const texOffset = state.distance * 0.34 + state.mouse.x * 22;
    for (let i = 0; i < 130; i++) {
      const wx = i * 25 + hash2(i, 1.7) * 22;
      const x = wx - texOffset;
      if (x < -20 || x > W + 20) continue;
      const top = ridgeY(wx + texOffset, midBase, H * 0.015, 0.0031, 2.1);
      const y = top + 5 + hash2(i, 3.1) * (L.pathTop - top - 8);
      if (y > L.pathTop - 1) continue;
      const len = 3 + hash2(i, 5.2) * 7;
      const lean = (hash2(i, 7.3) - 0.5) * 5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.4, y - len * 0.55, x + lean, y - len);
      ctx.strokeStyle = rr(hash2(i, 2.4) > 0.55 ? pal.grassMid : pal.grassInk, 0.2);
      ctx.lineWidth = 0.9;
      ctx.stroke();
      if (hash2(i, 8.1) > 0.9) {
        ctx.beginPath();
        ctx.arc(x + lean, y - len, 1.1, 0, TAU);
        ctx.fillStyle = rr(i % 2 ? pal.flowerB : pal.flowerA, 0.5);
        ctx.fill();
      }
    }

    // flower specks on the slope
    const offset = state.distance * 0.5 + state.mouse.x * 20;
    for (let i = 0; i < 70; i++) {
      const wx = i * 53 + hash(i * 3.7) * 40;
      const x = wx - offset;
      if (x < -20 || x > L.W + 20) continue;
      const y = ridgeY(x + offset, midBase, H * 0.015, 0.0031, 2.1) + 3 + hash2(i, 4) * H * 0.035;
      if (y > L.pathTop - 4) continue;
      const col = i % 5 === 0 ? pal.flowerB : i % 3 === 0 ? pal.flowerA : pal.flowerC;
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + hash2(i, 7) * 1.3, 0, TAU);
      ctx.fillStyle = rr(col, 0.55);
      ctx.fill();
    }

    // warm shadow band beneath the meadow
    const sh = ctx.createLinearGradient(0, nearBase, 0, L.pathTop);
    sh.addColorStop(0, rr(pal.grassInk, 0));
    sh.addColorStop(1, rr(pal.grassInk, 0.16));
    ctx.fillStyle = sh;
    ctx.fillRect(0, nearBase, L.W, L.pathTop - nearBase + 2);
  }

  /* ------------------------------------------------------------------ */
  /* path + foreground                                                   */
  /* ------------------------------------------------------------------ */

  function pathEdgeY(wx) {
    return L.pathTop + Math.sin(wx * 0.0042) * 5 + Math.sin(wx * 0.011 + 1.7) * 2.6;
  }

  function drawPath() {
    const { W, H, pathTop } = L;
    const offset = state.distance;
    const path = new Path2D();
    path.moveTo(-20, H + 20);
    for (let x = -20; x <= W + 20; x += 18) {
      const y = pathEdgeY(x + offset);
      path.lineTo(x, y);
    }
    path.lineTo(W + 20, H + 20);
    path.closePath();
    const g = ctx.createLinearGradient(0, pathTop, 0, H);
    g.addColorStop(0, rr(pal.pathTop, 1));
    g.addColorStop(0.5, rr(mix(pal.pathTop, pal.pathBottom, 0.5), 1));
    g.addColorStop(1, rr(pal.pathBottom, 1));
    ctx.fillStyle = g;
    ctx.fill(path);

    ctx.save();
    ctx.clip(path);
    const lipShadow = ctx.createLinearGradient(0, pathTop - 2, 0, pathTop + 52);
    lipShadow.addColorStop(0, rr(pal.grassInk, 0.24));
    lipShadow.addColorStop(0.5, rr(pal.grassInk, 0.08));
    lipShadow.addColorStop(1, rr(pal.grassInk, 0));
    ctx.fillStyle = lipShadow;
    ctx.fillRect(0, pathTop - 4, W, 60);

    const gloss = ctx.createLinearGradient(0, H * 0.7, 0, H);
    gloss.addColorStop(0, rr(pal.warm, 0));
    gloss.addColorStop(1, rr(pal.warm, 0.1));
    ctx.fillStyle = gloss;
    ctx.fillRect(0, H * 0.7, W, H * 0.3);

    // soft tonal patches in the packed earth
    for (let i = 0; i < 11; i++) {
      const wx = i * 173 + hash2(i, 1.9) * 90;
      const x = ((wx - offset * 0.98) % (W + 260) + (W + 260)) % (W + 260) - 130;
      const y = pathTop + 20 + hash2(i, 4.2) * (H - pathTop - 26);
      const rx = 26 + hash2(i, 2.6) * 58;
      const ry = 5 + hash2(i, 6.4) * 11;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (hash2(i, 7.1) - 0.5) * 0.18, 0, TAU);
      ctx.fillStyle = rr(i % 2 ? pal.pathLine : pal.cream, 0.085);
      ctx.fill();
    }

    // fine cracks wandering through the earth
    for (let i = 0; i < 6; i++) {
      const wx = i * 310 + hash2(i, 3.3) * 180;
      const x = ((wx - offset * 1.02) % (W + 320) + (W + 320)) % (W + 320) - 160;
      const y = pathTop + 26 + hash2(i, 5.6) * (H - pathTop - 34);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 22, y + 5, x + 34, y + 2);
      ctx.quadraticCurveTo(x + 52, y - 2, x + 68, y + 6);
      ctx.strokeStyle = rr(pal.pathLine, 0.18);
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // soft, long shadows crossing the path
    for (let i = 0; i < 3; i++) {
      const sx = (((i * 560 + 220 - offset * 0.72) % (W + 760)) + (W + 760)) % (W + 760) - 380;
      ctx.save();
      ctx.translate(sx, pathTop);
      ctx.rotate(0.15);
      const sg = ctx.createLinearGradient(0, 0, 0, H - pathTop);
      sg.addColorStop(0, rr(pal.grassInk, 0));
      sg.addColorStop(0.4, rr(pal.grassInk, 0.055));
      sg.addColorStop(1, rr(pal.grassInk, 0));
      ctx.fillStyle = sg;
      ctx.fillRect(-80, 0, 160, H - pathTop);
      ctx.restore();
    }
    ctx.restore();

    // sunlit lip
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 18) {
      const y = pathEdgeY(x + offset);
      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = rr(pal.cream, 0.55);
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.strokeStyle = rr(pal.grassInk, 0.16);
    ctx.lineWidth = 3;
    ctx.setLineDash([18, 26]);
    ctx.lineDashOffset = -offset * 0.3;
    ctx.stroke();
    ctx.setLineDash([]);

    // soft ruts
    [0.46, 0.73].forEach((f, ri) => {
      const yBase = pathTop + (H - pathTop) * f;
      const rut = new Path2D();
      for (let x = -20; x <= W + 20; x += 22) {
        const y = yBase + Math.sin((x + offset) * 0.006 + ri * 2) * 3;
        if (x === -20) rut.moveTo(x, y);
        else rut.lineTo(x, y);
      }
      ctx.strokeStyle = rr(pal.pathLine, 0.075);
      ctx.lineWidth = 22;
      ctx.stroke(rut);
      ctx.strokeStyle = rr(pal.pathLine, 0.13);
      ctx.lineWidth = 1.2;
      ctx.stroke(rut);
      ctx.strokeStyle = rr(pal.cream, 0.08);
      ctx.lineWidth = 6;
      ctx.stroke(rut);
    });

    // pebbles
    const spacing = 44;
    const start = Math.floor((offset - 100) / spacing);
    const end = Math.ceil((offset + W + 100) / spacing);
    for (let i = start; i <= end; i++) {
      const wx = i * spacing + hash2(i, 1.3) * 40;
      const x = wx - offset;
      if (x < -10 || x > W + 10) continue;
      const y = pathTop + 14 + hash2(i, 8.2) * (H - pathTop - 22);
      const big = hash2(i, 6.1) > 0.82;
      const rw = (1 + hash2(i, 4.4) * 3.4) * (big ? 1.9 : 1);
      const rh = rw * (0.4 + hash2(i, 2.2) * 0.25);
      ctx.beginPath();
      ctx.ellipse(x + 1.4, y + rh * 0.5, rw * 1.1, rh * 0.7, 0, 0, TAU);
      ctx.fillStyle = rr(pal.pathLine, 0.12);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x, y, rw, rh, hash2(i, 5.5), 0, TAU);
      ctx.fillStyle = rr(pal.pathLine, big ? 0.5 : 0.36);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(x - rw * 0.28, y - rh * 0.32, rw * 0.52, rh * 0.4, 0, 0, TAU);
      ctx.fillStyle = rr(pal.cream, big ? 0.55 : 0.38);
      ctx.fill();

      if (hash2(i, 9.7) > 0.7) {
        const lx = x + (hash2(i, 1.1) - 0.5) * 12;
        const ly = y + (hash2(i, 2.8) - 0.5) * 10;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.quadraticCurveTo(lx + 3, ly - 2.6, lx + 6, ly + 0.4);
        ctx.quadraticCurveTo(lx + 3, ly + 2.2, lx, ly);
        ctx.fillStyle = rr(hash2(i, 4) > 0.5 ? pal.flowerC : pal.grassNear, 0.32);
        ctx.fill();
      }
    }

    // small dry tufts growing through the earth
    for (let i = 0; i < 16; i++) {
      const wx = i * 149 + hash2(i, 4.4) * 90;
      const x = ((wx - offset * 1.03) % (W + 220) + (W + 220)) % (W + 220) - 110;
      const y = pathTop + 24 + hash2(i, 6.7) * (H - pathTop - 34);
      const sway = Math.sin(state.t * 1.4 + i) * 1.8;
      for (let b = 0; b < 3; b++) {
        const hh = 5 + hash2(i, b) * 10;
        ctx.beginPath();
        ctx.moveTo(x + b * 2, y);
        ctx.quadraticCurveTo(x + b * 2 + sway * 0.4, y - hh * 0.6, x + b * 2 + sway + (b - 1) * 3, y - hh);
        ctx.strokeStyle = rr(b === 0 ? pal.grassMid : pal.grassNear, 0.45);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // grass tufts along the lip
    const tuftSpacing = 27;
    const tStart = Math.floor((offset - 80) / tuftSpacing);
    const tEnd = Math.ceil((offset + W + 80) / tuftSpacing);
    for (let i = tStart; i <= tEnd; i++) {
      const wx = i * tuftSpacing + hash2(i, 9.1) * 16;
      const x = wx - offset;
      if (x < -40 || x > W + 40) continue;
      const y = pathEdgeY(wx) + 1;
      const n = 2 + Math.floor(hash2(i, 3.3) * 4);
      for (let b = 0; b < n; b++) {
        const sway = Math.sin(state.t * 1.5 + i + b) * 2.4;
        const h = 8 + hash2(i, b + 2) * 22;
        ctx.beginPath();
        ctx.moveTo(x + b * 2.4 - 2, y);
        ctx.quadraticCurveTo(x + b * 2.4 + sway * 0.4, y - h * 0.6, x + b * 2.4 + sway, y - h);
        ctx.strokeStyle = rr(b % 3 === 0 ? pal.grassMid : pal.grassNear, 0.62);
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      if (hash2(i, 5.1) > 0.78) {
        ctx.beginPath();
        ctx.arc(x + 3, y - 14, 1.4, 0, TAU);
        ctx.fillStyle = rr(i % 2 ? pal.flowerA : pal.flowerB, 0.75);
        ctx.fill();
      }
    }

    // low shrubs sitting along the lip of the path
    const shrubSpacing = 520;
    const sStart = Math.floor((offset - 200) / shrubSpacing);
    const sEnd = Math.ceil((offset + W + 200) / shrubSpacing);
    for (let i = sStart; i <= sEnd; i++) {
      const wx = i * shrubSpacing + hash2(i, 2.9) * 260;
      const x = wx - offset;
      if (x < -80 || x > W + 80) continue;
      const y = pathEdgeY(wx) + 2;
      const h = 12 + hash2(i, 4.7) * 18;
      const tone = mix(pal.grassNear, pal.grassInk, 0.22);
      for (let b = 0; b < 4; b++) {
        const bx = x + (hash2(i, b + 1) - 0.5) * h * 0.9;
        const by = y - h * (0.2 + hash2(i, b + 3) * 0.42);
        const rad = h * (0.26 + hash2(i, b + 5) * 0.24);
        ctx.beginPath();
        ctx.ellipse(bx, by, rad, rad * 0.7, 0, 0, TAU);
        ctx.fillStyle = rr(b === 0 ? mix(tone, pal.haze, 0.22) : tone, 0.86);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 1.5, y - h * 0.3);
      ctx.strokeStyle = rr(pal.grassInk, 0.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // sunlit wash over the path
    const wash = ctx.createLinearGradient(W * 0.45, pathTop, W, H);
    wash.addColorStop(0, rr(pal.warm, 0));
    wash.addColorStop(0.65, rr(pal.warm, 0.09));
    wash.addColorStop(1, rr(pal.warm, 0.02));
    ctx.fillStyle = wash;
    ctx.fillRect(0, pathTop, W, H - pathTop);
  }

  function drawStoneWall() {
    const { W, pathTop } = L;
    const offset = state.distance * 0.72 + state.mouse.x * 46;
    const spacing = 24;
    const start = Math.floor((offset - 90) / spacing);
    const end = Math.ceil((offset + W + 90) / spacing);
    const wallG = ctx.createLinearGradient(0, pathTop - 20, 0, pathTop + 12);
    wallG.addColorStop(0, rr(mix(pal.cream, pal.pathLine, 0.45), 0.7));
    wallG.addColorStop(1, rr(mix(pal.pathLine, pal.ink, 0.3), 0.72));
    ctx.fillStyle = wallG;
    ctx.strokeStyle = rr(pal.ink, 0.26);
    ctx.lineWidth = 0.9;
    for (let i = start; i <= end; i++) {
      if (hash2(i, 3.1) < 0.22) continue;
      const wx = i * spacing + hash2(i, 1.7) * 12;
      const x = wx - offset;
      if (x < -40 || x > W + 40) continue;
      const h = 6 + hash2(i, 5.2) * 5;
      const w = spacing * (0.66 + hash2(i, 8.4) * 0.26);
      const base = pathTop + 7 + Math.sin((wx + offset) * 0.01) * 2;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.5, base);
      ctx.quadraticCurveTo(x - w * 0.55, base - h * 0.55, x - w * 0.34, base - h);
      ctx.quadraticCurveTo(x - w * 0.05, base - h * 1.12, x + w * 0.24, base - h * 0.96);
      ctx.quadraticCurveTo(x + w * 0.52, base - h * 0.62, x + w * 0.5, base);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  function blade(x, baseY, h, width, bend, colorTop, colorBottom, alpha) {
    ctx.beginPath();
    ctx.moveTo(x - width * 0.5, baseY);
    ctx.quadraticCurveTo(x + bend * 0.18 - width * 0.32, baseY - h * 0.58, x + bend, baseY - h);
    ctx.quadraticCurveTo(x + bend * 0.18 + width * 0.42, baseY - h * 0.52, x + width * 0.5, baseY);
    ctx.closePath();
    const g = ctx.createLinearGradient(x, baseY, x + bend, baseY - h);
    g.addColorStop(0, rr(colorBottom, alpha));
    g.addColorStop(0.72, rr(colorTop, alpha));
    g.addColorStop(1, rr(mix(colorTop, pal.warm, 0.22), alpha));
    ctx.fillStyle = g;
    ctx.fill();

    if (width > 2.6) {
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.quadraticCurveTo(x + bend * 0.35, baseY - h * 0.5, x + bend * 0.92, baseY - h * 0.96);
      ctx.strokeStyle = rr(pal.grassInk, alpha * 0.22);
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }
  }

  function drawForegroundClump(x, baseY, h, seed, side) {
    const swayBase = Math.sin(state.t * 1.18 + seed) * (2 + state.speed * 2.1);
    const count = 3 + Math.floor(hash2(seed, 1.2) * 3);

    // one soft, out-of-focus blade for depth
    blade(
      x - h * 0.05,
      baseY,
      h * 0.9,
      7.5,
      swayBase * 0.7,
      mix(pal.grassNear, pal.haze, 0.16),
      pal.grassInk,
      0.18
    );

    for (let i = 0; i < count; i++) {
      const bh = h * (0.5 + hash2(seed * 1.7, i + 1) * 0.5);
      const bw = 1.2 + hash2(seed, i + 8) * 2.1;
      const bend = (hash2(seed * 2.1, i + 3) - 0.5) * bh * 0.62 + swayBase * (0.5 + hash2(seed, i) * 0.5);
      const bx = x + (hash2(seed * 2.7, i + 5) - 0.5) * h * 0.17;
      blade(
        bx,
        baseY,
        bh,
        bw,
        bend,
        side ? pal.grassMid : pal.grassNear,
        pal.grassInk,
        0.92
      );
    }

    // drooping wild-oat stems
    if (hash2(seed, 3.8) > 0.35) {
      const stemCount = 1 + (hash2(seed, 2.1) > 0.6 ? 1 : 0);
      for (let i = 0; i < stemCount; i++) {
        const sh = h * (1.02 + hash2(seed, i + 4) * 0.16);
        const sx = x + swayBase * 1.4 + (hash2(seed * 3.2, i + 2) - 0.5) * h * 0.34;
        const sy = baseY - sh;
        ctx.beginPath();
        ctx.moveTo(x, baseY);
        ctx.quadraticCurveTo(x + swayBase * 0.5, baseY - sh * 0.62, sx, sy);
        ctx.strokeStyle = rr(pal.grassMid, 0.75);
        ctx.lineWidth = 1;
        ctx.stroke();
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.ellipse(sx + k * 2.4, sy + k * 1.9, 1.15, 3.1, 0.55, 0, TAU);
          ctx.fillStyle = rr(pal.flowerC, 0.4);
          ctx.fill();
        }
      }
    }

    // poppy or cosmos
    if (hash2(seed, 7.7) > 0.42) {
      const ph = h * (0.52 + hash2(seed, 1.1) * 0.25);
      const px = x + (hash2(seed, 4.5) - 0.5) * h * 0.28;
      const py = baseY - ph;
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.quadraticCurveTo(x + (px - x) * 0.3, baseY - ph * 0.55, px, py);
      ctx.strokeStyle = rr(pal.grassNear, 0.8);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      const petal = hash2(seed, 9.1) > 0.5 ? pal.flowerA : pal.flowerB;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU + 0.4;
        ctx.beginPath();
        ctx.ellipse(px + Math.cos(a) * 5.2, py + Math.sin(a) * 5.2, 5.2, 4.2, a, 0, TAU);
        ctx.fillStyle = rr(petal, 0.9);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, TAU);
      ctx.fillStyle = rr(mix(pal.ink, pal.flowerC, 0.45), 0.9);
      ctx.fill();
    }
  }

  function drawForeground() {
    const { W, H, compact } = L;
    const offset = state.distance * 1.42 + state.mouse.x * 72;
    const spacing = 430;
    const start = Math.floor((offset - 260) / spacing);
    const end = Math.ceil((offset + W + 260) / spacing);
    for (let i = start; i <= end; i++) {
      const wx = i * spacing + hash2(i, 5.7) * 250;
      const x = wx - offset;
      if (x < -200 || x > W + 200) continue;
      const side = x < W * 0.26 || x > W * 0.74;
      if (!side && hash2(i, 2.2) > 0.18) continue;
      if (!side && Math.abs(x - L.bikeX) < W * 0.24) continue;
      const h = side
        ? H * (compact ? 0.13 + hash2(i, 4.4) * 0.08 : 0.14 + hash2(i, 4.4) * 0.12)
        : H * (0.035 + hash2(i, 3.3) * 0.035);
      const baseY = H + 12 - hash2(i, 6.6) * 26;
      drawForegroundClump(x, baseY, h, i * 2.7, side);
    }

    // gentle framing clusters in the extreme corners
    drawForegroundClump(W * 0.032, H + 24, H * (compact ? 0.18 : 0.24), 9.7, true);
    drawForegroundClump(W * 0.966, H + 20, H * (compact ? 0.16 : 0.22), 24.3, true);

    // fine grass fringe along the bottom edge
    const fringeOffset = state.distance * 1.62 + state.mouse.x * 86;
    for (let i = 0; i < 40; i++) {
      const wx = i * 46 + hash2(i, 3.9) * 34;
      const x = wx - fringeOffset;
      if (x < -30 || x > W + 30) continue;
      const fh = H * (0.025 + hash2(i, 6.2) * 0.06);
      const sway = Math.sin(state.t * 1.7 + i) * 2.2;
      for (let b = 0; b < 2; b++) {
        blade(
          x + b * 3,
          H + 8,
          fh * (0.7 + hash2(i, b) * 0.4),
          1.4 + hash2(i, b + 4) * 1.2,
          sway + (b - 0.5) * 7,
          pal.grassMid,
          pal.grassInk,
          0.6
        );
      }
    }

    // low wildflowers scattered along the near verge
    const fOffset = state.distance * 1.7 + state.mouse.x * 92;
    for (let i = 0; i < 15; i++) {
      const span = W + 160;
      const x = ((i * 137 + hash2(i, 2.1) * 120 - fOffset) % span + span) % span - 80;
      const stemH = 16 + hash2(i, 5.4) * 46;
      const topY = H + 6 - stemH;
      const sway = Math.sin(state.t * 1.4 + i) * 2;
      ctx.beginPath();
      ctx.moveTo(x, H + 10);
      ctx.quadraticCurveTo(x + sway * 0.4, (H + topY) * 0.5, x + sway, topY);
      ctx.strokeStyle = rr(pal.grassNear, 0.55);
      ctx.lineWidth = 1.1;
      ctx.stroke();
      const petal = i % 3 === 0 ? pal.flowerA : i % 3 === 1 ? pal.flowerB : pal.flowerC;
      const r = 2.8 + hash2(i, 3.7) * 3.6;
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * TAU + i;
        ctx.beginPath();
        ctx.ellipse(x + sway + Math.cos(a) * r * 0.9, topY + Math.sin(a) * r * 0.9, r * 0.72, r * 0.5, a, 0, TAU);
        ctx.fillStyle = rr(petal, 0.82);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(x + sway, topY, r * 0.34, 0, TAU);
      ctx.fillStyle = rr(pal.brass, 0.85);
      ctx.fill();
    }

    // soft, out-of-focus pollen in the near corners
    const bok = ctx.createRadialGradient(W * 0.04, H * 0.9, 0, W * 0.04, H * 0.9, H * 0.32);
    bok.addColorStop(0, rr(pal.ray, 0.09));
    bok.addColorStop(1, rr(pal.ray, 0));
    ctx.fillStyle = bok;
    ctx.fillRect(0, H * 0.55, W * 0.4, H * 0.45);

    // a low warm haze along the very bottom
    const bob = ctx.createLinearGradient(0, H * 0.9, 0, H);
    bob.addColorStop(0, rr(pal.pathBottom, 0));
    bob.addColorStop(1, rr(pal.pathBottom, 0.24));
    ctx.fillStyle = bob;
    ctx.fillRect(0, H * 0.9, W, H * 0.1);
  }

  /* ------------------------------------------------------------------ */
  /* atmosphere                                                          */
  /* ------------------------------------------------------------------ */

  function drawBirds() {
    const { W, H } = L;
    const birds = [
      { x: 0.22, y: 0.31, s: 1.8, p: 0 },
      { x: 0.3, y: 0.27, s: 1.4, p: 1.7 },
      { x: 0.37, y: 0.33, s: 1.1, p: 2.4 },
      { x: 0.45, y: 0.19, s: 0.8, p: 4.2 },
      { x: 0.58, y: 0.22, s: 0.95, p: 3.1 },
      { x: 0.68, y: 0.28, s: 1.05, p: 5.4 }
    ];
    birds.forEach((b) => {
      const span = W * 1.3;
      const x = ((b.x * W - state.distance * 0.035 - state.t * 6) % span + span) % span - W * 0.15 + state.mouse.x * 22;
      const y = b.y * H + Math.sin(state.t * 0.7 + b.p) * 4;
      const flap = Math.sin(state.t * 2.4 + b.p) * 0.5 + 0.5;
      ctx.beginPath();
      ctx.moveTo(x - 7 * b.s, y);
      ctx.quadraticCurveTo(x - 3 * b.s, y - 4.5 * b.s * flap, x, y);
      ctx.quadraticCurveTo(x + 3 * b.s, y - 4.5 * b.s * flap, x + 7 * b.s, y);
      ctx.strokeStyle = rr(pal.ink, 0.4);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });
  }

  function drawMotes() {
    const { W, H } = L;
    for (let i = 0; i < 34; i++) {
      const speed = 3 + hash2(i, 2) * 7;
      let x = (hash2(i, 1) * W + state.t * speed - state.distance * 0.06) % (W + 80);
      if (x < -40) x += W + 80;
      const y =
        (hash2(i, 5) * H * 0.78 + Math.sin(state.t * 0.4 + i) * 12 - state.mouse.y * 10 + H * 0.08) % (H * 0.9);
      const r = 0.8 + hash2(i, 7) * 2.2;
      const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(state.t * 1.6 + i));
      ctx.beginPath();
      ctx.arc(x, y, r * 2.6, 0, TAU);
      ctx.fillStyle = rr(pal.sun, 0.05 * tw);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, TAU);
      ctx.fillStyle = rr(pal.ray, 0.42 * tw);
      ctx.fill();
    }
  }

  function updateDust(dt) {
    const { W } = L;
    if (!state.playing) return;
    if (state.speed > 0.15) {
      state.dustAcc += dt * (10 + state.speed * 20);
      while (state.dustAcc > 1) {
        state.dustAcc -= 1;
        const side = Math.random() < 0.5 ? -1 : 1;
        state.dust.push({
          x: L.bikeX - 112 * L.scale + (Math.random() - 0.5) * 22 * L.scale,
          y: L.groundY - 3 + (Math.random() - 0.5) * 5,
          vx: -18 - Math.random() * 46 * state.speed,
          vy: -8 - Math.random() * 26,
          life: 0,
          max: 0.9 + Math.random() * 0.9,
          r: (1.2 + Math.random() * 2.6) * L.scale,
          a: 0.14 + Math.random() * 0.24,
          side
        });
      }
    }
    for (let i = state.dust.length - 1; i >= 0; i--) {
      const d = state.dust[i];
      d.life += dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vy += 12 * dt;
      d.vx *= 1 - dt * 0.5;
      if (d.life > d.max || d.x < -100 || d.x > W + 100) state.dust.splice(i, 1);
    }
  }

  function drawDust() {
    state.dust.forEach((d) => {
      const k = 1 - d.life / d.max;
      const r = d.r * (1.6 - k * 0.4);
      ctx.beginPath();
      ctx.arc(d.x, d.y, r * 2.2, 0, TAU);
      ctx.fillStyle = rr(pal.dust, d.a * k * 0.32);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, TAU);
      ctx.fillStyle = rr(pal.dust, d.a * k);
      ctx.fill();
    });
  }

  function drawPetals() {
    const { W, H } = L;
    const span = W + 180;
    for (let i = 0; i < 12; i++) {
      const speed = 12 + hash2(i, 1.6) * 22;
      let x = ((i * 173 + hash2(i, 2.2) * 160 - state.t * speed - state.distance * 0.12) % span + span) % span - 90;
      const y = H * (0.5 + hash2(i, 3.7) * 0.44) + Math.sin(state.t * 0.9 + i * 1.7) * 16;
      const a = state.t * 0.7 + i * 2.2;
      const rx = 2.4 + hash2(i, 5.1) * 2.6;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, rx * 0.45, 0, 0, TAU);
      ctx.fillStyle = rr(hash2(i, 6.3) > 0.55 ? pal.flowerA : pal.flowerB, 0.42);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawLight() {
    const { W, H } = L;
    const sx = pal.sunX * W + state.mouse.x * 6;
    const sy = pal.sunY * H;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const angle = Math.PI * 0.62 + i * 0.115 + Math.sin(state.t * 0.1 + i) * 0.012;
      const len = Math.max(W, H) * 1.15;
      const endX = sx + Math.cos(angle) * len;
      const endY = sy + Math.sin(angle) * len * 0.72;
      const nx = -Math.sin(angle);
      const ny = Math.cos(angle) * 0.72;
      const w = H * (0.012 + i * 0.006);
      const g = ctx.createLinearGradient(sx, sy, endX, endY);
      g.addColorStop(0, rr(pal.ray, 0.048));
      g.addColorStop(0.35, rr(pal.ray, 0.014));
      g.addColorStop(1, rr(pal.ray, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(endX + nx * w, endY + ny * w);
      ctx.lineTo(endX - nx * w, endY - ny * w);
      ctx.closePath();
      ctx.fill();
    }

    const bloom = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.6);
    bloom.addColorStop(0, rr(pal.ray, 0.1));
    bloom.addColorStop(0.4, rr(pal.ray, 0.035));
    bloom.addColorStop(1, rr(pal.ray, 0));
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W, H);

    // warm light pooling on the path below the sun
    const pool = ctx.createRadialGradient(sx, H * 0.98, 0, sx, H * 0.98, Math.max(W, H) * 0.48);
    pool.addColorStop(0, rr(pal.warm, 0.16));
    pool.addColorStop(0.55, rr(pal.warm, 0.05));
    pool.addColorStop(1, rr(pal.warm, 0));
    ctx.fillStyle = pool;
    ctx.fillRect(0, H * 0.55, W, H * 0.45);
    ctx.restore();
  }

  function drawGrade() {
    const { W, H } = L;

    const wash = ctx.createLinearGradient(0, 0, W, H);
    wash.addColorStop(0, rr(pal.cool, 0.12));
    wash.addColorStop(0.42, rr(pal.cool, 0.02));
    wash.addColorStop(0.72, rr(pal.warm, 0.05));
    wash.addColorStop(1, rr(pal.warm, 0.13));
    ctx.save();
    ctx.globalCompositeOperation = 'soft-light';
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    if (paperPattern) {
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = paperPattern;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    const vig = ctx.createRadialGradient(W * 0.5, H * 0.46, Math.min(W, H) * 0.22, W * 0.5, H * 0.52, Math.max(W, H) * 0.76);
    vig.addColorStop(0, rr(pal.shadow, 0));
    vig.addColorStop(0.65, rr(pal.shadow, 0.02));
    vig.addColorStop(1, rr(pal.shadow, 0.24));
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();

    if (grainPattern) {
      ctx.save();
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.055;
      ctx.fillStyle = grainPattern;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------ */
  /* render                                                              */
  /* ------------------------------------------------------------------ */

  function render() {
    const { W, H } = L;

    drawSky();
    drawSea();
    drawHeadland();
    drawIslet();
    drawBirds();
    drawMeadow();
    drawStoneWall();
    drawPath();

    if (window.PelicanRider) {
      window.PelicanRider.drawShadow(ctx, pal, L, state);
      window.PelicanRider.draw(ctx, pal, L, state);
    }

    drawDust();
    drawForeground();
    drawPetals();
    drawMotes();
    drawLight();
    drawGrade();

    // gentle top-edge light so the glass UI has something to sit on
    const top = ctx.createLinearGradient(0, 0, 0, H * 0.16);
    top.addColorStop(0, rr(pal.haze, 0.14));
    top.addColorStop(1, rr(pal.haze, 0));
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, W, H * 0.16);

    void state.H;
  }

  function frame(now) {
    if (!state.last) state.last = now;
    const dt = Math.min(0.05, (now - state.last) / 1000);
    state.last = now;

    if (state.playing) {
      state.t += dt;
      state.distance += 280 * state.speed * dt;
      state.crank += dt * 5.2 * state.speed;
      state.wheel += (280 * state.speed * dt) / (68 * L.scale);
      state.wheelSpeed = 280 * state.speed / (68 * L.scale);
    } else {
      state.wheelSpeed = 0;
    }

    state.mouse.x += (state.mouse.tx - state.mouse.x) * Math.min(1, dt * 3.4);
    state.mouse.y += (state.mouse.ty - state.mouse.y) * Math.min(1, dt * 3.4);

    applyPalette(dt);
    updateDust(dt);
    render();

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------ */
  /* UI                                                                  */
  /* ------------------------------------------------------------------ */

  const playBtn = document.getElementById('playBtn');
  const speedInput = document.getElementById('speed');
  const speedVal = document.getElementById('speedVal');
  const moodLabel = document.getElementById('moodLabel');
  const clockLabel = document.getElementById('clockLabel');
  const moodBtns = Array.from(document.querySelectorAll('.mood'));
  const fsBtn = document.getElementById('fsBtn');
  const hint = document.getElementById('hint');
  const mileageEl = document.getElementById('mileage');

  function updatePlayUI() {
    playBtn.classList.toggle('is-paused', !state.playing);
    playBtn.setAttribute('aria-pressed', String(state.playing));
    playBtn.setAttribute('aria-label', state.playing ? '暂停骑行' : '继续骑行');
  }

  function setPlaying(v) {
    state.playing = v;
    if (!v) state.wheelSpeed = 0;
    updatePlayUI();
    hideHint();
  }

  function setMood(index) {
    state.mood = index;
    const m = MOODS[index];
    targetPal = palettes[index];
    moodLabel.textContent = m.name;
    clockLabel.textContent = m.clock;
    moodBtns.forEach((b, i) => {
      b.classList.toggle('is-active', i === index);
      b.setAttribute('aria-pressed', String(i === index));
    });
    hideHint();
  }

  let hintHidden = false;
  function hideHint() {
    if (hintHidden) return;
    hintHidden = true;
    hint.classList.add('is-hidden');
  }

  function setupUI() {
    updatePlayUI();
    speedVal.textContent = state.speed.toFixed(1) + '×';

    playBtn.addEventListener('click', () => setPlaying(!state.playing));

    speedInput.addEventListener('input', () => {
      state.speed = parseFloat(speedInput.value);
      speedVal.textContent = state.speed.toFixed(1) + '×';
      hideHint();
    });

    moodBtns.forEach((btn) => {
      btn.addEventListener('click', () => setMood(parseInt(btn.dataset.mood, 10)));
    });

    fsBtn.addEventListener('click', async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch (err) {
        /* fullscreen can be blocked in embedded previews */
      }
    });
    document.addEventListener('fullscreenchange', () => {
      const full = !!document.fullscreenElement;
      fsBtn.classList.toggle('is-full', full);
      fsBtn.setAttribute('aria-label', full ? '退出全屏' : '进入全屏');
    });

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      state.mouse.tx = (e.clientX / state.W - 0.5) * 2;
      state.mouse.ty = (e.clientY / state.H - 0.5) * 2;
      hideHint();
    });

    window.addEventListener('pointerleave', () => {
      state.mouse.tx = 0;
      state.mouse.ty = 0;
    });

    window.addEventListener('keydown', (e) => {
      const t = e.target;
      const interactive = t && t.closest && t.closest('button, a, input, select, textarea, [role="button"], [contenteditable="true"]');
      if (e.code === 'Space' && !interactive) {
        e.preventDefault();
        setPlaying(!state.playing);
      }
    });

    if (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
      const hintText = document.getElementById('hintText');
      if (hintText) hintText.textContent = '拖动画面 · 感受分层视差';
    }

    setTimeout(hideHint, 9000);

    setInterval(() => {
      const km = (state.distance * 0.000075).toFixed(2);
      mileageEl.textContent = km;
    }, 240);
  }

  function init() {
    resize();
    buildGrain();
    setupUI();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setPlaying(false);
    }
    window.addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  init();
})();
