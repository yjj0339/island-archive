/* ============================================================
   海上生存 · 程序化音频引擎（无外部音频资源）
   ============================================================ */
(function () {
  'use strict';

  function rand(a, b) { return a + Math.random() * (b - a); }

  class SeaAudio {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.ready = false;
      this.time = 0;
      this.chordIndex = 0;
      this.lastChord = 0;
      this.targets = { ocean: 0.3, wind: 0.16, rain: 0, under: 0, music: 0.5 };
      this.env = { storm: 0, diving: false, night: 0, health: 1 };
      this.nextThunder = 0;
      this.heart = 0;
      this.heartTimer = 0;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = this.ctx = new AC();
      this.master = ctx.createGain();
      this.master.gain.value = 0.0;
      this.master.connect(ctx.destination);

      this.muffle = ctx.createBiquadFilter();
      this.muffle.type = 'lowpass';
      this.muffle.frequency.value = 16000;
      this.muffle.Q.value = 0.4;
      this.muffle.connect(this.master);

      this.comp = ctx.createDynamicsCompressor();
      this.comp.threshold.value = -18;
      this.comp.knee.value = 24;
      this.comp.ratio.value = 5;
      this.comp.attack.value = 0.01;
      this.comp.release.value = 0.3;
      this.comp.connect(this.muffle);

      this.noise = this._makeNoise(5.5);
      this._buildOcean();
      this._buildWind();
      this._buildRain();
      this._buildMusic();
      this.ready = true;
      this.master.gain.linearRampToValueAtTime(0.75, ctx.currentTime + 2.2);
    }

    _makeNoise(seconds) {
      const ctx = this.ctx, len = Math.floor(ctx.sampleRate * seconds);
      const buffer = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buffer.getChannelData(ch);
        let last = 0;
        for (let i = 0; i < len; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + 0.018 * white) / 1.018;
          d[i] = last * 3.2 + white * 0.28;
        }
      }
      return buffer;
    }

    _loopNoise() {
      const s = this.ctx.createBufferSource();
      s.buffer = this.noise;
      s.loop = true;
      s.start(0);
      return s;
    }

    _buildOcean() {
      const ctx = this.ctx;
      this.oceanGain = ctx.createGain();
      this.oceanGain.gain.value = 0.0;
      this.oceanGain.connect(this.comp);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 520;
      lp.Q.value = 0.7;
      lp.connect(this.oceanGain);

      const src1 = this._loopNoise();
      src1.connect(lp);
      const src2 = this._loopNoise();
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1300;
      bp.Q.value = 0.6;
      const g2 = ctx.createGain();
      g2.gain.value = 0.22;
      src2.connect(bp); bp.connect(g2); g2.connect(this.oceanGain);

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.11;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain); lfoGain.connect(bp.frequency);
      lfo.start();

      this.oceanLp = lp;
    }

    _buildWind() {
      const ctx = this.ctx;
      this.windGain = ctx.createGain();
      this.windGain.gain.value = 0.0;
      this.windGain.connect(this.comp);
      const src = this._loopNoise();
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 620;
      bp.Q.value = 0.9;
      src.connect(bp);
      bp.connect(this.windGain);
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lg = ctx.createGain();
      lg.gain.value = 260;
      lfo.connect(lg); lg.connect(bp.frequency);
      lfo.start();
      this.windBp = bp;
    }

    _buildRain() {
      const ctx = this.ctx;
      this.rainGain = ctx.createGain();
      this.rainGain.gain.value = 0.0;
      this.rainGain.connect(this.comp);
      const src = this._loopNoise();
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1400;
      src.connect(hp); hp.connect(this.rainGain);
    }

    _buildMusic() {
      const ctx = this.ctx;
      this.musicGain = ctx.createGain();
      this.musicGain.gain.value = 0.0;
      this.musicGain.connect(this.comp);

      this.padFilter = ctx.createBiquadFilter();
      this.padFilter.type = 'lowpass';
      this.padFilter.frequency.value = 900;
      this.padFilter.Q.value = 0.6;
      this.padFilter.connect(this.musicGain);

      this.padOscs = [];
      const detunes = [-7, 0, 6];
      for (let i = 0; i < 3; i++) {
        const o = ctx.createOscillator();
        o.type = i === 2 ? 'triangle' : 'sine';
        o.frequency.value = 73.42;
        o.detune.value = detunes[i];
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.055 : 0.11;
        o.connect(g); g.connect(this.padFilter);
        o.start();
        this.padOscs.push({ o, g });
      }
      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.value = 36.71;
      const sg = ctx.createGain();
      sg.gain.value = 0.10;
      sub.connect(sg); sg.connect(this.padFilter);
      sub.start();
      this.subOsc = sub;

      // 缓慢呼吸的低频氛围
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.035;
      const lg = ctx.createGain();
      lg.gain.value = 0.04;
      lfo.connect(lg); lg.connect(this.musicGain.gain);
      lfo.start();
    }

    _chords() {
      return [
        [73.42, 87.31, 110.00, 146.83],
        [58.27, 73.42, 87.31, 116.54],
        [65.41, 82.41, 98.00, 130.81],
        [55.00, 69.30, 82.41, 110.00]
      ];
    }

    setEnvironment(storm, diving, night, health, sailing, fear) {
      this.env.storm = storm || 0;
      this.env.diving = !!diving;
      this.env.night = night || 0;
      this.env.health = health == null ? 1 : health;
      this.env.sailing = sailing || 0;
      this.env.fear = fear || 0;
    }

    update(dt) {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      this.time += dt;
      const e = this.env;
      const targetOcean = (e.diving ? 0.36 : 0.34) + e.storm * 0.30;
      const targetWind = 0.10 + e.storm * 0.5 + e.sailing * 0.08;
      const targetRain = e.storm > 0.32 ? Math.min(1, (e.storm - 0.3) * 1.6) : 0;

      this.oceanGain.gain.setTargetAtTime(targetOcean, t, 0.8);
      this.windGain.gain.setTargetAtTime(targetWind * 0.75, t, 1.0);
      this.rainGain.gain.setTargetAtTime(targetRain * 0.22, t, 0.7);
      this.musicGain.gain.setTargetAtTime(0.32 + e.night * 0.14, t, 2.0);
      this.padFilter.frequency.setTargetAtTime(e.diving ? 420 : (900 + e.night * -260 + e.storm * 220), t, 1.5);
      this.muffle.frequency.setTargetAtTime(e.diving ? 390 : 16000, t, e.diving ? 0.35 : 0.9);
      this.oceanLp.frequency.setTargetAtTime(e.diving ? 240 : 480 + e.storm * 320, t, 1.2);

      // 和弦演变
      if (this.time - this.lastChord > 13) {
        this.lastChord = this.time;
        this.chordIndex = (this.chordIndex + 1) % 4;
        const ch = this._chords()[this.chordIndex];
        for (let i = 0; i < 3; i++) {
          const o = this.padOscs[i].o;
          o.frequency.setTargetAtTime(ch[i + 1] * 0.5, t, 2.2 + i * 0.3);
        }
        this.subOsc.frequency.setTargetAtTime(ch[0] * 0.5, t, 2.5);
      }

      // 低血量 / 高恐惧心跳
      if (e.health < 0.38 || e.fear > 0.74) {
        this.heartTimer -= dt;
        if (this.heartTimer <= 0) {
          const panic = Math.max(1 - e.health, e.fear);
          this.heartTimer = 0.42 + (1 - panic) * 0.9;
          this._thump();
        }
      }

      // 风暴雷声
      if (e.storm > 0.55) {
        this.nextThunder -= dt;
        if (this.nextThunder <= 0) {
          this.nextThunder = rand(6, 17);
          const delay = rand(0.2, 1.4);
          setTimeout(() => { if (this.ready) this.thunder(rand(0.5, 1)); }, delay * 1000);
        }
      } else {
        this.nextThunder = Math.max(this.nextThunder, 4);
      }
    }

    _thump() {
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(58, t);
      o.frequency.exponentialRampToValueAtTime(32, t + 0.16);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + 0.3);
    }

    _envGain(node, vol, attack, decay) {
      const ctx = this.ctx, t = ctx.currentTime;
      node.gain.setValueAtTime(0.0001, t);
      node.gain.exponentialRampToValueAtTime(vol, t + attack);
      node.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    }

    ui() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + 0.12);
    }

    collect() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      [660, 990].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.07, t + i * 0.06 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.06 + 0.22);
        o.connect(g); g.connect(this.master);
        o.start(t + i * 0.06); o.stop(t + i * 0.06 + 0.26);
      });
    }

    build() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = this.noise;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
      const g = ctx.createGain();
      this._envGain(g, 0.5, 0.01, 0.28);
      src.connect(lp); lp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.4);
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(120, t);
      o.frequency.exponentialRampToValueAtTime(55, t + 0.25);
      og.gain.setValueAtTime(0.2, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(og); og.connect(this.master);
      o.start(t); o.stop(t + 0.4);
    }

    splash() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = this.noise;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.6;
      const g = ctx.createGain();
      this._envGain(g, 0.35, 0.01, 0.5);
      src.connect(bp); bp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.65);
    }

    thunder(strength) {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = this.noise;
      src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
      lp.frequency.setValueAtTime(700, t);
      lp.frequency.exponentialRampToValueAtTime(90, t + 2.2);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5 * strength, t + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
      src.connect(lp); lp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 3);
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(70, t);
      o.frequency.exponentialRampToValueAtTime(28, t + 1.8);
      og.gain.setValueAtTime(0.22 * strength, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
      o.connect(og); og.connect(this.master);
      o.start(t); o.stop(t + 2.5);
    }

    bite() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = this.noise;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 240; bp.Q.value = 1.6;
      const g = ctx.createGain(); this._envGain(g, 0.55, 0.01, 0.3);
      src.connect(bp); bp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.42);
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(90, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.3);
      og.gain.setValueAtTime(0.14, t);
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      o.connect(og); og.connect(this.master);
      o.start(t); o.stop(t + 0.4);
    }

    hurt() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(200, t);
      o.frequency.exponentialRampToValueAtTime(70, t + 0.3);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + 0.38);
    }

    drink() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(320 + i * 40, t + i * 0.11);
        o.frequency.exponentialRampToValueAtTime(180, t + i * 0.11 + 0.1);
        g.gain.setValueAtTime(0.001, t + i * 0.11);
        g.gain.exponentialRampToValueAtTime(0.06, t + i * 0.11 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.11 + 0.12);
        o.connect(g); g.connect(this.master);
        o.start(t + i * 0.11); o.stop(t + i * 0.11 + 0.15);
      }
    }

    eat() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const src = ctx.createBufferSource(); src.buffer = this.noise;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
      const g = ctx.createGain(); this._envGain(g, 0.22, 0.02, 0.18);
      src.connect(lp); lp.connect(g); g.connect(this.master);
      src.start(t); src.stop(t + 0.25);
    }

    fishCatch() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      [523, 659, 784, 1046].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.08);
        g.gain.exponentialRampToValueAtTime(0.08, t + i * 0.08 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.08 + 0.4);
        o.connect(g); g.connect(this.master);
        o.start(t + i * 0.08); o.stop(t + i * 0.08 + 0.45);
      });
    }

    alert() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(440, t);
      o.frequency.exponentialRampToValueAtTime(880, t + 0.22);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.08, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + 0.55);
    }

    victory() {
      if (!this.ready) return;
      const ctx = this.ctx, t = ctx.currentTime;
      [392, 523, 659, 784, 1046].forEach((f, i) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.07, t + i * 0.12 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.12 + 1.2);
        o.connect(g); g.connect(this.master);
        o.start(t + i * 0.12); o.stop(t + i * 0.12 + 1.3);
      });
    }
  }

  window.SeaAudio = SeaAudio;
})();
