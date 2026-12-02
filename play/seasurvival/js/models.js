/* ============================================================
   海上生存 · 程序化模型与材质
   ============================================================ */
(function () {
  'use strict';

  function tex(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    // 画布贴图按 sRGB 采样，避免与输出编码叠加后整体发白
    t.encoding = THREE.sRGBEncoding;
    return t;
  }

  const woodTex = tex(256, 256, (g, w, h) => {
    g.fillStyle = '#6d4c2c'; g.fillRect(0, 0, w, h);
    const planks = 5, pw = w / planks;
    for (let i = 0; i < planks; i++) {
      const shade = 88 + Math.random() * 34;
      g.fillStyle = 'rgb(' + (shade + 24) + ',' + (shade * 0.72) + ',' + (shade * 0.46) + ')';
      g.fillRect(i * pw + 1, 0, pw - 2, h);
      g.strokeStyle = 'rgba(38,24,12,.55)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(i * pw, 0); g.lineTo(i * pw, h); g.stroke();
      // 木纹
      for (let k = 0; k < 12; k++) {
        g.strokeStyle = 'rgba(52,34,16,' + (0.05 + Math.random() * 0.12) + ')';
        g.lineWidth = 0.8 + Math.random();
        g.beginPath();
        const x = i * pw + 3 + Math.random() * (pw - 6);
        g.moveTo(x, 0);
        for (let y = 0; y < h; y += 16) {
          g.lineTo(x + Math.sin(y * 0.05 + k) * 2.2, y);
        }
        g.stroke();
      }
      // 钉子
      g.fillStyle = 'rgba(28,22,18,.55)';
      g.beginPath(); g.arc(i * pw + 8, 14, 2.2, 0, 7); g.fill();
      g.beginPath(); g.arc(i * pw + 8, h - 14, 2.2, 0, 7); g.fill();
    }
  });
  woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;

  const metalTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = '#6d777a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 700; i++) {
      g.fillStyle = 'rgba(' + (120 + Math.random() * 70) + ',' + (120 + Math.random() * 60) + ',' + (120 + Math.random() * 55) + ',.16)';
      g.fillRect(Math.random() * w, Math.random() * h, 2, 1);
    }
    for (let i = 0; i < 18; i++) {
      g.strokeStyle = 'rgba(190,120,70,.18)';
      g.lineWidth = Math.random() * 3;
      g.beginPath();
      const x = Math.random() * w, y = Math.random() * h;
      g.moveTo(x, y); g.lineTo(x + Math.random() * 30 - 15, y + Math.random() * 30 - 15);
      g.stroke();
    }
  });

  const terrainTex = tex(128, 128, (g, w, h) => {
    g.fillStyle = '#cfcfcf'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const v = 150 + Math.random() * 105;
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',.12)';
      g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = 'rgba(90,90,90,.10)';
      g.lineWidth = 1;
      g.beginPath();
      const x = Math.random() * w, y = Math.random() * h;
      g.moveTo(x, y); g.lineTo(x + Math.random() * 12 - 6, y + Math.random() * 12 - 6);
      g.stroke();
    }
  });
  terrainTex.wrapS = terrainTex.wrapT = THREE.RepeatWrapping;
  terrainTex.repeat.set(18, 18);

  // 船帆：帆布接缝、缝线、油渍与褪色徽记
  const sailTex = tex(256, 384, (g, w, h) => {
    g.fillStyle = '#d9cfb6'; g.fillRect(0, 0, w, h);
    const grd = g.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, 'rgba(255,250,232,.24)');
    grd.addColorStop(0.5, 'rgba(190,175,145,.10)');
    grd.addColorStop(1, 'rgba(120,106,82,.22)');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
    // 横向帆布拼条
    for (let y = 0; y < h; y += 46) {
      g.fillStyle = 'rgba(255,248,230,' + (0.06 + Math.random() * 0.07) + ')';
      g.fillRect(0, y, w, 44);
      g.strokeStyle = 'rgba(96,82,58,.42)';
      g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      g.strokeStyle = 'rgba(255,252,240,.35)';
      g.lineWidth = 0.8;
      g.beginPath(); g.moveTo(0, y + 3); g.lineTo(w, y + 3); g.stroke();
      // 缝线
      g.setLineDash([5, 4]);
      g.strokeStyle = 'rgba(92,78,54,.5)';
      g.lineWidth = 1;
      g.beginPath(); g.moveTo(0, y + 9); g.lineTo(w, y + 9); g.stroke();
      g.setLineDash([]);
    }
    // 竖向布幅
    for (let x = 64; x < w; x += 64) {
      g.strokeStyle = 'rgba(105,90,64,.30)';
      g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      g.setLineDash([4, 6]);
      g.strokeStyle = 'rgba(90,76,52,.35)';
      g.beginPath(); g.moveTo(x + 4, 0); g.lineTo(x + 4, h); g.stroke();
      g.setLineDash([]);
    }
    // 褪色徽记
    g.save();
    g.translate(w / 2, h * 0.40);
    g.strokeStyle = 'rgba(58,92,104,.55)'; g.lineWidth = 4;
    g.beginPath(); g.arc(0, 0, 52, 0, 7); g.stroke();
    g.lineWidth = 2;
    g.beginPath(); g.arc(0, 0, 42, 0, 7); g.stroke();
    for (let i = 0; i < 3; i++) {
      g.strokeStyle = 'rgba(52,86,98,' + (0.5 - i * 0.1) + ')';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(0, 6 + i * 9, 26 + i * 3, Math.PI * 0.15, Math.PI * 0.85);
      g.stroke();
    }
    g.restore();
    // 边角补丁与污渍
    g.fillStyle = 'rgba(150,130,98,.35)';
    g.fillRect(14, 22, 34, 28);
    g.strokeStyle = 'rgba(88,72,50,.45)'; g.setLineDash([3, 3]);
    g.strokeRect(14, 22, 34, 28); g.setLineDash([]);
    for (let i = 0; i < 26; i++) {
      const rx = Math.random() * w, ry = Math.random() * h, rr = 8 + Math.random() * 26;
      const rg = g.createRadialGradient(rx, ry, 0, rx, ry, rr);
      rg.addColorStop(0, 'rgba(120,100,70,' + (0.03 + Math.random() * 0.05) + ')');
      rg.addColorStop(1, 'rgba(120,100,70,0)');
      g.fillStyle = rg;
      g.beginPath(); g.arc(rx, ry, rr, 0, 7); g.fill();
    }
  });

  const foamTex = tex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.62 + Math.random() * 0.3;
      const x = w / 2 + Math.cos(a) * r * w / 2;
      const y = h / 2 + Math.sin(a) * r * h / 2;
      const rad = 2 + Math.random() * 9;
      const grd = g.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, 'rgba(255,255,255,' + (0.18 + Math.random() * 0.3) + ')');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill();
    }
  });

  // 水下焦散：交错的柔性光网
  const causticTex = tex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.lineCap = 'round';
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * w, y = Math.random() * h;
      const r = 18 + Math.random() * 52;
      const a0 = Math.random() * 6.28, a1 = a0 + 1.2 + Math.random() * 1.8;
      g.strokeStyle = 'rgba(190,245,240,' + (0.10 + Math.random() * 0.16) + ')';
      g.lineWidth = 2 + Math.random() * 5;
      g.beginPath();
      g.arc(x, y, r, a0, a1);
      g.stroke();
      g.strokeStyle = 'rgba(230,255,250,' + (0.05 + Math.random() * 0.1) + ')';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(x, y, r - 5, a0, a1);
      g.stroke();
    }
  });
  causticTex.wrapS = causticTex.wrapT = THREE.RepeatWrapping;

  const glowTex = tex(128, 128, (g, w, h) => {
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,255,255,1)');
    grd.addColorStop(0.25, 'rgba(255,220,150,.75)');
    grd.addColorStop(1, 'rgba(255,120,20,0)');
    g.fillStyle = grd; g.fillRect(0, 0, w, h);
  });

  const M = {
    wood: new THREE.MeshStandardMaterial({ map: woodTex, color: 0xc9ad8a, roughness: 0.86, metalness: 0.04 }),
    woodDark: new THREE.MeshStandardMaterial({ map: woodTex, color: 0x8a6a49, roughness: 0.92, metalness: 0.03 }),
    woodPale: new THREE.MeshStandardMaterial({ map: woodTex, color: 0xdcc4a1, roughness: 0.9 }),
    metal: new THREE.MeshStandardMaterial({ map: metalTex, color: 0xa8b3b5, roughness: 0.38, metalness: 0.78 }),
    rust: new THREE.MeshStandardMaterial({ map: metalTex, color: 0x9a6446, roughness: 0.75, metalness: 0.45 }),
    rope: new THREE.MeshStandardMaterial({ color: 0xbfa77a, roughness: 1.0 }),
    cloth: new THREE.MeshStandardMaterial({ color: 0xd9ceb0, roughness: 0.95, side: THREE.DoubleSide }),
    clothDark: new THREE.MeshStandardMaterial({ color: 0x8d9b93, roughness: 0.95, side: THREE.DoubleSide }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x3f7d46, roughness: 0.82, side: THREE.DoubleSide }),
    leafDark: new THREE.MeshStandardMaterial({ color: 0x2c5c35, roughness: 0.85, side: THREE.DoubleSide }),
    glass: new THREE.MeshStandardMaterial({ color: 0x9fe4dd, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.42 }),
    bluePlastic: new THREE.MeshStandardMaterial({ color: 0x2f6f96, roughness: 0.55, metalness: 0.1 }),
    whitePlastic: new THREE.MeshStandardMaterial({ color: 0xc9d4d2, roughness: 0.6 }),
    sand: new THREE.MeshStandardMaterial({ color: 0xc8b183, roughness: 1.0 }),
    rock: new THREE.MeshStandardMaterial({ color: 0x6a6f6c, roughness: 0.95 }),
    rockDark: new THREE.MeshStandardMaterial({ color: 0x434b4b, roughness: 0.95 }),
    grass: new THREE.MeshStandardMaterial({ color: 0x5b7a44, roughness: 0.95 }),
    copper: new THREE.MeshStandardMaterial({ color: 0x4f8a78, roughness: 0.55, metalness: 0.65 }),
    sulfur: new THREE.MeshStandardMaterial({ color: 0xd7b64a, roughness: 0.7, emissive: 0x4a3a05, emissiveIntensity: 0.3 }),
    coral: new THREE.MeshStandardMaterial({ color: 0xd8776e, roughness: 0.85 }),
    coral2: new THREE.MeshStandardMaterial({ color: 0xd4a05a, roughness: 0.85 }),
    clay: new THREE.MeshStandardMaterial({ color: 0x9a7255, roughness: 1.0 }),
    weed: new THREE.MeshStandardMaterial({ color: 0x3e7a5a, roughness: 0.9, side: THREE.DoubleSide }),
    shark: new THREE.MeshStandardMaterial({ color: 0x3c4a52, roughness: 0.62, metalness: 0.08 }),
    sharkBelly: new THREE.MeshStandardMaterial({ color: 0x9aa7a6, roughness: 0.72 }),
    sharkEye: new THREE.MeshStandardMaterial({ color: 0xe8e4d8, roughness: 0.3 }),
    flame: new THREE.MeshBasicMaterial({ color: 0xffb05a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
    flameCore: new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }),
    beaconRed: new THREE.MeshBasicMaterial({ color: 0xff4a3a }),
    fish: new THREE.MeshStandardMaterial({ color: 0x9fb6bb, roughness: 0.5, metalness: 0.2 }),
    fish2: new THREE.MeshStandardMaterial({ color: 0x6f8f9c, roughness: 0.55, metalness: 0.15 }),
    ropeDark: new THREE.MeshStandardMaterial({ color: 0x86734f, roughness: 1.0 })
  };

  // 十六进制颜色按 sRGB 创作，渲染链路按线性计算，这里统一转线性
  Object.keys(M).forEach(k => {
    const m = M[k];
    if (m && m.color) m.color.convertSRGBToLinear();
    if (m && m.emissive) m.emissive.convertSRGBToLinear();
  });

  function mesh(geo, mat, x, y, z, parent) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true;
    m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  }

  function box(w, h, d, mat, x, y, z, parent) {
    return mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  }

  function cyl(rt, rb, h, seg, mat, x, y, z, parent) {
    return mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 10), mat, x, y, z, parent);
  }

  function makeFlame(parent, y, scale) {
    const g = new THREE.Group();
    g.position.y = y;
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.16 * scale, 0.55 * scale, 7), M.flame);
    outer.position.y = 0.22 * scale;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.075 * scale, 0.32 * scale, 6), M.flameCore);
    inner.position.y = 0.16 * scale;
    g.add(outer); g.add(inner);
    parent.add(g);
    return g;
  }

  // 角落风灯：金属骨架 + 暖光玻璃 + 光晕
  function makeLantern() {
    const g = new THREE.Group();
    const metal = M.metal;
    cyl(0.105, 0.12, 0.045, 8, metal, 0, 0.022, 0, g);
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * Math.PI * 2 + Math.PI / 4;
      box(0.016, 0.3, 0.016, metal, Math.cos(a) * 0.082, 0.2, Math.sin(a) * 0.082, g);
    }
    const gm = new THREE.MeshStandardMaterial({
      color: 0xffd6a0, emissive: 0xff9636, emissiveIntensity: 1.9,
      transparent: true, opacity: 0.62, roughness: 0.25, metalness: 0.0
    });
    gm.color.convertSRGBToLinear();
    gm.emissive.convertSRGBToLinear();
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.24, 10), gm);
    glass.position.y = 0.2; g.add(glass);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), M.flameCore);
    core.position.y = 0.19; g.add(core);
    cyl(0.125, 0.09, 0.05, 8, metal, 0, 0.365, 0, g);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.011, 5, 14, Math.PI), metal);
    ring.position.y = 0.41; g.add(ring);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTex, color: 0xffb264, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: false
    }));
    halo.scale.set(0.9, 0.9, 1);
    halo.position.y = 0.2;
    g.add(halo);
    g.userData.halo = halo;
    const light = new THREE.PointLight(0xffa552, 0.6, 7, 2);
    light.position.y = 0.22;
    g.add(light);
    g.userData.light = light;
    g.userData.isLantern = true;
    g.traverse(o => { if (o.isMesh) o.castShadow = false; });
    return g;
  }

  function makeStructure(id) {
    const g = new THREE.Group();
    g.userData.id = id;
    switch (id) {
      case 'purifier': {
        box(0.9, 0.14, 0.72, M.metal, 0, 0.09, 0, g);
        cyl(0.3, 0.32, 0.62, 12, M.rust, -0.16, 0.47, 0, g);
        cyl(0.2, 0.2, 0.45, 12, M.glass, 0.22, 0.44, 0.02, g);
        const tube = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 18, Math.PI), M.metal);
        tube.rotation.x = Math.PI / 2; tube.position.set(0.05, 0.78, 0); g.add(tube);
        box(0.5, 0.05, 0.3, M.metal, 0, 0.16, 0.28, g);
        break;
      }
      case 'grill': {
        box(0.94, 0.32, 0.82, M.metal, 0, 0.2, 0, g);
        for (let i = 0; i < 5; i++) cyl(0.018, 0.018, 0.74, 6, M.rust, -0.32 + i * 0.16, 0.4, 0, g).rotation.x = Math.PI / 2;
        for (let li = 0; li < 2; li++) {
          const lx = li ? 0.34 : -0.34;
          cyl(0.03, 0.03, 0.34, 6, M.metal, lx, 0.16, 0.3, g);
          cyl(0.03, 0.03, 0.34, 6, M.metal, lx, 0.16, -0.3, g);
        }
        const fl = makeFlame(g, 0.34, 1.15);
        g.userData.flame = fl;
        break;
      }
      case 'collector': {
        cyl(0.3, 0.34, 0.72, 12, M.bluePlastic, 0, 0.37, 0, g);
        const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.16, 0.48, 16, 1, true), M.metal);
        funnel.position.y = 0.98; funnel.material = M.metal.clone(); funnel.material.side = THREE.DoubleSide; g.add(funnel);
        cyl(0.05, 0.05, 0.36, 6, M.metal, 0, 0.72, 0, g);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.028, 6, 20), M.rope);
        ring.rotation.x = Math.PI / 2; ring.position.y = 1.22; g.add(ring);
        break;
      }
      case 'storage': {
        box(1.12, 0.56, 0.72, M.woodDark, 0, 0.28, 0, g);
        const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 1.1, 10, 1, false, 0, Math.PI), M.woodDark);
        lid.rotation.z = Math.PI / 2; lid.position.y = 0.58; g.add(lid);
        box(1.16, 0.06, 0.08, M.metal, 0, 0.42, 0.34, g);
        box(1.16, 0.06, 0.08, M.metal, 0, 0.42, -0.34, g);
        box(0.12, 0.16, 0.06, M.metal, 0, 0.5, 0.37, g);
        break;
      }
      case 'bed': {
        box(1.16, 0.12, 2.0, M.woodDark, 0, 0.1, 0, g);
        box(1.06, 0.22, 1.86, M.cloth, 0, 0.26, 0, g);
        box(0.72, 0.16, 0.34, M.clothDark, 0, 0.42, -0.72, g);
        box(1.12, 0.35, 0.08, M.woodDark, 0, 0.3, -0.98, g);
        break;
      }
      case 'torch': {
        cyl(0.045, 0.06, 1.86, 8, M.woodDark, 0, 0.93, 0, g);
        cyl(0.012, 0.012, 0.26, 5, M.rope, 0, 1.8, 0, g);
        const fl = makeFlame(g, 1.94, 0.95);
        g.userData.flame = fl;
        const light = new THREE.PointLight(0xffa14a, 1.15, 10, 2);
        light.position.set(0, 2.15, 0);
        g.add(light);
        g.userData.light = light;
        break;
      }
      case 'research': {
        box(1.36, 0.08, 0.9, M.woodPale, 0, 0.8, 0, g);
        [[-0.58, -0.36], [0.58, -0.36], [-0.58, 0.36], [0.58, 0.36]].forEach(p => {
          cyl(0.045, 0.05, 0.8, 6, M.woodDark, p[0], 0.4, p[1], g);
        });
        box(0.42, 0.02, 0.3, M.cloth, -0.3, 0.85, 0.12, g);
        box(0.36, 0.02, 0.26, M.cloth, 0.28, 0.85, -0.18, g);
        cyl(0.09, 0.1, 0.3, 8, M.metal, 0.34, 0.9, 0.22, g);
        cyl(0.03, 0.03, 0.22, 6, M.metal, 0.34, 1.14, 0.22, g);
        break;
      }
      case 'plant': {
        box(1.5, 0.3, 0.92, M.woodDark, 0, 0.16, 0, g);
        box(1.36, 0.12, 0.78, new THREE.MeshStandardMaterial({ color: 0x3d2c1e, roughness: 1 }), 0, 0.33, 0, g);
        for (let i = 0; i < 6; i++) {
          const s = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.34, 5), M.leaf);
          s.position.set(-0.5 + i * 0.2, 0.52, (i % 2 ? 0.16 : -0.16));
          s.rotation.z = (Math.random() - 0.5) * 0.5;
          g.add(s);
        }
        break;
      }
      case 'furnace': {
        box(1.05, 1.1, 0.92, M.rockDark, 0, 0.55, 0, g);
        box(0.52, 0.42, 0.04, new THREE.MeshStandardMaterial({ color: 0x2b1a10, emissive: 0xff5a12, emissiveIntensity: 1.4 }), 0, 0.36, 0.47, g);
        cyl(0.14, 0.17, 0.6, 8, M.metal, 0.24, 1.35, -0.12, g);
        box(1.1, 0.08, 0.96, M.metal, 0, 1.12, 0, g);
        const light = new THREE.PointLight(0xff6a22, 0.8, 7, 2);
        light.position.set(0, 0.5, 0.6); g.add(light);
        g.userData.light = light;
        break;
      }
      case 'sail': {
        cyl(0.07, 0.09, 3.9, 8, M.woodDark, 0, 1.95, 0, g);
        const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.0, 6), M.woodDark);
        boom.rotation.z = Math.PI / 2; boom.position.set(0, 3.55, 0); g.add(boom);
        // 有弧度的帆布，而不是一张纸
        const sgeo = new THREE.PlaneGeometry(1.86, 2.45, 12, 16);
        const sp = sgeo.attributes.position;
        for (let i = 0; i < sp.count; i++) {
          const u = sp.getX(i) / 1.86 + 0.5;
          const v = sp.getY(i) / 2.45 + 0.5;
          const bulge = Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * 0.30;
          sp.setZ(i, bulge + Math.sin(u * Math.PI * 3 + v * Math.PI * 2) * 0.018);
          // 下缘略收，帆形更自然
          sp.setX(i, sp.getX(i) * (1.0 - 0.06 * (1 - v)));
        }
        sgeo.computeVertexNormals();
        const sailMat = new THREE.MeshStandardMaterial({
          map: sailTex, color: 0xe8dec6, roughness: 0.96, metalness: 0.0,
          side: THREE.DoubleSide
        });
        sailMat.color.convertSRGBToLinear();
        const cloth = new THREE.Mesh(sgeo, sailMat);
        cloth.position.set(0.02, 2.28, 0.07);
        cloth.castShadow = false;
        g.add(cloth);
        g.userData.cloth = cloth;
        g.userData.clothMat = sailMat;
        // 帆缘绳与系索
        const edge = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2.47, 4), M.ropeDark);
        edge.position.set(0.93, 2.28, 0.08); g.add(edge);
        const edge2 = edge.clone(); edge2.position.x = -0.93; g.add(edge2);
        const lash = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1.15, 4), M.rope);
        lash.position.set(0.86, 2.85, 0.05); lash.rotation.z = 0.62; g.add(lash);
        const rig = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.2, 4), M.rope);
        rig.position.set(0, 2.0, -0.1); rig.rotation.x = 0.1; g.add(rig);
        break;
      }
      case 'helm': {
        cyl(0.18, 0.24, 0.95, 10, M.woodDark, 0, 0.48, 0, g);
        const wheel = new THREE.Group();
        wheel.position.set(0, 1.12, 0.08);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 8, 22), M.woodDark);
        wheel.add(rim);
        for (let i = 0; i < 8; i++) {
          const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.82, 5), M.woodDark);
          sp.rotation.z = (i / 8) * Math.PI * 2;
          wheel.add(sp);
          const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), M.woodPale);
          knob.position.set(Math.cos(i / 8 * Math.PI * 2) * 0.46, Math.sin(i / 8 * Math.PI * 2) * 0.46, 0);
          wheel.add(knob);
        }
        g.add(wheel);
        g.userData.wheel = wheel;
        break;
      }
      case 'bait': {
        cyl(0.05, 0.07, 1.5, 6, M.woodDark, 0, 0.75, 0, g);
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 4), M.rope);
        rope.position.set(0, 1.35, 0.3); rope.rotation.x = 0.9; g.add(rope);
        const fish = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), M.rust);
        fish.scale.set(0.6, 0.5, 1.3); fish.position.set(0, 1.05, 0.55); g.add(fish);
        g.userData.hanging = fish;
        break;
      }
      case 'beacon': {
        cyl(0.09, 0.13, 2.5, 8, M.metal, 0, 1.25, 0, g);
        const dish = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), M.whitePlastic);
        dish.scale.set(1, 0.55, 1); dish.position.set(0, 2.7, 0); dish.rotation.x = -0.5; g.add(dish);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), M.beaconRed);
        bulb.position.set(0, 2.55, 0); g.add(bulb);
        const light = new THREE.PointLight(0xff2a1a, 1.2, 12, 2);
        light.position.set(0, 2.55, 0); g.add(light);
        g.userData.light = light;
        g.userData.bulb = bulb;
        break;
      }
      case 'deck': {
        // 二层甲板：木板平台 + 四角立柱 + 靠边木梯
        box(1.92, 0.14, 1.92, M.wood, 0, -0.04, 0, g);
        [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]].forEach(p => {
          cyl(0.055, 0.075, 2.2, 6, M.woodDark, p[0], -1.15, p[1], g);
        });
        // 护栏
        for (let i = 0; i < 5; i++) {
          const x = -0.8 + i * 0.4;
          cyl(0.02, 0.02, 0.5, 5, M.rope, x, 0.24, -0.9, g);
        }
        const rail = cyl(0.022, 0.022, 1.7, 5, M.rope, 0, 0.48, -0.9, g);
        rail.rotation.z = Math.PI / 2;
        // 木梯靠在侧面
        [[-0.98, -0.45], [-0.98, 0.45]].forEach(p => {
          const side = cyl(0.035, 0.04, 2.3, 5, M.woodDark, p[0], -1.15, p[1], g);
        });
        for (let i = 0; i < 7; i++) {
          const rung = cyl(0.02, 0.02, 0.94, 5, M.woodPale, -0.98, -1.95 + i * 0.3, 0, g);
          rung.rotation.x = Math.PI / 2;
        }
        break;
      }
      case 'solarStill': {
        // 浅水盘 + 玻璃锥罩 + 三脚支架
        cyl(0.52, 0.56, 0.16, 16, M.rust, 0, 0.1, 0, g);
        cyl(0.46, 0.46, 0.04, 16, new THREE.MeshStandardMaterial({
          color: 0x1b4a52, roughness: 0.25, metalness: 0.3
        }), 0, 0.2, 0, g);
        const dome = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.62, 18, 1, true), M.glass);
        dome.position.y = 0.52; g.add(dome);
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 + 0.5;
          const leg = cyl(0.018, 0.022, 0.62, 5, M.metal,
            Math.cos(a) * 0.44, 0.3, Math.sin(a) * 0.44, g);
          leg.rotation.z = -Math.cos(a) * 0.22;
          leg.rotation.x = Math.sin(a) * 0.22;
        }
        const drip = cyl(0.035, 0.035, 0.26, 6, M.metal, 0.18, 0.36, 0.3, g);
        drip.rotation.x = 0.5;
        break;
      }
      case 'driftNet': {
        // 两根歪斜的桩，中间挂着一张被风吹鼓的网
        [[-0.72, 0], [0.72, 0]].forEach(p => {
          const post = cyl(0.05, 0.07, 1.15, 6, M.woodDark, p[0], 0.57, 0, g);
          post.rotation.z = p[0] * 0.08;
        });
        const netGeo = new THREE.PlaneGeometry(1.46, 0.92, 10, 6);
        const np = netGeo.attributes.position;
        for (let i = 0; i < np.count; i++) {
          const u = np.getX(i) / 1.46 + 0.5;
          np.setZ(i, Math.sin(u * Math.PI) * 0.14 + Math.sin(np.getY(i) * 6) * 0.015);
        }
        netGeo.computeVertexNormals();
        const netMat = new THREE.MeshStandardMaterial({
          color: 0x9fb8ae, roughness: 0.95, side: THREE.DoubleSide,
          transparent: true, opacity: 0.72, wireframe: false
        });
        const net = new THREE.Mesh(netGeo, netMat);
        net.position.set(0, 0.72, 0.02); g.add(net);
        for (let i = 0; i < 4; i++) {
          cyl(0.008, 0.008, 0.92, 4, M.rope, -0.6 + i * 0.4, 0.72, 0.02, g);
        }
        // 网里偶尔挂着的一条鱼
        const fish = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.24, 5), M.fish);
        fish.rotation.z = Math.PI / 2;
        fish.position.set(0.16, 0.5, 0.12); g.add(fish);
        g.userData.fish = fish;
        break;
      }
      case 'dryingRack': {
        // 门形木架，横杆上垂着几条晒鱼
        [[-0.58, -0.2], [0.58, -0.2], [-0.58, 0.2], [0.58, 0.2]].forEach(p => {
          cyl(0.035, 0.045, 1.5, 6, M.woodDark, p[0], 0.75, p[1], g);
        });
        const bar = cyl(0.03, 0.03, 1.3, 6, M.wood, 0, 1.48, 0, g);
        bar.rotation.z = Math.PI / 2;
        for (let i = 0; i < 4; i++) {
          const x = -0.48 + i * 0.32;
          const twine = cyl(0.006, 0.006, 0.16, 4, M.rope, x, 1.38, 0, g);
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.3, 0.03),
            new THREE.MeshStandardMaterial({ color: 0xa8734a, roughness: 0.9 }));
          strip.position.set(x, 1.16, 0.01);
          strip.rotation.z = (i % 2 ? 1 : -1) * 0.07;
          g.add(strip);
        }
        break;
      }
      case 'lanternPost': {
        cyl(0.06, 0.085, 2.05, 8, M.woodDark, 0, 1.02, 0, g);
        const arm = cyl(0.03, 0.03, 0.5, 5, M.woodDark, 0.22, 2.03, 0, g);
        arm.rotation.z = Math.PI / 2;
        cyl(0.01, 0.01, 0.18, 4, M.rope, 0.4, 1.93, 0, g);
        const lantern = makeLantern();
        lantern.position.set(0.4, 1.66, 0);
        lantern.scale.setScalar(1.35);
        g.add(lantern);
        g.userData.lantern = lantern;
        g.userData.light = lantern.userData.light;
        g.userData.halo = lantern.userData.halo;
        break;
      }
      default: {
        box(0.9, 0.7, 0.9, M.woodDark, 0, 0.35, 0, g);
        break;
      }
    }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return g;
  }

  function makeShark() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), M.shark);
    body.scale.set(0.62, 0.55, 1.9);
    g.add(body);

    const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), M.sharkBelly);
    belly.scale.set(0.48, 0.3, 1.55);
    belly.position.y = -0.24;
    g.add(belly);

    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 10), M.shark);
    snout.rotation.x = -Math.PI / 2;
    snout.position.set(0, 0.02, 1.95);
    g.add(snout);

    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.85, 3), M.shark);
    dorsal.position.set(0, 0.72, 0.25);
    dorsal.rotation.z = Math.PI;
    dorsal.scale.set(0.42, 1, 1.5);
    g.add(dorsal);

    const tail = new THREE.Group();
    tail.position.set(0, 0.05, -1.75);
    const tailTop = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.9, 3), M.shark);
    tailTop.position.set(0, 0.34, -0.3); tailTop.rotation.x = 0.6; tailTop.scale.set(0.3, 1, 1.1); tail.add(tailTop);
    const tailBottom = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 3), M.shark);
    tailBottom.position.set(0, -0.22, -0.25); tailBottom.rotation.x = -0.5; tailBottom.scale.set(0.3, 1, 1); tail.add(tailBottom);
    g.add(tail);

    [-1, 1].forEach(s => {
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 3), M.shark);
      fin.position.set(s * 0.62, -0.08, 0.45);
      fin.rotation.z = s * 1.15;
      fin.rotation.x = 0.2;
      fin.scale.set(0.2, 1, 0.75);
      g.add(fin);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), M.sharkEye);
      eye.position.set(s * 0.4, 0.16, 1.55);
      g.add(eye);
    });

    const jaw = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.35), M.sharkBelly);
    jaw.scale.set(0.42, 0.22, 0.9);
    jaw.position.set(0, -0.2, 1.35);
    g.add(jaw);

    g.userData.tail = tail;
    g.userData.body = body;
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
    return g;
  }

  function makeDebris(type) {
    const g = new THREE.Group();
    if (type === 'wood') {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.7, 8), M.woodDark);
      log.rotation.z = Math.PI / 2;
      g.add(log);
      const log2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.25, 7), M.wood);
      log2.rotation.z = Math.PI / 2; log2.rotation.y = 0.5; log2.position.set(0.1, 0.16, 0.2);
      g.add(log2);
    } else if (type === 'plastic') {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.75, 10), M.bluePlastic);
      b.rotation.z = Math.PI / 2; g.add(b);
      const n = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.22, 8), M.whitePlastic);
      n.rotation.z = Math.PI / 2; n.position.x = 0.48; g.add(n);
      const bottle2 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 8), M.whitePlastic);
      bottle2.rotation.z = Math.PI / 2; bottle2.position.set(-0.2, 0.16, 0.22); g.add(bottle2);
    } else if (type === 'leaf') {
      for (let i = 0; i < 4; i++) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 1.5), M.leaf);
        p.rotation.x = -Math.PI / 2;
        p.rotation.z = i * 0.9;
        p.position.set(Math.cos(i * 2) * 0.25, i * 0.03, Math.sin(i * 2) * 0.25);
        g.add(p);
      }
    } else if (type === 'barrel') {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.95, 14), M.rust);
      b.rotation.z = Math.PI / 2; g.add(b);
      [-0.3, 0.3].forEach(x => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.025, 5, 16), M.metal);
        ring.rotation.y = Math.PI / 2; ring.position.x = x; g.add(ring);
      });
    } else if (type === 'crate') {
      const c = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.65, 0.85), M.wood);
      g.add(c);
      box(0.9, 0.06, 0.06, M.metal, 0, 0.2, 0.44, g);
      box(0.9, 0.06, 0.06, M.metal, 0, -0.2, 0.44, g);
    } else if (type === 'wreck') {
      // 风暴季专属：断裂的船肋骨与半截桅杆
      for (let i = 0; i < 4; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(0.75 + i * 0.12, 0.055, 5, 12, Math.PI), M.woodDark);
        rib.rotation.z = -0.3;
        rib.position.set(0, 0.3 + i * 0.06, -0.5 + i * 0.35);
        g.add(rib);
      }
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 2.4, 7), M.woodDark);
      mast.rotation.z = 0.6; mast.position.set(0.5, 0.8, 0.2); g.add(mast);
      const plank = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.09, 0.42), M.wood);
      plank.rotation.y = 0.4; plank.position.set(0.1, 0.14, 0.4); g.add(plank);
    } else if (type === 'stormCache') {
      // 风暴季专属：被浪卷上来的补给桶，带一圈荧光标记
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.42, 0.9, 12), M.rust);
      b.rotation.z = Math.PI / 2; g.add(b);
      [-0.3, 0.3].forEach(x => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 5, 16), M.metal);
        ring.rotation.y = Math.PI / 2; ring.position.x = x; g.add(ring);
      });
      const mark = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.02, 5, 12), new THREE.MeshBasicMaterial({
        color: 0x9ff2ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending
      }));
      mark.rotation.y = Math.PI / 2; mark.position.x = 0.48; g.add(mark);
    } else {
      for (let i = 0; i < 5; i++) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1.2), M.weed);
        p.position.set((Math.random() - 0.5) * 0.5, 0.1, (Math.random() - 0.5) * 0.5);
        p.rotation.z = (Math.random() - 0.5) * 0.7;
        p.rotation.x = -Math.PI / 2 + (Math.random() - 0.5) * 0.4;
        g.add(p);
      }
    }
    g.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return g;
  }

  function makePalm(h) {
    h = h || 4.4;
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.24, h, 7), M.woodDark);
    trunk.position.y = h / 2;
    trunk.rotation.z = (Math.random() - 0.5) * 0.16;
    g.add(trunk);
    const top = new THREE.Group();
    top.position.y = h;
    // 细长、下垂的棕榈叶
    const fronds = 9;
    for (let i = 0; i < fronds; i++) {
      const len = 2.1 + ((i * 37) % 10) * 0.09;
      const geo = new THREE.PlaneGeometry(0.66, len, 3, 10);
      geo.translate(0, len / 2, 0);
      geo.rotateX(Math.PI / 2);
      const p = geo.attributes.position;
      for (let v = 0; v < p.count; v++) {
        const t = p.getZ(v) / len;
        p.setX(v, p.getX(v) * (1 - 0.68 * t));
        p.setY(v, -Math.pow(t, 2) * len * 0.52 + Math.sin(t * Math.PI) * 0.30);
      }
      geo.computeVertexNormals();
      const leaf = new THREE.Mesh(geo, i % 2 ? M.leaf : M.leafDark);
      leaf.rotation.x = -0.10;
      const holder = new THREE.Group();
      holder.rotation.y = i / fronds * Math.PI * 2 + 0.2;
      holder.add(leaf);
      top.add(holder);
    }
    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 5), M.leaf);
    crown.position.y = 0.16; top.add(crown);
    for (let i = 0; i < 3; i++) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 5), M.rust);
      c.position.set(Math.cos(i * 2.1) * 0.23, -0.16, Math.sin(i * 2.1) * 0.23);
      top.add(c);
    }
    g.add(top);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.userData.isPalm = true;
    return g;
  }

  function makeRock(s) {
    s = s || 1;
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), Math.random() > 0.5 ? M.rock : M.rockDark);
    r.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    r.scale.y = 0.6 + Math.random() * 0.5;
    r.castShadow = true; r.receiveShadow = true;
    return r;
  }

  function makeCrateProp() {
    const g = new THREE.Group();
    const c = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 0.85), M.woodDark);
    c.position.y = 0.43; g.add(c);
    box(1.14, 0.08, 0.08, M.metal, 0, 0.6, 0.43, g);
    box(1.14, 0.08, 0.08, M.metal, 0, 0.28, 0.43, g);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    return g;
  }

  function makeNode(type) {
    const g = new THREE.Group();
    if (type === 'coral') {
      for (let i = 0; i < 4; i++) {
        const c = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7 + Math.random() * 0.5, 5), i % 2 ? M.coral : M.coral2);
        c.position.set((Math.random() - 0.5) * 0.5, 0.3, (Math.random() - 0.5) * 0.4);
        c.rotation.z = (Math.random() - 0.5) * 0.6;
        g.add(c);
      }
    } else if (type === 'copper') {
      const r = makeRock(0.6); g.add(r);
      for (let i = 0; i < 5; i++) {
        const c = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 4), M.copper);
        c.position.set((Math.random() - 0.5) * 0.6, 0.28, (Math.random() - 0.5) * 0.5);
        c.rotation.set(Math.random(), Math.random(), Math.random());
        g.add(c);
      }
    } else if (type === 'sulfur') {
      const r = makeRock(0.5); g.add(r);
      for (let i = 0; i < 4; i++) {
        const c = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 5), M.sulfur);
        c.position.set((Math.random() - 0.5) * 0.5, 0.25, (Math.random() - 0.5) * 0.5);
        g.add(c);
      }
    } else if (type === 'clay') {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), M.clay);
      m.scale.y = 0.45; m.position.y = 0.2; g.add(m);
      const m2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 7, 5), M.clay);
      m2.position.set(0.35, 0.12, 0.2); m2.scale.y = 0.4; g.add(m2);
    } else if (type === 'seaweed') {
      for (let i = 0; i < 6; i++) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 1.3), M.weed);
        p.position.set((Math.random() - 0.5) * 0.6, 0.6, (Math.random() - 0.5) * 0.5);
        p.rotation.z = (Math.random() - 0.5) * 0.6;
        g.add(p);
      }
    } else if (type === 'pearl') {
      const shellMat = new THREE.MeshStandardMaterial({ color: 0x8d9a96, roughness: 0.55, metalness: 0.22 });
      const low = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 6, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), shellMat);
      low.scale.set(1, 0.42, 0.9); low.position.y = 0.1; g.add(low);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.42), shellMat);
      top.scale.set(1, 0.5, 0.9); top.position.y = 0.18; top.rotation.x = -0.55; g.add(top);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 9), new THREE.MeshStandardMaterial({
        color: 0xeaf3f5, roughness: 0.12, metalness: 0.4, emissive: 0x9fd8e8, emissiveIntensity: 1.5
      }));
      pearl.position.y = 0.26; g.add(pearl);
      g.userData.pearl = pearl;
    } else if (type === 'relic') {
      // 倒塌的石碑，碑面有会呼吸的青色符文
      const st = new THREE.MeshStandardMaterial({ color: 0x5c6b64, roughness: 0.92, metalness: 0.05 });
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.5, 0.24), st);
      slab.position.y = 0.72; slab.rotation.z = 0.13; g.add(slab);
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.7), st);
      base.position.y = 0.11; g.add(base);
      const runeMat = new THREE.MeshBasicMaterial({
        color: 0x8ff6e2, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false
      });
      for (let i = 0; i < 3; i++) {
        const rune = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.08), runeMat);
        rune.position.set(0, 0.55 + i * 0.34, 0.13);
        rune.rotation.z = (i - 1) * 0.12;
        g.add(rune);
      }
      g.userData.runeMat = runeMat;
    } else if (type === 'abyss') {
      const cm = new THREE.MeshStandardMaterial({
        color: 0x8b6cff, roughness: 0.18, metalness: 0.25,
        emissive: 0x3b1f7a, emissiveIntensity: 0.85, transparent: true, opacity: 0.92
      });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.28 + 0.4;
        const h = 0.7 + (i % 3) * 0.35;
        const c = new THREE.Mesh(new THREE.ConeGeometry(0.13, h, 5), cm);
        c.position.set(Math.cos(a) * 0.22, h / 2, Math.sin(a) * 0.22);
        c.rotation.z = Math.cos(a) * 0.28;
        c.rotation.x = Math.sin(a) * 0.28;
        g.add(c);
      }
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), cm);
      core.position.y = 0.5; g.add(core);
      g.userData.crystalMat = cm;
    } else if (type === 'obsidian') {
      const shardMat = new THREE.MeshStandardMaterial({
        color: 0x272331, roughness: 0.3, metalness: 0.55,
        emissive: 0x241a3d, emissiveIntensity: 0.55
      });
      for (let i = 0; i < 6; i++) {
        const c = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.7 + Math.random() * 0.9, 4), shardMat);
        c.position.set((Math.random() - 0.5) * 0.7, 0.35, (Math.random() - 0.5) * 0.6);
        c.rotation.set((Math.random() - 0.5) * 0.8, Math.random(), (Math.random() - 0.5) * 0.8);
        g.add(c);
      }
    } else {
      g.add(makeRock(0.6));
    }
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    g.userData.nodeType = type;
    return g;
  }

  function makeFish(big) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(big ? 0.12 : 0.07, big ? 0.5 : 0.28, 6), M.fish);
    body.rotation.x = -Math.PI / 2;
    g.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(big ? 0.1 : 0.06, 0.2, 3), M.fish2);
    tail.rotation.x = Math.PI / 2; tail.position.z = -0.22; g.add(tail);
    return g;
  }

  function makeFoamRing() {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      map: foamTex, transparent: true, opacity: 0.32, depthWrite: false,
      blending: THREE.AdditiveBlending, color: 0xcfe8ea
    });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(17, 17), mat);
    p.rotation.x = -Math.PI / 2;
    p.position.y = 0.02;
    g.add(p);
    g.userData.mat = mat;
    return g;
  }

  window.Models = {
    M: M, tex: tex, woodTex: woodTex, glowTex: glowTex, foamTex: foamTex, terrainTex: terrainTex, sailTex: sailTex, causticTex: causticTex,
    makeStructure: makeStructure, makeShark: makeShark, makeDebris: makeDebris,
    makePalm: makePalm, makeRock: makeRock, makeCrateProp: makeCrateProp,
    makeNode: makeNode, makeFish: makeFish, makeFoamRing: makeFoamRing, makeLantern: makeLantern,
    box: box, cyl: cyl, mesh: mesh
  };
})();
