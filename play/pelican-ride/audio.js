(() => {
  'use strict';

  const AC = window.AudioContext || window.webkitAudioContext;
  const api = {
    available: false,
    started: false,
    muted: false,
    start() {},
    toggle() {
      return false;
    },
    setMuted() {},
    update() {},
    setMood() {},
    shutter() {},
    chime() {},
    onChange() {
      return () => {};
    }
  };
  window.PelicanAudio = api;
  if (!AC) return;
  api.available = true;

  let ctx = null;
  let master = null;
  let waveGain = null;
  let windGain = null;
  let gullBus = null;
  let noiseBuf = null;
  let clickBuf = null;
  let nextTick = 0;
  let nextGull = 0;
  let nextBell = 0;
  let mood = 2;
  let muted = false;
  let started = false;
  let waveTarget = 0.15;
  const listeners = [];

  function emit() {
    for (let i = 0; i < listeners.length; i++) {
      try {
        listeners[i](api);
      } catch (e) {
        void e;
      }
    }
  }

  api.onChange = (fn) => {
    if (typeof fn !== 'function') return () => {};
    listeners.push(fn);
    return () => {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  };

  function buildNoise(seconds) {
    const n = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099;
      b1 = 0.963 * b1 + w * 0.2965;
      b2 = 0.57 * b2 + w * 1.0526;
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.16;
    }
    const fade = Math.min(4096, Math.floor(n * 0.08));
    for (let i = 0; i < fade; i++) {
      const t = i / fade;
      d[n - fade + i] = d[n - fade + i] * (1 - t) + d[i] * t;
    }
    return buf;
  }

  function buildClick() {
    const n = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const k = 1 - i / n;
      d[i] = (Math.random() * 2 - 1) * k * k;
    }
    return buf;
  }

  function loopNoise(rate) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    src.playbackRate.value = rate;
    return src;
  }

  function addLfo(freq, depth, param) {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.value = depth;
    o.connect(g);
    g.connect(param);
    o.start();
    return o;
  }

  function tick(t, sp) {
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(1750 + sp * 520, t);
    const f = ctx.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 950;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.016, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
    o.connect(f);
    f.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 0.04);
  }

  function gull(t0) {
    const calls = 2 + (Math.random() < 0.4 ? 1 : 0);
    let dest = gullBus;
    if (ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = Math.random() * 1.3 - 0.65;
      pan.connect(gullBus);
      dest = pan;
    }
    for (let i = 0; i < calls; i++) {
      const t = t0 + i * (0.22 + Math.random() * 0.09);
      const o = ctx.createOscillator();
      o.type = 'sine';
      const f0 = 1280 + Math.random() * 340;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f0 * 0.68, t + 0.1);
      o.frequency.exponentialRampToValueAtTime(f0 * 1.06, t + 0.24);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.032, t + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.33);
      o.connect(g);
      g.connect(dest);
      o.start(t);
      o.stop(t + 0.36);
    }
  }

  function bell(t) {
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(988, t);
    o.frequency.exponentialRampToValueAtTime(740, t + 0.35);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.08, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 0.75);
  }

  api.start = function () {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return;
    }
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -20;
      comp.knee.value = 24;
      comp.ratio.value = 3.2;
      comp.attack.value = 0.02;
      comp.release.value = 0.42;
      master.connect(comp);
      comp.connect(ctx.destination);

      noiseBuf = buildNoise(4.8);
      clickBuf = buildClick();

      const sea = loopNoise(0.9);
      const seaFilter = ctx.createBiquadFilter();
      seaFilter.type = 'lowpass';
      seaFilter.frequency.value = 480;
      seaFilter.Q.value = 0.4;
      waveGain = ctx.createGain();
      waveGain.gain.value = 0.15;
      sea.connect(seaFilter);
      seaFilter.connect(waveGain);
      waveGain.connect(master);
      addLfo(0.052, 0.07, waveGain.gain);
      addLfo(0.017, 0.028, waveGain.gain);

      const hiss = loopNoise(0.78);
      const hissFilter = ctx.createBiquadFilter();
      hissFilter.type = 'bandpass';
      hissFilter.frequency.value = 1550;
      hissFilter.Q.value = 0.55;
      const hissGain = ctx.createGain();
      hissGain.gain.value = 0.012;
      hiss.connect(hissFilter);
      hissFilter.connect(hissGain);
      hissGain.connect(master);
      addLfo(0.093, 0.007, hissGain.gain);

      const wind = loopNoise(0.55);
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 620;
      windFilter.Q.value = 0.75;
      windGain = ctx.createGain();
      windGain.gain.value = 0.03;
      wind.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      addLfo(0.13, 0.013, windGain.gain);

      gullBus = ctx.createGain();
      gullBus.gain.value = 0.62;
      gullBus.connect(master);

      sea.start();
      hiss.start();
      wind.start();

      master.gain.setValueAtTime(0, ctx.currentTime);
      master.gain.linearRampToValueAtTime(muted ? 0 : 0.86, ctx.currentTime + 2.2);
      if (ctx.state === 'suspended') ctx.resume();
      started = true;
      api.started = true;
      nextTick = ctx.currentTime + 0.12;
      nextGull = ctx.currentTime + 3 + Math.random() * 5;
      nextBell = ctx.currentTime + 8 + Math.random() * 6;
      emit();
    } catch (e) {
      void e;
      ctx = null;
      master = null;
      started = false;
      api.started = false;
    }
  };

  api.setMuted = function (v) {
    muted = !!v;
    api.muted = muted;
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : 0.86, ctx.currentTime, 0.2);
    }
    emit();
  };

  api.toggle = function () {
    if (!ctx) {
      api.start();
      api.setMuted(false);
      return false;
    }
    api.setMuted(!muted);
    return muted;
  };

  api.setMood = function (index) {
    mood = index;
  };

  api.contextState = function () {
    return ctx ? ctx.state : 'none';
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && ctx && ctx.state === 'suspended') ctx.resume();
  });

  api.update = function (dt, opts) {
    if (!started || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const sp = opts && typeof opts.speed === 'number' ? opts.speed : 0;
    const playing = !opts || opts.playing !== false;
    const target = mood === 3 ? 0.085 : 0.15 + Math.min(0.05, sp * 0.024);
    if (Math.abs(target - waveTarget) > 0.005) {
      waveTarget = target;
      waveGain.gain.setTargetAtTime(target, now, 2.4);
    }
    if (muted) {
      nextTick = now + 0.2;
    } else if (playing && sp > 0.06) {
      const interval = 0.155 / (0.5 + sp * 0.62);
      if (nextTick < now) nextTick = now + 0.02;
      let guard = 0;
      while (nextTick < now + 0.1 && guard < 6) {
        tick(nextTick, sp);
        nextTick += interval;
        guard++;
      }
    } else {
      nextTick = now + 0.14;
    }
    if (now > nextGull) {
      if (!muted && (mood !== 3 || Math.random() < 0.32)) gull(now + 0.06);
      nextGull = now + (mood === 3 ? 13 : 6.5) + Math.random() * 9;
    }
    if (!muted && playing && sp > 0.35 && now > nextBell) {
      bell(now + 0.02);
      nextBell = now + 5 + Math.random() * 10;
    }
    void dt;
  };

  api.shutter = function () {
    if (!started || muted || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    [0, 0.055].forEach((off, i) => {
      const src = ctx.createBufferSource();
      src.buffer = clickBuf;
      const f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.value = i === 0 ? 1300 : 2100;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.07 : 0.045;
      src.connect(f);
      f.connect(g);
      g.connect(master);
      src.start(now + off);
      src.stop(now + off + 0.14);
    });
  };

  api.chime = function () {
    if (!started || muted || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    [1046.5, 1568, 2093].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const g = ctx.createGain();
      const t = now + i * 0.05;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.026 / (i + 1), t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.52);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 0.56);
    });
  };
})();
