import * as THREE from 'three';
import { createSmoke } from './effects.js';
import { glowTexture } from './textures.js';
import { createLabelSprite, makeCanvasTexture } from './utils.js';

/**
 * Abandoned No.7 mine — a story-telling landmark on the valley's south-west meadow.
 * Timber headframe, rusted rails, a derailed cart, sealed adit, memorial stone
 * and a pair of flickering safety lamps.
 */
export const MINE_SITE = { x: -58, z: 70 };

const UP = new THREE.Vector3(0, 1, 0);

function woodMat(color = 0x6b4a2f, roughness = 0.92) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05, flatShading: true });
}

function beam(a, b, w, d, material) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length() || 0.001;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function makeSignTexture(lines, accent = '#ffcf6b') {
  return makeCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#1d2429';
    ctx.fillRect(0, 0, w, h);
    // hazard stripes
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, 34);
    ctx.clip();
    for (let x = -40; x < w + 40; x += 56) {
      ctx.fillStyle = '#e8b33a';
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 28, 0);
      ctx.lineTo(x + 8, 34);
      ctx.lineTo(x - 20, 34);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#f5efe2';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 74px "Microsoft YaHei", "Segoe UI", sans-serif';
    ctx.fillText(lines[0], w / 2, h * 0.44);
    ctx.fillStyle = accent;
    ctx.font = '600 34px "Segoe UI", "Microsoft YaHei", sans-serif';
    ctx.fillText(lines[1], w / 2, h * 0.72);
  });
}

function makePlaqueTexture() {
  return makeCanvasTexture(512, 384, (ctx, w, h) => {
    ctx.fillStyle = '#5d6163';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = `rgba(${20 + Math.random() * 40},${22 + Math.random() * 40},${24 + Math.random() * 40},0.35)`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 5, 2 + Math.random() * 5);
    }
    ctx.strokeStyle = 'rgba(210, 214, 208, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, w - 48, h - 48);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e7e3d8';
    ctx.font = '700 46px "Microsoft YaHei", "Segoe UI", sans-serif';
    ctx.fillText('七号矿坑', w / 2, 112);
    ctx.font = '500 26px "Segoe UI", "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#bfc4c0';
    ctx.fillText('NO.7 COLLIERY · 1958 — 1971', w / 2, 160);
    ctx.font = '400 24px "Microsoft YaHei", "Segoe UI", sans-serif';
    ctx.fillStyle = '#d4cfc2';
    ctx.fillText('向长眠于山谷深处的矿工致敬', w / 2, 232);
    ctx.fillStyle = '#8f958f';
    ctx.font = '400 19px "Segoe UI", sans-serif';
    ctx.fillText('THE VALLEY REMEMBERS', w / 2, 300);
  });
}

export function createMineLandmark() {
  const group = new THREE.Group();
  group.position.set(MINE_SITE.x, 0, MINE_SITE.z);

  const timber = woodMat(0x6a4a30);
  const timberDark = woodMat(0x4a3322);
  const plank = woodMat(0x7a5a3a);
  const rust = new THREE.MeshStandardMaterial({ color: 0x7c4a32, roughness: 0.88, metalness: 0.45 });
  const railSteel = new THREE.MeshStandardMaterial({ color: 0x8d9298, roughness: 0.55, metalness: 0.7 });
  const stone = new THREE.MeshStandardMaterial({ color: 0x767b7c, roughness: 0.95, flatShading: true });
  const stoneDark = new THREE.MeshStandardMaterial({ color: 0x4f5557, roughness: 0.98, flatShading: true });
  const coal = new THREE.MeshStandardMaterial({ color: 0x1a1b1d, roughness: 0.75, metalness: 0.1 });
  const tunnel = new THREE.MeshStandardMaterial({ color: 0x05070a, roughness: 1 });

  /* ---------------- hillside and adit ---------------- */
  for (let i = 0; i < 9; i++) {
    const r = 4.4 + (i % 3) * 1.5;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), i % 2 ? stone : stoneDark);
    rock.position.set(-2.5 + (i % 3) * 3.1, 1.6 + (i % 2) * 1.4, -5.6 - (i % 4) * 1.5);
    rock.rotation.set(Math.random() * 0.6, Math.random() * Math.PI, Math.random() * 0.4);
    rock.scale.y = 0.72;
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }
  // Black void behind the timber portal.
  group.add(box(4.4, 3.6, 3.6, tunnel, 0, 1.8, -2.2));

  // Portal frame: two posts, a lintel and a header beam.
  for (const x of [-2.5, 2.5]) {
    group.add(box(0.44, 4.2, 0.44, timber, x, 2.1, 0));
    group.add(box(0.3, 4.0, 0.3, timberDark, x * 0.86, 2.0, -1.4));
  }
  group.add(box(5.7, 0.5, 0.6, timber, 0, 4.2, 0));
  group.add(beam(new THREE.Vector3(-2.9, 0.2, 0), new THREE.Vector3(-1.4, 4.3, 0), 0.3, 0.3, timberDark));
  group.add(beam(new THREE.Vector3(2.9, 0.2, 0), new THREE.Vector3(1.4, 4.3, 0), 0.3, 0.3, timberDark));

  // Sealed planks across the upper half of the opening.
  for (let i = 0; i < 4; i++) {
    const board = box(4.4, 0.34, 0.16, plank, 0, 1.9 + i * 0.62, 0.24);
    board.rotation.z = (i % 2 ? -1 : 1) * 0.035;
    group.add(board);
  }

  /* ---------------- headframe ---------------- */
  const apex = new THREE.Vector3(0, 9.2, 2.0);
  const feet = [
    new THREE.Vector3(-2.3, 0, 4.6),
    new THREE.Vector3(2.3, 0, 4.6),
    new THREE.Vector3(-2.3, 0, 0.4),
    new THREE.Vector3(2.3, 0, 0.4),
  ];
  for (const foot of feet) group.add(beam(foot, apex, 0.34, 0.34, timber));
  // cross bracing
  group.add(beam(new THREE.Vector3(-2.3, 4.0, 4.6), new THREE.Vector3(2.3, 4.0, 0.4), 0.2, 0.2, timberDark));
  group.add(beam(new THREE.Vector3(2.3, 4.0, 4.6), new THREE.Vector3(-2.3, 4.0, 0.4), 0.2, 0.2, timberDark));
  group.add(box(5.1, 0.3, 0.3, timberDark, 0, 4.1, 4.6));
  group.add(box(5.1, 0.3, 0.3, timberDark, 0, 4.1, 0.4));

  // Pulley wheel with spokes.
  const pulley = new THREE.Group();
  pulley.position.copy(apex);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.12, 8, 22), rust);
  wheel.rotation.y = Math.PI / 2;
  pulley.add(wheel);
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.7, 6), railSteel);
    spoke.rotation.x = Math.PI / 2;
    spoke.rotation.y = 0;
    spoke.rotation.z = (i / 6) * Math.PI;
    pulley.add(spoke);
  }
  group.add(pulley);
  group.add(box(1.5, 0.34, 0.5, timberDark, 0, 9.4, 2.0));

  // Cable and bucket hanging into the shaft mouth.
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 4.4, 5), railSteel);
  cable.position.set(0, 6.9, 2.0);
  group.add(cable);
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.85, 10), rust);
  bucket.position.set(0, 4.5, 2.0);
  bucket.castShadow = true;
  group.add(bucket);

  /* ---------------- rails and derailed cart ---------------- */
  const sleeperGeo = new THREE.BoxGeometry(2.1, 0.12, 0.34);
  for (let i = 0; i < 17; i++) {
    const sleeper = new THREE.Mesh(sleeperGeo, timberDark);
    sleeper.position.set(0, 0.08, 3.2 + i * 0.86);
    sleeper.rotation.y = Math.sin(i * 0.6) * 0.03;
    sleeper.receiveShadow = true;
    group.add(sleeper);
  }
  for (const x of [-0.62, 0.62]) {
    const rail = box(0.12, 0.14, 14.4, railSteel, x, 0.2, 10.2);
    rail.rotation.y = 0.012;
    group.add(rail);
  }
  // Bent bumper at the end of the line.
  group.add(box(1.9, 0.6, 0.35, rust, 0, 0.34, 17.5));

  const cart = new THREE.Group();
  cart.position.set(0.1, 0.5, 12.4);
  cart.rotation.z = 0.14;
  cart.rotation.x = -0.05;
  const cartBody = box(1.5, 0.7, 2.0, rust, 0, 0.35, 0);
  cart.add(cartBody);
  for (const x of [-0.78, 0.78]) {
    for (const z of [-0.62, 0.62]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 10), railSteel);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, 0.16, z);
      cart.add(wheel);
    }
  }
  group.add(cart);

  // Spilled coal.
  for (let i = 0; i < 11; i++) {
    const lump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1 + Math.random() * 0.12, 0), coal);
    lump.position.set((Math.random() - 0.4) * 1.8, 0.12, 12.4 + (Math.random() - 0.5) * 2.4);
    lump.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    lump.castShadow = true;
    group.add(lump);
  }

  /* ---------------- warning sign ---------------- */
  const signTex = makeSignTexture(['禁止入内', 'UNSTABLE GROUND · KEEP OUT'], '#ffcf6b');
  const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.8, metalness: 0.1, side: THREE.DoubleSide });
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.7, 0.12), signMat);
  signBoard.position.set(4.0, 1.65, 1.4);
  signBoard.rotation.y = -0.55;
  signBoard.castShadow = true;
  group.add(signBoard);
  for (const x of [3.4, 4.6]) {
    group.add(box(0.16, 2.1, 0.16, timberDark, x, 0.9, 1.5));
  }

  /* ---------------- memorial ---------------- */
  const memorial = new THREE.Group();
  memorial.position.set(-5.4, 0, 3.4);
  memorial.rotation.y = 0.32;
  const plinth = box(2.4, 0.5, 1.5, stone, 0, 0.25, 0);
  memorial.add(plinth);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.2, 0.24), stone);
  slab.position.set(0, 1.6, 0);
  slab.rotation.x = -0.05;
  slab.castShadow = true;
  memorial.add(slab);
  const plaqueMat = new THREE.MeshStandardMaterial({ map: makePlaqueTexture(), roughness: 0.85 });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.1), plaqueMat);
  plaque.position.set(0, 1.72, 0.14);
  plaque.rotation.x = -0.05;
  memorial.add(plaque);
  group.add(memorial);

  // Wreath at the foot of the memorial.
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.13, 6, 14), new THREE.MeshStandardMaterial({ color: 0x2f5a35, roughness: 0.95 }));
  wreath.rotation.x = Math.PI / 2;
  wreath.position.set(-5.4, 0.58, 3.9);
  group.add(wreath);

  /* ---------------- props ---------------- */
  const crateMat = woodMat(0x8a6a44, 0.95);
  const crates = [[-3.6, 0.42, 8.2], [-2.7, 0.32, 8.8], [4.6, 0.36, 6.0]];
  for (const [x, y, z] of crates) {
    const crate = box(0.84, 0.84, 0.84, crateMat, x, y, z);
    crate.rotation.y = Math.random() * 0.7;
    group.add(crate);
  }
  for (const [x, z] of [[3.6, 8.4], [4.4, 8.9]]) {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.86, 10), timberDark);
    barrel.position.set(x, 0.43, z);
    barrel.castShadow = true;
    group.add(barrel);
  }
  // Pickaxe leaning against a crate.
  const handle = beam(new THREE.Vector3(-3.0, 0.05, 9.1), new THREE.Vector3(-2.2, 1.5, 8.6), 0.08, 0.08, timber);
  group.add(handle);
  group.add(box(0.62, 0.1, 0.1, railSteel, -2.16, 1.52, 8.56));

  /* ---------------- lights ---------------- */
  const lanterns = [];
  const addLantern = (x, y, z) => {
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    const cage = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.3), new THREE.MeshStandardMaterial({
      color: 0xffcf8a, emissive: 0xff9a3c, emissiveIntensity: 2.2, roughness: 0.4,
    }));
    holder.add(cage);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6,
    }));
    glow.scale.set(2.6, 2.6, 1);
    holder.add(glow);
    const light = new THREE.PointLight(0xffa94d, 6.5, 13, 2);
    light.position.set(0, -0.1, 0);
    holder.add(light);
    holder.userData = { cage, glow, light, base: 6.5 };
    group.add(holder);
    lanterns.push(holder);
    return holder;
  };
  addLantern(-2.5, 3.6, 0.4);
  addLantern(2.5, 3.6, 0.4);

  // Cold ghost-light deep inside the adit.
  const ghost = new THREE.PointLight(0x5fb6ff, 2.4, 9, 2);
  ghost.position.set(0, 1.6, -2.0);
  group.add(ghost);

  /* ---------------- dust / mist ---------------- */
  const dust = createSmoke({
    count: 26,
    origin: new THREE.Vector3(0, 3.0, 0.2),
    spread: 1.6,
    rise: 1.15,
    drift: 0.4,
    size: 3.2,
    color: 0xc9d0cf,
    opacity: 0.15,
  });
  group.add(dust.points);

  /* ---------------- floating label ---------------- */
  const label = createLabelSprite({
    title: '废弃矿场',
    subtitle: 'ABANDONED MINE · NO.7',
    accent: '#ffb457',
  });
  label.position.set(MINE_SITE.x, 10.6, MINE_SITE.z + 2);
  label.userData.view = 'mine';
  label.userData.baseY = label.position.y;

  function update(time, dt, night) {
    dust.update(dt);
    for (let i = 0; i < lanterns.length; i++) {
      const holder = lanterns[i];
      const data = holder.userData;
      const flicker = 0.78 + Math.sin(time * 9.2 + i * 2.7) * 0.12 + Math.sin(time * 23.1 + i) * 0.06;
      data.light.intensity = data.base * flicker;
      data.cage.material.emissiveIntensity = 1.8 + flicker * 0.7;
      data.glow.material.opacity = 0.46 + flicker * 0.22;
      holder.rotation.z = Math.sin(time * 0.9 + i * 1.7) * 0.08;
    }
    ghost.intensity = 1.6 + Math.sin(time * 1.4) * 0.5 + night * 1.6;
    pulley.rotation.x = Math.sin(time * 0.35) * 0.12;
    bucket.position.y = 4.5 + Math.sin(time * 0.8) * 0.06;
  }

  return { group, label, update, lights: lanterns.map((holder) => holder.userData.light) };
}
