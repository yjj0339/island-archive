/* Pool Pals — interactive 3D pool (Three.js) */
(function () {
  'use strict';

  var THREE = window.THREE;
  if (!THREE) return;

  var PALETTES = {
    light: {
      deck: 0xf9e8c8, wall: 0x8ad6f2, waterA: 0x1c93c9, waterB: 0x7cdcf6, foam: 0xf3feff,
      deep: 0x0b5f83, caustic: 0xd8fbff, skyA: 0xfff4dc, skyB: 0xc6f1ff,
      hemiSky: 0xfff7e8, hemiGround: 0x63b6d6, hemiIntensity: 1.3,
      dirColor: 0xffffff, dirIntensity: 2.2, ambient: 0xffffff, ambientIntensity: 0.32,
      exposure: 0.99, night: 0
    },
    dark: {
      deck: 0x22375f, wall: 0x1f5f8b, waterA: 0x0e4c86, waterB: 0x2fa6cf, foam: 0xcaf8ff,
      deep: 0x052b46, caustic: 0x9beeff, skyA: 0x081630, skyB: 0x1d4a72,
      hemiSky: 0x33528a, hemiGround: 0x06182c, hemiIntensity: 0.9,
      dirColor: 0xc8ddff, dirIntensity: 1.7, ambient: 0x9ab8ef, ambientIntensity: 0.46,
      exposure: 1.1, night: 1
    }
  };

  function makeTileTexture(dark) {
    var c = document.createElement('canvas');
    c.width = c.height = 1024;
    var ctx = c.getContext('2d');
    ctx.fillStyle = dark ? '#0d3352' : '#5cb9dc';
    ctx.fillRect(0, 0, 1024, 1024);
    var n = 8;
    var s = 1024 / n;
    for (var y = 0; y < n; y += 1) {
      for (var x = 0; x < n; x += 1) {
        var alt = (x + y) % 2 === 0;
        var jitter = ((x * 7 + y * 13) % 5) / 100;
        ctx.fillStyle = dark
          ? (alt ? '#15527d' : '#11476e')
          : (alt ? '#7dd2ec' : '#63bfe0');
        ctx.globalAlpha = 1 - jitter;
        ctx.fillRect(x * s + 4, y * s + 4, s - 8, s - 8);
        ctx.globalAlpha = 1;
        ctx.fillStyle = 'rgba(255,255,255,' + (alt ? 0.2 : 0.08) + ')';
        ctx.fillRect(x * s + 8, y * s + 8, s - 16, 6);
      }
    }
    ctx.strokeStyle = dark ? 'rgba(2,20,36,0.7)' : 'rgba(16,104,146,0.3)';
    ctx.lineWidth = 5;
    for (var i = 0; i <= n; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * s, 0);
      ctx.lineTo(i * s, 1024);
      ctx.moveTo(0, i * s);
      ctx.lineTo(1024, i * s);
      ctx.stroke();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(0.25, 0.25);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function roundedRectPoints(w, h, r, reverse) {
    var pts = [];
    function corner(cx, cy, start, end) {
      for (var i = 0; i <= 7; i += 1) {
        var a = start + (end - start) * (i / 7);
        pts.push(new THREE.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
      }
    }
    corner(w / 2 - r, -h / 2 + r, -Math.PI / 2, 0);
    corner(w / 2 - r, h / 2 - r, 0, Math.PI / 2);
    corner(-w / 2 + r, h / 2 - r, Math.PI / 2, Math.PI);
    corner(-w / 2 + r, -h / 2 + r, Math.PI, Math.PI * 1.5);
    if (reverse) pts.reverse();
    return pts;
  }

  function ringShape(w, h, r, innerW, innerH, innerR) {
    var shape = new THREE.Shape(roundedRectPoints(w, h, r, false));
    shape.holes.push(new THREE.Path(roundedRectPoints(innerW, innerH, innerR, true)));
    return shape;
  }

  function makeSparkleTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 64;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    var tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSoftShadowTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, 'rgba(10, 30, 50, 0.62)');
    g.addColorStop(0.55, 'rgba(10, 30, 50, 0.26)');
    g.addColorStop(1, 'rgba(10, 30, 50, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    var tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeGlowTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var ctx = c.getContext('2d');
    var g = ctx.createRadialGradient(64, 64, 0, 64, 64, 62);
    g.addColorStop(0, 'rgba(255, 236, 160, 0.85)');
    g.addColorStop(0.45, 'rgba(255, 214, 110, 0.32)');
    g.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    var tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makePawTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 512;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(256, 322, 92, 78, 0, 0, Math.PI * 2);
    ctx.fill();
    [[160, 205, 34, 46, -0.5], [224, 162, 34, 48, -0.2], [296, 162, 34, 48, 0.2], [360, 205, 34, 46, 0.5]].forEach(function (t) {
      ctx.beginPath();
      ctx.ellipse(t[0], t[1], t[2], t[3], t[4], 0, Math.PI * 2);
      ctx.fill();
    });
    var tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function init(options) {
    var canvas = options.canvas;
    if (!canvas) return null;

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (err) {
      return null;
    }

    var container = canvas.parentElement;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
    var target = new THREE.Vector3(0, 0.62, 0);
    var orbit = { theta: 0.16, phi: 0.86, radius: 12.2 };
    var goal = { theta: 0.16, phi: 0.86 };
    var radiusGoal = 12.2;
    var fovGoal = 35;
    var autoRotate = true;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dragging = false;
    var pointerMoved = 0;
    var touchMode = false;
    var lastX = 0;
    var lastY = 0;
    var visible = true;
    var selectedId = options.products[0].id;
    var currentTheme = 'light';
    var time = 0;
    var lastTime = 0;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;
    if ('toneMapping' in renderer) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
    }

    var envRT = null;
    function buildEnvironment(theme) {
      if (!THREE.PMREMGenerator) return;
      var c = document.createElement('canvas');
      c.width = 1024;
      c.height = 512;
      var ctx = c.getContext('2d');
      var night = theme === 'dark';
      var grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, night ? '#050d1f' : '#fff8e9');
      grad.addColorStop(0.4, night ? '#0c2140' : '#ddf6ff');
      grad.addColorStop(0.55, night ? '#1a476d' : '#a9e7ff');
      grad.addColorStop(1, night ? '#04101f' : '#4fb7e6');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);

      var sx = 720;
      var sy = 130;
      var sunGrad = ctx.createRadialGradient(sx, sy, 2, sx, sy, 220);
      sunGrad.addColorStop(0, night ? 'rgba(196,226,255,0.9)' : 'rgba(255,253,236,1)');
      sunGrad.addColorStop(0.18, night ? 'rgba(150,200,255,0.42)' : 'rgba(255,247,210,0.62)');
      sunGrad.addColorStop(1, 'rgba(255,248,214,0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, 1024, 512);

      ctx.globalAlpha = night ? 0.16 : 0.4;
      ctx.fillStyle = night ? '#7ea9d8' : '#ffffff';
      for (var i = 0; i < 5; i += 1) {
        ctx.beginPath();
        ctx.ellipse(120 + i * 210, 250 + (i % 2) * 38, 150, 22 + i * 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      var tex = new THREE.CanvasTexture(c);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
      var pmrem = new THREE.PMREMGenerator(renderer);
      var rt = pmrem.fromEquirectangular(tex);
      if (envRT) envRT.dispose();
      envRT = rt;
      scene.environment = rt.texture;
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.7;
      tex.dispose();
      pmrem.dispose();
    }
    buildEnvironment('light');

    scene.add(camera);
    var ambient = new THREE.AmbientLight(0xffffff, 0.34);
    scene.add(ambient);
    var hemi = new THREE.HemisphereLight(0xfff7e8, 0x63b6d6, 1.35);
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(0xffffff, 2.35);
    sun.position.set(5.4, 9.2, 4.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -7;
    sun.shadow.camera.right = 7;
    sun.shadow.camera.top = 7;
    sun.shadow.camera.bottom = -7;
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 26;
    sun.shadow.bias = -0.00035;
    sun.shadow.radius = 3;
    scene.add(sun);

    var fill = new THREE.DirectionalLight(0xffe8c4, 0.34);
    fill.position.set(-6, 4.5, -3.4);
    scene.add(fill);

    var nightPink = new THREE.PointLight(0xff7fb6, 0, 16, 2);
    nightPink.position.set(-3.2, 2.6, -1.4);
    scene.add(nightPink);
    var nightBlue = new THREE.PointLight(0x5dc7ff, 0, 16, 2);
    nightBlue.position.set(3.4, 2.4, 1.6);
    scene.add(nightBlue);
    var nightWarm = new THREE.PointLight(0xffb27a, 0, 15, 2);
    nightWarm.position.set(-1.6, 2.0, 2.8);
    scene.add(nightWarm);

    var selectLight = new THREE.PointLight(0xfff0c0, 0.9, 9, 2);
    selectLight.position.set(-2.72, 2.4, 0.72);
    scene.add(selectLight);

    var deckMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff1d4, roughness: 0.6, metalness: 0, clearcoat: 0.22, clearcoatRoughness: 0.65, envMapIntensity: 0.38
    });
    var wallMat = new THREE.MeshStandardMaterial({
      color: 0x8ad6f2, roughness: 0.3, metalness: 0.04, envMapIntensity: 0.72
    });

    var deckGeo = new THREE.ExtrudeGeometry(ringShape(11.4, 7.8, 1.1, 9.9, 6.3, 0.78), {
      depth: 0.36, bevelEnabled: true, bevelSize: 0.045, bevelThickness: 0.045, bevelSegments: 3, curveSegments: 12
    });
    deckGeo.rotateX(-Math.PI / 2);
    var deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.y = 0.02;
    deck.receiveShadow = true;
    scene.add(deck);

    var copingMat = new THREE.MeshPhysicalMaterial({
      color: 0xfffaf0, roughness: 0.34, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.4, envMapIntensity: 0.55
    });
    var copingGeo = new THREE.ExtrudeGeometry(ringShape(10.08, 6.48, 0.84, 9.94, 6.34, 0.78), {
      depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.025, bevelSegments: 2, curveSegments: 12
    });
    copingGeo.rotateX(-Math.PI / 2);
    var coping = new THREE.Mesh(copingGeo, copingMat);
    coping.position.y = 0.17;
    coping.receiveShadow = true;
    scene.add(coping);

    var wallGeo = new THREE.ExtrudeGeometry(ringShape(10.02, 6.42, 0.8, 9.84, 6.24, 0.72), {
      depth: 1.16, bevelEnabled: false, curveSegments: 12
    });
    wallGeo.rotateX(-Math.PI / 2);
    var poolWall = new THREE.Mesh(wallGeo, wallMat);
    poolWall.position.y = -1.04;
    poolWall.receiveShadow = true;
    scene.add(poolWall);

    var floorTexLight = makeTileTexture(false);
    var floorTexDark = makeTileTexture(true);
    var maxAniso = renderer.capabilities && renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4;
    floorTexLight.anisotropy = maxAniso;
    floorTexDark.anisotropy = maxAniso;
    var floorMat = new THREE.MeshStandardMaterial({
      map: floorTexLight, roughness: 0.38, metalness: 0.02, envMapIntensity: 0.55
    });
    var floorGeo = new THREE.ShapeGeometry(new THREE.Shape(roundedRectPoints(9.9, 6.3, 0.78, false)), 24);
    floorGeo.rotateX(-Math.PI / 2);
    var floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -1.02;
    floor.receiveShadow = true;
    scene.add(floor);

    var causticUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0xd8fbff) },
      uOpacity: { value: 0.16 }
    };
    var causticMat = new THREE.ShaderMaterial({
      uniforms: causticUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uColor;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'float band(vec2 p, float t) {',
        '  float a = sin(p.x * 2.6 + t + sin(p.y * 1.9 - t * 0.7));',
        '  float b = sin(p.y * 2.2 - t * 0.85 + sin(p.x * 1.6 + t * 0.6));',
        '  return abs(a * b);',
        '}',
        'void main() {',
        '  vec2 p = vUv * 5.0;',
        '  float c1 = band(p, uTime * 0.35);',
        '  float c2 = band(p * 1.35 + 2.7, uTime * 0.42 + 1.7);',
        '  float v = pow(min(1.0, c1 * 0.8 + c2 * 0.55), 4.2);',
        '  vec2 n = vUv;',
        '  float edge = min(min(n.x, 1.0 - n.x), min(n.y, 1.0 - n.y));',
        '  v *= smoothstep(0.0, 0.08, edge);',
        '  gl_FragColor = vec4(uColor, v * uOpacity);',
        '}'
      ].join('\n')
    });
    var causticPlane = new THREE.Mesh(floorGeo.clone(), causticMat);
    causticPlane.position.y = -0.98;
    causticPlane.renderOrder = 2;
    scene.add(causticPlane);

    var wallCausticUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0xd8fbff) },
      uOpacity: { value: 0.4 }
    };
    var wallCausticMat = new THREE.ShaderMaterial({
      uniforms: wallCausticUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      vertexShader: [
        'varying vec2 vUv;',
        'void main() {',
        '  vUv = uv;',
        '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec3 uColor;',
        'uniform float uOpacity;',
        'varying vec2 vUv;',
        'float band(vec2 p, float t) {',
        '  float a = sin(p.x * 3.2 + t * 0.95 + sin(p.y * 2.2 - t * 0.6));',
        '  float b = sin(p.y * 2.9 - t * 0.75 + sin(p.x * 1.8 + t * 0.85));',
        '  return abs(a * b);',
        '}',
        'void main() {',
        '  vec2 p = vUv * vec2(6.0, 2.0);',
        '  float c1 = band(p, uTime * 0.5);',
        '  float c2 = band(p * 1.4 + 3.1, uTime * 0.4 + 2.0);',
        '  float v = pow(min(1.0, c1 * 0.75 + c2 * 0.5), 3.0);',
        '  float vert = smoothstep(0.12, 1.0, vUv.y);',
        '  float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));',
        '  v *= smoothstep(0.0, 0.12, edge) * vert;',
        '  gl_FragColor = vec4(uColor, v * uOpacity);',
        '}'
      ].join('\n')
    });
    [
      { w: 8.3, h: 0.96, x: 0, z: -3.115, ry: 0 },
      { w: 4.7, h: 0.96, x: -4.915, z: 0, ry: Math.PI / 2 },
      { w: 4.7, h: 0.96, x: 4.915, z: 0, ry: -Math.PI / 2 }
    ].forEach(function (strip) {
      var mesh = new THREE.Mesh(new THREE.PlaneGeometry(strip.w, strip.h), wallCausticMat);
      mesh.position.set(strip.x, -0.52, strip.z);
      mesh.rotation.y = strip.ry;
      mesh.renderOrder = 3;
      scene.add(mesh);
    });

    var pawTex = makePawTexture();
    var pawMat = new THREE.MeshBasicMaterial({
      map: pawTex, transparent: true, opacity: 0.18, depthWrite: false, color: 0xffffff
    });
    var pawGeo = new THREE.PlaneGeometry(0.62, 0.62);
    [
      [-2.2, -2.28, 0.5], [-1.5, -1.98, -0.3], [-0.78, -1.75, 0.4],
      [-0.04, -1.6, -0.35], [0.7, -1.52, 0.45], [1.42, -1.66, -0.4]
    ].forEach(function (p) {
      var paw = new THREE.Mesh(pawGeo, pawMat);
      paw.rotation.x = -Math.PI / 2;
      paw.rotation.z = p[2];
      paw.position.set(p[0], -0.962, p[1]);
      paw.renderOrder = 3;
      scene.add(paw);
    });

    var rippleA = new THREE.Vector4(0, 0, -10, 0);
    var rippleB = new THREE.Vector4(0, 0, -10, 0);
    var rippleCursor = 0;
    var waterUniforms = {
      uTime: { value: 0 },
      uRippleA: { value: rippleA },
      uRippleB: { value: rippleB },
      uColorA: { value: new THREE.Color(0x1486c4) },
      uColorB: { value: new THREE.Color(0x7cdcf6) },
      uDeep: { value: new THREE.Color(0x0a5f93) },
      uFoam: { value: new THREE.Color(0xf3feff) },
      uSkyA: { value: new THREE.Color(0xfff4dc) },
      uSkyB: { value: new THREE.Color(0xc6f1ff) },
      uNight: { value: 0 },
      uSunDir: { value: new THREE.Vector3(5.4, 9.2, 4.2).normalize() }
    };
    var waterMat = new THREE.ShaderMaterial({
      uniforms: waterUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: [
        'uniform float uTime;',
        'uniform vec4 uRippleA;',
        'uniform vec4 uRippleB;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying vec3 vNormalW;',
        'varying float vHeight;',
        'float ripH(vec2 q, vec4 r) {',
        '  float age = uTime - r.z;',
        '  if (age < 0.0 || age > 2.8) return 0.0;',
        '  float d = length(q - r.xy);',
        '  float front = age * 2.3;',
        '  float band = smoothstep(0.24, 0.0, abs(d - front));',
        '  return sin((d - front) * 10.0) * band * (1.0 - age / 2.8) * r.w;',
        '}',
        'void main() {',
        '  vUv = uv;',
        '  vec3 p = position;',
        '  float t = uTime;',
        '  float h = sin(p.x * 1.7 + t * 1.05) * 0.034',
        '    + sin(p.y * 2.1 - t * 0.9) * 0.027',
        '    + sin((p.x + p.y) * 1.35 + t * 1.5) * 0.018',
        '    + sin((p.x - p.y) * 2.7 - t * 1.2) * 0.01',
        '    + sin(p.x * 3.7 + p.y * 2.9 + t * 2.4) * 0.008;',
        '  p.z += h;',
        '  float dx = cos(p.x * 1.7 + t * 1.05) * 1.7 * 0.034',
        '    + cos((p.x + p.y) * 1.35 + t * 1.5) * 1.35 * 0.018',
        '    + cos((p.x - p.y) * 2.7 - t * 1.2) * 2.7 * 0.01',
        '    + cos(p.x * 3.7 + p.y * 2.9 + t * 2.4) * 3.7 * 0.008;',
        '  float dy = cos(p.y * 2.1 - t * 0.9) * 2.1 * 0.027',
        '    + cos((p.x + p.y) * 1.35 + t * 1.5) * 1.35 * 0.018',
        '    - cos((p.x - p.y) * 2.7 - t * 1.2) * 2.7 * 0.01',
        '    + cos(p.x * 3.7 + p.y * 2.9 + t * 2.4) * 2.9 * 0.008;',
        '  vec2 wq = (modelMatrix * vec4(p.xy, 0.0, 1.0)).xz;',
        '  p.z += (ripH(wq, uRippleA) + ripH(wq, uRippleB)) * 0.05;',
        '  vec3 n = normalize(vec3(-dx, -dy, 1.0));',
        '  vNormalW = normalize(mat3(modelMatrix) * n);',
        '  vec4 wp = modelMatrix * vec4(p, 1.0);',
        '  vWorldPos = wp.xyz;',
        '  vHeight = h;',
        '  gl_Position = projectionMatrix * viewMatrix * wp;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime;',
        'uniform vec4 uRippleA;',
        'uniform vec4 uRippleB;',
        'uniform vec3 uColorA;',
        'uniform vec3 uColorB;',
        'uniform vec3 uDeep;',
        'uniform vec3 uFoam;',
        'uniform vec3 uSkyA;',
        'uniform vec3 uSkyB;',
        'uniform vec3 uSunDir;',
        'uniform float uNight;',
        'varying vec2 vUv;',
        'varying vec3 vWorldPos;',
        'varying vec3 vNormalW;',
        'varying float vHeight;',
        'float causticBand(vec2 p, float t) {',
        '  float a = sin(p.x * 3.1 + t * 1.2 + sin(p.y * 2.3 - t * 0.8));',
        '  float b = sin(p.y * 2.7 - t * 0.95 + sin(p.x * 1.9 + t * 1.1));',
        '  return pow(1.0 - abs(a * b), 32.0);',
        '}',
        'float rippleRing(vec2 q, vec4 r) {',
        '  float age = uTime - r.z;',
        '  if (age < 0.0 || age > 2.8) return 0.0;',
        '  float d = length(q - r.xy);',
        '  float front = age * 2.3;',
        '  float band = smoothstep(0.14, 0.0, abs(d - front));',
        '  return band * (1.0 - age / 2.8) * r.w;',
        '}',
        'void main() {',
        '  vec2 uv = vUv;',
        '  vec3 N = normalize(vNormalW);',
        '  vec3 V = normalize(cameraPosition - vWorldPos);',
        '  float ndv = clamp(dot(N, V), 0.0, 1.0);',
        '  float fres = pow(1.0 - ndv, 4.0);',
        '  vec2 q = uv * 2.0 - 1.0;',
        '  float dist = length(q * vec2(0.88, 1.08));',
        '  float shallow = smoothstep(0.08, 1.04, dist);',
        '  vec3 body = mix(uColorA, uDeep, 0.72 * (1.0 - shallow));',
        '  body = mix(body, uColorB, shallow * 0.34);',
        '  vec3 R = reflect(-V, N);',
        '  float skyT = clamp(R.y * 0.5 + 0.5, 0.0, 1.0);',
        '  vec3 sky = mix(uSkyB, uSkyA, skyT);',
        '  sky += uFoam * pow(max(dot(R, normalize(uSunDir)), 0.0), 12.0) * (0.18 + uNight * 0.22);',
        '  sky = mix(sky, uColorA, 0.38);',
        '  vec3 col = mix(body, sky, 0.06 + fres * 0.22);',
        '  float c1 = causticBand(uv * 3.4, uTime * 0.55);',
        '  float c2 = causticBand(uv * 6.0 + 3.1, uTime * 0.8 + 1.7);',
        '  float c3 = causticBand(uv * 8.8 - 2.4, uTime * 1.15 + 4.2);',
        '  float caustic = max(max(c1, c2 * 0.7), c3 * 0.45);',
        '  col += uFoam * caustic * (0.13 + 0.09 * (1.0 - shallow));',
        '  vec3 L = normalize(uSunDir);',
        '  vec3 H = normalize(L + V);',
        '  float spec = pow(max(dot(N, H), 0.0), 220.0);',
        '  float sheen = pow(max(dot(N, H), 0.0), 26.0) * 0.16;',
        '  float glint = smoothstep(0.8, 1.0, sin(uv.x * 64.0 + sin(uv.y * 41.0 + uTime * 0.7) * 2.4) * 0.5 + 0.5);',
        '  col += uFoam * (spec * (0.7 + glint * (0.7 + uNight * 0.5)) + sheen);',
        '  float shimmer = sin((uv.x + uv.y) * 118.0 + uTime * 2.1) * 0.5 + 0.5;',
        '  col += uFoam * pow(shimmer, 26.0) * 0.055 * shallow;',
        '  float edge = min(min(uv.x, 1.0 - uv.x), min(uv.y, 1.0 - uv.y));',
        '  float wob = 0.005 + 0.003 * sin(uTime * 1.2 + uv.x * 38.0);',
        '  float foamBand = 1.0 - smoothstep(0.0, 0.04 + wob, edge);',
        '  float foamNoise = 0.55 + 0.45 * sin(uv.x * 72.0 + sin(uv.y * 51.0 + uTime * 0.9) * 3.0);',
        '  col = mix(col, uFoam, foamBand * (0.4 + 0.26 * foamNoise));',
        '  float crest = smoothstep(0.022, 0.052, vHeight);',
        '  col += uFoam * crest * 0.06;',
        '  float rip = rippleRing(vWorldPos.xz, uRippleA) + rippleRing(vWorldPos.xz, uRippleB);',
        '  col = mix(col, uFoam, clamp(rip * 0.72, 0.0, 0.8));',
        '  col -= uDeep * rip * 0.18;',
        '  float alpha = clamp(0.93 + shallow * 0.02 + fres * 0.04, 0.0, 0.98);',
        '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), alpha);',
        '}'
      ].join('\n')
    });
    var water = new THREE.Mesh(new THREE.PlaneGeometry(9.92, 6.32, 148, 96), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.18;
    water.renderOrder = 4;
    scene.add(water);

    var foamMat = new THREE.MeshBasicMaterial({
      color: 0xf3feff, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide
    });
    var foamShape = ringShape(9.97, 6.37, 0.8, 9.58, 5.98, 0.7);
    var foamRing = new THREE.Mesh(new THREE.ShapeGeometry(foamShape, 24), foamMat);
    foamRing.rotation.x = -Math.PI / 2;
    foamRing.position.y = 0.195;
    foamRing.renderOrder = 5;
    scene.add(foamRing);

    function makeBallTexture() {
      var c = document.createElement('canvas');
      c.width = 128;
      c.height = 64;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#fff7e8';
      ctx.fillRect(0, 0, 128, 64);
      var colors = ['#e2604a', '#2f8fa8', '#ffd447'];
      for (var i = 0; i < 6; i += 1) {
        ctx.fillStyle = colors[i % colors.length];
        ctx.fillRect(i * 128 / 6, 0, 128 / 6, 64);
      }
      ctx.fillStyle = '#fffdf5';
      ctx.fillRect(0, 25, 128, 14);
      var tex = new THREE.CanvasTexture(c);
      if ('colorSpace' in tex) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    var ballGeo = new THREE.SphereGeometry(0.17, 24, 18);
    var ballMat = new THREE.MeshStandardMaterial({ map: makeBallTexture(), roughness: 0.4, metalness: 0.02 });
    var splashGeo = new THREE.RingGeometry(0.2, 0.24, 48);
    var balls = [];
    var ballCursor = 0;
    for (var bi = 0; bi < 3; bi += 1) {
      var ballMesh = new THREE.Mesh(ballGeo, ballMat);
      ballMesh.visible = false;
      ballMesh.renderOrder = 6;
      scene.add(ballMesh);
      var splashMat = new THREE.MeshBasicMaterial({
        color: 0xf3feff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide
      });
      var splash = new THREE.Mesh(splashGeo, splashMat);
      splash.rotation.x = -Math.PI / 2;
      splash.position.y = 0.196;
      splash.visible = false;
      splash.renderOrder = 6;
      scene.add(splash);
      balls.push({ mesh: ballMesh, splash: splash, active: false, splashed: false, x: 0, z: 0, start: 0, splashStart: 0, phase: 0, bounce: false, bounceStart: 0, x0: 0, z0: 0 });
    }

    function emitRipple(x, z, strength) {
      var slot = rippleCursor % 2 === 0 ? rippleA : rippleB;
      rippleCursor += 1;
      slot.set(x, z, time, strength === undefined ? 1 : strength);
    }

    function tossBall(x, z) {
      if (typeof x !== 'number' || typeof z !== 'number') {
        x = (Math.random() * 2 - 1) * 3.2;
        z = (Math.random() * 2 - 1) * 2.0;
      }
      x = Math.max(-3.8, Math.min(3.8, x));
      z = Math.max(-2.5, Math.min(2.5, z));
      var b = balls[ballCursor % balls.length];
      ballCursor += 1;
      b.active = true;
      b.splashed = false;
      b.x = x;
      b.z = z;
      b.start = time;
      b.phase = Math.random() * Math.PI * 2;
      b.mesh.visible = true;
      b.mesh.position.set(x, 2.35, z);
      b.mesh.rotation.set(0, Math.random() * Math.PI * 2, 0);
      b.splash.visible = false;
      b.splash.material.opacity = 0;
      return true;
    }

    var sparkleTex = makeSparkleTexture();
    var shadowTex = makeSoftShadowTexture();
    var glowTex = makeGlowTexture();
    var sparkleCount = 130;
    var sparklePos = new Float32Array(sparkleCount * 3);
    var sparkleSeeds = [];
    for (var si = 0; si < sparkleCount; si += 1) {
      var sx = (Math.random() - 0.5) * 8.8;
      var sz = (Math.random() - 0.5) * 5.4;
      var sy = 0.2 + Math.random() * 1.25;
      sparklePos[si * 3] = sx;
      sparklePos[si * 3 + 1] = sy;
      sparklePos[si * 3 + 2] = sz;
      sparkleSeeds.push({ x: sx, z: sz, phase: Math.random() * Math.PI * 2, speed: 0.6 + Math.random() * 0.8 });
    }
    var sparkleGeo = new THREE.BufferGeometry();
    sparkleGeo.setAttribute('position', new THREE.BufferAttribute(sparklePos, 3));
    var sparkleMat = new THREE.PointsMaterial({
      size: 0.055, map: sparkleTex, transparent: true, opacity: 0.85, depthWrite: false,
      blending: THREE.AdditiveBlending, color: 0xffffff, sizeAttenuation: true
    });
    var sparkles = new THREE.Points(sparkleGeo, sparkleMat);
    scene.add(sparkles);

    function toyMat(color, extra) {
      return new THREE.MeshPhysicalMaterial(Object.assign({
        color: color,
        roughness: 0.44,
        metalness: 0,
        clearcoat: 0.55,
        clearcoatRoughness: 0.45,
        envMapIntensity: 0.62
      }, extra || {}));
    }

    function part(group, geo, material, x, y, z, rx, ry, rz, sx, sy, sz) {
      var m = new THREE.Mesh(geo, material);
      m.position.set(x || 0, y || 0, z || 0);
      m.rotation.set(rx || 0, ry || 0, rz || 0);
      m.scale.set(sx || 1, sy || 1, sz || 1);
      m.castShadow = true;
      m.receiveShadow = true;
      group.add(m);
      return m;
    }

    var darkMat = toyMat(0x1c2a4a, { roughness: 0.26, clearcoat: 0.8 });
    var whiteMat = toyMat(0xfffdf5, { roughness: 0.22, clearcoat: 0.9 });

    function makeDuck() {
      var g = new THREE.Group();
      var yellow = toyMat(0xffd447, { roughness: 0.38, clearcoat: 0.7 });
      var light = toyMat(0xffe88a, { roughness: 0.42 });
      var wing = toyMat(0xf2b62f, { roughness: 0.43 });
      var orange = toyMat(0xff8a3d, { roughness: 0.32, clearcoat: 0.85 });
      var orangeDark = toyMat(0xe0662a, { roughness: 0.4 });
      var pink = toyMat(0xff9fc5, { roughness: 0.5, clearcoat: 0.2 });

      part(g, new THREE.SphereGeometry(0.44, 40, 28), yellow, 0, 0.14, 0, 0, 0, 0, 1.34, 0.92, 1.04);
      part(g, new THREE.SphereGeometry(0.36, 32, 22), light, 0.07, 0.07, 0, 0, 0, 0, 1.1, 0.76, 0.94);
      part(g, new THREE.SphereGeometry(0.2, 28, 22), yellow, 0.3, 0.4, 0, 0, 0, 0, 0.95, 1.15, 0.95);
      part(g, new THREE.SphereGeometry(0.235, 36, 28), yellow, 0.42, 0.56, 0);

      part(g, new THREE.SphereGeometry(0.145, 26, 18), orange, 0.645, 0.55, 0, 0, 0, 0, 1.18, 0.36, 0.72);
      part(g, new THREE.SphereGeometry(0.118, 22, 16), orangeDark, 0.63, 0.505, 0, 0, 0, 0, 1.1, 0.26, 0.6);
      part(g, new THREE.SphereGeometry(0.036, 12, 10), orangeDark, 0.635, 0.555, 0.062);
      part(g, new THREE.SphereGeometry(0.036, 12, 10), orangeDark, 0.635, 0.555, -0.062);
      part(g, new THREE.SphereGeometry(0.011, 8, 8), darkMat, 0.688, 0.585, 0.03);
      part(g, new THREE.SphereGeometry(0.011, 8, 8), darkMat, 0.688, 0.585, -0.03);

      part(g, new THREE.ConeGeometry(0.12, 0.3, 18), yellow, -0.56, 0.34, 0, 0, 0, -0.95);
      [-1, 1].forEach(function (s) {
        part(g, new THREE.SphereGeometry(0.2, 26, 18), wing, -0.02, 0.15, s * 0.33, 0, 0, 0, 1.05, 0.6, 0.55);
        part(g, new THREE.SphereGeometry(0.09, 16, 12), wing, -0.05, 0.18, s * 0.405, 0, 0, 0, 1.35, 0.5, 0.4);
      });

      part(g, new THREE.SphereGeometry(0.04, 14, 12), darkMat, 0.6, 0.66, 0.118);
      part(g, new THREE.SphereGeometry(0.04, 14, 12), darkMat, 0.6, 0.66, -0.118);
      part(g, new THREE.SphereGeometry(0.014, 8, 8), whiteMat, 0.613, 0.673, 0.126);
      part(g, new THREE.SphereGeometry(0.014, 8, 8), whiteMat, 0.613, 0.673, -0.126);
      part(g, new THREE.SphereGeometry(0.062, 14, 12), pink, 0.56, 0.54, 0.195, 0, 0, 0, 1, 0.55, 0.28);
      part(g, new THREE.SphereGeometry(0.062, 14, 12), pink, 0.56, 0.54, -0.195, 0, 0, 0, 1, 0.55, 0.28);

      part(g, new THREE.ConeGeometry(0.05, 0.15, 10), yellow, 0.35, 0.775, 0.035, 0.2, 0, -0.18);
      part(g, new THREE.ConeGeometry(0.04, 0.12, 10), yellow, 0.43, 0.785, -0.045, 0.12, 0, 0.28);

      g.rotation.y = -1.22;
      g.scale.setScalar(1.1);
      return g;
    }

    function starShape(outer, inner) {
      var shape = new THREE.Shape();
      for (var i = 0; i < 10; i += 1) {
        var a = -Math.PI / 2 + i * Math.PI / 5;
        var r = i % 2 === 0 ? outer : inner;
        var x = Math.cos(a) * r;
        var y = Math.sin(a) * r;
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
      }
      shape.closePath();
      return shape;
    }

    function makeStar() {
      var g = new THREE.Group();
      var geo = new THREE.ExtrudeGeometry(starShape(0.6, 0.275), {
        depth: 0.2, bevelEnabled: true, bevelSegments: 5, bevelSize: 0.075, bevelThickness: 0.075, steps: 1
      });
      geo.center();
      part(g, geo, toyMat(0xffd447, { roughness: 0.36, clearcoat: 0.75 }));
      var faceGeo = new THREE.ShapeGeometry(starShape(0.43, 0.198), 10);
      faceGeo.translate(0, 0.012, 0);
      part(g, faceGeo, toyMat(0xffe88a, { roughness: 0.4, clearcoat: 0.5 }), 0, 0, 0.181);

      part(g, new THREE.SphereGeometry(0.036, 14, 12), darkMat, -0.135, 0.055, 0.191);
      part(g, new THREE.SphereGeometry(0.036, 14, 12), darkMat, 0.135, 0.055, 0.191);
      part(g, new THREE.SphereGeometry(0.012, 8, 8), whiteMat, -0.124, 0.068, 0.209);
      part(g, new THREE.SphereGeometry(0.012, 8, 8), whiteMat, 0.146, 0.068, 0.209);
      part(g, new THREE.TorusGeometry(0.078, 0.014, 8, 22, Math.PI), darkMat, 0, -0.012, 0.196, 0, 0, Math.PI);
      part(g, new THREE.SphereGeometry(0.045, 12, 10), toyMat(0xff9fc5, { roughness: 0.5 }), -0.235, -0.02, 0.181, 0, 0, 0, 1, 0.55, 0.3);
      part(g, new THREE.SphereGeometry(0.045, 12, 10), toyMat(0xff9fc5, { roughness: 0.5 }), 0.235, -0.02, 0.181, 0, 0, 0, 1, 0.55, 0.3);

      g.rotation.set(-0.16, 0.32, 0.05);
      g.scale.setScalar(1.05);
      return g;
    }

    function makeBone() {
      var g = new THREE.Group();
      var cream = toyMat(0xfff0d2, { roughness: 0.48, clearcoat: 0.45 });
      var creamDark = toyMat(0xf1d9b4, { roughness: 0.52, clearcoat: 0.3 });
      var pink = toyMat(0xff9fc5, { roughness: 0.46, clearcoat: 0.4 });
      part(g, new THREE.CapsuleGeometry(0.115, 0.78, 8, 22), cream, 0, 0, 0, 0, 0, Math.PI / 2);
      [-1, 1].forEach(function (sx) {
        part(g, new THREE.SphereGeometry(0.19, 28, 20), cream, sx * 0.47, 0.095, 0);
        part(g, new THREE.SphereGeometry(0.19, 28, 20), cream, sx * 0.47, -0.095, 0);
        part(g, new THREE.SphereGeometry(0.115, 20, 16), cream, sx * 0.56, 0, 0, 0, 0, 0, 0.9, 1, 1);
      });
      part(g, new THREE.TorusGeometry(0.126, 0.019, 10, 28), creamDark, -0.27, 0, 0, 0, Math.PI / 2, 0);
      part(g, new THREE.TorusGeometry(0.126, 0.019, 10, 28), creamDark, 0.27, 0, 0, 0, Math.PI / 2, 0);
      part(g, new THREE.TorusGeometry(0.122, 0.024, 10, 28), pink, 0, 0, 0, 0, Math.PI / 2, 0);

      part(g, new THREE.SphereGeometry(0.05, 14, 12), creamDark, 0, -0.008, 0.113, 0, 0, 0, 1.25, 0.95, 0.32);
      [-0.062, 0, 0.062].forEach(function (px) {
        part(g, new THREE.SphereGeometry(0.024, 10, 8), creamDark, px, 0.054, 0.113, 0, 0, 0, 0.8, 1, 0.32);
      });

      g.rotation.set(0.04, 0.42, -0.04);
      g.scale.setScalar(1.02);
      return g;
    }

    function makeDice() {
      var g = new THREE.Group();
      var blue = toyMat(0x5dc7ff, { roughness: 0.3, clearcoat: 0.9 });
      var blueDeep = toyMat(0x39a9e8, { roughness: 0.38, clearcoat: 0.7 });
      var geo = new THREE.ExtrudeGeometry(new THREE.Shape(roundedRectPoints(0.56, 0.56, 0.14, false)), {
        depth: 0.56, bevelEnabled: true, bevelSegments: 5, bevelSize: 0.085, bevelThickness: 0.085, steps: 1
      });
      geo.center();
      part(g, geo, blue);

      var faceGeo = new THREE.ShapeGeometry(new THREE.Shape(roundedRectPoints(0.44, 0.44, 0.1, false)));
      part(g, faceGeo, blueDeep, 0, 0, 0.368);

      var pipGeo = new THREE.SphereGeometry(0.048, 14, 12);
      var pipInsetGeo = new THREE.SphereGeometry(0.068, 14, 10);
      var pipInsetMat = toyMat(0x2f9bd6, { roughness: 0.44, clearcoat: 0.3 });
      [[-0.13, -0.13], [0.13, -0.13], [0, 0], [-0.13, 0.13], [0.13, 0.13]].forEach(function (p) {
        part(g, pipInsetGeo, pipInsetMat, p[0], p[1], 0.3695, 0, 0, 0, 1, 1, 0.12);
        part(g, pipGeo, whiteMat, p[0], p[1], 0.373, 0, 0, 0, 1, 1, 0.32);
      });
      [[-0.13, -0.1], [0, 0.01], [0.13, 0.12]].forEach(function (p) {
        part(g, pipInsetGeo, pipInsetMat, p[0], 0.3695, p[1], 0, 0, 0, 1, 0.12, 1);
        part(g, pipGeo, whiteMat, p[0], 0.373, p[1], 0, 0, 0, 1, 0.32, 1);
      });
      [[-0.13, -0.13], [0.13, -0.13], [-0.13, 0.13], [0.13, 0.13]].forEach(function (p) {
        part(g, pipInsetGeo, pipInsetMat, 0.3695, p[0], p[1], 0, 0, 0, 0.12, 1, 1);
        part(g, pipGeo, whiteMat, 0.373, p[0], p[1], 0, 0, 0, 0.32, 1, 1);
      });

      var rimGeo = new THREE.ShapeGeometry(ringShape(0.47, 0.47, 0.115, 0.435, 0.435, 0.095), 16);
      part(g, rimGeo, toyMat(0xb7ecff, { roughness: 0.2, clearcoat: 1 }), 0, 0, 0.371);
      g.rotation.set(-0.16, 0.48, 0.03);
      g.scale.setScalar(1.06);
      return g;
    }

    function arcShape(radius) {
      var s = new THREE.Shape();
      s.moveTo(-radius, 0);
      s.absarc(0, 0, radius, Math.PI, 0, true);
      s.lineTo(-radius, 0);
      return s;
    }

    function makeMelon() {
      var g = new THREE.Group();
      var baseY = -0.34;
      function slice(radius, depth, color, extra) {
        var geo = new THREE.ExtrudeGeometry(arcShape(radius), {
          depth: depth, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035,
          bevelSegments: 2, curveSegments: 40, steps: 1
        });
        geo.translate(0, 0, -depth / 2);
        part(g, geo, toyMat(color, extra), 0, baseY, 0);
      }
      slice(0.62, 0.28, 0x38b977, { roughness: 0.46, clearcoat: 0.45 });
      slice(0.545, 0.32, 0xfff3dc, { roughness: 0.55, clearcoat: 0.25 });
      slice(0.465, 0.36, 0xff7fb6, { roughness: 0.4, clearcoat: 0.65 });

      var stripeGeo = new THREE.BoxGeometry(0.018, 0.062, 0.024);
      var rindMat = toyMat(0x1e8c56, { roughness: 0.5, clearcoat: 0.3 });
      [0.35, 0.75, 1.15, 1.57, 1.99, 2.39, 2.79].forEach(function (a) {
        part(g, stripeGeo, rindMat, Math.cos(a) * 0.612, baseY + Math.sin(a) * 0.612, 0.181, 0, 0, a - Math.PI / 2);
      });

      var seedGeo = new THREE.SphereGeometry(0.035, 12, 10);
      [[-0.21, 0.11], [-0.11, 0.22], [0.01, 0.26], [0.13, 0.23], [0.23, 0.12], [0.06, 0.11], [-0.04, 0.05]].forEach(function (p) {
        part(g, seedGeo, darkMat, p[0], baseY + p[1], 0.218, 0, 0, 0, 1, 1.7, 0.36);
      });

      var shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, depthWrite: false });
      part(g, new THREE.SphereGeometry(0.05, 14, 10), shineMat, -0.2, baseY + 0.35, 0.222, 0, 0, -0.5, 2.2, 0.36, 0.2);
      part(g, new THREE.SphereGeometry(0.05, 14, 10), shineMat, 0.12, baseY + 0.4, 0.222, 0, 0, -0.2, 1.1, 0.3, 0.2);

      g.rotation.set(-0.16, 0.32, 0.01);
      g.scale.setScalar(0.98);
      return g;
    }

    function heartShape(k) {
      var shape = new THREE.Shape();
      shape.moveTo(0, -0.45 * k);
      shape.bezierCurveTo(-0.16 * k, -0.3 * k, -0.6 * k, -0.05 * k, -0.6 * k, 0.22 * k);
      shape.bezierCurveTo(-0.6 * k, 0.48 * k, -0.3 * k, 0.56 * k, -0.12 * k, 0.4 * k);
      shape.bezierCurveTo(-0.05 * k, 0.34 * k, 0, 0.25 * k, 0, 0.2 * k);
      shape.bezierCurveTo(0, 0.25 * k, 0.05 * k, 0.34 * k, 0.12 * k, 0.4 * k);
      shape.bezierCurveTo(0.3 * k, 0.56 * k, 0.6 * k, 0.48 * k, 0.6 * k, 0.22 * k);
      shape.bezierCurveTo(0.6 * k, -0.05 * k, 0.16 * k, -0.3 * k, 0, -0.45 * k);
      return shape;
    }

    function makeHeart() {
      var g = new THREE.Group();
      var geo = new THREE.ExtrudeGeometry(heartShape(1), {
        depth: 0.3, bevelEnabled: true, bevelSegments: 6, bevelSize: 0.095, bevelThickness: 0.095, steps: 1, curveSegments: 24
      });
      geo.center();
      part(g, geo, toyMat(0xff7fb6, { roughness: 0.34, clearcoat: 0.82 }));

      var innerGeo = new THREE.ShapeGeometry(heartShape(0.74), 24);
      innerGeo.translate(0, -0.055, 0);
      part(g, innerGeo, toyMat(0xffa6cd, { roughness: 0.4, clearcoat: 0.5 }), 0, 0, 0.252);

      part(g, new THREE.SphereGeometry(0.038, 14, 12), darkMat, -0.15, 0.045, 0.258);
      part(g, new THREE.SphereGeometry(0.038, 14, 12), darkMat, 0.15, 0.045, 0.258);
      part(g, new THREE.SphereGeometry(0.013, 8, 8), whiteMat, -0.138, 0.059, 0.278);
      part(g, new THREE.SphereGeometry(0.013, 8, 8), whiteMat, 0.162, 0.059, 0.278);
      part(g, new THREE.TorusGeometry(0.082, 0.014, 8, 22, Math.PI), darkMat, 0, -0.035, 0.262, 0, 0, Math.PI);
      part(g, new THREE.SphereGeometry(0.05, 14, 10), toyMat(0xffd1e4, { roughness: 0.5 }), -0.245, 0.0, 0.25, 0, 0, 0, 1, 0.6, 0.24);
      part(g, new THREE.SphereGeometry(0.05, 14, 10), toyMat(0xffd1e4, { roughness: 0.5 }), 0.245, 0.0, 0.25, 0, 0, 0, 1, 0.6, 0.24);

      var shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.34, depthWrite: false });
      part(g, new THREE.SphereGeometry(0.05, 14, 10), shineMat, -0.3, 0.27, 0.262, 0, 0, -0.62, 2.4, 0.32, 0.2);
      part(g, new THREE.SphereGeometry(0.05, 14, 10), shineMat, 0.3, 0.27, 0.262, 0, 0, 0.62, 2.4, 0.32, 0.2);

      g.rotation.set(-0.1, -0.34, 0.02);
      g.scale.setScalar(1.04);
      return g;
    }

    var built = {
      duck: makeDuck(),
      star: makeStar(),
      bone: makeBone(),
      dice: makeDice(),
      melon: makeMelon(),
      heart: makeHeart()
    };
    var layout = {
      duck: [-2.72, 0.72],
      star: [-1.18, -1.72],
      bone: [1.02, -1.94],
      dice: [2.76, -0.62],
      melon: [2.46, 1.4],
      heart: [0.34, 1.92]
    };
    var toys = {};
    var toyMeshes = [];
    var shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex, transparent: true, opacity: 0.28, depthWrite: false, color: 0x0a1e32
    });

    Object.keys(built).forEach(function (id, index) {
      var group = built[id];
      var pos = layout[id];
      group.scale.multiplyScalar(1.07);
      group.position.set(pos[0], 0.34, pos[1]);
      group.userData.toyId = id;
      group.rotation.y += (index % 2 === 0 ? 0.18 : -0.16);
      scene.add(group);
      toyMeshes.push(group);

      var shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), shadowMat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(pos[0], 0.188, pos[1]);
      shadow.renderOrder = 5;
      scene.add(shadow);

      var rippleMat = new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide
      });
      var ripple = new THREE.Mesh(new THREE.RingGeometry(0.37, 0.405, 64), rippleMat);
      ripple.rotation.x = -Math.PI / 2;
      ripple.position.set(pos[0], 0.192, pos[1]);
      ripple.renderOrder = 5;
      scene.add(ripple);

      var ripple2Mat = new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide
      });
      var ripple2 = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.48, 64), ripple2Mat);
      ripple2.rotation.x = -Math.PI / 2;
      ripple2.position.set(pos[0], 0.19, pos[1]);
      ripple2.renderOrder = 5;
      scene.add(ripple2);

      toys[id] = {
        group: group,
        shadow: shadow,
        ripple: ripple,
        rippleMat: rippleMat,
        ripple2: ripple2,
        ripple2Mat: ripple2Mat,
        baseY: 0.34,
        baseRotX: group.rotation.x,
        baseRotY: group.rotation.y,
        baseRotZ: group.rotation.z,
        baseScale: group.scale.x,
        phase: index * 1.7,
        currentScale: 1,
        targetScale: 1,
        knock: 0,
        knockVel: 0,
        knockX: 0,
        knockZ: 0
      };
    });

    function makeFloat(radius, tube, colors) {
      var g = new THREE.Group();
      var segs = 18;
      var arc = Math.PI * 2 / segs;
      for (var i = 0; i < segs; i += 1) {
        var geo = new THREE.TorusGeometry(radius, tube, 12, 8, arc * 1.03);
        var m = new THREE.Mesh(geo, toyMat(colors[i % colors.length], { roughness: 0.42, clearcoat: 0.7 }));
        m.rotation.z = i * arc;
        m.castShadow = true;
        m.receiveShadow = true;
        g.add(m);
      }
      var valve = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12), toyMat(0xfff6e3, { roughness: 0.3 }));
      valve.position.set(radius, 0.1, 0);
      g.add(valve);
      return g;
    }

    var floatA = makeFloat(0.5, 0.16, [0xff7fb6, 0xfff6e3]);
    floatA.rotation.x = -Math.PI / 2;
    floatA.position.set(-3.9, 0.22, 1.94);
    scene.add(floatA);

    var floatB = makeFloat(0.4, 0.135, [0x9ce8c5, 0xfff6e3]);
    floatB.rotation.x = -Math.PI / 2;
    floatB.position.set(3.84, 0.22, -1.9);
    scene.add(floatB);

    var highlightGroup = new THREE.Group();
    var highlightGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.5, 2.5),
      new THREE.MeshBasicMaterial({
        map: glowTex, transparent: true, opacity: 0.5, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide
      })
    );
    highlightGlow.rotation.x = -Math.PI / 2;
    highlightGlow.renderOrder = 6;
    highlightGroup.add(highlightGlow);

    var highlightRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.03, 10, 72),
      new THREE.MeshBasicMaterial({
        color: 0xffe37a, transparent: true, opacity: 0.9,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    highlightRing.rotation.x = -Math.PI / 2;
    highlightRing.position.y = 0.008;
    highlightRing.renderOrder = 7;
    highlightGroup.add(highlightRing);

    var highlightDash = new THREE.Mesh(
      new THREE.RingGeometry(0.9, 0.925, 72, 1),
      new THREE.MeshBasicMaterial({
        color: 0xfff6e3, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide
      })
    );
    highlightDash.rotation.x = -Math.PI / 2;
    highlightDash.position.y = 0.006;
    highlightDash.renderOrder = 6;
    highlightGroup.add(highlightDash);

    highlightGroup.position.set(layout.duck[0], 0.21, layout.duck[1]);
    scene.add(highlightGroup);

    /* ---------------------------------------------------------------
       Pool Hoops — steer a pal, chase squeaky pickups, shoot the hoop
       --------------------------------------------------------------- */
    var GAME_TIME = 60;
    var GAME_RANGE = 4.4;
    var game = {
      active: false,
      over: false,
      score: 0,
      best: 0,
      timeLeft: GAME_TIME,
      round: 0,
      shots: 0,
      made: 0,
      combo: 0,
      cooldown: 0,
      hitStop: 0,
      warning: false,
      moveX: 0,
      moveZ: 0,
      vx: 0,
      vz: 0,
      autoBefore: true,
      clock: 0,
      rippleClock: 0,
      hoopSpawn: 1,
      hoopFlash: 0,
      hoopRespawn: 0,
      hoop: null,
      shot: null,
      pickup: null,
      pickupTimer: 1.4,
      level: 0,
      target: 14,
      cfg: { time: GAME_TIME, target: 14, drift: 0, lanes: false, obstacles: false },
      bumpCd: 0
    };

    /* ---- level dressing: neon lane lines + drifting buoys ---- */
    var laneLines = new THREE.Group();
    laneLines.visible = false;
    scene.add(laneLines);
    [-1.92, 1.92].forEach(function (lx) {
      var strip = new THREE.Mesh(
        new THREE.PlaneGeometry(0.05, 5.7),
        new THREE.MeshBasicMaterial({
          color: 0x7df0ff, transparent: true, opacity: 0.52, depthWrite: false,
          blending: THREE.AdditiveBlending, side: THREE.DoubleSide
        })
      );
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(lx, 0.208, 0);
      strip.renderOrder = 5;
      laneLines.add(strip);
      for (var di = 0; di < 7; di += 1) {
        var dash = new THREE.Mesh(
          new THREE.PlaneGeometry(0.13, 0.34),
          new THREE.MeshBasicMaterial({
            color: 0xd6fbff, transparent: true, opacity: 0.72, depthWrite: false,
            blending: THREE.AdditiveBlending, side: THREE.DoubleSide
          })
        );
        dash.rotation.x = -Math.PI / 2;
        dash.position.set(lx, 0.212, -2.4 + di * 0.8);
        dash.renderOrder = 6;
        laneLines.add(dash);
      }
    });
    var hazards = [];
    function addHazard(x, z, phase, color) {
      var buoy = new THREE.Group();
      var ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.19, 0.06, 10, 26),
        new THREE.MeshStandardMaterial({ color: color, roughness: 0.3, metalness: 0.15, emissive: color, emissiveIntensity: 0.55 })
      );
      ring.rotation.x = Math.PI / 2;
      buoy.add(ring);
      var pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.034, 0.4, 8),
        new THREE.MeshStandardMaterial({ color: color, roughness: 0.4, emissive: color, emissiveIntensity: 0.8 })
      );
      pole.position.y = 0.2;
      buoy.add(pole);
      var cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xf4feff })
      );
      cap.position.y = 0.42;
      buoy.add(cap);
      var glow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.9),
        new THREE.MeshBasicMaterial({
          map: glowTex, transparent: true, opacity: 0.34, depthWrite: false,
          blending: THREE.AdditiveBlending, side: THREE.DoubleSide
        })
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.y = -0.2;
      buoy.add(glow);
      buoy.position.set(x, 0.24, z);
      buoy.visible = false;
      scene.add(buoy);
      hazards.push({ group: buoy, x: x, z: z, phase: phase, glow: glow });
    }
    addHazard(-1.55, 1.12, 0.0, 0xff7fb6);
    addHazard(1.62, -1.02, 2.1, 0x5dc7ff);
    addHazard(-1.48, -1.18, 4.2, 0xffd447);

    function gclamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

    function notifyGame(type, data) {
      if (!options.onGame) return;
      try { options.onGame(Object.assign({ type: type }, data || {})); } catch (err) {}
    }

    var hoopGroup = new THREE.Group();
    hoopGroup.visible = false;
    scene.add(hoopGroup);

    var hoopMat = new THREE.MeshStandardMaterial({
      color: 0xff7f6a, roughness: 0.32, metalness: 0.16,
      emissive: 0x5b160e, emissiveIntensity: 0.5,
      envMapIntensity: 0.9
    });
    var hoopRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.062, 12, 64), hoopMat);
    hoopRing.rotation.x = Math.PI / 2;
    hoopRing.position.y = 1.12;
    hoopRing.castShadow = true;
    hoopGroup.add(hoopRing);

    var hoopInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.5, 0.012, 8, 64),
      new THREE.MeshBasicMaterial({
        color: 0xfff1cf, transparent: true, opacity: 0.92,
        blending: THREE.AdditiveBlending, depthWrite: false
      })
    );
    hoopInner.rotation.x = Math.PI / 2;
    hoopInner.position.y = 1.13;
    hoopGroup.add(hoopInner);

    (function buildNet() {
      var pts = [];
      var i, a, x1, z1, x2, z2;
      for (i = 0; i < 12; i += 1) {
        a = (i / 12) * Math.PI * 2;
        x1 = Math.cos(a) * 0.5; z1 = Math.sin(a) * 0.5;
        x2 = Math.cos(a) * 0.22; z2 = Math.sin(a) * 0.22;
        pts.push(x1, 1.1, z1, x2, 0.6, z2);
        pts.push(
          Math.cos(a) * 0.5, 0.98, Math.sin(a) * 0.5,
          Math.cos(a + 0.52) * 0.42, 0.86, Math.sin(a + 0.52) * 0.42
        );
      }
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      hoopGroup.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({
        color: 0xfff6e3, transparent: true, opacity: 0.6
      })));
    })();

    var hoopGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: glowTex, transparent: true, opacity: 0.34, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide
      })
    );
    hoopGlow.rotation.x = -Math.PI / 2;
    hoopGlow.position.y = 0.204;
    hoopGlow.renderOrder = 5;
    hoopGroup.add(hoopGlow);

    var rangeRing = new THREE.Mesh(
      new THREE.RingGeometry(GAME_RANGE - 0.06, GAME_RANGE, 72),
      new THREE.MeshBasicMaterial({
        color: 0xfff1c8, transparent: true, opacity: 0.14, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide
      })
    );
    rangeRing.rotation.x = -Math.PI / 2;
    rangeRing.position.y = 0.203;
    rangeRing.renderOrder = 5;
    hoopGroup.add(rangeRing);

    var shotMesh = new THREE.Mesh(ballGeo, ballMat);
    shotMesh.visible = false;
    shotMesh.castShadow = true;
    scene.add(shotMesh);

    var pickupGroup = new THREE.Group();
    pickupGroup.visible = false;
    scene.add(pickupGroup);
    var pickupRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.058, 10, 28),
      new THREE.MeshStandardMaterial({
        color: 0xffd447, roughness: 0.34, metalness: 0.1,
        emissive: 0x6b4a00, emissiveIntensity: 0.6
      })
    );
    pickupGroup.add(pickupRing);
    var pickupGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 1.5),
      new THREE.MeshBasicMaterial({
        map: glowTex, transparent: true, opacity: 0.5, depthWrite: false,
        blending: THREE.AdditiveBlending, side: THREE.DoubleSide
      })
    );
    pickupGlow.rotation.x = -Math.PI / 2;
    pickupGlow.position.y = -0.12;
    pickupGlow.renderOrder = 5;
    pickupGroup.add(pickupGlow);

    var pickupState = null;

    function spawnHoop() {
      var t = toys[selectedId];
      var hx = 0;
      var hz = 0;
      var tries = 0;
      do {
        hx = (Math.random() * 2 - 1) * 3.15;
        hz = (Math.random() * 2 - 1) * 1.95;
        tries += 1;
      } while (t && Math.sqrt(Math.pow(hx - t.group.position.x, 2) + Math.pow(hz - t.group.position.z, 2)) < 2.15 && tries < 24);
      hoopGroup.position.set(hx, 0, hz);
      hoopGroup.visible = true;
      hoopGroup.scale.setScalar(0.01);
      game.hoop = { x: hx, z: hz, r: 0.56 };
      game.hoopBaseX = hx;
      game.hoopSpawn = 0;
      game.hoopFlash = 0;
    }

    function spawnPickup(instant) {
      var px = 0;
      var pz = 0;
      var t = toys[selectedId];
      var tries = 0;
      var okPos = false;
      do {
        px = (Math.random() * 2 - 1) * 3.1;
        pz = (Math.random() * 2 - 1) * 1.9;
        tries += 1;
        var toyDist = t ? Math.sqrt(Math.pow(px - t.group.position.x, 2) + Math.pow(pz - t.group.position.z, 2)) : 99;
        var hoopDist = game.hoop ? Math.sqrt(Math.pow(px - game.hoop.x, 2) + Math.pow(pz - game.hoop.z, 2)) : 99;
        okPos = toyDist >= 1.55 && hoopDist >= 1.6;
      } while (!okPos && tries < 24);
      pickupState = { x: px, z: pz, born: game.clock };
      pickupGroup.position.set(px, 0.42, pz);
      pickupGroup.visible = true;
      pickupGroup.scale.setScalar(instant ? 0.01 : 0.01);
      game.pickup = pickupState;
    }

    function startGame(levelCfg) {
      if (game.active) return null;
      var cfg = levelCfg || {};
      game.cfg = {
        time: cfg.time || GAME_TIME,
        target: cfg.target || 14,
        drift: cfg.drift || 0,
        lanes: !!cfg.lanes,
        obstacles: !!cfg.obstacles
      };
      game.level = cfg.level || 0;
      game.target = game.cfg.target;
      game.best = cfg.best || 0;
      game.active = true;
      game.over = false;
      game.score = 0;
      game.timeLeft = game.cfg.time;
      game.round += 1;
      laneLines.visible = game.cfg.lanes;
      hazards.forEach(function (h) { h.group.visible = game.cfg.obstacles; });
      game.shots = 0;
      game.made = 0;
      game.combo = 0;
      game.cooldown = 0;
      game.hitStop = 0;
      game.warning = false;
      game.moveX = 0;
      game.moveZ = 0;
      game.vx = 0;
      game.vz = 0;
      game.clock = 0;
      game.rippleClock = 0;
      game.shot = null;
      game.hoopRespawn = 0;
      shotMesh.visible = false;
      var t = toys[selectedId];
      if (t) {
        t.group.position.set(-0.9, t.baseY, 0.55);
        t.extraRotY = 0;
        t.gameTiltX = 0;
        t.gameTiltZ = 0;
      }
      game.autoBefore = autoRotate;
      autoRotate = false;
      radiusGoal = 10.4;
      goal.phi = 0.98;
      target.set(0, 0.55, 0);
      spawnHoop();
      spawnPickup(false);
      game.pickupTimer = 1.8;
      notifyGame('start', { round: game.round, time: GAME_TIME });
      return gameState();
    }

    function endGame() {
      if (!game.active) return;
      game.active = false;
      game.over = true;
      game.moveX = 0;
      game.moveZ = 0;
      game.vx = 0;
      game.vz = 0;
      hoopGroup.visible = false;
      pickupGroup.visible = false;
      shotMesh.visible = false;
      game.hoop = null;
      game.pickup = null;
      pickupState = null;
      game.shot = null;
      laneLines.visible = false;
      hazards.forEach(function (h) { h.group.visible = false; });
      if (game.score > game.best) game.best = game.score;
      autoRotate = game.autoBefore;
      radiusGoal = 12.2;
      goal.phi = 0.86;
      target.set(0, 0.62, 0);
      notifyGame('end', {
        round: game.round,
        score: game.score,
        best: game.best,
        shots: game.shots,
        made: game.made,
        level: game.level,
        target: game.target
      });
    }

    function shoot() {
      if (!game.active || game.over) return { ok: false, reason: 'idle' };
      if (game.cooldown > 0 || game.shot) return { ok: false, reason: 'cool' };
      var t = toys[selectedId];
      if (!t || !game.hoop) return { ok: false, reason: 'idle' };
      var dx = game.hoop.x - t.group.position.x;
      var dz = game.hoop.z - t.group.position.z;
      var dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > GAME_RANGE) {
        game.cooldown = 0.3;
        notifyGame('far', { dist: dist });
        return { ok: false, reason: 'far', dist: dist };
      }
      game.shots += 1;
      game.cooldown = 0.58;
      var speed = Math.sqrt(game.vx * game.vx + game.vz * game.vz);
      var acc = gclamp(0.94 - dist * 0.088 - speed * 0.1, 0.34, 0.96);
      var spread = (1 - acc) * 0.98;
      var ox = (Math.random() * 2 - 1) * spread;
      var oz = (Math.random() * 2 - 1) * spread;
      var from = { x: t.group.position.x, y: t.baseY + 0.2, z: t.group.position.z };
      var to = { x: game.hoop.x + ox, y: 1.1, z: game.hoop.z + oz };
      game.shot = {
        t: 0,
        dur: 0.62,
        from: from,
        to: to,
        offset: Math.sqrt(ox * ox + oz * oz),
        scored: false,
        resolved: false,
        hoopX: game.hoop.x,
        hoopZ: game.hoop.z
      };
      shotMesh.visible = true;
      shotMesh.position.set(from.x, from.y, from.z);
      shotMesh.scale.setScalar(1);
      return { ok: true };
    }

    function setGameMove(x, z) {
      game.moveX = gclamp(x || 0, -1, 1);
      game.moveZ = gclamp(z || 0, -1, 1);
      if (Math.abs(game.moveX) < 0.08) game.moveX = 0;
      if (Math.abs(game.moveZ) < 0.08) game.moveZ = 0;
    }

    function gameState() {
      var t = toys[selectedId];
      return {
        active: game.active,
        over: game.over,
        score: game.score,
        best: game.best,
        timeLeft: game.timeLeft,
        round: game.round,
        level: game.level,
        target: game.target,
        timeMax: game.cfg.time,
        shots: game.shots,
        made: game.made,
        combo: game.combo,
        cooldown: game.cooldown,
        range: GAME_RANGE,
        hoop: game.hoop ? { x: game.hoop.x, z: game.hoop.z } : null,
        toy: t ? { x: t.group.position.x, z: t.group.position.z } : null
      };
    }

    function updateGame(dt) {
      if (!game.active) return;
      game.clock += dt;
      if (game.hitStop > 0) game.hitStop = Math.max(0, game.hitStop - dt);
      var gdt = game.hitStop > 0 ? 0 : dt;
      var t = toys[selectedId];

      if (game.hoop && game.cfg.drift > 0 && hoopGroup.visible) {
        game.hoop.x = gclamp(game.hoopBaseX + Math.sin(game.clock * 0.82) * game.cfg.drift, -3.15, 3.15);
        hoopGroup.position.x = game.hoop.x;
      }
      game.bumpCd = Math.max(0, game.bumpCd - dt);
      hazards.forEach(function (hz) {
        if (!game.cfg.obstacles || !hz.group.visible) return;
        hz.group.position.y = 0.24 + Math.sin(game.clock * 2.0 + hz.phase) * 0.035;
        hz.group.rotation.y = game.clock * 0.55 + hz.phase;
        hz.glow.material.opacity = 0.28 + Math.sin(game.clock * 3.0 + hz.phase) * 0.08;
        if (!t || game.bumpCd > 0) return;
        var hdx = t.group.position.x - hz.x;
        var hdz = t.group.position.z - hz.z;
        var hd = Math.sqrt(hdx * hdx + hdz * hdz);
        if (hd < 0.56 && hd > 0.001) {
          t.group.position.x = gclamp(hz.x + (hdx / hd) * 0.58, -3.86, 3.86);
          t.group.position.z = gclamp(hz.z + (hdz / hd) * 0.58, -2.48, 2.48);
          game.vx += (hdx / hd) * 1.2;
          game.vz += (hdz / hd) * 1.2;
          game.bumpCd = 0.5;
          emitRipple(hz.x, hz.z, 0.7);
          notifyGame('bump', {});
        }
      });

      if (t) {
        var k = Math.min(1, dt * 8);
        game.vx += (game.moveX * 2.9 - game.vx) * k;
        game.vz += (game.moveZ * 2.9 - game.vz) * k;
        if (gdt > 0) {
          t.group.position.x = gclamp(t.group.position.x + game.vx * gdt, -3.86, 3.86);
          t.group.position.z = gclamp(t.group.position.z + game.vz * gdt, -2.48, 2.48);
        }
        var heading = Math.atan2(game.vx, game.vz);
        t.extraRotY = (t.extraRotY || 0) + (heading - (t.extraRotY || 0)) * Math.min(1, dt * 5);
        t.gameTiltX = (t.gameTiltX || 0) + (-game.vz * 0.07 - (t.gameTiltX || 0)) * Math.min(1, dt * 6);
        t.gameTiltZ = (t.gameTiltZ || 0) + (game.vx * 0.085 - (t.gameTiltZ || 0)) * Math.min(1, dt * 6);
        game.rippleClock += dt;
        var speed = Math.sqrt(game.vx * game.vx + game.vz * game.vz);
        if (speed > 0.25 && game.rippleClock > 0.17) {
          game.rippleClock = 0;
          emitRipple(t.group.position.x, t.group.position.z, 0.55);
        }
        target.x += (t.group.position.x * 0.62 - target.x) * Math.min(1, dt * 2.4);
        target.z += (t.group.position.z * 0.62 - target.z) * Math.min(1, dt * 2.4);
      }

      game.cooldown = Math.max(0, game.cooldown - dt);
      game.hoopSpawn = Math.min(1, game.hoopSpawn + dt * 5);
      game.hoopFlash = Math.max(0, game.hoopFlash - dt * 3.2);

      if (hoopGroup.visible) {
        var hp = game.hoopSpawn;
        var ease = 1 - Math.pow(1 - hp, 3);
        var pulse = 1 + Math.sin(game.clock * 3.1) * 0.03 + game.hoopFlash * 0.16;
        hoopGroup.scale.setScalar(ease * pulse);
        hoopGroup.position.y = Math.sin(game.clock * 1.5) * 0.035;
        hoopRing.rotation.z = game.clock * 0.55;
        hoopInner.rotation.z = -game.clock * 0.8;
        hoopMat.emissiveIntensity = 0.45 + game.hoopFlash * 2.4;
        hoopGlow.material.opacity = 0.28 + Math.sin(game.clock * 2.2) * 0.07 + game.hoopFlash * 0.3;
        rangeRing.material.opacity = 0.065 + Math.sin(game.clock * 1.4) * 0.02;
      }
      if (!game.hoop && game.hoopRespawn > 0) {
        game.hoopRespawn -= dt;
        if (game.hoopRespawn <= 0) spawnHoop();
      }

      if (pickupGroup.visible && pickupState) {
        pickupGroup.position.y = 0.43 + Math.sin(game.clock * 2.4) * 0.05;
        pickupGroup.rotation.y = game.clock * 1.8;
        pickupRing.rotation.x = Math.PI * 0.5 + Math.sin(game.clock * 1.6) * 0.25;
        pickupGlow.material.opacity = 0.42 + Math.sin(game.clock * 3.4) * 0.12;
        if (t) {
          var pdx = pickupState.x - t.group.position.x;
          var pdz = pickupState.z - t.group.position.z;
          if (pdx * pdx + pdz * pdz < 0.42) {
            pickupState = null;
            pickupGroup.visible = false;
            game.pickup = null;
            game.score += 1;
            game.timeLeft = Math.min(99, game.timeLeft + 2);
            game.hitStop = 0.03;
            emitRipple(t.group.position.x, t.group.position.z, 0.8);
            notifyGame('pickup', { points: 1 });
            game.pickupTimer = 2.2 + Math.random() * 2.2;
          }
        }
      } else if (game.active) {
        game.pickupTimer -= dt;
        if (game.pickupTimer <= 0) spawnPickup(false);
      }

      if (game.shot) {
        var s = game.shot;
        s.t += gdt;
        var u = Math.min(1, s.t / s.dur);
        var cx = (s.from.x + s.to.x) * 0.5;
        var cz = (s.from.z + s.to.z) * 0.5;
        var cy = Math.max(s.from.y, s.to.y) + 1.32;
        var iu = 1 - u;
        var bx = iu * iu * s.from.x + 2 * iu * u * cx + u * u * s.to.x;
        var by = iu * iu * s.from.y + 2 * iu * u * cy + u * u * s.to.y;
        var bz = iu * iu * s.from.z + 2 * iu * u * cz + u * u * s.to.z;
        shotMesh.position.set(bx, by, bz);
        shotMesh.rotation.x += dt * 8;
        shotMesh.rotation.z += dt * 3;
        if (!s.resolved && u > 0.78) {
          s.resolved = true;
          if (s.offset < 0.44) {
            s.scored = true;
            game.made += 1;
            game.combo += 1;
            var pts = 2 + (game.combo >= 3 ? 1 : 0);
            game.score += pts;
            game.hitStop = 0.075;
            game.hoopFlash = 1;
            game.hoop = null;
            hoopGroup.visible = false;
            game.hoopRespawn = 0.6;
            emitRipple(s.hoopX, s.hoopZ, 1.8);
            notifyGame('score', {
              points: pts,
              combo: game.combo,
              perfect: s.offset < 0.2,
              x: s.hoopX,
              z: s.hoopZ
            });
          } else {
            game.combo = 0;
            emitRipple(s.hoopX + (Math.random() - 0.5) * 0.9, s.hoopZ + (Math.random() - 0.5) * 0.9, 0.9);
            notifyGame('miss', { dist: s.offset });
          }
        }
        if (u >= 1) {
          shotMesh.visible = false;
          game.shot = null;
        }
      }

      if (!game.over) {
        game.timeLeft -= gdt;
        if (!game.warning && game.timeLeft <= 10) {
          game.warning = true;
          notifyGame('warning', { time: game.timeLeft });
        }
        if (game.timeLeft <= 0) {
          game.timeLeft = 0;
          endGame();
        }
      }
    }

    function select(id) {
      if (!toys[id]) return;
      var prev = toys[selectedId];
      var wasPos = prev ? { x: prev.group.position.x, z: prev.group.position.z } : null;
      selectedId = id;
      if (game.active && wasPos && toys[id]) {
        toys[id].group.position.set(wasPos.x, toys[id].baseY, wasPos.z);
        game.vx = 0;
        game.vz = 0;
      }
      Object.keys(toys).forEach(function (key) {
        toys[key].targetScale = key === id ? 1.18 : 0.9;
      });
      var p = toys[id].group.position;
      highlightGroup.position.x = p.x;
      highlightGroup.position.z = p.z;
      highlightGroup.visible = true;
    }

    function setLevelPreview(index) {
      if (game.active) return;
      laneLines.visible = index >= 1;
      hazards.forEach(function (h) { h.group.visible = index >= 1; });
    }

    function setTheme(theme) {
      var p = PALETTES[theme] || PALETTES.light;
      deckMat.color.setHex(p.deck);
      wallMat.color.setHex(p.wall);
      copingMat.color.setHex(theme === 'dark' ? 0x2c4468 : 0xfffaf0);
      floorMat.map = theme === 'dark' ? floorTexDark : floorTexLight;
      floorMat.color.setHex(theme === 'dark' ? 0xd8ecff : 0xe4f7ff);
      floorMat.needsUpdate = true;
      waterUniforms.uColorA.value.setHex(p.waterA);
      waterUniforms.uColorB.value.setHex(p.waterB);
      waterUniforms.uDeep.value.setHex(p.deep);
      waterUniforms.uFoam.value.setHex(p.foam);
      waterUniforms.uSkyA.value.setHex(p.skyA);
      waterUniforms.uSkyB.value.setHex(p.skyB);
      waterUniforms.uNight.value = theme === 'dark' ? 1 : 0;
      causticUniforms.uColor.value.setHex(p.caustic);
      causticUniforms.uOpacity.value = theme === 'dark' ? 0.28 : 0.16;
      wallCausticUniforms.uColor.value.setHex(p.caustic);
      wallCausticUniforms.uOpacity.value = theme === 'dark' ? 0.62 : 0.42;
      pawMat.color.setHex(theme === 'dark' ? 0x9fe8ff : 0xffffff);
      pawMat.opacity = theme === 'dark' ? 0.24 : 0.16;
      selectLight.color.setHex(theme === 'dark' ? 0xffd9ee : 0xfff3cc);
      currentTheme = theme;
      foamMat.color.setHex(p.foam);
      foamMat.opacity = theme === 'dark' ? 0.22 : 0.18;
      hemi.color.setHex(p.hemiSky);
      hemi.groundColor.setHex(p.hemiGround);
      hemi.intensity = p.hemiIntensity;
      sun.color.setHex(p.dirColor);
      sun.intensity = p.dirIntensity;
      ambient.color.setHex(p.ambient);
      ambient.intensity = p.ambientIntensity;
      fill.intensity = theme === 'dark' ? 0.2 : 0.34;
      if ('toneMappingExposure' in renderer) renderer.toneMappingExposure = p.exposure;
      nightPink.intensity = p.night * 2.6;
      nightBlue.intensity = p.night * 2.6;
      nightWarm.intensity = p.night * 1.7;
      sparkleMat.color.setHex(theme === 'dark' ? 0xdffaff : 0xffffff);
      sparkleMat.opacity = theme === 'dark' ? 0.92 : 0.8;
      shadowMat.opacity = theme === 'dark' ? 0.34 : 0.26;
      buildEnvironment(theme);
    }

    camera.fov = 35;
    camera.updateProjectionMatrix();
    orbit.radius = 12.6;

    function resize() {
      var w = container.clientWidth || 1;
      var h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(container);
    else window.addEventListener('resize', resize);
    resize();

    function updateCamera(dt, snap) {
      if (autoRotate && !dragging && !reduced) goal.theta += dt * 0.075;
      var k = snap ? 1 : Math.min(1, dt * 5.2);
      orbit.theta += (goal.theta - orbit.theta) * k;
      orbit.phi += (goal.phi - orbit.phi) * k;
      orbit.radius += (radiusGoal - orbit.radius) * (snap ? 1 : Math.min(1, dt * 2.4));
      if (Math.abs(fovGoal - camera.fov) > 0.02) {
        camera.fov += (fovGoal - camera.fov) * (snap ? 1 : Math.min(1, dt * 2.4));
        camera.updateProjectionMatrix();
      }
      var sp = Math.sin(orbit.phi);
      camera.position.set(
        Math.sin(orbit.theta) * orbit.radius * sp,
        target.y + Math.cos(orbit.phi) * orbit.radius,
        Math.cos(orbit.theta) * orbit.radius * sp
      );
      camera.lookAt(target);
    }

    var raycaster = new THREE.Raycaster();
    var ndc = new THREE.Vector2();
    var hoverId = null;

    function toyAt(event) {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      var hits = raycaster.intersectObjects(toyMeshes, true);
      if (!hits.length) return null;
      var node = hits[0].object;
      while (node && !node.userData.toyId) node = node.parent;
      return node ? node.userData.toyId : null;
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      touchMode = e.pointerType === 'touch';
      pointerMoved = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.classList.add('is-dragging');
      if (!touchMode && canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!dragging) {
        var id = toyAt(e);
        if (id !== hoverId) {
          hoverId = id;
          canvas.style.cursor = id ? 'pointer' : 'grab';
        }
        return;
      }
      var dx = e.clientX - lastX;
      var dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      pointerMoved += Math.abs(dx) + Math.abs(dy);
      goal.theta -= dx * 0.006;
      if (!touchMode) goal.phi = Math.max(0.48, Math.min(1.28, goal.phi - dy * 0.004));
    });

    canvas.addEventListener('pointerup', function (e) {
      if (!dragging) return;
      dragging = false;
      touchMode = false;
      canvas.classList.remove('is-dragging');
      canvas.style.cursor = 'grab';
      if (pointerMoved < 10) {
        var id = toyAt(e);
        if (id && options.onSelect) options.onSelect(id);
        else if (!id) {
          var rect = canvas.getBoundingClientRect();
          if (rect.width && rect.height) {
            ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(ndc, camera);
            var waterHit = raycaster.intersectObject(water, false)[0];
            if (waterHit) tossBall(waterHit.point.x, waterHit.point.z);
          }
        }
      }
    });

    canvas.addEventListener('pointercancel', function () {
      dragging = false;
      touchMode = false;
      canvas.classList.remove('is-dragging');
      canvas.style.cursor = 'grab';
    });

    canvas.addEventListener('pointerleave', function () {
      if (!dragging) {
        hoverId = null;
        canvas.style.cursor = 'grab';
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(canvas);
    }

    function animate(now) {
      window.requestAnimationFrame(animate);
      if (!visible) {
        lastTime = now;
        return;
      }
      var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000 || 0.016));
      lastTime = now;
      if (!reduced) time += dt;

      updateGame(dt);
      updateCamera(dt, false);
      waterUniforms.uTime.value = time;
      causticUniforms.uTime.value = time;
      wallCausticUniforms.uTime.value = time;

      Object.keys(toys).forEach(function (id) {
        var t = toys[id];
        var target = t.targetScale + (hoverId === id && id !== selectedId ? 0.1 : 0);
        t.currentScale += (target - t.currentScale) * Math.min(1, dt * 5.4);
        var idleScale = 1;
        var idleX = 0;
        var idleY = 0;
        var idleZ = 0;
        if (!reduced) {
          if (id === 'star') idleY = Math.sin(time * 0.42 + t.phase) * 0.34;
          else if (id === 'dice') {
            idleX = Math.sin(time * 0.62 + t.phase) * 0.13;
            idleZ = Math.sin(time * 0.47 + 1.3) * 0.1;
          } else if (id === 'heart') {
            idleScale = 1 + Math.sin(time * 1.7 + t.phase) * 0.035;
          } else if (id === 'melon') {
            idleZ = Math.sin(time * 0.52 + t.phase) * 0.13;
          } else if (id === 'bone') {
            idleZ = Math.sin(time * 0.42 + t.phase) * 0.16;
          } else if (id === 'duck') {
            idleY = Math.sin(time * 0.33 + 1) * 0.18;
            idleX = Math.sin(time * 0.7) * 0.05;
          }
        }
        t.group.scale.setScalar(t.baseScale * t.currentScale * idleScale);
        var bob = Math.sin(time * 0.9 + t.phase) * 0.045;
        // damped angular spring: the toy remembers the tilt, swings past rest, and settles back
        var kdt = Math.min(dt, 0.033);
        t.knockVel += (-t.knock * 26 - t.knockVel * 2.4) * kdt;
        t.knock += t.knockVel * kdt;
        if (t.knock > 0.95) { t.knock = 0.95; t.knockVel *= 0.5; }
        else if (t.knock < -0.95) { t.knock = -0.95; t.knockVel *= 0.5; }
        if (Math.abs(t.knock) < 0.001 && Math.abs(t.knockVel) < 0.01) {
          t.knock = 0;
          t.knockVel = 0;
        }
        t.group.position.y = t.baseY + bob + (id === selectedId ? 0.06 : 0) + (hoverId === id && id !== selectedId ? 0.03 : 0) + Math.abs(t.knock) * 0.06;
        t.group.rotation.x = t.baseRotX + idleX + t.knock * 0.34 * t.knockZ + (t.gameTiltX || 0);
        t.group.rotation.z = t.baseRotZ + Math.sin(time * 0.62 + t.phase) * 0.05 + idleZ - t.knock * 0.42 * t.knockX + (t.gameTiltZ || 0);
        t.group.rotation.y = t.baseRotY + Math.sin(time * 0.22 + t.phase) * 0.16 + idleY + (t.extraRotY || 0);
        t.shadow.position.x = t.group.position.x;
        t.shadow.position.z = t.group.position.z;
        t.shadow.scale.setScalar(0.9 + t.currentScale * 0.22);
        t.ripple.position.x = t.group.position.x;
        t.ripple.position.z = t.group.position.z;
        t.ripple2.position.x = t.group.position.x;
        t.ripple2.position.z = t.group.position.z;

        if (reduced) {
          t.rippleMat.opacity = id === selectedId ? 0.2 : 0.08;
          t.ripple.scale.setScalar(1);
          t.ripple2Mat.opacity = id === selectedId ? 0.1 : 0.05;
          t.ripple2.scale.setScalar(1.3);
        } else {
          var phase = (time * 0.2 + t.phase * 0.12) % 1;
          t.ripple.scale.setScalar(0.75 + phase * 1.6);
          t.rippleMat.opacity = (1 - phase) * (id === selectedId ? 0.34 : 0.2);
          var phase2 = (phase + 0.5) % 1;
          t.ripple2.scale.setScalar(0.9 + phase2 * 1.9);
          t.ripple2Mat.opacity = (1 - phase2) * (id === selectedId ? 0.2 : 0.11);
        }
      });

      var active = toys[selectedId];
      if (active) {
        highlightGroup.position.x = active.group.position.x;
        highlightGroup.position.z = active.group.position.z;
        highlightRing.rotation.z = time * 0.32;
        highlightDash.rotation.z = -time * 0.14;
        var pulse = 1 + Math.sin(time * 2.1) * 0.04;
        highlightRing.scale.setScalar(pulse);
        highlightGlow.material.opacity = 0.42 + Math.sin(time * 1.8) * 0.1;
        highlightRing.material.opacity = 0.78 + Math.sin(time * 2.1) * 0.14;

        var follow = Math.min(1, dt * 6);
        selectLight.position.x += (active.group.position.x - selectLight.position.x) * follow;
        selectLight.position.z += (active.group.position.z - selectLight.position.z) * follow;
        selectLight.position.y = 2.35 + Math.sin(time * 1.2) * 0.08;
        selectLight.intensity = (currentTheme === 'dark' ? 1.55 : 1.05) + Math.sin(time * 1.9) * 0.16;
      }

      floatA.position.y = 0.22 + Math.sin(time * 0.8) * 0.035;
      floatA.rotation.z = Math.sin(time * 0.36) * 0.18;
      floatB.position.y = 0.22 + Math.sin(time * 0.7 + 2.1) * 0.03;
      floatB.rotation.z = Math.sin(time * 0.31 + 1.2) * 0.15;

      for (var bni = 0; bni < balls.length; bni += 1) {
        var bb = balls[bni];
        if (!bb.active) continue;
        var bAge = time - bb.start;
        if (bAge < 0.78) {
          var bt = bAge / 0.78;
          bb.mesh.position.x = bb.x;
          bb.mesh.position.z = bb.z;
          bb.mesh.position.y = 2.35 + (0.36 - 2.35) * (bt * bt);
          bb.mesh.rotation.x += dt * (5.5 + bt * 4);
          bb.mesh.rotation.z += dt * 1.8;
        } else {
          if (!bb.splashed) {
            bb.splashed = true;
            var hitToy = toys[selectedId];
            var hit = false;
            if (hitToy) {
              var hdx = bb.x - hitToy.group.position.x;
              var hdz = bb.z - hitToy.group.position.z;
              var hd = Math.sqrt(hdx * hdx + hdz * hdz);
              if (hd < 0.48 + 0.28 * hitToy.currentScale) {
                hit = true;
                var hnx = hd > 0.001 ? hdx / hd : Math.cos(bb.phase);
                var hnz = hd > 0.001 ? hdz / hd : Math.sin(bb.phase);
                bb.bounce = true;
                bb.bounceStart = time;
                bb.x0 = Math.max(-3.8, Math.min(3.8, hitToy.group.position.x + hnx * 1.02));
                bb.z0 = Math.max(-2.5, Math.min(2.5, hitToy.group.position.z + hnz * 1.02));
                hitToy.knock = 0.45;
                hitToy.knockVel = 2.6;
                hitToy.knockX = hnx;
                hitToy.knockZ = hnz;
                emitRipple(bb.x, bb.z, 1.6);
                if (options.onToyHit) options.onToyHit(selectedId);
              }
            }
            if (!hit) emitRipple(bb.x, bb.z, 1);
            bb.splash.visible = true;
            bb.splash.position.x = bb.x;
            bb.splash.position.z = bb.z;
            bb.splash.scale.setScalar(hit ? 1.35 : 1);
            bb.splashStart = time;
          }
          if (bb.bounce) {
            var bAge = Math.min(1, (time - bb.bounceStart) / 0.52);
            var be = 1 - Math.pow(1 - bAge, 3);
            bb.mesh.position.x = bb.x + (bb.x0 - bb.x) * be;
            bb.mesh.position.z = bb.z + (bb.z0 - bb.z) * be;
            bb.mesh.position.y = 0.35 + Math.sin(bAge * Math.PI) * 0.24 + Math.sin(time * 2.1 + bb.phase) * 0.01;
            bb.mesh.rotation.x += dt * 2.6;
            if (bAge >= 1) {
              bb.x = bb.x0;
              bb.z = bb.z0;
              bb.bounce = false;
            }
          } else {
            bb.mesh.position.x = bb.x;
            bb.mesh.position.z = bb.z;
            bb.mesh.position.y = 0.35 + Math.sin(time * 2.1 + bb.phase) * 0.018;
            bb.mesh.rotation.x += dt * 0.5;
          }
          var sAge = time - bb.splashStart;
          bb.splash.scale.setScalar(1 + sAge * 3.1);
          bb.splash.material.opacity = Math.max(0, 0.5 - sAge * 0.5);
          if (sAge > 1.05) bb.splash.visible = false;
        }
      }

      var attr = sparkleGeo.attributes.position;
      for (var i = 0; i < sparkleCount; i += 1) {
        var seed = sparkleSeeds[i];
        var rise = 0.2 + ((seed.phase / (Math.PI * 2) + time * 0.024 * seed.speed) % 1) * 1.2;
        attr.setXYZ(
          i,
          seed.x + Math.sin(time * 0.45 + seed.phase) * 0.09,
          rise,
          seed.z + Math.cos(time * 0.38 + seed.phase) * 0.07
        );
      }
      attr.needsUpdate = true;

      renderer.render(scene, camera);
    }

    function reset() {
      goal.theta = 0.16;
      goal.phi = 0.86;
      radiusGoal = 12.2;
      fovGoal = 35;
    }

    function diveIn() {
      orbit.theta = -0.62;
      orbit.phi = 1.16;
      orbit.radius = 19.5;
      camera.fov = 41;
      camera.updateProjectionMatrix();
      fovGoal = 35;
      goal.theta = 0.16;
      goal.phi = 0.86;
    }

    select(selectedId);
    updateCamera(0, true);
    renderer.render(scene, camera);
    lastTime = performance.now();
    window.requestAnimationFrame(animate);

    return {
      select: select,
      setTheme: setTheme,
      setAutoRotate: function (value) { autoRotate = !!value; },
      reset: reset,
      diveIn: diveIn,
      throwBall: tossBall,
      splashAt: emitRipple,
      toyKnock: function () {
        var t = toys[selectedId];
        return t ? { knock: t.knock, vel: t.knockVel, rotZ: t.group.rotation.z, x: t.group.position.x, z: t.group.position.z } : null;
      },
      startGame: startGame,
      endGame: endGame,
      setLevelPreview: setLevelPreview,
      setGameMove: setGameMove,
      shoot: shoot,
      gameState: gameState,
      debugSetScore: function (n) { game.score = Math.max(0, n | 0); }
    };
  }

  window.PoolScene = { init: init };
})();
