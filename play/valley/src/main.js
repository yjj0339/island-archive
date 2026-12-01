import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { createEnvironment } from './environment.js';
import { createFactory } from './factory.js';
import { createCabin } from './cabin.js';
import { createMall } from './mall.js';
import { createRiver } from './river.js';
import { createPeople } from './people.js';
import { glowTexture } from './textures.js';
import { clamp, damp, easeInOutCubic, lerp, smoothstep } from './utils.js';

/* ------------------------------------------------------------------ */
/* Renderer / scene / camera                                           */
/* ------------------------------------------------------------------ */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// Static-ish scene: refresh the shadow map every few frames instead of every frame.
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.86;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xb9d2e2, 0.0022);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.5, 4500);
camera.position.set(175, 125, 265);

const controls = new OrbitControls(camera, canvas);
controls.target.set(2, 6, 20);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.minDistance = 9;
controls.maxDistance = 430;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minPolarAngle = 0.12;
controls.enablePan = true;
controls.screenSpacePanning = false;
controls.update();

/* ------------------------------------------------------------------ */
/* Sky, stars, lights, environment                                     */
/* ------------------------------------------------------------------ */
const sky = new Sky();
sky.scale.setScalar(5000);
scene.add(sky);
const skyU = sky.material.uniforms;
skyU.turbidity.value = 2.8;
skyU.rayleigh.value = 1.9;
skyU.mieCoefficient.value = 0.004;
skyU.mieDirectionalG.value = 0.82;

const starPositions = [];
for (let i = 0; i < 1600; i++) {
  const phi = Math.random() * Math.PI * 2;
  const cosTheta = Math.random() * 0.85 + 0.04;
  const theta = Math.acos(cosTheta);
  const r = 1400;
  starPositions.push(
    r * Math.sin(theta) * Math.cos(phi),
    r * Math.cos(theta),
    r * Math.sin(theta) * Math.sin(phi)
  );
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
const starMat = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 2.1,
  sizeAttenuation: false,
  transparent: true,
  opacity: 0,
  depthWrite: false,
  fog: false,
});
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(17, 20, 14),
  new THREE.MeshBasicMaterial({ color: 0xfff3d4, fog: false, transparent: true, opacity: 0 })
);
moon.position.set(-880, 570, -680);
scene.add(moon);
const moonGlowMat = new THREE.SpriteMaterial({
  map: glowTexture(),
  color: 0x9fc2ff,
  transparent: true,
  opacity: 0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  fog: false,
});
const moonGlow = new THREE.Sprite(moonGlowMat);
moonGlow.scale.set(150, 150, 1);
moonGlow.position.copy(moon.position);
scene.add(moonGlow);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.48;

const hemi = new THREE.HemisphereLight(0xbcd6ff, 0x6b5a3e, 0.42);
scene.add(hemi);

const sunLight = new THREE.DirectionalLight(0xfff2d8, 2.5);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -150;
sunLight.shadow.camera.right = 150;
sunLight.shadow.camera.top = 150;
sunLight.shadow.camera.bottom = -150;
sunLight.shadow.camera.near = 10;
sunLight.shadow.camera.far = 520;
sunLight.shadow.bias = -0.00035;
sunLight.shadow.normalBias = 0.035;
scene.add(sunLight);
scene.add(sunLight.target);

const moonLight = new THREE.DirectionalLight(0x9db8ff, 0);
moonLight.position.set(130, 150, -110);
scene.add(moonLight);

/* ------------------------------------------------------------------ */
/* World                                                               */
/* ------------------------------------------------------------------ */
const environment = createEnvironment();
const factory = createFactory();
const cabin = createCabin();
const mall = createMall();
const river = createRiver();
const people = createPeople();
scene.add(environment.group, factory.group, cabin.group, mall.group, river.group, people.group);

/* ------------------------------------------------------------------ */
/* Camera presets & transitions                                        */
/* ------------------------------------------------------------------ */
const VIEWS = {
  overview: { pos: new THREE.Vector3(118, 104, 190), target: new THREE.Vector3(12, 5, 45), name: '全景' },
  factory: { pos: new THREE.Vector3(-38, 15, -8), target: new THREE.Vector3(-70, 5, -56), name: '智能工厂' },
  cabin: { pos: new THREE.Vector3(32, 13, -6), target: new THREE.Vector3(62, 4, -52), name: '林间小屋' },
  mall: { pos: new THREE.Vector3(76, 11.5, 42), target: new THREE.Vector3(60, 5, 86), name: '山谷商场' },
  river: { pos: new THREE.Vector3(30, 11, 57), target: new THREE.Vector3(0, 2, 32), name: '溪流木桥' },
};

let camTween = null;
let currentView = 'overview';
let touring = false;
const tourOrder = ['overview', 'factory', 'cabin', 'mall', 'river'];
let tourIndex = 0;
let tourTimer = 0;

function flyTo(viewName, duration = 2.0) {
  const view = VIEWS[viewName];
  if (!view) return;
  currentView = viewName;
  camTween = {
    fromPos: camera.position.clone(),
    toPos: view.pos.clone(),
    fromTarget: controls.target.clone(),
    toTarget: view.target.clone(),
    t: 0,
    duration,
  };
  controls.enabled = false;
  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
}

function startTour() {
  touring = true;
  tourIndex = 0;
  tourTimer = 0;
  flyTo(tourOrder[tourIndex], 2.4);
  document.getElementById('tour-btn')?.classList.add('active');
}

function stopTour() {
  if (!touring) return;
  touring = false;
  document.getElementById('tour-btn')?.classList.remove('active');
}

/* ------------------------------------------------------------------ */
/* Day / night                                                         */
/* ------------------------------------------------------------------ */
const PHASES = [
  { label: '白天', night: 0 },
  { label: '黄昏', night: 0.58 },
  { label: '夜晚', night: 1 },
];
let phaseIndex = 0;
let targetNight = 0;
let currentNight = 0;

const phaseLabel = document.getElementById('phase-label');
function cyclePhase() {
  phaseIndex = (phaseIndex + 1) % PHASES.length;
  targetNight = PHASES[phaseIndex].night;
  if (phaseLabel) phaseLabel.textContent = PHASES[phaseIndex].label;
}

const sunColorDay = new THREE.Color(0xfff2d8);
const sunColorDusk = new THREE.Color(0xff9c55);
const fogDay = new THREE.Color(0xb9d2e2);
const fogDusk = new THREE.Color(0xe0aa7c);
const fogNight = new THREE.Color(0x050b14);
const hemiSkyDay = new THREE.Color(0xbcd6ff);
const hemiSkyNight = new THREE.Color(0x16233e);
const hemiGroundDay = new THREE.Color(0x6b5a3e);
const hemiGroundNight = new THREE.Color(0x090c11);
const sunDir = new THREE.Vector3();
const tmpColor = new THREE.Color();
const SKY_DAY = { elev: 42, turb: 2.2, ray: 2.3, mie: 0.0035, g: 0.82 };
const SKY_DUSK = { elev: 4, turb: 8.5, ray: 3.4, mie: 0.02, g: 0.86 };
const SKY_NIGHT = { elev: -40, turb: 0.25, ray: 0.03, mie: 0.0002, g: 0.55 };
const skyState = { elev: 0, turb: 0, ray: 0, mie: 0, g: 0 };

function applyLighting(night, time) {
  const from = night < 0.58 ? SKY_DAY : SKY_DUSK;
  const to = night < 0.58 ? SKY_DUSK : SKY_NIGHT;
  const t = night < 0.58 ? night / 0.58 : (night - 0.58) / 0.42;
  skyState.elev = lerp(from.elev, to.elev, t);
  skyState.turb = lerp(from.turb, to.turb, t);
  skyState.ray = lerp(from.ray, to.ray, t);
  skyState.mie = lerp(from.mie, to.mie, t);
  skyState.g = lerp(from.g, to.g, t);

  skyU.turbidity.value = skyState.turb;
  skyU.rayleigh.value = skyState.ray;
  skyU.mieCoefficient.value = skyState.mie;
  skyU.mieDirectionalG.value = skyState.g;

  const phi = THREE.MathUtils.degToRad(90 - skyState.elev);
  const theta = THREE.MathUtils.degToRad(140);
  sunDir.setFromSphericalCoords(1, phi, theta);
  skyU.sunPosition.value.copy(sunDir);

  sunLight.position.copy(sunDir).multiplyScalar(260);
  sunLight.intensity = Math.max(0, 1 - night * 1.35) * 2.65;
  sunLight.color.copy(sunColorDay).lerp(sunColorDusk, clamp(night / 0.58, 0, 1));
  moonLight.intensity = smoothstep(night, 0.58, 0.92) * 0.85;

  hemi.intensity = lerp(0.42, 0.16, night);
  hemi.color.copy(hemiSkyDay).lerp(hemiSkyNight, night);
  hemi.groundColor.copy(hemiGroundDay).lerp(hemiGroundNight, night);

  if (night < 0.58) {
    tmpColor.copy(fogDay).lerp(fogDusk, night / 0.58);
  } else {
    tmpColor.copy(fogDusk).lerp(fogNight, (night - 0.58) / 0.42);
  }
  scene.fog.color.copy(tmpColor);
  scene.fog.density = lerp(0.0017, 0.0029, night);
  scene.environmentIntensity = lerp(0.48, 0.12, night);
  renderer.toneMappingExposure = lerp(0.86, 0.76, night);

  starMat.opacity = smoothstep(night, 0.3, 0.95) * 0.95;
  stars.rotation.y = time * 0.004;
  stars.rotation.x = time * 0.001;
  const moonVisible = smoothstep(night, 0.45, 0.9);
  moon.material.opacity = moonVisible;
  moonGlowMat.opacity = moonVisible * 0.45;
}

/* ------------------------------------------------------------------ */
/* UI wiring                                                           */
/* ------------------------------------------------------------------ */
document.querySelectorAll('.view-btn').forEach((button) => {
  button.addEventListener('click', () => {
    stopTour();
    flyTo(button.dataset.view, 1.9);
  });
});

document.getElementById('phase-btn')?.addEventListener('click', cyclePhase);
document.getElementById('tour-btn')?.addEventListener('click', () => {
  if (touring) stopTour();
  else startTour();
});

window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  if (event.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
  const key = event.key.toLowerCase();
  if (key === '1') { stopTour(); flyTo('overview'); }
  if (key === '2') { stopTour(); flyTo('factory'); }
  if (key === '3') { stopTour(); flyTo('cabin'); }
  if (key === '4') { stopTour(); flyTo('mall'); }
  if (key === '5') { stopTour(); flyTo('river'); }
  if (key === 'n') cyclePhase();
  if (key === 't') { if (touring) stopTour(); else startTour(); }
  if (key === 'h') document.body.classList.toggle('ui-hidden');
});

controls.addEventListener('start', stopTour);

canvas.addEventListener('pointerdown', () => stopTour());

// clickable floating labels
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDown = null;
let pointerMoved = false;
canvas.addEventListener('pointerdown', (event) => {
  pointerDown = { x: event.clientX, y: event.clientY };
  pointerMoved = false;
});
canvas.addEventListener('pointermove', (event) => {
  if (!pointerDown) return;
  if (Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y) > 6) pointerMoved = true;
});
canvas.addEventListener('pointerup', (event) => {
  if (event.button !== 0) {
    pointerDown = null;
    return;
  }
  if (!pointerDown || pointerMoved) {
    pointerDown = null;
    return;
  }
  pointerDown = null;
  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  // Near labels fade to transparent; ignore those invisible hit areas.
  const hit = raycaster.intersectObjects(environment.labelSprites, false)
    .find((h) => (h.object.material?.opacity ?? 1) > 0.08);
  if (hit) {
    stopTour();
    flyTo(hit.object.userData.view, 1.9);
  }
});

/* ------------------------------------------------------------------ */
/* Resize                                                              */
/* ------------------------------------------------------------------ */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
});

/* ------------------------------------------------------------------ */
/* Loading & FPS                                                       */
/* ------------------------------------------------------------------ */
const loading = document.getElementById('loading');
const fpsEl = document.getElementById('fps');
const statusEl = document.getElementById('status-phase');
let frames = 0;
let fpsTimer = 0;
let shadowTick = 0;

setTimeout(() => {
  loading?.classList.add('hidden');
  flyTo('overview', 3.2);
}, 700);

/* ------------------------------------------------------------------ */
/* Animation loop                                                      */
/* ------------------------------------------------------------------ */
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const rawDt = clock.getDelta();
  const dt = Math.min(rawDt, 0.05);
  const time = clock.elapsedTime;

  currentNight = damp(currentNight, targetNight, 1.9, dt);
  if (Math.abs(currentNight - targetNight) < 0.001) currentNight = targetNight;
  applyLighting(currentNight, time);
  river.setFog?.(scene.fog.color, scene.fog.density);

  environment.update(time, dt, currentNight);
  for (const label of environment.labelSprites) {
    const distance = camera.position.distanceTo(label.position);
    label.material.opacity = smoothstep(distance, 50, 130) * 0.94;
  }
  factory.update(time, dt, currentNight);
  cabin.update(time, dt, currentNight);
  mall.update(time, dt, currentNight);
  river.update(time, dt, currentNight);
  people.update(time, dt);

  if (camTween) {
    camTween.t += dt / camTween.duration;
    const k = easeInOutCubic(Math.min(1, camTween.t));
    camera.position.lerpVectors(camTween.fromPos, camTween.toPos, k);
    controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, k);
    if (camTween.t >= 1) {
      camTween = null;
      controls.enabled = true;
    }
  }

  if (touring && !camTween) {
    tourTimer += dt;
    if (tourTimer > 8.5) {
      tourTimer = 0;
      tourIndex = (tourIndex + 1) % tourOrder.length;
      flyTo(tourOrder[tourIndex], 2.2);
    }
  }

  controls.update();
  shadowTick++;
  if (shadowTick % 3 === 0) renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);

  frames++;
  // Use the unclamped delta so a genuinely slow frame is not reported as 20 FPS.
  fpsTimer += rawDt;
  if (fpsTimer > 0.6 && fpsEl) {
    fpsEl.textContent = String(Math.round(frames / fpsTimer));
    frames = 0;
    fpsTimer = 0;
  }

  if (statusEl) statusEl.textContent = PHASES[phaseIndex].label;
}

animate();

// expose for debugging / screenshots
window.__VALLEY__ = {
  scene,
  camera,
  renderer,
  controls,
  flyTo,
  cyclePhase,
  startTour,
  stopTour,
  setNight: (value, instant = false) => {
    targetNight = clamp(value, 0, 1);
    if (instant) currentNight = targetNight;
  },
  snapTo: (pos, target) => {
    camTween = null;
    controls.enabled = true;
    camera.position.set(pos[0], pos[1], pos[2]);
    controls.target.set(target[0], target[1], target[2]);
    controls.update();
  },
  getState: () => ({
    currentNight,
    targetNight,
    phaseIndex,
    sun: sunLight.intensity,
    moon: moonLight.intensity,
    stars: starMat.opacity,
    fog: scene.fog.color.getHexString(),
    skySunY: skyU.sunPosition.value.y,
  }),
  views: Object.keys(VIEWS),
  parts: { environment, factory, cabin, mall, river, people },
};
