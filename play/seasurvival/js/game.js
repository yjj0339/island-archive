/* ============================================================
   海上生存 · 主控制器（状态 / 循环 / 输入 / 存档）
   ============================================================ */
(function () {
  'use strict';

  const D = window.SEA_DATA;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const keyOf = (x, z) => x + ',' + z;

  class SeaGame {
    constructor() {
      this.dom = {
        canvas: document.getElementById('c'),
        hud: document.getElementById('hud'),
        title: document.getElementById('title'),
        intro: document.getElementById('intro'),
        loading: document.getElementById('loading'),
        death: document.getElementById('death'),
        craft: document.getElementById('panelCraft'),
        build: document.getElementById('panelBuild'),
        help: document.getElementById('panelHelp'),
        pause: document.getElementById('panelPause'),
        journal: document.getElementById('panelJournal'),
        fishing: document.getElementById('fishing')
      };

      this.world = new SeaWorld(this.dom.canvas);
      this.audio = new SeaAudio();
      this.S = this.defaultState();
      this.R = this.defaultRuntime();
      this.time = 0;
      this.lastT = 0;
      this.frame = 0;

      this.setupHUD();
      this.bindInput();
      this.bindUI();
      this.initScene();

      this.loop = this.loop.bind(this);
      requestAnimationFrame(this.loop);
    }

    /* ---------------- 状态 ---------------- */
    defaultState() {
      return {
        version: 3,
        started: false,
        dead: false,
        victory: false,
        day: 1,
        tod: 7.2,
        stats: { hp: 100, hunger: 100, thirst: 100, temp: 55, stamina: 100, ox: 100, fear: 24 },
        res: { wood: 0, plastic: 0, leaf: 0, rope: 0, scrap: 0, stone: 0, clay: 0, copper: 0, sulfur: 0, coral: 0, seaweed: 0, fish: 0, cookedFish: 0, sharkMeat: 0, coconut: 0, water: 0, potato: 0, seed: 0, ingot: 0, bandage: 0 },
        discovered: {},
        rp: 0,
        tier: 0,
        flags: { hammer: false, spear: false, rod: false, dive: false, copperSpear: false, oxygenTank: false, torch: false },
        raft: { x: 0, z: 0, heading: 0, sail: false, tiles: {}, structures: {}, upper: {}, structuresU: {} },
        collected: 0,
        fishCaught: 0,
        sharkRepelled: 0,
        visitedIsland: false,
        drankWater: false,
        craftCount: {},
        objDone: {},
        weather: { name: 'clear', t: 150, stormed: false, warn: 0, warnMax: 55 },
        seasonIndex: 0,
        seasonDay: 0,
        storyIndex: 0,
        notes: [],
        prep: { sail: false, reinforce: false, lights: false, water: false },
        islandSpawned: false,
        rescue: 0,
        playTime: 0
      };
    }

    defaultRuntime() {
      return {
        mode: 'title',
        yaw: 0.15,
        pitch: -0.04,
        player: { x: 0, z: 0.5 },
        deckY: 0,
        onUpper: false,
        worldPlayer: { x: 0, y: 0, z: 0 },
        divePos: null,
        camShake: 0,
        bob: 0,
        tool: 'hook',
        pointerLocked: false,
        dragging: false,
        keys: {},
        buildMode: false,
        buildSel: null,
        ghost: null,
        ghostValid: false,
        targetCell: null,
        hook: null,
        fishing: null,
        bobber: null,
        shark: null,
        debris: [],
        structureRt: {},
        island: null,
        islandNode: null,
        reef: null,
        reefNode: null,
        titleT: 0,
        uiT: 0,
        saveT: 0,
        objT: 0,
        nearStructure: null,
        nearIsland: false,
        walkPhase: 0,
        lastDamage: 0,
        rescueMsg: '',
        stormShown: false,
        baitT: 0,
        damage: 0,
        nearEdge: false,
        islandCooldown: 0,
        clouds: []
      };
    }

    /* ---------------- 新游戏 / 读档 ---------------- */
    newGame(play) {
      this.S = this.defaultState();
      const a = this.S.raft;
      for (let x = -1; x <= 1; x++) {
        for (let z = -1; z <= 1; z++) a.tiles[keyOf(x, z)] = { hp: 120 };
      }
      a.tiles[keyOf(0, 0)].structure = null;
      this.resetWorldObjects();
      this.buildRaft();
      this.spawnDebris(16);
      this.spawnShark();
      this.spawnIsland(true);
      this.world.setWeather('clear');
      this.audio.setEnvironment(0, false, 0, 1, 0);
      this.renderAll();
      if (play) this.startPlay(true);
      else {
        this.R.mode = 'title';
        this.R.titleT = 0;
        this.world.camera.position.set(11, 5.4, 12);
        this.showTitle(true);
      }
    }

    continueGame() {
      if (!this.loadGame()) { this.newGame(true); return; }
      this.startPlay(false);
      this.toast('已继续上次的漂流', 'gold');
    }

    startPlay(intro) {
      this.S.started = true;
      this.S.dead = false;
      this.S.victory = false;
      this.R.mode = 'raft';
      this.R.player.x = 0.4;
      this.R.player.z = 0.5;
      this.R.deckY = 0;
      this.R.onUpper = false;
      this.R.yaw = 0;
      this.R.pitch = -0.05;
      this.showTitle(false);
      this.dom.hud.classList.remove('hidden');
      this.dom.death.classList.add('hidden');
      this.audio.init();
      this.refreshHotbar();
      this.renderObjectives();
      this.renderResources();
      this.updateVitals();
      if (intro) this.playIntro();
      else {
        this.dom.intro.classList.add('hidden');
        document.body.classList.remove('cine');
      }
      this.autosave(true);
      if (this.dom.canvas.requestPointerLock) {
        // 首次点击画面时再锁定，避免浏览器拦截
      }
    }

    playIntro() {
      const el = this.dom.intro;
      el.classList.remove('hidden');
      el.style.opacity = '1';
      document.body.classList.add('cine');
      const l1 = document.getElementById('intro1');
      const l2 = document.getElementById('intro2');
      const l3 = document.getElementById('intro3');
      [l1, l2, l3].forEach(x => x.classList.remove('on'));
      const seq = [
        [0, l1], [900, l2], [2100, l3]
      ];
      seq.forEach(s => setTimeout(() => { if (this.S.started) s[1].classList.add('on'); }, s[0]));
      setTimeout(() => {
        if (!this.S.started) return;
        el.style.opacity = '0';
        document.body.classList.remove('cine');
        setTimeout(() => { el.classList.add('hidden'); el.style.opacity = '1'; }, 1100);
      }, 4800);
    }

    resetWorldObjects() {
      const scene = this.world.scene;
      if (this.raftGroup) { scene.remove(this.raftGroup); this.raftGroup = null; }
      if (this.foamGroup) { scene.remove(this.foamGroup); this.foamGroup = null; }
      if (this.R.shark && this.R.shark.group) { scene.remove(this.R.shark.group); }
      if (this.R.island && this.R.island.group) { scene.remove(this.R.island.group); }
      if (this.R.reef && this.R.reef.group) { scene.remove(this.R.reef.group); }
      for (const d of this.R.debris) if (d.group) scene.remove(d.group);
      if (this.R.hook) {
        if (this.R.hook.line) scene.remove(this.R.hook.line);
        if (this.R.hook.mesh) scene.remove(this.R.hook.mesh);
      }
      if (this.R.bobber) scene.remove(this.R.bobber);
      this.R = this.defaultRuntime();
      this.R.mode = this.S.started ? 'raft' : 'title';
      this.R.shark = null; this.R.island = null; this.R.reef = null;
      this.R.debris = [];
    }

    /* ---------------- 主循环 ---------------- */
    loop(t) {
      requestAnimationFrame(this.loop);
      if (!this.lastT) this.lastT = t;
      let dt = (t - this.lastT) / 1000;
      this.lastT = t;
      if (!isFinite(dt) || dt <= 0) dt = 1 / 60;
      dt = Math.min(dt, 0.05);
      this.time += dt;
      this.frame++;

      if (this.S.dead) {
        this.world.update(dt, { tod: this.S.tod });
        this.world.render();
        return;
      }

      if (!this.S.started) {
        this.updateTitle(dt);
      } else {
        this.update(dt);
      }
      this.world.render();
    }

    updateTitle(dt) {
      this.R.titleT += dt;
      const env = { tod: 17.35 + Math.sin(this.R.titleT * 0.008) * 0.4 };
      this.world.update(dt, env);
      this.updateRaftTransform();
      this.updateDebris(dt, true);
      this.updateShark(dt, true);
      this.updateCloudsTitle(dt);

      const cam = this.world.camera;
      const t = this.R.titleT * 0.075;
      const r = 15.5 + Math.sin(t * 0.7) * 1.6;
      const gx = this.S.raft.x, gz = this.S.raft.z;
      cam.position.set(
        gx + Math.cos(t) * r,
        5.0 + Math.sin(t * 0.55) * 0.5,
        gz + Math.sin(t) * r
      );
      cam.lookAt(gx, this.world.heightAt(gx, gz) + 1.1, gz);
      this.audio.setEnvironment(0.02, false, 0.15, 1, 0);
    }

    updateCloudsTitle() { }

    update(dt) {
      this.S.playTime += dt;
      this.updateWorldEnv(dt);
      this.updateDayNight(dt);
      this.updateWeather(dt);
      this.updateRaft(dt);
      this.updateRaftTransform();
      this.updateStats(dt);
      this.updatePlayer(dt);
      this.updateHook(dt);
      this.updateDebris(dt);
      this.updateShark(dt);
      this.updateFishing(dt);
      this.updateStructures(dt);
      this.updateIsland(dt);
      this.updateReef(dt);
      this.updateDeepThreat(dt);
      this.updateRescue(dt);
      this.updateCamera(dt);
      this.updateInteractionPrompt();
      this.updateUI(dt);
      this.updateAudio(dt);

      this.R.saveT += dt;
      if (this.R.saveT > 20) {
        this.R.saveT = 0;
        this.autosave();
      }
      this.R.objT += dt;
      if (this.R.objT > 1.0) {
        this.R.objT = 0;
        this.checkObjectives();
      }
    }

    updateWorldEnv(dt) {
      const season = D.SEASONS[this.S.seasonIndex % D.SEASONS.length];
      this.world.setSeason(season.wind, season.wave, season.vis);
      const depth = (this.R.mode === 'dive' && this.R.divePos)
        ? Math.max(0, -this.R.divePos.y) : 0;
      const w = this.S.weather;
      this.world.stormWarn = w.warn > 0 ? 1 : (w.name === 'storm' ? 0.55 : 0);
      this.world.update(dt, { tod: this.S.tod, fear: this.world.fear || 0, depth });
    }

    updateCamera(dt) {
      const cam = this.world.camera;
      const shiver = this.R.camShake;
      if (shiver > 0) this.R.camShake = Math.max(0, shiver - dt * 2.4);

      if (this.R.mode === 'raft' || this.R.mode === 'helm') {
        const lx = this.R.player.x, lz = this.R.player.z;
        const bobY = Math.sin(this.R.walkPhase * 2) * 0.018 + Math.sin(this.time * 1.7) * 0.008;
        const local = new THREE.Vector3(lx, 1.62 + (this.R.deckY || 0) + bobY, lz);
        local.applyMatrix4(this.raftGroup.matrixWorld);
        cam.position.copy(local);
        cam.rotation.order = 'YXZ';
        cam.rotation.set(this.R.pitch, this.R.yaw, this.raftGroup.rotation.z * 0.45);
      } else if (this.R.mode === 'island') {
        const p = this.R.worldPlayer;
        cam.position.set(p.x, p.y + 1.66 + Math.sin(this.R.walkPhase * 2) * 0.025, p.z);
        cam.rotation.order = 'YXZ';
        cam.rotation.set(this.R.pitch, this.R.yaw, 0);
      } else if (this.R.mode === 'dive') {
        const p = this.R.divePos;
        cam.position.copy(p);
        cam.rotation.order = 'YXZ';
        cam.rotation.set(this.R.pitch, this.R.yaw, Math.sin(this.time * 0.8) * 0.02);
      }
      if (shiver > 0) {
        cam.position.x += (Math.random() - 0.5) * shiver * 0.16;
        cam.position.y += (Math.random() - 0.5) * shiver * 0.13;
        cam.position.z += (Math.random() - 0.5) * shiver * 0.16;
      }
      cam.updateMatrixWorld();
    }

    /* ---------------- 摄像机 / 视角 ---------------- */
    addShake(v) { this.R.camShake = Math.min(1.6, this.R.camShake + v); }

    getAimDir() {
      const d = new THREE.Vector3();
      this.world.camera.getWorldDirection(d);
      return d;
    }

    getEyePos() {
      return this.world.camera.position.clone();
    }

    /* ---------------- 输入 ---------------- */
    bindInput() {
      const canvas = this.dom.canvas;

      canvas.addEventListener('click', (e) => {
        if (!this.S.started || this.S.dead) return;
        if (this.anyPanelOpen()) return;
        if (!this.R.pointerLocked) {
          canvas.requestPointerLock && canvas.requestPointerLock();
        }
      });

      document.addEventListener('pointerlockchange', () => {
        this.R.pointerLocked = document.pointerLockElement === canvas;
        if (!this.R.pointerLocked && this.S.started && !this.S.dead && !this.anyPanelOpen() && !this._suppressPause) {
          this.openPause();
        }
      });

      document.addEventListener('mousemove', (e) => {
        if (!this.S.started || this.S.dead) return;
        if (!this.R.pointerLocked && !this.R.dragging) return;
        if (this.anyPanelOpen()) return;
        const mx = e.movementX || 0, my = e.movementY || 0;
        this.R.yaw -= mx * 0.0021;
        this.R.pitch -= my * 0.0021;
        this.R.pitch = clamp(this.R.pitch, -1.42, 1.32);
      });

      canvas.addEventListener('mousedown', (e) => {
        if (!this.S.started || this.S.dead) return;
        if (this.anyPanelOpen()) return;
        if (e.button === 0) {
          if (!this.R.pointerLocked) {
            canvas.requestPointerLock && canvas.requestPointerLock();
            return;
          }
          this.onPrimary();
        } else if (e.button === 2) {
          if (this.R.buildMode) this.cancelBuild();
          else if (this.R.fishing) this.cancelFishing();
        }
      });
      canvas.addEventListener('mouseup', () => this.onPrimaryUp());
      canvas.addEventListener('contextmenu', e => e.preventDefault());

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') e.preventDefault();
        if (e.code === 'Space') e.preventDefault();
        if (e.repeat) return;
        this.onKeyDown(e);
      });
      document.addEventListener('keyup', e => { this.onKeyUp(e); });
      window.addEventListener('blur', () => { this.R.keys = {}; });
    }

    anyPanelOpen() {
      return !this.dom.craft.classList.contains('hidden') ||
        !this.dom.build.classList.contains('hidden') ||
        !this.dom.help.classList.contains('hidden') ||
        !this.dom.journal.classList.contains('hidden') ||
        !this.dom.pause.classList.contains('hidden');
    }

    onKeyDown(e) {
      const k = e.key.toLowerCase();
      if (!this.S.started || this.S.dead) return;

      if (this.anyPanelOpen()) {
        if (e.key === 'Escape' || k === 'c' || k === 'b' || k === 'j') {
          this.closePanels();
        }
        return;
      }

      this.R.keys[k] = true;
      if (e.shiftKey) this.R.keys.shift = true;

      if (e.key === 'Escape') { this.openPause(); return; }
      if (k === 'e') { this.interact(); return; }
      if (k === 'f') { this.toggleDive(); return; }
      if (k === 'b') { if (this.S.flags.hammer) this.openBuild(); else this.toast('先制造一把建筑锤', 'bad'); return; }
      if (k === 'c' || e.key === 'Tab') { this.openCraft(); return; }
      if (k === 'j') { this.openJournal(); return; }
      if (k === 'r') { this.toggleSail(); return; }
      if (k === 'k') { this.stormPrep('reinforce'); return; }
      if (k === 'l') { this.stormPrep('lights'); return; }
      if (k === 'y') { this.stormPrep('water'); return; }
      if (k === 'v') { this.drinkWater(); return; }
      if (k === 'g') { this.eatFood(); return; }
      if (k === 'h') { this.useBandage(); return; }
      if (e.code === 'Space' && this.R.mode === 'raft') { this.toggleDeck(); return; }
      if (k === '1') { this.equipTool('hook'); return; }
      if (k === '2') { this.equipTool('spear'); return; }
      if (k === '3') { this.equipTool('rod'); return; }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { this.steer(e.key === 'ArrowLeft' ? -1 : 1); }
    }

    onKeyUp(e) {
      const k = e.key.toLowerCase();
      this.R.keys[k] = false;
      if (!e.shiftKey) this.R.keys.shift = false;
    }

    equipTool(t) {
      if (t === 'spear' && !this.S.flags.spear) { this.toast('还没有长矛', 'bad'); return; }
      if (t === 'rod' && !this.S.flags.rod) { this.toast('还没有钓鱼竿', 'bad'); return; }
      if (this.R.mode !== 'raft' && this.R.mode !== 'helm') return;
      this.R.tool = t;
      this.refreshHotbar();
      this.audio.ui();
    }

    onPrimary() {
      if (this.R.buildMode) { this.placeBuild(); return; }
      if (this.R.mode === 'dive') { this.attack('dive'); return; }
      if (this.R.mode !== 'raft') return;

      if (this.R.tool === 'hook') this.throwHook();
      else if (this.R.tool === 'spear') this.attack('raft');
      else if (this.R.tool === 'rod') this.castFishing();
    }

    onPrimaryUp() { }

    steer(dir) {
      if (!this.hasStructure('helm')) return;
      if (this.R.mode === 'helm') {
        this.S.raft.heading += dir * 0.55 * 0.45;
      } else if (this.R.mode === 'raft' && this.S.raft.sail) {
        this.S.raft.heading += dir * 0.4 * 0.45;
      }
    }

    /* ---------------- 工具函数 ---------------- */
    hasStructure(id) {
      for (const k in this.S.raft.structures) {
        if (this.S.raft.structures[k].id === id) return k;
      }
      return null;
    }

    countStructure(id) {
      let n = 0;
      for (const k in this.S.raft.structures) if (this.S.raft.structures[k].id === id) n++;
      return n;
    }

    resCap() { return 30 + this.countStructure('storage') * 25; }

    addRes(k, n, silent) {
      if (!D.RES[k]) return 0;
      const cap = this.resCap();
      const cur = this.S.res[k] || 0;
      const add = Math.max(0, Math.min(n, cap - cur));
      if (add <= 0) {
        if (!silent) this.toast(D.RES[k].name + ' 已达上限（' + cap + '）', 'bad');
        return 0;
      }
      this.S.res[k] = cur + add;
      if (!this.S.discovered[k]) {
        this.S.discovered[k] = true;
        this.gainRP(1, '首次发现 ' + D.RES[k].name);
      }
      if (!silent) this.renderResources();
      return add;
    }

    hasRes(k, n) { return (this.S.res[k] || 0) >= n; }
    canPay(cost) { for (const k in cost) if ((this.S.res[k] || 0) < cost[k]) return false; return true; }
    pay(cost) { for (const k in cost) this.S.res[k] -= cost[k]; this.renderResources(); }

    gainRP(n, why) {
      this.S.rp += n;
      this.applyTier();
      if (why) this.toast(why + ' · 研究点 +' + n, 'gold');
      this.audio.collect();
    }

    applyTier() {
      let t = 0;
      for (let i = 0; i < D.TIERS.length; i++) if (this.S.rp >= D.TIERS[i].need) t = i;
      if (t > this.S.tier) {
        this.S.tier = t;
        this.toast('科技时代解锁 · ' + D.TIERS[t].name, 'gold');
        this.audio.victory();
        if (this.dom.craft && !this.dom.craft.classList.contains('hidden')) this.renderCraft();
        this.renderBuild();
      } else {
        this.S.tier = Math.max(this.S.tier, t);
      }
    }

    /* ---------------- 存档 ---------------- */
    autosave(force) {
      if (!this.S.started || this.S.dead) return;
      try {
        const data = JSON.parse(JSON.stringify(this.S));
        data.started = false;
        localStorage.setItem('sea_survival_save_v3', JSON.stringify(data));
        if (force) this.updateContinueBtn();
      } catch (err) { /* file:// 下可能不可用 */ }
    }

    hasSave() {
      try { return !!localStorage.getItem('sea_survival_save_v3'); } catch (e) { return false; }
    }

    loadGame() {
      let data;
      try {
        data = JSON.parse(localStorage.getItem('sea_survival_save_v3'));
      } catch (e) { return false; }
      if (!data || !data.raft) return false;
      const base = this.defaultState();
      this.S = Object.assign(base, data);
      this.S.stats = Object.assign(base.stats, data.stats || {});
      this.S.flags = Object.assign(base.flags, data.flags || {});
      this.S.weather = Object.assign(base.weather, data.weather || {});
      this.S.res = Object.assign(base.res, data.res || {});
      if (!this.S.raft.upper) this.S.raft.upper = {};
      if (!this.S.raft.structuresU) this.S.raft.structuresU = {};
      if (!Array.isArray(this.S.notes)) this.S.notes = [];
      if (this.S.stats.fear == null) this.S.stats.fear = 24;
      if (this.S.seasonIndex == null) this.S.seasonIndex = 0;
      if (this.S.seasonDay == null) this.S.seasonDay = 0;
      if (this.S.storyIndex == null) this.S.storyIndex = 0;
      this.S.dead = false;
      this.S.started = true;
      this.S.victory = false;
      this.resetWorldObjects();
      this.R.mode = 'raft';
      this.buildRaft();
      this.spawnDebris(16);
      this.spawnShark();
      this.spawnIsland(true);
      this.world.setWeather(this.S.weather.name || 'clear');
      this.renderAll();
      return true;
    }

    saveNow() {
      this.autosave(true);
      this.toast('进度已保存', 'gold');
      this.audio.ui();
    }

    resetGame() {
      try { localStorage.removeItem('sea_survival_save_v3'); } catch (e) { }
      this.closePanels();
      this.S = this.defaultState();
      this.newGame(true);
    }

    /* ---------------- 死亡 / 胜利 ---------------- */
    die(reason) {
      if (this.S.dead) return;
      this.S.dead = true;
      this.S.started = false;
      this.audio.setEnvironment(0, false, 1, 0, 0);
      this.showEnd(false, reason);
      this.autosave(true);
      document.exitPointerLock && document.exitPointerLock();
    }

    win() {
      if (this.S.dead) return;
      this.S.dead = true;
      this.S.victory = true;
      this.S.started = false;
      this.audio.victory();
      this.showEnd(true, '');
      try { localStorage.removeItem('sea_survival_save_v3'); } catch (e) { }
      document.exitPointerLock && document.exitPointerLock();
    }
  }

  window.SeaGame = SeaGame;
  window.SEA_UTIL = { clamp, lerp, rand, keyOf };
})();
