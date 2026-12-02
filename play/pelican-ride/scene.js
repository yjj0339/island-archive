/* Coastal 2D scene: layered parallax, hand-painted light, pelican + bicycle. */
(() => {
  'use strict';

  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d', { alpha: false });

  const nightHits = { lighthouse: null, lanterns: [] };
  const lanternWishes = [0, 0, 0];
  const TAU = Math.PI * 2;
  let coneTex = null;
  let beamLayer = null;
  let beamCone = null;
  let beamCore = null;
  let beamPool = null;

  function getConeTexture() {
    if (coneTex) return coneTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d');
    const side = g.createLinearGradient(0, 0, 0, 256);
    side.addColorStop(0, 'rgba(255,246,214,0)');
    side.addColorStop(0.18, 'rgba(255,246,214,0.5)');
    side.addColorStop(0.5, 'rgba(255,250,226,0.95)');
    side.addColorStop(0.82, 'rgba(255,246,214,0.5)');
    side.addColorStop(1, 'rgba(255,246,214,0)');
    g.fillStyle = side;
    g.beginPath();
    g.moveTo(0, 128);
    g.lineTo(256, 0);
    g.lineTo(256, 256);
    g.closePath();
    g.fill();
    const fade = g.createRadialGradient(0, 128, 0, 0, 128, 300);
    fade.addColorStop(0, 'rgba(255,255,255,1)');
    fade.addColorStop(0.5, 'rgba(255,255,255,0.62)');
    fade.addColorStop(0.82, 'rgba(255,255,255,0.2)');
    fade.addColorStop(1, 'rgba(255,255,255,0)');
    g.globalCompositeOperation = 'destination-in';
    g.fillStyle = fade;
    g.fillRect(0, 0, 256, 256);
    coneTex = c;
    return c;
  }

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

  const QUALITY = {
    low: false,
    stars: 84,
    waveRows: 15,
    waveCols: 13,
    foamRows: 3,
    foamCols: 12,
    grass: 130,
    flowers: 70,
    fringe: 40,
    wildflowers: 15,
    motes: 34,
    petals: 12,
    fireflies: 26,
    dustCap: 60,
    tracks: 72,
    gulls: 2,
    waveMarks: 30
  };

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
    },
    {
      id: 'night',
      name: '夜色',
      clock: '21:36',
      night: 1,
      sunX: 0.79,
      sunY: 0.32,
      sunSize: 1,
      skyTop: '#0B1226',
      skyMid: '#152340',
      skyLow: '#27395C',
      haze: '#3A4E6D',
      cloud: '#394A66',
      cloudShade: '#26344B',
      sun: '#E9EDF6',
      sunEdge: '#B9C6DC',
      glow: '#6F87AE',
      seaTop: '#1B3049',
      seaBottom: '#2C4857',
      seaHaze: '#3E5670',
      seaGlint: '#B9D3E6',
      farLand: '#2A394B',
      midLand: '#1D2C3B',
      nearLand: '#141F2A',
      treeFar: '#243647',
      treeMid: '#192A38',
      treeNear: '#111E29',
      grassFar: '#2B3D3B',
      grassMid: '#1E2E2E',
      grassNear: '#152322',
      grassInk: '#0D1618',
      pathTop: '#3F4C57',
      pathBottom: '#2C373F',
      pathLine: '#1E262C',
      flowerA: '#8C5F63',
      flowerB: '#9DA8B5',
      flowerC: '#9A7A52',
      ink: '#C8D4E3',
      softInk: '#9AA9BC',
      pelican: '#E6ECF6',
      pelicanShade: '#B7C3D6',
      pelicanCool: '#93A4BC',
      wing: '#CBD6E6',
      beak: '#D08A54',
      beakEdge: '#9E5D33',
      pouch: '#D9A06A',
      feet: '#C9803F',
      scarf: '#A9453D',
      scarfLight: '#D4796B',
      frame: '#2C545A',
      frameDeep: '#18383D',
      chrome: '#DCE6F2',
      cream: '#DCE6F2',
      leather: '#6F4530',
      brass: '#A9824E',
      basket: '#7E5E3C',
      shadow: '#0A131C',
      dust: '#7C8FA6',
      warm: '#FFC98C',
      cool: '#4D6B8C',
      ray: '#B9D3EA'
    }
  ];

  function makePalette(def) {
    const p = {};
    for (const key in def) {
      const v = def[key];
      if (typeof v === 'string' && v[0] === '#') p[key] = hexToRgb(v);
      else p[key] = v;
    }
    if (typeof def.night !== 'number') p.night = 0;
    return p;
  }

  const palettes = MOODS.map(makePalette);

  /* ------------------------------------------------------------------ */
  /* Levels & persisted progress                                        */
  /* ------------------------------------------------------------------ */
  const COAST_LEVELS = [
    {
      id: 'morning', name: 'MORNING COAST', desc: '0.68 km · 5 shells · 晨光',
      mood: 0, distance: 9000, shells: 5, speed: 1.0, shellGap: [800, 500],
      parStars: [6, 8]
    },
    {
      id: 'dusk', name: 'DUSK PROMENADE', desc: '1.05 km · 6 shells · 暮色',
      mood: 2, distance: 14000, shells: 6, speed: 1.15, shellGap: [900, 600],
      parStars: [8, 10]
    },
    {
      id: 'storm', name: 'STORM POINT', desc: '1.35 km · 7 shells · 夜色',
      mood: 3, distance: 18000, shells: 7, speed: 1.28, shellGap: [680, 440],
      parStars: [9, 11]
    }
  ];
  const COAST_SAVE_KEY = 'pelican-coast-progress-v1';

  function blankCoastProgress() {
    return { levels: COAST_LEVELS.map(function () { return { best: 0, cleared: false, stars: 0 }; }) };
  }
  function loadCoastProgress() {
    const base = blankCoastProgress();
    try {
      const raw = JSON.parse(window.localStorage.getItem(COAST_SAVE_KEY) || 'null');
      if (raw && Array.isArray(raw.levels)) {
        base.levels.forEach(function (entry, i) {
          const s = raw.levels[i];
          if (!s) return;
          entry.best = Math.max(0, parseInt(s.best, 10) || 0);
          entry.cleared = !!s.cleared;
          entry.stars = Math.max(0, Math.min(3, parseInt(s.stars, 10) || 0));
        });
      }
    } catch (e) {}
    return base;
  }
  let coastProgress = loadCoastProgress();
  let selectedCoastLevel = 0;
  function saveCoastProgress() {
    try { window.localStorage.setItem(COAST_SAVE_KEY, JSON.stringify(coastProgress)); } catch (e) {}
  }
  function coastLevelUnlocked(i) {
    return i === 0 || !!(coastProgress.levels[i - 1] && coastProgress.levels[i - 1].cleared);
  }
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
    fx: true,
    mouse: { x: 0, y: 0, tx: 0, ty: 0 },
    dust: [],
    dustAcc: 0,
    hintTimer: 0,
    touch: { active: false },
    steer: 0,
    steerT: 0,
    lean: 0,
    lane: 0,
    events: 0,
    nextEventAt: 4500,
    oceanEvent: null,
    shells: [],
    sparks: [],
    tracks: [],
    shellsFound: 0,
    photosTaken: 0,
    nextShellAt: 2400,
    nextPhotoAt: 5600,
    photoInterval: 5600,
    nextKm: 1,
    flash: 0,
    trackAcc: 0.06,
    audioAcc: 0,
    stage: 'dawn',
    stageIndex: 0,
    stageKms: [0, 2, 5, 8, 12],
    stageLabels: ['晨雾启程', '微风缓坡', '午后长堤', '暮光抵达'],
    stageHeads: ['海雾未散 · 车轮轻轻辗过露水', '风穿过橄榄林 · 把思绪吹软', '太阳偏西 · 影子越拉越长', '灯塔亮起 · 今天走了好远'],
    finished: false,
    postcards: 0,
    level: 0,
    levelActive: false,
    levelTarget: 9000,
    levelShellTarget: 5,
    levelConfig: null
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
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const low = !!coarse || state.W < 780 || state.H < 540;
    QUALITY.low = low;
    QUALITY.stars = low ? 54 : 84;
    QUALITY.waveRows = low ? 10 : 15;
    QUALITY.waveCols = low ? 9 : 13;
    QUALITY.grass = low ? 82 : 130;
    QUALITY.flowers = low ? 46 : 70;
    QUALITY.fringe = low ? 24 : 40;
    QUALITY.wildflowers = low ? 10 : 15;
    QUALITY.motes = low ? 16 : 34;
    QUALITY.petals = low ? 6 : 12;
    QUALITY.fireflies = low ? 14 : 26;
    QUALITY.dustCap = low ? 26 : 60;
    QUALITY.tracks = low ? 36 : 72;
    QUALITY.foamRows = low ? 2 : 3;
    QUALITY.foamCols = low ? 8 : 12;
    QUALITY.gulls = low ? 1 : 2;
    QUALITY.waveMarks = low ? 18 : 30;
    state.dpr = Math.min(window.devicePixelRatio || 1, low ? 1.75 : 2);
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
    state.baseBikeX = L.bikeX;
    L.groundY = H * (short ? 0.68 : compact ? 0.775 : 0.835);
    L.horizon = H * 0.52;
    L.seaBottom = H * 0.615;
    L.pathTop = H * (short ? 0.62 : compact ? 0.7 : 0.72);
  }

  function applyPalette(dt) {
    const k = 1 - Math.exp(-dt * 1.5);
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
    const night = clamp(pal.night || 0, 0, 1);
    const sky = ctx.createLinearGradient(0, 0, 0, horizon + 50);
    sky.addColorStop(0, rr(pal.skyTop, 1));
    sky.addColorStop(0.48, rr(pal.skyMid, 1));
    sky.addColorStop(0.82, rr(pal.skyLow, 1));
    sky.addColorStop(1, rr(pal.haze, 1));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, horizon + 70);

    // stars settle in as the light fades
    if (night > 0.01) {
      for (let i = 0; i < 56; i++) {
        const x = hash2(i, 7.7) * W + state.mouse.x * 2.2;
        const y = hash2(i, 9.1) * horizon * 0.74;
        const tw = 0.5 + 0.5 * Math.sin(state.t * (0.7 + hash2(i, 3.3) * 1.7) + i * 1.9);
        const a = night * (0.22 + 0.78 * tw) * (0.3 + 0.7 * hash2(i, 5.5));
        if (a < 0.03) continue;
        const r = 0.6 + hash2(i, 11.1) * 1.3;
        ctx.globalAlpha = a;
        ctx.fillStyle = '#e2eeff';
        ctx.fillRect(x - r * 0.5, y - r * 0.5, r, r);
      }
      ctx.globalAlpha = 1;
    }

    const sx = pal.sunX * W + state.mouse.x * 6;
    const sy = pal.sunY * H;
    const sr = H * 0.05 * pal.sunSize;

    ctx.save();
    ctx.globalAlpha = 1 - night;
    const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, Math.max(W, H) * 0.52);
    glow.addColorStop(0, rr(pal.sun, 0.52));
    glow.addColorStop(0.12, rr(pal.glow, 0.34));
    glow.addColorStop(0.36, rr(pal.glow, 0.12));
    glow.addColorStop(1, rr(pal.glow, 0));
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, horizon + 80);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 1 - night;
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
    ctx.restore();

    // moon rises as the sun lets go of the day
    if (night > 0.01) {
      const mx = W * 0.8 + state.mouse.x * 3;
      const my = H * 0.19;
      const mr = H * 0.034;
      ctx.save();
      ctx.globalAlpha = night;
      const halo = ctx.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 5.4);
      halo.addColorStop(0, rr(pal.glow, 0.22));
      halo.addColorStop(0.42, rr(pal.glow, 0.07));
      halo.addColorStop(1, rr(pal.glow, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, mr * 5.4, 0, TAU);
      ctx.fill();

      const disc = ctx.createRadialGradient(mx - mr * 0.32, my - mr * 0.36, mr * 0.1, mx, my, mr);
      disc.addColorStop(0, 'rgba(255,255,250,0.99)');
      disc.addColorStop(0.7, rr(pal.sun, 0.97));
      disc.addColorStop(1, rr(pal.sunEdge, 0.9));
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, TAU);
      ctx.fill();

      const craters = [[-0.3, 0.12, 0.2], [0.24, -0.2, 0.14], [0.13, 0.3, 0.11], [-0.08, -0.34, 0.08]];
      craters.forEach((c) => {
        ctx.beginPath();
        ctx.arc(mx + c[0] * mr, my + c[1] * mr, c[2] * mr, 0, TAU);
        ctx.fillStyle = 'rgba(126, 143, 172, 0.16)';
        ctx.fill();
      });
      ctx.restore();
    }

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

  function drawOceanEvent() {
    const ev = state.oceanEvent;
    if (!ev) return;
    const { W, horizon, seaBottom } = L;
    const k = clamp(L.scale, 0.7, 1.2);
    const baseX = W * (0.18 + (ev.seed % 1) * 0.14);
    const baseY = horizon + (seaBottom - horizon) * 0.58;
    for (let i = 0; i < 2; i++) {
      const p = ev.t / 1.35 - i * 0.22;
      if (p <= 0 || p >= 1) continue;
      const jump = Math.sin(p * Math.PI);
      const x = baseX + (i - 0.5) * 92 * k + p * 46;
      const y = baseY - jump * 68 * k;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.42 + p * 1.05);
      ctx.beginPath();
      ctx.ellipse(0, 0, 25 * k, 8 * k, 0, 0, TAU);
      ctx.fillStyle = rr(pal.ink, 0.88);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-2 * k, -2 * k);
      ctx.lineTo(6 * k, -13 * k);
      ctx.lineTo(11 * k, -1 * k);
      ctx.closePath();
      ctx.fillStyle = rr(pal.ink, 0.9);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-22 * k, 0);
      ctx.lineTo(-34 * k, -7 * k);
      ctx.lineTo(-33 * k, 5 * k);
      ctx.closePath();
      ctx.fillStyle = rr(pal.ink, 0.84);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(21 * k, -2 * k);
      ctx.lineTo(34 * k, -4.5 * k);
      ctx.lineTo(23 * k, 2.4 * k);
      ctx.closePath();
      ctx.fillStyle = rr(pal.ink, 0.9);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(3 * k, 3.2 * k, 17 * k, 2.8 * k, 0.05, 0, TAU);
      ctx.fillStyle = rr(pal.seaGlint, 0.32);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(14 * k, -2.4 * k, 1.7 * k, 0, TAU);
      ctx.fillStyle = rr(pal.seaGlint, 0.9);
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      ctx.ellipse(x - 8 * k, y + 13 * k, 32 * k, 5 * k, 0, 0, TAU);
      ctx.strokeStyle = rr(pal.seaGlint, 0.45 * (1 - p));
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    for (let s = 0; s < 2; s++) {
      const p = ev.t / 2.6;
      const radius = 8 + p * 54;
      ctx.beginPath();
      ctx.ellipse(baseX + (s - 0.5) * 70 * k, baseY + 2, radius * k, radius * 0.24 * k, 0, 0, TAU);
      ctx.strokeStyle = rr(pal.seaGlint, (1 - p) * 0.5);
      ctx.lineWidth = 1.4;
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
    const rows = QUALITY.waveRows;
    for (let r = 0; r < rows; r++) {
      const f = (r + 1) / rows;
      const y = horizon + 4 + Math.pow(f, 1.55) * (seaBottom - horizon - 8);
      const alpha = 0.12 + f * 0.2;
      const dashW = 6 + f * 23;
      for (let j = 0; j < QUALITY.waveCols; j++) {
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
    const waveMarks = QUALITY.waveMarks;
    for (let i = 0; i < waveMarks; i++) {
      const f = i / waveMarks;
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
    drawShoreFoam();
    drawBoat(W * 0.615, horizon + (seaBottom - horizon) * 0.24, 0.72, 0.9);
    drawBoat(W * 0.3, horizon + (seaBottom - horizon) * 0.48, 1, 0.75);
  }

  function drawShoreFoam() {
    const { W, seaBottom } = L;
    const rows = QUALITY.foamRows;
    const cols = QUALITY.foamCols;
    const span = W + 240;
    for (let r = 0; r < rows; r++) {
      const y = seaBottom - 15 - r * 4.5;
      for (let j = 0; j < cols; j++) {
        const wx = j * 132 + hash2(r, j) * 90 + r * 57;
        let x = ((wx - state.distance * 0.085) % span + span) % span - 120 + state.mouse.x * 26;
        if (x < -60 || x > W + 60) continue;
        const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(state.t * 1.35 + j * 1.7 + r * 2.1));
        const w = (7 + hash2(j, r + 4) * 18) * (0.6 + pulse * 0.6);
        ctx.beginPath();
        ctx.ellipse(x, y - pulse * 1.4, w, 1.1 + pulse, 0, 0, TAU);
        ctx.fillStyle = rr(mix(pal.cream, pal.cloud, 0.45), 0.2 + pulse * 0.22);
        ctx.fill();
        if (r === 0) {
          ctx.beginPath();
          ctx.ellipse(x + w * 0.32, y + 1.2, w * 0.42, 0.8, 0, 0, TAU);
          ctx.fillStyle = rr(pal.haze, 0.18 * pulse);
          ctx.fill();
          if (pulse > 0.55) {
            ctx.beginPath();
            ctx.arc(x + w * 0.3, y - 2.4 - pulse * 2.6, 0.6 + pulse * 0.7, 0, TAU);
            ctx.fillStyle = rr(pal.cloud, 0.34 * pulse);
            ctx.fill();
          }
        }
      }
    }
    const hz = ctx.createLinearGradient(0, seaBottom - 30, 0, seaBottom - 6);
    hz.addColorStop(0, rr(pal.haze, 0));
    hz.addColorStop(0.65, rr(pal.haze, 0.2));
    hz.addColorStop(1, rr(pal.haze, 0));
    ctx.fillStyle = hz;
    ctx.fillRect(0, seaBottom - 30, W, 24);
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
    const night = clamp(pal.night || 0, 0, 1);
    if (night < 0.3) nightHits.lighthouse = null;
    if (beamLayer && (night <= 0.05 || !state.fx) && beamLayer.style.opacity !== '0') {
      beamLayer.style.opacity = '0';
    }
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

      // rotating lighthouse beams — GPU composited CSS cone over the sea
      if (night > 0.05) {
        const flashAge = state.t - (state.lighthouseFlash || -99);
        const flash = flashAge >= 0 && flashAge < 1.8 ? Math.exp(-flashAge * 2.2) : 0;
        const len = W * 0.4 * (1 + flash * 0.16);
        const a = state.t * 0.5 + k * 1.1;
        const ox = lx;
        const oy = ly - lh * 0.74;
        const dx = Math.cos(a);
        const dy = Math.sin(a);
        const lite = W >= 700;

        if (k === 0 && beamLayer) {
          if (state.fx) {
            const hw = len * 0.22;
            beamLayer.style.opacity = night.toFixed(3);
            if (beamCone) {
              beamCone.style.opacity = clamp((lite ? 0.58 : 0.68) + flash * 0.4, 0, 1).toFixed(3);
              beamCone.style.transform =
                'translate3d(' + ox.toFixed(1) + 'px,' + (oy - 128).toFixed(1) + 'px,0) rotate(' +
                a.toFixed(4) + 'rad) scale(' + (len / 256).toFixed(4) + ',' + ((hw * 2) / 256).toFixed(4) + ')';
            }
            if (beamCore) {
              if (lite) {
                const chw = hw * 0.32;
                beamCore.style.opacity = clamp(0.34 + flash * 0.42, 0, 1).toFixed(3);
                beamCore.style.transform =
                  'translate3d(' + ox.toFixed(1) + 'px,' + (oy - 128).toFixed(1) + 'px,0) rotate(' +
                  a.toFixed(4) + 'rad) scale(' + ((len * 0.97) / 256).toFixed(4) + ',' + ((chw * 2) / 256).toFixed(4) + ')';
              } else if (beamCore.style.opacity !== '0') {
                beamCore.style.opacity = '0';
              }
            }
            if (beamPool) {
              if (lite && dy > 0.08) {
                const px = ox + dx * len * 0.94;
                const py = clamp(oy + dy * len * 0.94, horizon + 10, L.seaBottom - 12);
                const rw = len * (0.2 + flash * 0.05);
                const s = rw / 128;
                beamPool.style.opacity = clamp(0.6 + flash * 0.8, 0, 1).toFixed(3);
                beamPool.style.transform =
                  'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' +
                  s.toFixed(3) + ',' + (s * 0.22).toFixed(3) + ')';
              } else if (beamPool.style.opacity !== '0') {
                beamPool.style.opacity = '0';
              }
            }
          } else if (beamLayer.style.opacity !== '0') {
            beamLayer.style.opacity = '0';
          }
        }

        if (flash > 0.02) {
          ctx.strokeStyle = 'rgba(255, 243, 204, ' + (flash * 0.5 * night).toFixed(3) + ')';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(ox, oy, 4 + flashAge * 26, 0, TAU);
          ctx.stroke();
        }
        if (lx > -30 && lx < W + 30 && (!nightHits.lighthouse || Math.abs(lx - W * 0.5) < Math.abs(nightHits.lighthouse.x - W * 0.5))) {
          nightHits.lighthouse = { x: lx, y: ly - lh * 0.74, r: W < 640 ? 34 : 26 };
        }
      }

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
    for (let i = 0; i < QUALITY.grass; i++) {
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
    for (let i = 0; i < QUALITY.flowers; i++) {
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
    for (let i = 0; i < QUALITY.fringe; i++) {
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
    for (let i = 0; i < QUALITY.wildflowers; i++) {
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

  function pathLaneY(f) {
    return L.pathTop + (L.H - L.pathTop) * f;
  }

  function updateJourney(dt) {
    const ahead = state.distance + L.W + 280;
    let guard = 0;
    while (state.nextShellAt < ahead && guard < 5) {
      state.shells.push({
        wx: state.nextShellAt,
        f: 0.34 + Math.random() * 0.4,
        lane: (Math.random() * 2 - 1) * 0.92,
        seed: Math.random() * 10,
        pearl: Math.random() < 0.16,
        taken: false
      });
      const gap = state.levelConfig ? state.levelConfig.shellGap : [1100, 700];
      state.nextShellAt += gap[0] + Math.random() * gap[1];
      guard++;
    }

    for (let i = state.shells.length - 1; i >= 0; i--) {
      const s = state.shells[i];
      const baseX = s.wx - state.distance;
      const x = baseX + (s.lane || 0) * 54 * clamp(L.scale, 0.72, 1.15);
      if (x < -90) {
        state.shells.splice(i, 1);
        continue;
      }
      if (!s.taken && state.playing && state.speed > 0.08 && Math.abs(baseX - L.bikeX) < 30 && Math.abs((s.lane || 0) - state.lane) < 0.46) {
        s.taken = true;
        state.shellsFound++;
        const y = pathLaneY(s.f);
        for (let k = 0; k < 9; k++) {
          state.sparks.push({
            x: L.bikeX + 10,
            y,
            vx: (Math.random() - 0.5) * 60,
            vy: -20 - Math.random() * 55,
            life: 0,
            max: 0.6 + Math.random() * 0.6,
            r: 0.8 + Math.random() * 1.6
          });
        }
        if (state.shellsFound === 1) showToast('拾到第一枚贝壳');
        else if (state.shellsFound % 5 === 0) showToast('贝壳 ' + state.shellsFound + ' 枚 · 海风正好');
        pulseJourney();
        if (window.PelicanAudio) window.PelicanAudio.chime();
      }
    }

    const photoX = state.nextPhotoAt - state.distance;
    if (state.playing && state.speed > 0.08 && photoX < L.bikeX + 24 && photoX > L.bikeX - 90) {
      state.photosTaken++;
      state.nextPhotoAt += state.photoInterval;
      state.flash = 1;
      showToast('拍照点 ' + String(state.photosTaken).padStart(2, '0') + ' · 已记录');
      pulseJourney();
      if (window.PelicanAudio) window.PelicanAudio.shutter();
    }

    const km = state.distance * 0.000075;
    if (km >= state.nextKm) {
      showToast('沿海第 ' + state.nextKm + ' 公里');
      state.nextKm++;
    }

    if (state.playing && !state.oceanEvent && state.distance >= state.nextEventAt) {
      state.oceanEvent = { t: 0, seed: Math.random() * 10 };
      state.events++;
      state.nextEventAt = state.distance + 9000 + Math.random() * 6000;
      setSpeed(state.speed + 0.14);
      showToast('海豚跃出水面 · 海风加速');
      if (window.PelicanAudio) window.PelicanAudio.chime();
    }
    if (state.oceanEvent) {
      state.oceanEvent.t += dt;
      if (state.oceanEvent.t > 2.6) state.oceanEvent = null;
    }

    for (let i = state.stageIndex + 1; i < state.stageLabels.length; i++) {
      if (km >= state.stageKms[i]) {
        state.stageIndex = i;
        state.stage = ['dawn', 'noon', 'dusk', 'night'][Math.min(i, 3)];
        setMood(Math.min(i, 3));
        showToast(state.stageLabels[i] + ' · ' + state.stageHeads[i]);
        if (window.PelicanAudio) window.PelicanAudio.chime();
      }
    }

    if (!state.finished && km >= state.stageKms[state.stageKms.length - 1]) {
      state.finished = true;
      state.postcards = state.photosTaken;
      showToast('抵达海岸尽头 · 解锁明信片 × ' + state.postcards);
      if (window.PelicanAudio) window.PelicanAudio.chime();
    }

    if (state.levelActive && state.distance >= state.levelTarget) {
      finishCoastLevel();
    }

    state.flash *= Math.exp(-dt * 3.6);

    for (let i = state.sparks.length - 1; i >= 0; i--) {
      const p = state.sparks[i];
      p.life += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 70 * dt;
      if (p.life > p.max) state.sparks.splice(i, 1);
    }
  }

  function drawShells() {
    const k = clamp(L.scale, 0.72, 1.15);
    for (let i = 0; i < state.shells.length; i++) {
      const s = state.shells[i];
      if (s.taken) continue;
      const x = s.wx - state.distance + (s.lane || 0) * 54 * k;
      if (x < -40 || x > L.W + 40) continue;
      const y = pathLaneY(s.f);
      const bob = Math.sin(state.t * 2 + s.seed * 4) * 1.2;
      ctx.save();
      ctx.translate(x, y + bob);
      ctx.rotate((s.seed - 5) * 0.16);

      ctx.beginPath();
      ctx.ellipse(0, 5 * k, 8 * k, 2.2 * k, 0, 0, TAU);
      ctx.fillStyle = rr(pal.pathLine, 0.2);
      ctx.fill();

      if (s.pearl) {
        const glow = ctx.createRadialGradient(0, 0, 1, 0, 0, 18 * k);
        glow.addColorStop(0, 'rgba(255, 244, 218, 0.4)');
        glow.addColorStop(1, 'rgba(255, 244, 218, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 18 * k, 0, TAU);
        ctx.fill();
      }

      const g = ctx.createLinearGradient(0, -7 * k, 0, 7 * k);
      g.addColorStop(0, rr(pal.cream, 0.98));
      g.addColorStop(0.6, rr(mix(pal.cream, pal.flowerB, 0.4), 0.98));
      g.addColorStop(1, rr(mix(pal.flowerA, pal.cream, 0.35), 0.95));
      ctx.beginPath();
      ctx.moveTo(0, -6.4 * k);
      ctx.quadraticCurveTo(7.6 * k, -5.2 * k, 8.2 * k, 1.8 * k);
      ctx.quadraticCurveTo(4.4 * k, 7.4 * k, 0, 7.4 * k);
      ctx.quadraticCurveTo(-4.4 * k, 7.4 * k, -8.2 * k, 1.8 * k);
      ctx.quadraticCurveTo(-7.6 * k, -5.2 * k, 0, -6.4 * k);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = rr(pal.ink, 0.24);
      ctx.lineWidth = 0.8;
      ctx.stroke();

      ctx.strokeStyle = rr(pal.beakEdge, 0.28);
      ctx.lineWidth = 0.7;
      for (let r = -2; r <= 2; r++) {
        ctx.beginPath();
        ctx.moveTo(r * 1.4 * k, 5.6 * k);
        ctx.quadraticCurveTo(r * 2.4 * k, 0, r * 3.3 * k, -5.4 * k);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 5.6 * k, 1.5 * k, 0, TAU);
      ctx.fillStyle = rr(pal.flowerA, 0.5);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawStops() {
    const x = state.nextPhotoAt - state.distance;
    if (x < -140 || x > L.W + 140) return;
    const wx = state.nextPhotoAt;
    const y = pathEdgeY(wx) + 2;
    const k = clamp(L.scale, 0.7, 1.1);
    const pulse = 0.6 + 0.4 * Math.sin(state.t * 1.6);

    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0.6, -30 * k);
    ctx.strokeStyle = rr(pal.leather, 0.7);
    ctx.lineWidth = 2.2 * k;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.translate(0.6, -30 * k);
    ctx.rotate(-0.06);
    ctx.fillStyle = rr(pal.cream, 0.92);
    ctx.fillRect(-11 * k, -12 * k, 22 * k, 15 * k);
    ctx.strokeStyle = rr(pal.ink, 0.4);
    ctx.lineWidth = 1 * k;
    ctx.strokeRect(-11 * k, -12 * k, 22 * k, 15 * k);
    ctx.beginPath();
    ctx.arc(0, -4.2 * k, 4.2 * k, 0, TAU);
    ctx.fillStyle = rr(pal.frame, 0.86);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -4.2 * k, 2 * k, 0, TAU);
    ctx.fillStyle = rr(pal.cream, 0.8);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6.2 * k, -9.2 * k, 1.1 * k, 0, TAU);
    ctx.fillStyle = rr(pal.scarf, 0.9);
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y - 30 * k, 13 * k, 0, TAU);
    ctx.fillStyle = rr(pal.sun, 0.08 * pulse);
    ctx.fill();
  }

  function updateTracks(dt) {
    let guard = 0;
    if (state.playing && state.speed > 0.1) {
      state.trackAcc += dt * state.speed;
      while (state.trackAcc > 0.05 && guard < 10) {
        state.trackAcc -= 0.05;
        if (state.tracks.length >= QUALITY.tracks) state.tracks.shift();
        state.tracks.push({
          wx: state.distance + L.bikeX - 112 * L.scale + state.steer * 18,
          y: L.groundY + 1 + (Math.random() - 0.5) * 1.6,
          life: 0
        });
        guard++;
      }
    } else {
      state.trackAcc = 0;
    }
    for (let i = state.tracks.length - 1; i >= 0; i--) {
      const t = state.tracks[i];
      t.life += dt;
      if (t.wx - state.distance < -80) state.tracks.splice(i, 1);
    }
  }

  function drawTracks() {
    for (let i = 0; i < state.tracks.length; i++) {
      const t = state.tracks[i];
      const x = t.wx - state.distance;
      if (x < -40) continue;
      const fade = clamp(1 - t.life / 16, 0, 1);
      const a = 0.24 * fade;
      ctx.beginPath();
      ctx.moveTo(x, t.y);
      ctx.lineTo(x + 8, t.y + 0.8);
      ctx.strokeStyle = rr(pal.pathLine, a);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 1, t.y - 4.2);
      ctx.lineTo(x + 8, t.y - 3.4);
      ctx.strokeStyle = rr(pal.pathLine, a * 0.65);
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 2, t.y - 3.4);
      ctx.lineTo(x + 7, t.y - 2.7);
      ctx.strokeStyle = rr(pal.cream, a * 0.5);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  function drawSparks() {
    for (let i = 0; i < state.sparks.length; i++) {
      const p = state.sparks[i];
      const k = 1 - p.life / p.max;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.6 + k), 0, TAU);
      ctx.fillStyle = rr(pal.sun, 0.5 * k);
      ctx.fill();
    }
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

    for (let i = 0; i < QUALITY.gulls; i++) {
      const span = W * 1.35;
      const base = i === 0 ? 0.18 : 0.72;
      const x =
        ((base * W - state.distance * 0.05 - state.t * (7 + i * 2)) % span + span) % span - W * 0.15 + state.mouse.x * 30;
      const y = H * (0.16 + i * 0.07) + Math.sin(state.t * 0.55 + i * 2.4) * 8;
      const flap = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(state.t * (2.2 + i * 0.4) + i));
      drawGull(x, y, i === 0 ? 1.15 : 0.92, flap, i === 0 ? 0.72 : 0.56);
    }
  }

  function drawGull(x, y, s, flap, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    const body = ctx.createLinearGradient(-8, -3, 9, 4);
    body.addColorStop(0, rr(pal.cream, 0.95));
    body.addColorStop(1, rr(mix(pal.cream, pal.pelicanShade, 0.45), 0.95));
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.2, 2.6, -0.08, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6.2, -1.4, 2.1, 0, TAU);
    ctx.fillStyle = rr(pal.cream, 0.98);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(8, -1.7);
    ctx.lineTo(11.4, -0.7);
    ctx.lineTo(8, 0.1);
    ctx.closePath();
    ctx.fillStyle = rr(pal.beak, 0.9);
    ctx.fill();

    const lift = 3.5 + flap * 5.5;
    ctx.beginPath();
    ctx.moveTo(-1, -1.2);
    ctx.quadraticCurveTo(-5, -2.5 - lift, -12, -2.2 - lift * 0.72);
    ctx.quadraticCurveTo(-6.5, -0.6, -1.4, 0.4);
    ctx.fillStyle = rr(pal.cream, 0.82);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-0.6, 0);
    ctx.quadraticCurveTo(2, 1.6 + lift * 0.55, 9, 1.2 + lift * 0.45);
    ctx.quadraticCurveTo(4, 2.2, 0.4, 1.4);
    ctx.fillStyle = rr(mix(pal.cream, pal.pelicanShade, 0.22), 0.72);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-12, -2.2 - lift * 0.72);
    ctx.quadraticCurveTo(-6, -1.6 - lift * 0.5, -1.5, -0.4);
    ctx.strokeStyle = rr(pal.ink, 0.28);
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  function drawMotes() {
    const { W, H } = L;
    for (let i = 0; i < QUALITY.motes; i++) {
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

  function drawFireflies() {
    const night = clamp(pal.night || 0, 0, 1);
    if (night < 0.03) return;
    const { W, H } = L;
    for (let i = 0; i < QUALITY.fireflies; i++) {
      const span = W + 120;
      let x = (hash2(i, 3.1) * W + Math.sin(state.t * (0.32 + hash2(i, 8.2) * 0.3) + i * 1.7) * 34 + state.distance * 0.025) % span;
      if (x < -60) x += span;
      const y = H * (0.62 + hash2(i, 5.7) * 0.31) + Math.sin(state.t * 0.75 + i * 2.1) * 12;
      const pulse = Math.pow(0.5 + 0.5 * Math.sin(state.t * (1.1 + hash2(i, 2.2) * 1.1) + i * 2.6), 3);
      const a = night * (0.12 + pulse * 0.8);
      ctx.globalAlpha = a * 0.16;
      ctx.fillStyle = '#ffd684';
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = a;
      ctx.fillStyle = '#fff4be';
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawShootingStar() {
    const night = clamp(pal.night || 0, 0, 1);
    if (night < 0.35) return;
    const { W, H } = L;
    const period = 9.5;
    const p = (state.t % period) / period;
    if (p > 0.085) return;
    const k = p / 0.085;
    const x = W * (0.72 - 0.38 * k);
    const y = H * (0.055 + 0.16 * k);
    const tail = W * 0.09;
    const a = Math.sin(k * Math.PI) * 0.9 * night;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#fff8e6';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + tail, y - tail * 0.3);
    ctx.stroke();
    ctx.globalAlpha = a * 0.9;
    ctx.fillStyle = '#fffdf2';
    ctx.beginPath();
    ctx.arc(x, y, 1.8, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawNightLife() {
    const night = clamp(pal.night || 0, 0, 1);
    nightHits.lanterns.length = 0;
    if (night < 0.2) return;
    const { W, H, horizon, seaBottom } = L;

    // paper lanterns rising off the beach
    const lanterns = [
      { x: 0.14, y: 0.63, phase: 0.4, speed: 0.02 },
      { x: 0.82, y: 0.69, phase: 2.1, speed: 0.017 },
      { x: 0.9, y: 0.52, phase: 4.2, speed: 0.024 }
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let li = 0; li < lanterns.length; li++) {
      const l = lanterns[li];
      const rise = (state.t * l.speed + l.phase * 0.12) % 1;
      const wishAge = lanternWishes[li] ? state.t - lanternWishes[li] : 99;
      const wish = wishAge >= 0 && wishAge < 2.4 ? Math.max(0, 1 - wishAge / 2.4) : 0;
      const x = W * l.x + Math.sin(state.t * 0.3 + l.phase) * W * 0.012;
      const y = H * (l.y - rise * 0.32) - wish * 26;
      const flick = 0.75 + 0.25 * Math.sin(state.t * 3.1 + l.phase * 4);
      ctx.globalAlpha = night * (0.08 + wish * 0.16) * flick;
      ctx.fillStyle = '#ffb85c';
      ctx.beginPath();
      ctx.arc(x, y, 10 + wish * 9, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = night * (0.24 + wish * 0.3) * flick;
      ctx.beginPath();
      ctx.arc(x, y, 4.6 + wish * 2.4, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = night * 0.9 * flick;
      ctx.fillStyle = '#ffd79a';
      ctx.beginPath();
      ctx.ellipse(x, y, 2.1, 3.3, 0, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = night * 0.95 * flick;
      ctx.fillStyle = '#fff0c8';
      ctx.beginPath();
      ctx.arc(x, y + 0.6, 0.9, 0, TAU);
      ctx.fill();
      if (wish > 0.02) {
        for (let si = 0; si < 6; si++) {
          const ang = si * 1.047 + state.t * 0.6;
          const rad = 14 + (1 - wish) * 26;
          ctx.globalAlpha = wish * 0.8 * night;
          ctx.fillStyle = '#ffe9b0';
          ctx.fillRect(x + Math.cos(ang) * rad, y + Math.sin(ang) * rad * 0.8, 1.4, 1.4);
        }
      }
      nightHits.lanterns.push({ x, y, r: W < 640 ? 30 : 22, index: li });
    }

    // bioluminescent plankton blinking along the shore
    for (let i = 0; i < 26; i++) {
      const x = hash2(i, 4.1) * W;
      const y = horizon + (seaBottom - horizon) * (0.12 + 0.88 * hash2(i, 8.3));
      const tw = 0.5 + 0.5 * Math.sin(state.t * 1.6 + i * 1.7);
      const a = night * (0.08 + 0.3 * tw) * (0.3 + 0.7 * hash2(i, 2.9));
      ctx.globalAlpha = a;
      ctx.fillStyle = '#9fe9ff';
      ctx.fillRect(x, y, 1.4, 1.4);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function updateDust(dt) {
    const { W } = L;
    if (!state.playing) return;
    if (state.speed > 0.15) {
      state.dustAcc += dt * (10 + state.speed * 20) * (QUALITY.low ? 0.7 : 1);
      while (state.dustAcc > 1) {
        state.dustAcc -= 1;
        if (state.dust.length >= QUALITY.dustCap) continue;
        const side = Math.random() < 0.5 ? -1 : 1;
        state.dust.push({
          x: L.bikeX - 112 * L.scale + state.steer * 18 + (Math.random() - 0.5) * 22 * L.scale,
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
    for (let i = 0; i < QUALITY.petals; i++) {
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
    const day = 1 - clamp(pal.night || 0, 0, 1) * 0.82;
    const breath = 0.9 + 0.1 * Math.sin(state.t * 0.26);
    ctx.save();
    ctx.globalAlpha = day;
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
    bloom.addColorStop(0, rr(pal.ray, 0.1 * breath));
    bloom.addColorStop(0.4, rr(pal.ray, 0.035 * breath));
    bloom.addColorStop(1, rr(pal.ray, 0));
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W, H);

    // warm light pooling on the path below the sun
    const pool = ctx.createRadialGradient(sx, H * 0.98, 0, sx, H * 0.98, Math.max(W, H) * 0.48);
    pool.addColorStop(0, rr(pal.warm, 0.16 * breath));
    pool.addColorStop(0.55, rr(pal.warm, 0.05 * breath));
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
    drawShootingStar();
    drawSea();
    drawOceanEvent();
    drawHeadland();
    drawIslet();
    drawBirds();
    drawMeadow();
    drawStoneWall();
    drawPath();
    drawTracks();
    drawStops();
    drawShells();

    if (window.PelicanRider) {
      window.PelicanRider.drawShadow(ctx, pal, L, state);
      if (Math.abs(state.lean) > 0.0004) {
        ctx.save();
        ctx.translate(L.bikeX, L.groundY);
        ctx.rotate(state.lean);
        ctx.translate(-L.bikeX, -L.groundY);
        window.PelicanRider.draw(ctx, pal, L, state);
        ctx.restore();
      } else {
        window.PelicanRider.draw(ctx, pal, L, state);
      }
    }

    drawSparks();
    drawDust();
    drawForeground();
    drawPetals();
    drawMotes();
    drawFireflies();
    drawNightLife();
    drawLight();
    drawGrade();

    // gentle top-edge light so the glass UI has something to sit on
    const top = ctx.createLinearGradient(0, 0, 0, H * 0.16);
    top.addColorStop(0, rr(pal.haze, 0.14));
    top.addColorStop(1, rr(pal.haze, 0));
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, W, H * 0.16);

    if (state.flash > 0.01) {
      ctx.fillStyle = rr(pal.cream, state.flash * 0.15);
      ctx.fillRect(0, 0, W, H);
    }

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
    state.steer += (state.steerT - state.steer) * Math.min(1, dt * 6);
    state.lean = state.steer * 0.085 + Math.sin(state.t * 0.8) * 0.005;
    if (state.playing) {
      if (Math.abs(state.steerT) > 0.12) state.lane += state.steerT * dt * 0.9;
      else state.lane *= Math.exp(-dt * 1.5);
      state.lane = clamp(state.lane, -1, 1);
    }
    if (state.baseBikeX) {
      L.bikeX = state.baseBikeX + state.lane * Math.min(74, L.W * 0.066);
    }

    applyPalette(dt);
    updateDust(dt);
    updateJourney(dt);
    updateTracks(dt);
    state.audioAcc += dt;
    if (window.PelicanAudio && state.audioAcc >= 0.04) {
      window.PelicanAudio.update(state.audioAcc, { speed: state.speed, playing: state.playing });
      state.audioAcc = 0;
    }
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
  const hintText = document.getElementById('hintText');
  const mileageEl = document.getElementById('mileage');
  const audioBtn = document.getElementById('audioBtn');
  const fxBtn = document.getElementById('fxBtn');
  const journeyEl = document.getElementById('journey');
  const shellCountEl = document.getElementById('shellCount');
  const photoCountEl = document.getElementById('photoCount');
  const photoBarEl = document.getElementById('photoBar');
  const toastEl = document.getElementById('toast');
  const missionEl = document.getElementById('mission');
  const missionKickerEl = document.getElementById('missionKicker');
  const missionMainEl = document.getElementById('missionMain');
  const missionSubEl = document.getElementById('missionSub');
  const missionBarEl = document.getElementById('missionBar');
  const lvSelectEl = document.getElementById('lv-select');
  const lvResultEl = document.getElementById('lv-result');
  const lvCardsEl = document.getElementById('lv-cards');
  const lvStartEl = document.getElementById('lv-start');
  const lvNoteEl = document.getElementById('lv-note');
  const lvResultKickerEl = document.getElementById('lv-result-kicker');
  const lvResultTitleEl = document.getElementById('lv-result-title');
  const lvResultScoreEl = document.getElementById('lv-result-score');
  const lvResultStarsEl = document.getElementById('lv-result-stars');
  const lvResultNoteEl = document.getElementById('lv-result-note');
  const lvResultRetryEl = document.getElementById('lv-result-retry');
  const lvResultSelectEl = document.getElementById('lv-result-select');
  const lvResultNextEl = document.getElementById('lv-result-next');

  let toastTimer = 0;
  let pulseTimer = 0;
  let audioStartedAt = 0;

  const activePointers = new Map();
  let drag = null;
  let pinch = null;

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

  function setSpeed(v) {
    state.speed = clamp(v, 0, 2);
    speedInput.value = state.speed.toFixed(2);
    speedVal.textContent = state.speed.toFixed(1) + '×';
  }

  function setMood(index) {
    state.mood = index;
    const m = MOODS[index];
    targetPal = palettes[index];
    moodLabel.textContent = m.name;
    clockLabel.textContent = m.clock;
    document.body.classList.toggle('is-night', index === 3);
    canvas.style.cursor = '';
    moodBtns.forEach((b, i) => {
      b.classList.toggle('is-active', i === index);
      b.setAttribute('aria-pressed', String(i === index));
    });
    if (window.PelicanAudio) window.PelicanAudio.setMood(index);
    hideHint();
  }

  function coastStarText(n) {
    return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n);
  }

  function updateMission() {
    if (!missionEl) return;
    const lvl = COAST_LEVELS[state.level || 0];
    const targetKm = lvl.distance * 0.000075;
    const km = state.distance * 0.000075;
    if (missionKickerEl) missionKickerEl.textContent = 'RUN 0' + ((state.level || 0) + 1) + ' · ' + lvl.name;
    if (missionMainEl) missionMainEl.textContent = km.toFixed(2) + ' / ' + targetKm.toFixed(2) + ' km';
    if (missionSubEl) missionSubEl.textContent = 'SHELLS ' + state.shellsFound + ' / ' + lvl.shells;
    if (missionBarEl) missionBarEl.style.width = clamp(state.distance / lvl.distance, 0, 1) * 100 + '%';
  }

  function renderCoastCards() {
    if (!lvCardsEl) return;
    lvCardsEl.innerHTML = COAST_LEVELS.map(function (lvl, i) {
      const pg = coastProgress.levels[i];
      const open = coastLevelUnlocked(i);
      return '<button class="lv-card' + (open ? '' : ' is-locked') + (i === selectedCoastLevel ? ' is-active' : '') + '" type="button" data-level="' + i + '"' + (open ? '' : ' disabled') + '>' +
        '<span class="lv-no">0' + (i + 1) + '</span>' +
        (open ? '' : '<span class="lv-lock">LOCK</span>') +
        '<span class="lv-name">' + lvl.name + '</span>' +
        '<span class="lv-meta">' + lvl.desc + '</span>' +
        '<span class="lv-best">BEST ' + pg.best + '</span>' +
        '<span class="lv-stars">' + coastStarText(pg.stars) + '</span>' +
        '</button>';
    }).join('');
  }

  function openCoastLevels() {
    if (!lvSelectEl) return;
    if (!coastLevelUnlocked(selectedCoastLevel)) selectedCoastLevel = 0;
    if (lvResultEl) lvResultEl.hidden = true;
    renderCoastCards();
    lvSelectEl.hidden = false;
    setPlaying(false);
    setMood(COAST_LEVELS[selectedCoastLevel].mood);
    if (lvNoteEl) {
      const clearedCount = coastProgress.levels.filter(function (p) { return p.cleared; }).length;
      if (clearedCount >= COAST_LEVELS.length) {
        lvNoteEl.textContent = '三段海岸都已开放。刷新贝壳纪录，或者去夜色里再骑一段。';
      } else {
        const nextLvl = COAST_LEVELS[Math.min(clearedCount, COAST_LEVELS.length - 1)];
        lvNoteEl.textContent = '在 ' + nextLvl.name + ' 捡到 ' + nextLvl.shells + ' 枚贝壳，解锁 ' +
          COAST_LEVELS[Math.min(clearedCount + 1, COAST_LEVELS.length - 1)].name + '。';
      }
    }
    updateMission();
  }

  function startCoastLevel(index) {
    const idx = Math.max(0, Math.min(COAST_LEVELS.length - 1, index | 0));
    if (!coastLevelUnlocked(idx)) return;
    const lvl = COAST_LEVELS[idx];
    selectedCoastLevel = idx;
    state.level = idx;
    state.levelConfig = lvl;
    state.levelTarget = lvl.distance;
    state.levelShellTarget = lvl.shells;
    state.levelActive = true;
    state.distance = 0;
    state.shells.length = 0;
    state.sparks.length = 0;
    state.tracks.length = 0;
    state.shellsFound = 0;
    state.photosTaken = 0;
    state.nextShellAt = 1500;
    state.nextPhotoAt = 4300;
    state.nextEventAt = 5200;
    state.events = 0;
    state.oceanEvent = null;
    state.stageIndex = 0;
    state.nextKm = 1;
    state.finished = false;
    state.lane = 0;
    state.steerT = 0;
    state.steer = 0;
    state.flash = 0;
    if (lvSelectEl) lvSelectEl.hidden = true;
    if (lvResultEl) lvResultEl.hidden = true;
    setMood(lvl.mood);
    setSpeed(lvl.speed);
    setPlaying(true);
    updateMission();
    updateHud();
    showToast(lvl.name + ' · 出发');
  }

  function finishCoastLevel() {
    if (!state.levelActive) return;
    state.levelActive = false;
    setPlaying(false);
    const idx = state.level || 0;
    const lvl = COAST_LEVELS[idx];
    const pg = coastProgress.levels[idx];
    const pass = state.shellsFound >= lvl.shells;
    let stars = 0;
    if (pass) {
      if (state.shellsFound >= lvl.parStars[1]) stars = 3;
      else if (state.shellsFound >= lvl.parStars[0]) stars = 2;
      else stars = 1;
    }
    const score = state.shellsFound * 100 + state.photosTaken * 150 + (pass ? 200 : 0);
    const isBest = score > pg.best;
    pg.best = Math.max(pg.best, score);
    if (pass) pg.cleared = true;
    pg.stars = Math.max(pg.stars, stars);
    saveCoastProgress();
    if (window.CoastalPlayground) {
      try {
        window.CoastalPlayground.report('coast', { cleared: pass, daily: state.shellsFound, shells: state.shellsFound });
      } catch (err) {}
    }

    if (lvResultKickerEl) lvResultKickerEl.textContent = lvl.name + ' · ' + (pass ? 'ARRIVED' : 'SHORT OF SHELLS');
    if (lvResultTitleEl) {
      lvResultTitleEl.textContent = pass
        ? (idx + 1 < COAST_LEVELS.length && !coastProgress.levels[idx + 1].cleared ? '下一段海岸，解锁。' : '这一段，骑完了。')
        : '贝壳还不够，再骑一次。';
    }
    if (lvResultScoreEl) lvResultScoreEl.textContent = String(score);
    if (lvResultStarsEl) lvResultStarsEl.textContent = coastStarText(stars);
    if (lvResultNoteEl) {
      lvResultNoteEl.textContent = (isBest ? 'NEW BEST · ' : 'BEST ') + pg.best +
        ' · 贝壳 ' + state.shellsFound + '/' + lvl.shells + ' · 照片 ' + state.photosTaken;
    }
    if (lvResultNextEl) {
      const hasNext = idx + 1 < COAST_LEVELS.length;
      lvResultNextEl.hidden = !hasNext;
      lvResultNextEl.disabled = !hasNext || !pass;
      lvResultNextEl.textContent = hasNext ? '下一段海岸' : '已通关';
    }
    if (lvResultEl) lvResultEl.hidden = false;
    renderCoastCards();
    updateMission();
    updateHud();
  }

  if (lvCardsEl) {
    lvCardsEl.addEventListener('click', function (e) {
      const card = e.target.closest('.lv-card');
      if (!card || card.disabled) return;
      const i = parseInt(card.getAttribute('data-level'), 10) || 0;
      if (!coastLevelUnlocked(i)) return;
      selectedCoastLevel = i;
      setMood(COAST_LEVELS[i].mood);
      renderCoastCards();
    });
  }
  if (lvStartEl) {
    lvStartEl.addEventListener('click', function () { startCoastLevel(selectedCoastLevel); });
  }
  if (lvResultRetryEl) {
    lvResultRetryEl.addEventListener('click', function () { startCoastLevel(state.level || 0); });
  }
  if (lvResultSelectEl) {
    lvResultSelectEl.addEventListener('click', function () { openCoastLevels(); });
  }
  if (lvResultNextEl) {
    lvResultNextEl.addEventListener('click', function () {
      const next = (state.level || 0) + 1;
      if (next >= COAST_LEVELS.length || !coastLevelUnlocked(next)) return;
      startCoastLevel(next);
    });
  }

  function setFx(on, silent) {
    state.fx = !!on;
    if (fxBtn) {
      fxBtn.classList.toggle('is-off', !state.fx);
      fxBtn.setAttribute('aria-pressed', String(state.fx));
      fxBtn.setAttribute('aria-label', state.fx ? '关闭灯塔光效' : '开启灯塔光效');
    }
    if (!state.fx && beamLayer) beamLayer.style.opacity = '0';
    if (!silent) showToast(state.fx ? '灯塔光效已开启' : '灯塔光效已关闭');
  }

  let hintHidden = false;
  function hideHint() {
    if (hintHidden) return;
    hintHidden = true;
    hint.classList.add('is-hidden');
  }

  function showToast(text) {
    if (!toastEl) return;
    hideHint();
    toastEl.textContent = text;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2300);
  }

  function pulseJourney() {
    if (!journeyEl) return;
    journeyEl.classList.remove('is-pulse');
    void journeyEl.offsetWidth;
    journeyEl.classList.add('is-pulse');
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(() => journeyEl.classList.remove('is-pulse'), 560);
  }

  function updateHud() {
    mileageEl.textContent = (state.distance * 0.000075).toFixed(2);
    if (shellCountEl) shellCountEl.textContent = String(state.shellsFound);
    if (photoCountEl) photoCountEl.textContent = String(state.photosTaken);
    if (photoBarEl) {
      const p = clamp(1 - (state.nextPhotoAt - state.distance) / state.photoInterval, 0, 1);
      photoBarEl.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    }
    updateMission();
  }

  function syncAudioUI() {
    if (!audioBtn) return;
    const a = window.PelicanAudio;
    const ok = !!a && a.available;
    const active = ok && a.started && !a.muted;
    audioBtn.classList.toggle('is-muted', !active);
    audioBtn.setAttribute('aria-pressed', String(active));
    audioBtn.setAttribute('aria-label', !ok ? '环境声不可用' : active ? '关闭环境声' : '开启环境声');
  }

  function unlockAudio() {
    const a = window.PelicanAudio;
    if (!a || !a.available || a.started) return;
    a.start();
    if (a.started) audioStartedAt = performance.now();
    syncAudioUI();
  }

  function pointerGuard(e) {
    const t = e.target;
    return !!(t && t.closest && t.closest('button, input, select, textarea, a, .dock, .brand, .status, .journey, .toast'));
  }

  function setupTouch() {
    window.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType !== 'touch') return;
        if (pointerGuard(e)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 1) {
          drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY };
          pinch = null;
          state.touch.active = true;
          hideHint();
        } else if (activePointers.size === 2) {
          const ps = Array.from(activePointers.values());
          pinch = { ax: (ps[0].x + ps[1].x) / 2, speed: state.speed };
          drag = null;
          state.steerT = 0;
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'touch') return;
        const p = activePointers.get(e.pointerId);
        if (!p) return;
        p.x = e.clientX;
        p.y = e.clientY;
        if (pinch && activePointers.size >= 2) {
          const ps = Array.from(activePointers.values());
          const ax = (ps[0].x + ps[1].x) / 2;
          setSpeed(pinch.speed + (ax - pinch.ax) / 130);
        } else if (drag && e.pointerId === drag.id) {
          const nx = clamp((e.clientX - drag.sx) / (state.W * 0.4), -1, 1);
          const ny = clamp((e.clientY - drag.sy) / (state.H * 0.4), -1, 1);
          state.mouse.tx = nx;
          state.mouse.ty = ny;
          state.steerT = nx * 0.9;
        }
      },
      { passive: true }
    );

    const end = (e) => {
      if (e.pointerType !== 'touch') return;
      if (!activePointers.has(e.pointerId)) return;
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) {
        drag = null;
        pinch = null;
        state.touch.active = false;
        state.steerT = 0;
      } else if (activePointers.size === 1) {
        const entry = Array.from(activePointers.entries())[0];
        pinch = null;
        drag = { id: entry[0], sx: entry[1].x, sy: entry[1].y };
      }
    };
    window.addEventListener('pointerup', end, { passive: true });
    window.addEventListener('pointercancel', end, { passive: true });

    window.addEventListener(
      'touchmove',
      (e) => {
        if (e.target === canvas && e.cancelable) e.preventDefault();
      },
      { passive: false }
    );
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
  }

  function setupUI() {
    beamLayer = document.getElementById('beamLayer');
    beamCone = document.getElementById('beamCone');
    beamCore = document.getElementById('beamCore');
    beamPool = document.getElementById('beamPool');
    if (beamCone) beamCone.style.backgroundImage = 'url("' + getConeTexture().toDataURL() + '")';
    if (beamCore) beamCore.style.backgroundImage = 'url("' + getConeTexture().toDataURL() + '")';
    setFx(state.fx, true);
    updatePlayUI();
    speedVal.textContent = state.speed.toFixed(1) + '×';
    updateHud();
    syncAudioUI();
    setupTouch();

    playBtn.addEventListener('click', () => setPlaying(!state.playing));

    speedInput.addEventListener('input', () => {
      state.speed = parseFloat(speedInput.value);
      speedVal.textContent = state.speed.toFixed(1) + '×';
      hideHint();
    });

    moodBtns.forEach((btn) => {
      btn.addEventListener('click', () => setMood(parseInt(btn.dataset.mood, 10)));
    });

    if (fxBtn) {
      fxBtn.addEventListener('click', () => setFx(!state.fx));
    }

    if (audioBtn) {
      audioBtn.addEventListener('click', () => {
        const a = window.PelicanAudio;
        if (!a || !a.available) {
          showToast('此设备暂不支持环境声');
          return;
        }
        if (!a.started) {
          a.start();
          a.setMuted(false);
          audioStartedAt = performance.now();
        } else if (performance.now() - audioStartedAt > 600) {
          a.toggle();
        }
        syncAudioUI();
        hideHint();
      });
    }
    if (window.PelicanAudio && window.PelicanAudio.onChange) {
      window.PelicanAudio.onChange(syncAudioUI);
    }
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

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
      if (state.touch.active) return;
      state.mouse.tx = 0;
      state.mouse.ty = 0;
    });

    window.addEventListener('keydown', (e) => {
      const t = e.target;
      const interactive = t && t.closest && t.closest('button, a, input, select, textarea, [role="button"], [contenteditable="true"]');
      if (interactive) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setPlaying(!state.playing);
      } else if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        e.preventDefault();
        const dir = e.code === 'ArrowLeft' ? -1 : 1;
        state.steerT = dir * 0.85;
        state.mouse.tx = dir * 0.85;
        hideHint();
      } else if (e.code === 'ArrowUp' || e.code === 'ArrowDown') {
        e.preventDefault();
        setSpeed(state.speed + (e.code === 'ArrowUp' ? 0.1 : -0.1));
        hideHint();
      } else if (e.code === 'KeyM') {
        const a = window.PelicanAudio;
        if (a && a.available) {
          if (!a.started) {
            a.start();
            a.setMuted(false);
            audioStartedAt = performance.now();
          } else {
            a.toggle();
          }
          syncAudioUI();
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
        state.steerT = 0;
        state.mouse.tx = 0;
      }
    });

    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      if (hintText) hintText.textContent = '拖动转向 · 双指调速';
    }

    setTimeout(hideHint, 9000);
    setInterval(updateHud, 200);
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

    function nightTargetAt(x, y) {
      const lh = nightHits.lighthouse;
      if (lh && Math.hypot(x - lh.x, y - lh.y) <= lh.r) return { type: 'lighthouse' };
      for (let i = 0; i < nightHits.lanterns.length; i += 1) {
        const l = nightHits.lanterns[i];
        if (Math.hypot(x - l.x, y - l.y) <= l.r) return { type: 'lantern', index: l.index };
      }
      return null;
    }

    canvas.addEventListener('pointerdown', (e) => {
      if ((pal.night || 0) < 0.5) return;
      const hit = nightTargetAt(e.clientX, e.clientY);
      if (!hit) return;
      if (hit.type === 'lighthouse') {
        state.lighthouseFlash = state.t;
        showToast('灯塔回应了你的注视');
      } else {
        lanternWishes[hit.index] = state.t;
        showToast('灯笼带着愿望升空');
      }
    }, { passive: true });

    let nightHover = false;
    canvas.addEventListener('pointermove', (e) => {
      const hit = (pal.night || 0) >= 0.5 ? nightTargetAt(e.clientX, e.clientY) : null;
      const on = !!hit;
      if (on !== nightHover) {
        nightHover = on;
        canvas.style.cursor = on ? 'pointer' : '';
      }
    }, { passive: true });

    requestAnimationFrame(frame);
    openCoastLevels();
  }

  window.__pelican = {
    state, L, quality: QUALITY, setMood, setSpeed, setPlaying, setFx, canvas, nightHits, lanternWishes,
    levels: COAST_LEVELS, openLevels: openCoastLevels, startLevel: startCoastLevel,
    get progress() { return coastProgress; },
    resetProgress: function () { coastProgress = blankCoastProgress(); selectedCoastLevel = 0; saveCoastProgress(); renderCoastCards(); }
  };

  init();
})();
