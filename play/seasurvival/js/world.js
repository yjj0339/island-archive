/* ============================================================
   海上生存 · 世界渲染层
   Gerstner 海浪 / 程序化天空 / 昼夜 / 风暴 / 雨 / 水下
   ============================================================ */
(function () {
  'use strict';

  const WAVES = [
    { dx: 1.0, dz: 0.38, amp: 0.34, len: 28.0, speed: 1.00 },
    { dx: -0.62, dz: 1.0, amp: 0.22, len: 17.0, speed: 1.22 },
    { dx: 0.42, dz: 1.0, amp: 0.115, len: 9.0, speed: 1.55 },
    { dx: -1.0, dz: -0.32, amp: 0.06, len: 5.6, speed: 1.90 }
  ];
  WAVES.forEach(w => {
    const l = Math.hypot(w.dx, w.dz);
    w.dx /= l; w.dz /= l;
  });

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };

  const OCEAN_VERT = `
    uniform float uTime;
    uniform vec2 uCenter;
    uniform float uStorm;
    uniform float uWind;
    uniform float uWaveScale;
    varying vec3 vWorldPos;
    varying vec3 vNormal;
    varying float vCrest;

    vec2 rotDir(vec2 d){
      float c = cos(uWind), s = sin(uWind);
      return vec2(d.x * c - d.y * s, d.x * s + d.y * c);
    }

    void main(){
      vec3 p = vec3(position.x + uCenter.x, 0.0, position.z + uCenter.y);
      float h = 0.0;
      float dhx = 0.0;
      float dhz = 0.0;
      float ampScale = (1.0 + uStorm * 1.75) * uWaveScale;

      // wave 1
      {
        vec2 d = rotDir(vec2(0.9347, 0.3552));
        float k = 6.28318 / 28.0;
        float f = k * (dot(d, p.xz) - 1.0 * uTime);
        float a = 0.34 * ampScale;
        h += a * sin(f);
        dhx += a * k * d.x * cos(f);
        dhz += a * k * d.y * cos(f);
      }
      // wave 2
      {
        vec2 d = rotDir(vec2(-0.5272, 0.8498));
        float k = 6.28318 / 17.0;
        float f = k * (dot(d, p.xz) - 1.22 * uTime);
        float a = 0.22 * ampScale;
        h += a * sin(f);
        dhx += a * k * d.x * cos(f);
        dhz += a * k * d.y * cos(f);
      }
      // wave 3
      {
        vec2 d = rotDir(vec2(0.3873, 0.9220));
        float k = 6.28318 / 9.0;
        float f = k * (dot(d, p.xz) - 1.55 * uTime);
        float a = 0.115 * ampScale;
        h += a * sin(f);
        dhx += a * k * d.x * cos(f);
        dhz += a * k * d.y * cos(f);
      }
      // wave 4
      {
        vec2 d = rotDir(vec2(-0.9525, -0.3047));
        float k = 6.28318 / 5.6;
        float f = k * (dot(d, p.xz) - 1.9 * uTime);
        float a = 0.06 * ampScale;
        h += a * sin(f);
        dhx += a * k * d.x * cos(f);
        dhz += a * k * d.y * cos(f);
      }

      p.y = h;
      vWorldPos = p;
      vNormal = normalize(vec3(-dhx, 1.0, -dhz));
      vCrest = h / (0.735 * max(ampScale, 0.001));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `;

  const OCEAN_FRAG = `
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uDeep;
    uniform vec3 uShallow;
    uniform vec3 uSkyTop;
    uniform vec3 uSkyHorizon;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform float uStorm;
    uniform float uDay;
    uniform float uSunset;
    uniform float uUnderwater;
    uniform float uTime;

    varying vec3 vWorldPos;
    varying vec3 vNormal;
    varying float vCrest;

    float hash21(vec2 p){
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p){
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p){
      float v = 0.0;
      float a = 0.5;
      for(int i = 0; i < 4; i++){
        v += a * vnoise(p);
        p = p * 2.03 + vec2(17.1, 9.2);
        a *= 0.5;
      }
      return v;
    }
    vec3 aces(vec3 x){
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main(){
      vec3 N = normalize(vNormal);
      vec3 V = normalize(cameraPosition - vWorldPos);
      float dist0 = length(cameraPosition - vWorldPos);

      // 高频细浪扰动，让海面真正“动”起来
      vec2 nuv = vWorldPos.xz * 0.52;
      float nA = fbm(nuv + vec2(uTime * 0.13, uTime * 0.04));
      float nB = fbm(nuv * 1.9 - vec2(uTime * 0.07, uTime * 0.17));
      vec3 ripple = vec3((nA - 0.5) * 0.62, 0.0, (nB - 0.5) * 0.62);
      ripple *= clamp(1.0 - dist0 / 220.0, 0.15, 1.0);
      N = normalize(N + ripple * (0.75 + uStorm * 0.5));

      float ndv = max(dot(N, V), 0.0);
      float fresnel = pow(1.0 - ndv, 4.0);

      vec3 R = reflect(-V, N);
      vec3 skyRef = mix(uSkyHorizon, uSkyTop, clamp(R.y * 1.35, 0.0, 1.0));

      float shallowMix = clamp(N.y * 0.72 - 0.02 + fresnel * 0.58, 0.0, 1.0);
      vec3 water = mix(uDeep, uShallow, shallowMix);
      vec3 col = mix(water, skyRef, clamp(fresnel * 0.66 + 0.04, 0.0, 1.0));

      // 海面明暗层次
      col *= 0.82 + clamp(N.y - 0.86, 0.0, 0.14) * 1.2;

      // 太阳高光与碎金
      vec3 H = normalize(uSunDir + V);
      float ndh = max(dot(N, H), 0.0);
      float spec = pow(ndh, 420.0) * 3.4 + pow(ndh, 48.0) * 0.30;
      float sparkle = smoothstep(0.66, 0.98, fbm(vWorldPos.xz * 2.2 + uTime * 0.5));
      col += uSunColor * spec * (0.5 + sparkle * 1.9) * (0.18 + uDay * 0.95);

      // 浪尖白沫
      float streak = fbm(vWorldPos.xz * vec2(0.62, 1.35) + vec2(uTime * 0.18, -uTime * 0.09));
      float crest = smoothstep(0.64 - uStorm * 0.12, 1.0, vCrest + streak * 0.22);
      float foam = crest * (0.06 + uStorm * 0.72) * smoothstep(0.28, 0.78, streak + uStorm * 0.2);
      float micro = smoothstep(0.82, 1.0, vCrest + fbm(vWorldPos.xz * 3.4 - uTime * 0.3) * 0.3);
      foam += micro * uStorm * 0.38;
      col = mix(col, vec3(0.82, 0.92, 0.93), clamp(foam, 0.0, 0.62));

      // 远处海水加深
      col = mix(col, uDeep * 0.9, clamp((dist0 - 35.0) / 240.0, 0.0, 0.55));

      // 雾 / 空气透视
      float dist = length(cameraPosition - vWorldPos);
      float fogF = 1.0 - exp(-pow(dist * uFogDensity, 2.2));
      col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));

      if(uUnderwater > 0.5){
        vec3 uw = mix(uDeep * 0.45, uShallow * 0.32, clamp(N.y, 0.0, 1.0));
        uw += uSunColor * 0.05 * pow(max(dot(N, uSunDir), 0.0), 8.0);
        col = mix(uw, uFogColor, 0.62);
      }

      col = aces(col * 1.08);
      col = pow(col, vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const SKY_VERT = `
    varying vec3 vDir;
    void main(){
      vDir = position;
      vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_Position = p.xyww;
    }
  `;

  const SKY_FRAG = `
    uniform vec3 uSunDir;
    uniform float uDay;
    uniform float uSunset;
    uniform float uStorm;
    uniform float uTime;
    uniform vec3 uSkyTop;
    uniform vec3 uSkyHorizon;
    uniform vec3 uNightTop;
    uniform vec3 uNightHorizon;

    varying vec3 vDir;

    float hash31(vec3 p){
      p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float hash21(vec2 p){
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p){
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p){
      float v = 0.0, a = 0.5;
      for(int i = 0; i < 5; i++){
        v += a * vnoise(p);
        p = p * 2.07 + vec2(11.3, 5.7);
        a *= 0.5;
      }
      return v;
    }
    vec3 aces(vec3 x){
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main(){
      vec3 dir = normalize(vDir);
      float up = clamp(dir.y, 0.0, 1.0);

      vec3 col = mix(uSkyHorizon, uSkyTop, pow(up, 0.55));
      // 夜空
      vec3 night = mix(uNightHorizon, uNightTop, pow(up, 0.45));
      col = mix(night, col, clamp(uDay, 0.0, 1.0));

      // 落日光带
      float az = max(dot(normalize(vec3(dir.x, 0.0, dir.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0);
      float horizonGlow = exp(-abs(dir.y) * 7.5) * pow(az, 2.6) * uSunset;
      col += vec3(1.0, 0.34, 0.10) * horizonGlow * 0.85;

      // 星空
      float nightMask = 1.0 - clamp(uDay * 1.35, 0.0, 1.0);
      vec3 sp = dir * 260.0;
      float h = hash31(floor(sp));
      float star = smoothstep(0.9972, 0.9995, h);
      float tw = 0.55 + 0.45 * sin(uTime * 1.7 + h * 80.0);
      col += vec3(0.75, 0.85, 1.0) * star * tw * nightMask * smoothstep(0.02, 0.3, dir.y) * 1.4;

      // 云
      vec2 uv = dir.xz / (dir.y + 0.16) * 0.85;
      float n = fbm(uv * 1.35 + vec2(uTime * 0.0055, uTime * 0.0032));
      float n2 = fbm(uv * 3.2 - vec2(uTime * 0.01, 0.0));
      float clouds = smoothstep(0.52 - uStorm * 0.26, 0.86 - uStorm * 0.12, n * 0.8 + n2 * 0.28);
      clouds *= smoothstep(0.015, 0.22, dir.y);
      vec3 cloudCol = mix(vec3(0.06, 0.09, 0.13), vec3(0.93, 0.95, 0.94), uDay);
      cloudCol = mix(cloudCol, vec3(1.0, 0.55, 0.3), uSunset * 0.55 * (1.0 - up * 0.6));
      vec3 stormCloud = mix(vec3(0.012, 0.018, 0.026), vec3(0.10, 0.12, 0.13), uDay);
      cloudCol = mix(cloudCol, stormCloud, uStorm * 0.92);
      col = mix(col, cloudCol, clouds * (0.55 + uStorm * 0.55));

      // 风暴压暗
      col = mix(col, vec3(0.05, 0.065, 0.075) * (0.16 + uDay * 0.84), uStorm * 0.74);

      // 太阳 / 月亮
      float sd = max(dot(dir, uSunDir), 0.0);
      float sunDisc = smoothstep(0.99935, 0.99985, sd);
      float sunHalo = pow(sd, 420.0) * 0.7 + pow(sd, 24.0) * 0.10;
      vec3 sunCol = mix(vec3(1.0, 0.96, 0.9), vec3(1.0, 0.52, 0.25), uSunset);
      float sunVis = smoothstep(-0.06, 0.08, uSunDir.y) * (1.0 - uStorm * 0.9);
      col += sunCol * (sunDisc * 3.2 + sunHalo) * sunVis;

      float md = max(dot(dir, -uSunDir), 0.0);
      col += vec3(0.62, 0.72, 0.88) * smoothstep(0.99955, 0.9999, md) * nightMask * 0.9;
      col += vec3(0.25, 0.35, 0.55) * pow(md, 90.0) * 0.08 * nightMask;

      col = aces(col * 1.15);
      col = pow(col, vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function glowTexture(inner, outer) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, inner);
    grd.addColorStop(0.28, outer);
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    return t;
  }

  /* ---------------- 电影级后处理：泛光 / 色差 / 暗角 / 颗粒 / 湿镜头 ---------------- */
  const POST_VERT = `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
  `;

  const BRIGHT_FRAG = `
    uniform sampler2D tDiffuse;
    uniform float uThreshold;
    varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float k = max(0.0, l - uThreshold) / max(l, 0.0001);
      gl_FragColor = vec4(c * k, 1.0);
    }
  `;

  const BLUR_FRAG = `
    uniform sampler2D tDiffuse;
    uniform vec2 uDir;
    varying vec2 vUv;
    void main(){
      vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.2270270270;
      sum += texture2D(tDiffuse, vUv + uDir * 1.3846153846).rgb * 0.3162162162;
      sum += texture2D(tDiffuse, vUv - uDir * 1.3846153846).rgb * 0.3162162162;
      sum += texture2D(tDiffuse, vUv + uDir * 3.2307692308).rgb * 0.0702702703;
      sum += texture2D(tDiffuse, vUv - uDir * 3.2307692308).rgb * 0.0702702703;
      gl_FragColor = vec4(sum, 1.0);
    }
  `;

  const COMPOSITE_FRAG = `
    uniform sampler2D tScene;
    uniform sampler2D tBloom;
    uniform vec2 uResolution;
    uniform vec2 uSun;
    uniform float uSunVis;
    uniform float uTime;
    uniform float uStorm;
    uniform float uUnder;
    uniform float uDepth;
    uniform float uWet;
    uniform float uNight;
    uniform float uFear;
    uniform float uFlash;
    uniform float uBloom;
    uniform float uExposure;
    varying vec2 vUv;

    float hash12(vec2 p){
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash12(i), b = hash12(i + vec2(1.0, 0.0));
      float c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    vec3 grade(vec3 c){
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(c, c * vec3(0.90, 1.02, 1.10), smoothstep(0.55, 0.0, l) * 0.55);
      c = mix(c, c * vec3(1.06, 1.00, 0.93), smoothstep(0.45, 1.0, l) * 0.42);
      c = mix(vec3(l), c, 1.06);
      return c;
    }

    void main(){
      vec2 uv = vUv;
      float r2 = length(uv - 0.5);
      vec2 duv = uv + (uv - 0.5) * r2 * 0.008;

      // 镜头水珠：风暴 / 出水后的折射与高光
      float dropMask = 0.0;
      if(uWet > 0.01){
        vec2 p = uv * vec2(uResolution.x / uResolution.y, 1.0) * 7.0;
        p.x += uTime * 0.15;
        float n = vnoise(p) * vnoise(p * 1.9 + 4.2);
        float d = smoothstep(0.16, 0.55, n) * uWet;
        vec2 dir = vec2(vnoise(p + 3.1) - 0.5, vnoise(p + 8.7) - 0.5);
        duv += dir * d * 0.022;
        dropMask = d;
      }

      float ca = (0.00045 + uStorm * 0.0011 + r2 * 0.0009) * (0.5 + uWet * 0.7);
      vec3 col;
      col.r = texture2D(tScene, duv + vec2(ca, 0.0)).r;
      col.g = texture2D(tScene, duv).g;
      col.b = texture2D(tScene, duv - vec2(ca, 0.0)).b;

      vec3 bloom = texture2D(tBloom, uv).rgb;
      col += bloom * uBloom * (1.0 - uUnder * 0.55);

      // 太阳镜头光晕
      float aspect = uResolution.x / uResolution.y;
      float sd = length((uv - uSun) * vec2(aspect, 1.0));
      col += vec3(1.0, 0.78, 0.52) * exp(-sd * 6.0) * 0.14 * uSunVis;
      col += vec3(1.0, 0.88, 0.68) * exp(-sd * 55.0) * 0.45 * uSunVis;
      float ghost = exp(-length((uv - (0.5 + (uSun - 0.5) * -1.4)) * vec2(aspect, 1.0)) * 42.0);
      col += vec3(0.55, 0.75, 1.0) * ghost * 0.10 * uSunVis;

      col = grade(col);
      float dk = clamp(uDepth / 26.0, 0.0, 1.0);
      col = mix(col, col * vec3(0.52, 0.86, 0.96) + vec3(0.0, 0.012, 0.022), uUnder * 0.9);
      col *= 1.0 - uUnder * dk * 0.30;

      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(col, vec3(l), uStorm * 0.22);
      col *= 1.0 - uNight * 0.10;

      col += vec3(0.62, 0.82, 1.0) * uFlash * 0.62;
      col += vec3(1.0, 0.90, 0.72) * dropMask * 0.10;
      col = pow(max(col, 0.0), vec3(1.0 / uExposure));

      float g = hash12(uv * uResolution + fract(uTime) * 57.0);
      col += (g - 0.5) * 0.045;

      float vig = smoothstep(0.34, 0.92, r2);
      col *= 1.0 - vig * (0.50 + uFear * 0.42);
      col = mix(col, vec3(0.07, 0.0, 0.01), uFear * 0.15 * smoothstep(0.15, 0.78, r2));
      col = mix(col, vec3(l), uFear * 0.16);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  class PostFX {
    constructor(renderer) {
      this.renderer = renderer;
      this.enabled = true;
      this.qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.qScene = new THREE.Scene();
      this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
      this.quad.frustumCulled = false;
      this.qScene.add(this.quad);

      const type = THREE.UnsignedByteType;
      const opt = {
        minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat, type, depthBuffer: true, stencilBuffer: false
      };
      try {
        this.sceneRT = new THREE.WebGLRenderTarget(4, 4, opt);
        this.brightRT = new THREE.WebGLRenderTarget(4, 4, Object.assign({}, opt, { depthBuffer: false }));
        this.blurA = new THREE.WebGLRenderTarget(4, 4, Object.assign({}, opt, { depthBuffer: false }));
        this.blurB = new THREE.WebGLRenderTarget(4, 4, Object.assign({}, opt, { depthBuffer: false }));
      } catch (e) {
        this.enabled = false;
        return;
      }
      // 场景以 sRGB 显示空间写入 RT，否则后处理合成会整体压暗
      this.sceneRT.texture.encoding = THREE.sRGBEncoding;
      // bloom 的三张 RT 保持 Linear：它们接收的已经是 sRGB 显示值，不能二次编码

      this.brightMat = new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: null }, uThreshold: { value: 0.80 } },
        vertexShader: POST_VERT, fragmentShader: BRIGHT_FRAG,
        depthTest: false, depthWrite: false
      });
      this.blurMat = new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() } },
        vertexShader: POST_VERT, fragmentShader: BLUR_FRAG,
        depthTest: false, depthWrite: false
      });
      this.compMat = new THREE.ShaderMaterial({
        uniforms: {
          tScene: { value: null }, tBloom: { value: null },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uSun: { value: new THREE.Vector2(0.5, 0.6) }, uSunVis: { value: 0 },
          uTime: { value: 0 }, uStorm: { value: 0 }, uUnder: { value: 0 },
          uDepth: { value: 0 },
          uWet: { value: 0 }, uNight: { value: 0 }, uFear: { value: 0 },
          uFlash: { value: 0 }, uBloom: { value: 0.46 }, uExposure: { value: 1.02 }
        },
        vertexShader: POST_VERT, fragmentShader: COMPOSITE_FRAG,
        depthTest: false, depthWrite: false
      });
      this.setSize();
    }

    setSize() {
      if (!this.enabled) return;
      const v = new THREE.Vector2();
      this.renderer.getDrawingBufferSize(v);
      const w = Math.max(2, Math.floor(v.x)), h = Math.max(2, Math.floor(v.y));
      this.sceneRT.setSize(w, h);
      const hw = Math.max(2, Math.floor(w / 4)), hh = Math.max(2, Math.floor(h / 4));
      this.blurW = hw; this.blurH = hh;
      this.brightRT.setSize(hw, hh);
      this.blurA.setSize(hw, hh);
      this.blurB.setSize(hw, hh);
      this.compMat.uniforms.uResolution.value.set(w, h);
    }

    render(scene, camera, p) {
      if (!this.enabled) {
        this.renderer.setRenderTarget(null);
        this.renderer.render(scene, camera);
        return;
      }
      const r = this.renderer;
      r.setRenderTarget(this.sceneRT);
      r.clear();
      r.render(scene, camera);

      // 亮部提取
      this.quad.material = this.brightMat;
      this.brightMat.uniforms.tDiffuse.value = this.sceneRT.texture;
      r.setRenderTarget(this.brightRT);
      r.render(this.qScene, this.qCam);

      // 单次分离高斯模糊（1/4 分辨率，已足够形成大范围光晕）
      this.quad.material = this.blurMat;
      this.blurMat.uniforms.tDiffuse.value = this.brightRT.texture;
      this.blurMat.uniforms.uDir.value.set(2.2 / this.blurW, 0);
      r.setRenderTarget(this.blurA);
      r.render(this.qScene, this.qCam);

      this.blurMat.uniforms.tDiffuse.value = this.blurA.texture;
      this.blurMat.uniforms.uDir.value.set(0, 2.2 / this.blurH);
      r.setRenderTarget(this.blurB);
      r.render(this.qScene, this.qCam);

      const u = this.compMat.uniforms;
      this.quad.material = this.compMat;
      u.tScene.value = this.sceneRT.texture;
      u.tBloom.value = this.blurB.texture;
      u.uTime.value = p.time || 0;
      u.uStorm.value = p.storm || 0;
      u.uUnder.value = p.under || 0;
      u.uDepth.value = p.depth || 0;
      u.uWet.value = p.wet || 0;
      u.uNight.value = p.night || 0;
      u.uFear.value = p.fear || 0;
      u.uFlash.value = p.flash || 0;
      u.uSun.value.copy(p.sunScreen || { x: 0.5, y: 0.7 });
      u.uSunVis.value = p.sunVis || 0;
      r.setRenderTarget(null);
      r.clear();
      r.render(this.qScene, this.qCam);
    }
  }

  class SeaWorld {
    constructor(canvas) {
      this.canvas = canvas;
      this.time = 0;
      this.storm = 0;
      this.stormTarget = 0;
      this.rainAmount = 0;
      this.underwater = false;
      this.flash = 0;
      this.splash = 0;
      this.fear = 0;
      this.sunScreen = new THREE.Vector2(0.5, 0.7);
      this.lightningTimer = 14;
      this.dayFactor = 1;
      this.sunset = 0;
      this.sunDir = new THREE.Vector3(0.4, 0.8, -0.4).normalize();
      this.night = 0;
      this.windAngle = 0.45;
      this.windStrength = 0.55;
      this.stormWarn = 0;
      this.waveScale = 1.0;
      this.waveScaleT = 1.0;
      this.visibility = 1.0;
      this.depth = 0;

      const renderer = this.renderer = new THREE.WebGLRenderer({
        canvas, antialias: true, alpha: false, powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.96;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.08, 1600);
      this.camera.position.set(0, 2.2, 0);
      this.scene.fog = new THREE.FogExp2(0xa9c6c9, 0.0026);
      this.scene.add(this.camera);

      // 潜水手电：深潜时唯一可控的光源
      this.diveLight = new THREE.PointLight(0xa9fbff, 0, 24, 2);
      this.diveLight.position.set(0, -0.15, -0.35);
      this.diveLight.visible = false;
      this.camera.add(this.diveLight);

      this._buildLights();
      this._buildSky();
      this._buildOcean();
      this._buildRain();
      this._buildUnderwaterParticles();
      this._buildUnderwaterRays();
      this._buildSunSprite();
      this._buildWildlife();
      this._buildLightning();
      this.params = {
        storm: 0, under: 0, wet: 0, night: 0, fear: 0, sunVis: 0,
        sunScreen: new THREE.Vector2(0.5, 0.7), flash: 0, time: 0
      };
      this.post = new PostFX(renderer);
      window.addEventListener('resize', () => this.resize());
      this.resize();
    }

    _buildLights() {
      this.hemi = new THREE.HemisphereLight(0xbfe3ea, 0x0a2430, 0.85);
      this.scene.add(this.hemi);

      this.sun = new THREE.DirectionalLight(0xfff0d8, 1.35);
      this.sun.position.set(40, 70, -30);
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(2048, 2048);
      this.sun.shadow.camera.near = 1;
      this.sun.shadow.camera.far = 180;
      this.sun.shadow.camera.left = -26;
      this.sun.shadow.camera.right = 26;
      this.sun.shadow.camera.top = 26;
      this.sun.shadow.camera.bottom = -26;
      this.sun.shadow.bias = -0.0006;
      this.sun.shadow.normalBias = 0.03;
      this.scene.add(this.sun);
      this.sunTarget = new THREE.Object3D();
      this.scene.add(this.sunTarget);
      this.sun.target = this.sunTarget;

      this.moonLight = new THREE.DirectionalLight(0x8fb4e0, 0.0);
      this.moonLight.position.set(-30, 50, 20);
      this.scene.add(this.moonLight);

      this.ambient = new THREE.AmbientLight(0x9fc3cc, 0.18);
      this.scene.add(this.ambient);
    }

    _buildSky() {
      const geo = new THREE.SphereGeometry(1200, 40, 24);
      this.skyMat = new THREE.ShaderMaterial({
        uniforms: {
          uSunDir: { value: this.sunDir },
          uDay: { value: 1 },
          uSunset: { value: 0 },
          uStorm: { value: 0 },
          uTime: { value: 0 },
          uSkyTop: { value: new THREE.Color(0x2c6ea8) },
          uSkyHorizon: { value: new THREE.Color(0x9fc8cf) },
          uNightTop: { value: new THREE.Color(0x02060f) },
          uNightHorizon: { value: new THREE.Color(0x0a1a28) }
        },
        vertexShader: SKY_VERT,
        fragmentShader: SKY_FRAG,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        toneMapped: false
      });
      this.sky = new THREE.Mesh(geo, this.skyMat);
      this.sky.renderOrder = -10;
      this.sky.frustumCulled = false;
      this.scene.add(this.sky);
    }

    _buildOcean() {
      const geo = new THREE.PlaneGeometry(900, 900, 170, 170);
      geo.rotateX(-Math.PI / 2);
      this.oceanMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uCenter: { value: new THREE.Vector2(0, 0) },
          uStorm: { value: 0 },
          uWind: { value: this.windAngle },
          uWaveScale: { value: 1.0 },
          uSunDir: { value: this.sunDir },
          uSunColor: { value: new THREE.Color(0xfff2d8) },
          uDeep: { value: new THREE.Color(0x04222c) },
          uShallow: { value: new THREE.Color(0x0a6b72) },
          uSkyTop: { value: new THREE.Color(0x2c6ea8) },
          uSkyHorizon: { value: new THREE.Color(0x9fc8cf) },
          uFogColor: { value: new THREE.Color(0x9fc8cf) },
          uFogDensity: { value: 0.0026 },
          uDay: { value: 1 },
          uSunset: { value: 0 },
          uUnderwater: { value: 0 }
        },
        vertexShader: OCEAN_VERT,
        fragmentShader: OCEAN_FRAG,
        side: THREE.DoubleSide,
        fog: false,
        toneMapped: false
      });
      this.ocean = new THREE.Mesh(geo, this.oceanMat);
      this.ocean.frustumCulled = false;
      this.ocean.renderOrder = 0;
      this.scene.add(this.ocean);
    }

    _buildRain() {
      const COUNT = 1500;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(COUNT * 6);
      this.rainDrops = [];
      for (let i = 0; i < COUNT; i++) {
        this.rainDrops.push({
          x: (Math.random() - 0.5) * 80,
          y: Math.random() * 30,
          z: (Math.random() - 0.5) * 80,
          v: 18 + Math.random() * 22
        });
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.LineBasicMaterial({
        color: 0xbdd9e2, transparent: true, opacity: 0.0, depthWrite: false, fog: false
      });
      this.rain = new THREE.LineSegments(geo, mat);
      this.rain.frustumCulled = false;
      this.scene.add(this.rain);
    }

    _buildUnderwaterParticles() {
      const COUNT = 620;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 66;
        pos[i * 3 + 1] = -Math.random() * 30;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 66;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: 0xbfeef0, size: 0.095, transparent: true, opacity: 0.0,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
      });
      this.snow = new THREE.Points(geo, mat);
      this.snow.frustumCulled = false;
      this.scene.add(this.snow);
      this.bubbles = null;
    }

    _buildUnderwaterRays() {
      this.rayGroup = new THREE.Group();
      this.rayGroup.visible = false;
      const c = document.createElement('canvas');
      c.width = 64; c.height = 256;
      const g = c.getContext('2d');
      const grd = g.createLinearGradient(0, 0, 0, 256);
      grd.addColorStop(0, 'rgba(180,245,245,0.55)');
      grd.addColorStop(0.5, 'rgba(130,220,225,0.18)');
      grd.addColorStop(1, 'rgba(90,180,200,0)');
      g.fillStyle = grd; g.fillRect(0, 0, 64, 256);
      g.globalCompositeOperation = 'destination-in';
      const edge = g.createLinearGradient(0, 0, 64, 0);
      edge.addColorStop(0, 'rgba(0,0,0,0)');
      edge.addColorStop(0.35, 'rgba(0,0,0,1)');
      edge.addColorStop(0.65, 'rgba(0,0,0,1)');
      edge.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = edge; g.fillRect(0, 0, 64, 256);
      const tex = new THREE.CanvasTexture(c);
      this.rays = [];
      for (let i = 0; i < 16; i++) {
        const mat = new THREE.MeshBasicMaterial({
          map: tex, transparent: true, opacity: 0.0, depthWrite: false,
          blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false
        });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 23), mat);
        const a = Math.random() * Math.PI * 2;
        const r = rand(3, 34);
        m.position.set(Math.cos(a) * r, -9.5, Math.sin(a) * r);
        m.rotation.z = Math.random() * 0.7 - 0.35;
        m.rotation.y = a;
        m.renderOrder = 6;
        this.rayGroup.add(m);
        this.rays.push({ mesh: m, base: 0.08 + Math.random() * 0.09, phase: Math.random() * 6.28 });
      }
      this.scene.add(this.rayGroup);
    }

    _buildSunSprite() {
      const tex = glowTexture('rgba(255,250,235,0.95)', 'rgba(255,180,110,0.5)');
      const mat = new THREE.SpriteMaterial({
        map: tex, color: 0xffffff, transparent: true, opacity: 0.85,
        depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false
      });
      this.sunSprite = new THREE.Sprite(mat);
      this.sunSprite.scale.set(120, 120, 1);
      this.sunSprite.renderOrder = -9;
      this.scene.add(this.sunSprite);
    }

    /* ---------------- 海洋生态 ---------------- */
    _buildWildlife() {
      // 海鸟群：远处盘旋，风暴前会贴近海面
      this.birds = [];
      const birdMat = new THREE.MeshStandardMaterial({ color: 0x6f7d80, roughness: 0.8, side: THREE.DoubleSide });
      const wingMat = new THREE.MeshStandardMaterial({ color: 0xaeb9b8, roughness: 0.85, side: THREE.DoubleSide });
      for (let i = 0; i < 11; i++) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), birdMat);
        body.scale.set(0.7, 0.6, 2.1);
        g.add(body);
        const wings = [];
        [-1, 1].forEach(s => {
          const w = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.42, 3, 1), wingMat);
          w.position.x = s * 0.72;
          w.rotation.z = s * 0.12;
          g.add(w);
          wings.push(w);
        });
        const a = Math.random() * 6.28;
        g.position.set(Math.cos(a) * 30, 16 + Math.random() * 10, Math.sin(a) * 30);
        this.scene.add(g);
        this.birds.push({
          g, wings, angle: a, radius: 22 + Math.random() * 30,
          y: 15 + Math.random() * 12, speed: 0.12 + Math.random() * 0.12,
          phase: Math.random() * 6.28, cx: 0, cz: 0
        });
      }

      // 远洋鲸：低频、巨大的剪影
      const whale = new THREE.Group();
      const wm = new THREE.MeshStandardMaterial({ color: 0x263a42, roughness: 0.7, metalness: 0.05 });
      const wb = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), wm);
      wb.scale.set(2.1, 1.5, 7.8);
      whale.add(wb);
      const wt = new THREE.Group();
      wt.position.z = -7.2;
      const tail = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.6, 3), wm);
      tail.rotation.x = Math.PI / 2;
      tail.scale.set(0.25, 0.85, 1);
      wt.add(tail);
      whale.add(wt);
      [-1, 1].forEach(s => {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3.4, 3), wm);
        fin.position.set(s * 1.9, -0.2, 1.4);
        fin.rotation.z = s * 1.2;
        fin.rotation.x = -0.2;
        fin.scale.set(0.2, 1, 0.7);
        whale.add(fin);
      });
      whale.scale.setScalar(0.9);
      whale.position.set(95, -4.5, -70);
      this.scene.add(whale);
      this.whale = {
        g: whale, tail: wt, angle: Math.random() * 6.28, radius: 90,
        y: -4.5, surface: 0, next: 24 + Math.random() * 18, blow: null
      };
      // 鲸喷气
      const sprayMat = new THREE.PointsMaterial({
        map: window.Models.glowTex, color: 0xd8f0f4, size: 1.1, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
      });
      const sg = new THREE.BufferGeometry();
      const sp = new Float32Array(40 * 3);
      for (let i = 0; i < 40; i++) {
        const a = Math.random() * 6.28, r = Math.random();
        sp[i * 3] = Math.cos(a) * r * 1.1;
        sp[i * 3 + 1] = Math.random() * 3.4;
        sp[i * 3 + 2] = Math.sin(a) * r * 1.1;
      }
      sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
      this.whaleSpray = new THREE.Points(sg, sprayMat);
      this.whaleSpray.visible = false;
      this.scene.add(this.whaleSpray);

      // 飞鱼
      this.flyingFish = [];
      const fm = new THREE.MeshStandardMaterial({ color: 0xb9ced0, roughness: 0.35, metalness: 0.4 });
      for (let i = 0; i < 7; i++) {
        const f = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.55, 5), fm);
        f.rotation.x = Math.PI / 2;
        f.visible = false;
        this.scene.add(f);
        this.flyingFish.push({ m: f, t: 0, active: false, from: new THREE.Vector3(), to: new THREE.Vector3(), h: 0 });
      }
      this.fishTimer = 4;

      // 夜光藻：夜里随浪漂浮的冷光
      const BN = 520;
      const bg = new THREE.BufferGeometry();
      const bp = new Float32Array(BN * 3);
      this.bioSeed = [];
      for (let i = 0; i < BN; i++) {
        bp[i * 3] = (Math.random() - 0.5) * 80;
        bp[i * 3 + 1] = 0.1 + Math.random() * 0.5;
        bp[i * 3 + 2] = (Math.random() - 0.5) * 80;
        this.bioSeed.push({ x: bp[i * 3], z: bp[i * 3 + 2], p: Math.random() * 6.28 });
      }
      bg.setAttribute('position', new THREE.BufferAttribute(bp, 3));
      const bm = new THREE.PointsMaterial({
        map: window.Models.glowTex, color: 0x64e8d8, size: 0.25, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
      });
      this.biolum = new THREE.Points(bg, bm);
      this.biolum.frustumCulled = false;
      this.scene.add(this.biolum);
      this.biolum.userData.base = this.bioSeed;

      // 深海的凝视：巨大阴影偶尔从木筏下方掠过
      const shadowMat = new THREE.MeshBasicMaterial({ color: 0x02080c, transparent: true, opacity: 0.0, depthWrite: false });
      const shadow = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), shadowMat);
      shadow.scale.set(6, 0.8, 14);
      shadow.position.set(0, -9, -14);
      shadow.visible = false;
      this.scene.add(shadow);
      this.deepShadow = { m: shadow, t: 35, active: false, angle: 0, r: 18, dur: 0 };
    }

    _buildLightning() {
      this.bolt = new THREE.Group();
      this.bolt.visible = false;
      this.scene.add(this.bolt);
      this.boltT = 0;
      this.boltLife = 0;
    }

    strikeLightning() {
      this.lightning();
      this.bolt.visible = true;
      this.boltT = 0;
      this.boltLife = 0.24;
      this.bolt.clear();
      const az = this.camera.rotation.y + (Math.random() - 0.5) * 1.6;
      const dist = 90 + Math.random() * 120;
      const bx = this.camera.position.x - Math.sin(az) * dist;
      const bz = this.camera.position.z - Math.cos(az) * dist;
      const top = 95 + Math.random() * 40;
      const make = (x0, y0, z0, x1, y1, z1, mat) => {
        const geo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)
        ]);
        this.bolt.add(new THREE.Line(geo, mat));
      };
      const mat = new THREE.LineBasicMaterial({ color: 0xdcefff, transparent: true, opacity: 0.95, depthWrite: false, fog: false });
      const pts = [new THREE.Vector3(bx, top, bz)];
      let x = bx, z = bz;
      for (let i = 1; i <= 9; i++) {
        x += (Math.random() - 0.5) * 14;
        z += (Math.random() - 0.5) * 10;
        pts.push(new THREE.Vector3(x, top - i * (top / 9.5), z));
      }
      pts.push(new THREE.Vector3(x, 0, z));
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      this.bolt.add(new THREE.Line(geo, mat));
      for (let b = 0; b < 3; b++) {
        const s = 2 + Math.floor(Math.random() * 4);
        make(pts[s].x, pts[s].y, pts[s].z,
          pts[s].x + (Math.random() - 0.5) * 40, pts[s].y - 12 - Math.random() * 18, pts[s].z + (Math.random() - 0.5) * 25, mat);
      }
      this.bolt.position.set(0, 0, 0);
    }

    resize() {
      const w = window.innerWidth, h = window.innerHeight;
      this.renderer.setSize(w, h);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      if (this.post) this.post.setSize();
    }

    setWeather(name) {
      const map = { clear: 0.02, cloudy: 0.18, rain: 0.45, fog: 0.30, storm: 1.0 };
      this.stormTarget = map[name] != null ? map[name] : 0.02;
    }

    // 季节切换：风向、浪高、能见度整体改变
    setSeason(wind, wave, vis) {
      this.windStrength = wind != null ? wind : this.windStrength;
      this.waveScaleT = wave != null ? wave : this.waveScaleT;
      this.visibilityT = vis != null ? vis : (this.visibilityT || 1);
    }

    setUnderwater(v) {
      this.underwater = !!v;
      this.sky.visible = !v;
      this.sunSprite.visible = !v;
      if (this.diveLight) {
        this.diveLight.visible = !!v;
        this.diveLight.intensity = v ? 2.1 : 0;
      }
      this.oceanMat.uniforms.uUnderwater.value = v ? 1 : 0;
      this.snow.material.opacity = v ? 0.62 : 0;
      if (this.rayGroup) this.rayGroup.visible = !!v;
      document.body.classList.toggle('diving', !!v);
    }

    // 入水/出水：镜头挂满水珠，再慢慢退去
    splashWater(v) {
      this.splash = Math.min(1, this.splash + (v == null ? 0.9 : v));
    }

    lightning() {
      this.flash = 1;
    }

    heightAt(x, z) {
      const t = this.time;
      let h = 0;
      const scale = (1 + this.storm * 1.75) * this.waveScale;
      const c = Math.cos(this.windAngle), s = Math.sin(this.windAngle);
      for (let i = 0; i < WAVES.length; i++) {
        const w = WAVES[i];
        const dx = w.dx * c - w.dz * s;
        const dz = w.dx * s + w.dz * c;
        const k = (Math.PI * 2) / w.len;
        const f = k * (dx * x + dz * z - w.speed * t);
        h += w.amp * scale * Math.sin(f);
      }
      return h;
    }

    slopeAt(x, z) {
      const t = this.time;
      let dhx = 0, dhz = 0;
      const scale = (1 + this.storm * 1.75) * this.waveScale;
      const c = Math.cos(this.windAngle), s = Math.sin(this.windAngle);
      for (let i = 0; i < WAVES.length; i++) {
        const w = WAVES[i];
        const dx = w.dx * c - w.dz * s;
        const dz = w.dx * s + w.dz * c;
        const k = (Math.PI * 2) / w.len;
        const f = k * (dx * x + dz * z - w.speed * t);
        const cc = Math.cos(f) * w.amp * scale * k;
        dhx += cc * dx;
        dhz += cc * dz;
      }
      return { dhx, dhz };
    }

    _updateWildlife(dt, cam) {
      const t = this.time;
      // 海鸟
      const warn = this.stormWarn || 0;
      for (const b of this.birds) {
        if (b.baseY == null) b.baseY = b.y;
        b.angle += b.speed * dt * (1 + warn * 1.7);
        b.cx += (cam.position.x - b.cx) * Math.min(1, dt * 0.4);
        b.cz += (cam.position.z - b.cz) * Math.min(1, dt * 0.4);
        const x = b.cx + Math.cos(b.angle) * b.radius;
        const z = b.cz + Math.sin(b.angle) * b.radius;
        const by = b.baseY + (9.2 - b.baseY) * warn;
        b.g.position.set(x, by + Math.sin(t * 0.6 + b.phase) * (0.8 + warn * 0.4), z);
        b.g.rotation.y = -b.angle + Math.PI / 2;
        b.g.rotation.z = Math.sin(t * 0.9 + b.phase) * 0.08;
        const flap = Math.sin(t * (5.5 + this.storm * 2) + b.phase) * (0.55 + this.storm * 0.2);
        if (b.wings[0]) {
          b.wings[0].rotation.z = 0.16 + flap;
          b.wings[1].rotation.z = -0.16 - flap;
        }
        b.g.visible = !this.underwater;
      }

      // 鲸：远远地经过；每隔一段时间浮出水面换气
      const w = this.whale;
      if (w) {
        w.angle += dt * 0.012;
        w.next -= dt;
        if (w.next <= 0 && w.surface <= 0) { w.surface = 0.001; w.surfDur = 7 + Math.random() * 5; }
        if (w.surface > 0) {
          w.surface += dt;
          if (w.surfDur && w.surface > w.surfDur) { w.surface = 0; w.next = 30 + Math.random() * 40; }
        }
        const rr = 88 + Math.sin(t * 0.03) * 10;
        const x = cam.position.x + Math.cos(w.angle) * rr;
        const z = cam.position.z + Math.sin(w.angle) * rr;
        const rise = w.surface > 0 ? Math.sin(Math.min(1, w.surface / 1.6) * Math.PI * 0.5) * 2.6 : 0;
        w.g.position.set(x, -4.6 + rise, z);
        w.g.rotation.y = -w.angle + Math.PI / 2;
        w.g.rotation.z = Math.sin(t * 0.35) * 0.03;
        w.tail.rotation.x = Math.sin(t * 0.9) * 0.18;
        w.g.visible = !this.underwater;
        this.whaleSpray.visible = rise > 0.7;
        if (this.whaleSpray.visible) {
          this.whaleSpray.position.set(x, -1.7 + rise, z);
          const head = new THREE.Vector3(0, 1.2, 5.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), w.g.rotation.y);
          this.whaleSpray.position.add(head);
          this.whaleSpray.material.opacity = Math.min(0.75, (rise - 0.6) * 1.4);
          this.whaleSpray.rotation.y = t * 0.4;
          this.whaleSpray.scale.set(1 + Math.sin(t * 2) * 0.1, 1 + (w.surface || 0) * 0.1, 1);
          if (!w.blown) { w.blown = true; this.whaleCall = true; }
        } else {
          w.blown = false;
        }
      }

      // 飞鱼：海面平静时偶尔跃出
      this.fishTimer -= dt;
      if (this.fishTimer <= 0) {
        this.fishTimer = 5 + Math.random() * 9;
        const f = this.flyingFish.find(x => !x.active);
        if (f && this.storm < 0.55 && !this.underwater) {
          f.active = true;
          f.t = 0;
          f.h = 1.2 + Math.random() * 1.8;
          const a = Math.random() * 6.28;
          const r = 8 + Math.random() * 20;
          f.from.set(cam.position.x + Math.cos(a) * r, 0.1, cam.position.z + Math.sin(a) * r);
          f.to.set(f.from.x + Math.cos(a + 1.4) * (7 + Math.random() * 6), 0.1,
            f.from.z + Math.sin(a + 1.4) * (7 + Math.random() * 6));
          f.m.visible = true;
        }
      }
      for (const f of this.flyingFish) {
        if (!f.active) continue;
        f.t += dt / 1.25;
        if (f.t >= 1) { f.active = false; f.m.visible = false; continue; }
        const x = f.from.x + (f.to.x - f.from.x) * f.t;
        const z = f.from.z + (f.to.z - f.from.z) * f.t;
        const y = 0.15 + Math.sin(f.t * Math.PI) * f.h;
        f.m.position.set(x, y, z);
        f.m.rotation.y = Math.atan2(f.to.x - f.from.x, f.to.z - f.from.z);
        f.m.rotation.x = Math.PI / 2 + Math.cos(f.t * Math.PI) * 0.5;
      }

      // 夜光藻
      if (this.biolum) {
        const night = this.night;
        const vis = Math.max(night * 0.85, this.underwater ? 0.9 : 0) * (0.55 + this.storm * 0.25);
        this.biolum.material.opacity = vis;
        this.biolum.visible = vis > 0.02;
        if (vis > 0.02) {
          const arr = this.biolum.geometry.attributes.position.array;
          for (let i = 0; i < this.bioSeed.length; i++) {
            const s = this.bioSeed[i];
            arr[i * 3] = cam.position.x + s.x + Math.sin(t * 0.25 + s.p) * 0.5;
            arr[i * 3 + 1] = 0.18 + Math.sin(t * 1.1 + s.p) * 0.12;
            arr[i * 3 + 2] = cam.position.z + s.z + Math.cos(t * 0.21 + s.p) * 0.5;
          }
          this.biolum.geometry.attributes.position.needsUpdate = true;
        }
      }

      // 深海巨影
      const ds = this.deepShadow;
      if (ds) {
        if (!ds.active) {
          ds.t -= dt;
          if (ds.t <= 0 && this.night > 0.55 && !this.underwater) {
            ds.active = true;
            ds.dur = 0;
            ds.angle = Math.random() * 6.28;
            ds.m.visible = true;
            ds.m.material.opacity = 0;
            this.deepShadowCall = true;
          }
        } else {
          ds.dur += dt;
          const k = ds.dur / 11;
          const dist = 10 + Math.sin(k * Math.PI) * 8;
          const ang = ds.angle + ds.dur * 0.32;
          ds.m.position.set(cam.position.x + Math.cos(ang) * dist, -8.4,
            cam.position.z + Math.sin(ang) * dist);
          ds.m.rotation.y = -ang;
          ds.m.material.opacity = Math.sin(Math.min(1, k) * Math.PI) * 0.55;
          if (ds.dur > 11) { ds.active = false; ds.m.visible = false; ds.t = 45 + Math.random() * 50; }
        }
      }
    }

    update(dt, env) {
      this.time += dt;
      const t = this.time;
      const cam = this.camera;

      this.storm += (this.stormTarget - this.storm) * Math.min(1, dt * 0.5);
      if (env.fear != null) this.fear += (env.fear - this.fear) * Math.min(1, dt * 1.4);
      this.waveScale += (this.waveScaleT - this.waveScale) * Math.min(1, dt * 0.35);
      this.visibility += ((this.visibilityT || 1) - this.visibility) * Math.min(1, dt * 0.4);
      this.windAngle += dt * (0.006 + this.windStrength * 0.014);

      // 自适应分辨率：低端机自动降采样，高端机缓慢升回
      this._perfAcc = (this._perfAcc || 0) + dt;
      this._perfN = (this._perfN || 0) + 1;
      if (this._perfAcc > 2.5) {
        const fps = this._perfN / this._perfAcc;
        const cur = this.renderer.getPixelRatio();
        const cap = Math.min(window.devicePixelRatio || 1, 1.75);
        if (fps < 42 && cur > 1.0) {
          this.renderer.setPixelRatio(Math.max(1.0, cur * 0.86));
          if (this.post) this.post.setSize();
        } else if (fps > 57 && cur < cap) {
          this.renderer.setPixelRatio(Math.min(cap, cur + 0.08));
          if (this.post) this.post.setSize();
        }
        this._perfAcc = 0; this._perfN = 0;
      }
      const rainTarget = this.storm > 0.28 ? Math.min(1, (this.storm - 0.25) * 2.4) : 0;
      const rainRate = rainTarget > this.rainAmount ? 1.85 : 2.35;
      this.rainAmount += (rainTarget - this.rainAmount) * Math.min(1, dt * rainRate);

      // ---- 太阳位置与光照 ----
      const tod = env.tod != null ? env.tod : 12;
      const ang = ((tod - 6) / 12) * Math.PI;
      const sunAlt = Math.sin(ang);
      const cosA = Math.cos(ang);
      this.sunDir.set(cosA * 0.72, sunAlt, -0.46).normalize();
      const dayTarget = smooth(0.02, 0.28, sunAlt);
      this.dayFactor += (dayTarget - this.dayFactor) * Math.min(1, dt * 1.2);
      const sunTarget = Math.exp(-Math.pow(sunAlt / 0.30, 2)) * 0.95;
      this.sunset += (sunTarget - this.sunset) * Math.min(1, dt * 0.9);
      this.night = 1 - this.dayFactor;

      const stormDark = this.storm * 0.62;
      const day = clamp(this.dayFactor - stormDark * 0.55, 0.06, 1);
      const sunColor = new THREE.Color().setRGB(
        lerp(0.62, 1.0, 1 - this.sunset),
        lerp(0.42, 0.92, 1 - this.sunset * 0.7),
        lerp(0.30, 0.80, 1 - this.sunset * 0.5)
      );
      const sunI = Math.max(0, sunAlt) * 1.55 * (1 - this.storm * 0.7) + 0.05;
      this.sun.intensity = sunI;
      this.sun.color.copy(sunColor);
      this.sun.position.copy(cam.position).add(new THREE.Vector3(
        this.sunDir.x, Math.max(0.12, this.sunDir.y), this.sunDir.z
      ).multiplyScalar(85));
      this.sunTarget.position.copy(cam.position);
      this.sun.castShadow = sunAlt > 0.02;
      this.sunTarget.updateMatrixWorld();

      this.moonLight.intensity = clamp(this.night, 0, 1) * 0.4 * (1 - this.storm * 0.6);
      this.hemi.intensity = (0.12 + day * 0.26) * (1 - this.storm * 0.35);
      this.hemi.color.setRGB(lerp(0.10, 0.55, day), lerp(0.16, 0.72, day), lerp(0.22, 0.82, day));
      this.hemi.groundColor.setRGB(0.015, 0.05, 0.07);
      this.ambient.intensity = 0.04 + day * 0.05 + this.flash * 1.8;
      this.ambient.color.setRGB(0.5 + this.flash * 0.5, 0.65 + this.flash * 0.35, 0.8);
      if (this.underwater) {
        const depthK = clamp((env.depth || 0) / 26, 0, 1);
        this.depth += ((env.depth || 0) - this.depth) * Math.min(1, dt * 0.7);
        this.hemi.intensity = 0.95 - depthK * 0.58;
        this.hemi.color.setRGB(0.13 - depthK * 0.10, 0.50 - depthK * 0.34, 0.60 - depthK * 0.40);
        this.hemi.groundColor.setRGB(0.015, 0.08, 0.10);
        this.sun.intensity = 0.85 - depthK * 0.68;
        this.ambient.intensity = 0.46 - depthK * 0.20;
        this.ambient.color.setRGB(0.10 - depthK * 0.04, 0.38 - depthK * 0.18, 0.48 - depthK * 0.22);
        if (this.diveLight) this.diveLight.intensity = 1.2 + depthK * 1.3 + this.flash * 3;
      }

      // ---- 色彩 ----
      const skyTop = new THREE.Color(
        lerp(0.012, 0.026, day), lerp(0.032, 0.115, day), lerp(0.075, 0.34, day)
      );
      const skyHorizon = new THREE.Color(
        lerp(0.028, 0.20, day), lerp(0.06, 0.42, day), lerp(0.10, 0.55, day)
      );
      skyHorizon.lerp(new THREE.Color(0.95, 0.42, 0.20), this.sunset * 0.42);
      skyHorizon.lerp(new THREE.Color(0.05, 0.075, 0.09), this.storm * 0.55 * (0.3 + day * 0.7));
      skyTop.lerp(new THREE.Color(0.015, 0.022, 0.03), this.storm * 0.5);

      this.skyMat.uniforms.uDay.value = day;
      this.skyMat.uniforms.uSunset.value = this.sunset;
      this.skyMat.uniforms.uStorm.value = this.storm;
      this.skyMat.uniforms.uTime.value = t;
      this.skyMat.uniforms.uSunDir.value.copy(this.sunDir);
      this.skyMat.uniforms.uSkyTop.value.copy(skyTop);
      this.skyMat.uniforms.uSkyHorizon.value.copy(skyHorizon);

      const fogCol = skyHorizon.clone().multiplyScalar(0.48);
      fogCol.lerp(new THREE.Color(0.06, 0.14, 0.20), 0.4);
      fogCol.lerp(new THREE.Color(0.035, 0.05, 0.065), this.storm * 0.45 * (0.3 + day * 0.7));
      if (this.underwater) {
        const depthK = clamp(this.depth / 26, 0, 1);
        fogCol.setRGB(0.016 - depthK * 0.004, 0.078 - depthK * 0.022, 0.11 - depthK * 0.034);
        this.scene.fog.color.copy(fogCol);
        this.scene.fog.density = 0.023 + depthK * 0.011;
      } else {
        this.scene.fog.color.copy(fogCol);
        this.scene.fog.density = (0.00105 + this.storm * 0.0032 + this.rainAmount * 0.0011 + this.night * 0.0004) *
          (1 + (1 - this.visibility) * 1.6);
      }

      const u = this.oceanMat.uniforms;
      u.uTime.value = t;
      u.uStorm.value = this.storm;
      u.uWind.value = this.windAngle;
      u.uWaveScale.value = this.waveScale;
      u.uDay.value = day;
      u.uSunset.value = this.sunset;
      u.uSunDir.value.copy(this.sunDir);
      u.uSunColor.value.copy(sunColor).multiplyScalar(0.45 + day * 0.9);
      u.uDeep.value.setRGB(
        lerp(0.001, 0.004, day) * (1 - this.storm * 0.45),
        lerp(0.010, 0.034, day) * (1 - this.storm * 0.32),
        lerp(0.022, 0.072, day) * (1 - this.storm * 0.28)
      );
      u.uShallow.value.setRGB(
        lerp(0.003, 0.011, day),
        lerp(0.028, 0.155, day) * (1 - this.storm * 0.48),
        lerp(0.050, 0.195, day) * (1 - this.storm * 0.42)
      );
      u.uSkyTop.value.copy(skyTop);
      u.uSkyHorizon.value.copy(skyHorizon);
      u.uFogColor.value.copy(fogCol);
      u.uFogDensity.value = this.underwater ? 0.032 : (0.00125 + this.storm * 0.0034) * (1 + (1 - this.visibility) * 1.4);

      // 海洋跟随相机
      const cx = cam.position.x, cz = cam.position.z;
      u.uCenter.value.set(cx, cz);
      this.sky.position.copy(cam.position);
      this.snow.position.set(cx, cam.position.y - 4, cz);
      this.rayGroup.visible = this.underwater;
      if (this.underwater) {
        this.rayGroup.position.set(cx, 0, cz);
        for (const r of this.rays) {
          r.mesh.material.opacity = r.base * (0.7 + 0.3 * Math.sin(t * 0.5 + r.phase));
        }
      }
      this.sunSprite.position.copy(cam.position).add(this.sunDir.clone().multiplyScalar(760));
      this.sunSprite.material.opacity = clamp(sunAlt * 5, 0, 1) * (1 - this.storm * 0.55) * (this.underwater ? 0.0 : 0.62);
      this.sunSprite.scale.setScalar(58 + this.sunset * 58);

      // ---- 雨 ----
      const rp = this.rain.geometry.attributes.position.array;
      if (this.rainAmount > 0.02) {
        for (let i = 0; i < this.rainDrops.length; i++) {
          const d = this.rainDrops[i];
          d.y -= d.v * dt;
          d.x += dt * 2.2;
          if (d.y < -1) {
            d.y = 22 + Math.random() * 12;
            d.x = (Math.random() - 0.5) * 80;
            d.z = (Math.random() - 0.5) * 80;
          }
          const idx = i * 6;
          rp[idx] = d.x; rp[idx + 1] = d.y; rp[idx + 2] = d.z;
          rp[idx + 3] = d.x - 0.12; rp[idx + 4] = d.y + 0.9; rp[idx + 5] = d.z - 0.02;
        }
        this.rain.geometry.attributes.position.needsUpdate = true;
        this.rain.position.set(cx, cam.position.y, cz);
      }
      this.rain.material.opacity = this.rainAmount * 0.72;
      this.rain.visible = this.rainAmount > 0.02 && !this.underwater;

      // ---- 闪电 ----
      if (this.flash > 0) this.flash = Math.max(0, this.flash - dt * 3.2);
      if (this.storm > 0.62 && !this.underwater) {
        this.lightningTimer -= dt;
        if (this.lightningTimer <= 0) {
          this.lightningTimer = 9 + Math.random() * 22;
          this.strikeLightning();
        }
      }
      if (this.boltT < this.boltLife) {
        this.boltT += dt;
        const k = Math.max(0, 1 - this.boltT / this.boltLife);
        this.bolt.visible = true;
        this.bolt.children.forEach(c => { if (c.material) c.material.opacity = 0.95 * k; });
        if (this.boltT >= this.boltLife) this.bolt.visible = false;
      }

      // ---- 生态 ----
      this._updateWildlife(dt, cam);

      // 太阳在屏幕上的位置，用于镜头光晕
      const sv = this.sunDir.clone().multiplyScalar(150).add(cam.position).project(cam);
      this.sunScreen.set(sv.x * 0.5 + 0.5, sv.y * 0.5 + 0.5);
      this.params.sunScreen = this.sunScreen;
      this.params.sunVis = clamp(1 - Math.abs(this.sunScreen.x - 0.5) * 1.3, 0, 1) *
        clamp(1 - Math.abs(this.sunScreen.y - 0.5) * 1.2, 0, 1) *
        clamp(this.sunDir.y * 3.2, 0, 1) * (1 - this.storm * 0.8) * (this.underwater ? 0 : 1);

      this.sky.position.copy(cam.position);
    }

    render() {
      if (!this.post || !this.post.enabled) {
        this.renderer.setRenderTarget(null);
        this.renderer.render(this.scene, this.camera);
        return;
      }
      const p = this.params;
      p.time = this.time;
      p.storm = this.storm;
      p.under = this.underwater ? 1 : 0;
      p.depth = this.depth;
      p.night = this.night;
      p.flash = this.flash;
      p.fear = this.fear || 0;
      p.wet = this.underwater ? 0.25 : this.rainAmount * 0.85 + this.splash;
      this.post.render(this.scene, this.camera, p);
      if (this.splash > 0) this.splash = Math.max(0, this.splash - 0.012);
    }
  }

  window.SeaWorld = SeaWorld;
  window.SEA_WAVES = WAVES;
})();
