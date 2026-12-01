import * as THREE from 'three';
import { createGlowSprite } from './effects.js';
import { BRIDGE, RIVER, bridgeHeightAt } from './environment.js';
import { createRng, curveFromPoints, ribbonGeometry, lerp } from './utils.js';
import { woodTexture, soilTexture } from './textures.js';

const waterVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  void main() {
    vec3 p = position;
    float a = sin(p.x * 0.13 + p.z * 0.21 + uTime * 0.8) * 0.008;
    float b = sin(p.x * 0.31 - p.z * 0.17 - uTime * 1.1) * 0.005;
    p.y += a + b;
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const waterFragment = /* glsl */ `
  uniform float uTime;
  uniform float uNight;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec2 uBridgePos;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.55;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 3; i++) {
      s += a * vnoise(p);
      p = m * p;
      a *= 0.5;
    }
    return s;
  }
  float riverCenterZ(float x) {
    return 32.0 + 10.0 * sin(x * 0.012) + 3.0 * sin(x * 0.03);
  }
  // 沿 +x 方向缓慢流动的多层噪声高度场（低频为主，避免碎斑）
  float waterField(vec2 p, float t) {
    vec2 flow = vec2(p.x - t * 0.35, p.y * 1.1);
    vec2 warp = vec2(
      fbm(flow * 0.035 + vec2(0.0, t * 0.015)),
      fbm(flow * 0.035 + vec2(5.3, t * -0.012))
    );
    vec2 q = flow + (warp - 0.32) * 3.2;
    return fbm(q * vec2(0.11, 0.24));
  }

  void main() {
    float t = uTime;
    float cx = riverCenterZ(vWorldPos.x);
    float dz = abs(vWorldPos.z - cx);
    float shore = smoothstep(2.0, 7.4, dz);
    float midDeep = 1.0 - smoothstep(1.4, 7.0, dz);

    float h0 = waterField(vWorldPos.xz, t);
    float hx = waterField(vWorldPos.xz + vec2(0.42, 0.0), t);
    float hz = waterField(vWorldPos.xz + vec2(0.0, 0.42), t);
    float sx = (hx - h0) / 0.42;
    float sz = (hz - h0) / 0.42;
    float r1 = vnoise(vec2(vWorldPos.x * 1.6 - t * 0.8, vWorldPos.z * 1.05 + t * 0.3));
    float r2 = vnoise(vec2(vWorldPos.x * 2.4 + 7.0 - t * 1.1, vWorldPos.z * 1.7 - t * 0.45));
    sx += (r1 - 0.5) * 0.05;
    sz += (r2 - 0.5) * 0.05;
    vec3 n = normalize(vec3(-sx * 1.5, 1.0, -sz * 1.5));

    vec3 deepDay = vec3(0.008, 0.042, 0.105);
    vec3 shallowDay = vec3(0.045, 0.215, 0.19);
    vec3 deep = mix(deepDay, vec3(0.004, 0.012, 0.032), uNight);
    vec3 shallow = mix(shallowDay, vec3(0.012, 0.038, 0.05), uNight);
    vec3 base = mix(shallow, deep, smoothstep(0.0, 0.92, midDeep + (h0 - 0.5) * 0.22));

    float bridgeShadow = exp(-pow((vWorldPos.x - uBridgePos.x) / 5.5, 2.0) - pow((vWorldPos.z - uBridgePos.y) / 9.0, 2.0));
    base *= 1.0 - bridgeShadow * mix(0.32, 0.12, uNight);

    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fres = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 3.2);
    vec3 skyTint = uSkyColor * mix(1.0, 0.55, uNight);
    vec3 col = mix(base, skyTint, clamp(fres * 0.5 + 0.05, 0.0, 0.6));

    vec3 refl = reflect(-uSunDir, n);
    float spec = pow(max(dot(refl, viewDir), 0.0), 85.0);
    col += uSunColor * spec * (1.0 - uNight * 0.86) * 1.7;

    // 沿水流的细长高光带（噪声切碎成断续光斑，避免规则条纹）
    float bandCenter = cx + 2.3 * sin(vWorldPos.x * 0.032 + 0.9) + 0.9 * sin(vWorldPos.x * 0.087);
    float bandD = (vWorldPos.z - bandCenter) * 1.05;
    float breakup = fbm(vec2(vWorldPos.x * 0.075 - t * 0.05, bandD * 1.1 + 3.0));
    float band = exp(-bandD * bandD * 3.0) * smoothstep(0.44, 0.8, breakup);
    band *= smoothstep(0.34, 0.72, vnoise(vec2(vWorldPos.x * 0.26 - t * 0.13, bandD * 3.0)));
    vec3 bandCol = mix(uSunColor, vec3(0.7, 0.82, 1.0), uNight);
    col += bandCol * band * mix(0.17, 0.055, uNight);

    float sparkNoise = vnoise(vec2(vWorldPos.x * 3.1 - t * 0.75, vWorldPos.z * 2.7 + t * 0.4));
    float sparkle = smoothstep(0.9, 1.0, sparkNoise) * smoothstep(0.15, 0.75, fres + 0.2);
    col += mix(vec3(0.85, 0.95, 1.0), uSunColor, 0.4) * sparkle * mix(0.13, 0.07, uNight);

    // 岸边泡沫带：宽度与透明度随时间起伏
    float width = 0.6 + 0.6 * fbm(vec2(vWorldPos.x * 0.11 - t * 0.06, 2.4));
    float edge = 7.5;
    float foamMask = smoothstep(edge - width, edge - 0.02, dz);
    float lace = smoothstep(0.32, 0.8, fbm(vec2(vWorldPos.x * 0.5 - t * 0.32, dz * 2.2)));
    float pulse = 0.55 + 0.45 * sin(t * 0.85 + vWorldPos.x * 0.055);
    float foam = foamMask * (0.4 + 0.6 * lace) * (0.5 + 0.5 * pulse);
    col = mix(col, vec3(0.83, 0.94, 0.94), clamp(foam * 0.7, 0.0, 0.8));

    // 夜间桥上灯笼在水面的暖色反光
    float lantern = exp(-pow((vWorldPos.x - uBridgePos.x) / 4.5, 2.0)) * exp(-pow((vWorldPos.z - uBridgePos.y) / 8.0, 2.0));
    float flicker = 0.68 + 0.32 * vnoise(vec2(t * 1.5, vWorldPos.x * 0.5));
    col += vec3(1.0, 0.56, 0.24) * lantern * uNight * flicker * (0.16 + 0.3 * lace);

    // Match the scene's exponential fog so the distant river blends into the valley.
    float fogDepth = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(fogDepth * uFogDensity, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    float alpha = mix(0.58, 0.72, shore) + fres * 0.16 + foam * 0.25;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const riverPoint = new THREE.Vector3();
const riverTangent = new THREE.Vector3();

function angleDelta(a, b) {
  let d = ((b - a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
  return d;
}

function dampAngle(a, b, lambda, dt) {
  return a + angleDelta(a, b) * (1 - Math.exp(-lambda * dt));
}

function createFish(color, rng) {
  const fish = new THREE.Group();
  fish.rotation.order = 'YXZ';
  const bodyMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.45,
    metalness: 0.15,
    emissive: color,
    emissiveIntensity: 0.14,
  });
  const finMat = new THREE.MeshStandardMaterial({
    color: color,
    roughness: 0.6,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });

  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 9), bodyMat);
  body.scale.set(0.16, 0.135, 0.42);
  fish.add(body);

  const patchMat = new THREE.MeshStandardMaterial({ color: rng.pick([0xf2f2ec, 0xff8a3c, 0x2b2620]), roughness: 0.5 });
  const patch = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), patchMat);
  patch.scale.set(0.13, 0.08, 0.18);
  patch.position.set(0, 0.09, 0.06);
  fish.add(patch);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0, -0.42);
  const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), finMat);
  tail.position.z = -0.1;
  tail.rotation.y = Math.PI / 2;
  tailPivot.add(tail);
  fish.add(tailPivot);

  const dorsal = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.16), finMat);
  dorsal.position.set(0, 0.15, 0.02);
  dorsal.rotation.x = -Math.PI / 2;
  fish.add(dorsal);

  const fins = [];
  for (const side of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.12), finMat);
    fin.position.set(side * 0.14, -0.02, 0.14);
    fin.rotation.y = side * 0.7;
    fin.userData.baseY = side * 0.7;
    fin.userData.side = side;
    fish.add(fin);
    fins.push(fin);
  }

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 5), new THREE.MeshStandardMaterial({ color: 0x111111 }));
    eye.position.set(side * 0.1, 0.03, 0.34);
    fish.add(eye);
  }

  fish.userData.tail = tailPivot;
  fish.userData.fins = fins;
  fish.scale.setScalar(1.05 + rng.range(0, 0.75));
  return fish;
}

function createDuck(rng, { color, scale = 1 } = {}) {
  const duck = new THREE.Group();
  duck.rotation.order = 'YXZ';
  const bodyMat = new THREE.MeshStandardMaterial({
    color: color ?? rng.pick([0xd9c9a8, 0xbfa87e, 0xe6ddc6]),
    roughness: 0.8,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), bodyMat);
  body.scale.set(0.34, 0.24, 0.5);
  body.position.y = 0.18;
  duck.add(body);

  // 头部/颈部整体可点头、扎水
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.34, 0.22);
  duck.add(headPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.32, 8), bodyMat);
  neck.position.set(0, 0.1, 0.03);
  neck.rotation.x = 0.18;
  headPivot.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), bodyMat);
  head.position.set(0, 0.3, 0.08);
  headPivot.add(head);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.2, 6), new THREE.MeshStandardMaterial({ color: 0xd8a13c, roughness: 0.7 }));
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0.29, 0.27);
  headPivot.add(beak);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.3, 5), bodyMat);
  tail.rotation.x = -Math.PI / 2;
  tail.position.set(0, 0.24, -0.42);
  duck.add(tail);

  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x151515 });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 5), eyeMat);
    eye.position.set(side * 0.12, 0.33, 0.16);
    headPivot.add(eye);
  }
  duck.traverse((m) => { if (m.isMesh) m.castShadow = true; });
  duck.userData.headPivot = headPivot;
  duck.scale.setScalar(scale);
  return duck;
}

export function createRiver() {
  const group = new THREE.Group();
  const rng = createRng(20261201);

  /* ------------------------------ river geometry ------------------------------ */
  const riverPoints = [];
  for (let x = -300; x <= 300; x += 25) riverPoints.push([x, RIVER.centerZ(x)]);
  const riverCurve = curveFromPoints(riverPoints, false, 0.4);

  const bed = new THREE.Mesh(
    ribbonGeometry(riverCurve, 23, { y: -1.08, segments: 220 }),
    new THREE.MeshStandardMaterial({ map: soilTexture(), color: 0x34483a, roughness: 1, side: THREE.DoubleSide })
  );
  bed.receiveShadow = true;
  group.add(bed);

  const banks = new THREE.Group();
  const bankMat = new THREE.MeshStandardMaterial({ color: 0xb7a077, roughness: 1, side: THREE.DoubleSide });
  const makeOffsetCurve = (distance) => {
    const points = [];
    for (let i = 0; i <= 150; i++) {
      const t = i / 150;
      const p = riverCurve.getPointAt(t);
      const tan = riverCurve.getTangentAt(t);
      const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
      points.push(p.clone().addScaledVector(side, distance));
    }
    return new THREE.CatmullRomCurve3(points);
  };
  for (const side of [-1, 1]) {
    const bank = new THREE.Mesh(
      ribbonGeometry(makeOffsetCurve(side * 13.2), 9.6, { y: 0.025, segments: 200 }),
      bankMat
    );
    bank.receiveShadow = true;
    banks.add(bank);
  }
  group.add(banks);

  const waterUniforms = {
    uTime: { value: 0 },
    uNight: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.4, 0.8, 0.45).normalize() },
    uSunColor: { value: new THREE.Color(0xfff0cf) },
    uSkyColor: { value: new THREE.Color(0xbfe0f4) },
    uBridgePos: { value: new THREE.Vector2(BRIDGE.x, (BRIDGE.zStart + BRIDGE.zEnd) * 0.5) },
    uFogColor: { value: new THREE.Color(0xb9d2e2) },
    uFogDensity: { value: 0.0022 },
  };
  const water = new THREE.Mesh(
    ribbonGeometry(riverCurve, RIVER.width, { y: RIVER.waterY, segments: 240 }),
    new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      vertexShader: waterVertex,
      fragmentShader: waterFragment,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  water.renderOrder = 4;
  group.add(water);

  /* ------------------------------ rings / fx pool ------------------------------ */
  const ringGeo = new THREE.RingGeometry(0.16, 0.235, 22);
  const fxRings = [];
  let fxCursor = 0;
  for (let i = 0; i < 10; i++) {
    const material = new THREE.MeshBasicMaterial({
      color: 0xdff6ff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(ringGeo, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = 6;
    mesh.visible = false;
    group.add(mesh);
    fxRings.push({ mesh, material, alive: false, life: 0, dur: 1, growth: 2, start: 1, opacity: 0.4 });
  }

  function spawnRing(x, y, z, { start = 0.7, growth = 2.4, dur = 1.2, opacity = 0.4, color = 0xdff6ff } = {}) {
    let slot = null;
    for (let i = 0; i < fxRings.length; i++) {
      const candidate = fxRings[(fxCursor + i) % fxRings.length];
      if (!candidate.alive) {
        slot = candidate;
        fxCursor = (fxCursor + i + 1) % fxRings.length;
        break;
      }
    }
    if (!slot) {
      slot = fxRings[fxCursor];
      fxCursor = (fxCursor + 1) % fxRings.length;
    }
    slot.alive = true;
    slot.life = 0;
    slot.dur = dur;
    slot.growth = growth;
    slot.start = start;
    slot.opacity = opacity;
    slot.material.color.setHex(color);
    slot.mesh.position.set(x, y, z);
    slot.mesh.scale.setScalar(start * 0.5);
    slot.mesh.visible = true;
    slot.material.opacity = opacity;
  }

  /* ------------------------------ rocks & reeds ------------------------------ */
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6f7477, roughness: 0.95, flatShading: true });
  const rockMat2 = new THREE.MeshStandardMaterial({ color: 0x888d8e, roughness: 0.9, flatShading: true });
  for (let i = 0; i < 90; i++) {
    const x = rng.range(-260, 260);
    const side = rng.chance(0.5) ? 1 : -1;
    const offset = rng.range(7.6, 13.5) * side;
    const s = rng.range(0.28, 1.35);
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rng.chance(0.5) ? rockMat : rockMat2);
    rock.position.set(x, rng.range(-0.15, 0.35), RIVER.centerZ(x) + offset);
    rock.rotation.set(rng.range(0, Math.PI), rng.range(0, Math.PI), rng.range(0, Math.PI));
    rock.scale.y = rng.range(0.5, 1.1);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }

  const reedGeo = new THREE.ConeGeometry(0.045, 1.7, 4);
  const reedMat = new THREE.MeshStandardMaterial({ color: 0x6f8a45, roughness: 0.95, flatShading: true });
  const reeds = new THREE.InstancedMesh(reedGeo, reedMat, 450);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 450; i++) {
    const x = rng.range(-260, 260);
    const side = rng.chance(0.5) ? 1 : -1;
    const offset = rng.range(8.2, 13.2) * side;
    const h = rng.range(0.6, 1.5);
    dummy.position.set(x, 0.8 * h, RIVER.centerZ(x) + offset);
    dummy.scale.set(1, h, 1);
    dummy.rotation.set(rng.range(-0.13, 0.13), rng.range(0, Math.PI * 2), rng.range(-0.13, 0.13));
    dummy.updateMatrix();
    reeds.setMatrixAt(i, dummy.matrix);
  }
  reeds.castShadow = false;
  group.add(reeds);

  // lily pads & lotus
  const padMat = new THREE.MeshStandardMaterial({ color: 0x4c8a45, roughness: 0.8, side: THREE.DoubleSide });
  const lotusMat = new THREE.MeshStandardMaterial({ color: 0xf3a6c8, roughness: 0.65, flatShading: true });
  for (let i = 0; i < 22; i++) {
    const x = rng.range(-150, 150);
    if (Math.abs(x) < 8) continue;
    const offset = rng.range(-5.2, 5.2);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(rng.range(0.35, 0.8), 12), padMat);
    pad.rotation.x = -Math.PI / 2;
    pad.rotation.z = rng.range(0, Math.PI * 2);
    pad.position.set(x, RIVER.waterY + 0.035, RIVER.centerZ(x) + offset);
    group.add(pad);
    if (rng.chance(0.4)) {
      const lotus = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.34, 7), lotusMat);
      lotus.position.set(x, RIVER.waterY + 0.14, RIVER.centerZ(x) + offset);
      group.add(lotus);
    }
  }

  /* -------------------------------- bridge -------------------------------- */
  const bridge = new THREE.Group();
  const bridgeWood = new THREE.MeshStandardMaterial({ map: woodTexture([2, 1]), color: 0xc59b6b, roughness: 0.85 });
  const bridgeDark = new THREE.MeshStandardMaterial({ color: 0x6f5136, roughness: 0.9 });
  const railMat = new THREE.MeshStandardMaterial({ color: 0x8f6a48, roughness: 0.85 });

  const deckCount = 17;
  for (let i = 0; i < deckCount; i++) {
    const z = BRIDGE.zStart + 0.6 + (i / (deckCount - 1)) * (BRIDGE.zEnd - BRIDGE.zStart - 1.2);
    const h = bridgeHeightAt(z);
    const slope = (bridgeHeightAt(z + 0.1) - bridgeHeightAt(z - 0.1)) / 0.2;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(BRIDGE.width, 0.16, 1.34), bridgeWood);
    plank.position.set(0, h - 0.02, z);
    plank.rotation.x = -Math.atan(slope);
    plank.castShadow = true;
    plank.receiveShadow = true;
    bridge.add(plank);
  }

  for (const side of [-1, 1]) {
    const beamPoints = [];
    const railPoints = [];
    const postSpots = [];
    for (let i = 0; i <= 14; i++) {
      const z = BRIDGE.zStart + (i / 14) * (BRIDGE.zEnd - BRIDGE.zStart);
      const h = bridgeHeightAt(z);
      beamPoints.push(new THREE.Vector3(side * (BRIDGE.width / 2 - 0.12), h + 0.04, z));
      railPoints.push(new THREE.Vector3(side * (BRIDGE.width / 2 - 0.18), h + 1.12, z));
      if (i % 2 === 0) postSpots.push({ z, h });
    }
    const beamCurve = new THREE.CatmullRomCurve3(beamPoints);
    const beam = new THREE.Mesh(new THREE.TubeGeometry(beamCurve, 32, 0.17, 6, false), bridgeDark);
    beam.castShadow = true;
    bridge.add(beam);

    const railCurve = new THREE.CatmullRomCurve3(railPoints);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 32, 0.055, 5, false), railMat);
    bridge.add(rail);

    for (const spot of postSpots) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 1.12, 6), railMat);
      post.position.set(side * (BRIDGE.width / 2 - 0.18), spot.h + 0.6, spot.z);
      bridge.add(post);
    }
  }

  // lanterns at bridge ends
  const lanternGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd79a,
    emissive: 0xffb04a,
    emissiveIntensity: 1.4,
    roughness: 0.45,
  });
  const lanternGlows = [];
  for (const z of [BRIDGE.zStart - 0.2, BRIDGE.zEnd + 0.2]) {
    for (const side of [-1, 1]) {
      const h = bridgeHeightAt(z);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.8, 6), bridgeDark);
      post.position.set(side * 3.1, h + 0.75, z);
      post.castShadow = true;
      bridge.add(post);
      const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.5, 0.34), lanternGlowMat);
      lantern.position.set(side * 3.1, h + 1.85, z);
      bridge.add(lantern);
      const glow = createGlowSprite({ scale: 3.4, color: 0xffc46b, opacity: 0 });
      glow.position.set(side * 3.1, h + 1.85, z);
      group.add(glow);
      lanternGlows.push(glow);
    }
  }

  const bridgeLight = new THREE.PointLight(0xffb66a, 0, 24, 2);
  bridgeLight.position.set(0, 3.4, 32);
  group.add(bridgeLight);

  // abutments
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9b958b, roughness: 0.95 });
  for (const z of [BRIDGE.zStart - 1.4, BRIDGE.zEnd + 1.4]) {
    const abutment = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.24, 2.2), stoneMat);
    abutment.position.set(0, 0.12, z);
    abutment.receiveShadow = true;
    abutment.castShadow = true;
    bridge.add(abutment);
  }
  group.add(bridge);

  /* --------------------------------- fish --------------------------------- */
  const fishColors = [0xff7a2f, 0xf2f2ee, 0x2b2724, 0xd94b32, 0xffc453, 0xf0a0a0];
  const schoolSpecs = [
    { t: 0.495, lane: 1.2, dirSign: 1, size: 5, timer: 1.6, forced: 'leap' },
    { t: 0.53, lane: -1.6, dirSign: -1, size: 4, timer: rng.range(3.5, 6.5) },
    { t: 0.44, lane: 2.0, dirSign: 1, size: 4, timer: rng.range(4.5, 8.5) },
    { t: 0.6, lane: -0.8, dirSign: -1, size: 4, timer: rng.range(3.0, 7.0) },
    { t: 0.16, lane: 1.0, dirSign: 1, size: 5, timer: rng.range(5.0, 9.0) },
    { t: 0.75, lane: -2.0, dirSign: 1, size: 4, timer: rng.range(4.0, 8.0) },
    { t: 0.32, lane: 0.5, dirSign: -1, size: 4, timer: rng.range(5.5, 10.0) },
  ];
  const fishSchools = [];
  for (const spec of schoolSpecs) {
    const school = {
      t: spec.t,
      lane: spec.lane,
      dirSign: spec.dirSign,
      speed: rng.range(0.0038, 0.0062),
      members: [],
      eventTimer: spec.timer,
      forced: spec.forced || null,
    };
    const p0 = riverCurve.getPointAt(spec.t);
    const tan0 = riverCurve.getTangentAt(spec.t);
    const side0 = new THREE.Vector3(-tan0.z, 0, tan0.x).normalize();
    for (let i = 0; i < spec.size; i++) {
      const fish = createFish(rng.pick(fishColors), rng);
      group.add(fish);
      const member = {
        obj: fish,
        dir: Math.atan2(tan0.x * spec.dirSign, tan0.z * spec.dirSign),
        speed: rng.range(0.5, 1.1),
        pace: rng.range(0.9, 1.3),
        offsetLat: rng.range(-1.1, 1.1),
        offsetLong: rng.range(-1.5, 1.5),
        driftPhase: rng.range(0, Math.PI * 2),
        driftAmp: rng.range(0.25, 0.65),
        baseDepth: rng.range(0.1, 0.24),
        tailPhase: rng.range(0, Math.PI * 2),
        tailRate: 6,
        tailAmp: 0.4,
        pitch: 0,
        roll: 0,
        mode: 'swim',
        modeTime: 0,
        modeDur: 1,
        startX: 0,
        startY: 0,
        startZ: 0,
        leapDir: 0,
        leapSpeed: 1.6,
        leapHeight: 0.7,
        rippleDone: false,
      };
      const startLat = member.offsetLat + spec.lane;
      fish.position.set(
        p0.x + side0.x * startLat,
        RIVER.waterY - member.baseDepth,
        p0.z + side0.z * startLat
      );
      fish.rotation.y = member.dir;
      school.members.push(member);
    }
    fishSchools.push(school);
  }

  function triggerFeed(fish) {
    fish.mode = 'feed';
    fish.modeTime = 0;
    fish.modeDur = 2.8 + rng.range(0, 1.1);
    fish.startX = fish.obj.position.x;
    fish.startY = fish.obj.position.y;
    fish.startZ = fish.obj.position.z;
    fish.rippleDone = false;
  }

  function triggerLeap(fish) {
    fish.mode = 'leap';
    fish.modeTime = 0;
    fish.modeDur = 1.05 + rng.range(0, 0.25);
    fish.startX = fish.obj.position.x;
    fish.startY = fish.obj.position.y;
    fish.startZ = fish.obj.position.z;
    fish.leapDir = fish.dir;
    fish.leapSpeed = 1.5 + rng.range(0, 0.8);
    fish.leapHeight = 0.55 + rng.range(0, 0.4);
  }

  /* --------------------------------- ducks --------------------------------- */
  const adults = [];
  const adultT = [0.505, 0.545, 0.468, 0.6];
  const adultLane = [0.6, -1.6, 2.0, -2.6];
  const wakeGeoAdult = new THREE.RingGeometry(0.3, 0.42, 24);
  const wakeGeoDuckling = new THREE.RingGeometry(0.16, 0.23, 20);
  const makeWake = (geo) => {
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({ color: 0xdff4ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.renderOrder = 5;
    group.add(mesh);
    return mesh;
  };

  for (let i = 0; i < 4; i++) {
    const duck = createDuck(rng);
    group.add(duck);
    adults.push({
      duck,
      wake: makeWake(wakeGeoAdult),
      t: adultT[i],
      speed: rng.range(0.0028, 0.005) * (i === 0 ? 0.85 : 1),
      lane: adultLane[i],
      phase: rng.range(0, Math.PI * 2),
      headPhase: rng.range(0, Math.PI * 2),
      dabbleTimer: rng.range(8, 18) + i * 2.5,
      dabbleT: -1,
      dabbleDur: 2.4 + rng.range(0, 0.6),
      pitch: 0,
    });
  }
  const mother = adults[0];

  const ducklings = [];
  for (let i = 0; i < 2; i++) {
    const duck = createDuck(rng, { color: i === 0 ? 0xf0cf6a : 0xefd98f, scale: 0.55 });
    group.add(duck);
    ducklings.push({
      duck,
      wake: makeWake(wakeGeoDuckling),
      delay: 1.15 + i * 0.7,
      side: i === 0 ? -0.55 : 0.55,
      phase: rng.range(0, Math.PI * 2),
      yaw: 0,
      pos: new THREE.Vector3(),
      ready: false,
    });
  }
  const trail = [];
  let trailClock = 0;

  /* ------------------------------ dragonflies ------------------------------ */
  const dragonBodyGeo = new THREE.CylinderGeometry(0.016, 0.024, 0.46, 5);
  dragonBodyGeo.rotateX(Math.PI / 2);
  const dragonHeadGeo = new THREE.SphereGeometry(0.045, 6, 5);
  const dragonWingGeo = new THREE.PlaneGeometry(0.42, 0.11);
  const dragonWingMat = new THREE.MeshBasicMaterial({
    color: 0xe8f4ff,
    transparent: true,
    opacity: 0.26,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const dragonflySpots = [
    { x: -16, lane: 2.0, y: 1.35, color: 0x2f7fd0 },
    { x: 10, lane: -2.2, y: 1.85, color: 0x38b6a6 },
    { x: 25, lane: 1.2, y: 1.15, color: 0x6a4fb0 },
    { x: -4, lane: -3.4, y: 2.0, color: 0x2f7fd0 },
  ];
  const dragonflies = [];
  for (const spot of dragonflySpots) {
    const obj = new THREE.Group();
    obj.rotation.order = 'YXZ';
    const bodyMat = new THREE.MeshStandardMaterial({
      color: spot.color,
      emissive: spot.color,
      emissiveIntensity: 0.5,
      metalness: 0.25,
      roughness: 0.4,
    });
    const body = new THREE.Mesh(dragonBodyGeo, bodyMat);
    const head = new THREE.Mesh(dragonHeadGeo, bodyMat);
    head.position.z = 0.26;
    const wingL = new THREE.Mesh(dragonWingGeo, dragonWingMat);
    wingL.position.set(-0.23, 0.02, 0);
    wingL.rotation.x = -Math.PI / 2;
    const wingR = new THREE.Mesh(dragonWingGeo, dragonWingMat);
    wingR.position.set(0.23, 0.02, 0);
    wingR.rotation.x = -Math.PI / 2;
    obj.add(body, head, wingL, wingR);
    group.add(obj);

    const z = RIVER.centerZ(spot.x) + spot.lane;
    const y = RIVER.waterY + spot.y;
    const pos = new THREE.Vector3(spot.x, y, z);
    obj.position.copy(pos);
    dragonflies.push({
      obj,
      wingL,
      wingR,
      pos,
      target: pos.clone(),
      timer: rng.range(0.6, 2.4),
      dash: 0,
      phase: rng.range(0, Math.PI * 2),
      anchorX: spot.x,
      anchorLane: spot.lane,
      anchorY: spot.y,
    });
  }

  /* --------------------------------- leaves --------------------------------- */
  const leafGeo = new THREE.CircleGeometry(0.24, 6);
  leafGeo.rotateX(-Math.PI / 2);
  const leafMats = [
    new THREE.MeshStandardMaterial({ color: 0xb08a3e, roughness: 0.9, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0x8f9b3c, roughness: 0.9, side: THREE.DoubleSide }),
    new THREE.MeshStandardMaterial({ color: 0xc47a3a, roughness: 0.9, side: THREE.DoubleSide }),
  ];
  const leaves = [];
  for (let i = 0; i < 8; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMats[i % leafMats.length]);
    group.add(leaf);
    leaves.push({
      mesh: leaf,
      t: rng.range(0.36, 0.64),
      speed: rng.range(0.0016, 0.0032),
      lane: rng.range(-5.2, 5.2),
      spin: rng.range(-0.6, 0.6),
      phase: rng.range(0, Math.PI * 2),
    });
  }

  const sunDir = new THREE.Vector3();
  const sunColor = new THREE.Color();
  const skyColor = new THREE.Color();
  const daySky = new THREE.Color(0xbfe0f4);
  const duskSky = new THREE.Color(0xe0a87a);
  const nightSky = new THREE.Color(0x0a1a2e);
  const tmpSide = new THREE.Vector3();
  const tmpVec = new THREE.Vector3();
  let ambientTimer = 1.2;

  function update(time, dt, night) {
    const step = Math.min(dt, 0.1);
    waterUniforms.uTime.value = time;
    waterUniforms.uNight.value = night;

    const elevation = THREE.MathUtils.degToRad(lerp(42, -8, night));
    const azimuth = THREE.MathUtils.degToRad(140);
    sunDir.setFromSphericalCoords(1, Math.PI / 2 - elevation, azimuth);
    waterUniforms.uSunDir.value.copy(sunDir);
    sunColor.setHex(0xfff0cf).lerp(new THREE.Color(0xffa860), Math.min(1, night * 1.6));
    waterUniforms.uSunColor.value.copy(sunColor);
    if (night < 0.55) {
      skyColor.copy(daySky).lerp(duskSky, night / 0.55);
    } else {
      skyColor.copy(duskSky).lerp(nightSky, (night - 0.55) / 0.45);
    }
    waterUniforms.uSkyColor.value.copy(skyColor);

    /* ---------------------------------- fish ---------------------------------- */
    for (const school of fishSchools) {
      school.t += school.speed * school.dirSign * step;
      if (school.t > 1) school.t -= 1;
      if (school.t < 0) school.t += 1;
      const p = riverCurve.getPointAt(school.t, riverPoint);
      const tan = riverCurve.getTangentAt(school.t, riverTangent);
      tmpSide.set(-tan.z, 0, tan.x).normalize();
      const targetX = p.x + tmpSide.x * school.lane;
      const targetZ = p.z + tmpSide.z * school.lane;

      school.eventTimer -= step;
      if (school.eventTimer <= 0) {
        school.eventTimer = rng.range(4.5, 10);
        const free = school.members.filter((m) => m.mode === 'swim');
        if (free.length) {
          const chosen = free[Math.floor(rng.next() * free.length)];
          const leap = school.forced ? school.forced === 'leap' : rng.chance(0.48);
          school.forced = null;
          if (leap) triggerLeap(chosen);
          else triggerFeed(chosen);
        }
      }

      for (const fish of school.members) {
        const obj = fish.obj;
        if (fish.mode === 'swim') {
          const drift = Math.sin(time * 0.35 + fish.driftPhase) * fish.driftAmp;
          const long = fish.offsetLong + Math.sin(time * 0.22 + fish.driftPhase * 1.7) * 0.55;
          const lat = fish.offsetLat + drift;
          const desiredX = targetX + tmpSide.x * lat + tan.x * long;
          const desiredZ = targetZ + tmpSide.z * lat + tan.z * long;
          const desiredY = RIVER.waterY - fish.baseDepth + Math.sin(time * 1.1 + fish.driftPhase) * 0.025;

          const dx = desiredX - obj.position.x;
          const dz = desiredZ - obj.position.z;
          const dist = Math.hypot(dx, dz);
          const desiredAngle = dist > 0.55
            ? Math.atan2(dx, dz)
            : Math.atan2(tan.x * school.dirSign, tan.z * school.dirSign);
          fish.dir = dampAngle(fish.dir, desiredAngle, 2.4, step);

          const targetSpeed = THREE.MathUtils.clamp(dist * 0.55, 0.3, 1.15) * fish.pace;
          fish.speed += (targetSpeed - fish.speed) * (1 - Math.exp(-2.0 * step));
          obj.position.x += Math.sin(fish.dir) * fish.speed * step;
          obj.position.z += Math.cos(fish.dir) * fish.speed * step;
          obj.position.y += (desiredY - obj.position.y) * (1 - Math.exp(-2.2 * step));

          fish.pitch += (0 - fish.pitch) * (1 - Math.exp(-3.0 * step));
          fish.roll = Math.sin(time * 1.7 + fish.driftPhase) * 0.05;
          fish.tailRate = 4 + fish.speed * 4.5;
          fish.tailAmp = 0.32 + Math.min(0.4, fish.speed * 0.28);
        } else if (fish.mode === 'feed') {
          fish.modeTime += step;
          const k = Math.min(1, fish.modeTime / fish.modeDur);
          const env = k < 0.32 ? THREE.MathUtils.smoothstep(k / 0.32, 0, 1)
            : k < 0.72 ? 1
              : 1 - THREE.MathUtils.smoothstep((k - 0.72) / 0.28, 0, 1);
          const surfaceY = RIVER.waterY - 0.015;
          const targetY = fish.startY + (surfaceY - fish.startY) * env;
          obj.position.y += (targetY - obj.position.y) * (1 - Math.exp(-5.0 * step));
          obj.position.x += Math.sin(fish.dir) * 0.22 * step;
          obj.position.z += Math.cos(fish.dir) * 0.22 * step;
          fish.pitch = -0.22 * env;
          fish.tailRate = 8;
          fish.tailAmp = 0.5;
          if (!fish.rippleDone && k > 0.32) {
            fish.rippleDone = true;
            spawnRing(obj.position.x, RIVER.waterY + 0.02, obj.position.z, {
              start: 0.5, growth: 1.5, dur: 1.15, opacity: 0.32,
            });
          }
          if (k >= 1) {
            fish.mode = 'swim';
            fish.pitch = 0;
          }
        } else {
          fish.modeTime += step;
          const k = Math.min(1, fish.modeTime / fish.modeDur);
          const horiz = fish.leapSpeed * fish.modeTime;
          const x = fish.startX + Math.sin(fish.leapDir) * horiz;
          const z = fish.startZ + Math.cos(fish.leapDir) * horiz;
          const lift = (RIVER.waterY - fish.startY + fish.leapHeight) * Math.sin(Math.PI * k);
          obj.position.set(x, fish.startY + lift, z);
          fish.dir = fish.leapDir;
          fish.pitch = -Math.cos(Math.PI * k) * 0.85;
          fish.roll = Math.sin(k * Math.PI * 2) * 0.12;
          fish.tailRate = 11;
          fish.tailAmp = 0.55;
          if (k >= 1) {
            fish.mode = 'swim';
            fish.pitch = 0;
            fish.roll = 0;
            obj.position.y = RIVER.waterY - fish.baseDepth;
            spawnRing(x, RIVER.waterY + 0.02, z, {
              start: 0.4, growth: 2.2, dur: 1.25, opacity: 0.42,
            });
            spawnRing(x, RIVER.waterY + 0.02, z, {
              start: 0.2, growth: 1.0, dur: 0.7, opacity: 0.55, color: 0xffffff,
            });
          }
        }

        // 河道边界约束
        const centerLine = RIVER.centerZ(obj.position.x);
        const off = obj.position.z - centerLine;
        if (Math.abs(off) > 6.4) obj.position.z = centerLine + Math.sign(off) * 6.4;
        if (obj.position.x > 292) obj.position.x = 292;
        if (obj.position.x < -292) obj.position.x = -292;

        obj.rotation.set(fish.pitch, fish.dir, fish.roll);
        fish.tailPhase += fish.tailRate * step;
        obj.userData.tail.rotation.y = Math.sin(fish.tailPhase) * fish.tailAmp;
        const finSwing = Math.sin(fish.tailPhase * 0.8) * 0.22;
        for (const fin of obj.userData.fins) {
          fin.rotation.y = fin.userData.baseY + finSwing * fin.userData.side;
        }
      }
    }

    /* ---------------------------------- ducks ---------------------------------- */
    for (const d of adults) {
      d.t += d.speed * step;
      if (d.t > 1) d.t -= 1;
      if (d.t < 0) d.t += 1;
      const p = riverCurve.getPointAt(d.t, riverPoint);
      const tan = riverCurve.getTangentAt(d.t, riverTangent);
      tmpSide.set(-tan.z, 0, tan.x).normalize();
      const x = p.x + tmpSide.x * d.lane;
      const z = p.z + tmpSide.z * d.lane;
      const yaw = Math.atan2(tan.x, tan.z);

      // 偶尔扎水：身体前倾下潜再回正
      d.dabbleTimer -= step;
      if (d.dabbleTimer <= 0 && d.dabbleT < 0) {
        d.dabbleT = 0;
        d.dabbleTimer = rng.range(12, 22);
        spawnRing(x, RIVER.waterY + 0.02, z, {
          start: 0.5, growth: 1.8, dur: 1.2, opacity: 0.28,
        });
      }
      let dabbleEnv = 0;
      if (d.dabbleT >= 0) {
        d.dabbleT += step;
        const k = Math.min(1, d.dabbleT / d.dabbleDur);
        dabbleEnv = k < 0.3 ? k / 0.3 : k < 0.72 ? 1 : (1 - k) / 0.28;
        dabbleEnv = Math.max(0, Math.min(1, dabbleEnv));
        if (k >= 1) {
          d.dabbleT = -1;
          spawnRing(x, RIVER.waterY + 0.02, z, {
            start: 0.4, growth: 2.0, dur: 1.1, opacity: 0.24,
          });
        }
      }

      const bob = Math.sin(time * 1.4 + d.phase) * 0.03;
      const y = RIVER.waterY + 0.02 + bob - dabbleEnv * 0.14;
      d.duck.position.set(x, y, z);
      d.duck.rotation.set(dabbleEnv * 0.62, yaw, Math.sin(time * 1.2 + d.phase) * 0.045);
      d.pitch = dabbleEnv * 0.62;

      // 点头 / 偶尔啄水
      const peck = Math.pow(Math.max(0, Math.sin(time * 0.75 + d.headPhase * 2.1)), 10) * 0.55;
      const headPivot = d.duck.userData.headPivot;
      headPivot.rotation.x = Math.sin(time * 2.4 + d.headPhase) * 0.12 + peck + dabbleEnv * 0.55;

      // 划水尾迹 + 轻微摇摆
      d.wake.position.set(x, RIVER.waterY + 0.012, z);
      const wk = (time * 0.55 + d.phase) % 1;
      d.wake.scale.setScalar(0.8 + wk * 1.9);
      d.wake.material.opacity = (1 - wk) * 0.26;
      d.duck.rotation.z += Math.sin(time * 2.6 + d.phase) * 0.03;
    }

    // 母鸭历史轨迹
    trailClock += step;
    if (trailClock > 0.1) {
      trailClock = 0;
      trail.push({ time, x: mother.duck.position.x, z: mother.duck.position.z, yaw: mother.duck.rotation.y });
      while (trail.length > 200) trail.shift();
    }

    for (const dl of ducklings) {
      const targetTime = time - dl.delay;
      let rec = trail.length ? trail[0] : null;
      for (let i = trail.length - 1; i >= 0; i--) {
        if (trail[i].time <= targetTime) { rec = trail[i]; break; }
      }
      if (!rec) {
        rec = { x: mother.duck.position.x, z: mother.duck.position.z, yaw: mother.duck.rotation.y };
      }
      const sideX = Math.cos(rec.yaw);
      const sideZ = -Math.sin(rec.yaw);
      const tx = rec.x + sideX * dl.side;
      const tz = rec.z + sideZ * dl.side;
      if (!dl.ready) {
        dl.pos.set(tx, RIVER.waterY, tz);
        dl.yaw = rec.yaw;
        dl.ready = true;
      }
      const k = 1 - Math.exp(-6.0 * step);
      dl.pos.x += (tx - dl.pos.x) * k;
      dl.pos.z += (tz - dl.pos.z) * k;
      dl.yaw = dampAngle(dl.yaw, rec.yaw, 5.0, step);
      const bob = Math.sin(time * 1.8 + dl.phase) * 0.025;
      dl.duck.position.set(dl.pos.x, RIVER.waterY + 0.015 + bob, dl.pos.z);
      dl.duck.rotation.set(Math.sin(time * 2.0 + dl.phase) * 0.05, dl.yaw, Math.sin(time * 2.3 + dl.phase) * 0.05);
      const headPivot = dl.duck.userData.headPivot;
      headPivot.rotation.x = Math.sin(time * 3.4 + dl.phase) * 0.18;

      dl.wake.position.set(dl.pos.x, RIVER.waterY + 0.01, dl.pos.z);
      const wk = (time * 0.8 + dl.phase) % 1;
      dl.wake.scale.setScalar(0.5 + wk * 1.1);
      dl.wake.material.opacity = (1 - wk) * 0.2;
    }

    /* ------------------------------- dragonflies ------------------------------- */
    for (const d of dragonflies) {
      d.timer -= step;
      if (d.timer <= 0) {
        d.timer = rng.range(1.4, 3.8);
        const nx = THREE.MathUtils.clamp(d.anchorX + rng.range(-7, 7), -90, 90);
        d.target.set(
          nx,
          RIVER.waterY + d.anchorY + rng.range(-0.35, 0.5),
          RIVER.centerZ(nx) + THREE.MathUtils.clamp(d.anchorLane + rng.range(-3, 3), -6.2, 6.2)
        );
        d.dash = rng.range(0.2, 0.45);
      }
      d.dash = Math.max(0, d.dash - step);
      const lambda = d.dash > 0 ? 13 : 2.4;
      d.pos.lerp(d.target, 1 - Math.exp(-lambda * step));
      const hover = Math.sin(time * 5.0 + d.phase) * 0.035;
      d.obj.position.set(d.pos.x, d.pos.y + hover, d.pos.z);
      const vx = d.target.x - d.pos.x;
      const vz = d.target.z - d.pos.z;
      if (Math.hypot(vx, vz) > 0.25) {
        d.obj.rotation.y = dampAngle(d.obj.rotation.y, Math.atan2(vx, vz), 7.0, step);
      }
      d.obj.rotation.z = Math.sin(time * 3.2 + d.phase) * 0.12;
      const flap = Math.sin(time * 42 + d.phase) * 0.42;
      d.wingL.rotation.x = -Math.PI / 2 + flap;
      d.wingR.rotation.x = -Math.PI / 2 - flap;
    }

    /* --------------------------------- leaves --------------------------------- */
    for (const leaf of leaves) {
      leaf.t += leaf.speed * step;
      if (leaf.t > 1) leaf.t -= 1;
      const p = riverCurve.getPointAt(leaf.t, riverPoint);
      const tan = riverCurve.getTangentAt(leaf.t, riverTangent);
      tmpSide.set(-tan.z, 0, tan.x).normalize();
      leaf.mesh.position.set(
        p.x + tmpSide.x * leaf.lane,
        RIVER.waterY + 0.028 + Math.sin(time * 1.3 + leaf.phase) * 0.012,
        p.z + tmpSide.z * leaf.lane
      );
      leaf.mesh.rotation.y += leaf.spin * step;
      leaf.mesh.rotation.x = Math.sin(time * 1.1 + leaf.phase) * 0.1;
      leaf.mesh.rotation.z = Math.cos(time * 0.9 + leaf.phase) * 0.1;
    }

    /* ---------------------------------- rings ---------------------------------- */
    ambientTimer -= step;
    if (ambientTimer <= 0) {
      ambientTimer = rng.range(2.0, 4.0);
      const rx = rng.range(-160, 160);
      const lane = rng.range(-4.5, 4.5);
      spawnRing(rx, RIVER.waterY + 0.02, RIVER.centerZ(rx) + lane, {
        start: 0.35, growth: rng.range(2.0, 3.4), dur: rng.range(1.4, 2.0), opacity: 0.16,
      });
    }
    for (const r of fxRings) {
      if (!r.alive) continue;
      r.life += step;
      const k = Math.min(1, r.life / r.dur);
      r.mesh.scale.setScalar(r.start * 0.5 + k * r.growth);
      r.material.opacity = r.opacity * Math.pow(1 - k, 1.6);
      if (k >= 1) {
        r.alive = false;
        r.mesh.visible = false;
      }
    }

    /* --------------------------------- lanterns --------------------------------- */
    lanternGlowMat.emissiveIntensity = 0.7 + night * 2.6 + Math.sin(time * 3.1) * 0.12 * night;
    bridgeLight.intensity = night * 30;
    for (const glow of lanternGlows) glow.material.opacity = night * 0.75;
  }

  function setFog(color, density) {
    waterUniforms.uFogColor.value.copy(color);
    waterUniforms.uFogDensity.value = density;
  }

  return { group, update, setFog };
}
