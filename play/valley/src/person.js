import * as THREE from 'three';

const geometry = {
  torso: new THREE.CapsuleGeometry(0.22, 0.5, 4, 10),
  head: new THREE.SphereGeometry(0.185, 16, 12),
  hair: new THREE.SphereGeometry(0.195, 16, 12),
  arm: new THREE.CapsuleGeometry(0.072, 0.48, 4, 8),
  leg: new THREE.CapsuleGeometry(0.088, 0.58, 4, 8),
  shoe: new THREE.BoxGeometry(0.16, 0.1, 0.3),
  eye: new THREE.SphereGeometry(0.018, 6, 6),
};

const palette = {
  shirts: [0x3d7ea6, 0xc4573f, 0xd9a441, 0x4f8f6b, 0x7a5fa8, 0xd76d8f, 0x2f6f7d, 0xe0e3e6],
  pants: [0x2c3444, 0x3b3f46, 0x5a4a3a, 0x222b33, 0x6a6f77],
  skins: [0xe4b58c, 0xd9a06b, 0xc78a5c, 0xf0c9a5, 0x9d6a45],
  hairs: [0x2a1c14, 0x3d2a1b, 0x17110d, 0x5c4028, 0x8c7355],
};

export function createPerson({
  shirt = palette.shirts[0],
  pants = palette.pants[0],
  skin = palette.skins[0],
  hair = palette.hairs[0],
  scale = 1,
  facing = 0,
} = {}) {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const shirtMat = new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.82 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: pants, roughness: 0.86 });
  const skinMat = new THREE.MeshStandardMaterial({ color: skin, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hair, roughness: 0.9 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x202329, roughness: 0.8 });

  const torso = new THREE.Mesh(geometry.torso, shirtMat);
  torso.position.y = 1.22;
  torso.castShadow = true;
  body.add(torso);

  const head = new THREE.Mesh(geometry.head, skinMat);
  head.position.y = 1.74;
  head.castShadow = true;
  body.add(head);

  const hairMesh = new THREE.Mesh(geometry.hair, hairMat);
  hairMesh.scale.set(1.02, 0.72, 1.02);
  hairMesh.position.set(0, 1.84, -0.012);
  body.add(hairMesh);

  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1b1512, roughness: 0.35 });
  for (const x of [-0.068, 0.068]) {
    const eye = new THREE.Mesh(geometry.eye, eyeMat);
    eye.position.set(x, 1.75, 0.168);
    body.add(eye);
  }

  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.3, 1.48, 0);
    const arm = new THREE.Mesh(geometry.arm, shirtMat);
    arm.position.y = -0.32;
    arm.castShadow = true;
    pivot.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), skinMat);
    hand.position.y = -0.66;
    pivot.add(hand);
    body.add(pivot);
    return pivot;
  };

  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.125, 0.92, 0);
    const leg = new THREE.Mesh(geometry.leg, pantsMat);
    leg.position.y = -0.4;
    leg.castShadow = true;
    pivot.add(leg);
    const shoe = new THREE.Mesh(geometry.shoe, shoeMat);
    shoe.position.set(0, -0.8, 0.05);
    shoe.castShadow = true;
    pivot.add(shoe);
    body.add(pivot);
    return pivot;
  };

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  leftArm.rotation.z = 0.06;
  rightArm.rotation.z = -0.06;

  group.scale.setScalar(scale);
  group.rotation.y = facing;
  group.userData.parts = { body, leftArm, rightArm, leftLeg, rightLeg };
  group.userData.phase = Math.random() * Math.PI * 2;
  group.userData.walkSpeed = 6.2 + Math.random() * 2.4;
  return group;
}

export function randomPerson(rng, opts = {}) {
  return createPerson({
    shirt: rng.pick(palette.shirts),
    pants: rng.pick(palette.pants),
    skin: rng.pick(palette.skins),
    hair: rng.pick(palette.hairs),
    scale: 0.92 + rng.range(0, 0.16),
    ...opts,
  });
}

export function animatePerson(person, time, speed = 1) {
  const { body, leftArm, rightArm, leftLeg, rightLeg } = person.userData.parts;
  const phase = person.userData.phase;
  const run = person.userData.walkSpeed;
  const s = Math.sin(time * run * speed + phase);
  const c = Math.cos(time * run * speed + phase);
  leftLeg.rotation.x = s * 0.62;
  rightLeg.rotation.x = -s * 0.62;
  leftArm.rotation.x = -s * 0.5;
  rightArm.rotation.x = s * 0.5;
  body.position.y = Math.abs(c) * 0.045;
  body.rotation.z = s * 0.025;
}

export function idlePerson(person, time) {
  const { body, leftArm, rightArm, leftLeg, rightLeg } = person.userData.parts;
  const p = person.userData.phase;
  body.position.y = Math.sin(time * 1.4 + p) * 0.012;
  leftLeg.rotation.x = 0;
  rightLeg.rotation.x = 0;
  leftArm.rotation.x = Math.sin(time * 1.1 + p) * 0.06;
  rightArm.rotation.x = -Math.sin(time * 1.1 + p) * 0.06;
}

export { palette as personPalette };
