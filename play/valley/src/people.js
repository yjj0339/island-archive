import * as THREE from 'three';
import { animatePerson, idlePerson, randomPerson } from './person.js';
import { WALK_LOOPS, bridgeHeightAt } from './environment.js';
import { createRng } from './utils.js';

const walkPoint = new THREE.Vector3();
const walkTangent = new THREE.Vector3();

export function createPeople() {
  const group = new THREE.Group();
  const rng = createRng(31415);
  const walkers = [];

  const counts = [5, 3, 2, 3];
  WALK_LOOPS.forEach((points, index) => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], 0, p[1])),
      true,
      'catmullrom',
      0.4
    );
    const count = counts[index] ?? 2;
    for (let i = 0; i < count; i++) {
      const person = randomPerson(rng);
      group.add(person);
      walkers.push({
        person,
        curve,
        t: i / count + rng.range(0, 0.08),
        speed: rng.range(0.007, 0.015),
        side: rng.chance(0.5) ? -1 : 1,
        offset: rng.range(0.3, 1.0),
      });
    }
  });

  // a couple of people admiring the garden
  const idlers = [];
  const pairA = randomPerson(rng);
  pairA.position.set(67.5, 0, -27.5);
  pairA.rotation.y = -2.2;
  group.add(pairA);
  idlers.push(pairA);
  const pairB = randomPerson(rng);
  pairB.position.set(66.1, 0, -29.0);
  pairB.rotation.y = 0.8;
  group.add(pairB);
  idlers.push(pairB);

  const photographer = randomPerson(rng);
  photographer.position.set(-6, 0, 16);
  photographer.rotation.y = 2.6;
  group.add(photographer);
  idlers.push(photographer);

  function update(time, dt) {
    for (const w of walkers) {
      w.t = (w.t + w.speed * dt) % 1;
      const p = w.curve.getPointAt(w.t, walkPoint);
      const tan = w.curve.getTangentAt(w.t, walkTangent);
      const sideX = -tan.z;
      const sideZ = tan.x;
      const len = Math.hypot(sideX, sideZ) || 1;
      const x = p.x + (sideX / len) * w.offset * w.side;
      const z = p.z + (sideZ / len) * w.offset * w.side;
      const y = bridgeHeightAt(z);
      w.person.position.set(x, y, z);
      w.person.rotation.y = Math.atan2(tan.x, tan.z);
      animatePerson(w.person, time);
    }
    for (const person of idlers) idlePerson(person, time);
  }

  return { group, update };
}
