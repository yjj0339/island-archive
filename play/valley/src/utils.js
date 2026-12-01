import * as THREE from 'three';

/* ---------- deterministic randomness ---------- */
export function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createRng(seed = 1337) {
  const next = mulberry32(seed);
  return {
    next,
    range: (min, max) => min + (max - min) * next(),
    int: (min, max) => Math.floor(min + (max - min + 1) * next()),
    pick: (arr) => arr[Math.min(arr.length - 1, Math.floor(next() * arr.length))],
    chance: (p) => next() < p,
  };
}

export const lerp = THREE.MathUtils.lerp;
export const clamp = THREE.MathUtils.clamp;
export const damp = THREE.MathUtils.damp;
export const smoothstep = THREE.MathUtils.smoothstep;

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ---------- geometry helpers ---------- */
export function curveFromPoints(points, closed = false, tension = 0.4) {
  return new THREE.CatmullRomCurve3(
    points.map((p) => {
      if (p.isVector3) return p.clone();
      if (p.length === 2) return new THREE.Vector3(p[0], 0, p[1]);
      return new THREE.Vector3(p[0], p[1], p[2]);
    }),
    closed,
    'catmullrom',
    tension
  );
}

/**
 * Flat ribbon (road / river / etc.) that follows a curve on the XZ plane.
 */
export function ribbonGeometry(curve, width, { y = 0.03, segments = 260 } = {}) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const half = width * 0.5;
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t);
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const l = p.clone().addScaledVector(side, half);
    const r = p.clone().addScaledVector(side, -half);
    positions.push(l.x, y + p.y, l.z, r.x, y + p.y, r.z);
    uvs.push(0, t * 12, 1, t * 12);
    if (i < segments) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function makeCanvasTexture(w, h, draw, { repeat = [1, 1], anisotropy = 8 } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  draw(ctx, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat[0], repeat[1]);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
}

export function setShadows(object, cast = true, receive = true) {
  object.traverse((child) => {
    if (child.isMesh) {
      const transparent = Array.isArray(child.material)
        ? child.material.some((m) => m.transparent)
        : Boolean(child.material && child.material.transparent);
      child.castShadow = cast && !transparent;
      child.receiveShadow = receive;
    }
  });
  return object;
}

/* ---------- HUD label sprite ---------- */
export function createLabelSprite({ title, subtitle = '', accent = '#79e6ff', width = 512, height = 168 }) {
  const texture = makeCanvasTexture(
    width,
    height,
    (ctx) => {
      ctx.clearRect(0, 0, width, height);
      const r = 26;
      ctx.beginPath();
      ctx.moveTo(r, 6);
      ctx.lineTo(width - r, 6);
      ctx.quadraticCurveTo(width - 6, 6, width - 6, r);
      ctx.lineTo(width - 6, height - r);
      ctx.quadraticCurveTo(width - 6, height - 6, width - r, height - 6);
      ctx.lineTo(r, height - 6);
      ctx.quadraticCurveTo(6, height - 6, 6, height - r);
      ctx.lineTo(6, r);
      ctx.quadraticCurveTo(6, 6, r, 6);
      ctx.closePath();
      ctx.fillStyle = 'rgba(5, 14, 22, 0.82)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = accent;
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.fillRect(28, height * 0.5 - 24, 5, 48);

      ctx.fillStyle = '#f2fbff';
      ctx.font = '600 58px "Microsoft YaHei", "Segoe UI", sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(title, 52, height * 0.42);

      if (subtitle) {
        ctx.fillStyle = 'rgba(183, 226, 240, 0.78)';
        ctx.font = '500 24px "Segoe UI", "Microsoft YaHei", sans-serif';
        ctx.fillText(subtitle, 54, height * 0.73);
      }
    },
    { repeat: [1, 1] }
  );
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    opacity: 0.94,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(20, 6.5, 1);
  sprite.renderOrder = 30;
  return sprite;
}
