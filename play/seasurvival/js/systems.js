/* ============================================================
   海上生存 · 系统层 A：木筏 / 移动 / 漂流物 / 钩索 / 鲨鱼 / 钓鱼
   ============================================================ */
(function () {
  'use strict';
  const D = window.SEA_DATA;
  const U = window.SEA_UTIL;
  const clamp = U.clamp, rand = U.rand, lerp = U.lerp, keyOf = U.keyOf;
  const M = window.Models.M;

  Object.assign(window.SeaGame.prototype, {

    initScene() {
      this.newGame(false);
    },

    /* ================= 木筏 ================= */
    buildRaft() {
      const scene = this.world.scene;
      if (this.raftGroup) scene.remove(this.raftGroup);
      this.raftGroup = new THREE.Group();
      this.raftGroup.name = 'raft';
      scene.add(this.raftGroup);
      this.tileMeshes = {};
      this.R.structureRt = {};

      for (const k in this.S.raft.tiles) {
        const p = k.split(',');
        this.addTileMesh(parseInt(p[0], 10), parseInt(p[1], 10));
      }
      // 甲板装饰
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.86, 12), M.bluePlastic);
      barrel.position.set(2.55, 0.43, 2.55);
      barrel.castShadow = true; barrel.receiveShadow = true;
      this.raftGroup.add(barrel);
      const ropeCoil = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 6, 18), M.rope);
      ropeCoil.rotation.x = Math.PI / 2;
      ropeCoil.position.set(-2.5, 0.09, 2.45);
      this.raftGroup.add(ropeCoil);

      for (const k in this.S.raft.structures) {
        const def = this.S.raft.structures[k];
        this.addStructureMesh(k, def.id);
      }
      // 二层甲板与上层结构
      this.upperGroup = new THREE.Group();
      this.upperGroup.position.y = 2.30;
      this.raftGroup.add(this.upperGroup);
      for (const k in (this.S.raft.upper || {})) {
        const p = k.split(',');
        const gx = parseInt(p[0], 10), gz = parseInt(p[1], 10);
        const platform = window.Models.makeStructure('deck');
        platform.position.set(gx * 2, 0, gz * 2);
        this.upperGroup.add(platform);
      }
      for (const k in (this.S.raft.structuresU || {})) {
        this.addStructureMesh(k, this.S.raft.structuresU[k].id, true);
        this.R.structureRt['@' + k].group.position.y = 2.31;
      }

      this.buildRaftRim();

      if (this.foamGroup) scene.remove(this.foamGroup);
      this.foamGroup = window.Models.makeFoamRing();
      scene.add(this.foamGroup);
      this.updateRaftTransform();
    },

    buildRaftRim() {
      const M = window.Models.M;
      if (this.rimGroup) this.raftGroup.remove(this.rimGroup);
      this.rimGroup = new THREE.Group();
      this.raftGroup.add(this.rimGroup);
      let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
      for (const k in this.S.raft.tiles) {
        const p = k.split(',');
        const gx = parseInt(p[0], 10), gz = parseInt(p[1], 10);
        minX = Math.min(minX, gx); maxX = Math.max(maxX, gx);
        minZ = Math.min(minZ, gz); maxZ = Math.max(maxZ, gz);
      }
      if (minX > maxX) return;
      const x0 = minX * 2 - 0.99, x1 = maxX * 2 + 0.99;
      const z0 = minZ * 2 - 0.99, z1 = maxZ * 2 + 0.99;
      const ropeGeoX = new THREE.CylinderGeometry(0.045, 0.045, x1 - x0, 6);
      const ropeGeoZ = new THREE.CylinderGeometry(0.045, 0.045, z1 - z0, 6);
      const addRope = (geo, x, y, z, rx, rz) => {
        const m = new THREE.Mesh(geo, M.rope);
        m.position.set(x, y, z);
        m.rotation.x = rx || 0; m.rotation.z = rz || 0;
        m.castShadow = true;
        this.rimGroup.add(m);
      };
      addRope(ropeGeoX, (x0 + x1) / 2, 0.045, z0, 0, Math.PI / 2);
      addRope(ropeGeoX, (x0 + x1) / 2, 0.045, z1, 0, Math.PI / 2);
      addRope(ropeGeoZ, x0, 0.045, (z0 + z1) / 2, Math.PI / 2, 0);
      addRope(ropeGeoZ, x1, 0.045, (z0 + z1) / 2, Math.PI / 2, 0);

      const corners = [[x0, z0], [x1, z0], [x0, z1], [x1, z1]];
      for (const c of corners) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.52, 7), M.woodDark);
        post.position.set(c[0], 0.26, c[1]);
        post.castShadow = true;
        this.rimGroup.add(post);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), M.rope);
        cap.position.set(c[0], 0.53, c[1]);
        this.rimGroup.add(cap);
      }
      // 角落风灯：两盏带光源，两盏只发光，控制灯光数量
      this.rimLanterns = [];
      [[x0 + 0.12, z0 + 0.12, true], [x1 - 0.12, z1 - 0.12, true],
       [x1 - 0.12, z0 + 0.12, false], [x0 + 0.12, z1 - 0.12, false]].forEach(cfg => {
        const lantern = window.Models.makeLantern();
        lantern.position.set(cfg[0], 0.46, cfg[1]);
        if (!cfg[2]) {
          const l = lantern.userData.light;
          if (l) l.intensity = 0;
        }
        this.rimGroup.add(lantern);
        this.rimLanterns.push(lantern);
      });
    },

    addTileMesh(gx, gz) {
      const tile = this.S.raft.tiles[keyOf(gx, gz)];
      if (!tile) return;
      const geo = new THREE.BoxGeometry(1.985, 0.18, 1.985);
      const mat = tile.hp < 70 ? M.woodDark : M.wood;
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(gx * 2, -0.09, gz * 2);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.raftGroup.add(mesh);
      this.tileMeshes[keyOf(gx, gz)] = mesh;
    },

    removeTileMesh(k) {
      const m = this.tileMeshes[k];
      if (m) { this.raftGroup.remove(m); m.geometry.dispose(); delete this.tileMeshes[k]; }
    },

    addStructureMesh(k, id, upper) {
      const p = k.split(',');
      const gx = parseInt(p[0], 10), gz = parseInt(p[1], 10);
      const group = window.Models.makeStructure(id);
      group.position.set(gx * 2, upper ? 2.30 : 0.005, gz * 2);
      this.raftGroup.add(group);
      this.R.structureRt[(upper ? '@' : '') + k] = {
        id, group, upper: !!upper,
        state: this.initStructState(id)
      };
      return group;
    },

    initStructState(id) {
      switch (id) {
        case 'purifier': return { mode: 'idle', timer: 0, out: 0 };
        case 'grill': return { mode: 'idle', timer: 0, out: 0 };
        case 'collector': return { mode: 'idle', water: 0, acc: 0 };
        case 'research': return { cooldown: 0 };
        case 'plant': return { mode: 'idle', timer: 0 };
        case 'furnace': return { mode: 'idle', timer: 0, out: 0 };
        case 'solarStill': return { water: 0, acc: 0 };
        case 'driftNet': return { timer: 0, out: 0 };
        case 'dryingRack': return { mode: 'idle', timer: 0, out: 0 };
        case 'lanternPost': return { };
        case 'bait': return { used: false };
        case 'beacon': return { active: false };
        default: return {};
      }
    },

    updateRaftTransform() {
      if (!this.raftGroup) return;
      const a = this.S.raft;
      const h = this.world.heightAt(a.x, a.z);
      // 取木筏四周的浪高最大值，保证甲板始终浮在浪面之上
      let hmax = h;
      for (const o of [[3.2, 0], [-3.2, 0], [0, 3.2], [0, -3.2], [2.6, 2.6], [-2.6, -2.6]]) {
        hmax = Math.max(hmax, this.world.heightAt(a.x + o[0], a.z + o[1]));
      }
      const sl = this.world.slopeAt(a.x, a.z);
      this.raftGroup.position.set(a.x, hmax + 0.24, a.z);
      this.raftGroup.rotation.x = -Math.atan(sl.dhz) * 0.72;
      this.raftGroup.rotation.z = Math.atan(sl.dhx) * 0.72;
      this.raftGroup.updateMatrixWorld(true);

      if (this.foamGroup) {
        const n = Object.keys(a.tiles).length;
        const s = 0.8 + Math.sqrt(n) * 0.26;
        this.foamGroup.position.set(a.x, hmax + 0.045, a.z);
        this.foamGroup.scale.setScalar(s);
        this.foamGroup.rotation.y = this.time * 0.05;
        this.foamGroup.userData.mat.opacity = 0.14 + this.world.storm * 0.18;
      }

      // 风灯呼吸感：夜里更亮，随浪轻微摇曳
      if (this.rimLanterns) {
        const night = this.world.night;
        for (let i = 0; i < this.rimLanterns.length; i++) {
          const L = this.rimLanterns[i];
          const fl = 0.82 + Math.sin(this.time * 6.3 + i * 1.7) * 0.09 + Math.sin(this.time * 2.1 + i) * 0.06;
          const halo = L.userData.halo;
          if (halo) halo.material.opacity = (0.30 + night * 0.42) * fl;
          const li = L.userData.light;
          if (li && li.intensity > 0.01) li.intensity = (0.38 + night * 0.85) * fl;
          L.rotation.z = Math.sin(this.time * 1.1 + i) * 0.035;
        }
      }
    },

    updateRaft(dt) {
      const a = this.S.raft;
      if (this.R.mode === 'island') return;
      let speed = 2.35 + this.world.storm * 0.8;
      if (a.sail) speed += 3.1;
      if (this.S.rescue > 0) speed *= 0.3;

      if (this.hasStructure('helm')) {
        if (this.R.keys.arrowleft) a.heading -= 0.5 * dt;
        if (this.R.keys.arrowright) a.heading += 0.5 * dt;
      }

      a.x += Math.sin(a.heading) * speed * dt;
      a.z -= Math.cos(a.heading) * speed * dt;

      // 风把木筏往风向推：风暴季会明显偏离航线
      const wind = this.world.windStrength;
      a.x += Math.sin(this.world.windAngle) * wind * 0.85 * dt;
      a.z -= Math.cos(this.world.windAngle) * wind * 0.85 * dt;

      // 帆布与舵轮动效
      for (const k in this.R.structureRt) {
        const rt = this.R.structureRt[k];
        if (rt.id === 'sail' && rt.group.userData.cloth) {
          const cloth = rt.group.userData.cloth;
          const stormF = this.world.storm;
          cloth.rotation.y = Math.sin(this.time * 1.8) * (0.03 + stormF * 0.06);
          const tx = a.sail ? 1 : 0.72;
          cloth.scale.x += (tx - cloth.scale.x) * Math.min(1, dt * 2.5);
          cloth.scale.z = 0.8 + Math.sin(this.time * 2.4) * 0.08 + stormF * 0.45;
          const sm = rt.group.userData.clothMat;
          if (sm) {
            const k = 1 - stormF * 0.42;
            sm.color.setRGB(0.80 * k, 0.74 * k, 0.60 * k);
          }
        }
        if (rt.id === 'helm' && rt.group.userData.wheel) {
          rt.group.userData.wheel.rotation.z = a.heading * 0.6;
        }
      }
    },

    /* ================= 玩家移动 ================= */
    isOnDeck(x, z) {
      const gx = Math.round(x / 2), gz = Math.round(z / 2);
      const k = keyOf(gx, gz);
      const t = this.S.raft.tiles[k];
      if (!t) return false;
      if (this.R.onUpper && !(this.S.raft.upper && this.S.raft.upper[k])) return false;
      return Math.abs(x - gx * 2) <= 0.86 && Math.abs(z - gz * 2) <= 0.86;
    },

    hitsStructure(x, z) {
      const map = this.R.onUpper ? (this.S.raft.structuresU || {}) : this.S.raft.structures;
      for (const k in map) {
        const def = D.STRUCTS[map[k].id];
        if (!def || !def.solid) continue;
        const p = k.split(',');
        const sx = parseInt(p[0], 10) * 2, sz = parseInt(p[1], 10) * 2;
        if (Math.hypot(x - sx, z - sz) < 0.62) return true;
      }
      return false;
    },

    updatePlayer(dt) {
      const K = this.R.keys;
      const sprint = !!K.shift && this.S.stats.stamina > 2;

      if (this.R.mode === 'raft' || this.R.mode === 'helm') {
        if (this.R.mode === 'helm') {
          // 掌舵时不能走动，只能转舵（方向键）
          return;
        }
        let mx = 0, mz = 0;
        if (K.w) mz -= 1;
        if (K.s) mz += 1;
        if (K.a) mx -= 1;
        if (K.d) mx += 1;
        if (mx || mz) {
          const len = Math.hypot(mx, mz);
          mx /= len; mz /= len;
          const speed = (sprint ? 4.5 : 2.7);
          const fwdX = -Math.sin(this.R.yaw), fwdZ = -Math.cos(this.R.yaw);
          const rightX = Math.cos(this.R.yaw), rightZ = -Math.sin(this.R.yaw);
          const dx = (fwdX * -mz + rightX * mx) * speed * dt;
          const dz = (fwdZ * -mz + rightZ * mx) * speed * dt;
          let nx = this.R.player.x + dx;
          let nz = this.R.player.z + dz;
          if (this.isOnDeck(nx, this.R.player.z) && !this.hitsStructure(nx, this.R.player.z)) this.R.player.x = nx;
          if (this.isOnDeck(this.R.player.x, nz) && !this.hitsStructure(this.R.player.x, nz)) this.R.player.z = nz;
          this.R.walkPhase += dt * (sprint ? 11 : 7);
          if (sprint) this.S.stats.stamina = Math.max(0, this.S.stats.stamina - 15 * dt);
        } else {
          this.R.walkPhase += dt * 1.2;
        }
        // 木板边缘防跌落提示
        this.R.nearEdge = !this.isOnDeck(this.R.player.x, this.R.player.z + 1.0) ||
          !this.isOnDeck(this.R.player.x, this.R.player.z - 1.0) ||
          !this.isOnDeck(this.R.player.x + 1.0, this.R.player.z) ||
          !this.isOnDeck(this.R.player.x - 1.0, this.R.player.z);
      } else if (this.R.mode === 'island') {
        let mx = 0, mz = 0;
        if (K.w) mz -= 1;
        if (K.s) mz += 1;
        if (K.a) mx -= 1;
        if (K.d) mx += 1;
        if (mx || mz) {
          const len = Math.hypot(mx, mz); mx /= len; mz /= len;
          const speed = sprint ? 4.8 : 3.0;
          const fwdX = -Math.sin(this.R.yaw), fwdZ = -Math.cos(this.R.yaw);
          const rightX = Math.cos(this.R.yaw), rightZ = -Math.sin(this.R.yaw);
          const dx = (fwdX * -mz + rightX * mx) * speed * dt;
          const dz = (fwdZ * -mz + rightZ * mx) * speed * dt;
          const p = this.R.worldPlayer;
          const isl = this.R.island;
          const tryX = p.x + dx, tryZ = p.z + dz;
          if (isl) {
            const hx = this.islandHeightAt(tryX - isl.x, tryZ - isl.z);
            if (hx > 0.42 && Math.hypot(tryX - isl.x, tryZ - isl.z) < 30) p.x = tryX;
            const hz = this.islandHeightAt(tryX - isl.x, tryZ - isl.z);
            const hz2 = this.islandHeightAt(p.x - isl.x, tryZ - isl.z);
            if (hz2 > 0.42 && Math.hypot(p.x - isl.x, tryZ - isl.z) < 30) p.z = tryZ;
          }
          this.R.walkPhase += dt * (sprint ? 10 : 6.5);
          if (sprint) this.S.stats.stamina = Math.max(0, this.S.stats.stamina - 13 * dt);
          if (isl) p.y = this.islandHeightAt(p.x - isl.x, p.z - isl.z);
        }
      } else if (this.R.mode === 'dive') {
        if (!this.R.divePos) return;
        const cam = this.world.camera;
        const fwd = new THREE.Vector3();
        cam.getWorldDirection(fwd);
        const right = new THREE.Vector3(fwd.z, 0, -fwd.x).normalize();
        const move = new THREE.Vector3();
        if (K.w) move.add(fwd);
        if (K.s) move.sub(fwd);
        if (K.d) move.add(right);
        if (K.a) move.sub(right);
        if (K[' '] || K.space) move.y += 1;
        if (K.shift) move.y -= 1;
        if (move.lengthSq() > 0) {
          move.normalize().multiplyScalar((sprint ? 3.6 : 2.55) * dt);
          this.R.divePos.add(move);
        }
        this.R.divePos.y = clamp(this.R.divePos.y, -34.0, -0.45);
        const reef = this.R.reef;
        if (reef) {
          const dx = this.R.divePos.x - reef.x, dz = this.R.divePos.z - reef.z;
          const d = Math.hypot(dx, dz);
          if (d > 55) {
            this.R.divePos.x = reef.x + dx / d * 55;
            this.R.divePos.z = reef.z + dz / d * 55;
          }
        }
        this.R.walkPhase += dt * 2;
      }
    },

    /* ================= 漂流物 ================= */
    spawnDebris(n) {
      for (let i = 0; i < n; i++) this.spawnOneDebris();
    },

    spawnOneDebris(near) {
      const gale = D.SEASONS[this.S.seasonIndex % D.SEASONS.length].id === 'gale';
      const types = ['wood', 'wood', 'wood', 'plastic', 'plastic', 'leaf', 'leaf', 'barrel', 'crate', 'seaweed'];
      if (gale) types.push('wreck', 'wreck', 'stormCache');
      const type = types[Math.floor(Math.random() * types.length)];
      const group = window.Models.makeDebris(type);
      const a = this.S.raft;
      const ang = Math.random() * Math.PI * 2;
      const r = near ? rand(14, 30) : rand(24, 70);
      const x = a.x + Math.cos(ang) * r;
      const z = a.z + Math.sin(ang) * r;
      group.position.set(x, 0, z);
      group.rotation.y = Math.random() * Math.PI * 2;
      this.world.scene.add(group);
      const obj = {
        type, group, x, z, phase: Math.random() * 6.28,
        spin: rand(-0.3, 0.3), caught: false, drift: rand(0.4, 1.1)
      };
      this.R.debris.push(obj);
      return obj;
    },

    updateDebris(dt, title) {
      const a = this.S.raft;
      for (let i = this.R.debris.length - 1; i >= 0; i--) {
        const d = this.R.debris[i];
        if (d.caught) continue;
        d.x += (0.22 + this.world.storm * 0.5) * dt;
        d.z -= 0.12 * dt;
        d.group.position.x = d.x;
        d.group.position.z = d.z;
        d.group.position.y = this.world.heightAt(d.x, d.z) + 0.12 + Math.sin(this.time * 1.3 + d.phase) * 0.06;
        d.group.rotation.z = Math.sin(this.time * 0.9 + d.phase) * 0.12;
        d.group.rotation.y += d.spin * dt;
        const dist = Math.hypot(d.x - a.x, d.z - a.z);
        if (!title && dist > 130) {
          this.world.scene.remove(d.group);
          this.R.debris.splice(i, 1);
          this.spawnOneDebris(true);
        }
      }
      if (this.R.debris.length < 12) this.spawnOneDebris(true);
    },

    collectDebris(d) {
      let gives = {};
      switch (d.type) {
        case 'wood': gives = { wood: 3 }; break;
        case 'plastic': gives = { plastic: 2 }; break;
        case 'leaf': gives = { leaf: 3 }; break;
        case 'barrel': gives = { wood: 2, plastic: 2, scrap: 1 }; break;
        case 'crate': gives = { scrap: 2, plastic: 1 }; break;
        case 'seaweed': gives = { seaweed: 2 }; break;
        case 'wreck': gives = { wood: 4, scrap: 3, rope: 2 }; break;
        case 'stormCache': gives = { relic: 1, copper: 2, plastic: 3 }; break;
        default: gives = { wood: 2 };
      }
      let txt = [];
      for (const k in gives) {
        const got = this.addRes(k, gives[k], true);
        if (got > 0) txt.push(D.RES[k].name + ' ×' + got);
      }
      this.S.collected++;
      if (d.type === 'stormCache' && Math.random() < 0.8) this.grantRandomNote();
      else if ((d.type === 'barrel' || d.type === 'crate') && Math.random() < 0.45) this.grantRandomNote();
      this.audio.collect();
      if (txt.length) this.toast('打捞：' + txt.join(' · '));
      this.renderResources();
      this.checkObjectives();
      this.world.scene.remove(d.group);
      const idx = this.R.debris.indexOf(d);
      if (idx >= 0) this.R.debris.splice(idx, 1);
      this.spawnOneDebris(true);
    },

    /* ================= 钩索 ================= */
    throwHook() {
      if (this.R.hook) return;
      if (this.R.mode !== 'raft') return;
      const eye = this.getEyePos();
      const dir = this.getAimDir();
      let best = null, bestDist = 1e9;
      for (const d of this.R.debris) {
        if (d.caught) continue;
        const v = new THREE.Vector3(d.x, 0, d.z).sub(new THREE.Vector3(eye.x, 0, eye.z));
        const dist = v.length();
        if (dist > 40) continue;
        v.normalize();
        if (v.dot(new THREE.Vector3(dir.x, 0, dir.z).normalize()) < 0.72) continue;
        if (dist < bestDist) { bestDist = dist; best = d; }
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const line = new THREE.Line(geom, new THREE.LineBasicMaterial({
        color: 0xd9c79a, transparent: true, opacity: 0.85, fog: false
      }));
      line.frustumCulled = false;
      this.world.scene.add(line);

      const hookMesh = new THREE.Group();
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 5), M.metal);
      claw.rotation.x = Math.PI / 2;
      hookMesh.add(claw);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 5, 10), M.rope);
      ring.position.z = -0.15;
      hookMesh.add(ring);
      this.world.scene.add(hookMesh);

      let targetPos;
      if (best) targetPos = new THREE.Vector3(best.x, this.world.heightAt(best.x, best.z) + 0.1, best.z);
      else {
        targetPos = eye.clone().add(dir.clone().multiplyScalar(24));
        targetPos.y = this.world.heightAt(targetPos.x, targetPos.z);
      }

      this.R.hook = {
        phase: 'fly', t: 0, dur: 0.55, target: best, from: eye.clone(), to: targetPos,
        line, mesh: hookMesh
      };
      this.S.stats.stamina = Math.max(0, this.S.stats.stamina - 2.5);
      this.audio.ui();
    },

    updateHook(dt) {
      const h = this.R.hook;
      if (!h) return;
      const eye = this.getEyePos();
      h.t += dt;
      const pos = new THREE.Vector3();
      if (h.phase === 'fly') {
        const t = clamp(h.t / h.dur, 0, 1);
        pos.lerpVectors(h.from, h.to, t);
        pos.y += Math.sin(t * Math.PI) * 3.2;
        if (t >= 1) {
          if (h.target) {
            h.phase = 'reel'; h.t = 0;
            h.target.caught = true;
            this.audio.splash();
          } else {
            h.phase = 'back'; h.t = 0;
          }
        }
      } else if (h.phase === 'reel') {
        const d = h.target;
        h.t += dt;
        const t = clamp(h.t / 1.1, 0, 1);
        const from = h.to;
        const dest = new THREE.Vector3(eye.x, eye.y - 0.4, eye.z);
        pos.lerpVectors(from, dest, t);
        d.x = pos.x; d.z = pos.z;
        d.group.position.copy(pos);
        if (t >= 1) {
          this.collectDebris(d);
          h.phase = 'done';
        }
      } else if (h.phase === 'back') {
        h.t += dt;
        const t = clamp(h.t / 0.45, 0, 1);
        pos.lerpVectors(h.to, eye, t);
        if (t >= 1) h.phase = 'done';
      }

      if (h.phase !== 'done' && h.phase !== 'reel') {
        h.mesh.position.copy(pos);
      } else if (h.phase === 'reel' && h.target) {
        h.mesh.position.copy(h.target.group.position);
      }

      const arr = h.line.geometry.attributes.position.array;
      const hand = eye.clone().add(new THREE.Vector3(0.25, -0.35, 0));
      arr[0] = hand.x; arr[1] = hand.y; arr[2] = hand.z;
      const end = h.mesh.position;
      arr[3] = end.x; arr[4] = end.y; arr[5] = end.z;
      h.line.geometry.attributes.position.needsUpdate = true;

      if (h.phase === 'done') {
        this.world.scene.remove(h.line);
        this.world.scene.remove(h.mesh);
        h.line.geometry.dispose();
        this.R.hook = null;
      }
    },

    /* ================= 鲨鱼 ================= */
    spawnShark() {
      const group = window.Models.makeShark();
      group.scale.setScalar(1.45);
      this.world.scene.add(group);
      this.R.shark = {
        group,
        angle: Math.random() * Math.PI * 2,
        radius: 17,
        hp: 110,
        maxHp: 110,
        state: 'circle',
        timer: rand(45, 70),
        attackTile: null,
        attackT: 0,
        biteT: 0,
        fleeT: 0,
        biteCd: 0,
        dead: false,
        respawn: 0,
        pos: new THREE.Vector3(this.S.raft.x + 16, -0.5, this.S.raft.z),
        heading: 0
      };
    },

    updateShark(dt, title) {
      const s = this.R.shark;
      if (!s) return;
      if (this.R.baitT > 0) this.R.baitT = Math.max(0, this.R.baitT - dt);
      if (s.dead) {
        s.respawn -= dt;
        if (s.respawn <= 0) {
          this.world.scene.remove(s.group);
          this.spawnShark();
        }
        return;
      }
      const a = this.S.raft;
      const dive = this.R.mode === 'dive';
      const bait = this.R.baitT > 0;

      if (title) {
        s.angle += dt * 0.25;
        const x = a.x + Math.cos(s.angle) * 17;
        const z = a.z + Math.sin(s.angle) * 17;
        s.pos.set(x, this.world.heightAt(x, z) - 0.35, z);
        s.heading = Math.atan2(-Math.sin(s.angle), Math.cos(s.angle));
        this.placeShark(s, dt);
        return;
      }

      s.timer -= dt;
      if (s.biteCd > 0) s.biteCd -= dt;

      if (bait) {
        s.state = 'flee';
        s.fleeT = Math.max(s.fleeT, 2);
      }

      if (dive && this.R.divePos) {
        // 玩家入水：鲨鱼猎杀玩家
        const p = this.R.divePos;
        const targetPos = new THREE.Vector3(p.x, p.y, p.z);
        const toP = targetPos.clone().sub(s.pos);
        const dist = toP.length();
        s.state = 'hunt';
        const speed = 4.6;
        s.pos.add(toP.normalize().multiplyScalar(speed * dt));
        s.heading = Math.atan2(toP.x, toP.z);
        if (dist < 2.4 && s.biteCd <= 0) {
          s.biteCd = 3.2;
          this.S.stats.hp -= 22;
          this.addShake(0.9);
          this.audio.bite();
          this.audio.hurt();
          this.damageFlash();
          const push = p.clone().sub(s.pos).normalize().multiplyScalar(1.6);
          this.R.divePos.add(push);
          this.toast('鲨鱼咬中了你！', 'bad');
        }
        this.placeShark(s, dt);
        return;
      }

      if (s.state === 'attack') {
        s.attackT -= dt;
        s.biteT -= dt;
        const tile = s.attackTile;
        if (!tile || !this.S.raft.tiles[tile]) {
          s.state = 'circle'; s.timer = rand(50, 85); this.placeShark(s, dt); return;
        }
        const tp = tile.split(',');
        const tx = parseInt(tp[0], 10) * 2, tz = parseInt(tp[1], 10) * 2;
        const outward = new THREE.Vector3(tx, 0, tz).normalize().multiplyScalar(1.6);
        const target = new THREE.Vector3(a.x + tx + outward.x, 0, a.z + tz + outward.z);
        const toT = target.clone().sub(new THREE.Vector3(s.pos.x, 0, s.pos.z));
        const dist = toT.length();
        if (dist > 0.4) s.pos.add(toT.normalize().multiplyScalar(2.3 * dt));
        s.heading = Math.atan2(toT.x, toT.z);
        s.pos.y = this.world.heightAt(s.pos.x, s.pos.z) - 0.35;

        if (s.biteT <= 0 && dist < 2.6) {
          s.biteT = 1.15;
          const t = this.S.raft.tiles[tile];
          t.hp -= 9;
          this.audio.bite();
          this.addShake(0.45);
          this.damageFlash(0.25);
          if (t.hp <= 0) this.destroyTile(tile);
        }
        if (s.attackT <= 0) {
          s.state = 'circle';
          s.timer = rand(50, 90) * (this.world.night > 0.5 ? 0.7 : 1);
          this.toast('鲨鱼暂时退开了', '');
        }
        this.placeShark(s, dt);
        return;
      }

      if (s.state === 'flee') {
        s.fleeT -= dt;
        const away = s.pos.clone().sub(new THREE.Vector3(a.x, 0, a.z)).normalize();
        s.pos.add(away.multiplyScalar(3.4 * dt));
        s.heading = Math.atan2(away.x, away.z);
        if (s.fleeT <= 0) { s.state = 'circle'; s.angle = Math.atan2(s.pos.z - a.z, s.pos.x - a.x); }
        this.placeShark(s, dt);
        return;
      }

      // 环绕
      s.angle += dt * 0.26;
      s.radius = 16 + Math.sin(this.time * 0.2) * 2.5;
      const x = a.x + Math.cos(s.angle) * s.radius;
      const z = a.z + Math.sin(s.angle) * s.radius;
      const target = new THREE.Vector3(x, 0, z);
      const toT = target.clone().sub(new THREE.Vector3(s.pos.x, 0, s.pos.z));
      s.pos.add(toT.multiplyScalar(Math.min(1, dt * 0.9)));
      s.pos.y = this.world.heightAt(s.pos.x, s.pos.z) - 0.35;
      s.heading = Math.atan2(toT.x, toT.z);

      if (s.timer <= 0) {
        const keys = Object.keys(this.S.raft.tiles);
        if (keys.length) {
          s.attackTile = keys[Math.floor(Math.random() * keys.length)];
          s.state = 'attack';
          s.attackT = 6.5;
          s.biteT = 0.6;
          this.toast('鲨鱼正在啃咬木筏！用长矛驱赶它', 'bad');
          this.audio.alert();
        } else {
          s.timer = 30;
        }
      }
      this.placeShark(s, dt);
    },

    placeShark(s, dt) {
      s.group.position.copy(s.pos);
      s.group.rotation.y = s.heading;
      const wig = Math.sin(this.time * (s.state === 'attack' ? 9 : 5.5)) * 0.35;
      if (s.group.userData.tail) s.group.userData.tail.rotation.y = wig;
      s.group.rotation.z = Math.sin(this.time * 2.1) * 0.04;
    },

    destroyTile(k) {
      const t = this.S.raft.tiles[k];
      if (!t) return;
      delete this.S.raft.tiles[k];
      this.removeTileMesh(k);
      this.buildRaftRim();
      // 结构一并损毁
      if (this.S.raft.structures[k]) {
        const rt = this.R.structureRt[k];
        if (rt) this.raftGroup.remove(rt.group);
        delete this.S.raft.structures[k];
        delete this.R.structureRt[k];
      }
      this.audio.bite();
      this.addShake(0.7);
      this.toast('一块木筏地板被鲨鱼咬碎了！', 'bad');
      // 玩家站立的板块消失则回到中心
      const gx = Math.round(this.R.player.x / 2), gz = Math.round(this.R.player.z / 2);
      if (!this.S.raft.tiles[keyOf(gx, gz)]) {
        this.R.player.x = 0.3; this.R.player.z = 0.3;
        this.S.stats.hp -= 6;
        this.damageFlash(0.5);
      }
      this.renderResources();
    },

    attack(mode) {
      const s = this.R.shark;
      const eye = this.getEyePos();
      const dir = this.getAimDir();
      const isCopper = this.S.flags.copperSpear;
      const dmg = isCopper ? 46 : 30;

      if (mode === 'dive' && typeof this.hitRuinsBoss === 'function' && this.hitRuinsBoss(dir, eye)) return;

      if (s && !s.dead) {
        const toS = s.group.position.clone().sub(eye);
        const dist = toS.length();
        if (dist < 7.5) {
          const dot = toS.normalize().dot(dir);
          if (dot > 0.62) {
            s.hp -= dmg;
            this.audio.bite();
            this.addShake(0.4);
            this.toast('长矛命中鲨鱼！', 'gold');
            if (s.hp <= 0) {
              s.dead = true;
              s.respawn = 75;
              this.world.scene.remove(s.group);
              this.addRes('sharkMeat', 4);
              this.addRes('scrap', 2);
              this.S.sharkRepelled++;
              this.toast('你杀死了鲨鱼。海面短暂地安静了。', 'gold');
              this.audio.victory();
            } else {
              s.state = 'flee';
              s.fleeT = 9;
              this.S.sharkRepelled++;
            }
            this.checkObjectives();
            return;
          }
        }
      }
      this.audio.splash();
      this.addShake(0.08);
      if (this.R.mode === 'raft') this.toast('长矛刺进水里，什么也没碰到', '');
    },

    /* ================= 钓鱼 ================= */
    castFishing() {
      if (this.R.fishing) { this.fishingClick(); return; }
      if (!this.S.flags.rod) return;
      if (this.R.mode !== 'raft') return;
      const eye = this.getEyePos();
      const dir = this.getAimDir();
      const target = eye.clone().add(dir.clone().multiplyScalar(12));
      target.y = this.world.heightAt(target.x, target.z);
      const g = new THREE.Group();
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd4433a, roughness: 0.6 }));
      top.position.y = 0.06; g.add(top);
      const bot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 5), M.whitePlastic);
      bot.position.y = -0.05; g.add(bot);
      g.position.copy(target);
      this.world.scene.add(g);
      this.R.bobber = g;
      this.R.fishing = {
        phase: 'wait', timer: rand(3.5, 8), group: g, base: target.clone(),
        hits: 0, reelT: 0, marker: 0, dir: 1, speed: 1.05, zoneStart: 0.4, zoneW: 0.22, reelLeft: 10
      };
      this.audio.splash();
      this.toast('鱼钩落水。等待……', '');
    },

    updateFishing(dt) {
      const f = this.R.fishing;
      if (!f) return;
      const g = f.group;
      if (g && f.base) {
        g.position.y = this.world.heightAt(g.position.x, g.position.z) + 0.02 + Math.sin(this.time * 3) * 0.035;
      }
      if (f.phase === 'wait') {
        f.timer -= dt;
        if (f.timer <= 0) {
          f.phase = 'bite';
          f.timer = 2.2;
          this.audio.alert();
          this.toast('鱼咬钩了！点击左键收线', 'gold');
        }
      } else if (f.phase === 'bite') {
        f.timer -= dt;
        if (f.timer <= 0) {
          this.toast('鱼跑掉了', '');
          this.cancelFishing(true);
        }
      } else if (f.phase === 'reel') {
        f.reelLeft -= dt;
        f.marker += f.dir * f.speed * dt;
        if (f.marker > 1) { f.marker = 1; f.dir = -1; }
        if (f.marker < 0) { f.marker = 0; f.dir = 1; }
        const mark = document.getElementById('fishMark');
        const zone = document.getElementById('fishZone');
        const hitsEl = document.getElementById('fishHits');
        const timerEl = document.getElementById('fishTimer');
        if (mark) mark.style.left = (f.marker * 100) + '%';
        if (zone) {
          zone.style.left = (f.zoneStart * 100) + '%';
          zone.style.width = (f.zoneW * 100) + '%';
        }
        if (hitsEl) hitsEl.textContent = f.hits + ' / 3';
        if (timerEl) timerEl.style.transform = 'scaleX(' + Math.max(0, f.reelLeft / 10) + ')';
        if (f.reelLeft <= 0) {
          this.toast('线断了，鱼逃走了', 'bad');
          this.cancelFishing(true);
        }
      }
    },

    fishingClick() {
      const f = this.R.fishing;
      if (!f) return;
      if (f.phase === 'bite') {
        f.phase = 'reel';
        f.hits = 0;
        f.reelLeft = 10;
        f.marker = 0;
        f.dir = 1;
        f.speed = 1.05;
        f.zoneStart = 0.4;
        f.zoneW = 0.22;
        this.dom.fishing.classList.remove('hidden');
        document.getElementById('fishHits').textContent = '0 / 3';
        this.audio.ui();
        return;
      }
      if (f.phase === 'reel') {
        const inZone = f.marker >= f.zoneStart && f.marker <= f.zoneStart + f.zoneW;
        if (inZone) {
          f.hits++;
          this.audio.collect();
          f.zoneW = Math.max(0.11, f.zoneW - 0.035);
          f.zoneStart = rand(0.06, 0.94 - f.zoneW);
          f.speed += 0.13;
          f.dir *= -1;
          if (f.hits >= 3) this.fishingSuccess();
        } else {
          this.audio.hurt();
          f.reelLeft = Math.max(0, f.reelLeft - 1.6);
          this.addShake(0.1);
        }
      }
    },

    fishingSuccess() {
      const n = Math.random() < 0.18 ? 2 : 1;
      this.addRes('fish', n);
      this.S.fishCaught += n;
      this.audio.fishCatch();
      this.toast('钓到 ' + n + ' 条鱼！按 G 进食，或放上烤架', 'gold');
      this.checkObjectives();
      this.cancelFishing(true);
    },

    cancelFishing(silent) {
      if (this.R.bobber) { this.world.scene.remove(this.R.bobber); this.R.bobber = null; }
      this.R.fishing = null;
      if (this.dom.fishing) this.dom.fishing.classList.add('hidden');
      if (!silent) this.audio.ui();
    },

    /* ================= 航行 ================= */
    toggleSail() {
      if (!this.hasStructure('sail')) { this.toast('还没有船帆', 'bad'); return; }
      this.S.raft.sail = !this.S.raft.sail;
      this.audio.build();
      this.toast(this.S.raft.sail ? '升帆 · 航速提升' : '收帆 · 随洋流漂移', '');
      if (!this.S.raft.sail && this.S.weather.warn > 0) this.stormPrep('sail');
    },

    enterHelm() {
      if (this.R.mode === 'helm') {
        this.R.mode = 'raft';
        this.R.player.x = 0.3; this.R.player.z = 0.4;
        this.toast('离开舵轮', '');
        return;
      }
      if (!this.hasStructure('helm')) return;
      this.R.mode = 'helm';
      this.R.player.x = 0.2; this.R.player.z = 0.3;
      this.toast('掌舵中：← → 转舵 · R 升帆 · E 离开', 'gold');
      this.audio.ui();
    }
  });
})();
