import * as THREE from 'three';
import {
  createLabelSprite,
  createRng,
  curveFromPoints,
  lerp,
  ribbonGeometry,
  smoothstep,
} from './utils.js';
import {
  cloudTexture,
  glowTexture,
  grassTexture,
  pathTexture,
} from './textures.js';

/* ------------------------------------------------------------------ */
/* Shared world layout constants                                       */
/* ------------------------------------------------------------------ */
export const RIVER = {
  width: 15,
  waterY: -0.26,
  centerZ: (x) => 32 + 10 * Math.sin(x * 0.012) + 3 * Math.sin(x * 0.03),
};

export const BRIDGE = {
  zStart: 22,
  zEnd: 42,
  height: 2.45,
  width: 6.2,
  x: 0,
};

export function bridgeHeightAt(z) {
  if (z < BRIDGE.zStart || z > BRIDGE.zEnd) return 0;
  const t = (z - BRIDGE.zStart) / (BRIDGE.zEnd - BRIDGE.zStart);
  return 0.08 + Math.sin(Math.PI * t) * BRIDGE.height;
}

export const PATHS = {
  factoryBridge: [
    [-70, -30], [-62, -22], [-52, -13], [-40, -4], [-28, 4], [-14, 12], [0, 18], [0, 21],
  ],
  bridgeMall: [
    [0, 43], [4, 48], [14, 54], [28, 60], [42, 66], [54, 70], [60, 73],
  ],
  cabinBridge: [
    [62, -28], [56, -22], [48, -14], [40, -6], [32, 2], [24, 9], [16, 14], [8, 18], [0, 21],
  ],
};

export const WALK_LOOPS = [
  [
    [-12, 2], [-4, 10], [0, 18], [0, 26], [0, 34], [0, 41], [6, 48], [20, 55],
    [36, 61], [52, 67], [60, 72], [64, 66], [50, 60], [32, 54], [14, 48],
    [2, 42], [0, 34], [0, 26], [0, 18], [-6, 10], [-14, 4],
  ],
  [
    [62, -30], [54, -33], [47, -40], [47, -52], [51, -62], [58, -68],
    [68, -67], [74, -58], [75, -46], [71, -36], [65, -31],
  ],
  [
    [-88, -25], [-76, -26], [-62, -25], [-52, -19], [-56, -12],
    [-70, -10], [-84, -13], [-92, -19],
  ],
  [
    [46, 68], [54, 63], [64, 61], [73, 64], [77, 70], [70, 73], [58, 73], [49, 71],
  ],
];

const STRUCTURES = [
  { x1: -112, x2: -28, z1: -86, z2: -30 },
  { x1: 42, x2: 82, z1: -80, z2: -23 },
  { x1: 34, x2: 88, z1: 48, z2: 124 },
  // mine headframe + rails, and the roadside memorial
  { x1: -74, x2: -42, z1: 54, z2: 92 },
  { x1: -47, x2: -29, z1: 43, z2: 61 },
];

function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz;
  let t = lenSq === 0 ? 0 : ((px - ax) * dx + (pz - az) * dz) / lenSq;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + dx * t;
  const cz = az + dz * t;
  return Math.hypot(px - cx, pz - cz);
}

function pathDistance(x, z) {
  let best = Infinity;
  const all = [...Object.values(PATHS), ...WALK_LOOPS];
  for (const line of all) {
    for (let i = 0; i < line.length - 1; i++) {
      const d = distToSegment(x, z, line[i][0], line[i][1], line[i + 1][0], line[i + 1][1]);
      if (d < best) best = d;
    }
  }
  return best;
}

function isBlocked(x, z, radius = 0) {
  for (const s of STRUCTURES) {
    if (x > s.x1 - radius && x < s.x2 + radius && z > s.z1 - radius && z < s.z2 + radius) return true;
  }
  if (Math.abs(z - RIVER.centerZ(x)) < 19 + radius) return true;
  if (Math.abs(x - BRIDGE.x) < 7 + radius && z > 17 - radius && z < 47 + radius) return true;
  if (pathDistance(x, z) < 4.5 + radius) return true;
  return false;
}

/* ------------------------------------------------------------------ */
/* Materials shared inside this module                                 */
/* ------------------------------------------------------------------ */
function foliageMaterial(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.92, flatShading: true });
}

const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5b402a, roughness: 0.95 });
const rockMat = new THREE.MeshStandardMaterial({ color: 0x7b7f80, roughness: 0.9, flatShading: true });
const rockMatDark = new THREE.MeshStandardMaterial({ color: 0x60666a, roughness: 0.95, flatShading: true });

/* ------------------------------------------------------------------ */
/* Detailed tree                                                       */
/* ------------------------------------------------------------------ */
function createDetailedTree(rng, { pine = false } = {}) {
  const group = new THREE.Group();
  const h = rng.range(5.5, 9.5);
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.32, h, 7);
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = h / 2;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const greens = [0x3f6b34, 0x4c7a3a, 0x5a8842, 0x35602f, 0x6b9447];
  if (pine) {
    const layers = 4;
    for (let i = 0; i < layers; i++) {
      const r = 2.6 - i * 0.48;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(r, 3.4, 8), foliageMaterial(rng.pick(greens)));
      cone.position.y = h * 0.5 + i * 1.45;
      cone.castShadow = true;
      group.add(cone);
    }
  } else {
    const blobs = 4;
    for (let i = 0; i < blobs; i++) {
      const r = rng.range(1.5, 2.5);
      const geo = new THREE.IcosahedronGeometry(r, 1);
      const mesh = new THREE.Mesh(geo, foliageMaterial(rng.pick(greens)));
      mesh.position.set(rng.range(-1.6, 1.6), h * 0.82 + i * 0.85 + rng.range(-0.3, 0.3), rng.range(-1.6, 1.6));
      mesh.castShadow = true;
      group.add(mesh);
    }
  }
  group.rotation.y = rng.range(0, Math.PI * 2);
  return group;
}

/* ------------------------------------------------------------------ */
/* Instanced forest                                                    */
/* ------------------------------------------------------------------ */
function createForest() {
  const rng = createRng(20261130);
  const trees = [];
  let guard = 0;
  while (trees.length < 265 && guard < 5000) {
    guard++;
    const angle = rng.range(0, Math.PI * 2);
    const radius = 72 + Math.pow(rng.next(), 0.72) * 185;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    if (isBlocked(x, z, 6.5)) continue;
    trees.push({ x, z, s: rng.range(0.8, 1.55), pine: rng.chance(0.42), rot: rng.range(0, Math.PI * 2) });
  }

  const broad = trees.filter((t) => !t.pine);
  const pines = trees.filter((t) => t.pine);

  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.3, 1, 6);
  const trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
  trunkMesh.castShadow = false;
  trunkMesh.receiveShadow = true;

  const canopyGeo = new THREE.IcosahedronGeometry(1, 1);
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, flatShading: true });
  const canopyMesh = new THREE.InstancedMesh(canopyGeo, canopyMat, broad.length);
  canopyMesh.castShadow = false;
  canopyMesh.receiveShadow = true;

  const pineGeo = new THREE.ConeGeometry(1, 3.2, 7);
  const pineMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, flatShading: true });
  const pineMesh = new THREE.InstancedMesh(pineGeo, pineMat, pines.length);
  pineMesh.castShadow = false;
  pineMesh.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const greens = [0x3d6a33, 0x4a7a3a, 0x568943, 0x32602d, 0x648c45, 0x3b5f38];

  trees.forEach((t, i) => {
    const h = (t.pine ? 6.5 : 6.2) * t.s;
    dummy.position.set(t.x, h / 2, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(t.s * 0.9, h, t.s * 0.9);
    dummy.updateMatrix();
    trunkMesh.setMatrixAt(i, dummy.matrix);
  });

  broad.forEach((t, i) => {
    const h = 6.2 * t.s;
    const r = 3.2 * t.s;
    dummy.position.set(t.x, h + r * 0.55, t.z);
    dummy.rotation.set(t.s * 0.2, t.rot, 0);
    dummy.scale.set(r, r * 0.82, r);
    dummy.updateMatrix();
    canopyMesh.setMatrixAt(i, dummy.matrix);
    color.setHex(rng.pick(greens));
    canopyMesh.setColorAt(i, color);
  });

  pines.forEach((t, i) => {
    const h = 6.5 * t.s;
    dummy.position.set(t.x, h + 2.4 * t.s, t.z);
    dummy.rotation.set(0, t.rot, 0);
    dummy.scale.set(2.4 * t.s, t.s * 1.9, 2.4 * t.s);
    dummy.updateMatrix();
    pineMesh.setMatrixAt(i, dummy.matrix);
    color.setHex(rng.pick([0x2f5a30, 0x376437, 0x3e6c3a, 0x2b522c]));
    pineMesh.setColorAt(i, color);
  });

  trunkMesh.instanceMatrix.needsUpdate = true;
  canopyMesh.instanceMatrix.needsUpdate = true;
  pineMesh.instanceMatrix.needsUpdate = true;
  if (canopyMesh.instanceColor) canopyMesh.instanceColor.needsUpdate = true;
  if (pineMesh.instanceColor) pineMesh.instanceColor.needsUpdate = true;

  const group = new THREE.Group();
  group.add(trunkMesh, canopyMesh, pineMesh);
  return group;
}

/* ------------------------------------------------------------------ */
/* Wildflowers & grass tufts                                           */
/* ------------------------------------------------------------------ */
function createMeadow() {
  const rng = createRng(424242);
  const group = new THREE.Group();
  const positions = [];
  let guard = 0;
  while (positions.length < 480 && guard < 4000) {
    guard++;
    const x = rng.range(-150, 150);
    const z = rng.range(-130, 140);
    if (isBlocked(x, z, 1)) continue;
    positions.push({ x, z, s: rng.range(0.5, 1.2) });
  }

  const stemGeo = new THREE.ConeGeometry(0.038, 0.65, 4);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x3c6b30, roughness: 0.95 });
  const stems = new THREE.InstancedMesh(stemGeo, stemMat, positions.length);
  const blossomGeo = new THREE.IcosahedronGeometry(0.13, 0);
  const blossomMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, flatShading: true });
  const blossoms = new THREE.InstancedMesh(blossomGeo, blossomMat, positions.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const colors = [0xf05f80, 0xffd166, 0xc68cff, 0xff8f5a, 0xf4f1e6, 0x7fd4ff];

  positions.forEach((p, i) => {
    dummy.position.set(p.x, 0.32 * p.s, p.z);
    dummy.scale.setScalar(p.s);
    dummy.rotation.set(0, rng.range(0, Math.PI * 2), 0);
    dummy.updateMatrix();
    stems.setMatrixAt(i, dummy.matrix);

    dummy.position.set(p.x, 0.72 * p.s, p.z);
    dummy.scale.setScalar(p.s * rng.range(0.8, 1.35));
    dummy.updateMatrix();
    blossoms.setMatrixAt(i, dummy.matrix);
    color.setHex(rng.pick(colors));
    blossoms.setColorAt(i, color);
  });

  group.add(stems, blossoms);

  // grass tufts
  const tuftGeo = new THREE.ConeGeometry(0.055, 0.8, 4);
  const tuftMat = new THREE.MeshStandardMaterial({ color: 0x497536, roughness: 1, flatShading: true });
  const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, 640);
  for (let i = 0; i < 640; i++) {
    let x;
    let z;
    let guard2 = 0;
    do {
      x = rng.range(-160, 160);
      z = rng.range(-140, 150);
      guard2++;
    } while (isBlocked(x, z, 0.5) && guard2 < 40);
    dummy.position.set(x, 0.4, z);
    dummy.scale.set(1, rng.range(0.6, 1.5), 1);
    dummy.rotation.set(rng.range(-0.16, 0.16), rng.range(0, Math.PI * 2), rng.range(-0.16, 0.16));
    dummy.updateMatrix();
    tufts.setMatrixAt(i, dummy.matrix);
    color.setHex(rng.pick([0x497536, 0x568a3b, 0x3c642d, 0x66984a]));
    tufts.setColorAt(i, color);
  }
  group.add(tufts);

  // bushes
  const bushGeo = new THREE.IcosahedronGeometry(1, 1);
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
  const bushes = new THREE.InstancedMesh(bushGeo, bushMat, 46);
  const bushSpots = [
    [-102, -28], [-96, -18], [-40, -88], [-28, -84], [34, -90], [96, -84],
    [30, -20], [94, -22], [40, 46], [88, 46], [30, 120], [92, 118],
    [-116, 12], [-120, -44], [-104, 40], [112, -10], [116, -60], [12, -96],
    [-20, 112], [10, 116], [100, 96], [-100, 96], [-120, 70], [120, 70],
  ];
  for (let i = 0; i < 46; i++) {
    const base = bushSpots[i % bushSpots.length];
    const x = base[0] + rng.range(-4, 4);
    const z = base[1] + rng.range(-4, 4);
    const s = rng.range(0.7, 1.7);
    dummy.position.set(x, s * 0.45, z);
    dummy.rotation.set(rng.range(0, 0.4), rng.range(0, Math.PI * 2), rng.range(0, 0.4));
    dummy.scale.set(s * 1.25, s * 0.8, s * 1.25);
    dummy.updateMatrix();
    bushes.setMatrixAt(i, dummy.matrix);
    color.setHex(rng.pick([0x3f6d33, 0x4c7b3a, 0x598a44]));
    bushes.setColorAt(i, color);
  }
  group.add(bushes);

  return group;
}

/* ------------------------------------------------------------------ */
/* Sky details: clouds, birds, butterflies, fireflies                  */
/* ------------------------------------------------------------------ */
function createClouds() {
  const rng = createRng(99);
  const group = new THREE.Group();
  const sprites = [];
  const texture = cloudTexture();
  for (let i = 0; i < 14; i++) {
    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      opacity: rng.range(0.24, 0.44),
    });
    const sprite = new THREE.Sprite(material);
    const s = rng.range(50, 105);
    sprite.scale.set(s, s * 0.42, 1);
    sprite.position.set(rng.range(-320, 320), rng.range(58, 92), rng.range(-300, 220));
    sprite.userData.speed = rng.range(0.6, 1.6);
    sprite.userData.baseOpacity = material.opacity;
    group.add(sprite);
    sprites.push(sprite);
  }
  return { group, sprites };
}

function createBirds() {
  const rng = createRng(555);
  const group = new THREE.Group();
  const birds = [];
  const mat = new THREE.MeshStandardMaterial({ color: 0x2b3138, roughness: 0.8, side: THREE.DoubleSide });

  for (let i = 0; i < 7; i++) {
    const bird = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, 5), mat);
    body.rotation.x = Math.PI / 2;
    bird.add(body);
    const wingGeo = new THREE.PlaneGeometry(1.25, 0.42);
    const left = new THREE.Mesh(wingGeo, mat);
    left.position.set(-0.62, 0, 0);
    left.rotation.z = 0.2;
    const right = new THREE.Mesh(wingGeo, mat);
    right.position.set(0.62, 0, 0);
    right.rotation.z = -0.2;
    bird.add(left, right);
    bird.userData = {
      left,
      right,
      radius: rng.range(55, 120),
      height: rng.range(32, 52),
      speed: rng.range(0.07, 0.16),
      phase: rng.range(0, Math.PI * 2),
      dir: rng.chance(0.5) ? 1 : -1,
      cx: rng.range(-30, 30),
      cz: rng.range(-10, 30),
      flap: rng.range(5, 8),
    };
    group.add(bird);
    birds.push(bird);
  }
  return { group, birds };
}

function createButterflies() {
  const rng = createRng(808);
  const group = new THREE.Group();
  const butterflies = [];
  const colors = [0xffb347, 0xff7f50, 0xffe066, 0x9ad4ff, 0xff9ff3];

  for (let i = 0; i < 7; i++) {
    const b = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: rng.pick(colors),
      roughness: 0.6,
      side: THREE.DoubleSide,
      emissive: 0x221100,
    });
    const wingGeo = new THREE.CircleGeometry(0.2, 8);
    const left = new THREE.Mesh(wingGeo, mat);
    left.position.x = -0.16;
    left.rotation.y = 0.7;
    const right = new THREE.Mesh(wingGeo, mat);
    right.position.x = 0.16;
    right.rotation.y = -0.7;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.18, 3, 6), new THREE.MeshStandardMaterial({ color: 0x2a2018 }));
    body.rotation.z = Math.PI / 2;
    b.add(left, right, body);
    b.userData = {
      left,
      right,
      anchor: new THREE.Vector3(rng.range(40, 86), rng.range(1.2, 2.6), rng.range(-46, -22)),
      phase: rng.range(0, Math.PI * 2),
      radius: rng.range(2.5, 7),
      speed: rng.range(0.5, 1.1),
    };
    group.add(b);
    butterflies.push(b);
  }
  return { group, butterflies };
}

function createFireflies() {
  const rng = createRng(1212);
  const count = 90;
  const positions = new Float32Array(count * 3);
  const base = [];
  for (let i = 0; i < count; i++) {
    const x = rng.range(36, 92);
    const z = rng.range(-72, -8);
    const y = rng.range(0.4, 3.6);
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    base.push({ x, y, z, phase: rng.range(0, Math.PI * 2), speed: rng.range(0.4, 1.2) });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    map: glowTexture(),
    color: 0xffe49a,
    size: 0.55,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  function update(time, night) {
    const arr = geo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const b = base[i];
      arr[i * 3] = b.x + Math.sin(time * 0.35 * b.speed + b.phase) * 1.4;
      arr[i * 3 + 1] = b.y + Math.sin(time * 0.8 * b.speed + b.phase * 1.7) * 0.5;
      arr[i * 3 + 2] = b.z + Math.cos(time * 0.3 * b.speed + b.phase) * 1.4;
    }
    geo.attributes.position.needsUpdate = true;
    mat.opacity = smoothstep(night, 0.35, 0.95) * 0.95;
    const pulse = 0.75 + Math.sin(time * 2.4) * 0.25;
    mat.size = 0.5 * (0.7 + pulse * 0.6);
  }

  return { points, update };
}

/* ------------------------------------------------------------------ */
/* Hills & far mountains                                               */
/* ------------------------------------------------------------------ */
function createHills() {
  const rng = createRng(77);
  const group = new THREE.Group();
  const hillGeo = new THREE.SphereGeometry(1, 18, 12);
  const colors = [0x4f6f48, 0x44634a, 0x3c5844, 0x567750, 0x48654e];

  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + rng.range(-0.1, 0.1);
    const radius = rng.range(250, 330);
    const mat = new THREE.MeshStandardMaterial({ color: rng.pick(colors), roughness: 1, flatShading: true });
    const hill = new THREE.Mesh(hillGeo, mat);
    const sx = rng.range(65, 130);
    const sy = rng.range(26, 58);
    hill.scale.set(sx, sy, sx * rng.range(0.8, 1.3));
    hill.position.set(Math.cos(angle) * radius, -sy * 0.45, Math.sin(angle) * radius);
    group.add(hill);
  }

  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2 + 0.3;
    const radius = rng.range(400, 470);
    const mat = new THREE.MeshStandardMaterial({ color: 0x7f93a4, roughness: 1, flatShading: true });
    const mountain = new THREE.Mesh(new THREE.ConeGeometry(rng.range(55, 100), rng.range(90, 150), 5), mat);
    mountain.position.set(Math.cos(angle) * radius, -10, Math.sin(angle) * radius);
    mountain.rotation.y = rng.range(0, Math.PI * 2);
    group.add(mountain);
  }

  return group;
}

/* ------------------------------------------------------------------ */
/* Paths                                                               */
/* ------------------------------------------------------------------ */
function createPaths() {
  const group = new THREE.Group();
  const dirt = new THREE.MeshStandardMaterial({
    map: pathTexture(),
    roughness: 1,
    color: 0xd9c9a8,
    side: THREE.DoubleSide,
  });
  const edge = new THREE.MeshStandardMaterial({
    color: 0x8b7a5e,
    roughness: 1,
    side: THREE.DoubleSide,
  });

  for (const points of Object.values(PATHS)) {
    const curve = curveFromPoints(points, false, 0.35);
    const border = new THREE.Mesh(ribbonGeometry(curve, 4.9, { y: 0.045, segments: 200 }), edge);
    border.receiveShadow = true;
    group.add(border);
    const road = new THREE.Mesh(ribbonGeometry(curve, 3.7, { y: 0.075, segments: 200 }), dirt);
    road.receiveShadow = true;
    group.add(road);
  }

  return group;
}

/* ------------------------------------------------------------------ */
/* Main environment factory                                            */
/* ------------------------------------------------------------------ */
export function createEnvironment() {
  const group = new THREE.Group();
  const rng = createRng(31);

  // 260x260 keeps the river carve smooth while cutting ground triangles by ~53%.
  const groundGeo = new THREE.PlaneGeometry(1000, 1000, 260, 260);
  groundGeo.rotateX(-Math.PI / 2);
  const groundPos = groundGeo.attributes.position;
  for (let i = 0; i < groundPos.count; i++) {
    const x = groundPos.getX(i);
    const z = groundPos.getZ(i);
    const d = Math.abs(z - RIVER.centerZ(x));
    if (d < 8) {
      const t = Math.min(1, Math.max(0, (8 - d) / 3.8));
      const depth = 1.15 * t * t * (3 - 2 * t);
      groundPos.setY(i, -depth);
    }
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(
    groundGeo,
    new THREE.MeshStandardMaterial({ map: grassTexture(110), color: 0xa8c196, roughness: 1, metalness: 0 })
  );
  ground.receiveShadow = true;
  group.add(ground);

  group.add(createHills());
  group.add(createPaths());
  group.add(createForest());
  group.add(createMeadow());

  const nearTreeSpots = [
    [34, -58], [92, -60], [30, -22], [96, -18], [20, -50], [110, -40],
    [-116, -15], [-120, -55], [-104, 12], [-30, -96], [20, -100], [100, -95],
    [-34, 8], [-42, 26], [108, 8], [118, -30],
  ];
  for (const [x, z] of nearTreeSpots) {
    const tree = createDetailedTree(rng, { pine: rng.chance(0.35) });
    tree.position.set(x, 0, z);
    group.add(tree);
  }

  // scattered boulders in the meadow
  for (let i = 0; i < 26; i++) {
    const x = rng.range(-170, 170);
    const z = rng.range(-150, 160);
    if (isBlocked(x, z, 2)) continue;
    const s = rng.range(0.4, 1.5);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rng.chance(0.5) ? rockMat : rockMatDark);
    rock.position.set(x, s * 0.42, z);
    rock.rotation.set(rng.range(0, Math.PI), rng.range(0, Math.PI), rng.range(0, Math.PI));
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }

  const clouds = createClouds();
  group.add(clouds.group);
  const birds = createBirds();
  group.add(birds.group);
  const butterflies = createButterflies();
  group.add(butterflies.group);
  const fireflies = createFireflies();
  group.add(fireflies.points);

  // Floating labels
  const labelSprites = [];
  const labels = [
    { title: '智能工厂', subtitle: 'AUTOMATED FACTORY', accent: '#ffb457', view: 'factory', pos: [-70, 18, -58] },
    { title: '林间小屋', subtitle: 'FOREST CABIN', accent: '#8ef0a8', view: 'cabin', pos: [62, 14, -52] },
    { title: '山谷商场', subtitle: 'VALLEY MALL', accent: '#7fd4ff', view: 'mall', pos: [60, 15, 88] },
    { title: '溪流木桥', subtitle: 'RIVER BRIDGE', accent: '#7fe7ff', view: 'river', pos: [0, 9, 32] },
  ];
  for (const config of labels) {
    const sprite = createLabelSprite(config);
    sprite.position.set(config.pos[0], config.pos[1], config.pos[2]);
    sprite.userData.view = config.view;
    sprite.userData.baseY = config.pos[1];
    group.add(sprite);
    labelSprites.push(sprite);
  }

  function update(time, dt, night) {
    for (const cloud of clouds.sprites) {
      cloud.position.x += cloud.userData.speed * dt;
      if (cloud.position.x > 340) cloud.position.x = -340;
      cloud.material.opacity = cloud.userData.baseOpacity * lerp(1, 0.18, night);
    }

    for (const bird of birds.birds) {
      const d = bird.userData;
      const a = time * d.speed * d.dir + d.phase;
      bird.position.set(
        d.cx + Math.cos(a) * d.radius,
        d.height + Math.sin(time * 0.6 + d.phase) * 1.6,
        d.cz + Math.sin(a) * d.radius
      );
      bird.rotation.y = -a + (d.dir > 0 ? 0 : Math.PI);
      const flap = Math.sin(time * d.flap + d.phase) * 0.65;
      d.left.rotation.z = 0.2 + flap;
      d.right.rotation.z = -0.2 - flap;
    }

    for (const b of butterflies.butterflies) {
      const d = b.userData;
      const a = time * d.speed + d.phase;
      b.position.set(
        d.anchor.x + Math.cos(a) * d.radius,
        d.anchor.y + Math.sin(a * 1.7) * 0.55,
        d.anchor.z + Math.sin(a) * d.radius
      );
      b.rotation.y = -a;
      const flap = Math.sin(time * 14 + d.phase) * 0.9;
      d.left.rotation.y = 0.7 + flap;
      d.right.rotation.y = -0.7 - flap;
      b.visible = night < 0.55;
    }

    fireflies.update(time, night);

    for (let i = 0; i < labelSprites.length; i++) {
      const sprite = labelSprites[i];
      sprite.position.y = sprite.userData.baseY + Math.sin(time * 0.8 + i * 1.3) * 0.24;
    }
  }

  return { group, labelSprites, update };
}
