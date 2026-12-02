import * as THREE from 'three';
import { createSmoke, createSparks } from './effects.js';
import { beltTexture, concreteTexture, corrugatedTexture, metalTexture, signTexture, woodTexture } from './textures.js';
import { createPerson, idlePerson } from './person.js';
import { makeCanvasTexture, setShadows } from './utils.js';

const agvPoint = new THREE.Vector3();
const agvTangent = new THREE.Vector3();

const COLORS = {
  steel: 0x46505c,
  dark: 0x242a31,
  orange: 0xe8781e,
  yellow: 0xf2c744,
  concrete: 0xffffff,
};

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.35, ...opts });
}

export function createFactory() {
  const group = new THREE.Group();
  group.position.set(-70, 0, -58);

  const steel = mat(COLORS.steel, { roughness: 0.42, metalness: 0.72 });
  const darkSteel = mat(COLORS.dark, { roughness: 0.5, metalness: 0.6 });
  const orange = mat(COLORS.orange, { roughness: 0.45, metalness: 0.32 });
  const yellow = mat(COLORS.yellow, { roughness: 0.6, metalness: 0.15 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x16191d, roughness: 0.92 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xa9d8ff,
    transparent: true,
    opacity: 0.22,
    roughness: 0.06,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });

  const concreteTex = concreteTexture(9);
  const concrete = new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.94, metalness: 0.02 });
  const corrTex = corrugatedTexture();
  const corrWall = new THREE.MeshStandardMaterial({ map: corrTex, color: 0x9cabba, roughness: 0.68, metalness: 0.25 });
  const corrTexSide = corrTex.clone();
  corrTexSide.needsUpdate = true;
  corrTexSide.repeat.set(2.4, 2);
  const corrWallSide = new THREE.MeshStandardMaterial({ map: corrTexSide, color: 0x93a2b1, roughness: 0.68, metalness: 0.25 });

  /* ------------------------------ shell ------------------------------ */
  const floor = new THREE.Mesh(new THREE.BoxGeometry(64, 0.4, 24), concrete);
  floor.position.y = 0.2;
  floor.receiveShadow = true;
  group.add(floor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(64, 11.6, 0.6), corrWall);
  backWall.position.set(0, 6, -11.8);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  group.add(backWall);

  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.6, 11.6, 24), corrWallSide);
    wall.position.set(side * 31.7, 6, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  }

  for (const side of [-1, 1]) {
    const roof = new THREE.Mesh(new THREE.BoxGeometry(66, 0.6, 8.8), darkSteel);
    roof.position.set(0, 12.1, side * 8.6);
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);
  }
  const roofGlass = new THREE.Mesh(new THREE.BoxGeometry(66, 0.08, 8.6), glass);
  roofGlass.position.y = 12.08;
  roofGlass.renderOrder = 3;
  group.add(roofGlass);
  for (const x of [-22, 0, 22]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.55, 8.6), steel);
    beam.position.set(x, 12.18, 0);
    group.add(beam);
  }

  // roof skylights
  const skylightMat = new THREE.MeshStandardMaterial({
    color: 0xbfe6ff,
    emissive: 0x9fd4ff,
    emissiveIntensity: 0.55,
    roughness: 0.4,
  });
  for (const x of [-20, 0, 20]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(14, 0.1, 2.4), skylightMat);
    lamp.position.set(x, 11.78, 1.5);
    group.add(lamp);
  }

  // front columns + header
  for (const x of [-30, -10, 10, 30]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.9, 11.6, 0.9), steel);
    col.position.set(x, 6, 11.7);
    col.castShadow = true;
    group.add(col);
  }
  const header = new THREE.Mesh(new THREE.BoxGeometry(64, 1.4, 0.9), steel);
  header.position.set(0, 11, 11.7);
  header.castShadow = true;
  group.add(header);

  // roof trusses
  for (let i = -2; i <= 2; i++) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.5, 23), steel);
    beam.position.set(i * 13, 11.4, 0);
    group.add(beam);
  }

  const entranceSign = new THREE.Mesh(
    new THREE.PlaneGeometry(17, 4.2),
    new THREE.MeshBasicMaterial({ map: signTexture('AUTO LINE 04', 'SMART MANUFACTURING CELL', { accent: '#ffb457' }) })
  );
  entranceSign.position.set(0, 8.7, 12.16);
  group.add(entranceSign);

  /* --------------------------- interior lights --------------------------- */
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xeaf6ff,
    emissive: 0xbfe4ff,
    emissiveIntensity: 1.2,
    roughness: 0.5,
  });
  for (const z of [-5, 4]) {
    for (const x of [-22, -8, 6, 20]) {
      const tube = new THREE.Mesh(new THREE.BoxGeometry(7, 0.12, 0.5), lampMat);
      tube.position.set(x, 10.9, z);
      group.add(tube);
    }
  }
  const interiorLight = new THREE.PointLight(0xd7e8ff, 40, 55, 2);
  interiorLight.position.set(0, 8.4, 2);
  group.add(interiorLight);
  const lineLightA = new THREE.PointLight(0xffe3b8, 22, 30, 2);
  lineLightA.position.set(-18, 5.6, 4);
  group.add(lineLightA);
  const lineLightB = new THREE.PointLight(0xffe3b8, 22, 30, 2);
  lineLightB.position.set(18, 5.6, 4);
  group.add(lineLightB);

  /* ----------------------------- floor markings ----------------------------- */
  const markMat = new THREE.MeshStandardMaterial({ color: 0xe4b817, roughness: 0.7, emissive: 0x6b5200, emissiveIntensity: 0.4 });
  for (const z of [1.8, 6.2]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(56, 0.03, 0.18), markMat);
    strip.position.set(0, 0.43, z);
    group.add(strip);
  }
  for (const x of [-24, -12, 0, 12, 24]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 5), markMat);
    strip.position.set(x, 0.43, 9.2);
    group.add(strip);
  }

  /* -------------------------------- conveyor -------------------------------- */
  const beltTex = beltTexture();
  const beltMat = new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.85, metalness: 0.05 });
  const belt = new THREE.Mesh(new THREE.BoxGeometry(54, 0.18, 2.7), beltMat);
  belt.position.set(0, 1.16, 4);
  belt.castShadow = true;
  belt.receiveShadow = true;
  group.add(belt);

  const rollerMat = steel;
  const rollers = [];
  for (const x of [-26.4, 26.4]) {
    const roller = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 2.9, 16), rollerMat);
    roller.rotation.z = Math.PI / 2;
    roller.position.set(x, 1.12, 4);
    group.add(roller);
    rollers.push(roller);
  }

  for (const z of [2.5, 5.5]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(55, 0.3, 0.28), steel);
    rail.position.set(0, 1.02, z);
    group.add(rail);
  }

  for (let x = -24; x <= 24; x += 8) {
    for (const z of [2.6, 5.4]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1, 8), darkSteel);
      leg.position.set(x, 0.55, z);
      group.add(leg);
    }
  }

  const workpieces = [];
  const pieceMats = [
    mat(0xc2ccd4, { metalness: 0.8, roughness: 0.35 }),
    mat(0xdf8a3c, { metalness: 0.5, roughness: 0.45 }),
    mat(0x5a99c7, { metalness: 0.6, roughness: 0.4 }),
    mat(0x9aa6ad, { metalness: 0.85, roughness: 0.3 }),
  ];
  for (let i = 0; i < 12; i++) {
    const kind = i % 3;
    let mesh;
    if (kind === 0) {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.9, 1.05), pieceMats[i % pieceMats.length]);
    } else if (kind === 1) {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.85, 14), pieceMats[i % pieceMats.length]);
    } else {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.55, 0.9), pieceMats[i % pieceMats.length]);
    }
    mesh.position.set(-25 + i * 4.6, 1.7, 4);
    mesh.rotation.y = (i / 12) * Math.PI * 2;
    mesh.castShadow = true;
    group.add(mesh);
    workpieces.push(mesh);
  }

  /* -------------------------------- robots -------------------------------- */
  const robots = [];
  const makeRobot = (x, z, phase) => {
    const robot = new THREE.Group();
    robot.position.set(x, 0.4, z);
    robot.rotation.y = Math.PI / 2;

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 0.55, 18), darkSteel);
    base.position.y = 0.28;
    base.castShadow = true;
    robot.add(base);

    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.9, 1.35, 18), orange);
    pedestal.position.y = 1.05;
    pedestal.castShadow = true;
    robot.add(pedestal);

    const swivel = new THREE.Group();
    swivel.position.y = 1.7;
    robot.add(swivel);

    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.62, 0.7, 16), darkSteel);
    waist.position.y = 0.25;
    waist.castShadow = true;
    swivel.add(waist);

    const shoulder = new THREE.Group();
    shoulder.position.y = 0.55;
    swivel.add(shoulder);

    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 12), orange);
    shoulderJoint.castShadow = true;
    shoulder.add(shoulderJoint);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.32, 2.75, 12), orange);
    upperArm.position.y = 1.35;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.y = 2.72;
    shoulder.add(elbow);
    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), darkSteel);
    elbowJoint.castShadow = true;
    elbow.add(elbowJoint);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.27, 2.25, 12), orange);
    forearm.position.y = 1.1;
    forearm.castShadow = true;
    elbow.add(forearm);

    const wrist = new THREE.Group();
    wrist.position.y = 2.24;
    elbow.add(wrist);
    const wristJoint = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 10), darkSteel);
    wrist.add(wristJoint);
    const gripperBase = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.28, 0.42), darkSteel);
    gripperBase.position.y = 0.22;
    wrist.add(gripperBase);

    const fingers = [];
    for (const side of [-1, 1]) {
      const finger = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.28), steel);
      finger.position.set(side * 0.22, 0.55, 0);
      finger.castShadow = true;
      wrist.add(finger);
      fingers.push(finger);
    }

    const beacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x8fe0ff, emissive: 0x5fd0ff, emissiveIntensity: 1.6 })
    );
    beacon.position.set(0, 1.0, 0.6);
    robot.add(beacon);

    group.add(robot);
    const item = { robot, swivel, shoulder, elbow, wrist, fingers, beacon, phase };
    robots.push(item);
    return item;
  };

  makeRobot(-18, 8.6, 0);
  makeRobot(0, 8.6, 2.1);
  makeRobot(18, 8.6, 4.2);

  // parts carried by the grippers (hidden until the robot grips)
  const heldColors = [0xc2ccd4, 0xdf8a3c, 0x5a99c7];
  const heldParts = [];
  robots.forEach((item, i) => {
    const held = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.5, 0.6),
      mat(heldColors[i % heldColors.length], { metalness: 0.7, roughness: 0.3 })
    );
    held.position.set(0, 0.9, 0);
    held.scale.setScalar(0.001);
    held.castShadow = true;
    item.wrist.add(held);
    item.held = held;
    item.period = 7.8;
    item.offset = 0;
    heldParts.push(held);
  });

  /* ------------------------------ feed hopper ------------------------------ */
  const hopper = new THREE.Group();
  hopper.position.set(-28.2, 0, 4);
  {
    const shell = mat(0x9aa8b4, { metalness: 0.55, roughness: 0.42 });
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.62, 1.9, 4), shell);
    funnel.position.y = 3.5;
    funnel.rotation.y = Math.PI / 4;
    funnel.castShadow = true;
    hopper.add(funnel);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.16, 2.28), darkSteel);
    rim.position.y = 4.46;
    hopper.add(rim);
    const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.5, 4), darkSteel);
    throat.position.y = 2.35;
    throat.rotation.y = Math.PI / 4;
    hopper.add(throat);
    const chute = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 1.1), shell);
    chute.position.set(0.72, 2.2, 0);
    chute.rotation.z = -0.34;
    chute.castShadow = true;
    hopper.add(chute);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.5, 1.15), yellow);
    lip.position.set(1.35, 1.96, 0);
    hopper.add(lip);
    for (const [lx, lz] of [[-0.95, -0.95], [0.95, -0.95], [-0.95, 0.95], [0.95, 0.95]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.8, 0.14), steel);
      leg.position.set(lx, 1.4, lz);
      hopper.add(leg);
    }
    // a couple of parts waiting in the hopper
    for (let i = 0; i < 3; i++) {
      const part = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.45), pieceMats[i % pieceMats.length]);
      part.position.set(-0.35 + i * 0.35, 4.02 - i * 0.28, -0.2 + (i % 2) * 0.4);
      part.rotation.y = i * 0.5;
      hopper.add(part);
    }
    group.add(hopper);
  }

  /* ------------------------------ outfeed bin ------------------------------ */
  {
    const bin = new THREE.Group();
    bin.position.set(28.9, 0, 4);
    const floorPlate = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 2.6), darkSteel);
    floorPlate.position.y = 0.6;
    bin.add(floorPlate);
    for (const [bx, bz, w, d] of [[0, -1.25, 2.6, 0.1], [0, 1.25, 2.6, 0.1], [-1.25, 0, 0.1, 2.6], [1.25, 0, 0.1, 2.6]]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(w, 1.1, d), mat(0x59646f, { metalness: 0.5, roughness: 0.55 }));
      wall.position.set(bx, 1.15, bz);
      wall.castShadow = true;
      bin.add(wall);
    }
    const pile = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.5, 2.1), pieceMats[2]);
    pile.position.y = 0.9;
    bin.add(pile);
    group.add(bin);
  }

  /* ------------------------------ robot racks ------------------------------ */
  for (const item of robots) {
    const rack = new THREE.Group();
    rack.position.set(item.robot.position.x - 2.5, 0, 6.85);
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.1), steel);
    top.position.y = 0.82;
    top.castShadow = true;
    rack.add(top);
    for (const [lx, lz] of [[-0.6, -0.4], [0.6, -0.4], [-0.6, 0.4], [0.6, 0.4]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6), darkSteel);
      leg.position.set(lx, 0.4, lz);
      rack.add(leg);
    }
    for (let i = 0; i < 3; i++) {
      const part = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.36), pieceMats[(i + 1) % pieceMats.length]);
      part.position.set(-0.42 + i * 0.42, 1.03, 0);
      part.rotation.y = i * 0.4;
      part.castShadow = true;
      rack.add(part);
    }
    group.add(rack);
  }

  /* ------------------------------ status towers ------------------------------ */
  const stackLights = [];
  const makeStackLight = (parent, x, y, z) => {
    const mats = [
      new THREE.MeshStandardMaterial({ color: 0x552222, emissive: 0xff2f2f, emissiveIntensity: 0.25, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x554711, emissive: 0xffb21f, emissiveIntensity: 0.25, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0x1e5530, emissive: 0x37e07a, emissiveIntensity: 0.85, roughness: 0.4 }),
    ];
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.7, 6), darkSteel);
    pole.position.set(x, y + 0.35, z);
    parent.add(pole);
    mats.forEach((material, i) => {
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.2, 10), material);
      lamp.position.set(x, y + 0.78 + i * 0.22, z);
      parent.add(lamp);
    });
    stackLights.push(mats);
  };

  /* ---------------------------------- AGV ---------------------------------- */
  const agvWood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 });
  const agv = new THREE.Group();
  agv.position.set(-22, 0, 12.6);
  {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 3.4), mat(0xd8dde1, { metalness: 0.4, roughness: 0.45 }));
    body.position.y = 0.5;
    body.castShadow = true;
    agv.add(body);
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.28, 3.5), darkSteel);
    skirt.position.y = 0.24;
    agv.add(skirt);
    const pallet = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 2.1), agvWood);
    pallet.position.y = 0.85;
    pallet.castShadow = true;
    agv.add(pallet);
    for (let i = 0; i < 3; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 0.7), i === 1 ? pieceMats[1] : agvWood);
      box.position.set(i === 2 ? 0.45 : -0.4, 1.23, -0.6 + i * 0.6);
      box.rotation.y = i * 0.5;
      box.castShadow = true;
      agv.add(box);
    }
    const agvBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffc46b, emissive: 0xff9a1f, emissiveIntensity: 2.2 })
    );
    agvBeacon.position.set(0, 0.92, 1.55);
    agv.add(agvBeacon);
    agv.userData.beacon = agvBeacon;
    const wheels = [];
    for (const [wx, wz] of [[-1.05, -1.1], [1.05, -1.1], [-1.05, 1.1], [1.05, 1.1]]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.22, 12), rubber);
      wheel.position.set(wx, 0.28, wz);
      wheel.rotation.z = Math.PI / 2;
      agv.add(wheel);
      wheels.push(wheel);
    }
    agv.userData.wheels = wheels;
    group.add(agv);
  }
  const agvCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-17, 0, 13.4),
      new THREE.Vector3(0, 0, 12.9),
      new THREE.Vector3(17, 0, 13.3),
      new THREE.Vector3(19.2, 0, 18.4),
      new THREE.Vector3(0, 0, 19.6),
      new THREE.Vector3(-19.2, 0, 18.6),
    ],
    true,
    'catmullrom',
    0.35
  );
  let agvT = 0.52;

  /* ------------------------------ CNC machine ------------------------------ */
  const cnc = new THREE.Group();
  cnc.position.set(20, 0.4, -7.2);
  const cncBody = new THREE.Mesh(new THREE.BoxGeometry(8, 5.4, 5.6), mat(0x5f6f7d, { metalness: 0.55, roughness: 0.45 }));
  cncBody.position.y = 2.7;
  cncBody.castShadow = true;
  cncBody.receiveShadow = true;
  cnc.add(cncBody);

  const windowMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.4), glass);
  windowMesh.position.set(0, 3.35, 2.82);
  cnc.add(windowMesh);
  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(6, 0.16, 0.16), darkSteel);
  windowFrame.position.set(0, 2.1, 2.86);
  cnc.add(windowFrame);

  const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.5, 0.12), darkSteel);
  frontPanel.position.set(0, 1.28, 2.87);
  cnc.add(frontPanel);
  for (let i = 0; i < 5; i++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 0.05), steel);
    vent.position.set(-2.1 + i * 1.05, 1.42, 2.94);
    cnc.add(vent);
  }
  const hazard = new THREE.Mesh(new THREE.BoxGeometry(6.9, 0.18, 0.08), yellow);
  hazard.position.set(0, 0.55, 2.9);
  cnc.add(hazard);
  const cncBeacon = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xff7a4a, emissive: 0xff4a1a, emissiveIntensity: 2 })
  );
  cncBeacon.position.set(3.4, 5.6, 2.6);
  cnc.add(cncBeacon);

  const machineTable = new THREE.Mesh(new THREE.BoxGeometry(5, 0.35, 2.2), steel);
  machineTable.position.set(0, 1.5, 0.3);
  cnc.add(machineTable);

  const spindleColumn = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3, 1.1), darkSteel);
  spindleColumn.position.set(0, 3.1, -1.3);
  cnc.add(spindleColumn);

  const spindle = new THREE.Group();
  spindle.position.set(0, 3.2, 0.5);
  cnc.add(spindle);
  const spindleHead = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 1.25, 14), steel);
  spindleHead.position.y = -0.6;
  spindle.add(spindleHead);
  const tool = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.4, 8), mat(0xd7dde2, { metalness: 0.9, roughness: 0.2 }));
  tool.position.y = -1.4;
  spindle.add(tool);

  const cncPart = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 0.9), pieceMats[0]);
  cncPart.position.set(0, 1.85, 0.5);
  cnc.add(cncPart);

  const machineLamp = new THREE.PointLight(0x9fd8ff, 10, 12, 2);
  machineLamp.position.set(0, 4.2, 0.6);
  cnc.add(machineLamp);

  const screenMat = new THREE.MeshBasicMaterial({ color: 0x5fd6ff });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), screenMat);
  screen.position.set(3.35, 3.6, 2.83);
  cnc.add(screen);

  group.add(cnc);

  /* ------------------------------ press brake ------------------------------ */
  const press = new THREE.Group();
  press.position.set(-21, 0.4, -7.4);
  const pressBase = new THREE.Mesh(new THREE.BoxGeometry(5, 0.9, 3.4), darkSteel);
  pressBase.position.y = 0.45;
  pressBase.castShadow = true;
  press.add(pressBase);
  for (const side of [-1, 1]) {
    const upright = new THREE.Mesh(new THREE.BoxGeometry(0.7, 5.6, 1.2), steel);
    upright.position.set(side * 2, 3.1, -0.7);
    upright.castShadow = true;
    press.add(upright);
  }
  const pressTop = new THREE.Mesh(new THREE.BoxGeometry(5, 0.8, 2.4), steel);
  pressTop.position.set(0, 5.9, -0.2);
  pressTop.castShadow = true;
  press.add(pressTop);
  const ram = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.7, 1.7), orange);
  ram.position.set(0, 4.4, 0.2);
  ram.castShadow = true;
  press.add(ram);
  group.add(press);
  makeStackLight(cnc, 3.9, 5.5, 2.3);
  makeStackLight(press, 2.35, 5.9, -0.2);

  /* ------------------------------- gantry crane ------------------------------- */
  for (const z of [-9.3, 9.3]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(59, 0.28, 0.28), steel);
    rail.position.set(0, 8.95, z);
    group.add(rail);
  }

  const crane = new THREE.Group();
  const girder = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 21), yellow);
  girder.position.y = 9.4;
  girder.castShadow = true;
  crane.add(girder);

  const trolley = new THREE.Group();
  trolley.position.set(0, 8.95, 3);
  const trolleyBody = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.55, 1.7), darkSteel);
  trolleyBody.position.y = 0.05;
  trolley.add(trolleyBody);

  // hoist: cable + hook + hanging crate (reach animates during the lift cycle)
  const hoist = new THREE.Group();
  trolley.add(hoist);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 6), darkSteel);
  hoist.add(cable);
  const hookBlock = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.36, 0.55), darkSteel);
  hoist.add(hookBlock);
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 8, 14), yellow);
  hook.rotation.x = Math.PI / 2;
  hoist.add(hook);

  const hangingCrate = new THREE.Group();
  const crateBox = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.15, 1.5), new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 }));
  crateBox.castShadow = true;
  crateBox.receiveShadow = true;
  hangingCrate.add(crateBox);
  for (const side of [-1, 1]) {
    const sling = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.95, 4), darkSteel);
    sling.position.set(side * 0.62, 1.0, 0);
    sling.rotation.z = side * 0.55;
    hangingCrate.add(sling);
  }
  hoist.add(hangingCrate);

  crane.add(trolley);
  group.add(crane);

  /* -------------------------- press outfeed + trays -------------------------- */
  const pressTray = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, 2.2), steel);
  pressTray.position.set(0, 0.95, 2.4);
  pressTray.receiveShadow = true;
  press.add(pressTray);
  const pressPart = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.35, 0.7), pieceMats[1]);
  pressPart.position.set(0, 1.18, 1.9);
  pressPart.castShadow = true;
  press.add(pressPart);

  const cncOutTray = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 1.6), steel);
  cncOutTray.position.set(0, 1.35, 3.5);
  cncOutTray.receiveShadow = true;
  cnc.add(cncOutTray);
  const cncOutPart = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.42, 0.72), pieceMats[0]);
  cncOutPart.position.set(0, 1.63, 3.15);
  cncOutPart.castShadow = true;
  cnc.add(cncOutPart);

  /* -------------------------------- props -------------------------------- */
  const crateMat = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.9 });
  const propGroup = new THREE.Group();
  const crateSpots = [
    [-26, -8, 1], [-25, -8, 2], [-24, -8, 1], [-26, -6.4, 1], [25, -8, 1], [24, -8, 2],
  ];
  for (const [x, z, level] of crateSpots) {
    for (let i = 0; i < level; i++) {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.1, 1.5), crateMat);
      crate.position.set(x + (i % 2 ? 0.15 : 0), 0.95 + i * 1.12, z + (i % 2 ? 0.2 : 0));
      crate.rotation.y = i * 0.16;
      crate.castShadow = true;
      crate.receiveShadow = true;
      propGroup.add(crate);
    }
  }

  const barrelColors = [0xc25a2a, 0x3b6d8c, 0xb08d2e, 0x4c7a52];
  const barrelSpots = [
    [-28.5, -5.5], [-28.5, -3.8], [-28.5, -2.1], [28, -5.6], [28, -3.8], [27, -9],
  ];
  barrelSpots.forEach(([x, z], i) => {
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.25, 14), mat(barrelColors[i % 4], { metalness: 0.45, roughness: 0.5 }));
    barrel.position.set(x, 1.05, z);
    barrel.castShadow = true;
    propGroup.add(barrel);
  });

  // control console
  const console = new THREE.Group();
  console.position.set(-24, 0.4, -9.6);
  const consoleBody = new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.5, 1.1), darkSteel);
  consoleBody.position.y = 0.75;
  console.add(consoleBody);
  for (const x of [-1.2, 0, 1.2]) {
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.62), new THREE.MeshBasicMaterial({ color: 0x58d2ff }));
    scr.position.set(x, 1.75, 0.58);
    scr.rotation.x = -0.35;
    console.add(scr);
  }
  const consoleSlope = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.14, 1.2), steel);
  consoleSlope.position.set(0, 1.6, 0.15);
  consoleSlope.rotation.x = -0.35;
  console.add(consoleSlope);
  propGroup.add(console);
  group.add(propGroup);

  /* -------------------------------- chimney -------------------------------- */
  const chimneyMat = mat(0x8e989f, { metalness: 0.5, roughness: 0.6 });
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.5, 21, 18), chimneyMat);
  chimney.position.set(-30, 10.5, -16);
  chimney.castShadow = true;
  group.add(chimney);
  for (const y of [15.5, 18.5]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.7, 18), mat(0xb7472f, { metalness: 0.3, roughness: 0.7 }));
    band.position.set(-30, y, -16);
    group.add(band);
  }
  const chimneyTop = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.2, 0.5, 18), darkSteel);
  chimneyTop.position.set(-30, 21, -16);
  group.add(chimneyTop);

  const smoke = createSmoke({
    count: 46,
    origin: new THREE.Vector3(-30, 21.4, -16),
    spread: 1.4,
    rise: 2.2,
    size: 5.4,
    opacity: 0.22,
  });
  group.add(smoke.points);

  const sparks = createSparks({
    count: 64,
    origin: new THREE.Vector3(0, 2.05, 4.2),
    power: 2.2,
  });
  group.add(sparks.points);

  const cncSparks = createSparks({
    count: 60,
    origin: new THREE.Vector3(20, 2.2, -6.5),
    power: 1.3,
    color: 0xffd27a,
  });
  group.add(cncSparks.points);

  /* -------------------------------- forecourt -------------------------------- */
  const apron = new THREE.Mesh(new THREE.BoxGeometry(38, 0.12, 20), concrete);
  apron.position.set(0, 0.06, 21);
  apron.receiveShadow = true;
  group.add(apron);

  const bollardMat = mat(0xe0b23a, { roughness: 0.6 });
  for (const x of [-16, -8, 8, 16]) {
    const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.1, 8), bollardMat);
    bollard.position.set(x, 0.6, 30);
    bollard.castShadow = true;
    group.add(bollard);
  }

  // roof beacon
  const beaconMat = new THREE.MeshStandardMaterial({ color: 0xffb04a, emissive: 0xff7a1a, emissiveIntensity: 2 });
  const roofBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), beaconMat);
  roofBeacon.position.set(26, 12.7, -10);
  group.add(roofBeacon);

  /* ------------------------- work-order quest props ------------------------- */
  const questAmber = new THREE.MeshStandardMaterial({
    color: 0xffc46b, emissive: 0xff8a2a, emissiveIntensity: 1.0, roughness: 0.35, metalness: 0.45,
  });

  // Kiosk screen: redraws its status text when the quest advances.
  const kioskCanvas = document.createElement('canvas');
  kioskCanvas.width = 512;
  kioskCanvas.height = 360;
  const kioskCtx = kioskCanvas.getContext('2d');
  const kioskTex = new THREE.CanvasTexture(kioskCanvas);
  kioskTex.colorSpace = THREE.SRGBColorSpace;
  const drawKioskScreen = (mode = 'idle') => {
    const c = kioskCtx;
    c.fillStyle = '#050e16';
    c.fillRect(0, 0, 512, 360);
    c.strokeStyle = '#ffb457';
    c.lineWidth = 8;
    c.strokeRect(10, 10, 492, 340);
    c.fillStyle = 'rgba(255,180,87,0.14)';
    c.fillRect(24, 24, 464, 64);
    c.fillStyle = '#ffd7a0';
    c.font = '600 22px "Bahnschrift", "Microsoft YaHei", sans-serif';
    c.fillText('WORK ORDER · LINE 04', 40, 62);
    c.fillStyle = '#fff3dd';
    c.font = '700 64px "Bahnschrift", sans-serif';
    c.fillText('WO-2049-07', 40, 148);
    c.fillStyle = '#ffc46b';
    c.font = '600 34px "Microsoft YaHei", sans-serif';
    c.fillText('金工件试运行', 40, 206);
    c.fillStyle = mode === 'done' ? '#8ef0a8' : mode === 'active' ? '#ffd36b' : '#7fe7ff';
    c.font = '600 26px "Microsoft YaHei", sans-serif';
    c.fillText(
      mode === 'done' ? '● 已完成 · 验收通过'
        : mode === 'active' ? '● 执行中 · 请按指引操作'
          : '● 待接取 · 点击此处',
      40, 258,
    );
    c.fillStyle = 'rgba(200,230,245,0.55)';
    c.font = '20px "Consolas", monospace';
    c.fillText('TAP TO ACCEPT  /  CAPACITY 120 PCS', 40, 308);
    kioskTex.needsUpdate = true;
  };
  drawKioskScreen('idle');

  const kiosk = new THREE.Group();
  kiosk.position.set(10.8, 0, 14.6);
  {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.95, 0.5, 12), darkSteel);
    base.position.y = 0.25;
    base.castShadow = true;
    kiosk.add(base);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.2, 0.18), steel);
    post.position.y = 1.55;
    post.castShadow = true;
    kiosk.add(post);
    const head = new THREE.Group();
    head.position.y = 3.0;
    head.rotation.x = -0.14;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.9, 0.26), darkSteel);
    frame.castShadow = true;
    head.add(frame);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.42, 1.62),
      new THREE.MeshBasicMaterial({ map: kioskTex, toneMapped: false }),
    );
    screen.position.z = 0.14;
    head.add(screen);
    kiosk.add(head);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6), steel);
    mast.position.y = 4.15;
    kiosk.add(mast);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), questAmber);
    lamp.position.y = 4.55;
    kiosk.add(lamp);
  }
  group.add(kiosk);

  // Line control console near the front bay.
  const controlCanvas = document.createElement('canvas');
  controlCanvas.width = 384;
  controlCanvas.height = 160;
  const controlCtx = controlCanvas.getContext('2d');
  const controlTex = new THREE.CanvasTexture(controlCanvas);
  controlTex.colorSpace = THREE.SRGBColorSpace;
  controlCtx.fillStyle = '#040c12';
  controlCtx.fillRect(0, 0, 384, 160);
  controlCtx.strokeStyle = '#7fe7ff';
  controlCtx.lineWidth = 4;
  controlCtx.strokeRect(6, 6, 372, 148);
  controlCtx.fillStyle = '#7fe7ff';
  controlCtx.font = '600 26px "Bahnschrift", sans-serif';
  controlCtx.fillText('LINE CONTROL', 20, 44);
  controlCtx.fillStyle = '#8ef0a8';
  controlCtx.font = '600 22px "Microsoft YaHei", sans-serif';
  controlCtx.fillText('● READY · 待加急', 20, 88);
  controlCtx.fillStyle = 'rgba(180,230,245,0.55)';
  controlCtx.font = '16px "Consolas", monospace';
  controlCtx.fillText('TAKT 2.6s   OEE 94.2%', 20, 126);
  controlTex.needsUpdate = true;

  const consoleGroup = new THREE.Group();
  consoleGroup.position.set(-7, 0, 10.6);
  {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.15, 1.0), steel);
    body.position.y = 0.58;
    body.castShadow = true;
    body.receiveShadow = true;
    consoleGroup.add(body);
    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(1.95, 0.78),
      new THREE.MeshBasicMaterial({ map: controlTex, toneMapped: false }),
    );
    panel.position.set(0, 1.12, 0.51);
    consoleGroup.add(panel);
    const button = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.1, 14),
      new THREE.MeshStandardMaterial({ color: 0xffb457, emissive: 0xff7a1a, emissiveIntensity: 1.4 }),
    );
    button.rotation.x = Math.PI / 2;
    button.position.set(0.78, 0.66, 0.53);
    consoleGroup.add(button);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.1, 1.1), questAmber);
    trim.position.y = 1.16;
    consoleGroup.add(trim);
  }
  group.add(consoleGroup);

  // The special golden workpiece that travels the line during the quest.
  const goldenMat = new THREE.MeshStandardMaterial({
    color: 0xffd15a, emissive: 0xff8f1a, emissiveIntensity: 0.9, roughness: 0.28, metalness: 0.85,
  });
  const goldenPart = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.72, 1.0), goldenMat);
  goldenPart.position.set(-26.5, 1.8, 4);
  goldenPart.visible = false;
  goldenPart.castShadow = true;
  group.add(goldenPart);

  setShadows(group);

  /* ------------------------- quest markers & sparks ------------------------- */
  const makeQuestLabel = (text) => {
    const texture = makeCanvasTexture(512, 128, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      const r = 24;
      ctx.beginPath();
      ctx.moveTo(r, 8);
      ctx.lineTo(w - r, 8);
      ctx.quadraticCurveTo(w - 8, 8, w - 8, r);
      ctx.lineTo(w - 8, h - r);
      ctx.quadraticCurveTo(w - 8, h - 8, w - r, h - 8);
      ctx.lineTo(r, h - 8);
      ctx.quadraticCurveTo(8, h - 8, 8, h - r);
      ctx.lineTo(8, r);
      ctx.quadraticCurveTo(8, 8, r, 8);
      ctx.closePath();
      ctx.fillStyle = 'rgba(5,13,20,0.9)';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#ffc46b';
      ctx.stroke();
      ctx.fillStyle = '#ffe2b0';
      ctx.font = '600 44px "Microsoft YaHei", "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, h / 2 + 3);
    });
    texture.wrapS = THREE.ClampToEdgeWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture, transparent: true, depthTest: false, depthWrite: false,
    }));
    sprite.scale.set(7.6, 1.9, 1);
    sprite.renderOrder = 40;
    return sprite;
  };

  const QUEST_ORDER = ['order', 'hopper', 'panel', 'outfeed'];
  const QUEST_LABELS = {
    order: '1 · 接取工单', hopper: '2 · 确认原料', panel: '3 · 产线加急', outfeed: '4 · 验收成品',
  };
  const questTargets = {};
  const questHits = [];
  const addQuestTarget = (key, pos, radius) => {
    const marker = new THREE.Group();
    marker.position.set(pos[0], pos[1], pos[2]);
    marker.visible = false;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.055, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: 0.85, depthTest: false }),
    );
    ring.rotation.x = Math.PI / 2;
    marker.add(ring);
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.3, 0),
      new THREE.MeshStandardMaterial({ color: 0xffd27a, emissive: 0xff9a2e, emissiveIntensity: 1.6, roughness: 0.3 }),
    );
    gem.position.y = 1.1;
    marker.add(gem);
    const label = makeQuestLabel(QUEST_LABELS[key]);
    label.position.y = 2.15;
    marker.add(label);
    group.add(marker);
    const hit = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 12, 10),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, depthTest: false }),
    );
    hit.position.set(pos[0], pos[1], pos[2]);
    hit.userData.quest = key;
    hit.userData.enabled = false;
    group.add(hit);
    questHits.push(hit);
    questTargets[key] = { marker, ring, gem, label, hit, baseY: pos[1] };
  };
  addQuestTarget('order', [10.8, 4.2, 14.6], 2.2);
  addQuestTarget('hopper', [-28.2, 4.4, 4], 2.2);
  addQuestTarget('panel', [-7, 1.9, 10.6], 1.8);
  addQuestTarget('outfeed', [27.2, 2.0, 4], 2.2);

  const questSparks = createSparks({
    count: 96,
    origin: new THREE.Vector3(27, 2.3, 4),
    power: 5.6,
    color: 0xffd36b,
  });
  questSparks.points.visible = false;
  group.add(questSparks.points);

  let lineMode = 'run';
  let lineMotion = 0;
  let celebrateTimer = 0;
  let goldenX = -26.5;
  let goldenMoving = false;

  function setLineMode(mode) {
    if (!['run', 'boost', 'pause'].includes(mode)) return lineMode;
    lineMode = mode;
    drawDash();
    return lineMode;
  }

  function setQuestStep(step) {
    for (let i = 0; i < QUEST_ORDER.length; i++) {
      const key = QUEST_ORDER[i];
      const target = questTargets[key];
      const active = step < 0 ? key === 'order' : step === i;
      target.marker.visible = active;
      target.hit.userData.enabled = active;
    }
    drawKioskScreen(step >= 4 ? 'done' : step >= 0 ? 'active' : 'idle');
  }

  function dropGoldenPart() {
    goldenPart.visible = true;
    goldenPart.userData.ready = false;
    goldenMoving = true;
    goldenX = -26.5;
    goldenPart.position.set(goldenX, 1.8, 4);
  }

  function celebrate() {
    celebrateTimer = 2.8;
    questSparks.points.visible = true;
  }

  function grantReward() {
    produced += 120;
    drawDash();
  }

  const beltOffset = { x: 0 };
  const tempVec = new THREE.Vector3();
  const ease = (t) => t * t * (3 - 2 * t);
  const lerpNum = (a, b, t) => a + (b - a) * t;

  // pick -> lift -> place -> return choreography for the three robot cells
  const robotKeys = [
    { t: 0.00, s: 0.00, sh: -0.34, el: -0.70, wr: 0.90, g: 0 },
    { t: 0.13, s: 0.00, sh: -1.16, el: -1.06, wr: 2.18, g: 0 },
    { t: 0.21, s: 0.00, sh: -1.34, el: -1.34, wr: 2.62, g: 1 },
    { t: 0.31, s: 0.02, sh: -1.34, el: -1.34, wr: 2.62, g: 1 },
    { t: 0.44, s: 0.34, sh: -0.76, el: -1.28, wr: 1.92, g: 1 },
    { t: 0.58, s: 0.86, sh: -1.08, el: -1.16, wr: 2.40, g: 1 },
    { t: 0.66, s: 0.86, sh: -1.08, el: -1.16, wr: 2.40, g: 0 },
    { t: 0.80, s: 0.28, sh: -0.52, el: -0.84, wr: 1.18, g: 0 },
    { t: 1.00, s: 0.00, sh: -0.34, el: -0.70, wr: 0.90, g: 0 },
  ];
  const samplePose = (c) => {
    for (let i = 0; i < robotKeys.length - 1; i++) {
      const a = robotKeys[i];
      const b = robotKeys[i + 1];
      if (c >= a.t && c <= b.t) {
        const k = (c - a.t) / Math.max(0.0001, b.t - a.t);
        const e = ease(k);
        return {
          s: lerpNum(a.s, b.s, e),
          sh: lerpNum(a.sh, b.sh, e),
          el: lerpNum(a.el, b.el, e),
          wr: lerpNum(a.wr, b.wr, e),
          g: lerpNum(a.g, b.g, e),
        };
      }
    }
    return robotKeys[robotKeys.length - 1];
  };

  function update(time, dt, night) {
    const rate = lineMode === 'pause' ? 0 : lineMode === 'boost' ? 1.6 : 1;
    lineMotion += dt * rate;
    const motion = lineMotion;
    // indexing conveyor: advance, then dwell while the robots pick
    const TAKT = 2.6;
    const STEP = 4.8;
    const beltPhase = (motion % TAKT) / TAKT;
    const advancing = beltPhase < 0.66;
    const beltAdvance = advancing ? ease(beltPhase / 0.66) : 1;
    const beltDistance = Math.floor(motion / TAKT) * STEP + STEP * beltAdvance;
    beltTex.offset.x = -(beltDistance / STEP) * 0.55;
    for (const roller of rollers) roller.rotation.x -= dt * rate * (advancing ? 3.1 : 0.2);

    for (let i = 0; i < workpieces.length; i++) {
      const piece = workpieces[i];
      const x = -26.5 + ((i * 4.6 + beltDistance) % 53);
      piece.position.x = x;
      const fade = Math.min(1, (x + 26.5) / 3.2, (27.6 - x) / 2.2);
      const dropIn = x < -24 ? Math.min(1, (-24 - x) / 3) * 1.05 : 0;
      const dropOut = x > 25 ? Math.min(1, (x - 25) / 2.4) * 1.5 : 0;
      piece.position.y = 1.82 + dropIn - dropOut;
      piece.scale.setScalar(Math.max(0.001, fade));
      piece.rotation.y += dt * rate * 0.2;
    }

    // robots stay in lockstep with the conveyor takt
    for (let i = 0; i < robots.length; i++) {
      const r = robots[i];
      const c = ((motion / r.period + r.offset) % 1 + 1) % 1;
      const pose = samplePose(c);
      r.swivel.rotation.y = pose.s;
      r.shoulder.rotation.z = pose.sh;
      r.elbow.rotation.z = pose.el;
      r.wrist.rotation.z = pose.wr;
      const spread = 0.25 - pose.g * 0.09;
      r.fingers[0].position.x = -spread;
      r.fingers[1].position.x = spread;
      r.held.scale.setScalar(pose.g > 0.5 ? 1 : 0.001);
      r.beacon.material.emissiveIntensity = 0.7 + (Math.sin(time * 5 + i * 2) * 0.5 + 0.5) * 1.4;
    }

    // CNC: rapid approach, cutting dwell with sparks, retract + part outfeed
    const cncCycle = (motion * 0.13) % 1;
    const cutting = cncCycle > 0.28 && cncCycle < 0.72;
    const cncPlunge = cncCycle < 0.28
      ? ease(cncCycle / 0.28)
      : cncCycle < 0.72 ? 1 : 1 - ease((cncCycle - 0.72) / 0.28);
    spindle.position.y = 3.2 - cncPlunge * 1.05;
    spindle.rotation.y += dt * rate * (7 + cncPlunge * 18);
    cncPart.rotation.y += dt * rate * 0.4;
    cncSparks.points.visible = cutting && rate > 0;
    if (cutting && rate > 0) cncSparks.update(dt);
    const outK = ((motion * 0.13 + 0.72) % 1);
    cncOutPart.position.z = 3.15 + ease(Math.min(1, outK / 0.5)) * 1.05;
    cncOutPart.position.y = 1.63 - Math.max(0, (outK - 0.5)) * 1.4;
    cncOutPart.scale.setScalar(outK > 0.62 ? Math.max(0.001, 1 - (outK - 0.62) / 0.2) : 1);
    for (let i = 0; i < stackLights[0].length; i++) {
      const base = i === 2 ? 0.9 : 0.16;
      stackLights[0][i].emissiveIntensity = base + (i === 1 && cutting ? 0.6 + Math.sin(time * 12) * 0.5 : 0);
    }

    // press: stroke + dwell, then eject a formed part onto the tray
    const pressCycle = (motion * 0.55) % 1;
    const stroke = pressCycle < 0.5 ? pressCycle * 2 : (1 - pressCycle) * 2;
    ram.position.y = 5.15 - Math.sin(stroke * Math.PI) * 2.25;
    const eject = ((motion * 0.55 + 0.38) % 1);
    const ejectK = ease(Math.min(1, eject / 0.55));
    pressPart.position.z = 1.9 + ejectK * 1.6;
    pressPart.position.y = 1.18 + Math.sin(Math.min(1, eject / 0.3) * Math.PI) * 0.1;
    pressPart.rotation.y = ejectK * 0.5;
    pressPart.scale.setScalar(eject > 0.82 ? Math.max(0.001, 1 - (eject - 0.82) / 0.14) : 1);
    const ramDown = stroke > 0.86;
    for (let i = 0; i < stackLights[1].length; i++) {
      if (i === 0) stackLights[1][i].emissiveIntensity = ramDown ? 1.5 : 0.16;
      else if (i === 1) stackLights[1][i].emissiveIntensity = ramDown ? 0.16 : 0.55 + Math.sin(time * 8) * 0.25;
      else stackLights[1][i].emissiveIntensity = 0.16;
    }

    // gantry crane: traverse + lower/lift cycle carrying a crate
    crane.position.x = Math.sin(motion * 0.11) * 18;
    trolley.position.z = Math.sin(motion * 0.42 + 1.2) * 7.5;
    trolley.position.y = 8.95 + Math.sin(motion * 0.8) * 0.12;
    const craneCycle = (motion * 0.05) % 1;
    let reach;
    if (craneCycle < 0.24) reach = 2.6;
    else if (craneCycle < 0.4) reach = lerpNum(2.6, 6.85, ease((craneCycle - 0.24) / 0.16));
    else if (craneCycle < 0.6) reach = 6.85;
    else if (craneCycle < 0.76) reach = lerpNum(6.85, 2.6, ease((craneCycle - 0.6) / 0.16));
    else reach = 2.6;
    cable.scale.y = reach;
    cable.position.y = -reach / 2;
    hook.position.y = -reach;
    hookBlock.position.y = -reach + 0.32;
    hangingCrate.position.y = -reach - 1.05;
    hangingCrate.rotation.z = Math.sin(motion * 0.9) * 0.035;
    hook.rotation.z = Math.sin(motion * 1.1) * 0.12;

    // AGV pallet shuttle
    agvT = (agvT + dt * rate * 0.02) % 1;
    const agvP = agvCurve.getPointAt(agvT, agvPoint);
    const agvTan = agvCurve.getTangentAt(agvT, agvTangent);
    agv.position.set(agvP.x, 0.02 + Math.sin(motion * 2.4) * 0.01, agvP.z);
    const agvHeading = Math.atan2(agvTan.x, agvTan.z);
    let agvDelta = agvHeading - agv.rotation.y;
    agvDelta = Math.atan2(Math.sin(agvDelta), Math.cos(agvDelta));
    agv.rotation.y += agvDelta * Math.min(1, dt * 3.2);
    for (const wheel of agv.userData.wheels) wheel.rotation.x -= dt * rate * 3.4;
    agv.userData.beacon.material.emissiveIntensity = 0.8 + (Math.sin(time * 6) * 0.5 + 0.5) * 3.2;

    sparks.update(dt);
    smoke.update(dt);

    roofBeacon.rotation.y += dt;
    beaconMat.emissiveIntensity = 1.2 + (Math.sin(time * 4) * 0.5 + 0.5) * 1.8;

    interiorLight.intensity = 30 + night * 28;
    lineLightA.intensity = 16 + night * 14;
    lineLightB.intensity = 16 + night * 14;
    machineLamp.intensity = 8 + night * 12;
    lampMat.emissiveIntensity = 0.7 + night * 1.6;
    skylightMat.emissiveIntensity = 0.35 + night * 0.55;

    // golden workpiece riding the indexing conveyor during the work-order quest
    if (goldenMoving) {
      goldenX += dt * rate * 9;
      if (goldenX >= 27.2) {
        goldenX = 27.2;
        goldenMoving = false;
        goldenPart.userData.ready = true;
      }
      goldenPart.position.set(goldenX, 1.8 + Math.sin(time * 3.2) * 0.05, 4);
      goldenPart.rotation.y += dt * rate * 1.1;
      goldenMat.emissiveIntensity = 0.9 + Math.sin(time * 4.5) * 0.35;
    }
    if (celebrateTimer > 0) {
      celebrateTimer -= dt;
      questSparks.update(dt);
      if (celebrateTimer <= 0) questSparks.points.visible = false;
    }

    // pulsing guide markers for the current quest step
    for (const key of QUEST_ORDER) {
      const target = questTargets[key];
      if (!target.marker.visible) continue;
      target.ring.rotation.z += dt * 0.9;
      target.gem.rotation.y += dt * 1.8;
      target.gem.position.y = 1.1 + Math.sin(time * 2.6) * 0.14;
      target.marker.position.y = target.baseY + Math.sin(time * 1.6) * 0.06;
    }

    if (motion - lastDash > 0.5) {
      produced += 1;
      drawDash();
      lastDash = motion;
    }
    idlePerson(operator, time);
    idlePerson(inspector, time + 1.7);
  }

  /* --------------------------- production dashboard --------------------------- */
  let produced = 12480;
  let lastDash = -10;
  const dashCanvas = document.createElement('canvas');
  dashCanvas.width = 512;
  dashCanvas.height = 160;
  const dashCtx = dashCanvas.getContext('2d');
  const dashTex = new THREE.CanvasTexture(dashCanvas);
  dashTex.colorSpace = THREE.SRGBColorSpace;
  const drawDash = () => {
    const c = dashCtx;
    c.fillStyle = '#04070b';
    c.fillRect(0, 0, 512, 160);
    c.fillStyle = '#0c1822';
    c.fillRect(6, 6, 500, 148);
    c.strokeStyle = '#2ea8c7';
    c.lineWidth = 3;
    c.strokeRect(6, 6, 500, 148);
    c.fillStyle = '#6fe3ff';
    c.font = 'bold 21px Consolas, monospace';
    c.fillText('PRODUCTION MONITOR', 22, 40);
    c.fillStyle = '#b6f0ff';
    c.font = 'bold 54px Consolas, monospace';
    c.fillText(String(produced).padStart(6, '0'), 22, 100);
    c.fillStyle = '#4c7c8f';
    c.font = '15px Consolas, monospace';
    c.fillText('OUTPUT / SHIFT', 24, 126);
    c.fillStyle = '#ffc46b';
    c.font = 'bold 17px Consolas, monospace';
    c.fillText(lineMode === 'pause' ? 'TAKT  --' : lineMode === 'boost' ? 'TAKT 1.6s' : 'TAKT 2.6s', 336, 62);
    c.fillStyle = '#7ddf9a';
    c.fillText('OEE 94.2%', 336, 92);
    c.fillStyle = lineMode === 'pause' ? '#ff9a7a' : lineMode === 'boost' ? '#ffd36b' : '#6fe3ff';
    c.fillText(lineMode === 'pause' ? 'LINE 04 HOLD' : lineMode === 'boost' ? 'LINE 04 BOOST' : 'LINE 04 RUN', 336, 122);
    dashTex.needsUpdate = true;
  };
  drawDash();
  const dashBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(11.6, 3.6),
    new THREE.MeshBasicMaterial({ map: dashTex, toneMapped: false })
  );
  dashBoard.position.set(-18.5, 8.2, -11.42);
  group.add(dashBoard);
  const dashFrame = new THREE.Mesh(new THREE.BoxGeometry(12.1, 4.1, 0.12), darkSteel);
  dashFrame.position.set(-18.5, 8.2, -11.48);
  group.add(dashFrame);

  /* ------------------------------- operators ------------------------------- */
  const operator = createPerson({ shirt: 0xf0a23c, pants: 0x2c3444, facing: Math.PI });
  operator.position.set(-24, 0.4, -8.0);
  operator.rotation.y = Math.PI;
  group.add(operator);
  const inspector = createPerson({ shirt: 0x4f8f6b, pants: 0x2c3444 });
  inspector.position.set(23.4, 0.4, -1.8);
  inspector.rotation.y = Math.PI + 0.4;
  group.add(inspector);

  setQuestStep(-1);

  return {
    group,
    update,
    setLineMode,
    setQuestStep,
    dropGoldenPart,
    celebrate,
    grantReward,
    get lineStatus() {
      return {
        mode: lineMode,
        rate: lineMode === 'pause' ? 0 : lineMode === 'boost' ? 1.6 : 1,
        motion: +lineMotion.toFixed(2),
        produced,
      };
    },
    get goldenReady() { return goldenPart.userData.ready === true; },
    questTargets,
    questHits,
    questTargetPosition(key) {
      const target = questTargets[key];
      return target ? target.hit.getWorldPosition(new THREE.Vector3()) : null;
    },
    debug: { agv, crane, hopper, kiosk, consoleGroup, goldenPart },
  };
}
