import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createGlowSprite, createSmoke } from './effects.js';
import { createPerson, idlePerson } from './person.js';
import { woodTexture, barkTexture, shingleTexture, soilTexture, grassTexture, concreteTexture, glowTexture } from './textures.js';
import { createRng, setShadows, makeCanvasTexture } from './utils.js';

export function createCabin() {
  const group = new THREE.Group();
  group.position.set(62, 0, -52);
  const rng = createRng(90210);

  const logMat = new THREE.MeshStandardMaterial({
    map: barkTexture(),
    color: 0xb9875c,
    roughness: 0.9,
    metalness: 0.02,
  });
  const plankMat = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.88 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x4a3221, roughness: 0.9 });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: concreteTexture(3),
    color: 0x9c968e,
    roughness: 0.95,
  });
  const roofMat = new THREE.MeshStandardMaterial({ map: shingleTexture(), roughness: 0.92 });
  const glassWarm = new THREE.MeshStandardMaterial({
    color: 0xffd08a,
    emissive: 0xffb257,
    emissiveIntensity: 0.25,
    roughness: 0.28,
    metalness: 0.1,
  });
  const glassCool = new THREE.MeshStandardMaterial({
    color: 0xbfe6ff,
    emissive: 0x7fc6ff,
    emissiveIntensity: 0.2,
    roughness: 0.15,
    metalness: 0.1,
  });
  const warmMaterials = [glassWarm, glassCool];

  /* ----------------------- merged-geometry helpers ----------------------- */
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 8);
  const SPH = new THREE.SphereGeometry(1, 8, 6);
  const _m4 = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const _e = new THREE.Euler();
  const _p = new THREE.Vector3();
  const _s = new THREE.Vector3();

  // Bake a primitive into a list of world-space parts so many small props can
  // be merged into a single draw call.
  function addPart(list, geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    _e.set(rx, ry, rz);
    _q.setFromEuler(_e);
    _m4.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
    list.push(geo.clone().applyMatrix4(_m4));
  }

  function buildMerged(list, material, cast = true, receive = true) {
    const geo = mergeGeometries(list.map((g) => (g.index ? g.toNonIndexed() : g)), false);
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    return mesh;
  }

  /* ------------------------------- foundation ------------------------------- */
  const foundation = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.9, 10.8), stoneMat);
  foundation.position.y = 0.45;
  foundation.receiveShadow = true;
  foundation.castShadow = true;
  group.add(foundation);

  /* --------------------------------- walls --------------------------------- */
  const rows = 8;
  for (let i = 0; i < rows; i++) {
    const y = 1.15 + i * 0.49;
    for (const z of [5, -5]) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 14, 10), logMat);
      log.rotation.z = Math.PI / 2;
      log.position.set(0, y, z);
      log.castShadow = true;
      log.receiveShadow = true;
      group.add(log);
    }
    for (const x of [-7, 7]) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 10, 10), logMat);
      log.rotation.x = Math.PI / 2;
      log.position.set(x, y, 0);
      log.castShadow = true;
      log.receiveShadow = true;
      group.add(log);
    }
  }

  // gable ends
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-5, 0);
  gableShape.lineTo(5, 0);
  gableShape.lineTo(0, 2.74);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.3, bevelEnabled: false });
  for (const side of [-1, 1]) {
    const gable = new THREE.Mesh(gableGeo, plankMat);
    gable.rotation.y = Math.PI / 2;
    // Base at the top wall log (4.87); apex lands on the roof ridge (7.60).
    gable.position.set(side * 7.15, 4.86, 0);
    gable.castShadow = true;
    group.add(gable);
  }

  /* ---------------------------------- roof ---------------------------------- */
  const slope = Math.atan2(3.1, 5.7);
  const roofLength = Math.hypot(5.7, 3.1);
  for (const side of [1, -1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.28, roofLength + 1.4), roofMat);
    panel.rotation.x = side * slope;
    panel.position.set(0, 6.0, side * 2.95);
    panel.castShadow = true;
    panel.receiveShadow = true;
    group.add(panel);
  }
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 15.4, 10), darkWood);
  ridge.rotation.z = Math.PI / 2;
  ridge.position.set(0, 7.5, 0);
  group.add(ridge);

  /* -------------------------------- chimney -------------------------------- */
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.4, 1.5), stoneMat);
  chimney.position.set(4.4, 7.1, 2.9);
  chimney.castShadow = true;
  group.add(chimney);
  const chimneyCap = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.22, 1.8), darkWood);
  chimneyCap.position.set(4.4, 9.35, 2.9);
  group.add(chimneyCap);

  const smoke = createSmoke({
    count: 30,
    origin: new THREE.Vector3(4.4, 9.6, 2.9),
    spread: 0.7,
    rise: 1.35,
    size: 2.6,
    opacity: 0.2,
    color: 0xe6e2dc,
  });
  group.add(smoke.points);

  /* --------------------------------- windows --------------------------------- */
  const addWindow = (x, z, w, h, y, rotY = 0, warm = true) => {
    const frame = new THREE.Group();
    frame.position.set(x, y, z);
    frame.rotation.y = rotY;

    const outer = new THREE.Mesh(new THREE.BoxGeometry(w + 0.34, h + 0.34, 0.16), darkWood);
    outer.castShadow = true;
    frame.add(outer);

    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), warm ? glassWarm : glassCool);
    pane.position.z = 0.1;
    frame.add(pane);

    const barH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.1), darkWood);
    barH.position.z = 0.12;
    frame.add(barH);
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.08, h, 0.1), darkWood);
    barV.position.z = 0.12;
    frame.add(barV);

    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.14, 0.36), plankMat);
    sill.position.set(0, -h / 2 - 0.16, 0.08);
    frame.add(sill);

    group.add(frame);
    return frame;
  };

  addWindow(-3.7, 5.26, 1.7, 1.35, 3.05);
  addWindow(3.7, 5.26, 1.7, 1.35, 3.05);
  addWindow(7.26, 0.6, 1.5, 1.25, 3.1, Math.PI / 2);
  addWindow(-7.26, -1.5, 1.2, 1.1, 3.0, -Math.PI / 2, false);

  /* ----------------------------------- door ----------------------------------- */
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.0, 0.18), plankMat);
  door.position.set(0, 2.05, 5.28);
  door.castShadow = true;
  group.add(door);
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 3.35, 0.14), darkWood);
  doorFrame.position.set(0, 2.1, 5.2);
  group.add(doorFrame);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc9a14a, metalness: 0.8, roughness: 0.3 }));
  knob.position.set(0.62, 1.9, 5.4);
  group.add(knob);
  const doorLamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.28), glassWarm);
  doorLamp.position.set(1.35, 3.6, 5.42);
  group.add(doorLamp);

  /* ----------------------------------- porch ----------------------------------- */
  const deck = new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.26, 3.2), plankMat);
  deck.position.set(0, 0.62, 6.6);
  deck.castShadow = true;
  deck.receiveShadow = true;
  group.add(deck);

  for (const x of [-3.9, 3.9]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 4.0, 8), darkWood);
    post.position.set(x, 2.55, 7.9);
    post.castShadow = true;
    group.add(post);
  }
  const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.2, 4.0), roofMat);
  porchRoof.position.set(0, 4.5, 6.5);
  porchRoof.rotation.x = 0.12;
  porchRoof.castShadow = true;
  group.add(porchRoof);

  const steps = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.22, 0.55), plankMat);
    step.position.set(0, 0.5 - i * 0.17, 8.4 + i * 0.5);
    step.receiveShadow = true;
    steps.add(step);
  }
  group.add(steps);

  // bench
  const bench = new THREE.Group();
  bench.position.set(2.5, 0.75, 6.9);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 0.62), plankMat);
  bench.add(seat);
  const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.8, 0.12), plankMat);
  back.position.set(0, 0.42, -0.28);
  bench.add(back);
  for (const x of [-0.8, 0.8]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.5), darkWood);
    leg.position.set(x, -0.34, 0);
    bench.add(leg);
  }
  bench.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  group.add(bench);

  // hanging lanterns
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffcf8a,
    emissive: 0xffa63d,
    emissiveIntensity: 1.4,
    roughness: 0.4,
  });
  const lanternGlows = [];
  const lanternPivots = [];
  for (const x of [-3.4, 3.4]) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 4.26, 7.4);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.86, 4), darkWood);
    wire.position.y = -0.43;
    pivot.add(wire);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.36, 6), lanternMat);
    lantern.position.y = -0.98;
    lantern.castShadow = true;
    pivot.add(lantern);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.14, 6), darkWood);
    cap.position.y = -0.76;
    pivot.add(cap);
    const glow = createGlowSprite({ scale: 2.3, color: 0xffc46b, opacity: 0 });
    glow.position.y = -0.98;
    pivot.add(glow);
    group.add(pivot);
    lanternPivots.push(pivot);
    lanternGlows.push(glow);
  }

  const porchLight = new THREE.PointLight(0xffb466, 6, 14, 2);
  porchLight.position.set(0, 3.4, 7.4);
  group.add(porchLight);
  const interiorLight = new THREE.PointLight(0xffb26a, 8, 18, 2);
  interiorLight.position.set(0, 2.8, 0.5);
  group.add(interiorLight);

  /* ----------------------------------- garden ----------------------------------- */
  const lawn = new THREE.Mesh(
    new THREE.BoxGeometry(36, 0.06, 46),
    new THREE.MeshStandardMaterial({ map: grassTexture(18), color: 0x9ecb8a, roughness: 1 })
  );
  lawn.position.set(0, 0.03, 1);
  lawn.receiveShadow = true;
  group.add(lawn);

  // fence
  const fenceGroup = new THREE.Group();
  const postGeo = new THREE.BoxGeometry(0.2, 1.5, 0.2);
  const railGeoLong = new THREE.BoxGeometry(36, 0.14, 0.14);
  const railGeoShort = new THREE.BoxGeometry(0.14, 0.14, 46);
  const fenceMat = new THREE.MeshStandardMaterial({ color: 0xc9a97a, roughness: 0.9 });

  const addPost = (x, z) => {
    const post = new THREE.Mesh(postGeo, fenceMat);
    post.position.set(x, 0.78, z);
    post.castShadow = true;
    fenceGroup.add(post);
  };

  for (let x = -18; x <= 18; x += 2.4) {
    addPost(x, 24);
    addPost(x, -22);
  }
  for (let z = -22; z <= 24; z += 2.4) {
    addPost(-18, z);
    addPost(18, z);
  }
  // front gate gap between x -2.4 .. 2.4
  for (const side of [-1, 1]) {
    for (const y of [0.55, 1.15]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(15.6, 0.13, 0.13), fenceMat);
      rail.position.set(side * 10.2, y, 24);
      rail.castShadow = true;
      fenceGroup.add(rail);
    }
  }
  for (const y of [0.55, 1.15]) {
    const backRail = new THREE.Mesh(railGeoLong, fenceMat);
    backRail.position.set(0, y, -22);
    fenceGroup.add(backRail);
    for (const side of [-1, 1]) {
      const sideRail = new THREE.Mesh(railGeoShort, fenceMat);
      sideRail.position.set(side * 18, y, 1);
      fenceGroup.add(sideRail);
    }
  }
  group.add(fenceGroup);

  // raised flower beds
  const bedSoilMat = new THREE.MeshStandardMaterial({ map: soilTexture(), roughness: 1 });
  const flowerSpots = [];
  const makeBed = (x, z, w, d) => {
    const border = new THREE.Mesh(new THREE.BoxGeometry(w + 0.5, 0.5, d + 0.5), plankMat);
    border.position.set(x, 0.26, z);
    border.castShadow = true;
    border.receiveShadow = true;
    group.add(border);
    const soil = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), bedSoilMat);
    soil.position.set(x, 0.55, z);
    soil.receiveShadow = true;
    group.add(soil);
    const n = Math.floor(w * d * 0.9);
    for (let i = 0; i < n; i++) {
      flowerSpots.push({
        x: x + rng.range(-w / 2 + 0.3, w / 2 - 0.3),
        z: z + rng.range(-d / 2 + 0.3, d / 2 - 0.3),
        y: 0.65,
        s: rng.range(0.75, 1.3),
      });
    }
  };

  makeBed(-11.4, 14.4, 5.6, 7.6);
  makeBed(11.4, 14.4, 5.6, 7.6);
  makeBed(-11.6, 3.2, 4.6, 4.8);
  makeBed(11.6, 3.0, 4.6, 4.4);

  // flowers
  const flowerGeo = new THREE.IcosahedronGeometry(0.16, 0);
  const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, flatShading: true });
  const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerSpots.length);
  const stemGeo = new THREE.CylinderGeometry(0.022, 0.03, 0.5, 4);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x4c7c35, roughness: 0.9 });
  const stems = new THREE.InstancedMesh(stemGeo, stemMat, flowerSpots.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const flowerColors = [0xf25c7a, 0xffd166, 0xd98cff, 0xff9257, 0xf2f2e6, 0x7fd4ff, 0xff6fa8];

  flowerSpots.forEach((p, i) => {
    dummy.position.set(p.x, p.y + 0.18, p.z);
    dummy.scale.setScalar(p.s);
    dummy.rotation.set(0, rng.range(0, Math.PI * 2), 0);
    dummy.updateMatrix();
    flowers.setMatrixAt(i, dummy.matrix);
    color.setHex(rng.pick(flowerColors));
    flowers.setColorAt(i, color);

    dummy.position.set(p.x, p.y - 0.12, p.z);
    dummy.scale.setScalar(p.s);
    dummy.updateMatrix();
    stems.setMatrixAt(i, dummy.matrix);
  });
  group.add(stems, flowers);

  // vegetable garden (back left) — raised beds, clear ridges, mature crops
  const vegBorderParts = [];
  const vegSoilParts = [];
  const vegBedZ = [-18.5, -17.1, -15.7, -14.3];
  for (const z of vegBedZ) {
    addPart(vegBorderParts, BOX, -9.8, 0.22, z, 0, 0, 0, 9, 0.4, 1.7);
    addPart(vegSoilParts, BOX, -9.8, 0.45, z, 0, 0, 0, 8.5, 0.1, 1.3);
  }
  group.add(buildMerged(vegBorderParts, plankMat));
  group.add(buildMerged(vegSoilParts, bedSoilMat));

  // soil ridges along every bed
  const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x46321f, roughness: 1, flatShading: true });
  const ridges = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 4), ridgeMat, vegBedZ.length * 2);
  let ridgeIndex = 0;
  for (const z of vegBedZ) {
    for (const dz of [-0.32, 0.32]) {
      dummy.position.set(-9.8, 0.5, z + dz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(4.0, 0.12, 0.24);
      dummy.updateMatrix();
      ridges.setMatrixAt(ridgeIndex++, dummy.matrix);
    }
  }
  ridges.receiveShadow = true;
  group.add(ridges);

  // cabbages on alternate beds
  const cabbageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true });
  const cabbageGeo = new THREE.IcosahedronGeometry(0.28, 1);
  const cabbageBeds = [-18.5, -15.7];
  const cabbageCount = cabbageBeds.length * 6;
  const cabbages = new THREE.InstancedMesh(cabbageGeo, cabbageMat, cabbageCount);
  const cabbageColors = [0x8fbf6a, 0x79ab55, 0xa8cf82, 0x6d9e4c];
  let ci = 0;
  for (const z of cabbageBeds) {
    for (let c = 0; c < 6; c++) {
      const s = 0.85 + rng.range(0, 0.35);
      dummy.position.set(-13.7 + c * 1.5, 0.62, z + (c % 2 === 0 ? -0.31 : 0.31));
      dummy.rotation.set(rng.range(-0.15, 0.15), rng.range(0, Math.PI * 2), rng.range(-0.15, 0.15));
      dummy.scale.set(s, s * 0.82, s);
      dummy.updateMatrix();
      cabbages.setMatrixAt(ci, dummy.matrix);
      color.setHex(rng.pick(cabbageColors));
      cabbages.setColorAt(ci, color);
      ci++;
    }
  }
  cabbages.castShadow = true;
  group.add(cabbages);

  // carrot leaf clumps on the other beds
  const carrotMat = new THREE.MeshStandardMaterial({ color: 0x4e8a3c, roughness: 0.9, flatShading: true });
  const carrotGeo = new THREE.ConeGeometry(0.1, 0.52, 5);
  const carrotBeds = [-17.1, -14.3];
  const carrotLeaves = new THREE.InstancedMesh(carrotGeo, carrotMat, carrotBeds.length * 8 * 3);
  let li = 0;
  for (const z of carrotBeds) {
    for (let c = 0; c < 8; c++) {
      const bx = -13.9 + c * 1.12;
      const bz = z + (c % 2 === 0 ? -0.31 : 0.31);
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + c * 0.4;
        dummy.position.set(bx + Math.cos(a) * 0.09, 0.6, bz + Math.sin(a) * 0.09);
        dummy.rotation.set(Math.cos(a) * 0.35, a, Math.sin(a) * 0.35);
        dummy.scale.setScalar(0.8 + rng.range(0, 0.4));
        dummy.updateMatrix();
        carrotLeaves.setMatrixAt(li++, dummy.matrix);
      }
    }
  }
  carrotLeaves.castShadow = false;
  group.add(carrotLeaves);

  // sunflowers
  for (let i = 0; i < 5; i++) {
    const sx = -15.4 + i * 0.85;
    const sz = -11.5 + rng.range(-1.2, 1.2);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 2.4, 6), stemMat);
    stem.position.set(sx, 1.2, sz);
    group.add(stem);
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 12), new THREE.MeshStandardMaterial({ color: 0xf5c93c, roughness: 0.7 }));
    disk.rotation.x = Math.PI / 2;
    disk.position.set(sx, 2.4, sz + 0.06);
    group.add(disk);
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshStandardMaterial({ color: 0x4c2f1a, roughness: 0.9 }));
    center.position.set(sx, 2.4, sz + 0.12);
    group.add(center);
  }

  // stepping stones
  const stoneStepMat = new THREE.MeshStandardMaterial({ color: 0x9d9484, roughness: 0.95, flatShading: true });
  for (let i = 0; i < 12; i++) {
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.58, 0.1, 7), stoneStepMat);
    stone.position.set(i % 2 === 0 ? -0.35 : 0.35, 0.12, 23 - i * 1.35);
    stone.rotation.y = rng.range(0, Math.PI);
    stone.receiveShadow = true;
    group.add(stone);
  }

  // birdbath
  const bathBase = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.0, 8), stoneStepMat);
  bathBase.position.set(-8.2, 0.5, 20.6);
  group.add(bathBase);
  const bath = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 0.2, 12), stoneStepMat);
  bath.position.set(-8.2, 1.05, 20.6);
  group.add(bath);

  // outdoor table + chairs
  const table = new THREE.Group();
  table.position.set(10.8, 0, 7.4);
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.12, 16), plankMat);
  tableTop.position.y = 1.1;
  table.add(tableTop);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.1, 8), darkWood);
  tableLeg.position.y = 0.55;
  table.add(tableLeg);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const chair = new THREE.Group();
    chair.position.set(Math.cos(a) * 1.7, 0, Math.sin(a) * 1.7);
    chair.rotation.y = -a + Math.PI / 2;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.12, 0.7), plankMat);
    seat.position.y = 0.6;
    chair.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.65, 0.1), plankMat);
    back.position.set(0, 0.92, -0.3);
    chair.add(back);
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.55, 0.56), darkWood);
    legs.position.y = 0.3;
    chair.add(legs);
    table.add(chair);
  }
  table.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  group.add(table);

  // table place settings + a little potted plant
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.42 });
  const settingParts = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    addPart(settingParts, new THREE.CylinderGeometry(0.17, 0.14, 0.035, 12), 10.8 + Math.cos(a) * 0.6, 1.18, 7.4 + Math.sin(a) * 0.6);
    addPart(settingParts, new THREE.CylinderGeometry(0.06, 0.05, 0.13, 8), 10.8 + Math.cos(a + 0.45) * 0.34, 1.23, 7.4 + Math.sin(a + 0.45) * 0.34);
  }
  group.add(buildMerged(settingParts, ceramicMat));

  const terraMat = new THREE.MeshStandardMaterial({ color: 0xb4643f, roughness: 0.85 });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x5f9a45, roughness: 0.85, flatShading: true });
  const tblPotParts = [];
  addPart(tblPotParts, new THREE.CylinderGeometry(0.16, 0.12, 0.24, 10), 10.8, 1.28, 7.4);
  group.add(buildMerged(tblPotParts, terraMat));
  const tblPlantParts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    addPart(tblPlantParts, new THREE.IcosahedronGeometry(0.09, 0), 10.8 + Math.cos(a) * 0.09, 1.47 + (i % 2) * 0.05, 7.4 + Math.sin(a) * 0.09);
  }
  addPart(tblPlantParts, new THREE.IcosahedronGeometry(0.1, 0), 10.8, 1.56, 7.4);
  group.add(buildMerged(tblPlantParts, foliageMat));

  // picnic blanket + basket on the front-left lawn
  const plaid = makeCanvasTexture(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = '#e7dcc2';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(186, 74, 62, 0.85)';
      for (let i = 0; i < w; i += 32) ctx.fillRect(i, 0, 14, h);
      for (let j = 0; j < h; j += 32) ctx.fillRect(0, j, w, 14);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      for (let i = 0; i < w; i += 32) ctx.fillRect(i + 4, 0, 3, h);
    },
    { repeat: [2.5, 1.9] }
  );
  const blanket = new THREE.Mesh(
    new THREE.PlaneGeometry(3.0, 2.2),
    new THREE.MeshStandardMaterial({ map: plaid, roughness: 0.95 })
  );
  blanket.rotation.set(-Math.PI / 2, 0, 0.16);
  blanket.position.set(-12.5, 0.075, 21.3);
  blanket.receiveShadow = true;
  group.add(blanket);

  const wickerMat = new THREE.MeshStandardMaterial({ color: 0xa97c44, roughness: 0.9 });
  const basketParts = [];
  addPart(basketParts, new THREE.CylinderGeometry(0.27, 0.22, 0.3, 10), -12.15, 0.22, 21.05);
  addPart(basketParts, new THREE.TorusGeometry(0.22, 0.025, 5, 10, Math.PI), -12.15, 0.36, 21.05, 0, 0, 0);
  addPart(basketParts, new THREE.CylinderGeometry(0.29, 0.28, 0.03, 10), -12.15, 0.38, 21.05);
  group.add(buildMerged(basketParts, wickerMat));

  /* ------------------------------ clothesline ------------------------------ */
  const lineA = new THREE.Vector3(6.0, 3.12, 20.2);
  const lineB = new THREE.Vector3(10.6, 3.0, 19.6);
  const lineSag = 0.26;
  const ropePoint = (t, out) => {
    out.lerpVectors(lineA, lineB, t);
    out.y -= lineSag * 4 * t * (1 - t);
    return out;
  };

  const linePostParts = [];
  for (const [px, pz, ph] of [[lineA.x, lineA.z, 3.2], [lineB.x, lineB.z, 3.1]]) {
    addPart(linePostParts, new THREE.CylinderGeometry(0.075, 0.095, ph, 8), px, ph / 2, pz);
    addPart(linePostParts, BOX, px, ph - 0.06, pz, 0, 0, 0, 0.62, 0.08, 0.08);
    addPart(linePostParts, BOX, px, 0.12, pz, 0, 0, 0, 0.26, 0.24, 0.26);
  }
  group.add(buildMerged(linePostParts, darkWood));

  const ropePts = [];
  for (let i = 0; i <= 24; i++) ropePts.push(ropePoint(i / 24, new THREE.Vector3()));
  const rope = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(ropePts),
    new THREE.LineBasicMaterial({ color: 0x8a7658 })
  );
  group.add(rope);

  const clothGeo = new THREE.BoxGeometry(1, 1, 0.035);
  clothGeo.translate(0, -0.5, 0);
  const clothMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, side: THREE.DoubleSide });
  const cloths = [
    { t: 0.12, w: 0.86, h: 1.12, c: 0xf2ecdc, phase: 0.0 },
    { t: 0.31, w: 0.58, h: 0.86, c: 0xbfd6e8, phase: 1.7 },
    { t: 0.49, w: 0.7, h: 1.02, c: 0xe8c4c0, phase: 3.1 },
    { t: 0.69, w: 0.6, h: 0.8, c: 0xe6d08a, phase: 4.4 },
    { t: 0.87, w: 0.78, h: 1.08, c: 0xffffff, phase: 5.6 },
  ];
  const clothMesh = new THREE.InstancedMesh(clothGeo, clothMat, cloths.length);
  cloths.forEach((c, i) => {
    color.setHex(c.c);
    clothMesh.setColorAt(i, color);
  });
  group.add(clothMesh);
  const clothDummy = new THREE.Object3D();
  const clothPos = new THREE.Vector3();

  /* ---------------------------- porch rocking chair ---------------------------- */
  const rocker = new THREE.Group();
  rocker.position.set(-2.3, 0.75, 6.5);
  rocker.rotation.y = 0.38;
  {
    const frameParts = [];
    const seatParts = [];
    for (const sx of [-0.31, 0.31]) {
      addPart(frameParts, BOX, sx, 0.06, 0, 0, 0, 0, 0.08, 0.07, 1.1);
      addPart(frameParts, BOX, sx, 0.12, 0.6, -0.34, 0, 0, 0.08, 0.07, 0.34);
      addPart(frameParts, BOX, sx, 0.12, -0.6, 0.34, 0, 0, 0.08, 0.07, 0.34);
      for (const sz of [-0.4, 0.4]) addPart(frameParts, BOX, sx, 0.3, sz, 0, 0, 0, 0.065, 0.42, 0.065);
      addPart(frameParts, BOX, sx, 0.69, -0.02, 0, 0, 0, 0.07, 0.06, 0.62);
      addPart(frameParts, BOX, sx, 0.86, -0.3, -0.22, 0, 0, 0.06, 0.7, 0.06);
    }
    addPart(seatParts, BOX, 0, 0.52, 0, 0, 0, 0, 0.66, 0.07, 0.62);
    for (const sy of [0.78, 0.98]) addPart(seatParts, BOX, 0, sy, -0.36 + (0.98 - sy) * 0.25, -0.22, 0, 0, 0.56, 0.1, 0.05);
    rocker.add(buildMerged(frameParts, darkWood));
    rocker.add(buildMerged(seatParts, plankMat));
  }
  group.add(rocker);

  /* ------------------------------ door wind chime ------------------------------ */
  const chime = new THREE.Group();
  chime.position.set(1.95, 4.3, 6.05);
  {
    const topParts = [];
    addPart(topParts, new THREE.CylinderGeometry(0.012, 0.012, 0.42, 5), 0, -0.21, 0);
    addPart(topParts, new THREE.CylinderGeometry(0.14, 0.14, 0.04, 10), 0, -0.43, 0);
    chime.add(buildMerged(topParts, darkWood));
    const tubeParts = [];
    const lengths = [0.46, 0.4, 0.34, 0.3, 0.38];
    lengths.forEach((len, i) => {
      const a = (i / lengths.length) * Math.PI * 2;
      addPart(tubeParts, new THREE.CylinderGeometry(0.018, 0.018, len, 6), Math.cos(a) * 0.085, -0.45 - len / 2, Math.sin(a) * 0.085);
    });
    chime.add(buildMerged(tubeParts, new THREE.MeshStandardMaterial({ color: 0xc9c0a4, metalness: 0.85, roughness: 0.28 })));
  }
  group.add(chime);

  /* ------------------------------- porch cat ------------------------------- */
  const cat = new THREE.Group();
  cat.position.set(-1.0, 0.44, 8.95);
  cat.rotation.y = -0.16;
  const catMat = new THREE.MeshStandardMaterial({ color: 0x938b7e, roughness: 0.9, flatShading: true });
  const catCream = new THREE.MeshStandardMaterial({ color: 0xf0e6d6, roughness: 0.9 });
  {
    const furParts = [];
    addPart(furParts, SPH, 0, 0.11, 0, 0, 0, 0, 0.34, 0.16, 0.19);
    addPart(furParts, SPH, -0.23, 0.13, 0, 0, 0, 0, 0.21, 0.16, 0.18);
    addPart(furParts, SPH, 0.33, 0.2, 0.02, 0, 0, 0, 0.15, 0.14, 0.14);
    addPart(furParts, new THREE.ConeGeometry(0.055, 0.1, 4), 0.29, 0.32, 0.08, 0.14, 0, 0.18);
    addPart(furParts, new THREE.ConeGeometry(0.055, 0.1, 4), 0.29, 0.32, -0.04, -0.14, 0, -0.18);
    addPart(furParts, new THREE.CylinderGeometry(0.03, 0.03, 0.2, 5), 0.42, 0.06, 0.13, 1.2, 0, 0);
    cat.add(buildMerged(furParts, catMat));

    const creamParts = [];
    addPart(creamParts, SPH, 0.44, 0.16, 0.02, 0, 0, 0, 0.07, 0.06, 0.06);
    addPart(creamParts, SPH, 0.26, 0.03, 0.1, 0, 0, 0, 0.1, 0.05, 0.06);
    addPart(creamParts, SPH, 0.26, 0.03, -0.1, 0, 0, 0, 0.1, 0.05, 0.06);
    addPart(creamParts, SPH, 0.12, 0.03, 0.02, 0, 0, 0, 0.16, 0.04, 0.09);
    cat.add(buildMerged(creamParts, catCream));

    const tail = new THREE.Group();
    tail.position.set(-0.4, 0.15, 0);
    const tailParts = [];
    addPart(tailParts, new THREE.CylinderGeometry(0.045, 0.038, 0.3, 5), -0.13, 0.05, 0, 0, 0, 1.25);
    addPart(tailParts, new THREE.CylinderGeometry(0.038, 0.032, 0.28, 5), -0.29, 0.15, 0, 0, 0, 0.75);
    addPart(tailParts, new THREE.CylinderGeometry(0.032, 0.025, 0.24, 5), -0.4, 0.26, 0.01, 0, 0, 0.25);
    addPart(tailParts, new THREE.SphereGeometry(0.035, 6, 5), -0.44, 0.36, 0.02);
    tail.add(buildMerged(tailParts, catMat));
    cat.add(tail);
    cat.userData.tail = tail;
  }
  group.add(cat);

  /* --------------------------------- chickens --------------------------------- */
  const chickenDefs = [
    { x: 3.3, z: 15.4, heading: 0.7, phase: 0.0, period: 8.4, color: 0xf2eddd, scale: 1.0 },
    { x: 5.9, z: 17.0, heading: -1.0, phase: 2.8, period: 9.2, color: 0xb9793f, scale: 0.9 },
    { x: 2.4, z: 18.7, heading: 2.4, phase: 5.1, period: 7.6, color: 0xd9c9a6, scale: 1.08 },
    { x: 6.8, z: 14.6, heading: -2.2, phase: 3.6, period: 10.4, color: 0xe6c98f, scale: 1.2 },
  ];
  const chickenWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, flatShading: true });
  const chickenBeakMat = new THREE.MeshStandardMaterial({ color: 0xe0a23c, roughness: 0.7 });
  const chickenCombMat = new THREE.MeshStandardMaterial({ color: 0xc2392f, roughness: 0.7 });
  const chickenLegMat = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.8 });
  const chickenCount = chickenDefs.length;
  const chickBody = new THREE.InstancedMesh(SPH, chickenWhite, chickenCount);
  const chickHead = new THREE.InstancedMesh(SPH, chickenWhite, chickenCount);
  const chickBeak = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 5), chickenBeakMat, chickenCount);
  const chickComb = new THREE.InstancedMesh(BOX, chickenCombMat, chickenCount);
  const chickTail = new THREE.InstancedMesh(new THREE.ConeGeometry(1, 1, 5), chickenWhite, chickenCount);
  const chickLegs = new THREE.InstancedMesh(CYL, chickenLegMat, chickenCount * 2);
  chickenDefs.forEach((def, i) => {
    color.setHex(def.color);
    chickBody.setColorAt(i, color);
    chickHead.setColorAt(i, color);
    color.multiplyScalar(0.82);
    chickTail.setColorAt(i, color);
  });
  group.add(chickBody, chickHead, chickBeak, chickComb, chickTail, chickLegs);

  // scattered grain
  const grainMat = new THREE.MeshStandardMaterial({ color: 0xd8b24f, roughness: 0.8 });
  const grain = new THREE.InstancedMesh(new THREE.SphereGeometry(0.032, 5, 4), grainMat, 22);
  for (let i = 0; i < 22; i++) {
    const a = rng.range(0, Math.PI * 2);
    const r = 0.3 + rng.range(0, 1.7);
    dummy.position.set(4.15 + Math.cos(a) * r, 0.055, 17.3 + Math.sin(a) * r * 0.75);
    dummy.rotation.set(0, rng.range(0, Math.PI), 0);
    dummy.scale.set(1, 0.55, 1);
    dummy.updateMatrix();
    grain.setMatrixAt(i, dummy.matrix);
  }
  group.add(grain);

  const _root = new THREE.Object3D();
  const _child = new THREE.Object3D();
  const _pm = new THREE.Matrix4();
  const _fwd = new THREE.Vector3();
  function setPart(mesh, index, px, py, pz, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    _child.position.set(px, py, pz);
    _child.rotation.set(rx, ry, rz);
    _child.scale.set(sx, sy, sz);
    _child.updateMatrix();
    _pm.multiplyMatrices(_root.matrix, _child.matrix);
    mesh.setMatrixAt(index, _pm);
  }

  function updateChickens(time) {
    chickenDefs.forEach((def, i) => {
      const cyc = (((time + def.phase) % def.period) + def.period) % def.period / def.period;
      let walk = 0;
      let peck = 0;
      let look = 0;
      let bob = 0;
      if (cyc < 0.46) {
        const k = cyc / 0.46;
        walk = Math.sin(k * Math.PI * 2) * 0.34;
        bob = Math.abs(Math.sin(k * Math.PI * 8)) * 0.03;
      } else if (cyc < 0.74) {
        const k = (cyc - 0.46) / 0.28;
        peck = Math.sin(k * Math.PI * 3);
        peck = peck * peck;
      } else {
        look = Math.sin(((cyc - 0.74) / 0.26) * Math.PI);
      }
      const rooster = i === 3 ? 1.6 : 1;
      _fwd.set(Math.sin(def.heading), 0, Math.cos(def.heading));
      _root.position.set(def.x + _fwd.x * walk, bob, def.z + _fwd.z * walk);
      _root.rotation.set(peck * 0.16, def.heading + Math.sin(time * 0.6 + def.phase) * 0.06, 0);
      _root.updateMatrix();

      const s = def.scale;
      const headY = 0.56 - peck * 0.2 + look * 0.05 + Math.sin(time * 9 + def.phase) * 0.01;
      const headZ = 0.2 + peck * 0.13;
      setPart(chickBody, i, 0, 0.3, 0, peck * 0.18, 0, 0, 0.19 * s, 0.17 * s, 0.25 * s);
      setPart(chickHead, i, 0, headY, headZ, peck * 1.05 - look * 0.3, 0, 0, 0.1 * s, 0.1 * s, 0.1 * s);
      setPart(chickBeak, i, 0, headY - 0.02, headZ + 0.1, Math.PI / 2 + peck * 0.5, 0, 0, 0.045 * s, 0.11 * s, 0.045 * s);
      setPart(chickComb, i, 0, headY + 0.1 * rooster, headZ - 0.01, 0, 0, 0, 0.03 * s * rooster, 0.07 * s * rooster, 0.1 * s * rooster);
      setPart(chickTail, i, 0, 0.4 - peck * 0.03, -0.25, -1.0 + Math.sin(time * 2.2 + def.phase) * 0.08, 0, 0, 0.09 * s * rooster, 0.28 * s * rooster, 0.09 * s * rooster);
      setPart(chickLegs, i * 2, -0.08 * s, 0.09, 0.02, 0, 0, 0, 0.016 * s, 0.16 * s, 0.016 * s);
      setPart(chickLegs, i * 2 + 1, 0.08 * s, 0.09, 0.02, 0, 0, 0, 0.016 * s, 0.16 * s, 0.016 * s);
    });
    chickBody.instanceMatrix.needsUpdate = true;
    chickHead.instanceMatrix.needsUpdate = true;
    chickBeak.instanceMatrix.needsUpdate = true;
    chickComb.instanceMatrix.needsUpdate = true;
    chickTail.instanceMatrix.needsUpdate = true;
    chickLegs.instanceMatrix.needsUpdate = true;
  }

  // mailbox
  const mailboxPost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.4, 6), darkWood);
  mailboxPost.position.set(3.2, 0.7, 23);
  group.add(mailboxPost);
  const mailbox = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.8), new THREE.MeshStandardMaterial({ color: 0x3f6d8c, metalness: 0.4, roughness: 0.5 }));
  mailbox.position.set(3.2, 1.5, 23);
  group.add(mailbox);

  // mailbox flag + post cap
  {
    const flagParts = [];
    addPart(flagParts, new THREE.CylinderGeometry(0.017, 0.017, 0.44, 5), 3.5, 1.66, 22.8);
    addPart(flagParts, BOX, 3.5, 1.84, 22.64, 0, 0, 0, 0.028, 0.15, 0.26);
    addPart(flagParts, new THREE.BoxGeometry(0.66, 0.05, 0.9), 3.2, 1.74, 23);
    group.add(buildMerged(flagParts, new THREE.MeshStandardMaterial({ color: 0xc7463a, roughness: 0.7 })));
  }

  // garden lamp posts
  const lampGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffe0a8,
    emissive: 0xffb45a,
    emissiveIntensity: 1.2,
    roughness: 0.4,
  });
  const gardenGlows = [];
  for (const [x, z] of [[-4.2, 18], [4.2, 11]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 2.4, 6), darkWood);
    post.position.set(x, 1.2, z);
    group.add(post);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.5, 0.36), lampGlassMat);
    head.position.set(x, 2.55, z);
    group.add(head);
    const glow = createGlowSprite({ scale: 3.2, color: 0xffc46b, opacity: 0 });
    glow.position.set(x, 2.55, z);
    group.add(glow);
    gardenGlows.push(glow);
  }

  // garden trees
  const gardenTreeMat = new THREE.MeshStandardMaterial({ color: 0x4b7a39, roughness: 0.92, flatShading: true });
  for (const [x, z] of [[-15.5, -18.5], [15.2, -19.5]]) {
    const tree = new THREE.Group();
    tree.position.set(x, 0, z);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.4, 5.5, 7), logMat);
    trunk.position.y = 2.75;
    trunk.castShadow = true;
    tree.add(trunk);
    const blobs = [
      [0, 5.6, 0, 2.2],
      [-1.4, 6.4, 0.5, 1.7],
      [1.3, 6.2, -0.4, 1.8],
      [0.2, 7.3, 0.2, 1.5],
    ];
    for (const [bx, by, bz, r] of blobs) {
      const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), gardenTreeMat);
      blob.position.set(bx, by, bz);
      blob.castShadow = true;
      tree.add(blob);
    }
    group.add(tree);
  }

  /* -------------------------------- yard props -------------------------------- */
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x9aa2a4, metalness: 0.7, roughness: 0.42 });
  const wheelbarrow = new THREE.Group();
  wheelbarrow.position.set(6.35, 0.02, 9.0);
  wheelbarrow.rotation.y = 0.55;
  {
    const woodParts = [];
    const metalParts = [];
    addPart(woodParts, BOX, 0, 0.36, 0.02, 0, 0, 0, 0.78, 0.06, 1.16);
    addPart(woodParts, BOX, -0.4, 0.5, 0.02, 0, 0, -0.12, 0.05, 0.3, 1.16);
    addPart(woodParts, BOX, 0.4, 0.5, 0.02, 0, 0, 0.12, 0.05, 0.3, 1.16);
    addPart(woodParts, BOX, 0, 0.5, 0.59, 0.12, 0, 0, 0.82, 0.3, 0.05);
    addPart(woodParts, BOX, 0, 0.5, -0.57, -0.12, 0, 0, 0.82, 0.3, 0.05);
    addPart(woodParts, BOX, -0.34, 0.44, -0.22, -0.1, 0, 0, 0.07, 0.07, 1.5);
    addPart(woodParts, BOX, 0.34, 0.44, -0.22, -0.1, 0, 0, 0.07, 0.07, 1.5);
    addPart(woodParts, BOX, -0.32, 0.18, -0.4, 0, 0, 0, 0.06, 0.3, 0.06);
    addPart(woodParts, BOX, 0.32, 0.18, -0.4, 0, 0, 0, 0.06, 0.3, 0.06);
    addPart(woodParts, new THREE.CylinderGeometry(0.028, 0.028, 0.95, 6), 0.24, 0.72, -0.05, 0.5, 0, 0.25);
    addPart(metalParts, new THREE.TorusGeometry(0.24, 0.055, 5, 12), 0, 0.26, 0.54, 0, Math.PI / 2, 0);
    addPart(metalParts, new THREE.CylinderGeometry(0.035, 0.035, 0.16, 6), 0, 0.26, 0.54, 0, 0, Math.PI / 2);
    addPart(metalParts, BOX, 0.32, 0.48, 0.2, 0.5, 0, 0.25, 0.22, 0.12, 0.16);
    wheelbarrow.add(buildMerged(woodParts, plankMat));
    wheelbarrow.add(buildMerged(metalParts, metalMat));
    const dirt = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 5), new THREE.MeshStandardMaterial({ color: 0x4a3522, roughness: 1, flatShading: true }));
    dirt.position.set(0, 0.46, 0.02);
    dirt.scale.set(0.32, 0.14, 0.45);
    dirt.castShadow = true;
    wheelbarrow.add(dirt);
  }
  group.add(wheelbarrow);

  // freshly picked vegetables piled in the wheelbarrow
  {
    const vegCarrot = [];
    const vegGreen = [];
    for (let i = 0; i < 4; i++) {
      const vx = -0.18 + (i % 2) * 0.34;
      const vz = 0.26 - Math.floor(i / 2) * 0.46;
      addPart(vegCarrot, new THREE.ConeGeometry(0.055, 0.3, 5), vx, 0.47, vz, 1.4, 0, 0.24);
      addPart(vegGreen, new THREE.ConeGeometry(0.045, 0.17, 4), vx + 0.11, 0.49, vz + 0.1, 1.2, 0, 1.5);
    }
    for (let i = 0; i < 2; i++) {
      addPart(vegGreen, new THREE.IcosahedronGeometry(0.12, 0), -0.08 + i * 0.28, 0.48, -0.26 + i * 0.5, 0, 0, 0, 1, 0.8, 1);
    }
    wheelbarrow.add(buildMerged(vegCarrot, new THREE.MeshStandardMaterial({ color: 0xe07a2e, roughness: 0.82 })));
    wheelbarrow.add(buildMerged(vegGreen, new THREE.MeshStandardMaterial({ color: 0x6fa64a, roughness: 0.88, flatShading: true })));
  }

  // firewood stack against the front wall, right of the porch
  {
    const logs = [];
    const logGeo = new THREE.CylinderGeometry(0.1, 0.1, 1.5, 7);
    const rows = [3, 2, 1];
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < rows[r]; c++) {
        addPart(logs, logGeo, 5.9, 0.12 + r * 0.175, 6.1 + (c - (rows[r] - 1) / 2) * 0.19, 0, 0, Math.PI / 2);
      }
    }
    group.add(buildMerged(logs, logMat));
  }

  // watering can beside the left flower bed
  {
    const canParts = [];
    addPart(canParts, new THREE.CylinderGeometry(0.17, 0.19, 0.32, 10), -8.8, 0.22, 9.9);
    addPart(canParts, new THREE.CylinderGeometry(0.035, 0.045, 0.48, 6), -8.53, 0.36, 9.9, 0, 0, 0.95);
    addPart(canParts, new THREE.TorusGeometry(0.15, 0.022, 4, 10, Math.PI), -8.82, 0.4, 9.9, 0, 0, 0);
    addPart(canParts, new THREE.CylinderGeometry(0.12, 0.12, 0.03, 8), -8.8, 0.39, 9.9);
    group.add(buildMerged(canParts, metalMat));
  }

  // terracotta pots with flowers on the porch
  const potParts = [];
  const potSpots = [[-3.5, 7.45], [-2.75, 7.85], [3.45, 7.6]];
  for (const [px, pz] of potSpots) addPart(potParts, new THREE.CylinderGeometry(0.18, 0.13, 0.3, 9), px, 0.91, pz);
  group.add(buildMerged(potParts, terraMat));
  const potPlantParts = [];
  for (const [px, pz] of potSpots) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + px;
      addPart(potPlantParts, new THREE.IcosahedronGeometry(0.1, 0), px + Math.cos(a) * 0.1, 1.11 + (i % 2) * 0.06, pz + Math.sin(a) * 0.1);
    }
  }
  group.add(buildMerged(potPlantParts, foliageMat));
  const potBloomMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, flatShading: true });
  const potBlooms = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.055, 0), potBloomMat, 9);
  const bloomColors = [0xf25c7a, 0xffd166, 0xd98cff];
  let bi = 0;
  for (const [px, pz] of potSpots) {
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + pz;
      dummy.position.set(px + Math.cos(a) * 0.13, 1.22 + (i % 2) * 0.05, pz + Math.sin(a) * 0.13);
      dummy.rotation.set(0, a, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      potBlooms.setMatrixAt(bi, dummy.matrix);
      color.setHex(bloomColors[bi % 3]);
      potBlooms.setColorAt(bi, color);
      bi++;
    }
  }
  group.add(potBlooms);

  // rain barrel at the left porch corner
  {
    const barrelWood = [];
    const barrelMetal = [];
    addPart(barrelWood, new THREE.CylinderGeometry(0.46, 0.51, 1.42, 12), -5.5, 0.73, 7.1);
    addPart(barrelWood, new THREE.CylinderGeometry(0.5, 0.5, 0.07, 12), -5.5, 1.47, 7.1);
    addPart(barrelMetal, new THREE.TorusGeometry(0.5, 0.025, 4, 14), -5.5, 0.26, 7.1, Math.PI / 2, 0, 0);
    addPart(barrelMetal, new THREE.TorusGeometry(0.485, 0.025, 4, 14), -5.5, 1.2, 7.1, Math.PI / 2, 0, 0);
    addPart(barrelMetal, new THREE.CylinderGeometry(0.035, 0.035, 0.16, 6), -5.5, 0.42, 7.62, Math.PI / 2, 0, 0);
    group.add(buildMerged(barrelWood, new THREE.MeshStandardMaterial({ color: 0x6b4a30, roughness: 0.92 })));
    group.add(buildMerged(barrelMetal, metalMat));
  }

  /* --------------------------------- scarecrow --------------------------------- */
  {
    const scareWood = [];
    const scareCloth = [];
    const scareStraw = [];
    const scareHead = [];
    addPart(scareWood, new THREE.CylinderGeometry(0.06, 0.075, 3.2, 7), -16.0, 1.6, -16.0);
    addPart(scareWood, BOX, -16.0, 2.25, -16.0, 0, 0, 0, 1.55, 0.09, 0.09);
    addPart(scareWood, new THREE.SphereGeometry(0.025, 6, 4), -16.07, 2.82, -15.7);
    addPart(scareWood, new THREE.SphereGeometry(0.025, 6, 4), -15.93, 2.82, -15.7);
    addPart(scareCloth, new THREE.CylinderGeometry(0.33, 0.5, 0.86, 7), -16.0, 2.02, -16.0);
    addPart(scareCloth, new THREE.CylinderGeometry(0.1, 0.13, 0.5, 6), -16.56, 2.2, -16.0, 0, 0, Math.PI / 2);
    addPart(scareCloth, new THREE.CylinderGeometry(0.1, 0.13, 0.5, 6), -15.44, 2.2, -16.0, 0, 0, Math.PI / 2);
    addPart(scareHead, new THREE.SphereGeometry(0.27, 8, 6), -16.0, 2.72, -16.0);
    addPart(scareHead, new THREE.SphereGeometry(0.07, 6, 5), -16.0, 2.6, -15.76);
    group.add(buildMerged(scareWood, darkWood));
    group.add(buildMerged(scareCloth, new THREE.MeshStandardMaterial({ color: 0x7c93a4, roughness: 0.95 })));
    group.add(buildMerged(scareHead, new THREE.MeshStandardMaterial({ color: 0xc7a678, roughness: 0.95 })));
    addPart(scareStraw, new THREE.CylinderGeometry(0.52, 0.55, 0.05, 10), -16.0, 2.97, -16.0);
    addPart(scareStraw, new THREE.CylinderGeometry(0.27, 0.3, 0.28, 8), -16.0, 3.11, -16.0);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      addPart(scareStraw, new THREE.ConeGeometry(0.045, 0.3, 4), -16.0 + Math.cos(a) * 0.22, 2.83, -16.0 + Math.sin(a) * 0.22, Math.PI + 0.5, a, 0);
    }
    addPart(scareStraw, new THREE.ConeGeometry(0.06, 0.28, 4), -16.58, 2.08, -16.0, 0.4, 0, 1.8);
    addPart(scareStraw, new THREE.ConeGeometry(0.06, 0.28, 4), -15.42, 2.08, -16.0, 0.4, 0, -1.8);
    group.add(buildMerged(scareStraw, new THREE.MeshStandardMaterial({ color: 0xd3b366, roughness: 0.95, flatShading: true })));
  }

  /* ---------------------- two trees + warm string lights ---------------------- */
  const lightTreeA = new THREE.Vector3(-16.4, 3.0, 12.4);
  const lightTreeB = new THREE.Vector3(-16.4, 3.0, 2.4);
  {
    const trunks = [];
    const leaves = [];
    for (const tree of [lightTreeA, lightTreeB]) {
      addPart(trunks, new THREE.CylinderGeometry(0.2, 0.34, 4.6, 7), tree.x, 2.3, tree.z);
      addPart(trunks, new THREE.CylinderGeometry(0.1, 0.16, 1.5, 5), tree.x, 3.6, tree.z, 0.5, 0, 0.4);
      addPart(leaves, new THREE.IcosahedronGeometry(1.7, 1), tree.x, 4.5, tree.z);
      addPart(leaves, new THREE.IcosahedronGeometry(1.35, 1), tree.x - 1.1, 5.1, tree.z + 0.4);
      addPart(leaves, new THREE.IcosahedronGeometry(1.3, 1), tree.x + 1.0, 5.0, tree.z - 0.5);
      addPart(leaves, new THREE.IcosahedronGeometry(1.15, 1), tree.x, 5.9, tree.z + 0.2);
    }
    group.add(buildMerged(trunks, logMat));
    group.add(buildMerged(leaves, gardenTreeMat));
  }

  const lightSag = 0.62;
  const lightPoint = (t, out) => {
    out.lerpVectors(lightTreeA, lightTreeB, t);
    out.y -= lightSag * 4 * t * (1 - t);
    return out;
  };
  const wirePts = [];
  for (let i = 0; i <= 28; i++) wirePts.push(lightPoint(i / 28, new THREE.Vector3()));
  group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wirePts), new THREE.LineBasicMaterial({ color: 0x3e3428 })));

  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe3ad,
    emissive: 0xffa63d,
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  const bulbCount = 9;
  const bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.078, 6, 5), bulbMat, bulbCount);
  const bulbGlows = [];
  const bulbPos = new THREE.Vector3();
  for (let i = 0; i < bulbCount; i++) {
    lightPoint((i + 0.7) / (bulbCount + 0.4), bulbPos);
    dummy.position.copy(bulbPos);
    dummy.position.y -= 0.1;
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    bulbs.setMatrixAt(i, dummy.matrix);
  }
  for (const t of [0.2, 0.5, 0.8]) {
    const glow = createGlowSprite({ scale: 2.6, color: 0xffc46b, opacity: 0 });
    glow.position.copy(lightPoint(t, new THREE.Vector3()));
    group.add(glow);
    bulbGlows.push(glow);
  }
  group.add(bulbs);

  /* --------------------------------- beehive --------------------------------- */
  const hiveCenter = new THREE.Vector3(-17.15, 1.0, 3.9);
  {
    const hive = [];
    addPart(hive, BOX, hiveCenter.x, 0.1, hiveCenter.z, 0, 0, 0, 0.62, 0.08, 0.56);
    addPart(hive, BOX, hiveCenter.x, 0.32, hiveCenter.z, 0, 0, 0, 0.6, 0.36, 0.5);
    addPart(hive, BOX, hiveCenter.x, 0.64, hiveCenter.z, 0, 0, 0, 0.56, 0.28, 0.46);
    addPart(hive, BOX, hiveCenter.x, 0.82, hiveCenter.z, 0, 0, 0, 0.7, 0.08, 0.6);
    addPart(hive, BOX, hiveCenter.x, 0.14, hiveCenter.z + 0.3, 0, 0, 0, 0.46, 0.03, 0.2);
    group.add(buildMerged(hive, new THREE.MeshStandardMaterial({ color: 0xe8dfc6, roughness: 0.9 })));
    const entrance = new THREE.Mesh(BOX, new THREE.MeshStandardMaterial({ color: 0x33261a, roughness: 1 }));
    entrance.position.set(hiveCenter.x, 0.36, hiveCenter.z + 0.255);
    entrance.scale.set(0.34, 0.045, 0.02);
    group.add(entrance);
  }
  const beeCount = 8;
  const beePositions = new Float32Array(beeCount * 3);
  const beeGeo = new THREE.BufferGeometry();
  beeGeo.setAttribute('position', new THREE.BufferAttribute(beePositions, 3));
  const bees = new THREE.Points(
    beeGeo,
    new THREE.PointsMaterial({
      size: 0.3,
      map: glowTexture(),
      color: 0xffd35c,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
  );
  bees.frustumCulled = false;
  group.add(bees);

  const livingStart = group.children.length;

  /* ============================== living details ============================== */

  /* -------------------------------- chicken coop -------------------------------- */
  const coop = new THREE.Group();
  coop.position.set(16.25, 0, 12.0);
  coop.rotation.y = -1.5;
  const coopLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffdca6,
    emissive: 0xffa845,
    emissiveIntensity: 0.55,
    roughness: 0.5,
  });
  let coopGlow = null;
  {
    const coopWood = [];
    const coopDark = [];
    const coopRoof = [];
    for (const [lx, lz] of [[-0.78, 0.54], [0.78, 0.54], [-0.78, -0.5], [0.78, -0.5]]) {
      addPart(coopDark, BOX, lx, 0.28, lz, 0, 0, 0, 0.11, 0.56, 0.11);
    }
    addPart(coopWood, BOX, 0, 0.6, 0.02, 0, 0, 0, 1.9, 0.1, 1.3);
    addPart(coopWood, BOX, 0, 0.98, 0.02, 0, 0, 0, 1.68, 0.7, 1.1);
    addPart(coopWood, BOX, -0.99, 0.8, -0.02, 0, 0, 0, 0.3, 0.44, 0.6);
    addPart(coopRoof, BOX, 0, 1.42, 0.3, 0.5, 0, 0, 1.98, 0.08, 0.92);
    addPart(coopRoof, BOX, 0, 1.42, -0.26, -0.5, 0, 0, 1.98, 0.08, 0.92);
    addPart(coopRoof, BOX, 0, 1.61, 0.02, 0, 0, 0, 2.04, 0.07, 0.12);
    addPart(coopWood, BOX, 0.3, 0.34, 1.04, 0.52, 0, 0, 0.52, 0.06, 0.9);
    addPart(coopDark, BOX, 0.3, 0.98, 0.58, 0, 0, 0, 0.5, 0.42, 0.04);
    addPart(coopDark, BOX, 0.3, 1.2, 0.58, 0, 0, 0, 0.58, 0.06, 0.06);
    addPart(coopWood, BOX, 0.3, 0.66, 1.5, 0, 0, 0, 0.8, 0.06, 0.08);
    coop.add(buildMerged(coopWood, plankMat));
    coop.add(buildMerged(coopDark, darkWood));
    coop.add(buildMerged(coopRoof, roofMat));

    const pivot = new THREE.Group();
    pivot.position.set(0.86, 1.52, 0.44);
    const hookParts = [];
    addPart(hookParts, new THREE.CylinderGeometry(0.012, 0.012, 0.22, 4), 0, -0.11, 0);
    pivot.add(buildMerged(hookParts, darkWood));
    const coopLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.16, 6), coopLanternMat);
    coopLamp.position.y = -0.28;
    pivot.add(coopLamp);
    const coopCap = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.07, 6), darkWood);
    coopCap.position.y = -0.18;
    pivot.add(coopCap);
    coopGlow = createGlowSprite({ scale: 2.6, color: 0xffc46b, opacity: 0 });
    coopGlow.position.y = -0.28;
    pivot.add(coopGlow);
    coop.userData.pivot = pivot;
  }
  group.add(coop);

  /* -------------------------------- rabbit hutch -------------------------------- */
  const hutch = new THREE.Group();
  hutch.position.set(-16.1, 0, 16.4);
  hutch.rotation.y = 0.62;
  {
    const hutchWood = [];
    const hutchDark = [];
    const hutchRoof = [];
    for (const [lx, lz] of [[-0.56, 0.32], [0.56, 0.32], [-0.56, -0.3], [0.56, -0.3]]) {
      addPart(hutchDark, BOX, lx, 0.14, lz, 0, 0, 0, 0.09, 0.28, 0.09);
    }
    addPart(hutchWood, BOX, 0, 0.34, 0, 0, 0, 0, 1.3, 0.08, 0.86);
    addPart(hutchWood, BOX, 0, 0.62, 0, 0, 0, 0, 1.24, 0.5, 0.8);
    addPart(hutchRoof, BOX, 0, 0.94, 0.21, 0.46, 0, 0, 1.4, 0.06, 0.6);
    addPart(hutchRoof, BOX, 0, 0.94, -0.18, -0.46, 0, 0, 1.4, 0.06, 0.6);
    for (const bx of [-0.38, 0, 0.38]) addPart(hutchDark, BOX, bx, 0.64, 0.41, 0, 0, 0, 0.035, 0.46, 0.02);
    for (const by of [0.5, 0.72, 0.88]) addPart(hutchDark, BOX, 0, by, 0.41, 0, 0, 0, 1.1, 0.03, 0.02);
    addPart(hutchWood, BOX, 0, 0.22, 0.52, 0.58, 0, 0, 0.34, 0.05, 0.68);
    hutch.add(buildMerged(hutchWood, plankMat));
    hutch.add(buildMerged(hutchDark, darkWood));
    hutch.add(buildMerged(hutchRoof, roofMat));
    const hayParts = [];
    for (let i = 0; i < 6; i++) {
      addPart(hayParts, new THREE.ConeGeometry(0.03, 0.28, 3), -0.32 + i * 0.13, 0.44, 0.26, 1.25, 0, 0.4 + i * 0.3);
    }
    hutch.add(buildMerged(hayParts, new THREE.MeshStandardMaterial({ color: 0xd8b96a, roughness: 1, flatShading: true })));
  }
  group.add(hutch);

  // a pair of rabbits pottering around the hutch
  function makeRabbit(furColor) {
    const rabbit = new THREE.Group();
    const parts = [];
    addPart(parts, SPH, 0, 0.17, -0.02, 0, 0, 0, 0.16, 0.15, 0.23);
    addPart(parts, SPH, 0, 0.27, 0.17, 0, 0, 0, 0.1, 0.095, 0.1);
    addPart(parts, BOX, -0.05, 0.4, 0.13, 0.16, 0, 0.06, 0.045, 0.16, 0.025);
    addPart(parts, BOX, 0.055, 0.4, 0.13, 0.16, 0, -0.08, 0.045, 0.16, 0.025);
    addPart(parts, SPH, 0, 0.19, -0.24, 0, 0, 0, 0.05, 0.05, 0.05);
    for (const sx of [-0.09, 0.09]) addPart(parts, SPH, sx, 0.06, 0.1, 0, 0, 0, 0.06, 0.05, 0.11);
    rabbit.add(buildMerged(parts, new THREE.MeshStandardMaterial({ color: furColor, roughness: 0.92, flatShading: true })));
    return rabbit;
  }
  const rabbitHop = makeRabbit(0xded7c8);
  rabbitHop.position.set(-15.3, 0.02, 18.6);
  group.add(rabbitHop);
  const rabbitSit = makeRabbit(0xa98463);
  rabbitSit.position.set(-16.75, 0.02, 17.9);
  rabbitSit.rotation.y = 1.0;
  rabbitSit.scale.setScalar(1.05);
  group.add(rabbitSit);

  /* --------------------------------- bird feeder --------------------------------- */
  const feederPivot = new THREE.Group();
  feederPivot.position.set(-6.2, 2.28, 13.2);
  {
    const postParts = [];
    addPart(postParts, new THREE.CylinderGeometry(0.035, 0.05, 2.3, 6), -6.5, 1.15, 13.2);
    addPart(postParts, new THREE.CylinderGeometry(0.02, 0.02, 0.4, 4), -6.32, 2.3, 13.2, 0, 0, Math.PI / 2);
    addPart(postParts, new THREE.ConeGeometry(0.07, 0.1, 5), -6.5, 2.36, 13.2);
    group.add(buildMerged(postParts, new THREE.MeshStandardMaterial({ color: 0x4d4a44, metalness: 0.5, roughness: 0.55 })));
    const feederWood = [];
    const feederSeed = [];
    addPart(feederWood, new THREE.CylinderGeometry(0.008, 0.008, 0.22, 4), 0, -0.11, 0);
    addPart(feederWood, new THREE.CylinderGeometry(0.16, 0.13, 0.24, 8), 0, -0.32, 0);
    addPart(feederWood, new THREE.ConeGeometry(0.21, 0.12, 8), 0, -0.18, 0);
    addPart(feederWood, BOX, 0, -0.32, 0.22, 0, 0, 0, 0.18, 0.03, 0.12);
    addPart(feederSeed, new THREE.CylinderGeometry(0.135, 0.135, 0.03, 8), 0, -0.23, 0);
    feederPivot.add(buildMerged(feederWood, plankMat));
    feederPivot.add(buildMerged(feederSeed, new THREE.MeshStandardMaterial({ color: 0x8a6b3a, roughness: 1 })));
  }
  group.add(feederPivot);

  /* --------------------------------- garden arch --------------------------------- */
  const archBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe6b8,
    emissive: 0xffab4d,
    emissiveIntensity: 0.4,
    roughness: 0.4,
  });
  const archLanternMat = new THREE.MeshStandardMaterial({
    color: 0xffdca6,
    emissive: 0xffa845,
    emissiveIntensity: 0.5,
    roughness: 0.5,
  });
  let archGlow = null;
  let archLanternPivot = null;
  const arch = new THREE.Group();
  arch.position.set(0, 0, 12.6);
  {
    const woodParts = [];
    for (const sx of [-1.02, 1.02]) {
      addPart(woodParts, new THREE.CylinderGeometry(0.065, 0.085, 1.45, 6), sx, 0.72, 0);
      addPart(woodParts, BOX, sx * 0.86, 0.32, 0, 0, 0, 0.52, 0.05, 0.34, 0.05);
      addPart(woodParts, BOX, sx * 0.86, 1.02, 0, 0, 0, -0.52, 0.05, 0.34, 0.05);
    }
    addPart(woodParts, new THREE.TorusGeometry(1.02, 0.05, 5, 18, Math.PI), 0, 1.45, 0);
    arch.add(buildMerged(woodParts, darkWood));

    const vineCount = 46;
    const vineMesh = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(0.12, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }),
      vineCount
    );
    for (let i = 0; i < vineCount; i++) {
      let vx;
      let vy;
      if (i < 16) {
        vx = -1.02 + rng.range(-0.14, 0.14);
        vy = 0.18 + (i / 16) * 1.3;
      } else if (i < 32) {
        vx = 1.02 + rng.range(-0.14, 0.14);
        vy = 0.18 + ((i - 16) / 16) * 1.3;
      } else {
        const a = Math.PI * (0.1 + ((i - 32) / 14) * 0.8);
        vx = Math.cos(a) * 1.02 + rng.range(-0.1, 0.1);
        vy = 1.45 + Math.sin(a) * 1.02 + rng.range(-0.08, 0.08);
      }
      dummy.position.set(vx, vy, rng.range(-0.12, 0.12));
      dummy.rotation.set(rng.range(0, 3), rng.range(0, 3), 0);
      const vs = rng.range(0.6, 1.25);
      dummy.scale.set(vs, vs * 0.8, vs);
      dummy.updateMatrix();
      vineMesh.setMatrixAt(i, dummy.matrix);
      color.setHex(rng.chance(0.16) ? rng.pick([0xf0d06a, 0xe08fb0, 0xf2a6c4]) : rng.pick([0x5b8f3f, 0x6ca24a, 0x4f7f38, 0x79ad55]));
      vineMesh.setColorAt(i, color);
    }
    arch.add(vineMesh);

    const archBulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 5, 4), archBulbMat, 9);
    for (let i = 0; i < 9; i++) {
      const a = (Math.PI * (i + 0.5)) / 9;
      dummy.position.set(Math.cos(a) * 1.02, 1.45 + Math.sin(a) * 1.02 - 0.07, 0.02);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      archBulbs.setMatrixAt(i, dummy.matrix);
    }
    arch.add(archBulbs);

    archLanternPivot = new THREE.Group();
    archLanternPivot.position.set(0, 2.36, 0);
    const stringParts = [];
    addPart(stringParts, new THREE.CylinderGeometry(0.01, 0.01, 0.2, 4), 0, -0.1, 0);
    archLanternPivot.add(buildMerged(stringParts, darkWood));
    const archLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.16, 6), archLanternMat);
    archLantern.position.y = -0.3;
    archLanternPivot.add(archLantern);
    const archLanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.07, 6), darkWood);
    archLanternCap.position.y = -0.2;
    archLanternPivot.add(archLanternCap);
    archGlow = createGlowSprite({ scale: 2.1, color: 0xffc46b, opacity: 0 });
    archGlow.position.y = -0.3;
    archLanternPivot.add(archGlow);
    arch.add(archLanternPivot);
  }
  group.add(arch);

  /* ---------------------------------- bicycle ---------------------------------- */
  const bicycle = new THREE.Group();
  bicycle.position.set(10.6, 0.02, 20.6);
  bicycle.rotation.x = 0.1;
  {
    const metalParts = [];
    const wheelTorus = new THREE.TorusGeometry(0.32, 0.032, 5, 12);
    for (const wx of [-0.52, 0.52]) {
      addPart(metalParts, wheelTorus, wx, 0.34, 0);
      for (let s = 0; s < 3; s++) {
        addPart(metalParts, new THREE.CylinderGeometry(0.008, 0.008, 0.6, 3), wx, 0.34, 0, 0, 0, (s / 3) * Math.PI);
      }
    }
    addPart(metalParts, new THREE.CylinderGeometry(0.022, 0.022, 0.92, 4), -0.08, 0.52, 0, 0, 0, 1.04);
    addPart(metalParts, new THREE.CylinderGeometry(0.022, 0.022, 0.72, 4), 0.28, 0.56, 0, 0, 0, 0.6);
    addPart(metalParts, new THREE.CylinderGeometry(0.02, 0.02, 0.78, 4), 0.16, 0.56, 0, 0, 0, -0.56);
    addPart(metalParts, new THREE.CylinderGeometry(0.018, 0.018, 0.55, 4), -0.52, 0.66, 0, 0, 0, 0.2);
    addPart(metalParts, new THREE.CylinderGeometry(0.016, 0.016, 0.28, 4), 0.48, 0.88, 0, Math.PI / 2, 0, 0);
    addPart(metalParts, new THREE.CylinderGeometry(0.016, 0.016, 0.24, 4), 0.46, 0.78, 0, 0, 0, 0.12);
    bicycle.add(buildMerged(metalParts, new THREE.MeshStandardMaterial({ color: 0x3f464b, metalness: 0.55, roughness: 0.5 })));

    const saddleParts = [];
    addPart(saddleParts, BOX, -0.44, 0.86, 0, 0, 0, 0.08, 0.28, 0.06, 0.15);
    addPart(saddleParts, new THREE.CylinderGeometry(0.014, 0.014, 0.22, 4), 0.48, 0.88, 0, Math.PI / 2, 0, 0);
    bicycle.add(buildMerged(saddleParts, new THREE.MeshStandardMaterial({ color: 0x6b4630, roughness: 0.8 })));

    const basketParts = [];
    addPart(basketParts, new THREE.CylinderGeometry(0.19, 0.15, 0.2, 8), 0.56, 1.0, 0);
    addPart(basketParts, new THREE.TorusGeometry(0.19, 0.016, 4, 10, Math.PI), 0.56, 1.08, 0);
    bicycle.add(buildMerged(basketParts, wickerMat));

    const bloomParts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      addPart(bloomParts, new THREE.IcosahedronGeometry(0.06, 0), 0.56 + Math.cos(a) * 0.1, 1.1 + (i % 2) * 0.04, Math.sin(a) * 0.1);
    }
    addPart(bloomParts, new THREE.IcosahedronGeometry(0.1, 0), 0.56, 1.15, 0);
    bicycle.add(buildMerged(bloomParts, new THREE.MeshStandardMaterial({ color: 0x87b665, roughness: 0.9, flatShading: true })));
  }
  group.add(bicycle);

  /* ------------------------------- porch rugs ------------------------------- */
  {
    const rugTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
      ctx.fillStyle = '#a9513d';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = i % 2 ? '#d9b878' : '#8e4433';
        ctx.fillRect(0, i * 18 + 3, w, 9);
      }
      ctx.fillStyle = 'rgba(244, 228, 194, 0.85)';
      for (let x = 6; x < w; x += 22) ctx.fillRect(x, 0, 3, h);
      ctx.fillStyle = 'rgba(58, 28, 18, 0.16)';
      for (let x = 0; x < w; x += 4) ctx.fillRect(x, 0, 1, h);
    });
    const rugParts = [];
    addPart(rugParts, new THREE.PlaneGeometry(2.45, 1.5), 0.15, 0.757, 7.0, -Math.PI / 2, 0, 0);
    addPart(rugParts, new THREE.PlaneGeometry(1.05, 0.62), 0, 0.758, 5.99, -Math.PI / 2, 0, 0);
    group.add(buildMerged(rugParts, new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95 })));
  }

  // boots by the door, cat bowls, laundry basket
  {
    const bootParts = [];
    for (const bx of [1.02, 1.22]) {
      addPart(bootParts, BOX, bx, 0.8, 5.76, 0, 0.2, 0, 0.14, 0.1, 0.3);
      addPart(bootParts, BOX, bx, 0.9, 5.66, 0, 0.2, 0, 0.12, 0.16, 0.13);
    }
    group.add(buildMerged(bootParts, new THREE.MeshStandardMaterial({ color: 0x4a3324, roughness: 0.85 })));

    const bowlParts = [];
    for (const [bx, bz] of [[-2.15, 9.4], [-2.55, 9.25]]) {
      addPart(bowlParts, new THREE.CylinderGeometry(0.16, 0.11, 0.1, 10), bx, 0.08, bz);
    }
    group.add(buildMerged(bowlParts, new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.5 })));
    const kibbleParts = [];
    addPart(kibbleParts, SPH, -2.55, 0.11, 9.25, 0, 0, 0, 0.1, 0.03, 0.1);
    group.add(buildMerged(kibbleParts, new THREE.MeshStandardMaterial({ color: 0x6a4a2a, roughness: 1 })));

    const laundry = [];
    addPart(laundry, new THREE.CylinderGeometry(0.38, 0.32, 0.5, 10), 7.4, 0.27, 21.6);
    addPart(laundry, new THREE.TorusGeometry(0.38, 0.03, 4, 12), 7.4, 0.52, 21.6, Math.PI / 2, 0, 0);
    group.add(buildMerged(laundry, wickerMat));
    const clothesPile = [];
    for (let i = 0; i < 3; i++) {
      addPart(clothesPile, BOX, 7.32 + i * 0.09, 0.56 + (i % 2) * 0.05, 21.48 + i * 0.07, 0, 0.4 * i, 0, 0.26, 0.07, 0.2);
    }
    group.add(buildMerged(clothesPile, new THREE.MeshStandardMaterial({ color: 0xdcd6c4, roughness: 0.95 })));
  }

  // herb pots lined up beside the steps
  const herbSpots = [[-3.0, 9.55, 0.95], [-3.6, 8.95, 1.15], [-4.18, 8.4, 0.85]];
  {
    const pots = [];
    for (const [hx, hz, hs] of herbSpots) addPart(pots, new THREE.CylinderGeometry(0.15 * hs, 0.11 * hs, 0.28 * hs, 9), hx, 0.14 * hs, hz);
    group.add(buildMerged(pots, terraMat));
    const herbMesh = new THREE.InstancedMesh(
      new THREE.IcosahedronGeometry(0.11, 0),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }),
      herbSpots.length * 5
    );
    let hi = 0;
    for (const [hx, hz, hs] of herbSpots) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + hx;
        dummy.position.set(hx + Math.cos(a) * 0.1, 0.3 * hs + (i % 2) * 0.05, hz + Math.sin(a) * 0.1);
        dummy.rotation.set(0, a, 0);
        const s = 0.8 + (i % 3) * 0.15;
        dummy.scale.set(s, s * 0.75, s);
        dummy.updateMatrix();
        herbMesh.setMatrixAt(hi, dummy.matrix);
        color.setHex(rng.pick([0x5f9a45, 0x7bb35c, 0x4c7c3a, 0x8fbf6a]));
        herbMesh.setColorAt(hi, color);
        hi++;
      }
    }
    group.add(herbMesh);
  }

  // garden tools leaning by the left bed
  {
    const toolWood = [];
    const toolMetal = [];
    addPart(toolWood, new THREE.CylinderGeometry(0.025, 0.03, 1.25, 5), -8.62, 0.62, 6.15, 0.3, 0, 0.24);
    addPart(toolMetal, BOX, -8.74, 0.16, 6.28, 0.3, 0, 0.24, 0.22, 0.26, 0.03);
    addPart(toolWood, new THREE.CylinderGeometry(0.018, 0.022, 0.62, 5), -8.3, 0.3, 6.4, 0.3, 0, -0.2);
    addPart(toolMetal, BOX, -8.16, 0.1, 6.46, 0.3, 0, -0.2, 0.12, 0.16, 0.02);
    group.add(buildMerged(toolWood, darkWood));
    group.add(buildMerged(toolMetal, metalMat));
  }

  /* ------------------------------ gardener watering ------------------------------ */
  const gardener = createPerson({
    shirt: 0xc8743c,
    pants: 0x3f5a44,
    skin: 0xe0b18a,
    hair: 0x3a2a1c,
    scale: 0.98,
    facing: -2.5,
  });
  gardener.position.set(-9.7, 0.04, 7.0);
  group.add(gardener);
  {
    const strawMat = new THREE.MeshStandardMaterial({ color: 0xd7b26a, roughness: 0.95, flatShading: true });
    const hatParts = [];
    addPart(hatParts, new THREE.CylinderGeometry(0.32, 0.34, 0.03, 12), 0, 0.02, 0);
    addPart(hatParts, new THREE.CylinderGeometry(0.13, 0.16, 0.14, 10), 0, 0.1, 0);
    const hat = buildMerged(hatParts, strawMat);
    hat.position.set(0, 1.84, 0);
    hat.rotation.x = -0.08;
    gardener.userData.parts.body.add(hat);

    const canParts = [];
    addPart(canParts, new THREE.CylinderGeometry(0.12, 0.14, 0.22, 10), 0, -0.1, 0);
    addPart(canParts, new THREE.CylinderGeometry(0.03, 0.035, 0.34, 6), 0.13, -0.03, 0.02, 0, 0, -0.9);
    addPart(canParts, new THREE.TorusGeometry(0.1, 0.018, 4, 8, Math.PI), -0.12, 0, 0, 0, 0, 0);
    addPart(canParts, new THREE.CylinderGeometry(0.1, 0.1, 0.02, 8), 0, 0, 0);
    const canPivot = new THREE.Group();
    canPivot.position.set(0.02, -0.64, 0.02);
    canPivot.rotation.set(0.2, 0, -0.35);
    canPivot.add(buildMerged(canParts, metalMat));
    gardener.userData.parts.rightArm.add(canPivot);
  }
  const waterDrops = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.028, 5, 4),
    new THREE.MeshStandardMaterial({ color: 0xbfe3f2, transparent: true, opacity: 0.72, roughness: 0.25, metalness: 0.1 }),
    10
  );
  waterDrops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  gardener.add(waterDrops);

  /* ------------------------------ porch coffee break ------------------------------ */
  const sitter = createPerson({
    shirt: 0x4f7fa8,
    pants: 0x3b3f46,
    skin: 0xd9a06b,
    hair: 0x2a1c14,
    scale: 0.96,
    facing: 0,
  });
  sitter.position.set(2.52, -0.1, 6.94);
  group.add(sitter);
  {
    const mugParts = [];
    addPart(mugParts, new THREE.CylinderGeometry(0.055, 0.048, 0.1, 8), 0, -0.1, 0.02);
    addPart(mugParts, new THREE.TorusGeometry(0.04, 0.012, 4, 8, Math.PI), 0.06, -0.1, 0.02, 0, 0, -Math.PI / 2);
    const mugPivot = new THREE.Group();
    mugPivot.position.set(0, -0.64, 0);
    mugPivot.add(buildMerged(mugParts, new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.4 })));
    sitter.userData.parts.leftArm.add(mugPivot);
  }

  /* -------------------------------- butterflies -------------------------------- */
  const flyers = [
    { cx: -11.4, cz: 14.4, r: 1.7, h: 1.75, phase: 0.0, speed: 0.55, s: 1.0 },
    { cx: -10.4, cz: 15.8, r: 1.3, h: 2.15, phase: 2.1, speed: 0.7, s: 0.85 },
    { cx: 11.4, cz: 14.4, r: 1.7, h: 1.8, phase: 1.2, speed: 0.6, s: 1.0 },
    { cx: 12.2, cz: 13.0, r: 1.2, h: 2.2, phase: 3.4, speed: 0.75, s: 0.9 },
    { cx: -11.6, cz: 3.4, r: 1.4, h: 1.6, phase: 4.6, speed: 0.5, s: 0.95 },
    { cx: -9.8, cz: 14.2, r: 1.4, h: 1.9, phase: 5.4, speed: 0.65, s: 1.0 },
  ];
  const wingGeo = new THREE.PlaneGeometry(0.16, 0.13);
  wingGeo.rotateX(-Math.PI / 2);
  wingGeo.translate(0.08, 0, 0);
  const butterflyWings = new THREE.InstancedMesh(
    wingGeo,
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: THREE.DoubleSide, flatShading: true }),
    flyers.length * 2
  );
  butterflyWings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const butterflyBodies = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 5, 4),
    new THREE.MeshStandardMaterial({ color: 0x2b241d, roughness: 0.8 }),
    flyers.length
  );
  butterflyBodies.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const wingColors = [0xffc857, 0xff8fb1, 0x8fd3ff, 0xffe08a, 0xd6a0ff, 0xffab6b];
  flyers.forEach((f, i) => {
    color.setHex(wingColors[i % wingColors.length]);
    butterflyWings.setColorAt(i * 2, color);
    butterflyWings.setColorAt(i * 2 + 1, color);
  });
  group.add(butterflyWings, butterflyBodies);

  setShadows(group, true, true);
  // flower instances should not cast shadows (cheap)
  flowers.castShadow = false;
  stems.castShadow = false;
  clothMesh.castShadow = true;
  cabbages.castShadow = false;
  carrotLeaves.castShadow = false;
  ridges.castShadow = false;
  bulbs.castShadow = false;
  bees.castShadow = false;

  // small props stay out of the shadow pass; only the hero pieces still cast
  const castKeep = new Set([coop, gardener]);
  for (let i = livingStart; i < group.children.length; i++) {
    const child = group.children[i];
    if (castKeep.has(child)) continue;
    child.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  }
  coop.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  coop.userData.pivot.traverse((m) => { if (m.isMesh) m.castShadow = false; });
  butterflyWings.castShadow = false;
  butterflyBodies.castShadow = false;
  waterDrops.castShadow = false;

  function update(time, dt, night) {
    smoke.update(dt);

    const warm = 0.2 + night * 2.4;
    glassWarm.emissiveIntensity = warm;
    glassCool.emissiveIntensity = 0.12 + night * 1.4;
    lanternMat.emissiveIntensity = 0.9 + night * 2.2 + Math.sin(time * 8) * 0.08;
    lampGlassMat.emissiveIntensity = 0.7 + night * 2.0;
    for (let i = 0; i < lanternGlows.length; i++) {
      lanternGlows[i].material.opacity = night * (0.72 + Math.sin(time * 7.3 + i * 2.1) * 0.05);
    }
    for (let i = 0; i < gardenGlows.length; i++) {
      gardenGlows[i].material.opacity = night * (0.58 + Math.sin(time * 5.1 + i * 3.2) * 0.05);
    }

    porchLight.intensity = 3 + night * 16;
    interiorLight.intensity = 4 + night * 20;

    // laundry swaying on the line (each piece on its own rhythm)
    cloths.forEach((c, i) => {
      ropePoint(c.t, clothPos);
      const sway = Math.sin(time * 1.5 + c.phase) * 0.1 + Math.sin(time * 0.37 + c.phase * 0.5) * 0.05;
      clothDummy.position.set(clothPos.x, clothPos.y - 0.02, clothPos.z);
      clothDummy.rotation.set(sway, Math.sin(time * 0.8 + c.phase) * 0.06, Math.sin(time * 2.1 + c.phase) * 0.03);
      clothDummy.scale.set(c.w, c.h, 1);
      clothDummy.updateMatrix();
      clothMesh.setMatrixAt(i, clothDummy.matrix);
    });
    clothMesh.instanceMatrix.needsUpdate = true;

    // rocking chair
    rocker.rotation.x = Math.sin(time * 1.35) * 0.055;

    // door wind chime
    chime.rotation.z = Math.sin(time * 0.95 + 0.4) * 0.1;
    chime.rotation.x = Math.sin(time * 0.62) * 0.06;

    // porch lanterns swing on their wires
    lanternPivots.forEach((p, i) => {
      p.rotation.z = Math.sin(time * 0.85 + i * 1.9) * 0.05;
      p.rotation.x = Math.sin(time * 0.61 + i * 0.8) * 0.045;
    });

    // cat tail
    const catTail = cat.userData.tail;
    catTail.rotation.y = Math.sin(time * 0.85) * 0.42;
    catTail.rotation.z = Math.sin(time * 1.23) * 0.12;

    // chickens peek / scratch / look around
    updateChickens(time);

    // bees circling the hive
    for (let i = 0; i < beeCount; i++) {
      const a = time * 1.5 + i * 0.86;
      const r = 0.45 + (i % 3) * 0.26;
      beePositions[i * 3] = hiveCenter.x + Math.cos(a) * r;
      beePositions[i * 3 + 1] = hiveCenter.y + 0.5 + Math.sin(time * 1.9 + i * 0.9) * 0.32;
      beePositions[i * 3 + 2] = hiveCenter.z + Math.sin(a) * r;
    }
    beeGeo.attributes.position.needsUpdate = true;

    // coop lantern + arch fairy lights, linked to night
    coop.userData.pivot.rotation.z = Math.sin(time * 1.05 + 2.2) * 0.07;
    coopLanternMat.emissiveIntensity = 0.45 + night * 2.3;
    if (coopGlow) coopGlow.material.opacity = night * 0.62;
    archLanternMat.emissiveIntensity = 0.4 + night * 2.1;
    archBulbMat.emissiveIntensity = 0.3 + night * 2.5 + Math.sin(time * 2.1 + 1.3) * 0.06;
    if (archGlow) archGlow.material.opacity = night * 0.5;
    if (archLanternPivot) {
      archLanternPivot.rotation.z = Math.sin(time * 1.2 + 0.6) * 0.08;
      archLanternPivot.rotation.x = Math.sin(time * 0.7 + 1.1) * 0.05;
    }

    // bird feeder and sleeping cat breathe with the breeze
    feederPivot.rotation.z = Math.sin(time * 0.8 + 0.4) * 0.13;
    feederPivot.rotation.x = Math.sin(time * 0.55) * 0.07;
    cat.scale.y = 1 + Math.sin(time * 0.9) * 0.012;

    // rabbit hops a little arc, then rests
    const hopCycle = ((((time + 2.1) % 9.5) + 9.5) % 9.5) / 9.5;
    if (hopCycle < 0.62) {
      const k = hopCycle / 0.62;
      const a = -0.4 + k * 2.0;
      rabbitHop.position.set(
        -15.3 + Math.cos(a) * 0.72,
        0.02 + Math.abs(Math.sin(k * Math.PI * 7)) * 0.14,
        18.6 + Math.sin(a) * 0.85
      );
      rabbitHop.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a));
    } else {
      rabbitHop.position.y = 0.02;
      rabbitHop.rotation.y += Math.sin(time * 0.7) * 0.002;
    }
    rabbitSit.scale.set(1.05, 1.05 + Math.sin(time * 1.6 + 1.2) * 0.012, 1.05);

    // gardener pouring water over the flower bed
    idlePerson(gardener, time);
    gardener.userData.parts.body.rotation.x = 0.06;
    const gRight = gardener.userData.parts.rightArm;
    gRight.rotation.x = -0.95 + Math.sin(time * 1.15) * 0.05;
    gRight.rotation.z = -0.16;
    const gLeft = gardener.userData.parts.leftArm;
    gLeft.rotation.x = 0.16 + Math.sin(time * 0.9) * 0.03;
    for (let i = 0; i < 10; i++) {
      const f = (time * 1.3 + i / 10) % 1;
      dummy.position.set(0.5 + f * 0.18, 0.98 - f * 0.92, 0.62 + f * 0.3);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(0.55 + f * 0.7);
      dummy.updateMatrix();
      waterDrops.setMatrixAt(i, dummy.matrix);
    }
    waterDrops.instanceMatrix.needsUpdate = true;

    // someone taking a coffee break on the porch bench
    idlePerson(sitter, time);
    const sParts = sitter.userData.parts;
    sParts.leftLeg.rotation.x = -1.34;
    sParts.rightLeg.rotation.x = -1.38;
    sParts.leftArm.rotation.x = -0.58 + Math.sin(time * 0.9) * 0.02;
    sParts.leftArm.rotation.z = 0.12;
    sParts.rightArm.rotation.x = -0.26;
    sParts.rightArm.rotation.z = -0.1;

    // butterflies drifting over the flower beds
    flyers.forEach((f, i) => {
      const ang = time * f.speed + f.phase;
      const px = f.cx + Math.cos(ang) * f.r;
      const pz = f.cz + Math.sin(ang) * f.r * 0.8;
      const py = f.h + Math.sin(time * 1.7 + f.phase) * 0.22;
      const heading = Math.atan2(-Math.sin(ang), Math.cos(ang) * 0.8);
      const flap = Math.sin(time * 19 + f.phase) * 0.95;
      dummy.position.set(px, py, pz);
      dummy.rotation.set(0, heading, 0);
      dummy.scale.set(0.02 * f.s, 0.026 * f.s, 0.1 * f.s);
      dummy.updateMatrix();
      butterflyBodies.setMatrixAt(i, dummy.matrix);
      for (const side of [1, -1]) {
        dummy.position.set(px, py, pz);
        dummy.rotation.set(0, heading, flap * side);
        dummy.scale.set(side * f.s, f.s, f.s);
        dummy.updateMatrix();
        butterflyWings.setMatrixAt(i * 2 + (side > 0 ? 0 : 1), dummy.matrix);
      }
    });
    butterflyBodies.instanceMatrix.needsUpdate = true;
    butterflyWings.instanceMatrix.needsUpdate = true;

    // warm string lights between the two trees
    bulbMat.emissiveIntensity = 0.35 + night * 3.1 + Math.sin(time * 2.4) * 0.05;
    for (const glow of bulbGlows) glow.material.opacity = night * 0.55;
  }

  return { group, update };
}
