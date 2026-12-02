import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createEnvironment } from './environment.js';
import { createFactory } from './factory.js';
import { createCabin } from './cabin.js';
import { createMall } from './mall.js';
import { createRiver } from './river.js';
import { createPeople } from './people.js';
import { createMineLandmark, createMineShrine, createMineWalk } from './landmark.js';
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
/* Post-processing: subtle HDR bloom for sunsets, lamps and neon        */
/* ------------------------------------------------------------------ */
const urlParams = new URLSearchParams(window.location.search);
const bloomEnabled = urlParams.get('bloom') !== '0';
let composer = null;
let bloomPass = null;
if (bloomEnabled) {
  composer = new EffectComposer(renderer);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.28,
    0.55,
    0.86,
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
}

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

const sunGlowMat = new THREE.SpriteMaterial({
  map: glowTexture(),
  color: 0xffd9a8,
  transparent: true,
  opacity: 0.55,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  fog: false,
});
const sunGlow = new THREE.Sprite(sunGlowMat);
sunGlow.scale.set(320, 320, 1);
scene.add(sunGlow);

/* Night sky layers: festival lanterns drifting over the valley + shooting stars. */
const lanternMap = glowTexture();
const skyLanterns = [];
for (let i = 0; i < 6; i++) {
  const mat = new THREE.SpriteMaterial({
    map: lanternMap,
    color: 0xffc478,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const sprite = new THREE.Sprite(mat);
  const scale = 1.9 + Math.random() * 1.1;
  sprite.scale.set(scale, scale, 1);
  sprite.position.set(
    18 + Math.random() * 110,
    22 + Math.random() * 14,
    55 + Math.random() * 85
  );
  sprite.userData = { baseY: sprite.position.y, phase: Math.random() * 10 };
  scene.add(sprite);
  skyLanterns.push(sprite);
}

const meteorGeo = new THREE.BufferGeometry();
meteorGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
const meteorMat = new THREE.LineBasicMaterial({
  color: new THREE.Color(2.4, 2.7, 3.6),
  transparent: true,
  opacity: 0,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  fog: false,
});
const meteor = new THREE.Line(meteorGeo, meteorMat);
meteor.frustumCulled = false;
meteor.visible = false;
scene.add(meteor);
let meteorTimer = 5 + Math.random() * 8;
let meteorState = null;

function updateNightSky(time, dt, night) {
  for (let i = 0; i < skyLanterns.length; i++) {
    const lantern = skyLanterns[i];
    const d = lantern.userData;
    lantern.position.y += dt * (0.22 + i * 0.012);
    lantern.position.x += Math.sin(time * 0.35 + d.phase) * dt * 0.35;
    lantern.position.z += Math.cos(time * 0.28 + d.phase * 1.3) * dt * 0.22;
    if (lantern.position.y > d.baseY + 26) lantern.position.y = d.baseY - 4;
    lantern.material.opacity = night * (0.44 + Math.sin(time * 2.2 + d.phase) * 0.06);
  }

  meteorTimer -= dt;
  if (!meteorState && meteorTimer <= 0 && night > 0.52) {
    const angle = Math.random() * Math.PI * 2;
    const start = new THREE.Vector3(
      camera.position.x + Math.cos(angle) * 520,
      520 + Math.random() * 240,
      camera.position.z + Math.sin(angle) * 520
    );
    const dir = new THREE.Vector3(
      -Math.cos(angle) * 0.55 + (Math.random() - 0.5) * 0.3,
      -0.65,
      -Math.sin(angle) * 0.55 + (Math.random() - 0.5) * 0.3
    ).normalize();
    meteorState = { start, dir, t: 0, dur: 0.9 + Math.random() * 0.5, speed: 620 + Math.random() * 260 };
    meteor.visible = true;
  }
  if (meteorState) {
    meteorState.t += dt;
    const k = meteorState.t / meteorState.dur;
    const head = meteorState.start.clone().addScaledVector(meteorState.dir, meteorState.speed * meteorState.t);
    const tail = head.clone().addScaledVector(meteorState.dir, -30);
    const pos = meteor.geometry.attributes.position;
    pos.setXYZ(0, head.x, head.y, head.z);
    pos.setXYZ(1, tail.x, tail.y, tail.z);
    pos.needsUpdate = true;
    meteorMat.opacity = Math.sin(Math.min(1, k) * Math.PI) * 1.6;
    if (k >= 1) {
      meteorState = null;
      meteor.visible = false;
      meteorTimer = 9 + Math.random() * 14;
    }
  }
}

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
const mine = createMineLandmark();
const shrine = createMineShrine();
const mineWalk = createMineWalk();
scene.add(environment.group, factory.group, cabin.group, mall.group, river.group, people.group, mine.group, mine.label, shrine.group, shrine.label, mineWalk.group);
environment.labelSprites.push(mine.label, shrine.label);

/* ------------------------------------------------------------------ */
/* Camera presets & transitions                                        */
/* ------------------------------------------------------------------ */
const VIEWS = {
  overview: { pos: new THREE.Vector3(118, 104, 190), target: new THREE.Vector3(12, 5, 45), name: '全景' },
  factory: { pos: new THREE.Vector3(-38, 15, -8), target: new THREE.Vector3(-70, 5, -56), name: '智能工厂' },
  cabin: { pos: new THREE.Vector3(32, 13, -6), target: new THREE.Vector3(62, 4, -52), name: '林间小屋' },
  mall: { pos: new THREE.Vector3(76, 11.5, 42), target: new THREE.Vector3(60, 5, 86), name: '山谷商场' },
  river: { pos: new THREE.Vector3(30, 11, 57), target: new THREE.Vector3(0, 2, 32), name: '溪流木桥' },
  mine: { pos: new THREE.Vector3(-24, 10, 90), target: new THREE.Vector3(-58, 3.6, 70), name: '废弃矿场' },
  nightwalk: { pos: new THREE.Vector3(-31, 4.8, 57), target: new THREE.Vector3(-50, 2.4, 79), name: '矿工夜路' },
};

let camTween = null;
let currentView = 'overview';
let touring = false;
const tourOrder = ['overview', 'factory', 'cabin', 'mall', 'river', 'mine'];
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
  sunGlow.position.copy(sunDir).multiplyScalar(1600);
  sunGlowMat.color.copy(sunColorDay).lerp(sunColorDusk, clamp(night / 0.58, 0, 1));
  sunGlowMat.opacity = clamp(1.0 - night * 1.55, 0, 1) * 0.6;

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
    if (button.dataset.view === 'nightwalk') targetNight = 1;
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
  if (key === '6') { stopTour(); flyTo('mine'); }
  if (key === '7') { stopTour(); targetNight = 1; flyTo('nightwalk'); }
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
  // Quest props take priority over the big floating region labels.
  const questHit = raycaster.intersectObjects(factory.questHits, false)
    .find((h) => h.object.userData.enabled);
  if (questHit) {
    stopTour();
    handleQuestClick(questHit.object.userData.quest);
    return;
  }
  // Near labels fade to transparent; ignore those invisible hit areas.
  const hit = raycaster.intersectObjects(environment.labelSprites, false)
    .find((h) => (h.object.material?.opacity ?? 1) > 0.08);
  if (hit) {
    stopTour();
    flyTo(hit.object.userData.view, 1.9);
  }
});

/* ------------------------------------------------------------------ */
/* Production work order: a short, clickable task chain                */
/* ------------------------------------------------------------------ */
const QUEST_STEPS = [
  { key: 'order', title: '接取试运行工单', hint: '点击厂区门口发光的工单牌，接取「金工件」试运行任务' },
  { key: 'hopper', title: '确认原料入线', hint: '点击左侧上料斗，让金色工件进入产线' },
  { key: 'panel', title: '产线切至加急', hint: '点击产线中控台，让机械臂与传送带全速运转' },
  { key: 'outfeed', title: '验收下线成品', hint: '点击出货口的金色成品，完成验收' },
];
const quest = { state: 'idle', done: 0 };
const questEls = {
  card: document.getElementById('quest'),
  state: document.getElementById('quest-state'),
  steps: Array.from(document.querySelectorAll('#quest-steps li')),
  fill: document.getElementById('quest-fill'),
  hint: document.getElementById('quest-hint'),
  btn: document.getElementById('quest-btn'),
  btnText: document.querySelector('#quest-btn b'),
};
let questToastTimer = 0;

function questToast(text) {
  const el = document.getElementById('quest-toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(questToastTimer);
  questToastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

function renderQuest() {
  if (!questEls.card) return;
  const active = quest.state === 'active';
  const done = quest.state === 'done';
  questEls.state.textContent = done ? '已完成' : active ? `进行中 ${quest.done}/4` : '待接取';
  questEls.state.className = done ? 'state-done' : active ? 'state-active' : '';
  questEls.steps.forEach((li, i) => {
    li.classList.toggle('done', i < quest.done);
    li.classList.toggle('current', active && i === quest.done);
    const badge = li.querySelector('i');
    if (badge) badge.textContent = i < quest.done ? '✓' : String(i + 1);
  });
  questEls.fill.style.width = `${(quest.done / QUEST_STEPS.length) * 100}%`;
  questEls.hint.textContent = done
    ? '验收完成 · 金色工件已入库，班组 KPI +120'
    : active
      ? QUEST_STEPS[quest.done]?.hint || ''
      : '点击厂区门口发光的工单牌接取任务';
  if (questEls.btnText) {
    questEls.btnText.textContent = done ? '工单已完成' : active ? `工单 ${quest.done}/4` : '生产工单';
  }
}

function handleQuestClick(key) {
  if (quest.state === 'done') {
    questToast('试运行工单已完成 · 产线保持加急运转');
    return;
  }
  if (quest.state === 'idle' && key !== 'order') {
    questToast('请先点击厂区门口的发光工单牌接取任务');
    return;
  }
  const expected = QUEST_STEPS[quest.done];
  if (!expected) return;
  if (key !== expected.key) {
    questToast(`当前任务：${expected.title}`);
    return;
  }
  if (key === 'order') {
    quest.state = 'active';
    quest.done = 0;
  }
  if (key === 'hopper') factory.dropGoldenPart();
  if (key === 'panel') factory.setLineMode('boost');
  if (key === 'outfeed') {
    if (!factory.goldenReady) {
      questToast('金色工件正在产线上运行，请等它抵达出货口');
      return;
    }
    factory.celebrate();
    factory.grantReward();
  }
  quest.done += 1;
  if (quest.done >= QUEST_STEPS.length) {
    quest.state = 'done';
    factory.setQuestStep(4);
    questToast('试运行完成 · 金工件验收通过，班组 KPI +120');
  } else {
    factory.setQuestStep(quest.done);
    questToast(`任务推进：${QUEST_STEPS[quest.done].title}`);
  }
  renderQuest();
}

function focusQuestTarget(key) {
  const pos = factory.questTargetPosition(key);
  if (!pos) return;
  const offset = key === 'outfeed' ? [-16, 10, 26] : key === 'hopper' ? [16, 12, 26] : [16, 12, 24];
  camTween = null;
  controls.enabled = true;
  camera.position.set(pos.x + offset[0], pos.y + offset[1], pos.z + offset[2]);
  controls.target.set(pos.x, pos.y, pos.z);
  controls.update();
  currentView = 'factory';
  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === 'factory');
  });
}

questEls.btn?.addEventListener('click', () => {
  stopTour();
  if (quest.state === 'idle') {
    flyTo('factory', 1.9);
    questToast('点击厂区门口发光的工单牌，接取「金工件」试运行');
  } else if (quest.state === 'active') {
    const step = QUEST_STEPS[quest.done];
    if (step) focusQuestTarget(step.key);
    questToast(step?.hint || '');
  } else {
    flyTo('factory', 1.9);
    questToast('试运行工单已完成 · 产线保持加急运转');
  }
});

renderQuest();

/* ------------------------------------------------------------------ */
/* Resize                                                              */
/* ------------------------------------------------------------------ */
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  if (composer) {
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(window.innerWidth, window.innerHeight);
  }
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
  updateNightSky(time, dt, currentNight);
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
  mine.update(time, dt, currentNight);
  shrine.update(time, dt, currentNight);
  mineWalk.update(time, dt, currentNight);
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
  if (composer) composer.render(dt);
  else renderer.render(scene, camera);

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
  composer,
  bloomPass,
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
  parts: { environment, factory, cabin, mall, river, people, mine, shrine, mineWalk },
  quest: {
    get state() {
      return {
        state: quest.state,
        done: quest.done,
        total: QUEST_STEPS.length,
        steps: QUEST_STEPS.map((step, i) => ({ key: step.key, title: step.title, done: i < quest.done })),
      };
    },
    start: () => handleQuestClick('order'),
    click: (key) => handleQuestClick(key),
    target: (key) => factory.questTargetPosition(key),
    focus: (key) => focusQuestTarget(key),
    get line() { return factory.lineStatus; },
    get goldenReady() { return factory.goldenReady; },
    setLineMode: (mode) => factory.setLineMode(mode),
  },
};
