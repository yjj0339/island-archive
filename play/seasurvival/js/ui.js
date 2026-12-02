/* ============================================================
   海上生存 · 界面层：HUD / 面板 / 提示 / 标题 / 结算
   ============================================================ */
(function () {
  'use strict';
  const D = window.SEA_DATA;
  const U = window.SEA_UTIL;
  const clamp = U.clamp, keyOf = U.keyOf;

  const ICONS = {
    hp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z"/></svg>',
    hunger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 3v7a2 2 0 0 0 2 2v9M7 3v5M11 3v5M17 3c-1.5 1.5-2 4-2 6 0 2 1 2.6 2 3v9"/></svg>',
    thirst: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3s6 6.6 6 10.5A6 6 0 0 1 6 13.5C6 9.6 12 3 12 3z"/></svg>',
    temp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 8v7"/></svg>',
    stamina: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 2 5 14h5l-1 8 8-12h-5l1-8z"/></svg>',
    ox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="8"/><path d="M6 14c2-1.5 4 1.5 6 0s4-1.5 6 0"/></svg>',
    hook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 3v8a4 4 0 0 0 8 0v-2"/><path d="M12 11a4 4 0 0 1-4 4"/><circle cx="19" cy="7" r="1.4"/></svg>',
    spear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20 17 7"/><path d="m14 4 6 6M17 4l3 3"/><path d="m4 16 4 4"/></svg>',
    rod: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20 17 4"/><path d="M17 4c3 4 3 9 1 12"/><path d="M18 16v2a2 2 0 0 1-4 0"/></svg>',
    dive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 9c3-2 6 2 9 0s6 2 9 0"/><path d="M3 15c3-2 6 2 9 0s6 2 9 0"/><circle cx="12" cy="6" r="2.4"/></svg>',
    fear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2v2M12 20v2"/></svg>'
  };

  const VITALS = [
    { id: 'hp', name: '生命', color: 'linear-gradient(90deg,#a63a32,#ff6f5e,#ffb3a0)' },
    { id: 'hunger', name: '饥饿', color: 'linear-gradient(90deg,#7a5a2a,#e0b06a,#ffe0a8)' },
    { id: 'thirst', name: '口渴', color: 'linear-gradient(90deg,#1f5f74,#6fd3e6,#c8f6ff)' },
    { id: 'temp', name: '体温', color: 'linear-gradient(90deg,#3a7fb5,#7fe0dc,#e9c98b,#ff7a4c)' },
    { id: 'stamina', name: '体力', color: 'linear-gradient(90deg,#3f7a4a,#8fd48f,#d9f5c8)' },
    { id: 'fear', name: '恐惧', color: 'linear-gradient(90deg,#3a2b5e,#8f6fd0,#d8c2ff)' }
  ];

  Object.assign(window.SeaGame.prototype, {

    /* ================= 初始化界面 ================= */
    setupHUD() {
      const vw = document.getElementById('vitals');
      vw.innerHTML = VITALS.map(v =>
        `<div class="vital" id="v-${v.id}">
          <span class="v-ico" style="color:#cfe0df">${ICONS[v.id]}</span>
          <span class="v-bar"><i class="v-fill" style="background:${v.color};transform:scaleX(1)"></i></span>
          <span class="v-num">100</span>
        </div>`).join('') +
        `<div class="vital hidden" id="v-ox">
          <span class="v-ico" style="color:#8fdde6">${ICONS.ox}</span>
          <span class="v-bar"><i class="v-fill" style="background:linear-gradient(90deg,#1f6f7a,#63e0e6,#c9ffff);transform:scaleX(1)"></i></span>
          <span class="v-num">100</span>
        </div>`;

      this.buildCompass();
      this.buildHotbar();
      this.renderResources();
      this.renderObjectives();
      this.updateVitals();
      this.updateContinueBtn();
      this.updateClock();
      this.renderWeather();
    },

    buildCompass() {
      const strip = document.getElementById('compassStrip');
      if (!strip) return;
      let html = '';
      const names = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
      for (let deg = -360; deg <= 720; deg += 15) {
        const left = (deg + 360) * 3;
        const norm = ((deg % 360) + 360) % 360;
        if (names[norm] !== undefined) {
          html += `<span class="card" style="left:${left}px">${names[norm]}</span>`;
        } else {
          html += `<i style="left:${left}px"></i>`;
        }
      }
      strip.innerHTML = html;
      strip.style.width = '3240px';
    },

    buildHotbar() {
      const bar = document.getElementById('hotbar');
      if (!bar) return;
      const slots = [
        { key: '1', name: '钩索', icon: 'hook', tool: 'hook', need: null },
        { key: '2', name: '长矛', icon: 'spear', tool: 'spear', need: 'spear' },
        { key: '3', name: '鱼竿', icon: 'rod', tool: 'rod', need: 'rod' },
        { key: 'F', name: '潜水', icon: 'dive', tool: 'dive', need: null }
      ];
      bar.innerHTML = slots.map(s =>
        `<div class="slot" data-tool="${s.tool}" data-need="${s.need || ''}">
          <span class="skey">${s.key}</span>
          <span class="sico">${ICONS[s.icon]}</span>
          <span class="sname">${s.name}</span>
        </div>`).join('');
    },

    refreshHotbar() {
      const bar = document.getElementById('hotbar');
      if (!bar) return;
      bar.querySelectorAll('.slot').forEach(el => {
        const need = el.getAttribute('data-need');
        const tool = el.getAttribute('data-tool');
        const unlocked = !need || this.S.flags[need];
        el.classList.toggle('locked', !unlocked);
        el.classList.toggle('active', tool === this.R.tool && tool !== 'dive');
        if (tool === 'dive') el.classList.toggle('active', this.R.mode === 'dive');
      });
    },

    /* ================= 数值刷新 ================= */
    updateVitals() {
      const st = this.S.stats;
      const vals = {
        hp: st.hp, hunger: st.hunger, thirst: st.thirst,
        temp: st.temp, stamina: st.stamina, ox: st.ox, fear: st.fear || 0
      };
      for (const id in vals) {
        const el = document.getElementById('v-' + id);
        if (!el) continue;
        if (id === 'ox') el.classList.toggle('hidden', this.R.mode !== 'dive');
        const fill = el.querySelector('.v-fill');
        const num = el.querySelector('.v-num');
        const max = id === 'ox' ? this.oxMax() : 100;
        const pct = clamp(vals[id] / max, 0, 1);
        if (fill) fill.style.transform = 'scaleX(' + pct + ')';
        if (num) num.textContent = Math.ceil(vals[id]);
        const low = (id === 'hp' && vals.hp < 30) || (id === 'hunger' && vals.hunger < 20) ||
          (id === 'thirst' && vals.thirst < 20) || (id === 'temp' && vals.temp < 28) ||
          (id === 'stamina' && vals.stamina < 15) || (id === 'ox' && vals.ox < 25) ||
          (id === 'fear' && vals.fear > 74);
        el.classList.toggle('low', low);
      }
      const lowHp = st.hp < 38 ? (1 - st.hp / 38) * 0.9 : 0;
      const lowV = document.getElementById('vignetteLow');
      if (lowV) lowV.style.opacity = lowHp;
    },

    updateClock() {
      const tod = this.S.tod;
      const hh = Math.floor(tod), mm = Math.floor((tod - hh) * 60);
      const clock = document.getElementById('clock');
      if (clock) clock.textContent = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
      const dayEl = document.getElementById('dayNum');
      if (dayEl) dayEl.textContent = '第 ' + this.S.day + ' 天';
      const phase = document.getElementById('dayPhase');
      if (phase) phase.textContent = this.phaseName();

      const season = D.SEASONS[this.S.seasonIndex % D.SEASONS.length];
      const sName = document.getElementById('seasonName');
      if (sName) sName.textContent = season.name;
      const arrow = document.getElementById('windArrow');
      if (arrow) {
        arrow.style.transform = 'rotate(' + (this.world.windAngle * 180 / Math.PI + 180) + 'deg)';
        arrow.style.opacity = 0.35 + this.world.windStrength * 0.65;
      }
      const wv = document.getElementById('windVal');
      if (wv) wv.textContent = '风 ' + (this.world.windStrength * 10).toFixed(1);
    },

    renderWeather() {
      const w = this.S.weather.name;
      const map = { clear: ['晴', 'clear'], cloudy: ['多云', 'cloudy'], rain: ['降雨', 'rain'], storm: ['风暴', 'storm'] };
      const info = map[w] || map.clear;
      const name = document.getElementById('wName');
      const ico = document.getElementById('wIco');
      if (name) name.textContent = info[0];
      if (ico) {
        ico.className = 'w-ico ' + info[1];
      }
      const ww = this.S.weather;
      const row = document.getElementById('warnRow');
      if (row) {
        const warning = (ww.warn || 0) > 0;
        const storming = w === 'storm';
        if (warning || storming) {
          row.classList.remove('hidden');
          const drop = warning ? (1 - ww.warn / (ww.warnMax || 55)) * 24 : 14;
          const pressure = Math.round(1013 - drop - (this.world.storm || 0) * 6);
          const pv = document.getElementById('baroVal');
          if (pv) pv.textContent = '气压 ' + pressure;
          const eta = document.getElementById('warnEta');
          if (eta) eta.textContent = warning ? '风暴 ' + Math.ceil(ww.warn) + 's' : '风暴中';
        } else {
          row.classList.add('hidden');
        }
        const pb = document.getElementById('prepBox');
        if (pb) {
          const show = warning || storming;
          pb.classList.toggle('hidden', !show);
          if (show) {
            const pp = this.S.prep || {};
            pb.querySelectorAll('.prep-i').forEach(it => it.classList.toggle('done', !!pp[it.dataset.k]));
            const ps = document.getElementById('prepScore');
            if (ps) ps.textContent = this.prepCount() + '/4';
          }
        }
      }
    },

    renderResources() {
      const wrap = document.getElementById('resourceStrip');
      if (!wrap) return;
      const sig = D.RES_ORDER.map(k => (this.S.res[k] || 0)).join(',');
      if (this._resSig === sig) return;
      this._resSig = sig;
      let html = '';
      let any = false;
      for (const k of D.RES_ORDER) {
        const n = this.S.res[k] || 0;
        if (n <= 0) continue;
        any = true;
        html += `<div class="res"><span class="dot" style="background:${D.RES[k].color}"></span>${D.RES[k].name}<b>${n}</b></div>`;
      }
      if (!any) html = '<div class="res" style="opacity:.55"><span class="dot"></span>背包空空如也</div>';
      wrap.innerHTML = html;
    },

    renderObjectives() {
      const list = document.getElementById('objList');
      if (!list) return;
      const done = [], todo = [];
      for (const o of D.OBJECTIVES) {
        if (this.S.objDone[o.id]) done.push(o); else todo.push(o);
      }
      const show = todo.slice(0, 4).concat(done.slice(-1));
      list.innerHTML = show.map(o =>
        `<li class="${this.S.objDone[o.id] ? 'done' : ''}">${o.text}</li>`).join('');
    },

    updateCompass() {
      const strip = document.getElementById('compassStrip');
      if (!strip) return;
      let deg = ((-this.R.yaw * 180 / Math.PI) % 360 + 360) % 360;
      const shift = 260 - (1080 + deg * 3);
      strip.style.transform = 'translateX(' + shift + 'px)';

      const degEl = document.getElementById('compassDeg');
      if (degEl) {
        const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const idx = Math.round(deg / 45) % 8;
        degEl.textContent = dirs[idx] + ' · ' + String(Math.round(deg)).padStart(3, '0') + '°';
      }

      const mark = document.getElementById('islandMark');
      if (mark && this.R.island) {
        const dx = this.R.island.x - this.S.raft.x;
        const dz = this.R.island.z - this.S.raft.z;
        let bearing = Math.atan2(dx, -dz) * 180 / Math.PI;
        bearing = ((bearing % 360) + 360) % 360;
        let diff = bearing - deg;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        const dist = Math.round(Math.hypot(dx, dz));
        if (Math.abs(diff) < 80) {
          mark.classList.remove('hidden');
          mark.style.left = 'calc(50% + ' + (diff * 2.6) + 'px)';
          mark.innerHTML = '<span>▲</span> 陆地 ' + dist + 'm';
        } else {
          mark.classList.add('hidden');
        }
      } else {
        mark && mark.classList.add('hidden');
      }
    },

    /* ================= 每帧 UI ================= */
    updateUI(dt) {
      const w = this.world;
      // 环境遮罩
      const flashEl = document.getElementById('flashTint');
      if (flashEl) flashEl.style.opacity = (w.flash * 0.85).toFixed(2);
      if (this.R.damage > 0) this.R.damage = Math.max(0, this.R.damage - dt * 1.35);
      const dmg = document.getElementById('damageTint');
      if (dmg) dmg.style.opacity = (this.R.damage || 0).toFixed(2);
      document.body.classList.toggle('storm', w.storm > 0.55);
      document.body.classList.toggle('lowfear', (this.S.stats.fear || 0) > 74);

      this.updateBuildGhost();
      this.updateInteractionPrompt();

      this.R.uiT += dt;
      if (this.R.uiT < 0.12) return;
      this.R.uiT = 0;
      this.updateVitals();
      this.updateClock();
      this.updateCompass();
      this.renderWeather();
      this.refreshHotbar();
      this.renderResources();

      // 状态标签
      const tag = document.getElementById('modeTag');
      if (this.S.rescue > 0) {
        tag.classList.remove('hidden');
        tag.style.color = '#ffb08a';
        tag.style.borderColor = 'rgba(255,140,90,.45)';
        tag.textContent = '救援倒计时 ' + Math.ceil(this.S.rescue) + ' 秒';
      } else if (this.R.mode === 'dive') {
        tag.classList.remove('hidden');
        const depth = this.R.divePos ? Math.max(0, -this.R.divePos.y) : 0;
        const pressure = Math.max(0, depth - 12);
        tag.style.color = pressure > 0 ? '#ffb08a' : '';
        tag.style.borderColor = pressure > 0 ? 'rgba(255,140,90,.45)' : '';
        const pw = this.R.ruins && this.R.ruins.power;
        const link = pw && !pw.open && pw.timer > 0
          ? ' · 联动 ' + pw.active + '/3 · ' + Math.ceil(pw.timer) + 's' : '';
        tag.textContent = '潜航 · 深度 ' + depth.toFixed(1) + 'm · 氧气 ' +
          Math.ceil(this.S.stats.ox) + ' / ' + this.oxMax() +
          (pressure > 0 ? ' · 水压 +' + (pressure * 0.1).toFixed(1) + 'bar' : ' · 安全深度') + link;
      } else if (this.R.mode === 'helm') {
        tag.classList.remove('hidden');
        tag.style.color = '';
        tag.style.borderColor = '';
        tag.textContent = '掌舵 · ← → 转舵 · R ' + (this.S.raft.sail ? '收帆' : '升帆');
      } else if (this.R.mode === 'island') {
        tag.classList.remove('hidden');
        tag.style.color = '';
        tag.style.borderColor = '';
        tag.textContent = '岛屿探索 · 按 E 采集';
      } else if (this.S.raft.sail) {
        tag.classList.remove('hidden');
        tag.style.color = '';
        tag.style.borderColor = '';
        tag.textContent = '航行中 · 帆已升起';
      } else {
        tag.classList.add('hidden');
      }

      // 守望者血条
      const boss = this.R.ruins && this.R.ruins.boss;
      const bb = document.getElementById('bossBar');
      if (bb) {
        if (boss && boss.active && !boss.defeated) {
          bb.classList.remove('hidden');
          bb.classList.toggle('phase2', boss.phase === 2);
          bb.classList.toggle('weak', !!boss.weakOpen);
          const fill = document.getElementById('bossFill');
          if (fill) fill.style.width = Math.max(0, boss.hp / boss.maxHp * 100) + '%';
          const bs = document.getElementById('bossState');
          if (bs) bs.textContent = boss.weakOpen ? '弱点暴露 · 左键长矛'
            : (boss.phase === 2 ? '甲壳硬化 · 等待张开' : '甲壳闭合 · 等待张开');
        } else {
          bb.classList.add('hidden');
        }
      }

      // 警告
      const st = this.S.stats;
      const warn = document.getElementById('warn');
      let wt = '';
      const depthNow = (this.R.mode === 'dive' && this.R.divePos) ? -this.R.divePos.y : 0;
      if (this.R.mode === 'dive' && depthNow > 19) wt = '水压致命 · 按 Space 上浮';
      else if (this.R.mode === 'dive' && depthNow > 12) wt = '水压升高 · 深度 ' + depthNow.toFixed(1) + 'm';
      else if (this.R.mode === 'dive' && st.ox < 30) wt = '氧气不足，按 F 上浮';
      else if (st.thirst < 18) wt = '严重脱水 · 按 V 饮水';
      else if (st.hunger < 16) wt = '饥饿 · 按 G 进食';
      else if (st.temp < 26) wt = '体温过低 · 靠近火源';
      else if (st.fear > 82) wt = '恐惧失控 · 靠近灯火或回到甲板';
      else if (st.hp < 26) wt = '生命垂危 · 按 H 使用绷带';
      else if (this.R.nearEdge && this.R.mode === 'raft' && !this.R.onUpper) wt = '前方是海 · 小心脚下';
      if (wt) { warn.textContent = wt; warn.classList.add('on'); }
      else warn.classList.remove('on');

      this.updateContinueBtn();
    },

    updateAudio(dt) {
      const night = 1 - this.world.dayFactor;
      this.audio.setEnvironment(
        this.world.storm,
        this.R.mode === 'dive',
        night,
        this.S.stats.hp / 100,
        this.S.raft.sail ? 1 : 0,
        (this.S.stats.fear || 0) / 100
      );
      this.audio.update(dt);
    },

    /* ================= 交互提示 ================= */
    structureLabel(rt) {
      const s = rt.state;
      switch (rt.id) {
        case 'purifier':
          return s.mode === 'done' ? '收集 4 份淡水' : s.mode === 'brew' ? '蒸馏中 ' + Math.ceil(90 - s.timer) + 's' : '点燃净水器（1 木头）';
        case 'grill':
          return s.mode === 'done' ? '取出烤鱼' : s.mode === 'cook' ? '烘烤中 ' + Math.ceil(35 - s.timer) + 's' : '烤鱼（1 生鱼 + 1 木头）';
        case 'collector':
          return s.water > 0 ? '收集 ' + s.water + ' 份雨水' : '等待下雨';
        case 'research':
          return s.cooldown > 0 ? '分析冷却中' : '分析样本（+1 研究点）';
        case 'plant':
          return s.mode === 'done' ? '收获土豆' : s.mode === 'grow' ? '生长中 ' + Math.ceil(90 - s.timer) + 's' : '种下种子';
        case 'furnace':
          return s.mode === 'done' ? '取出铜锭' : s.mode === 'smelt' ? '冶炼中 ' + Math.ceil(25 - s.timer) + 's' : '冶炼铜锭';
        case 'solarStill':
          return s.water > 0 ? '收集 ' + s.water + ' 份蒸馏淡水' : '太阳能蒸馏中';
        case 'driftNet':
          return s.out > 0 ? '收取 ' + s.out + ' 条鱼' : '起网（' + Math.max(0, Math.ceil(55 - s.timer)) + 's）';
        case 'dryingRack':
          return s.mode === 'done' ? '收下鱼干' : s.mode === 'dry' ? '风干中 ' + Math.ceil(45 - s.timer) + 's' : '晾晒生鱼';
        case 'lanternPost': return '风灯';
        case 'deck': return '二层甲板';
        case 'bed': return this.isNight() ? '睡到天亮' : '夜晚才能入睡';
        case 'bait': return s.used ? '诱饵已用' : '投放诱饵';
        case 'helm': return this.R.mode === 'helm' ? '离开舵轮' : '掌舵';
        case 'sail': return this.S.raft.sail ? '收帆' : '升帆';
        case 'beacon': return this.S.beaconActive ? '信标已启动' : '启动求救信标';
        default: return '互动';
      }
    },

    updateInteractionPrompt() {
      const el = document.getElementById('prompt');
      const cross = document.getElementById('crosshair');
      if (!el) return;
      let html = '';
      let hot = false;

      if (this.R.buildMode) {
        const def = D.STRUCTS[this.R.buildSel];
        html = '<b>左键</b> 放置 ' + (def ? def.name : '') + '<small>右键取消 · B 退出建造</small>';
        hot = true;
      } else if (this.R.mode === 'dive') {
        const reef = this.R.reef;
        if (this.R.ruins && this.R.ruins.prompt) {
          html = '<b>E</b> ' + this.R.ruins.prompt;
          hot = true;
          el.innerHTML = html;
          el.classList.toggle('hot', hot);
          return;
        }
        let best = null, bd = 4.2;
        if (reef && this.R.divePos) {
          for (const n of reef.nodes) {
            if (n.depleted) continue;
            const d = Math.hypot(this.R.divePos.x - n.x, this.R.divePos.y - n.y, this.R.divePos.z - n.z);
            if (d < bd) { bd = d; best = n; }
          }
        }
        if (best) {
          const labels = {
            coral: '采集珊瑚', clay: '采集黏土', copper: '开采铜矿', sulfur: '采集硫磺', seaweed: '收割海藻',
            pearl: '撬开巨蚌', obsidian: '敲取黑曜石', relic: '打捞遗迹石碑', abyss: '取下深渊结晶'
          };
          html = '<b>E</b> ' + (best.core ? '取下共鸣核心' : (labels[best.type] || '采集'));
          hot = true;
        } else {
          html = '<b>F</b> 靠近木筏后上浮<small>氧气 ' + Math.ceil(this.S.stats.ox) + 's</small>';
        }
      } else if (this.R.mode === 'island') {
        const p = this.R.worldPlayer;
        if (this.R.returnPoint && Math.hypot(p.x - this.R.returnPoint.x, p.z - this.R.returnPoint.z) < 9) {
          html = '<b>E</b> 返回木筏';
          hot = true;
        } else {
          let best = null, bd = 3.4;
          for (const n of this.R.island.nodes) {
            if (n.depleted) continue;
            const d = Math.hypot(p.x - n.x, p.z - n.z);
            if (d < bd) { bd = d; best = n; }
          }
          if (best) {
            const labels = { palm: '采集棕榈树', crate: '搜刮木箱', rock: '敲碎石块', copper: '开采铜矿', sulfur: '采集硫磺', pond: '取淡水' };
            html = '<b>E</b> ' + (labels[best.type] || '采集');
            hot = true;
          }
        }
      } else if (this.R.mode === 'helm') {
        html = '<b>E</b> 离开舵轮<small>← → 转舵 · R 升帆 / 收帆</small>';
        hot = true;
      } else if (this.R.mode === 'raft') {
        if (this.R.island) {
          const d = Math.hypot(this.S.raft.x - this.R.island.x, this.S.raft.z - this.R.island.z);
          if (d < 34) {
            html = '<b>E</b> 登上岛屿<small>距离 ' + Math.round(d) + 'm · 岛上可能有淡水与矿脉</small>';
            hot = true;
          }
        }
        if (!html) {
          const gx = Math.round(this.R.player.x / 2), gz = Math.round(this.R.player.z / 2);
          const k = keyOf(gx, gz);
          if (this.R.onUpper) {
            html = '<b>Space</b> 下到主甲板<small>上层可继续放置建筑</small>';
            hot = true;
          } else if (this.S.raft.upper && this.S.raft.upper[k]) {
            html = '<b>Space</b> 爬上二层甲板';
            hot = true;
          }
        }
        if (!html) {
          const st = this.getNearestStructure();
          if (st) {
            html = '<b>E</b> ' + this.structureLabel(st.rt);
            hot = true;
          }
        }
        if (!html) {
          const dk = this.nearestDamagedTile();
          if (dk) {
            html = '<b>E</b> 修补地板（2 木头）<small>耐久 ' + Math.ceil(this.S.raft.tiles[dk].hp) + ' / 120</small>';
            hot = true;
          }
        }
        if (!html && this.R.fishing) {
          if (this.R.fishing.phase === 'wait') html = '等待鱼咬钩…<small>保持耐心</small>';
          else if (this.R.fishing.phase === 'bite') { html = '<b>左键</b> 收线！'; hot = true; }
        }
        if (!html && this.R.tool === 'hook' && this.hasHookTarget()) {
          html = '<b>左键</b> 抛出钩索'; hot = true;
        }
        if (!html && this.R.nearEdge && !this.R.onUpper) {
          html = '<b>F</b> 跳入海中潜水';
          hot = true;
        }
      }

      el.innerHTML = html;
      el.classList.toggle('on', !!html);
      if (cross) {
        cross.classList.toggle('hot', hot);
        cross.classList.toggle('hide', this.R.buildMode ? false : false);
      }
    },

    hasHookTarget() {
      const eye = this.getEyePos();
      const dir = this.getAimDir();
      for (const d of this.R.debris) {
        if (d.caught) continue;
        const v = new THREE.Vector3(d.x - eye.x, 0, d.z - eye.z);
        const dist = v.length();
        if (dist > 38) continue;
        v.normalize();
        if (v.dot(new THREE.Vector3(dir.x, 0, dir.z).normalize()) > 0.88) return true;
      }
      return false;
    },

    /* ================= 漂流日志 ================= */
    openJournal() {
      if (!this.S.started) return;
      this._suppressPause = true;
      this.dom.pause.classList.add('hidden');
      this.dom.build.classList.add('hidden');
      this.dom.craft.classList.add('hidden');
      this.dom.help.classList.add('hidden');
      this.dom.journal.classList.remove('hidden');
      this.renderJournal();
      this.audio.ui();
      document.exitPointerLock && document.exitPointerLock();
      setTimeout(() => { this._suppressPause = false; }, 350);
    },

    renderJournal() {
      const body = document.getElementById('journalBody');
      if (!body) return;
      const done = this.S.storyIndex || 0;
      let chapterHtml = '';
      for (let i = 0; i < D.STORY.length; i++) {
        const s = D.STORY[i];
        if (i < done) {
          chapterHtml += `<article class="jcard">
            <h5>${s.title}</h5>
            <div class="jsub">${s.sub}</div>
            <p>${s.text}</p>
          </article>`;
        } else if (i === done) {
          chapterHtml += `<article class="jcard next">
            <h5>${s.title}</h5>
            <div class="jsub">尚未发生 · 第 ${s.day} 天</div>
            <p>海面还没有把这一页交给你。</p>
          </article>`;
        }
      }
      const notes = D.NOTES.map(n => {
        const got = (this.S.notes || []).indexOf(n.id) >= 0;
        if (!got) {
          return `<div class="jnote locked"><h6>未拾获的纸页</h6><p>从漂流物或岛屿木箱里也许能找到。</p></div>`;
        }
        return `<div class="jnote"><h6>${n.title}</h6><p>${n.text}</p></div>`;
      }).join('');
      body.innerHTML = `<div class="jsec">主线</div>${chapterHtml}
        <div class="jsec">拾获的纸页 · ${(this.S.notes || []).length} / ${D.NOTES.length}</div>
        <div class="jnotes">${notes}</div>`;
    },

    showDayBanner(day, phase) {
      const el = document.getElementById('dayBanner');
      if (!el) return;
      el.querySelector('b').textContent = '第 ' + day + ' 天';
      el.querySelector('span').textContent = phase || '';
      el.classList.add('on');
      clearTimeout(this._dayBannerT);
      this._dayBannerT = setTimeout(() => el.classList.remove('on'), 4200);
    },

    showEventBanner(title, sub) {
      const now = performance.now();
      if (now < (this._bannerUntil || 0)) {
        this._bannerQueue = this._bannerQueue || [];
        this._bannerQueue.push({ title, sub });
        if (this._bannerQueue.length > 3) this._bannerQueue.shift();
        return;
      }
      this._bannerNow(title, sub);
    },

    _bannerNow(title, sub) {
      const el = document.getElementById('eventBanner');
      if (!el) return;
      el.querySelector('b').textContent = title || '';
      el.querySelector('span').textContent = sub || '';
      el.classList.add('on');
      this._bannerUntil = performance.now() + 6000;
      clearTimeout(this._eventBannerT);
      this._eventBannerT = setTimeout(() => {
        el.classList.remove('on');
        this._bannerUntil = 0;
        const q = this._bannerQueue && this._bannerQueue.shift();
        if (q) setTimeout(() => this._bannerNow(q.title, q.sub), 420);
      }, 6000);
    },

    /* ================= 面板 ================= */
    openCraft() {
      if (!this.S.started) return;
      this._suppressPause = true;
      this.dom.pause.classList.add('hidden');
      this.dom.build.classList.add('hidden');
      this.dom.help.classList.add('hidden');
      this.dom.journal.classList.add('hidden');
      this.dom.craft.classList.remove('hidden');
      this.renderCraft();
      this.audio.ui();
      document.exitPointerLock && document.exitPointerLock();
      setTimeout(() => { this._suppressPause = false; }, 350);
    },

    openBuild() {
      if (!this.S.flags.hammer) { this.toast('先制造一把建筑锤', 'bad'); return; }
      this._suppressPause = true;
      this.dom.pause.classList.add('hidden');
      this.dom.craft.classList.add('hidden');
      this.dom.help.classList.add('hidden');
      this.dom.journal.classList.add('hidden');
      this.dom.build.classList.remove('hidden');
      this.renderBuild();
      this.audio.ui();
      document.exitPointerLock && document.exitPointerLock();
      setTimeout(() => { this._suppressPause = false; }, 350);
    },

    openPause() {
      if (!this.S.started || this.S.dead) return;
      this._suppressPause = true;
      this.dom.craft.classList.add('hidden');
      this.dom.build.classList.add('hidden');
      this.dom.help.classList.add('hidden');
      this.dom.journal.classList.add('hidden');
      this.dom.pause.classList.remove('hidden');
      document.exitPointerLock && document.exitPointerLock();
      setTimeout(() => { this._suppressPause = false; }, 350);
    },

    closePanels() {
      this.dom.craft.classList.add('hidden');
      this.dom.build.classList.add('hidden');
      this.dom.help.classList.add('hidden');
      this.dom.journal.classList.add('hidden');
      this.dom.pause.classList.add('hidden');
      if (this.S.started && !this.S.dead) {
        this._suppressPause = true;
        const c = this.dom.canvas;
        if (c.requestPointerLock) c.requestPointerLock();
        setTimeout(() => { this._suppressPause = false; }, 500);
      }
    },

    renderCraft() {
      const tabs = [
        { id: 'survival', name: '生存' },
        { id: 'tools', name: '工具' },
        { id: 'build', name: '建造' },
        { id: 'tech', name: '科技' }
      ];
      if (!this.craftTab) this.craftTab = 'survival';
      const nav = document.getElementById('craftTabs');
      nav.innerHTML = tabs.map(t => `<button class="ctab ${this.craftTab === t.id ? 'on' : ''}" data-tab="${t.id}">${t.name}</button>`).join('');
      nav.querySelectorAll('.ctab').forEach(b => {
        b.onclick = () => { this.craftTab = b.getAttribute('data-tab'); this.renderCraft(); this.audio.ui(); };
      });
      const rp = document.getElementById('rpVal');
      const tier = document.getElementById('tierVal');
      if (rp) rp.textContent = this.S.rp;
      if (tier) tier.textContent = 'T' + this.S.tier + ' ' + D.TIERS[this.S.tier].name;

      const grid = document.getElementById('craftGrid');
      if (this.craftTab === 'tech') {
        grid.innerHTML = this.techHtml();
        return;
      }

      let items;
      if (this.craftTab === 'build') {
        items = Object.keys(D.STRUCTS).map(id => {
          const s = D.STRUCTS[id];
          return { id, name: s.name, desc: s.desc, cost: s.cost, tier: s.tier, structure: true };
        });
      } else {
        items = D.RECIPES.filter(r => r.cat === this.craftTab).map(r => ({ ...r, structure: false }));
      }
      grid.innerHTML = items.map(it => this.recipeCard(it)).join('');
      grid.querySelectorAll('.recipe').forEach(el => {
        el.onclick = () => {
          if (el.classList.contains('locked')) { this.toast('尚未解锁', 'bad'); return; }
          const id = el.getAttribute('data-id');
          if (el.getAttribute('data-struct') === '1') this.beginBuildSelection(id);
          else this.craftRecipe(id);
        };
      });
    },

    recipeCard(it) {
      const tierOk = this.S.tier >= it.tier;
      const owned = !it.structure && it.unique && this.S.flags[it.flag];
      const afford = this.canPay(it.cost);
      const locked = !tierOk || owned;
      const cls = 'recipe' + (locked ? ' locked' : (afford ? '' : ' cant')) + (it.tier >= 2 ? ' t2' : '') + (it.tier >= 3 ? ' t3' : '');
      let costHtml = '';
      for (const k in it.cost) {
        const need = it.cost[k], have = this.S.res[k] || 0;
        costHtml += `<span class="${have >= need ? 'got' : 'no'}">${D.RES[k].name} ${have}/${need}</span>`;
      }
      let badge = '';
      if (owned) badge = '<div class="rbuilt">已拥有</div>';
      else if (!tierOk) badge = '<div class="rlock">需要时代 · ' + D.TIERS[it.tier].name + '</div>';
      else if (it.structure) badge = '<div class="rbuilt">点击进入放置</div>';
      return `<div class="${cls}" data-id="${it.id}" data-struct="${it.structure ? 1 : 0}">
        <span class="rbadge"></span>
        <span class="rtier">T${it.tier}</span>
        <h5>${it.name}</h5>
        <div class="rdesc">${it.desc}</div>
        <div class="rcost">${costHtml}</div>
        ${badge}
      </div>`;
    },

    techHtml() {
      const tier = this.S.tier;
      let ladder = D.TIERS.map((t, i) => {
        const state = i < tier ? '已解锁' : i === tier ? '当前' : '需 ' + t.need + ' 研究点';
        return `<div class="recipe ${i > tier ? 'locked' : ''}" style="cursor:default">
          <span class="rbadge" style="background:${i <= tier ? '#e9c98b' : '#3a4a4a'}"></span>
          <h5>T${i} · ${t.name}</h5>
          <div class="rdesc">${state}</div>
          <div class="rcost"><span class="${i <= tier ? 'got' : ''}">门槛 ${t.need} 研究点</span></div>
        </div>`;
      }).join('');
      const disc = Object.keys(this.S.discovered).length;
      return `<div class="recipe" style="grid-column:1/-1;cursor:default">
          <h5>研究路径</h5>
          <div class="rdesc">首次打捞到一种新资源会获得 1 点研究点。在研究台上分析 2 份珊瑚 / 铜矿 / 硫磺，可再获得 1 点。研究点提升科技时代，解锁更深的建造与工具。</div>
          <div class="rcost"><span class="got">已发现资源 ${disc} / ${Object.keys(D.RES).length}</span><span class="got">研究点 ${this.S.rp}</span></div>
        </div>` + ladder;
    },

    renderBuild() {
      const grid = document.getElementById('buildGrid');
      if (!grid) return;
      const ids = Object.keys(D.STRUCTS);
      grid.innerHTML = ids.map(id => {
        const s = D.STRUCTS[id];
        const ok = this.S.tier >= s.tier;
        const afford = this.canPay(s.cost);
        let cost = '';
        for (const k in s.cost) {
          const have = this.S.res[k] || 0;
          cost += `<span class="${have >= s.cost[k] ? 'got' : 'no'}">${D.RES[k].name} ${have}/${s.cost[k]}</span>`;
        }
        return `<div class="bcard ${!ok ? 'locked' : ''}" data-id="${id}" style="${!ok ? 'opacity:.4;cursor:not-allowed' : ''}">
          <h5>${s.name}</h5>
          <p>${s.desc}</p>
          <div class="bc">${cost}<span class="${ok ? 'got' : 'no'}" style="margin-left:auto">T${s.tier} ${D.TIERS[s.tier].name}</span></div>
        </div>`;
      }).join('');
      grid.querySelectorAll('.bcard').forEach(el => {
        el.onclick = () => {
          const id = el.getAttribute('data-id');
          const s = D.STRUCTS[id];
          if (this.S.tier < s.tier) { this.toast('需要科技时代 · ' + D.TIERS[s.tier].name, 'bad'); return; }
          this.beginBuildSelection(id);
        };
      });
    },

    /* ================= 标题 / 结算 ================= */
    showTitle(show) {
      this.dom.title.classList.toggle('hidden', !show);
      if (show) {
        this.dom.hud.classList.add('hidden');
        this.updateContinueBtn();
        this.R.mode = 'title';
      }
    },

    updateContinueBtn() {
      const has = this.hasSave();
      const b = document.getElementById('btnContinue');
      if (b) b.classList.toggle('hidden', !has);
    },

    showEnd(victory, reason) {
      this.dom.hud.classList.add('hidden');
      this.dom.death.classList.remove('hidden');
      const kicker = this.dom.death.querySelector('.d-kicker');
      const h2 = this.dom.death.querySelector('h2');
      const p = this.dom.death.querySelector('p');
      const btn = document.getElementById('btnRespawn');
      if (victory) {
        kicker.textContent = 'S I G N A L   R E C E I V E D';
        h2.textContent = '你活着离开了这片海';
        p.innerHTML = '第 ' + this.S.day + ' 天 · 漂流 ' + Math.floor(this.S.playTime / 60) + ' 分钟<br>' +
          '打捞 ' + this.S.collected + ' 件漂流物 · 钓到 ' + this.S.fishCaught + ' 条鱼 · 研究点 ' + this.S.rp + '<br>' +
          '木筏 ' + Object.keys(this.S.raft.tiles).length + ' 格 · 击退鲨鱼 ' + this.S.sharkRepelled + ' 次';
        btn.textContent = '再次漂流';
      } else {
        kicker.textContent = 'T H E   S E A   K E E P S   I T S   O W N';
        h2.textContent = '你没能撑过去';
        p.innerHTML = '死因：' + (reason || '海') + ' · 第 ' + this.S.day + ' 天<br>' +
          '打捞 ' + this.S.collected + ' 件漂流物 · 钓到 ' + this.S.fishCaught + ' 条鱼<br>' +
          '木筏 ' + Object.keys(this.S.raft.tiles).length + ' 格 · 研究点 ' + this.S.rp;
        btn.textContent = '重新漂流';
      }
    },

    /* ================= 提示 / 日志 ================= */
    toast(text, type) {
      const wrap = document.getElementById('toastWrap');
      if (!wrap) return;
      const el = document.createElement('div');
      el.className = 'toast' + (type === 'bad' ? ' bad' : type === 'gold' ? ' gold' : '');
      el.innerHTML = text;
      wrap.appendChild(el);
      while (wrap.children.length > 4) wrap.removeChild(wrap.firstChild);
      setTimeout(() => {
        el.style.transition = 'opacity .5s, transform .5s';
        el.style.opacity = '0';
        el.style.transform = 'translateY(-6px)';
        setTimeout(() => el.remove(), 520);
      }, 3000);
    },

    addLog(text, cls) {
      const log = document.getElementById('log');
      if (!log) return;
      const el = document.createElement('div');
      el.className = 'logline ' + (cls || '');
      el.innerHTML = text;
      log.appendChild(el);
      requestAnimationFrame(() => el.classList.add('on'));
      while (log.children.length > 5) log.removeChild(log.firstChild);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 500);
      }, 9000);
    },

    renderAll() {
      this.renderResources();
      this.renderObjectives();
      this.refreshHotbar();
      this.updateVitals();
      this.updateClock();
      this.renderWeather();
      this.updateCompass();
      if (this.dom.craft && !this.dom.craft.classList.contains('hidden')) this.renderCraft();
      if (this.dom.build && !this.dom.build.classList.contains('hidden')) this.renderBuild();
      this.updateContinueBtn();
    },

    /* ================= 事件绑定 ================= */
    bindUI() {
      const $ = id => document.getElementById(id);

      $('btnNew').onclick = () => {
        this.audio.init();
        this.audio.ui();
        try { localStorage.removeItem('sea_survival_save_v3'); } catch (e) { }
        this.dom.death.classList.add('hidden');
        this.dom.help.classList.add('hidden');
        this.newGame(true);
      };
      $('btnContinue').onclick = () => {
        this.audio.init();
        this.audio.ui();
        this.continueGame();
      };
      $('btnHelp').onclick = () => {
        this.audio.init();
        this.dom.help.classList.remove('hidden');
        this.audio.ui();
      };
      $('btnResume').onclick = () => { this.closePanels(); };
      $('btnPauseHelp').onclick = () => {
        this.dom.pause.classList.add('hidden');
        this.dom.help.classList.remove('hidden');
      };
      $('btnPauseSave').onclick = () => { this.saveNow(); };
      $('btnRestart').onclick = () => { this.resetGame(); };
      $('btnRespawn').onclick = () => { this.resetGame(); };

      document.querySelectorAll('[data-close]').forEach(b => {
        b.onclick = () => { this.closePanels(); this.audio.ui(); };
      });

      // 点击标题按钮之外的标题区域，不开始游戏
      this.dom.title.addEventListener('click', (e) => {
        if (e.target === this.dom.title) this.audio.init();
      });

      // 帮助面板关闭后回到暂停（若游戏中）
      const helpClose = this.dom.help.querySelector('[data-close]');
      if (helpClose) {
        helpClose.addEventListener('click', () => {
          if (this.S.started && !this.S.dead) {
            setTimeout(() => { this.openPause(); }, 60);
          }
        });
      }
    }
  });
})();
