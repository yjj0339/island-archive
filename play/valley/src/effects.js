import * as THREE from 'three';
import { glowTexture, smokeTexture } from './textures.js';

const smokeVertex = /* glsl */ `
  attribute float aAlpha;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (320.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const smokeFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.06, d);
    gl_FragColor = vec4(uColor, a * vAlpha * uOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createSmoke({
  count = 44,
  origin = new THREE.Vector3(),
  spread = 1.1,
  rise = 2.4,
  drift = 0.35,
  size = 4.2,
  color = 0xd8dfe3,
  opacity = 0.26,
} = {}) {
  const positions = new Float32Array(count * 3);
  const alphas = new Float32Array(count);
  const sizes = new Float32Array(count);
  const velocities = [];
  const lives = new Float32Array(count);
  const maxLives = new Float32Array(count);

  const reset = (i, initial = false) => {
    positions[i * 3] = origin.x + (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = origin.y + (initial ? Math.random() * 6 : Math.random() * 0.3);
    positions[i * 3 + 2] = origin.z + (Math.random() - 0.5) * spread;
    velocities[i].set((Math.random() - 0.5) * drift, rise * (0.7 + Math.random() * 0.6), (Math.random() - 0.5) * drift);
    maxLives[i] = 3.5 + Math.random() * 3.2;
    lives[i] = initial ? Math.random() * maxLives[i] : 0;
    sizes[i] = size * (0.62 + Math.random() * 0.85);
  };

  for (let i = 0; i < count; i++) velocities.push(new THREE.Vector3());
  for (let i = 0; i < count; i++) reset(i, true);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    },
    vertexShader: smokeVertex,
    fragmentShader: smokeFragment,
    transparent: true,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  function update(dt) {
    for (let i = 0; i < count; i++) {
      lives[i] += dt;
      const v = velocities[i];
      positions[i * 3] += v.x * dt;
      positions[i * 3 + 1] += v.y * dt;
      positions[i * 3 + 2] += v.z * dt;
      v.x += dt * 0.06 * Math.sin(performance.now() * 0.001 + i);
      v.y *= 1 + dt * 0.05;
      const k = lives[i] / maxLives[i];
      if (k >= 1) reset(i);
      const fade = Math.min(1, k * 4) * Math.max(0, 1 - k);
      alphas[i] = fade;
      sizes[i] += dt * 0.55;
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.aAlpha.needsUpdate = true;
    geometry.attributes.aSize.needsUpdate = true;
  }

  return { points, update };
}

const sparkVertex = /* glsl */ `
  attribute float aAlpha;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = 2.3 * (240.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`;

const sparkFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, a * vAlpha);
  }
`;

export function createSparks({ count = 110, origin = new THREE.Vector3(), power = 3.2, color = 0xffa64d } = {}) {
  const positions = new Float32Array(count * 3);
  const alphas = new Float32Array(count);
  const velocities = [];
  const lives = new Float32Array(count);

  const reset = (i) => {
    positions[i * 3] = origin.x;
    positions[i * 3 + 1] = origin.y;
    positions[i * 3 + 2] = origin.z;
    velocities[i].set(
      (Math.random() - 0.5) * power,
      Math.random() * power * 0.75,
      (Math.random() - 0.5) * power
    );
    lives[i] = 0.3 + Math.random() * 0.7;
    alphas[i] = 1;
  };

  for (let i = 0; i < count; i++) velocities.push(new THREE.Vector3());
  for (let i = 0; i < count; i++) {
    reset(i);
    lives[i] = Math.random() * 0.8;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aAlpha', new THREE.BufferAttribute(alphas, 1));

  const material = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) } },
    vertexShader: sparkVertex,
    fragmentShader: sparkFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  function update(dt) {
    for (let i = 0; i < count; i++) {
      lives[i] -= dt;
      if (lives[i] <= 0) reset(i);
      const v = velocities[i];
      positions[i * 3] += v.x * dt;
      positions[i * 3 + 1] += v.y * dt;
      positions[i * 3 + 2] += v.z * dt;
      v.y -= 9.8 * dt;
      alphas[i] = Math.max(0, lives[i] * 1.8);
    }
    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.aAlpha.needsUpdate = true;
  }

  return { points, update };
}

export function createGlowSprite({ color = 0xffd48a, scale = 4, opacity = 0 } = {}) {
  const material = new THREE.SpriteMaterial({
    map: glowTexture(),
    color,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    opacity,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(scale, scale, 1);
  return sprite;
}

export function createSmokeTexture() {
  return smokeTexture();
}
