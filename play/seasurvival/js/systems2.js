/* ============================================================
   海上生存 · 系统层 B：生存 / 天气 / 建筑 / 岛屿 / 潜水 / 建造
   ============================================================ */
(function () {
  'use strict';
  const D = window.SEA_DATA;
  const U = window.SEA_UTIL;
  const clamp = U.clamp, rand = U.rand, lerp = U.lerp, keyOf = U.keyOf;

  Object.assign(window.SeaGame.prototype, {

    /* ================= 昼夜 ================= */
    updateDayNight(dt) {
      this.S.tod += dt * (24 / 420);
      if (this.S.tod >= 24) {
        this.S.tod -= 24;
        this.S.day++;
        this.onNewDay();
      }
      if (this.S.tod < 0) this.S.tod += 24;
    },

    onNewDay() {
      this.S.seasonDay++;
      const season = D.SEASONS[this.S.seasonIndex % D.SEASONS.length];
      if (this.S.seasonDay >= season.days) {
        this.S.seasonDay = 0;
        this.S.seasonIndex = (this.S.seasonIndex + 1) % D.SEASONS.length;
        const ns = D.SEASONS[this.S.seasonIndex];
        this.showEventBanner('季节更替 · ' + ns.name, ns.desc);
        this.toast('季节更替 · ' + ns.name + '：' + ns.desc, 'gold');
        this.audio.thunder(0.5);
      }
      this.showDayBanner(this.S.day, this.phaseName());
      this.toast('第 ' + this.S.day + ' 天，海面重新亮起', 'gold');
      this.audio.victory();
      this.autosave();
      this.checkObjectives();
      // 每天一只新的鲨鱼
      if (this.R.shark && this.R.shark.dead) {
        this.R.shark.respawn = 20;
      }
    },

    /* ================= 漂流日志剧情 ================= */
    collectNote(id, silent) {
      if (!this.S.notes) this.S.notes = [];
      if (!id || this.S.notes.indexOf(id) >= 0) return false;
      this.S.notes.push(id);
      if (!silent) {
        const n = D.NOTES.find(x => x.id === id);
        this.toast('拾获漂流日志 · ' + (n ? n.title : id), 'gold');
        this.addLog('日志已归档 · 按 <b>J</b> 查看', '');
      }
      this.audio.collect();
      return true;
    },

    grantRandomNote() {
      const pool = D.NOTES.filter(n => !(this.S.notes || []).some(x => x === n.id));
      if (!pool.length) return;
      this.collectNote(pool[Math.floor(Math.random() * pool.length)].id);
    },

    checkStory() {
      const next = D.STORY[this.S.storyIndex];
      if (!next || this.S.day < next.day) return;
      this.S.storyIndex++;
      if (next.note) this.collectNote(next.note, true);
      this.showEventBanner(next.title, next.sub);
      this.toast('漂流日志更新 · ' + next.title + ' · 按 J 查看', 'gold');
      this.addLog(next.text, 'warn');
      this.audio.victory();
      if (next.id === 'c2') {
        this.S.weather.name = 'storm';
        this.S.weather.t = Math.max(this.S.weather.t, 55);
        this.S.weather.stormed = true;
        this.world.setWeather('storm');
      }
    },

    isNight() { return this.S.tod < 6 || this.S.tod >= 19.2; },

    phaseName() {
      const t = this.S.tod;
      if (t < 5) return '深夜';
      if (t < 8) return '清晨';
      if (t < 11) return '上午';
      if (t < 14) return '正午';
      if (t < 17) return '午后';
      if (t < 19.4) return '黄昏';
      if (t < 22) return '入夜';
      return '深夜';
    },

    /* ================= 天气 ================= */
    updateWeather(dt) {
      const w = this.S.weather;
      // 风暴预警窗口：气压下降、鸟群压低，倒计时结束后风暴才真正抵达
      if (w.warn > 0) {
        w.warn -= dt;
        if (w.warn <= 0) {
          w.warn = 0;
          w.name = 'storm';
          w.stormed = true;
          const season = D.SEASONS[this.S.seasonIndex % D.SEASONS.length];
          w.t = rand(55, 85) * (season.id === 'gale' ? 1.45 : 1);
          this.world.setWeather('storm');
          this.world.storm = Math.max(this.world.storm, 0.28);
          this.R.stormShown = true;
          this.showStormWarn('风暴抵达', '收帆，抓住木筏。');
          this.toast('风暴抵达。浪墙会从侧面推来。', 'bad');
          this.audio.thunder(0.9);
          this.renderWeather();
        } else {
          this.world.setWeather(w.name === 'storm' ? 'storm' : 'cloudy');
        }
        return;
      }
      w.t -= dt;
      if (w.t <= 0) this.pickWeather();
      if (w.name === 'storm') {
        this.world.setWeather('storm');
        if (!this.R.stormShown) {
          this.R.stormShown = true;
          this.showStormWarn('风暴逼近', '收帆，抓住木筏。');
          this.toast('风暴来了。浪会变大，体温会流失。', 'bad');
          this.audio.thunder(0.6);
        }
      } else if (w.name === 'rain') {
        this.world.setWeather('rain');
      } else if (w.name === 'cloudy') {
        this.world.setWeather('cloudy');
      } else {
        this.world.setWeather('clear');
      }
      if (w.name !== 'storm') this.R.stormShown = false;
    },

    pickWeather() {
      const w = this.S.weather;
      let next = 'clear';
      const r = Math.random();
      const night = this.isNight();
      if (w.name === 'clear') next = r < 0.55 ? 'cloudy' : (r < 0.9 ? 'clear' : 'rain');
      else if (w.name === 'cloudy') next = r < 0.35 ? 'clear' : (r < 0.72 ? 'rain' : 'cloudy');
      else if (w.name === 'rain') next = r < 0.38 ? 'storm' : (r < 0.75 ? 'cloudy' : 'rain');
      else next = r < 0.7 ? 'cloudy' : 'rain';

      // 季节主导天气：风暴季更狂暴，无风带更安静
      const season = D.SEASONS[this.S.seasonIndex % D.SEASONS.length];
      if (season.id === 'gale' && next !== 'storm' && Math.random() < season.stormChance * 0.6) next = 'storm';
      if (season.id === 'doldrums' && next === 'storm' && Math.random() < 0.85) next = 'clear';
      // 第一天保持温和，第二天开始教海说话
      if (!w.stormed && this.S.day >= 2 && Math.random() < 0.42) next = 'storm';
      if (!w.stormed && this.S.playTime > 260) next = 'storm';
      if (night && next === 'rain' && Math.random() < 0.5) next = 'storm';

      if (next === 'storm') {
        // 先进入 55 秒预警窗口，留给玩家收帆、加固与上甲板
        w.warnMax = 55;
        w.warn = 55;
        w.t = 999;
        w.name = 'cloudy';
        this.world.setWeather('cloudy');
        this.world.stormWarn = 0.01;
        this.S.prep = { sail: false, reinforce: false, lights: false, water: false };
        this.showEventBanner('风暴前兆', '气压骤降，海鸟贴着浪尖往北飞。');
        this.toast('风暴 55 秒后抵达 · 按 R 收帆 / K 加固 / L 绑灯 / Y 备水', 'bad');
        this.audio.thunder(0.35);
        this.renderWeather();
        return;
      }
      w.name = next;
      if (next === 'rain') w.t = rand(45, 80);
      else if (next === 'cloudy') w.t = rand(50, 100);
      else w.t = rand(70, 130);

      this.world.setWeather(next);
      this.renderWeather();

      // 风暴持续损伤甲板：准备越完整，损失越小
      if (w.name === 'storm' && this.world.storm > 0.45 && this.R.mode !== 'island' && !this.S.dead) {
        this._stormDmg = (this._stormDmg || 0) + dt;
        if (this._stormDmg > 5.5) { this._stormDmg = 0; this.applyStormDamage(); }
      }
    },

    prepCount() {
      const p = this.S.prep || {};
      return ['sail', 'reinforce', 'lights', 'water'].filter(k => p[k]).length;
    },

    stormPrep(kind) {
      const w = this.S.weather;
      if (!w || !(w.warn > 0)) { this.toast('没有风暴预警，暂时不需要准备', ''); return; }
      const p = this.S.prep || (this.S.prep = { sail: false, reinforce: false, lights: false, water: false });
      if (p[kind]) { this.toast('这一项已经准备好了', ''); return; }
      if (kind === 'reinforce') {
        if ((this.S.res.wood || 0) < 2) { this.toast('加固需要 2 木头', 'bad'); return; }
        this.S.res.wood -= 2;
      } else if (kind === 'lights') {
        if ((this.S.res.rope || 0) < 1) { this.toast('绑灯需要 1 绳索', 'bad'); return; }
        this.S.res.rope -= 1;
      } else if (kind === 'water') {
        if ((this.S.res.water || 0) < 2) { this.toast('备水需要 2 份淡水', 'bad'); return; }
      }
      p[kind] = true;
      const label = { sail: '帆已收起', reinforce: '甲板已加固', lights: '灯已绑牢', water: '淡水已备好' }[kind];
      this.toast(label + ' · 风暴准备 ' + this.prepCount() + '/4', 'gold');
      this.audio.build();
      this.renderResources();
      if (this.prepCount() === 4) {
        this.S.rp += 1;
        this.showEventBanner('准备就绪', '木筏开始像一艘船。');
      }
    },

    applyStormDamage() {
      const keys = Object.keys(this.S.raft.tiles);
      if (!keys.length) return;
      const k = keys[Math.floor(Math.random() * keys.length)];
      const tile = this.S.raft.tiles[k];
      if (!tile) return;
      const prep = this.prepCount();
      const dmg = Math.round((7 + this.world.storm * 7) * (1 - prep * 0.18));
      tile.hp -= dmg;
      this.addShake(0.25);
      this.audio.hurt();
      if (tile.hp <= 0) {
        this.destroyTile(k);
        this.toast('一块甲板被浪撕走了', 'bad');
      } else {
        this.toast('浪砸裂了甲板 -' + dmg + (prep ? ' · 准备减伤 ' + Math.round(prep * 18) + '%' : ''), 'bad');
      }
    },

    showStormWarn(title, sub) {
      const el = document.getElementById('stormWarn');
      if (!el) return;
      el.querySelector('b').textContent = title;
      el.querySelector('span').textContent = sub;
      el.classList.remove('hidden');
      clearTimeout(this._stormTimer);
      this._stormTimer = setTimeout(() => el.classList.add('hidden'), 6000);
    },

    /* ================= 生存数值 ================= */
    updateStats(dt) {
      const st = this.S.stats;
      const diving = this.R.mode === 'dive';
      const sprint = !!this.R.keys.shift && st.stamina > 0;
      const storm = this.world.storm;
      const waterPrep = this.S.prep && this.S.prep.water ? 0.45 : 1;
      const mult = (diving ? 1.65 : (sprint ? 1.35 : 1)) * (1 + storm * 0.22 * waterPrep);

      // 参考 Raft 的节奏：一昼夜约 7 分钟，口渴约 9 分钟见底，饥饿约 15 分钟
      st.hunger = Math.max(0, st.hunger - 0.105 * mult * dt);
      st.thirst = Math.max(0, st.thirst - 0.185 * mult * dt);

      if (sprint && (this.R.mode === 'raft' || this.R.mode === 'island')) {
        // 体力在移动系统里消耗
      } else {
        st.stamina = Math.min(100, st.stamina + 10 * dt);
      }

      const nearHeat = this.nearHeatSource();
      let target = 55;
      if (this.isNight()) target -= 21;
      target -= storm * 16;
      if (this.R.mode === 'dive') target = 31;
      if (nearHeat) target += 30;
      if (this.S.flags.torch) target += this.isNight() ? 7 : 0;
      if (this.R.mode === 'island') target += 2;
      st.temp += (target - st.temp) * Math.min(1, dt * 0.22);

      // 失温分级参考临床口径：<35 轻度、<32 中度、<28 重度（这里按 0-100 映射）
      if (st.temp < 34) st.hp -= (34 - st.temp) * 0.032 * dt;
      if (st.temp < 26) st.hp -= 0.20 * dt;
      if (st.temp < 18) st.hp -= 0.48 * dt;
      if (st.hunger <= 0) st.hp -= 0.6 * dt;
      if (st.thirst <= 0) st.hp -= 1.0 * dt;

      if (diving) {
        const depth = this.R.divePos ? Math.max(0, -this.R.divePos.y) : 0;
        st.ox = Math.max(0, st.ox - (3.4 + depth * 0.11) * dt);
        if (st.ox <= 0) {
          st.hp -= 10 * dt;
          this.damageFlash(0.18);
        }
        // 水压：超过 12 米开始压迫，越深越危险
        const pressure = Math.max(0, depth - 12);
        if (pressure > 0) st.hp -= pressure * 0.115 * dt;
        this.world.depth = depth;
      } else {
        if (this.world.depth) this.world.depth += (0 - this.world.depth) * Math.min(1, dt * 0.6);
        st.ox = Math.min(this.oxMax(), st.ox + 20 * dt);
      }

      // ---- 恐惧 / 理智 ----
      let fearT = 14;
      if (this.isNight()) fearT += 24;
      fearT += this.world.storm * 34 * (this.S.prep && this.S.prep.lights ? 0.6 : 1);
      if (diving) fearT += 26 + Math.max(0, -this.R.divePos.y - 3) * 4.5;
      if (this.S.rescue > 0) fearT += 20;
      const sk = this.R.shark;
      if (sk && !sk.dead && sk.state !== 'flee') {
        const p = this.R.mode === 'dive' ? this.R.divePos : this.world.camera.position;
        const d = Math.hypot(p.x - sk.pos.x, p.z - sk.pos.z);
        fearT += clamp((30 - d) / 30, 0, 1) * 42;
      }
      if (nearHeat || this.nearLantern()) fearT -= 34;
      st.fear += (clamp(fearT, 0, 100) - st.fear) * Math.min(1, dt * 0.45);
      if (st.fear > 88) {
        st.hp -= 0.22 * dt;
        if (Math.random() < dt * 1.2) this.addShake(0.10);
      }
      this.world.fear = Math.pow(st.fear / 100, 1.4);

      if (st.hunger > 42 && st.thirst > 42 && st.temp > 36 && !diving) {
        st.hp = Math.min(100, st.hp + 0.55 * dt);
      }

      st.hp = Math.min(100, st.hp);
      if (st.hp <= 0) {
        st.hp = 0;
        this.die(st.thirst <= 0 ? '脱水' : st.hunger <= 0 ? '饥饿' : st.temp < 20 ? '失温' : '鲨鱼与海');
      }
    },

    oxMax() {
      return 90 + (this.S.flags.dive ? 70 : 0) + (this.S.flags.oxygenTank ? 60 : 0);
    },

    nearHeatSource() {
      const p = this.world.camera.position;
      if (this.R.mode === 'island' && this.R.island && this.R.island.firePos) {
        const fp = this.R.island.firePos;
        if (Math.hypot(p.x - fp.x, p.z - fp.z) < 4.5) return true;
      }
      for (const k in this.R.structureRt) {
        const rt = this.R.structureRt[k];
        if (rt.id !== 'torch' && rt.id !== 'grill' && rt.id !== 'furnace') continue;
        if (rt.id === 'grill' && rt.state.mode !== 'cook') continue;
        const wp = new THREE.Vector3();
        rt.group.getWorldPosition(wp);
        if (Math.hypot(p.x - wp.x, p.z - wp.z) < 4.2) return true;
      }
      return false;
    },

    nearLantern() {
      if (this.R.mode !== 'raft' && this.R.mode !== 'helm') return false;
      const p = this.world.camera.position;
      for (const k in this.R.structureRt) {
        const rt = this.R.structureRt[k];
        if (rt.id !== 'lanternPost' && rt.id !== 'torch') continue;
        const wp = new THREE.Vector3();
        rt.group.getWorldPosition(wp);
        if (Math.hypot(p.x - wp.x, p.z - wp.z) < 4.6) return true;
      }
      return false;
    },

    damageFlash(v) {
      this.R.damage = Math.max(this.R.damage || 0, v || 0.6);
      this.audio.hurt();
    },

    /* ================= 结构更新 ================= */
    updateStructures(dt) {
      const t = this.time;
      for (const k in this.R.structureRt) {
        const rt = this.R.structureRt[k];
        const s = rt.state;
        if (rt.group.userData.flame) {
          const f = rt.group.userData.flame;
          const active = rt.id !== 'grill' || s.mode === 'cook';
          const sc = active ? (0.9 + Math.sin(t * 9 + k.length) * 0.16) : 0.001;
          f.scale.set(1, sc, 1);
          f.visible = active;
        }
        if (rt.group.userData.light) {
          const active = rt.id !== 'grill' || s.mode === 'cook';
          rt.group.userData.light.intensity = active
            ? (rt.id === 'beacon' ? 1.0 + Math.sin(t * 4) * 0.5 : 0.85 + Math.sin(t * 8 + k.length) * 0.18)
            : 0.0;
        }
        if (s.cooldown > 0) s.cooldown -= dt;

        if (rt.id === 'purifier') {
          if (s.mode === 'brew') {
            s.timer += dt;
            if (s.timer >= 90) { s.mode = 'done'; s.out = 4; this.toast('净水器完成了 4 份淡水', 'gold'); this.audio.collect(); }
          }
        } else if (rt.id === 'grill') {
          if (s.mode === 'cook') {
            s.timer += dt;
            if (s.timer >= 35) { s.mode = 'done'; s.out = 1; this.toast('鱼烤好了', 'gold'); this.audio.collect(); }
          }
        } else if (rt.id === 'collector') {
          const rain = this.world.rainAmount;
          if (rain > 0.15) {
            s.acc += dt * rain;
            if (s.acc >= 18 && s.water < 4) { s.water++; s.acc = 0; }
          }
        } else if (rt.id === 'plant') {
          if (s.mode === 'grow') {
            s.timer += dt;
            if (s.timer >= 90) { s.mode = 'done'; this.toast('种植箱里的土豆成熟了', 'gold'); }
          }
        } else if (rt.id === 'furnace') {
          if (s.mode === 'smelt') {
            s.timer += dt;
            if (s.timer >= 25) { s.mode = 'done'; s.out = 1; this.toast('铜锭冶炼完成', 'gold'); this.audio.collect(); }
          }
        } else if (rt.id === 'solarStill') {
          const clear = this.world.dayFactor > 0.42 && this.world.rainAmount < 0.2;
          if (clear) {
            s.acc += dt * (0.55 + this.world.dayFactor * 0.65);
            if (s.acc >= 40 && s.water < 3) { s.water++; s.acc = 0; }
          }
        } else if (rt.id === 'driftNet') {
          s.timer += dt;
          if (s.timer >= 55 && s.out < 2) {
            s.out++; s.timer = 0;
            this.toast('漂流网缠住了一条鱼', 'gold');
            this.audio.collect();
          }
          if (rt.group.userData.fish) {
            rt.group.userData.fish.visible = s.out > 0;
            rt.group.userData.fish.rotation.x = Math.sin(t * 2.1) * 0.18;
          }
        } else if (rt.id === 'dryingRack') {
          if (s.mode === 'dry') {
            s.timer += dt;
            if (s.timer >= 45) {
              s.mode = 'done'; s.out = 2;
              this.toast('鱼干晒好了', 'gold');
              this.audio.collect();
            }
          }
        } else if (rt.id === 'lanternPost') {
          const night = this.world.night;
          const fl = 0.9 + Math.sin(t * 6.1 + k.length) * 0.12;
          if (rt.group.userData.light) rt.group.userData.light.intensity = (0.25 + night * 1.15) * fl;
          if (rt.group.userData.halo) rt.group.userData.halo.material.opacity = (0.25 + night * 0.5) * fl;
        } else if (rt.id === 'beacon') {
          if (s.active && rt.group.userData.bulb) {
            rt.group.userData.bulb.scale.setScalar(1 + Math.sin(t * 5) * 0.25);
          }
        }
      }
    },

    getNearestStructure() {
      if (this.R.mode !== 'raft' && this.R.mode !== 'helm') return null;
      const p = this.world.camera.position;
      let best = null, bd = 1e9;
      for (const k in this.R.structureRt) {
        const rt = this.R.structureRt[k];
        if (!!rt.upper !== !!this.R.onUpper) continue;
        if (rt.id === 'sail' || rt.id === 'storage' || rt.id === 'torch') continue;
        const wp = new THREE.Vector3();
        rt.group.getWorldPosition(wp);
        const d = Math.hypot(p.x - wp.x, p.z - wp.z);
        if (d < 3.5 && d < bd) { bd = d; best = { key: k, rt, dist: d }; }
      }
      return best;
    },

    interact() {
      if (this.S.dead) return;
      if (this.R.mode === 'island') {
        if (this.R.returnPoint) {
          const d = Math.hypot(this.R.worldPlayer.x - this.R.returnPoint.x, this.R.worldPlayer.z - this.R.returnPoint.z);
          if (d < 9) { this.backToRaft(); return; }
        }
        this.harvestIslandNode();
        return;
      }
      if (this.R.mode === 'dive') { if (this.tryRuinsInteract()) return; this.harvestReefNode(); return; }
      if (this.R.mode === 'helm') { this.enterHelm(); return; }

      // 登岛优先
      if (this.R.island) {
        const d = Math.hypot(this.S.raft.x - this.R.island.x, this.S.raft.z - this.R.island.z);
        if (d < 34) { this.landOnIsland(); return; }
      }
      const st = this.getNearestStructure();
      if (st) { this.useStructure(st.rt, st.key); return; }
      const dtile = this.nearestDamagedTile();
      if (dtile) { this.repairTile(dtile); return; }
      this.toast('附近没有可互动的东西', '');
    },

    useStructure(rt, k) {
      const s = rt.state;
      switch (rt.id) {
        case 'purifier': {
          if (s.mode === 'done') {
            const got = this.addRes('water', s.out);
            s.mode = 'idle'; s.out = 0; s.timer = 0;
            this.dom.hud.classList.add('flash');
            this.toast('收集 ' + got + ' 份淡水 · 按 V 饮用', 'gold');
            this.audio.collect();
          } else if (s.mode === 'idle') {
            if ((this.S.res.wood || 0) < 1) { this.toast('需要 1 个木头作燃料', 'bad'); return; }
            this.S.res.wood--; s.mode = 'brew'; s.timer = 0;
            this.toast('净水器开始工作，需要 90 秒', '');
            this.audio.build();
            this.renderResources();
          } else {
            this.toast('净水器仍在蒸馏：' + Math.ceil(90 - s.timer) + ' 秒', '');
          }
          break;
        }
        case 'grill': {
          if (s.mode === 'done') {
            this.addRes('cookedFish', s.out);
            s.mode = 'idle'; s.out = 0; s.timer = 0;
            this.toast('取出烤鱼 · 按 G 进食', 'gold');
            this.audio.collect();
          } else if (s.mode === 'idle') {
            if ((this.S.res.fish || 0) < 1) { this.toast('没有生鱼可烤', 'bad'); return; }
            if ((this.S.res.wood || 0) < 1) { this.toast('需要 1 个木头作燃料', 'bad'); return; }
            this.S.res.fish--; this.S.res.wood--;
            s.mode = 'cook'; s.timer = 0;
            this.toast('开始烤鱼，需要 35 秒', '');
            this.audio.build();
            this.renderResources();
          } else {
            this.toast('烤架仍在工作：' + Math.ceil(35 - s.timer) + ' 秒', '');
          }
          break;
        }
        case 'collector': {
          if (s.water > 0) {
            this.addRes('water', s.water);
            s.water = 0;
            this.toast('收集到雨水 · 按 V 饮用', 'gold');
            this.audio.collect();
          } else {
            this.toast(this.world.rainAmount > 0.1 ? '雨水正在汇聚…' : '等待下雨', '');
          }
          break;
        }
        case 'research': {
          if (s.cooldown > 0) { this.toast('研究台冷却中', ''); return; }
          let sample = null;
          for (const type of ['coral', 'copper', 'sulfur']) {
            if ((this.S.res[type] || 0) >= 2) { sample = type; break; }
          }
          if (!sample) { this.toast('需要 2 份珊瑚 / 铜矿 / 硫磺作为样本', 'bad'); return; }
          this.S.res[sample] -= 2;
          s.cooldown = 6;
          this.gainRP(1, '样本分析：' + D.RES[sample].name);
          this.audio.collect();
          this.renderResources();
          break;
        }
        case 'plant': {
          if (s.mode === 'done') {
            this.addRes('potato', 2);
            s.mode = 'idle'; s.timer = 0;
            this.toast('收获 2 颗土豆', 'gold');
            this.audio.collect();
          } else if (s.mode === 'idle') {
            if ((this.S.res.seed || 0) < 1) { this.toast('没有种子 · 棕榈树可能掉落种子', 'bad'); return; }
            this.S.res.seed--;
            s.mode = 'grow'; s.timer = 0;
            this.toast('种下了种子，90 秒后收获', '');
            this.audio.build();
            this.renderResources();
          } else {
            this.toast('作物生长中：' + Math.ceil(90 - s.timer) + ' 秒', '');
          }
          break;
        }
        case 'furnace': {
          if (s.mode === 'done') {
            this.addRes('ingot', s.out);
            s.mode = 'idle'; s.out = 0; s.timer = 0;
            this.toast('获得铜锭', 'gold');
            this.audio.collect();
          } else if (s.mode === 'idle') {
            if ((this.S.res.copper || 0) < 2) { this.toast('需要 2 份铜矿', 'bad'); return; }
            if ((this.S.res.wood || 0) < 1) { this.toast('需要 1 个木头作燃料', 'bad'); return; }
            this.S.res.copper -= 2; this.S.res.wood--;
            s.mode = 'smelt'; s.timer = 0;
            this.toast('熔炉开始冶炼，需要 25 秒', '');
            this.audio.build();
            this.renderResources();
          } else {
            this.toast('冶炼中：' + Math.ceil(25 - s.timer) + ' 秒', '');
          }
          break;
        }
        case 'solarStill': {
          if (s.water > 0) {
            const got = this.addRes('water', s.water);
            s.water = 0;
            this.toast('收集 ' + got + ' 份蒸馏淡水 · 按 V 饮用', 'gold');
            this.audio.collect();
          } else {
            this.toast(this.world.dayFactor > 0.42 ? '太阳还不够烈，再等等' : '蒸馏器在夜里几乎不工作', '');
          }
          break;
        }
        case 'driftNet': {
          if (s.out > 0) {
            this.addRes('fish', s.out);
            s.out = 0;
            this.toast('从网里取下生鱼 · 可以烤或晒', 'gold');
            this.audio.collect();
          } else {
            this.toast('网还空着 · 约 ' + Math.max(0, Math.ceil(55 - s.timer)) + ' 秒后起网', '');
          }
          break;
        }
        case 'dryingRack': {
          if (s.mode === 'done') {
            this.addRes('driedFish', s.out);
            s.mode = 'idle'; s.out = 0; s.timer = 0;
            this.toast('收下鱼干 · 按 G 进食', 'gold');
            this.audio.collect();
          } else if (s.mode === 'idle') {
            if ((this.S.res.fish || 0) < 1) { this.toast('没有生鱼可以晾晒', 'bad'); return; }
            this.S.res.fish--;
            s.mode = 'dry'; s.timer = 0;
            this.toast('把鱼挂上晾晒架，45 秒后风干', '');
            this.audio.build();
            this.renderResources();
          } else {
            this.toast('鱼还在风干：' + Math.ceil(45 - s.timer) + ' 秒', '');
          }
          break;
        }
        case 'lanternPost': {
          this.toast('风灯静静亮着，恐惧退远了一些', '');
          break;
        }
        case 'bed': {
          if (this.isNight()) this.sleep();
          else this.toast('白天睡不着。等到入夜吧。', '');
          break;
        }
        case 'bait': {
          if (s.used) { this.toast('诱饵已经用掉了', ''); return; }
          s.used = true;
          this.R.baitT = 120;
          if (this.R.shark) { this.R.shark.state = 'flee'; this.R.shark.fleeT = 6; }
          this.toast('诱饵入水，鲨鱼被引开了', 'gold');
          this.audio.splash();
          break;
        }
        case 'helm': this.enterHelm(); break;
        case 'sail': this.toggleSail(); break;
        case 'beacon': this.activateBeacon(rt); break;
        default: this.toast('这里没有可以操作的东西', ''); break;
      }
      this.checkObjectives();
    },

    sleep() {
      const wrapped = this.S.tod >= 19;
      this.S.tod = 6.1;
      if (wrapped) { this.S.day++; this.onNewDay(); }
      const st = this.S.stats;
      st.hunger = Math.max(0, st.hunger - 9);
      st.thirst = Math.max(0, st.thirst - 12);
      st.stamina = 100;
      st.hp = Math.min(100, st.hp + 12);
      this.audio.drink();
      this.toast('你在木筏的摇晃中睡去……', '');
      if (Math.random() < 0.38) {
        const keys = Object.keys(this.S.raft.tiles);
        if (keys.length) {
          const k = keys[Math.floor(Math.random() * keys.length)];
          const t = this.S.raft.tiles[k];
          t.hp -= 45;
          this.toast('夜里，鲨鱼咬坏了一块地板', 'bad');
          this.audio.bite();
          if (t.hp <= 0) this.destroyTile(k);
        }
      }
      this.autosave();
      this.checkObjectives();
    },

    /* ================= 地板修补 ================= */
    nearestDamagedTile() {
      if (!this.S.flags.hammer) return null;
      if (this.R.mode !== 'raft' && this.R.mode !== 'helm') return null;
      let best = null, bd = 1e9;
      for (const k in this.S.raft.tiles) {
        const t = this.S.raft.tiles[k];
        if (t.hp >= 120) continue;
        const p = k.split(',');
        const wx = parseInt(p[0], 10) * 2, wz = parseInt(p[1], 10) * 2;
        const d = Math.hypot(this.R.player.x - wx, this.R.player.z - wz);
        if (d < 3.0 && d < bd) { bd = d; best = k; }
      }
      return best;
    },

    repairTile(k) {
      const t = this.S.raft.tiles[k];
      if (!t) return;
      if ((this.S.res.wood || 0) < 2) { this.toast('修补需要 2 个木头', 'bad'); return; }
      this.S.res.wood -= 2;
      t.hp = Math.min(120, t.hp + 50);
      this.removeTileMesh(k);
      this.addTileMesh(...k.split(',').map(v => parseInt(v, 10)));
      this.audio.build();
      this.toast('地板修补完成', 'gold');
      this.renderResources();
    },

    /* ================= 岛屿 ================= */
    islandHeightAt(lx, lz) {
      const r = Math.hypot(lx, lz);
      if (r > 36) return -3;
      const b = Math.max(0, 1 - (r / 36) * (r / 36));
      return b * 7.0 - 0.55 + Math.sin(lx * 0.28) * Math.cos(lz * 0.24) * 0.55 * b;
    },

    updateIsland(dt) {
      const isl = this.R.island;
      if (isl) {
        if (isl.fireFlame) {
          const sc = 0.85 + Math.sin(this.time * 9) * 0.18;
          isl.fireFlame.scale.set(1, sc, 1);
        }
        if (isl.fireLight) isl.fireLight.intensity = 1.15 + Math.sin(this.time * 7) * 0.22;
        if (isl.foamA) {
          isl.foamA.rotation.z = this.time * 0.028;
          isl.foamB.rotation.z = -this.time * 0.016;
          isl.foamA.material.opacity = 0.42 + Math.sin(this.time * 0.55) * 0.14;
          isl.foamB.material.opacity = 0.20 + Math.sin(this.time * 0.4 + 1.4) * 0.08;
        }
        if (this.R.mode !== 'island') {
          const d = Math.hypot(this.S.raft.x - isl.x, this.S.raft.z - isl.z);
          if (d > 140) {
            this.world.scene.remove(isl.group);
            this.R.island = null;
            this.R.islandCooldown = 22;
          }
        }
      } else if (this.S.started) {
        this.R.islandCooldown -= dt;
        if (this.R.islandCooldown <= 0 && !this.S.rescue) {
          this.spawnIsland(false);
        }
      }
    },

    spawnIsland(initial) {
      if (this.R.island && this.R.island.group) this.world.scene.remove(this.R.island.group);
      const a = this.S.raft;
      const ang = a.heading + rand(-0.16, 0.16);
      const dist = initial ? 72 : 128;
      const cx = a.x + Math.sin(ang) * dist;
      const cz = a.z - Math.cos(ang) * dist;
      const group = new THREE.Group();
      group.position.set(cx, 0, cz);
      this.world.scene.add(group);

      // 地形
      const geo = new THREE.PlaneGeometry(80, 80, 56, 56);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      const colors = new Float32Array(pos.count * 3);
      const sand = new THREE.Color(0x917348).convertSRGBToLinear();
      const grass = new THREE.Color(0x3a5528).convertSRGBToLinear();
      const dark = new THREE.Color(0x24371d).convertSRGBToLinear();
      const tmp = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        const h = this.islandHeightAt(x, z);
        pos.setY(i, h);
        const r = Math.hypot(x, z);
        if (h < 1.3) tmp.copy(sand);
        else {
          tmp.copy(grass).lerp(dark, clamp((h - 2) / 5, 0, 1));
          if (r > 27) tmp.lerp(sand, (r - 27) / 8);
        }
        const varn = 0.86 + 0.12 * Math.sin(x * 1.7 + z * 1.1) + 0.05 * Math.sin(x * 5.3 - z * 4.1);
        tmp.multiplyScalar(clamp(varn, 0.72, 1.06));
        colors[i * 3] = tmp.r; colors[i * 3 + 1] = tmp.g; colors[i * 3 + 2] = tmp.b;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geo.computeVertexNormals();
      const mat = new THREE.MeshStandardMaterial({
        map: window.Models.terrainTex, vertexColors: true, roughness: 0.98, metalness: 0.0
      });
      const terrain = new THREE.Mesh(geo, mat);
      terrain.receiveShadow = true;
      terrain.castShadow = false;
      group.add(terrain);

      // 岸边浪花：两层缓慢转动的泡沫环，贴着水线
      const foamMatA = new THREE.MeshBasicMaterial({
        map: window.Models.foamTex, transparent: true, opacity: 0.55,
        depthWrite: false, blending: THREE.AdditiveBlending, color: 0xd8eef0
      });
      const foamA = new THREE.Mesh(new THREE.PlaneGeometry(84, 84), foamMatA);
      foamA.rotation.x = -Math.PI / 2;
      foamA.position.y = 0.10;
      foamA.renderOrder = 2;
      group.add(foamA);
      const foamMatB = new THREE.MeshBasicMaterial({
        map: window.Models.foamTex, transparent: true, opacity: 0.28,
        depthWrite: false, blending: THREE.AdditiveBlending, color: 0xcfe6e8
      });
      const foamB = new THREE.Mesh(new THREE.PlaneGeometry(96, 96), foamMatB);
      foamB.rotation.x = -Math.PI / 2;
      foamB.position.y = 0.06;
      foamB.renderOrder = 1;
      group.add(foamB);

      const nodes = [];
      const occupied = [];

      const tryPlace = (minR, maxR, minH) => {
        for (let tries = 0; tries < 40; tries++) {
          const ang2 = Math.random() * Math.PI * 2;
          const r = rand(minR, maxR);
          const x = Math.cos(ang2) * r, z = Math.sin(ang2) * r;
          const h = this.islandHeightAt(x, z);
          if (h < minH) continue;
          let ok = true;
          for (const o of occupied) if (Math.hypot(o.x - x, o.z - z) < 3.0) { ok = false; break; }
          if (!ok) continue;
          occupied.push({ x, z });
          return { x, z, h };
        }
        return null;
      };

      // 棕榈树节点
      for (let i = 0; i < 9; i++) {
        const p = tryPlace(8, 27, 1.4);
        if (!p) continue;
        const palm = window.Models.makePalm(rand(3.8, 5.6));
        palm.position.set(p.x, p.h, p.z);
        palm.rotation.y = Math.random() * 6.28;
        group.add(palm);
        nodes.push({ type: 'palm', group: palm, x: cx + p.x, z: cz + p.z, y: p.h, depleted: false });
      }
      // 箱子
      for (let i = 0; i < 4; i++) {
        const p = tryPlace(6, 24, 1.1);
        if (!p) continue;
        const c = window.Models.makeCrateProp();
        c.position.set(p.x, p.h, p.z);
        c.rotation.y = Math.random() * 6.28;
        group.add(c);
        nodes.push({ type: 'crate', group: c, x: cx + p.x, z: cz + p.z, y: p.h, depleted: false });
      }
      // 石头 / 铜矿 / 硫磺
      for (let i = 0; i < 7; i++) {
        const p = tryPlace(5, 29, 0.55);
        if (!p) continue;
        const rk = window.Models.makeRock(rand(0.5, 1.2));
        rk.position.set(p.x, p.h + 0.2, p.z);
        group.add(rk);
        nodes.push({ type: 'rock', group: rk, x: cx + p.x, z: cz + p.z, y: p.h, depleted: false });
      }
      for (let i = 0; i < 4; i++) {
        const p = tryPlace(7, 25, 0.9);
        if (!p) continue;
        const n = window.Models.makeNode('copper');
        n.position.set(p.x, p.h, p.z);
        group.add(n);
        nodes.push({ type: 'copper', group: n, x: cx + p.x, z: cz + p.z, y: p.h, depleted: false });
      }
      for (let i = 0; i < 2; i++) {
        const p = tryPlace(9, 26, 0.9);
        if (!p) continue;
        const n = window.Models.makeNode('sulfur');
        n.position.set(p.x, p.h, p.z);
        group.add(n);
        nodes.push({ type: 'sulfur', group: n, x: cx + p.x, z: cz + p.z, y: p.h, depleted: false });
      }
      // 淡水潭
      const pondSpot = tryPlace(10, 22, 2.0);
      if (pondSpot) {
        const pond = new THREE.Mesh(new THREE.CircleGeometry(1.5, 18), new THREE.MeshStandardMaterial({
          color: 0x3f8f8a, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.9
        }));
        pond.rotation.x = -Math.PI / 2;
        pond.position.set(pondSpot.x, pondSpot.h + 0.05, pondSpot.z);
        group.add(pond);
        nodes.push({ type: 'pond', group: pond, x: cx + pondSpot.x, z: cz + pondSpot.z, y: pondSpot.h, depleted: false });
      }

      // 灌木、浮木与贝壳，打破地面的单调
      for (let i = 0; i < 14; i++) {
        const p = tryPlace(5, 29, 0.9);
        if (!p) continue;
        const bush = new THREE.Group();
        for (let j = 0; j < 5; j++) {
          const s = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.8, 5), j % 2 ? window.Models.M.leaf : window.Models.M.leafDark);
          s.position.set((Math.random() - 0.5) * 0.6, 0.35, (Math.random() - 0.5) * 0.5);
          s.rotation.z = (Math.random() - 0.5) * 0.5;
          bush.add(s);
        }
        bush.position.set(p.x, p.h, p.z);
        group.add(bush);
      }
      for (let i = 0; i < 5; i++) {
        const p = tryPlace(24, 31, 0.25);
        if (!p) continue;
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 1.5, 7), window.Models.M.woodDark);
        log.rotation.z = Math.PI / 2;
        log.rotation.y = Math.random() * 3;
        log.position.set(p.x, p.h + 0.14, p.z);
        group.add(log);
      }

      // 篝火
      const firePos = { x: cx + 2, z: cz + 1.5, y: this.islandHeightAt(2, 1.5) };
      const fire = new THREE.Group();
      fire.position.set(2, firePos.y, 1.5);
      for (let i = 0; i < 6; i++) {
        const s = window.Models.makeRock(0.18);
        s.position.set(Math.cos(i / 6 * 6.28) * 0.6, 0.08, Math.sin(i / 6 * 6.28) * 0.6);
        fire.add(s);
      }
      const logs = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.9, 6), window.Models.M.woodDark);
      logs.rotation.z = Math.PI / 2; logs.position.y = 0.12; fire.add(logs);
      const logs2 = logs.clone(); logs2.rotation.y = Math.PI / 2; fire.add(logs2);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.85, 7), window.Models.M.flame);
      flame.position.y = 0.55; fire.add(flame);
      const fireLight = new THREE.PointLight(0xffa040, 1.3, 12, 2);
      fireLight.position.y = 1.0; fire.add(fireLight);
      group.add(fire);

      this.R.island = {
        x: cx, z: cz, group, nodes,
        firePos: { x: firePos.x, z: firePos.z },
        fire, fireFlame: flame, fireLight,
        foamA, foamB
      };
      this.R.islandNode = null;
      S_island_set(this.S, true);
      if (this.S.started) this.toast('前方的海平线上出现了陆地', 'gold');
      if (this.updateCompass) this.updateCompass();
    },

    landOnIsland() {
      const isl = this.R.island;
      if (!isl) return;
      const d = Math.hypot(this.S.raft.x - isl.x, this.S.raft.z - isl.z);
      if (d > 34) { this.toast('还太远了，先让木筏漂近一些', 'bad'); return; }
      const dirX = this.S.raft.x - isl.x, dirZ = this.S.raft.z - isl.z;
      const len = Math.hypot(dirX, dirZ) || 1;
      const sx = isl.x + dirX / len * 30.5;
      const sz = isl.z + dirZ / len * 30.5;
      const h = this.islandHeightAt(sx - isl.x, sz - isl.z);
      this.R.worldPlayer = { x: sx, y: h, z: sz };
      this.R.returnPoint = { x: sx, z: sz };
      this.R.mode = 'island';
      this.R.yaw = Math.atan2(-(isl.x - sx) / 30, -(isl.z - sz) / 30);
      this.R.pitch = -0.06;
      this.S.visitedIsland = true;
      this.audio.splash();
      this.toast('你踏上了陆地。按 E 采集，返回岸边按 E 登筏', 'gold');
      this.checkObjectives();
      this.renderResources();
    },

    backToRaft() {
      this.R.mode = 'raft';
      this.R.player.x = 0.3;
      this.R.player.z = 0.4;
      this.R.yaw = 0.2;
      this.audio.splash();
      this.toast('你回到木筏上', '');
    },

    harvestIslandNode() {
      const p = this.R.worldPlayer;
      let best = null, bd = 1e9;
      for (const n of this.R.island.nodes) {
        if (n.depleted) continue;
        const d = Math.hypot(p.x - n.x, p.z - n.z);
        if (d < 3.4 && d < bd) { bd = d; best = n; }
      }
      if (!best) { this.toast('附近没有可采集的资源', ''); return; }
      const gives = {
        palm: { wood: 4, coconut: 1, seed: 1 },
        crate: { scrap: 2, plastic: 2 },
        rock: { stone: 3 },
        copper: { copper: 2 },
        sulfur: { sulfur: 2 },
        pond: { water: 2 }
      }[best.type];
      const names = [];
      for (const k in gives) {
        const got = this.addRes(k, gives[k], true);
        if (got > 0) names.push(D.RES[k].name + ' ×' + got);
      }
      best.depleted = true;
      best.group.visible = false;
      if (best.type === 'crate' && Math.random() < 0.65) this.grantRandomNote();
      this.audio.collect();
      this.toast('采集：' + names.join(' · '), 'gold');
      this.renderResources();
      this.checkObjectives();
    },

    /* ================= 潜水 / 礁石 ================= */
    ensureReef() {
      if (this.R.reef) {
        const d = Math.hypot(this.R.reef.x - this.S.raft.x, this.R.reef.z - this.S.raft.z);
        if (d < 70) return;
        this.world.scene.remove(this.R.reef.group);
        this.R.reef = null;
      }
      this.buildReef();
    },

    buildReef() {
      const cx = this.S.raft.x, cz = this.S.raft.z;
      const group = new THREE.Group();
      group.position.set(cx, 0, cz);
      this.world.scene.add(group);

      // 起伏的海床
      const fgeo = new THREE.PlaneGeometry(220, 220, 56, 56);
      fgeo.rotateX(-Math.PI / 2);
      const fp = fgeo.attributes.position;
      const fcolors = new Float32Array(fp.count * 3);
      const cDeep = new THREE.Color(0x163634).convertSRGBToLinear();
      const cSand = new THREE.Color(0x3b5b4f).convertSRGBToLinear();
      const tmpC = new THREE.Color();
      for (let i = 0; i < fp.count; i++) {
        const x = fp.getX(i), z = fp.getZ(i);
        const n = Math.sin(x * 0.16) * Math.cos(z * 0.14) * 0.8 + Math.sin(x * 0.43 + z * 0.31) * 0.35;
        const rr = Math.hypot(x, z);
        const slope = clamp((rr - 16) / 18, 0, 1);
        const deepS = slope * slope * (3 - 2 * slope);
        fp.setY(i, -10.7 + n - deepS * 16.2);
        tmpC.copy(cDeep).lerp(cSand, clamp(0.5 + n * 0.4, 0, 1) * (1 - deepS * 0.7));
        fcolors[i * 3] = tmpC.r; fcolors[i * 3 + 1] = tmpC.g; fcolors[i * 3 + 2] = tmpC.b;
      }
      fgeo.setAttribute('color', new THREE.BufferAttribute(fcolors, 3));
      fgeo.computeVertexNormals();
      const floor = new THREE.Mesh(fgeo, new THREE.MeshStandardMaterial({
        vertexColors: true, roughness: 1.0, metalness: 0.0
      }));
      group.add(floor);

      // 海床焦散光网
      const causticMat = new THREE.MeshBasicMaterial({
        map: window.Models.causticTex, transparent: true, opacity: 0.30,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
      });
      window.Models.causticTex.repeat.set(10, 10);
      const caustic = new THREE.Mesh(new THREE.PlaneGeometry(62, 62), causticMat);
      caustic.rotation.x = -Math.PI / 2;
      caustic.position.y = -10.35;
      caustic.renderOrder = 1;
      group.add(caustic);

      for (let i = 0; i < 52; i++) {
        const a = Math.random() * 6.28, r = rand(4, 15);
        const rock = window.Models.makeRock(rand(0.25, 1.15));
        rock.position.set(Math.cos(a) * r, -10.6 + Math.random() * 0.8, Math.sin(a) * r);
        group.add(rock);
      }
      // 深海沟壁：沿斜坡堆叠的巨岩
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * 6.28, r = rand(24, 34);
        const rock = window.Models.makeRock(rand(2.2, 4.2));
        rock.position.set(Math.cos(a) * r, this.seabedAt(r) + 0.6, Math.sin(a) * r);
        rock.scale.y *= 1.9;
        group.add(rock);
      }

      // 海草林（成簇、带摆动）
      const kelp = [];
      for (let c = 0; c < 15; c++) {
        const a = Math.random() * 6.28, r = rand(5, 14);
        const bx = Math.cos(a) * r, bz = Math.sin(a) * r;
        const blades = 4 + Math.floor(Math.random() * 5);
        for (let j = 0; j < blades; j++) {
          const len = rand(2.6, 7.2);
          const blade = new THREE.Mesh(
            new THREE.PlaneGeometry(rand(0.14, 0.26), len),
            j % 3 === 0 ? window.Models.M.weed : window.Models.M.leafDark
          );
          blade.position.set(bx + rand(-0.9, 0.9), -10.3 + len / 2, bz + rand(-0.9, 0.9));
          blade.rotation.y = Math.random() * 3.14;
          blade.rotation.x = (Math.random() - 0.5) * 0.14;
          group.add(blade);
          kelp.push({ mesh: blade, phase: Math.random() * 6.28, amp: 0.06 + Math.random() * 0.08 });
        }
      }

      // 装饰性珊瑚丛
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * 6.28, r = rand(5, 14);
        const cl = window.Models.makeNode('coral');
        cl.position.set(Math.cos(a) * r, -10.25, Math.sin(a) * r);
        cl.scale.setScalar(1.8 + Math.random() * 1.6);
        cl.rotation.y = Math.random() * 6.28;
        group.add(cl);
      }

      const nodes = [];
      const types = ['coral', 'coral', 'coral', 'clay', 'clay', 'copper', 'seaweed', 'seaweed', 'sulfur'];
      const glowCol = {
        coral: 0xff9d86, clay: 0xd8b07a, copper: 0x7ff0c8, sulfur: 0xffe27a, seaweed: 0x9cffb4,
        pearl: 0xdff6ff, obsidian: 0xa78bff, relic: 0x8ff6e2
      };
      for (let i = 0; i < 26; i++) {
        const a = Math.random() * 6.28, r = rand(4, 15);
        const type = types[Math.floor(Math.random() * types.length)];
        const n = window.Models.makeNode(type);
        const y = -10.2;
        const nx = Math.cos(a) * r, nz = Math.sin(a) * r;
        n.position.set(nx, y, nz);
        n.scale.setScalar(1.75);
        group.add(n);
        // 资源光点，远处也能辨认
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: window.Models.glowTex, color: glowCol[type] || 0xbfe8e0,
          transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending,
          depthWrite: false, depthTest: true, fog: false
        }));
        glow.scale.set(2.0, 2.0, 1);
        glow.position.set(nx, y + 1.35, nz);
        group.add(glow);
        nodes.push({ type, group: n, glow, x: cx + nx, z: cz + nz, y, depleted: false });
      }

      // 深海带：-18m 以下的稀有资源，只有练过潜航的人才够得着
      const deepTypes = ['pearl', 'obsidian', 'pearl', 'obsidian', 'obsidian', 'pearl', 'obsidian'];
      for (let i = 0; i < deepTypes.length; i++) {
        const type = deepTypes[i];
        const a = Math.random() * 6.28, r = rand(23, 32);
        const n = window.Models.makeNode(type);
        const nx = Math.cos(a) * r, nz = Math.sin(a) * r;
        const y = this.seabedAt(r) + 0.75;
        n.position.set(nx, y, nz);
        n.scale.setScalar(type === 'pearl' ? 1.7 : 1.9);
        n.rotation.y = Math.random() * 6.28;
        group.add(n);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: window.Models.glowTex, color: glowCol[type], transparent: true, opacity: 0.55,
          blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true, fog: false
        }));
        glow.scale.set(3.2, 3.2, 1);
        glow.position.set(nx, y + 1.5, nz);
        glow.material.opacity = 0.8;
        group.add(glow);
        const lamp = new THREE.PointLight(glowCol[type], 0.9, 7, 2);
        lamp.position.set(nx, y + 1.1, nz);
        group.add(lamp);
        nodes.push({ type, group: n, glow, x: cx + nx, z: cz + nz, y, deep: true, depleted: false });
      }

      // 深海遗迹：环廊、断裂穹顶与可打捞的铭文石碑
      this.R.ruins = null;
      this.buildRuins(group, glowCol);

      const fish = [];
      for (let i = 0; i < 22; i++) {
        const f = window.Models.makeFish(i % 5 === 0);
        f.position.set(rand(-26, 26), rand(-9, -3), rand(-26, 26));
        group.add(f);
        fish.push({
          group: f, angle: Math.random() * 6.28, radius: rand(5, 26),
          y: rand(-9, -3), speed: rand(0.15, 0.4), big: i % 5 === 0
        });
      }
      const ruinNodes = group.userData.ruinNodes || [];
      this.R.reef = { x: cx, z: cz, group, nodes: nodes.concat(ruinNodes), fish, kelp, caustic, causticMat };
    },

    buildRuins(parent, glowCol) {
      const ang = 2.3, r = 26.5;
      const bx = Math.cos(ang) * r, bz = Math.sin(ang) * r;
      const by = this.seabedAt(r);
      const g = new THREE.Group();
      g.position.set(bx, by, bz);
      g.rotation.y = -ang + Math.PI / 2;
      parent.add(g);

      const stone = new THREE.MeshStandardMaterial({ color: 0x46564f, roughness: 0.95, metalness: 0.04 });
      const stoneDark = new THREE.MeshStandardMaterial({ color: 0x2c3934, roughness: 0.98 });
      // 地基与环廊台阶
      const base = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.4, 10.5), stoneDark);
      base.position.y = 0.16; g.add(base);
      for (let i = 0; i < 3; i++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(7.6 - i * 0.5, 0.26, 3.4), stone);
        step.position.set(0, 0.36 + i * 0.24, 4.2 - i * 0.5);
        g.add(step);
      }
      // 断裂穹顶
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(4.3, 20, 12, 0, Math.PI * 1.62, 0, Math.PI * 0.42),
        new THREE.MeshStandardMaterial({
          color: 0x2b3934, roughness: 0.9, metalness: 0.05,
          side: THREE.DoubleSide, transparent: true, opacity: 0.98
        })
      );
      dome.position.y = 0.2; g.add(dome);
      const ribMat = new THREE.MeshStandardMaterial({ color: 0x2f3d39, roughness: 0.9 });
      for (let i = 0; i < 5; i++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.07, 5, 22, Math.PI), ribMat);
        rib.position.y = 0.2;
        rib.rotation.y = (i / 5) * Math.PI;
        rib.rotation.x = Math.PI;
        g.add(rib);
      }
      // 门廊
      [-1.65, 1.65].forEach(x => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 4.5, 9), stone);
        pillar.position.set(x, 2.25, 4.3); g.add(pillar);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 1.1), stoneDark);
        cap.position.set(x, 4.5, 4.3); g.add(cap);
      });
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.48, 1.0), stoneDark);
      lintel.position.set(0, 4.86, 4.3); g.add(lintel);
      const glyphMat = new THREE.MeshBasicMaterial({
        color: 0x8ff6e2, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false
      });
      for (let i = 0; i < 5; i++) {
        const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), glyphMat);
        gl.position.set(-1.4 + i * 0.7, 4.86, 4.83);
        g.add(gl);
      }
      // 倒下的柱子与碎块
      for (let i = 0; i < 5; i++) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, rand(2.2, 4.6), 8), stone);
        col.rotation.z = Math.PI / 2 + rand(-0.2, 0.2);
        col.rotation.y = rand(0, 6.28);
        col.position.set(rand(-4, 4), 0.42, rand(-4, 3));
        g.add(col);
      }
      for (let i = 0; i < 9; i++) {
        const chunk = new THREE.Mesh(new THREE.BoxGeometry(rand(0.3, 1.1), rand(0.2, 0.6), rand(0.3, 1.0)), stoneDark);
        chunk.position.set(rand(-4.6, 4.6), rand(0.3, 0.8), rand(-4.6, 4.6));
        chunk.rotation.set(rand(-0.3, 0.3), rand(0, 6.28), rand(-0.3, 0.3));
        g.add(chunk);
      }
      // 发光生物：环廊里的青色珊瑚与浮游光点
      const glowMats = [];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rr = 4.7 + Math.sin(i * 2.3) * 0.6;
        const anem = new THREE.Mesh(
          new THREE.ConeGeometry(0.09, rand(0.35, 0.85), 5),
          new THREE.MeshBasicMaterial({
            color: 0x8ff6e2, transparent: true, opacity: 0.75,
            blending: THREE.AdditiveBlending, depthWrite: false
          })
        );
        anem.position.set(Math.cos(a) * rr, 0.55, Math.sin(a) * rr);
        anem.rotation.z = Math.cos(a) * 0.25;
        g.add(anem); glowMats.push(anem.material);
      }
      const spriteMat = new THREE.SpriteMaterial({
        map: window.Models.glowTex, color: 0x86f0e6, transparent: true, opacity: 0.5,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false
      });
      const halo = new THREE.Sprite(spriteMat);
      halo.position.set(0, 4.4, 4.2); halo.scale.set(6.4, 6.4, 1); g.add(halo);
      const lamp = new THREE.PointLight(0x7fe6dc, 0.42, 14, 2);
      lamp.position.set(0, 3.4, 3.4); g.add(lamp);

      // ---- 可进入的内室：闸门、水压阀、光路镜片、保险库与守护鳗 ----
      const gateMat = new THREE.MeshStandardMaterial({ color: 0x2f4a44, roughness: 0.55, metalness: 0.4 });
      const gate = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(1.0, 4.1, 0.22), gateMat);
        slab.position.set(-1.05 + i * 1.05, 2.05, 0);
        gate.add(slab);
      }
      const gateGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 0.07), new THREE.MeshBasicMaterial({
        color: 0x8ff6e2, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      gateGlow.position.set(0, 3.5, 0.14); gate.add(gateGlow);
      gate.position.set(0, 0, 4.3); g.add(gate);

      const valve = new THREE.Group();
      const vRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 16), window.Models.M.metal);
      valve.add(vRing);
      for (let i = 0; i < 3; i++) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.05), window.Models.M.metal);
        bar.rotation.z = i * Math.PI / 3; valve.add(bar);
      }
      valve.position.set(2.55, 1.25, 2.2); valve.rotation.y = -0.5; g.add(valve);

      const lensDefs = [];
      [[-2.7, 1.7, 0.7], [2.7, 1.7, -0.6], [0, 1.9, -2.7]].forEach(p => {
        const lm = new THREE.MeshStandardMaterial({
          color: 0x4a5e58, roughness: 0.3, metalness: 0.6,
          emissive: 0x0a2a28, emissiveIntensity: 0.2
        });
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.08, 14), lm);
        disc.rotation.z = Math.PI / 2; disc.position.set(p[0], p[1], p[2]); g.add(disc);
        const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 1.7, 6), stoneDark);
        stand.position.set(p[0], 0.85, p[2]); g.add(stand);
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({
          map: window.Models.glowTex, color: 0x8ff6e2, transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false
        }));
        halo.scale.set(1.9, 1.9, 1); halo.position.set(p[0], p[1], p[2]); g.add(halo);
        const lamp = new THREE.PointLight(0x8ff6e2, 0, 5.0, 2);
        lamp.position.set(p[0], p[1], p[2]); g.add(lamp);
        lensDefs.push({ mat: lm, halo, lamp, lx: p[0], ly: p[1], lz: p[2] });
      });

      const vault = new THREE.Group();
      const crystal = window.Models.makeNode('abyss');
      crystal.scale.setScalar(1.7); crystal.visible = false; vault.add(crystal);
      const vGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: window.Models.glowTex, color: 0xb58cff, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false
      }));
      vGlow.scale.set(5, 5, 1); vGlow.position.y = 1.2; vault.add(vGlow);
      const vLamp = new THREE.PointLight(0xb58cff, 0, 8, 2);
      vLamp.position.set(0, 1.4, -2.4); g.add(vLamp);
      vault.position.set(0, 0.4, -2.4); g.add(vault);

      // ---- 遗迹鳗群：三只，巡游—包夹—轮流冲刺 ----
      const eels = [];
      const eelMat = new THREE.MeshStandardMaterial({
        color: 0x16292a, roughness: 0.42, metalness: 0.18, emissive: 0x125052, emissiveIntensity: 0.35
      });
      const eelEyeMat = new THREE.MeshBasicMaterial({ color: 0xaefcff });
      for (let k = 0; k < 3; k++) {
        const eg = new THREE.Group();
        for (let i = 0; i < 9; i++) {
          const rr = 0.235 - i * 0.014;
          const seg = new THREE.Mesh(new THREE.SphereGeometry(rr, 8, 6), eelMat);
          seg.scale.set(1.0, 0.92, 0.84);
          seg.position.x = -i * 0.255; eg.add(seg);
        }
        const fin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.025, 0.16), eelMat);
        fin.position.set(-1.0, 0.16, 0); eg.add(fin);
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 5), eelMat);
        tail.rotation.z = -Math.PI / 2; tail.position.x = -2.5; eg.add(tail);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), eelEyeMat);
        eye.position.set(0.13, 0.1, 0.13); eg.add(eye);
        eg.visible = false; g.add(eg);
        eels.push({
          group: eg, angle: (k / 3) * Math.PI * 2, radius: 2.0 + k * 0.55,
          y: 2.3 + k * 0.25, cd: 2 + k * 1.4, dashing: 0, hitCd: 0
        });
      }

      // ---- 第二房间：机库式大厅（湿石、苔藓、半沉机械、竖井） ----
      const wetStone = new THREE.MeshStandardMaterial({ color: 0x33433d, roughness: 0.3, metalness: 0.35 });
      const mossMat = new THREE.MeshStandardMaterial({ color: 0x3d5c3b, roughness: 0.98 });
      const junkMat = new THREE.MeshStandardMaterial({ color: 0x46504d, roughness: 0.28, metalness: 0.82 });
      const rustMat = new THREE.MeshStandardMaterial({ color: 0x6b4636, roughness: 0.82, metalness: 0.22 });
      const rustWet = new THREE.MeshStandardMaterial({ color: 0x7a4a33, roughness: 0.42, metalness: 0.34 });
      const puddleMat = new THREE.MeshStandardMaterial({
        color: 0x1b2a29, roughness: 0.06, metalness: 0.9, transparent: true, opacity: 0.75
      });

      // 地板（中间留出竖井洞口）
      const floorDefs = [
        [-2.5, -0.12, -13, 9.0, 0.35, 12.0],
        [6.1, -0.12, -13, 1.8, 0.35, 12.0],
        [3.6, -0.12, -8.0, 3.2, 0.35, 2.0],
        [3.6, -0.12, -15.6, 3.2, 0.35, 6.8]
      ];
      floorDefs.forEach(d => {
        const f = new THREE.Mesh(new THREE.BoxGeometry(d[3], d[4], d[5]), wetStone);
        f.position.set(d[0], d[1], d[2]); g.add(f);
      });
      // 墙体与断裂屋顶
      [[-7.1, 3.6, -13, 0.5, 7.2, 12.4], [7.1, 3.6, -13, 0.5, 7.2, 12.4],
       [0, 3.6, -19.3, 14.4, 7.2, 0.6], [-4.3, 3.6, -6.9, 5.4, 7.2, 0.5],
       [4.3, 3.6, -6.9, 5.4, 7.2, 0.5]].forEach(d => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(d[3], d[4], d[5]), wetStone);
        w.position.set(d[0], d[1], d[2]); g.add(w);
      });
      [[-3.4, 7.1, -9.5, 6.6, 0.3, 4.8], [3.4, 7.1, -9.5, 6.6, 0.3, 4.8],
       [-3.4, 7.1, -16.4, 6.6, 0.3, 4.8], [3.4, 7.1, -16.4, 6.6, 0.3, 4.8]].forEach(d => {
        const r = new THREE.Mesh(new THREE.BoxGeometry(d[3], d[4], d[5]), wetStone);
        r.position.set(d[0], d[1], d[2]); g.add(r);
      });
      [-4.8, 4.8].forEach(x => [-9.2, -16.6].forEach(z => {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 7.1, 8), wetStone);
        p.position.set(x, 3.55, z); g.add(p);
      }));
      // 苔藓斑块
      for (let i = 0; i < 18; i++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(rand(0.25, 0.7), 7, 5), mossMat);
        m.scale.y = 0.16;
        m.position.set(rand(-6.4, 6.4), 0.06, rand(-18.6, -7.2));
        g.add(m);
      }

      // 半沉的涡轮机（整体可启动旋转）与齿轮
      const turbinePivot = new THREE.Group();
      turbinePivot.position.set(-3.1, 1.15, -12.6);
      turbinePivot.rotation.y = 0.28;
      g.add(turbinePivot);
      const turbineBody = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.2, 4.4, 20), junkMat);
      turbineBody.rotation.z = Math.PI / 2; turbinePivot.add(turbineBody);
      for (let i = 0; i < 3; i++) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(2.06, 0.09, 5, 18), rustWet);
        band.rotation.y = Math.PI / 2; band.position.x = -1.6 + i * 1.6; turbinePivot.add(band);
      }
      for (let i = 0; i < 10; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.1, 0.6), rustMat);
        fin.rotation.x = (i / 10) * Math.PI * 2;
        turbinePivot.add(fin);
      }
      const gear = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.2, 6, 18), rustWet);
      gear.position.set(-0.7, 1.7, -11.4); gear.rotation.y = 0.5; g.add(gear);
      for (let i = 0; i < 8; i++) {
        const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.3, 0.28), rustMat);
        const a = (i / 8) * Math.PI * 2;
        tooth.position.set(-0.7 + Math.cos(a) * 1.28, 1.7 + Math.sin(a) * 1.28, -11.4);
        g.add(tooth);
      }
      for (let i = 0; i < 3; i++) {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, rand(3, 5.5), 9), rustMat);
        pipe.position.set(rand(-5.4, -1.2), rand(3, 4.6), rand(-16, -11));
        pipe.rotation.z = rand(-0.4, 0.4); g.add(pipe);
      }
      // 湿漉金属细节：铆钉、锈迹、积水
      for (let i = 0; i < 46; i++) {
        const rv = new THREE.Mesh(new THREE.SphereGeometry(rand(0.035, 0.07), 5, 4), rustWet);
        const side = i % 2 ? -1 : 1;
        rv.position.set(side * 6.86, rand(0.6, 6.2), rand(-18.8, -7.2));
        g.add(rv);
      }
      for (let i = 0; i < 12; i++) {
        const streak = new THREE.Mesh(new THREE.PlaneGeometry(rand(0.12, 0.35), rand(1.2, 3.8)), rustWet);
        streak.position.set(-6.83, rand(1.4, 4.4), rand(-18.4, -7.4));
        streak.rotation.y = Math.PI / 2;
        streak.material = rustWet;
        g.add(streak);
      }
      for (let i = 0; i < 7; i++) {
        const pud = new THREE.Mesh(new THREE.CircleGeometry(rand(0.7, 1.7), 16), puddleMat);
        pud.rotation.x = -Math.PI / 2;
        pud.position.set(rand(-6.2, 6.2), 0.08, rand(-18.4, -7.4));
        g.add(pud);
      }
      // 半埋的潜航器残骸
      const hull = new THREE.Group();
      const hBody = new THREE.Mesh(new THREE.SphereGeometry(1.7, 12, 8), junkMat);
      hBody.scale.set(1.05, 0.78, 1.75); hull.add(hBody);
      const hRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 6, 14), rustMat);
      hRing.rotation.x = Math.PI / 2; hRing.position.y = 0.5; hull.add(hRing);
      const hProp = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.5, 8), rustMat);
      hProp.rotation.z = Math.PI / 2; hProp.position.x = 1.9; hull.add(hProp);
      hull.position.set(4.1, 1.05, -15.4); hull.rotation.set(0.12, 0.4, -0.16); g.add(hull);

      // 高位检修栈桥
      const catwalk = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.24, 2.1), wetStone);
      catwalk.position.set(-1.2, 2.9, -17.6); g.add(catwalk);
      for (let i = 0; i < 3; i++) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.06, 0.06), rustMat);
        rail.position.set(-1.2, 3.85, -18.55 + i * 1.0); g.add(rail);
      }
      [[-4.6, -18.55], [-4.6, -16.65]].forEach(p => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.0, 0.08), rustMat);
        post.position.set(p[0], 3.4, p[1]); g.add(post);
      });
      // 通往上层的梯子
      [-0.9, -0.3].forEach(x => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 2.9, 0.07), rustMat);
        rail.position.set(x, 1.45, -18.3); g.add(rail);
      });
      for (let i = 0; i < 7; i++) {
        const rung = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 0.06), rustMat);
        rung.position.set(-0.6, 0.4 + i * 0.38, -18.3); g.add(rung);
      }

      // 三处联动动力节点
      const powerDefs = [];
      [[-6.2, 1.8, -11.5], [4.4, 1.9, -14.2], [1.8, 3.6, -17.6]].forEach((pos, i) => {
        const pg = new THREE.Group();
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.8, 0.35), junkMat);
        pg.add(housing);
        const coil = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 5, 12), new THREE.MeshStandardMaterial({
          color: 0x54605c, roughness: 0.4, metalness: 0.6, emissive: 0x08221f, emissiveIntensity: 0.3
        }));
        coil.position.z = 0.24; pg.add(coil);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: window.Models.glowTex, color: 0x8ff6e2, transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false
        }));
        glow.scale.set(1.5, 1.5, 1); glow.position.z = 0.3; pg.add(glow);
        const light = new THREE.PointLight(0x8ff6e2, 0, 5, 2);
        light.position.z = 0.6; pg.add(light);
        pg.position.set(pos[0], pos[1], pos[2]);
        pg.rotation.y = i === 0 ? 1.57 : (i === 1 ? -1.2 : 0);
        g.add(pg);
        powerDefs.push({ group: pg, coil, glowMat: glow.material, light, on: false, lx: pos[0], ly: pos[1], lz: pos[2] });
      });

      // 竖井：舱盖、井壁、底部核心室
      const hatch = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.14, 20), junkMat);
      hatch.position.set(3.6, 0.04, -10.6); g.add(hatch);
      const hatchRing = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.09, 6, 20), rustMat);
      hatchRing.rotation.x = Math.PI / 2; hatchRing.position.set(3.6, 0.1, -10.6); g.add(hatchRing);
      const shaftWalls = [
        [1.95, -4.6, -10.6, 0.26, 9.2, 3.4], [5.25, -4.6, -10.6, 0.26, 9.2, 3.4],
        [3.6, -4.6, -8.95, 3.4, 9.2, 0.26], [3.6, -4.6, -12.25, 3.4, 9.2, 0.26]
      ];
      shaftWalls.forEach(d => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(d[3], d[4], d[5]), wetStone);
        w.position.set(d[0], d[1], d[2]); g.add(w);
      });
      const shaftFloor = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.3, 6.2), wetStone);
      shaftFloor.position.set(3.6, -9.25, -10.6); g.add(shaftFloor);
      const core = window.Models.makeNode('abyss');
      core.scale.setScalar(2.2);
      core.position.set(3.6, -8.55, -10.6); g.add(core);
      const coreGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: window.Models.glowTex, color: 0x9ad7ff, transparent: true, opacity: 0.5,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false
      }));
      coreGlow.scale.set(6, 6, 1); coreGlow.position.set(3.6, -7.9, -10.6); g.add(coreGlow);

      // 核心室的能量屏障（击退守望者后才会消失）
      const barrierMat = new THREE.MeshBasicMaterial({
        color: 0x7fe6ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      const barrier = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 1.75, 4.0, 18, 1, true), barrierMat);
      barrier.position.set(3.6, -7.2, -10.6); g.add(barrier);
      const barrierRing = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.06, 5, 20), new THREE.MeshBasicMaterial({
        color: 0x9ff6ff, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      barrierRing.rotation.x = Math.PI / 2; barrierRing.position.set(3.6, -5.3, -10.6); g.add(barrierRing);

      // 吊臂：联动后从折叠状态抬起
      const craneTower = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 5.2, 8), junkMat);
      craneTower.position.set(5.9, 2.6, -11.9); g.add(craneTower);
      const craneBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.4, 1.3), rustWet);
      craneBase.position.set(5.9, 0.2, -11.9); g.add(craneBase);
      const cranePivot = new THREE.Group();
      cranePivot.position.set(5.9, 5.05, -11.9);
      cranePivot.rotation.z = 1.12;
      g.add(cranePivot);
      const craneArm = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.3, 0.42), rustMat);
      craneArm.position.x = -2.4; cranePivot.add(craneArm);
      const craneCable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2, 5), rustMat);
      craneCable.position.set(-4.55, -1.1, 0); cranePivot.add(craneCable);
      const craneHook = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 5, 8, Math.PI * 1.4), rustWet);
      craneHook.position.set(-4.55, -2.2, 0); cranePivot.add(craneHook);

      // 机库照明：联动后依次点亮
      const hangarLights = [];
      [[-6.15, 5.3, -9.2], [6.15, 5.3, -17.2], [0, 6.5, -13]].forEach(pos => {
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.26), rustWet);
        housing.position.set(pos[0], pos[1], pos[2]); g.add(housing);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: window.Models.glowTex, color: 0xffd9a0, transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, fog: false
        }));
        glow.scale.set(2.2, 2.2, 1); glow.position.set(pos[0], pos[1] - 0.08, pos[2]); g.add(glow);
        const light = new THREE.PointLight(0xffd9a0, 0, 11, 2);
        light.position.set(pos[0], pos[1] - 0.2, pos[2]); g.add(light);
        hangarLights.push({ glow, light, lit: false });
      });

      // 守望者：守核心室的阶段型首领
      const boss = new THREE.Group();
      const bossMat = new THREE.MeshStandardMaterial({ color: 0x182526, roughness: 0.34, metalness: 0.62 });
      const bossArmor = new THREE.MeshStandardMaterial({ color: 0x3f4b47, roughness: 0.5, metalness: 0.75 });
      for (let i = 0; i < 7; i++) {
        const seg = new THREE.Mesh(new THREE.SphereGeometry(0.62 - i * 0.055, 9, 7), bossMat);
        seg.scale.set(1.0, 0.88, 1.05);
        seg.position.x = -i * 0.5; boss.add(seg);
        if (i < 5) {
          const plate = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.9), bossArmor);
          plate.position.set(-i * 0.5, 0.42, 0);
          plate.rotation.z = -0.12; boss.add(plate);
        }
      }
      const bossHead = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.0, 6), bossMat);
      bossHead.rotation.z = -Math.PI / 2; bossHead.position.set(0.85, 0.02, 0); boss.add(bossHead);
      const bossJaw = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.18, 0.5), bossArmor);
      bossJaw.position.set(0.9, -0.2, 0); boss.add(bossJaw);
      const bossEyeMat = new THREE.MeshBasicMaterial({ color: 0xff9a6a });
      [-0.18, 0.18].forEach(z => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), bossEyeMat);
        eye.position.set(0.72, 0.14, z); boss.add(eye);
      });
      const weakMat = new THREE.MeshStandardMaterial({
        color: 0x6b7d78, roughness: 0.3, metalness: 0.3,
        emissive: 0x0a3a3a, emissiveIntensity: 0.2
      });
      const weak = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), weakMat);
      weak.position.set(0.1, 0.62, -0.1); boss.add(weak);
      const weakGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: window.Models.glowTex, color: 0xffb56a, transparent: true, opacity: 0,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false
      }));
      weakGlow.scale.set(2.6, 2.6, 1); weakGlow.position.set(0.1, 0.72, -0.1); boss.add(weakGlow);
      boss.position.set(3.6, -6.8, -10.6); boss.rotation.y = Math.PI / 2;
      boss.visible = false; g.add(boss);

      // 机库入口的滑动闸门（保险库开启后让路）
      const hangarDoor = new THREE.Group();
      [-1.15, 1.15].forEach(x => {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.3, 0.28), gateMat);
        slab.position.set(x, 2.15, 0); hangarDoor.add(slab);
      });
      hangarDoor.position.set(0, 0, -4.5); g.add(hangarDoor);

      // 体积光柱与悬浮颗粒
      const lightShafts = [];
      [[0, 4.0, 0.6, 8.4], [-3.6, 4.0, -9.6, 8.0], [3.4, 4.0, -16.4, 8.0]].forEach(d => {
        const cone = new THREE.Mesh(
          new THREE.CylinderGeometry(0.7, 2.5, d[3], 14, 1, true),
          new THREE.MeshBasicMaterial({
            color: 0xbfeaff, transparent: true, opacity: 0.05,
            blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
          })
        );
        cone.position.set(d[0], d[1] + d[3] / 2 - 2.4, d[2]);
        g.add(cone); lightShafts.push(cone.material);
      });
      const dustGeo = new THREE.BufferGeometry();
      const dustPos = new Float32Array(240 * 3);
      for (let i = 0; i < 240; i++) {
        dustPos[i * 3] = rand(-6.6, 6.6);
        dustPos[i * 3 + 1] = rand(0.2, 6.8);
        dustPos[i * 3 + 2] = rand(-18.8, 3.6);
      }
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
        color: 0xbcd9d2, size: 0.055, transparent: true, opacity: 0.5,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      g.add(dust);
      const hangarLamp = new THREE.PointLight(0x9fe0d8, 0.36, 20, 2);
      hangarLamp.position.set(0, 5.4, -13); g.add(hangarLamp);

      // 遗迹石碑：可打捞的稀有资源
      const nodes = [];
      const local = [[-2.9, 0.42, 2.3], [2.7, 0.42, 1.2], [0.2, 0.42, -3.1]];
      local.forEach((p, i) => {
        const n = window.Models.makeNode('relic');
        n.position.set(p[0], p[1], p[2]);
        n.rotation.y = rand(0, 6.28);
        n.scale.setScalar(1.35);
        g.add(n);
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({
          map: window.Models.glowTex, color: glowCol.relic, transparent: true,
          opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false
        }));
        glow.scale.set(2.4, 2.4, 1);
        glow.position.set(p[0], p[1] + 1.5, p[2]);
        g.add(glow);
        // 旋转到世界坐标
        const c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y);
        const wx = bx + p[0] * c + p[2] * s;
        const wz = bz - p[0] * s + p[2] * c;
        nodes.push({
          type: 'relic', group: n, glow, x: parent.position.x + wx, z: parent.position.z + wz,
          y: by + p[1], deep: true, depleted: false, ruin: true
        });
      });
      const th = g.rotation.y, cth = Math.cos(th), sth = Math.sin(th);
      const L2W = (lx, ly, lz) => ({
        x: parent.position.x + bx + lx * cth + lz * sth,
        y: by + ly,
        z: parent.position.z + bz - lx * sth + lz * cth
      });
      const gateW = L2W(0, 2.05, 4.3);
      const valveW = L2W(2.55, 1.25, 2.2);
      const vaultW = L2W(0, 0.4, -2.4);
      this.R.ruins = {
        group: g, x: parent.position.x + bx, z: parent.position.z + bz, y: by,
        nodes, glowMats, halo, discovered: false,
        gate: { mesh: gate, open: false, x: gateW.x, y: gateW.y, z: gateW.z, nx: sth, nz: cth },
        valve: { mesh: valve, open: false, x: valveW.x, y: valveW.y, z: valveW.z },
        lenses: lensDefs.map(d => ({ mat: d.mat, halo: d.halo, lamp: d.lamp, on: false, ...L2W(d.lx, d.ly, d.lz) })),
        vault: {
          group: vault, crystal, vGlow, lamp: vLamp, open: false, x: vaultW.x, y: vaultW.y, z: vaultW.z,
          node: { type: 'abyss', group: crystal, glow: vGlow, x: vaultW.x, y: vaultW.y + 0.4, z: vaultW.z, deep: true, depleted: false }
        },
        eels,
        power: {
          nodes: powerDefs.map(d => ({
            group: d.group, coil: d.coil, glowMat: d.glowMat, light: d.light, on: false,
            ...L2W(d.lx, d.ly, d.lz)
          })),
          active: 0, timer: 0, window: 60, open: false
        },
        machinery: { turbine: turbinePivot, gear, crane: cranePivot, lights: hangarLights, seqT: 0 },
        barrier: { mesh: barrier, ring: barrierRing, mat: barrierMat, ringMat: barrierRing.material, open: false },
        boss: {
          group: boss, weak, weakGlow, weakMat,
          hp: 140, maxHp: 140, phase: 1, active: false, defeated: false,
          weakOpen: false, weakT: 0, weakCd: 4.5, t: 0, attackCd: 4, hitCd: 0, intro: 0
        },
        hangarDoor: { group: hangarDoor, open: false },
        shaft: {
          hatch, open: false, coreGlow,
          x: L2W(3.6, 0, -10.6).x, y: L2W(3.6, -0.4, -10.6).y, z: L2W(3.6, 0, -10.6).z,
          node: {
            type: 'abyss', group: core, glow: coreGlow,
            x: L2W(3.6, -8.55, -10.6).x, y: L2W(3.6, -8.55, -10.6).y, z: L2W(3.6, -8.55, -10.6).z,
            deep: true, depleted: false, core: true
          }
        },
        lightShafts, dust,
        prompt: '',
        guardianAwake: false
      };
      // 让石碑也能被采集系统拾取
      parent.userData.ruinNodes = nodes;
      // 提示：从木筏下水时给出方向
      this.R.ruinDir = { x: Math.cos(ang), z: Math.sin(ang) };
    },

    updateReef(dt) {
      const reef = this.R.reef;
      if (!reef) return;
      const ruins = this.R.ruins;
      if (ruins) {
        for (let i = 0; i < ruins.glowMats.length; i++) {
          ruins.glowMats[i].opacity = 0.45 + Math.sin(this.time * 1.7 + i) * 0.25;
        }
        if (ruins.halo) ruins.halo.material.opacity = 0.35 + Math.sin(this.time * 1.2) * 0.12;

        const gd = ruins.gate;
        gd.mesh.position.y += ((gd.open ? 4.4 : 0) - gd.mesh.position.y) * Math.min(1, dt * 1.6);
        ruins.prompt = '';
        const p = this.R.mode === 'dive' ? this.R.divePos : null;
        if (p) {
          if (!gd.open) {
            const rx = p.x - gd.x, rz = p.z - gd.z;
            const along = rx * gd.nx + rz * gd.nz;
            const side = -rx * gd.nz + rz * gd.nx;
            if (Math.abs(side) < 2.0 && Math.abs(along) < 1.15 && Math.abs(p.y - gd.y) < 2.3) {
              const sgn = along >= 0 ? 1 : -1;
              p.x = gd.x + gd.nx * sgn * 1.2 - gd.nz * side;
              p.z = gd.z + gd.nz * sgn * 1.2 + gd.nx * side;
            }
          }
          const near = (x, y, z, r) => Math.hypot(p.x - x, p.y - y, p.z - z) < r;
          if (!gd.open) {
            if (near(gd.x, gd.y, gd.z, 3.6)) {
              ruins.prompt = (this.S.res.relic || 0) > 0 ? '用遗迹碎片开启闸门' : '闸门需要遗迹碎片 ×1';
            }
          } else if (!ruins.valve.open) {
            const v = ruins.valve;
            if (near(v.x, v.y, v.z, 2.9)) ruins.prompt = '打开水压闸';
          } else if (!ruins.vault.open) {
            const on = ruins.lenses.filter(l => l.on).length;
            for (const l of ruins.lenses) {
              if (!l.on && near(l.x, l.y, l.z, 2.7)) { ruins.prompt = '校准光路 (' + on + '/3)'; break; }
            }
          }
          // 三处联动节点提示
          if (ruins.vault.open && !ruins.power.open) {
            for (const pn of ruins.power.nodes) {
              if (!pn.on && near(pn.x, pn.y, pn.z, 2.6)) {
                ruins.prompt = ruins.power.timer > 0
                  ? '联动动力节点 (' + ruins.power.active + '/3) · 剩余 ' + Math.ceil(ruins.power.timer) + 's'
                  : '联动动力节点 (0/3) · 激活后开始 60 秒联动';
                break;
              }
            }
          }

          // 三只遗迹鳗：包夹 + 轮流冲刺
          if (ruins.guardianAwake) {
            const cth2 = Math.cos(ruins.group.rotation.y), sth2 = Math.sin(ruins.group.rotation.y);
            const plx = (p.x - ruins.x) * cth2 - (p.z - ruins.z) * sth2;
            const plz = (p.x - ruins.x) * sth2 + (p.z - ruins.z) * cth2;
            const ply = p.y - ruins.y;
            const hunting = Math.hypot(p.x - ruins.x, p.y - ruins.y, p.z - ruins.z) < 24;
            const inShaft = ruins.shaft.open && ply < -1.5;
            const center = inShaft ? { x: 3.6, y: -4.6, z: -10.6, r: 1.2 } :
              (plz < -5 ? { x: 0, y: 3.2, z: -12.5, r: 2.8 } : { x: 0, y: 2.4, z: 0, r: 2.2 });
            for (let i = 0; i < ruins.eels.length; i++) {
              const e = ruins.eels[i];
              e.group.visible = true;
              e.cd -= dt; e.hitCd -= dt;
              const target = new THREE.Vector3();
              if (hunting && e.dashing > 0) {
                e.dashing -= dt;
                target.set(plx, ply + 0.15, plz);
              } else {
                e.angle += dt * (hunting ? 1.35 : 0.55);
                const rr = center.r + Math.sin(this.time * 0.8 + i * 2.1) * 0.4;
                target.set(center.x + Math.cos(e.angle + i * 2.09) * rr,
                  center.y + Math.sin(this.time * 1.3 + i) * 0.45,
                  center.z + Math.sin(e.angle + i * 2.09) * rr);
                if (hunting && e.cd <= 0) { e.dashing = 1.0; e.cd = 4.2 + Math.random() * 2.4; }
              }
              e.group.position.lerp(target, Math.min(1, dt * (e.dashing > 0 ? 7 : 2.2)));
              e.group.rotation.y = -e.angle;
              const ed = Math.hypot(e.group.position.x - plx, e.group.position.y - (ply + 0.1), e.group.position.z - plz);
              if (ed < 1.35 && e.hitCd <= 0) {
                e.hitCd = 3.2;
                this.S.stats.hp -= 5;
                this.S.stats.fear = Math.min(100, this.S.stats.fear + 8);
                this.damageFlash(0.28);
                this.audio.bite();
                this.toast('遗迹鳗群擦过你的手臂', 'bad');
              }
            }
          }
        }

        // 机库闸门与竖井盖
        if (ruins.hangarDoor) {
          const tx = ruins.hangarDoor.open ? 2.7 : 1.15;
          ruins.hangarDoor.group.children.forEach((slab, i) => {
            const goal = (i === 0 ? -1 : 1) * tx;
            slab.position.x += (goal - slab.position.x) * Math.min(1, dt * 2.2);
          });
        }
        if (ruins.shaft) {
          const gx = ruins.shaft.open ? 6.2 : 3.6;
          ruins.shaft.hatch.position.x += (gx - ruins.shaft.hatch.position.x) * Math.min(1, dt * 2.4);
          if (!ruins.shaft.open && this.R.mode === 'dive' && this.R.divePos) {
            const dp = this.R.divePos;
            const dh = Math.hypot(dp.x - ruins.shaft.x, dp.z - ruins.shaft.z);
            if (dh < 1.8 && dp.y < ruins.y + 0.4 && dp.y > ruins.y - 2.2) dp.y = ruins.y + 0.55;
          }
        }
        if (ruins.lightShafts) {
          for (let i = 0; i < ruins.lightShafts.length; i++) {
            ruins.lightShafts[i].opacity = 0.055 + 0.04 * (0.5 + 0.5 * Math.sin(this.time * 0.55 + i * 1.7));
          }
        }
        if (ruins.dust) {
          ruins.dust.rotation.y += dt * 0.006;
          ruins.dust.position.y = Math.sin(this.time * 0.14) * 0.3;
        }
        if (ruins.power && !ruins.power.open && ruins.power.timer > 0) {
          ruins.power.timer -= dt;
          if (ruins.power.timer <= 0) {
            ruins.power.timer = 0;
            ruins.power.active = 0;
            for (const pn of ruins.power.nodes) {
              pn.on = false;
              pn.light.intensity = 0;
              pn.glowMat.opacity = 0;
              pn.coil.material.emissive.setHex(0x08221f);
              pn.coil.material.emissiveIntensity = 0.3;
            }
            this.toast('动力联动中断 · 节点全灭', 'bad');
            this.showEventBanner('动力中断', '三处节点必须几乎同时亮着。');
            this.audio.alert();
          }
        }
        if (ruins.power.open && ruins.machinery) {
          const m = ruins.machinery;
          m.seqT += dt;
          // 涡轮转动、齿轮咬合、吊臂抬起
          m.turbine.rotation.x += dt * (1.1 + Math.min(1, m.seqT / 2.4) * 2.6);
          m.gear.rotation.z -= dt * (1.4 + Math.min(1, m.seqT / 2.4) * 3.2);
          m.crane.rotation.z += (0.06 - m.crane.rotation.z) * Math.min(1, dt * (m.seqT > 1.2 ? 1.3 : 0.2));
          // 灯光依次点亮
          for (let i = 0; i < m.lights.length; i++) {
            const L = m.lights[i];
            if (!L.lit && m.seqT > 0.5 + i * 0.55) {
              L.lit = true;
              L.light.intensity = 0.9;
              L.glow.material.opacity = 0.8;
              this.audio.ui();
            }
          }
          // 机械启动完成后才开舱盖、唤醒守望者
          if (!ruins.shaft.open && m.seqT > 4.2) {
            ruins.shaft.open = true;
            ruins.shaft.coreGlow.material.opacity = 0.35;
            const b = ruins.boss;
            b.active = true;
            b.intro = 3.0;
            b.group.visible = true;
            this.showEventBanner('守望者 · 苏醒', '核心室入口有什么东西睁开了眼。');
            this.toast('竖井开启 · 但下面有东西守着', 'bad');
            this.audio.alert();
            this.addShake(0.35);
          }
        }
        if (ruins.boss && ruins.boss.active && !ruins.boss.defeated) {
          this.updateRuinsBoss(dt, p);
        }
        if (ruins.barrier && ruins.barrier.open) {
          ruins.barrier.mat.opacity = Math.max(0, ruins.barrier.mat.opacity - dt * 0.5);
          ruins.barrier.ringMat.opacity = Math.max(0, ruins.barrier.ringMat.opacity - dt * 1.2);
          if (ruins.barrier.mat.opacity <= 0.01) ruins.barrier.mesh.visible = false;
        }
        if (ruins.shaft && ruins.shaft.open && !ruins.boss.defeated) {
          ruins.shaft.coreGlow.material.opacity = 0.28 + Math.sin(this.time * 1.8) * 0.1;
        }
        if (ruins.vault.open && ruins.vault.vGlow) {
          const cm = ruins.vault.crystal.userData.crystalMat;
          if (cm) cm.emissiveIntensity = 0.7 + Math.sin(this.time * 2.1) * 0.25;
          ruins.vault.vGlow.material.opacity = 0.35 + Math.sin(this.time * 1.6) * 0.12;
        }
        if (this.R.mode === 'dive' && this.R.divePos && !ruins.discovered) {
          const d = Math.hypot(this.R.divePos.x - ruins.x, this.R.divePos.z - ruins.z);
          if (d < 16) {
            ruins.discovered = true;
            if (!this.S.ruinsFound) {
              this.S.ruinsFound = true;
              this.showEventBanner('沉没的环廊', '门廊后面有光，像有人在等。');
              this.toast('发现深海遗迹 · 靠近石碑按 E 打捞', 'gold');
              this.addLog('你在一座半塌的穹顶下发现了环廊。石头上刻着和漂流日志相同的笔迹。', 'warn');
              this.audio.victory();
            }
          }
        }
      }
      for (const f of reef.fish) {
        f.angle += f.speed * dt;
        f.group.position.set(
          reef.x + Math.cos(f.angle) * f.radius,
          f.y + Math.sin(this.time * 0.7 + f.angle) * 0.3,
          reef.z + Math.sin(f.angle) * f.radius
        );
        f.group.rotation.y = -f.angle + (f.speed > 0 ? Math.PI / 2 : -Math.PI / 2);
        const tail = f.group.children[1];
        if (tail) tail.rotation.y = Math.sin(this.time * 8 + f.angle) * 0.4;
      }
      if (reef.kelp) {
        for (let i = 0; i < reef.kelp.length; i++) {
          const k = reef.kelp[i];
          k.mesh.rotation.z = Math.sin(this.time * 0.9 + k.phase) * k.amp;
          k.mesh.rotation.x = 0.06 + Math.cos(this.time * 0.7 + k.phase) * k.amp * 0.5;
        }
      }
      if (reef.causticMat) {
        reef.causticMat.map.offset.set(this.time * 0.012, this.time * 0.008);
        reef.causticMat.opacity = 0.20 + Math.sin(this.time * 0.8) * 0.06 + this.world.storm * 0.12;
      }
      for (const n of reef.nodes) {
        if (!n.depleted && n.glow) {
          n.glow.material.opacity = 0.34 + Math.sin(this.time * 1.6 + n.x) * 0.16;
          const s = 1.7 + Math.sin(this.time * 1.6 + n.x) * 0.28;
          n.glow.scale.set(s, s, 1);
        }
      }
      if (this.R.mode !== 'dive' && reef) {
        const d = Math.hypot(reef.x - this.S.raft.x, reef.z - this.S.raft.z);
        if (d > 180) {
          this.world.scene.remove(reef.group);
          this.R.reef = null;
        }
      }
    },

    seabedAt(r) {
      const t = clamp((r - 16) / 18, 0, 1);
      const s = t * t * (3 - 2 * t);
      return -10.7 - s * 16.2;
    },

    /* ================= 深海威胁 ================= */
    ensureDeepThreat() {
      if (this.R.deepThreat) return this.R.deepThreat;
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({
        color: 0x010508, transparent: true, opacity: 0, depthWrite: false
      });
      const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), mat);
      body.scale.set(2.4, 1.5, 7.5);
      g.add(body);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(1.2, 4.2, 4), mat);
      tail.rotation.x = Math.PI / 2;
      tail.position.z = -8.2;
      tail.scale.set(0.35, 1, 1);
      g.add(tail);
      [-1, 1].forEach(s => {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.7, 3.2, 3), mat);
        fin.position.set(s * 2.2, -0.3, 1.2);
        fin.rotation.z = s * 1.2;
        fin.scale.set(0.2, 1, 0.8);
        g.add(fin);
      });
      const eyeMat = new THREE.MeshBasicMaterial({
        color: 0xcfe9ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false
      });
      const eyes = [];
      [-1, 1].forEach(s => {
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), eyeMat);
        e.position.set(s * 1.1, 0.4, 5.6);
        g.add(e);
        eyes.push(e);
      });
      g.visible = false;
      this.world.scene.add(g);
      this.R.deepThreat = {
        group: g, mat, eyeMat, eyes, t: 0, active: false, attackCd: 7, opacity: 0
      };
      return this.R.deepThreat;
    },

    updateDeepThreat(dt) {
      const d = this.R.deepThreat;
      const diving = this.R.mode === 'dive' && this.R.divePos;
      if (!diving) {
        if (d && d.group.visible) {
          d.opacity = Math.max(0, d.opacity - dt * 0.8);
          d.mat.opacity = d.opacity * 0.62;
          d.eyeMat.opacity = d.opacity;
          if (d.opacity <= 0.01) { d.group.visible = false; d.active = false; }
        }
        return;
      }
      const depth = Math.max(0, -this.R.divePos.y);
      if (depth < 14) {
        if (d && d.group.visible) {
          d.opacity = Math.max(0, d.opacity - dt * 0.8);
          d.mat.opacity = d.opacity * 0.62;
          d.eyeMat.opacity = d.opacity;
          if (d.opacity <= 0.01) { d.group.visible = false; d.active = false; }
        }
        return;
      }
      const th = this.ensureDeepThreat();
      th.active = true;
      th.group.visible = true;
      th.t += dt;
      th.opacity = Math.min(1, th.opacity + dt * 0.35);
      const p = this.R.divePos;
      const ang = th.t * 0.16;
      const r = 10 + Math.sin(th.t * 0.27) * 3.2;
      th.group.position.set(p.x + Math.cos(ang) * r, Math.min(p.y - 5.2, -9), p.z + Math.sin(ang) * r);
      th.group.rotation.y = -ang + Math.PI / 2;
      th.group.rotation.z = Math.sin(th.t * 0.5) * 0.05;
      th.mat.opacity = th.opacity * (0.42 + this.world.fear * 0.22);
      th.eyeMat.opacity = th.opacity * (0.55 + Math.sin(th.t * 2.2) * 0.25);

      th.attackCd -= dt;
      const ru = this.R.ruins;
      const safe = ru && Math.hypot(p.x - ru.x, p.z - ru.z) < 12;
      if (depth > 19 && th.attackCd <= 0 && !safe) {
        th.attackCd = 9.5;
        this.S.stats.fear = 100;
        this.S.stats.hp = Math.max(0, this.S.stats.hp - 15);
        this.R.divePos.y = Math.min(-0.5, p.y + 3.4);
        this.addShake(1.0);
        this.damageFlash(0.5);
        this.audio.bite();
        this.toast('深海里有东西撞上了你 · 立刻上浮', 'bad');
      }
    },

    toggleDive() {
      if (this.R.mode === 'dive') {
        const d = Math.hypot(this.R.divePos.x - this.S.raft.x, this.R.divePos.z - this.S.raft.z);
        if (d < 11) {
          this.R.mode = 'raft';
          this.R.player.x = 0.3; this.R.player.z = 0.4;
          this.S.stats.ox = this.oxMax();
          this.world.setUnderwater(false);
          this.world.splashWater(0.95);
          this.audio.splash();
          this.toast('你爬回木筏', '');
        } else {
          this.toast('游回木筏附近才能上船', 'bad');
        }
        return;
      }
      if (this.R.mode === 'helm') this.R.mode = 'raft';
      if (this.R.mode !== 'raft') return;
      this.ensureReef();
      const eye = this.getEyePos();
      const dir = this.getAimDir();
      const start = new THREE.Vector3(
        this.S.raft.x + dir.x * 5.4,
        this.world.heightAt(this.S.raft.x, this.S.raft.z) - 1.7,
        this.S.raft.z + dir.z * 5.4
      );
      this.R.divePos = start;
      this.R.mode = 'dive';
      this.R.pitch = -0.34;
      this.S.stats.ox = this.oxMax();
      this.world.setUnderwater(true);
      this.world.splashWater(1.0);
      this.audio.splash();
      this.audio.alert();
      this.toast('潜入海中 · F 上浮 · 小心鲨鱼', 'gold');
      if (this.R.ruins && !this.R.ruins.discovered) {
        const dx = this.R.ruins.x - this.S.raft.x, dz = this.R.ruins.z - this.S.raft.z;
        const a = Math.atan2(dx, -dz);
        const dirs = ['北', '东北', '东', '东南', '南', '西南', '西', '西北'];
        const idx = ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8;
        this.toast('水下' + dirs[idx] + '方有规律的蓝光，不像珊瑚', 'gold');
      }
    },

    updateRuinsBoss(dt, p) {
      const ru = this.R.ruins, b = ru && ru.boss;
      if (!b || b.defeated) return;
      b.t += dt;
      if (b.intro > 0) b.intro -= dt;
      b.phase = b.hp <= b.maxHp * 0.5 ? 2 : 1;
      const th = ru.group.rotation.y, c = Math.cos(th), s = Math.sin(th);
      const ctr = { x: 3.6, y: -6.9, z: -10.6 };
      const R = b.phase === 2 ? 2.1 : 2.9;
      const ang = b.t * (b.phase === 2 ? 0.9 : 0.5);
      const px = ctr.x + Math.cos(ang) * R;
      const pz = ctr.z + Math.sin(ang) * R;
      const k = Math.min(1, dt * (b.phase === 2 ? 2.4 : 1.7));
      b.group.position.x += (px - b.group.position.x) * k;
      b.group.position.z += (pz - b.group.position.z) * k;
      b.group.position.y += ((ctr.y + Math.sin(b.t * 1.1) * 0.35) - b.group.position.y) * k;

      let plx = 0, ply = 0, plz = 0, hasP = false;
      if (p) {
        plx = (p.x - ru.x) * c - (p.z - ru.z) * s;
        plz = (p.x - ru.x) * s + (p.z - ru.z) * c;
        ply = p.y - ru.y; hasP = true;
        b.group.rotation.y = Math.atan2(-(plz - b.group.position.z), plx - b.group.position.x);
      }

      if (b.weakOpen) {
        b.weakT -= dt;
        if (b.weakT <= 0) {
          b.weakOpen = false;
          b.weakCd = b.phase === 2 ? 5.5 : 8;
          b.weakMat.emissiveIntensity = 0.2;
          b.weakGlow.material.opacity = 0;
        }
      } else {
        b.weakCd -= dt;
        if (b.weakCd <= 0) {
          b.weakOpen = true;
          b.weakT = b.phase === 2 ? 3.2 : 4.6;
          b.weakMat.emissiveIntensity = 1.8;
          this.toast('守望者甲壳张开 · 左键长矛刺向弱点', 'gold');
          this.audio.alert();
        }
      }
      if (b.weakOpen) {
        b.weakGlow.material.opacity = 0.7 + Math.sin(this.time * 10) * 0.25;
        b.weak.scale.setScalar(1.15 + Math.sin(this.time * 6) * 0.12);
      }
      if (hasP) {
        const dist = Math.hypot(plx - b.group.position.x, ply - b.group.position.y, plz - b.group.position.z);
        if (dist < 2.1) {
          b.hitCd -= dt;
          if (b.hitCd <= 0) {
            b.hitCd = 3.0;
            this.S.stats.hp -= 9;
            this.S.stats.fear = Math.min(100, this.S.stats.fear + 10);
            this.damageFlash(0.35);
            this.audio.bite();
            this.toast('守望者撞开了你', 'bad');
          }
        }
      }
    },

    hitRuinsBoss(dir, eye) {
      const ru = this.R.ruins, b = ru && ru.boss;
      if (!b || !b.active || b.defeated) return false;
      const wp = new THREE.Vector3();
      b.weak.getWorldPosition(wp);
      const to = wp.clone().sub(eye);
      const dist = to.length();
      if (dist > 18) return false;
      if (to.normalize().dot(dir) < 0.58) return false;
      if (!b.weakOpen) {
        this.toast('甲壳闭合 · 长矛被弹开了', 'bad');
        this.audio.hurt();
        return true;
      }
      const dmg = this.S.flags.copperSpear ? 46 : 30;
      b.hp -= dmg;
      b.weakOpen = false; b.weakT = 0; b.weakCd = b.phase === 2 ? 5.5 : 7.5;
      b.weakMat.emissiveIntensity = 0.2; b.weakGlow.material.opacity = 0;
      this.addShake(0.45);
      this.audio.bite();
      this.toast('长矛命中守望者弱点 -' + dmg, 'gold');
      if (b.hp <= 0) this.openCoreRoom();
      else if (b.hp <= b.maxHp * 0.5 && b.phase === 1) {
        b.phase = 2;
        this.showEventBanner('守望者 · 第二阶段', '它不再绕圈了。甲壳上的光变得更急。');
        this.audio.alert();
        this.addShake(0.5);
      }
      return true;
    },

    tryRuinsInteract() {
      const ru = this.R.ruins, p = this.R.divePos;
      if (!ru || !p) return false;
      const near = (x, y, z, r) => Math.hypot(p.x - x, p.y - y, p.z - z) < r;
      const gd = ru.gate;
      if (!gd.open && near(gd.x, gd.y, gd.z, 3.6)) {
        if ((this.S.res.relic || 0) < 1) { this.toast('闸门需要 1 块遗迹碎片', 'bad'); return true; }
        this.S.res.relic--;
        gd.open = true;
        this.renderResources();
        this.showEventBanner('环廊闸门 · 开启', '石头退开，里面的水比外面冷。');
        this.toast('消耗 1 块遗迹碎片，闸门开启', 'gold');
        this.audio.thunder(0.35);
        return true;
      }
      if (gd.open && !ru.valve.open && near(ru.valve.x, ru.valve.y, ru.valve.z, 2.9)) {
        ru.valve.open = true;
        ru.valve.mesh.rotation.z = Math.PI * 2;
        this.addShake(0.45);
        this.damageFlash(0.2);
        this.audio.thunder(0.5);
        this.toast('水压闸开启 · 内室的水在回涌', 'gold');
        this.showEventBanner('水压泄放', '门后的压力终于松开了。');
        return true;
      }
      if (ru.valve.open && !ru.vault.open) {
        for (const l of ru.lenses) {
          if (!l.on && near(l.x, l.y, l.z, 2.7)) {
            l.on = true;
            l.mat.emissive.setHex(0x6ff0d8);
            l.mat.emissiveIntensity = 1.1;
            l.halo.material.opacity = 0.85;
            if (l.lamp) l.lamp.intensity = 0.5;
            this.audio.collect();
            const on = ru.lenses.filter(x => x.on).length;
            this.toast('光路校准 ' + on + '/3', 'gold');
            if (on === 3) this.openRuinsVault();
            return true;
          }
        }
      }
      if (ru.vault.open && !ru.power.open) {
        for (const pn of ru.power.nodes) {
          if (!pn.on && near(pn.x, pn.y, pn.z, 2.6)) { this.activatePowerNode(pn); return true; }
        }
      }
      return false;
    },

    activatePowerNode(pn) {
      const ru = this.R.ruins, pw = ru.power;
      if (pw.timer <= 0) {
        pw.timer = pw.window;
        pw.active = 0;
        this.showEventBanner('动力联动 · 开始', '三处节点必须在 60 秒内全部点亮。');
        this.toast('联动计时 60 秒 · 点亮其余节点', 'bad');
        this.audio.alert();
      }
      if (pn.on) return;
      pn.on = true;
      pw.active++;
      pn.light.intensity = 0.7;
      pn.glowMat.opacity = 0.85;
      pn.coil.material.emissive.setHex(0x6ff0d8);
      pn.coil.material.emissiveIntensity = 1.3;
      this.audio.collect();
      this.addShake(0.15);
      if (pw.active >= 3) this.openRuinsShaft();
      else this.toast('动力节点 ' + pw.active + '/3 · 剩余 ' + Math.ceil(pw.timer) + 's', 'gold');
    },

    openRuinsShaft() {
      const ru = this.R.ruins, pw = ru.power;
      if (!ru || pw.open) return;
      pw.open = true;
      pw.timer = 0;
      ru.machinery.seqT = 0;
      this.showEventBanner('遗迹 · 启动', '三处动力同时接通，沉没的机械开始转动。');
      this.toast('遗迹启动中 · 涡轮、吊臂与照明依次上线', 'gold');
      this.addLog('三处节点一起亮起时，整座机库像吸了一口气。齿轮开始咬合，吊臂在黑暗里抬起头。', 'good');
      this.audio.thunder(0.45);
      this.addShake(0.5);
    },

    openCoreRoom() {
      const ru = this.R.ruins;
      const b = ru.boss;
      if (b.defeated) return;
      b.defeated = true;
      b.weakOpen = false;
      b.group.visible = false;
      ru.barrier.open = true;
      ru.shaft.node.depleted = false;
      this.R.reef.nodes.push(ru.shaft.node);
      ru.shaft.coreGlow.material.opacity = 0.85;
      this.showEventBanner('守望者 · 退去', '它沉回黑暗里，核心室的屏障像水一样散了。');
      this.toast('核心室开启 · 取下共鸣核心', 'gold');
      this.addLog('守望者退去前看了你一眼。它守了这里很久，久到忘了自己为什么守。', 'good');
      this.audio.victory();
      this.addShake(0.7);
      if (this.collectNote('n11')) this.toast('拾获刻痕记录 · 守望者', 'gold');
    },

    openRuinsVault() {
      const ru = this.R.ruins;
      if (!ru || ru.vault.open) return;
      ru.vault.open = true;
      ru.vault.crystal.visible = true;
      ru.vault.vGlow.material.opacity = 0.4;
      if (ru.vault.lamp) ru.vault.lamp.intensity = 0.8;
      ru.vault.node.depleted = false;
      this.R.reef.nodes.push(ru.vault.node);
      ru.guardianAwake = true;
      ru.eels.forEach(e => { e.group.visible = true; });
      if (ru.hangarDoor) ru.hangarDoor.open = true;
      this.showEventBanner('保险库 · 开启', '三道光落在一起，结晶开始呼吸，后面的门也退开了。');
      this.toast('深渊结晶出现 · 但有什么东西醒了', 'bad');
      this.addLog('光路亮起时，你听见舱壁后面有东西在游动。日志上从没提过它。', 'warn');
      this.audio.victory();
      this.addShake(0.3);
      if (this.collectNote('n10')) this.toast('拾获舱室记录 · 水压闸', 'gold');
    },

    harvestReefNode() {
      const reef = this.R.reef;
      if (!reef) return;
      const p = this.R.divePos;
      let best = null, bd = 1e9;
      for (const n of reef.nodes) {
        if (n.depleted) continue;
        const d = Math.hypot(p.x - n.x, p.y - n.y, p.z - n.z);
        if (d < 4.2 && d < bd) { bd = d; best = n; }
      }
      if (!best) { this.toast('附近没有可采集的礁石资源', ''); return; }
      const gives = best.core ? { abyss: 3, relic: 2, core: 1 } : ({
        coral: { coral: 2 },
        clay: { clay: 2 },
        copper: { copper: 2 },
        sulfur: { sulfur: 2 },
        seaweed: { seaweed: 2 },
        pearl: { pearl: 1 },
        obsidian: { obsidian: 2 },
        relic: { relic: 1 },
        abyss: { abyss: 2, relic: 1 }
      })[best.type];
      const names = [];
      for (const k in gives) {
        const got = this.addRes(k, gives[k], true);
        if (got > 0) names.push(D.RES[k].name + ' ×' + got);
      }
      best.depleted = true;
      best.group.visible = false;
      if (best.glow) best.glow.visible = false;
      this.audio.collect();
      this.toast('水下采集：' + names.join(' · '), 'gold');
      if (best.core) {
        this.S.rp += 5;
        this.addLog('共鸣核心在你怀里震动。它不是石头，更像一颗被拆下来的心脏。', 'good');
        this.showEventBanner('共鸣核心', '竖井底部的东西终于被你取了下来。');
      } else if (best.type === 'abyss') {
        this.S.rp += 3;
        this.addLog('你从弯顶最深处取下一簇深渊结晶。它在你手里一明一暗，像在数你的心跳。', 'good');
      } else if (best.type === 'relic') {
        this.S.rp += 2;
        if (this.collectNote('n9')) {
          this.showEventBanner('遗迹回响 · 环廊铭文', '笔迹与你的漂流日志一致。');
          this.addLog('石碑背面刻着一行新字：往南，别回头。和那张航海图一样。', 'warn');
        }
      }
      this.renderResources();
      this.checkObjectives();
    },

    /* ================= 进食 / 饮水 ================= */
    drinkWater() {
      if ((this.S.res.water || 0) < 1) { this.toast('没有淡水。先净化海水或收集雨水', 'bad'); return; }
      this.S.res.water--;
      this.S.stats.thirst = Math.min(100, this.S.stats.thirst + 30);
      this.S.drankWater = true;
      this.audio.drink();
      this.toast('喝下一份淡水', 'gold');
      this.renderResources();
      this.checkObjectives();
    },

    eatFood() {
      const st = this.S.stats;
      const order = ['driedFish', 'cookedFish', 'potato', 'coconut', 'fish', 'sharkMeat'];
      let pick = null;
      for (const k of order) if ((this.S.res[k] || 0) > 0) { pick = k; break; }
      if (!pick) { this.toast('没有食物。去钓鱼或采集椰子', 'bad'); return; }
      this.S.res[pick]--;
      let hunger = 15, hp = 0, thirst = 0;
      if (pick === 'driedFish') { hunger = 38; hp = 2; }
      else if (pick === 'cookedFish') { hunger = 34; hp = 3; }
      else if (pick === 'potato') hunger = 22;
      else if (pick === 'coconut') { hunger = 9; thirst = 8; }
      else if (pick === 'fish') { hunger = 14; hp = -6; }
      else if (pick === 'sharkMeat') { hunger = 18; hp = -10; }
      st.hunger = Math.min(100, st.hunger + hunger);
      st.thirst = Math.min(100, st.thirst + thirst);
      st.hp = clamp(st.hp + hp, 0, 100);
      this.audio.eat();
      this.toast('吃下 ' + D.RES[pick].name + (hp < 0 ? '（生食让你反胃）' : ''), hp < 0 ? 'bad' : 'gold');
      this.renderResources();
      if (st.hp <= 0) this.die('食物中毒');
    },

    useBandage() {
      if ((this.S.res.bandage || 0) < 1) { this.toast('没有绷带', 'bad'); return; }
      if (this.S.stats.hp >= 100) { this.toast('你没有受伤', ''); return; }
      this.S.res.bandage--;
      this.S.stats.hp = Math.min(100, this.S.stats.hp + 35);
      this.audio.eat();
      this.toast('包扎伤口 · 生命 +35', 'gold');
      this.renderResources();
    },

    /* ================= 信标 / 救援 ================= */
    activateBeacon(rt) {
      if (this.S.beaconActive) return;
      this.S.beaconActive = true;
      this.S.rescue = 45;
      rt.state.active = true;
      const w = this.S.weather;
      w.name = 'storm'; w.t = 60; w.stormed = true;
      this.world.setWeather('storm');
      this.showStormWarn('信号已发出', '在风暴中坚持 45 秒。');
      this.toast('求救信标启动！坚守 45 秒', 'gold');
      this.audio.alert();
      this.audio.victory();
      this.checkObjectives();
      const el = document.getElementById('modeTag');
      if (el) el.classList.remove('hidden');
    },

    updateRescue(dt) {
      if (!this.S.rescue || this.S.rescue <= 0) return;
      this.S.rescue -= dt;
      this.world.setWeather('storm');
      if (this.R.shark && this.R.shark.state === 'circle') this.R.shark.timer = Math.min(this.R.shark.timer, 7);
      const tag = document.getElementById('modeTag');
      if (tag) {
        tag.classList.remove('hidden');
        tag.textContent = '救援倒计时 ' + Math.ceil(this.S.rescue) + ' 秒';
        tag.style.color = '#ffb08a';
        tag.style.borderColor = 'rgba(255,140,90,.45)';
      }
      if (this.S.rescue <= 0) {
        this.S.rescue = 0;
        this.win();
      }
    },

    /* ================= 目标 ================= */
    checkObjectives() {
      const changed = [];
      for (const o of D.OBJECTIVES) {
        if (this.S.objDone[o.id]) continue;
        let ok = false;
        try { ok = !!o.check(this.S); } catch (e) { ok = false; }
        if (ok) {
          this.S.objDone[o.id] = true;
          changed.push(o);
        }
      }
      if (changed.length) {
        for (const o of changed) this.toast('目标完成 · ' + o.text, 'gold');
        this.audio.victory();
        this.renderObjectives();
      }
      if (D.STORY) this.checkStory();
    },

    /* ================= 二层甲板 ================= */
    toggleDeck() {
      if (this.R.mode !== 'raft') return;
      if (!this.R.onUpper) {
        let near = null;
        for (const kk in (this.S.raft.upper || {})) {
          const p = kk.split(',');
          const x = parseInt(p[0], 10) * 2, z = parseInt(p[1], 10) * 2;
          if (Math.hypot(this.R.player.x - x, this.R.player.z - z) < 2.2) { near = { x, z }; break; }
        }
        if (!near) { this.toast('附近没有二层甲板 · 先建造一层带梯子的甲板', ''); return; }
        this.R.player.x = near.x; this.R.player.z = near.z;
        this.R.onUpper = true;
        this.R.deckY = 2.30;
        this.audio.build();
        this.toast('你爬上二层甲板 · 按 Space 下去', 'gold');
      } else {
        this.R.onUpper = false;
        this.R.deckY = 0;
        this.audio.build();
        this.toast('你回到主甲板', '');
      }
    },

    /* ================= 建造 ================= */
    beginBuildSelection(id) {
      if (!this.S.flags.hammer) { this.toast('需要先制造建筑锤', 'bad'); return; }
      const def = D.STRUCTS[id];
      if (!def) return;
      if (this.S.tier < def.tier) { this.toast('科技时代不足：' + D.TIERS[def.tier].name, 'bad'); return; }
      if (this.R.mode !== 'raft' && this.R.mode !== 'helm') { this.toast('只能在木筏上建造', 'bad'); return; }
      if (id === 'deck' && this.R.onUpper) { this.toast('回到主甲板才能继续扩建二层', 'bad'); return; }
      this.closePanels();
      this.cancelBuild(true);
      this.R.buildSel = id;
      this.R.buildMode = true;
      this.R.buildUpper = this.R.onUpper && id !== 'deck';
      const size = def.size || [1, 1, 1];
      const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
      const mat = new THREE.MeshBasicMaterial({ color: 0x7fe6c0, wireframe: true, transparent: true, opacity: 0.75 });
      const ghost = new THREE.Mesh(geo, mat);
      ghost.position.y = size[1] / 2;
      this.raftGroup.add(ghost);
      this.R.ghost = ghost;
      this.toast('选择位置 · 左键放置 · 右键取消', 'gold');
      this.audio.ui();
      if (this.dom.canvas.requestPointerLock) this.dom.canvas.requestPointerLock();
    },

    updateBuildGhost() {
      if (!this.R.buildMode || !this.R.ghost) return;
      const def = D.STRUCTS[this.R.buildSel];
      if (!def) return;
      const cam = this.world.camera;
      const dir = this.getAimDir();
      if (Math.abs(dir.y) < 0.001) return;
      const upper = !!this.R.buildUpper;
      const planeY = this.raftGroup.position.y + (upper ? 2.30 : 0.02);
      const t = (planeY - cam.position.y) / dir.y;
      if (t < 0 || t > 30) { this.R.ghost.visible = false; this.R.ghostValid = false; return; }
      const point = cam.position.clone().add(dir.clone().multiplyScalar(t));
      const local = this.raftGroup.worldToLocal(point.clone());
      const gx = Math.round(local.x / 2), gz = Math.round(local.z / 2);
      const k = keyOf(gx, gz);
      const size = def.size || [1, 1, 1];
      this.R.ghost.visible = true;
      this.R.ghost.position.set(gx * 2, size[1] / 2 + 0.01 + (upper ? 2.30 : 0), gz * 2);

      let valid = true;
      if (this.R.buildSel === 'foundation') {
        if (this.S.raft.tiles[k]) valid = false;
        if (Math.abs(gx) > 14 || Math.abs(gz) > 14) valid = false;
        let neighbor = false;
        for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          if (this.S.raft.tiles[keyOf(gx + d[0], gz + d[1])]) neighbor = true;
        }
        if (!neighbor) valid = false;
      } else if (this.R.buildSel === 'deck') {
        if (!this.S.raft.tiles[k]) valid = false;
        if (this.S.raft.structures[k]) valid = false;
        if (this.S.raft.upper && this.S.raft.upper[k]) valid = false;
      } else if (upper) {
        if (!this.S.raft.tiles[k]) valid = false;
        if (!(this.S.raft.upper && this.S.raft.upper[k])) valid = false;
        if (this.S.raft.structuresU && this.S.raft.structuresU[k]) valid = false;
        if (this.hitsStructure(gx * 2, gz * 2)) valid = false;
      } else {
        if (!this.S.raft.tiles[k]) valid = false;
        if (this.S.raft.structures[k]) valid = false;
        if (this.hitsStructure(gx * 2, gz * 2)) valid = false;
      }
      if (!this.canPay(def.cost)) valid = false;
      this.R.ghostValid = valid;
      this.R.targetCell = { gx, gz, k };
      this.R.ghost.material.color.setHex(valid ? 0x7fe6c0 : 0xff5f4a);
    },

    placeBuild() {
      if (!this.R.buildMode || !this.R.targetCell) return;
      const def = D.STRUCTS[this.R.buildSel];
      if (!this.R.ghostValid) {
        this.toast('这里无法放置，或资源不足', 'bad');
        this.audio.hurt();
        return;
      }
      this.pay(def.cost);
      const { gx, gz, k } = this.R.targetCell;
      if (this.R.buildSel === 'foundation') {
        this.S.raft.tiles[k] = { hp: 120 };
        this.addTileMesh(gx, gz);
        this.buildRaftRim();
      } else if (this.R.buildSel === 'deck') {
        if (!this.S.raft.upper) this.S.raft.upper = {};
        this.S.raft.upper[k] = { hp: 120 };
        if (!this.upperGroup) {
          this.upperGroup = new THREE.Group();
          this.upperGroup.position.y = 2.30;
          this.raftGroup.add(this.upperGroup);
        }
        const platform = window.Models.makeStructure('deck');
        platform.position.set(gx * 2, 0, gz * 2);
        this.upperGroup.add(platform);
      } else if (this.R.buildUpper) {
        if (!this.S.raft.structuresU) this.S.raft.structuresU = {};
        this.S.raft.structuresU[k] = { id: this.R.buildSel };
        this.addStructureMesh(k, this.R.buildSel, true);
      } else {
        this.S.raft.structures[k] = { id: this.R.buildSel };
        this.addStructureMesh(k, this.R.buildSel);
      }
      this.audio.build();
      this.addShake(0.12);
      this.toast('建造完成 · ' + def.name, 'gold');
      this.renderResources();
      this.checkObjectives();
      if (!this.canPay(def.cost)) {
        this.cancelBuild();
        this.toast('资源用尽，退出建造模式', 'bad');
      }
    },

    cancelBuild(silent) {
      if (this.R.ghost) {
        this.raftGroup.remove(this.R.ghost);
        this.R.ghost.geometry.dispose();
        this.R.ghost = null;
      }
      this.R.buildMode = false;
      this.R.buildSel = null;
      this.R.buildUpper = false;
      this.R.targetCell = null;
      if (!silent) this.audio.ui();
    },

    craftRecipe(id) {
      const r = D.RECIPES.find(x => x.id === id);
      if (r) {
        if (this.S.tier < r.tier) { this.toast('需要科技时代：' + D.TIERS[r.tier].name, 'bad'); return; }
        if (r.unique && this.S.flags[r.flag]) { this.toast('已经拥有 ' + r.name, ''); return; }
        if (!this.canPay(r.cost)) { this.toast('材料不足', 'bad'); this.audio.hurt(); return; }
        this.pay(r.cost);
        if (r.give) for (const k in r.give) this.addRes(k, r.give[k]);
        if (r.flag) this.S.flags[r.flag] = true;
        this.S.craftCount[id] = (this.S.craftCount[id] || 0) + 1;
        this.audio.build();
        this.toast('制造完成 · ' + r.name, 'gold');
        this.renderCraft();
        this.renderResources();
        this.refreshHotbar();
        this.checkObjectives();
        return;
      }
      if (D.STRUCTS[id]) this.beginBuildSelection(id);
    }
  });

  function S_island_set(S, v) { S.islandSpawned = v; }
})();
