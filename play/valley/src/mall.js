import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createGlowSprite } from './effects.js';
import { animatePerson, personPalette, randomPerson } from './person.js';
import {
  asphaltTexture,
  beltTexture,
  concreteTexture,
  signTexture,
  tileTexture,
  woodTexture,
} from './textures.js';
import { createRng, setShadows } from './utils.js';

const mallPoint = new THREE.Vector3();
const mallTangent = new THREE.Vector3();

export function createMall() {
  const group = new THREE.Group();
  group.position.set(60, 0, 88);
  const rng = createRng(778899);

  const white = new THREE.MeshStandardMaterial({ color: 0xe8edf0, roughness: 0.6, metalness: 0.12 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2e353d, roughness: 0.45, metalness: 0.7 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xaab4bc, roughness: 0.35, metalness: 0.8 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x9fd4ee,
    transparent: true,
    opacity: 0.085,
    roughness: 0.05,
    metalness: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const railGlass = new THREE.MeshStandardMaterial({
    color: 0xc4e9ff,
    transparent: true,
    opacity: 0.1,
    roughness: 0.05,
    metalness: 0.2,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const floorMat = new THREE.MeshStandardMaterial({ map: tileTexture([12, 8]), roughness: 0.35, metalness: 0.05 });
  const upperFloorMat = new THREE.MeshStandardMaterial({ map: tileTexture([10, 6]), color: 0xdfe6e9, roughness: 0.4 });
  const concreteMat = new THREE.MeshStandardMaterial({ map: concreteTexture(6), color: 0xcfd5d8, roughness: 0.8 });

  /* ------------------------------- shell ------------------------------- */
  const base = new THREE.Mesh(new THREE.BoxGeometry(42, 0.5, 28), concreteMat);
  base.position.y = 0.25;
  base.receiveShadow = true;
  base.castShadow = true;
  group.add(base);

  const groundFloor = new THREE.Mesh(new THREE.BoxGeometry(39.6, 0.08, 25.6), floorMat);
  groundFloor.position.y = 0.53;
  groundFloor.receiveShadow = true;
  group.add(groundFloor);

  // back curtain wall (the mall is glazed front and back so the interior reads from both sides)
  const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(39.4, 9.0), glass);
  rearGlass.position.set(0, 5.0, 12.95);
  rearGlass.rotation.y = Math.PI;
  rearGlass.renderOrder = 6;
  group.add(rearGlass);
  for (let x = -20; x <= 20; x += 4) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.1, 9.3, 0.22), darkMetal);
    mullion.position.set(x, 5.0, 12.98);
    group.add(mullion);
  }
  for (const y of [4.7, 8.9]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(40, 0.18, 0.26), darkMetal);
    beam.position.set(0, y, 12.98);
    group.add(beam);
  }

  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 9.4, 26), white);
    wall.position.set(side * 19.75, 5.0, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  }

  const roof = new THREE.Mesh(new THREE.BoxGeometry(42, 0.65, 28), white);
  roof.position.y = 9.75;
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  for (const side of [-1, 1]) {
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(42, 1.0, 0.35), white);
    parapet.position.set(0, 10.3, side * 13.8);
    group.add(parapet);
    const sideParapet = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 27.6), white);
    sideParapet.position.set(side * 20.8, 10.3, 0);
    group.add(sideParapet);
  }

  // structural columns
  for (const x of [-19.5, -8.5, 8.5, 19.5]) {
    for (const z of [-12.7, 12.7]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.8, 9.6, 0.8), white);
      col.position.set(x, 4.9, z);
      col.castShadow = true;
      group.add(col);
    }
  }

  // second floor slabs (atrium in the middle)
  for (const side of [-1, 1]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(12, 0.45, 26), upperFloorMat);
    slab.position.set(side * 14, 4.75, 0);
    slab.castShadow = true;
    slab.receiveShadow = true;
    group.add(slab);

    const fascia = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.5, 0.5), white);
    fascia.position.set(side * 14, 4.75, -13.1);
    group.add(fascia);
  }

  // glass curtain wall
  const facade = new THREE.Mesh(new THREE.PlaneGeometry(39.4, 9.0), glass);
  facade.position.set(0, 5.0, -12.95);
  facade.renderOrder = 6;
  group.add(facade);

  for (let x = -20; x <= 20; x += 4) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.1, 9.3, 0.22), darkMetal);
    mullion.position.set(x, 5.0, -12.98);
    group.add(mullion);
  }
  for (const y of [4.7, 8.9]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(40, 0.18, 0.26), darkMetal);
    beam.position.set(0, y, -12.98);
    group.add(beam);
  }

  // entrance doors
  for (const side of [-1, 1]) {
    const doorGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), glass);
    doorGlass.position.set(side * 1.4, 2.25, -13.06);
    doorGlass.renderOrder = 7;
    group.add(doorGlass);
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.14, 0.2), darkMetal);
    doorFrame.position.set(side * 1.4, 4.0, -13.06);
    group.add(doorFrame);
    const vert = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.5, 0.2), steel);
    vert.position.set(side * 2.7, 2.3, -13.06);
    group.add(vert);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.08), steel);
    handle.position.set(side * 0.18, 2.1, -13.12);
    group.add(handle);
  }

  // canopy
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(18, 0.22, 4.4), glass);
  canopy.position.set(0, 4.1, -15.0);
  canopy.renderOrder = 6;
  group.add(canopy);
  const canopyFrame = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.16, 4.6), darkMetal);
  canopyFrame.position.set(0, 4.0, -15.0);
  group.add(canopyFrame);

  // roof sign
  const signBacking = new THREE.Mesh(new THREE.BoxGeometry(20.4, 3.5, 0.5), darkMetal);
  signBacking.position.set(0, 11.6, -12.9);
  group.add(signBacking);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(19.6, 3.1),
    new THREE.MeshBasicMaterial({
      map: signTexture('VALLEY MALL', '山谷商场 · SHOPPING & LIFE', { accent: '#7fd4ff', width: 1400, height: 300 }),
      toneMapped: false,
    })
  );
  sign.position.set(0, 11.6, -13.17);
  sign.rotation.y = Math.PI;
  group.add(sign);
  const rearSign = sign.clone();
  rearSign.position.set(0, 11.6, 13.22);
  rearSign.rotation.y = 0;
  group.add(rearSign);

  // facade neon
  const neon = new THREE.MeshStandardMaterial({
    color: 0x6fe2ff,
    emissive: 0x4fd2ff,
    emissiveIntensity: 1.3,
    roughness: 0.4,
  });
  const neonAmber = new THREE.MeshStandardMaterial({
    color: 0xffc46b,
    emissive: 0xffa63d,
    emissiveIntensity: 1.4,
    roughness: 0.4,
  });
  for (const y of [0.75, 4.55, 9.45]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(40, 0.08, 0.08), y === 4.55 ? neonAmber : neon);
    strip.position.set(0, y, -13.2);
    group.add(strip);
  }
  for (const side of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 9.0, 0.09), neon);
    strip.position.set(side * 19.8, 5.0, -13.15);
    group.add(strip);
  }

  // dark roof fascia
  for (const side of [-1, 1]) {
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(42.2, 0.34, 0.4), darkMetal);
    fascia.position.set(0, 9.98, side * 13.85);
    group.add(fascia);
    const sideFascia = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.34, 28), darkMetal);
    sideFascia.position.set(side * 20.9, 9.98, 0);
    group.add(sideFascia);
  }

  // canopy downlights
  const canopyLightMat = new THREE.MeshStandardMaterial({
    color: 0xffe6bd,
    emissive: 0xffb85c,
    emissiveIntensity: 1.2,
    roughness: 0.4,
  });
  for (const x of [-6, 0, 6]) {
    const lightStrip = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, 0.14), canopyLightMat);
    lightStrip.position.set(x, 3.86, -15.6);
    group.add(lightStrip);
  }

  // hanging atrium banners
  // Each banner sits between two facade mullions (the bays are 4 m wide), so the
  // mullions can never split the lettering (CINEMA used to read as "C NEMA").
  const bannerData = [
    { x: -14, title: 'CINEMA', sub: 'SCREEN 01 - 04', accent: '#ff8fc7' },
    { x: 14, title: 'KIDS ZONE', sub: 'PLAY & LEARN', accent: '#7fd4ff' },
  ];
  for (const data of bannerData) {
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 1.55),
      new THREE.MeshBasicMaterial({
        map: signTexture(data.title, data.sub, { accent: data.accent, width: 800, height: 340 }),
        side: THREE.DoubleSide,
        toneMapped: false,
      })
    );
    banner.position.set(data.x, 7.3, -1.5);
    banner.rotation.y = Math.PI;
    group.add(banner);
    for (const offset of [-1.2, 1.2]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.1, 5), darkMetal);
      cable.position.set(data.x + offset, 8.6, -1.5);
      group.add(cable);
    }
  }

  // atrium skylight
  const skylight = new THREE.Mesh(
    new THREE.BoxGeometry(15, 0.1, 24),
    new THREE.MeshStandardMaterial({ color: 0xcfeaff, emissive: 0xa9dcff, emissiveIntensity: 0.5, roughness: 0.3 })
  );
  skylight.position.set(0, 9.42, 0);
  group.add(skylight);

  /* ------------------------------ atrium railing ------------------------------ */
  for (const side of [-1, 1]) {
    const glassRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 24), railGlass);
    glassRail.position.set(side * 8, 5.52, 0);
    glassRail.renderOrder = 5;
    group.add(glassRail);
    const handrail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 24.2), darkMetal);
    handrail.position.set(side * 8, 6.12, 0);
    group.add(handrail);
  }

  // hanging banner lights over atrium
  const pendantMat = new THREE.MeshStandardMaterial({
    color: 0xffe9c4,
    emissive: 0xffd28a,
    emissiveIntensity: 1.6,
    roughness: 0.4,
  });
  for (const x of [-5, 0, 5]) {
    for (const z of [-7, 0, 7]) {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 5), darkMetal);
      cable.position.set(x, 8.7, z);
      group.add(cable);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), pendantMat);
      bulb.position.set(x, 7.95, z);
      group.add(bulb);
    }
  }

  /* ------------------------------ escalator ------------------------------ */
  const escalator = new THREE.Group();
  const escAngle = Math.atan2(4.2, 12);
  for (const side of [-1, 1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 13.4), steel);
    panel.position.set(side * 1.42, 2.85, 3);
    panel.rotation.x = escAngle;
    panel.castShadow = true;
    escalator.add(panel);
    const balustrade = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.9, 13.2), railGlass);
    balustrade.position.set(side * 1.42, 3.78, 3);
    balustrade.rotation.x = escAngle;
    balustrade.renderOrder = 5;
    escalator.add(balustrade);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 13.6), darkMetal);
    rail.position.set(side * 1.42, 4.25, 3);
    rail.rotation.x = escAngle;
    escalator.add(rail);
  }
  const steps = [];
  for (let i = 0; i < 14; i++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.16, 1.0), new THREE.MeshStandardMaterial({ color: 0x8f979d, metalness: 0.75, roughness: 0.35 }));
    step.castShadow = true;
    escalator.add(step);
    steps.push(step);
  }
  group.add(escalator);

  /* ------------------------------- shelves ------------------------------- */
  const shelfMat = new THREE.MeshStandardMaterial({ color: 0xdde3e6, roughness: 0.62, metalness: 0.2 });
  const shelfDark = new THREE.MeshStandardMaterial({ color: 0x4a5259, roughness: 0.55, metalness: 0.4 });
  const productGeo = new THREE.BoxGeometry(0.26, 0.34, 0.2);
  const productMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.65 });
  const productSpots = [];

  const addShelf = (x, z, facing) => {
    const unit = new THREE.Group();
    unit.position.set(x, 0.55, z);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.5, 9), shelfDark);
    back.position.set(-facing * 0.66, 1.3, 0);
    unit.add(back);
    for (const side of [-1, 1]) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.5, 0.1), shelfMat);
      board.position.set(0, 1.3, side * 4.5);
      unit.add(board);
    }
    for (let l = 0; l < 4; l++) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 9), shelfMat);
      board.position.set(0, 0.55 + l * 0.62, 0);
      unit.add(board);
      for (let c = 0; c < 12; c++) {
        for (let row = 0; row < 3; row++) {
          const product = new THREE.Object3D();
          product.position.set(
            x + facing * 0.18 + (row - 1) * 0.34,
            0.55 + 0.58 + l * 0.62,
            z - 4.1 + c * 0.75
          );
          product.rotation.y = rng.range(-0.4, 0.4);
          product.scale.set(0.65 + rng.range(0, 0.7), 0.55 + rng.range(0, 0.95), 0.65 + rng.range(0, 0.7));
          product.updateMatrix();
          productSpots.push(product);
        }
      }
    }
    unit.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    group.add(unit);
  };

  addShelf(-15.6, -1, 1);
  addShelf(-11.6, -1, 1);
  addShelf(11.6, -1, -1);
  addShelf(15.6, -1, -1);

  const products = new THREE.InstancedMesh(productGeo, productMat, productSpots.length);
  const productColors = [
    0xd95c4a, 0x4a86c9, 0xe3b23c, 0x54a06a, 0xc06fb0, 0xe08a3c,
    0x6fd0c8, 0xe5e5e5, 0xff8f6b, 0x8f7fe8, 0xf2d06b, 0x59b7a5,
  ];
  productSpots.forEach((obj, i) => {
    products.setMatrixAt(i, obj.matrix);
    products.setColorAt(i, new THREE.Color(rng.pick(productColors)));
  });
  products.castShadow = true;
  products.instanceMatrix.needsUpdate = true;
  if (products.instanceColor) products.instanceColor.needsUpdate = true;
  group.add(products);

  /* ------------------------------- checkout ------------------------------- */
  const screenMats = [];
  const checkoutBeltMap = beltTexture();
  const checkoutBeltMat = new THREE.MeshStandardMaterial({ map: checkoutBeltMap, roughness: 0.62, metalness: 0.15 });
  const addCheckout = (x, z) => {
    const counter = new THREE.Group();
    counter.position.set(x, 0.55, z);
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.3, 1.05, 1.3), shelfMat);
    body.position.y = 0.52;
    body.castShadow = true;
    counter.add(body);
    const top = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.1, 1.45), darkMetal);
    top.position.y = 1.08;
    counter.add(top);
    // conveyor belt slowly rolling toward the register
    const belt = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.64), checkoutBeltMat);
    belt.rotation.x = -Math.PI / 2;
    belt.position.set(-0.32, 1.136, 0);
    counter.add(belt);
    const railA = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.07, 0.07), steel);
    railA.position.set(-0.32, 1.14, 0.35);
    counter.add(railA);
    const railB = railA.clone();
    railB.position.z = -0.35;
    counter.add(railB);
    const scanner = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.3), darkMetal);
    scanner.position.set(0.18, 1.19, 0);
    counter.add(scanner);
    const register = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.6), darkMetal);
    register.position.set(0.9, 1.35, 0);
    counter.add(register);
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x6fe0ff });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.42), screenMat);
    screen.position.set(0.9, 1.47, 0.31);
    counter.add(screen);
    screenMats.push(screenMat);
    group.add(counter);
  };
  addCheckout(-15.4, -9.2);
  addCheckout(-10.6, -9.2);

  // shopping cart
  const cart = new THREE.Group();
  cart.position.set(-4.8, 0.55, -10.5);
  const basket = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.6, 0.8), new THREE.MeshStandardMaterial({ color: 0x9aa4ac, metalness: 0.75, roughness: 0.35, transparent: true, opacity: 0.72 }));
  basket.position.y = 0.85;
  cart.add(basket);
  const cartHandle = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), darkMetal);
  cartHandle.position.set(0, 1.2, -0.42);
  cart.add(cartHandle);
  for (const [cx, cz] of [[-0.45, -0.3], [0.45, -0.3], [-0.45, 0.3], [0.45, 0.3]]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 8), darkMetal);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(cx, 0.1, cz);
    cart.add(wheel);
  }
  group.add(cart);

  /* ------------------------------- level 2 shops ------------------------------- */
  const cafe = new THREE.Group();
  cafe.position.set(-14, 4.98, 2);
  const cafeCounter = new THREE.Mesh(new THREE.BoxGeometry(6, 1.15, 1.5), new THREE.MeshStandardMaterial({ color: 0x7a5136, roughness: 0.6 }));
  cafeCounter.position.set(-0.5, 0.58, 5);
  cafeCounter.castShadow = true;
  cafe.add(cafeCounter);
  const coffeeMachine = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.8), steel);
  coffeeMachine.position.set(-1.5, 1.4, 5);
  cafe.add(coffeeMachine);
  const menuBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.5),
    new THREE.MeshBasicMaterial({ map: signTexture('COFFEE', 'FRESHLY ROASTED', { accent: '#ffc46b', width: 800, height: 260 }), toneMapped: false })
  );
  menuBoard.position.set(-0.5, 3.5, 7.1);
  menuBoard.rotation.y = Math.PI;
  cafe.add(menuBoard);
  for (let i = 0; i < 3; i++) {
    const tx = -18 + i * 2.6;
    const tz = 1.0 + (i % 2) * 1.4;
    const table = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 14), new THREE.MeshStandardMaterial({ color: 0xb98a5a, roughness: 0.65 }));
    table.position.set(tx, 0.78, tz);
    cafe.add(table);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.75, 8), darkMetal);
    leg.position.set(tx, 0.38, tz);
    cafe.add(leg);
    for (const s of [-1, 1]) {
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.45), new THREE.MeshStandardMaterial({ color: 0x4a535c, roughness: 0.7 }));
      chair.position.set(tx + s * 0.95, 0.5, tz);
      cafe.add(chair);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 0.08), new THREE.MeshStandardMaterial({ color: 0x4a535c, roughness: 0.7 }));
      back.position.set(tx + s * 0.95, 0.75, tz - s * 0.2);
      cafe.add(back);
    }
  }
  group.add(cafe);

  const fashionSign = new THREE.Mesh(
    new THREE.PlaneGeometry(6.4, 1.8),
    new THREE.MeshBasicMaterial({ map: signTexture('FASHION', 'LEVEL 02', { accent: '#ff8fc7', width: 900, height: 260 }), toneMapped: false })
  );
  fashionSign.position.set(14, 7.1, 12.42);
  fashionSign.rotation.y = Math.PI;
  group.add(fashionSign);

  const clothingColors = [0xd95c6a, 0x4a86c9, 0xe3b23c, 0x54a06a, 0xc06fb0, 0xe08a3c, 0xefe4d2, 0x2f6f7d];
  const clothingSpots = [];
  for (const [rx, rz] of [[14, 1.5], [17, 6]]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 5, 6), steel);
    rail.rotation.x = Math.PI / 2;
    rail.position.set(rx, 6.15, rz);
    group.add(rail);
    for (let i = 0; i < 9; i++) {
      const cloth = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.95, 0.08), new THREE.MeshStandardMaterial({ color: rng.pick(clothingColors), roughness: 0.85 }));
      cloth.position.set(rx - 0.3, 5.65, rz - 2.32 + i * 0.58);
      cloth.rotation.y = rng.range(-0.18, 0.18);
      cloth.castShadow = true;
      group.add(cloth);
      clothingSpots.push([rx, rz - 2.32 + i * 0.58]);
    }
  }

  // mannequins
  const makeMannequin = (x, z, color) => {
    const m = new THREE.Group();
    m.position.set(x, 0.55, z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.08, 12), darkMetal);
    base.position.y = 0.04;
    m.add(base);
    const dress = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.2, 12), new THREE.MeshStandardMaterial({ color, roughness: 0.7 }));
    dress.position.y = 0.72;
    m.add(dress);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.35, 4, 10), new THREE.MeshStandardMaterial({ color: 0xe9dfd2, roughness: 0.55 }));
    torso.position.y = 1.5;
    m.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), new THREE.MeshStandardMaterial({ color: 0xe9dfd2, roughness: 0.5 }));
    head.position.y = 1.92;
    m.add(head);
    m.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    group.add(m);
  };
  makeMannequin(16, -7, 0xd95c6a);
  makeMannequin(16.9, -5.4, 0x4a86c9);

  // interior plants
  const plantMat = new THREE.MeshStandardMaterial({ color: 0x4f8a3a, roughness: 0.9, flatShading: true });
  const addPlant = (x, z, y = 0.55, s = 1) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.35 * s, 0.28 * s, 0.6 * s, 10), new THREE.MeshStandardMaterial({ color: 0xb9b1a3, roughness: 0.8 }));
    pot.position.set(x, y + 0.3 * s, z);
    group.add(pot);
    for (let i = 0; i < 3; i++) {
      const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45 * s, 1), plantMat);
      leaf.position.set(x + rng.range(-0.25, 0.25) * s, y + (0.75 + i * 0.35) * s, z + rng.range(-0.25, 0.25) * s);
      leaf.scale.y = 1.3;
      leaf.castShadow = true;
      group.add(leaf);
    }
  };
  addPlant(-7.2, -11.8, 0.55, 1.2);
  addPlant(7.2, -11.8, 0.55, 1.2);
  addPlant(-18.5, 11.4, 0.55, 1.4);
  addPlant(18.5, 11.4, 4.98, 1.2);

  /* ------------------------------- interior shopfronts ------------------------------- */
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(42.5, 0.55, 28.5), darkMetal);
  plinth.position.y = 0.27;
  plinth.receiveShadow = true;
  group.add(plinth);

  const shopPresets = [
    { x: -14, color: 0x275968, title: 'MARKET', sub: 'FRESH & LOCAL', accent: '#7fe7ff' },
    { x: 0, color: 0x6b4a2b, title: 'ROASTERY', sub: 'COFFEE & BAKE', accent: '#ffc46b' },
    { x: 14, color: 0x6b2b4a, title: 'FASHION', sub: 'NEW SEASON', accent: '#ff8fc7' },
  ];
  for (const shop of shopPresets) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(11, 4.2, 0.35), new THREE.MeshStandardMaterial({ color: shop.color, roughness: 0.65 }));
    panel.position.set(shop.x, 2.75, 12.4);
    group.add(panel);
    const signPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(8.6, 1.5),
      new THREE.MeshBasicMaterial({ map: signTexture(shop.title, shop.sub, { accent: shop.accent, width: 900, height: 220 }), toneMapped: false })
    );
    signPlate.position.set(shop.x, 4.1, 12.19);
    signPlate.rotation.y = Math.PI;
    group.add(signPlate);
    const counter = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.95, 1.0), shelfMat);
    counter.position.set(shop.x, 1.02, 11.75);
    counter.castShadow = true;
    group.add(counter);
    const display = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.16, 0.9), darkMetal);
    display.position.set(shop.x, 1.55, 11.75);
    group.add(display);
  }

  // colorful merchandising near the entrance
  const displayColors = [0xd95c4a, 0x4a86c9, 0xe3b23c, 0x54a06a, 0xc06fb0];
  for (let i = 0; i < 9; i++) {
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      new THREE.MeshStandardMaterial({ color: rng.pick(displayColors), roughness: 0.6 })
    );
    box.position.set(7.5 + (i % 3) * 0.8, 0.9 + Math.floor(i / 3) * 0.75, -10.6 + (i % 2) * 0.8);
    box.rotation.y = rng.range(0, 1);
    box.castShadow = true;
    group.add(box);
  }

  const promo = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 2.4),
    new THREE.MeshBasicMaterial({ map: signTexture('SALE', 'UP TO 50% OFF', { accent: '#ff8fc7', width: 700, height: 380 }), toneMapped: false })
  );
  promo.position.set(7.6, 3.3, -12.4);
  promo.rotation.y = Math.PI;
  group.add(promo);

  // area rugs
  for (const [x, z, color] of [[-10, -3, 0x7f3f3f], [10, 2, 0x35566b]]) {
    const rug = new THREE.Mesh(new THREE.BoxGeometry(8, 0.02, 4.5), new THREE.MeshStandardMaterial({ color, roughness: 0.95 }));
    rug.position.set(x, 0.545, z);
    rug.receiveShadow = true;
    group.add(rug);
  }

  // entrance carpet + sign
  const carpet = new THREE.Mesh(new THREE.BoxGeometry(7, 0.03, 6), new THREE.MeshStandardMaterial({ color: 0x8f2f36, roughness: 0.95 }));
  carpet.position.set(0, 0.13, -16.3);
  carpet.receiveShadow = true;
  group.add(carpet);
  const entranceSign = new THREE.Mesh(
    new THREE.PlaneGeometry(7.4, 1.5),
    new THREE.MeshBasicMaterial({ map: signTexture('ENTRANCE', '欢迎光临 · WELCOME', { accent: '#7fe7ff', width: 900, height: 240 }), toneMapped: false })
  );
  entranceSign.position.set(0, 5.15, -13.35);
  entranceSign.rotation.y = Math.PI;
  group.add(entranceSign);

  // side-wall campaign posters
  for (const side of [-1, 1]) {
    for (const [z, title, sub, accent] of [
      [-6, side > 0 ? 'SALE 50%' : 'NEW', 'WEEKEND SPECIAL', '#ffb457'],
      [3, 'BEYOND', 'LEVEL 02 EXPERIENCE', '#7fe7ff'],
    ]) {
      const poster = new THREE.Mesh(
        new THREE.PlaneGeometry(7.6, 3.1),
        new THREE.MeshBasicMaterial({ map: signTexture(title, sub, { accent, width: 900, height: 380 }), toneMapped: false })
      );
      poster.position.set(side * 20.04, 5.7, z);
      poster.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      group.add(poster);
    }
    const bandA = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.6, 26), darkMetal);
    bandA.position.set(side * 20.02, 4.55, 0);
    group.add(bandA);
    const bandB = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.6, 26), darkMetal);
    bandB.position.set(side * 20.02, 9.2, 0);
    group.add(bandB);
  }

  // rooftop plant & skylights
  const hvacMat = new THREE.MeshStandardMaterial({ color: 0xb7bec3, roughness: 0.6, metalness: 0.35 });
  for (const [x, z] of [[-12, -4], [12, -4], [-12, 6], [12, 6]]) {
    const hvac = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.2, 2.8), hvacMat);
    hvac.position.set(x, 10.45, z);
    hvac.castShadow = true;
    group.add(hvac);
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.12, 16), darkMetal);
    fan.position.set(x, 11.1, z);
    group.add(fan);
  }
  for (const z of [-5, 5]) {
    const sky = new THREE.Mesh(new THREE.BoxGeometry(11, 0.22, 3.4), new THREE.MeshStandardMaterial({
      color: 0xcfeaff,
      emissive: 0x8fd2ff,
      emissiveIntensity: 0.7,
      roughness: 0.25,
    }));
    sky.position.set(0, 10.15, z);
    group.add(sky);
  }
  for (const z of [-13.75, 13.75]) {
    const roofNeon = new THREE.Mesh(new THREE.BoxGeometry(40, 0.1, 0.08), neon);
    roofNeon.position.set(0, 10.2, z);
    group.add(roofNeon);
  }
  for (const x of [-20.6, 20.6]) {
    const roofNeon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 27), neonAmber);
    roofNeon.position.set(x, 10.2, 0);
    group.add(roofNeon);
  }


  const plazaMat = new THREE.MeshStandardMaterial({ map: tileTexture([9, 9]), color: 0xb4bcc0, roughness: 0.6 });
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 14.5, 0.12, 56), plazaMat);
  plaza.position.set(0, 0.06, -21);
  plaza.receiveShadow = true;
  group.add(plaza);

  const benchMat = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.85 });
  for (const x of [-10, 10]) {
    const bench = new THREE.Group();
    bench.position.set(x, 0, -32.5);
    bench.rotation.y = Math.PI;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.15, 0.7), benchMat);
    seat.position.y = 0.6;
    bench.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.8, 0.12), benchMat);
    back.position.set(0, 0.98, -0.3);
    bench.add(back);
    for (const sx of [-1.2, 1.2]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.6), darkMetal);
      leg.position.set(sx, 0.3, 0);
      bench.add(leg);
    }
    bench.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    group.add(bench);
  }

  const planterMat = new THREE.MeshStandardMaterial({ color: 0xc9c2b5, roughness: 0.8 });
  for (const [x, z] of [[-17.5, -26], [17.5, -26], [-17.5, -16], [17.5, -16]]) {
    const planter = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.0, 0.8, 12), planterMat);
    planter.position.set(x, 0.4, z);
    planter.castShadow = true;
    group.add(planter);
    const bush = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), plantMat);
    bush.position.set(x, 1.35, z);
    bush.scale.y = 1.15;
    bush.castShadow = true;
    group.add(bush);
  }

  // street lamps
  const lampGlows = [];
  const lampHeadMat = new THREE.MeshStandardMaterial({
    color: 0xffe6b8,
    emissive: 0xffbf66,
    emissiveIntensity: 1.5,
    roughness: 0.4,
  });
  for (const x of [-19.5, 19.5]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 5.5, 8), darkMetal);
    post.position.set(x, 2.75, -13.5);
    group.add(post);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.09, 0.09), darkMetal);
    arm.position.set(x + Math.sign(-x) * 0.7, 5.4, -13.5);
    group.add(arm);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), lampHeadMat);
    head.position.set(x + Math.sign(-x) * 1.35, 5.32, -13.5);
    group.add(head);
    const glow = createGlowSprite({ scale: 4, color: 0xffc46b, opacity: 0 });
    glow.position.set(x + Math.sign(-x) * 1.35, 5.32, -13.5);
    group.add(glow);
    lampGlows.push(glow);
  }

  /* ------------------------------- parking ------------------------------- */
  const lot = new THREE.Mesh(
    new THREE.BoxGeometry(46, 0.08, 18),
    new THREE.MeshStandardMaterial({ map: asphaltTexture([3, 1]), roughness: 0.95 })
  );
  lot.position.set(0, 0.045, 25);
  lot.receiveShadow = true;
  group.add(lot);

  const makeCar = (x, z, color, angle = 0) => {
    const car = new THREE.Group();
    car.position.set(x, 0.08, z);
    car.rotation.y = angle;
    const bodyMat = new THREE.MeshStandardMaterial({ color, metalness: 0.55, roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.62, 1.8), bodyMat);
    body.position.y = 0.58;
    body.castShadow = true;
    car.add(body);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.62, 1.62), new THREE.MeshStandardMaterial({ color: 0x1b2229, metalness: 0.3, roughness: 0.25 }));
    cabin.position.set(-0.2, 1.15, 0);
    cabin.castShadow = true;
    car.add(cabin);
    for (const [wx, wz] of [[-1.2, 0.85], [1.2, 0.85], [-1.2, -0.85], [1.2, -0.85]]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 14), new THREE.MeshStandardMaterial({ color: 0x14171b, roughness: 0.9 }));
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.34, wz);
      wheel.castShadow = true;
      car.add(wheel);
    }
    const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffd88a, emissiveIntensity: 0.4 });
    for (const wz of [-0.6, 0.6]) {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), lightMat);
      lamp.position.set(1.92, 0.62, wz);
      car.add(lamp);
    }
    group.add(car);
  };
  makeCar(-12, 25, 0xb7453a, 0);
  makeCar(1, 25, 0x3f6d8c, 0);
  makeCar(13, 25, 0xdad7cf, 0);

  /* ------------------------------- shoppers ------------------------------- */
  const shoppers = [];
  const addShopperLoop = (points, baseY, count) => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], baseY, p[1])),
      true,
      'catmullrom',
      0.3
    );
    for (let i = 0; i < count; i++) {
      const person = randomPerson(rng);
      person.position.y = baseY;
      group.add(person);
      shoppers.push({ person, curve, t: i / count + rng.range(0, 0.1), speed: rng.range(0.012, 0.024) / curve.getLength() * 10 });
    }
  };

  addShopperLoop([[-10, -8], [-10, 0], [-10, 8], [-8.6, 8], [-8.6, 0], [-8.6, -8]], 0.56, 3);
  addShopperLoop([[10, -8], [10, 0], [10, 8], [8.6, 8], [8.6, 0], [8.6, -8]], 0.56, 2);
  addShopperLoop([[-12, -8], [-12, 0], [-12, 8], [-10.6, 8], [-10.6, 0], [-10.6, -8]], 4.98, 2);

  // static chatting shoppers outside
  const outsideA = randomPerson(rng);
  outsideA.position.set(-6, 0, -31);
  outsideA.rotation.y = 0.5;
  group.add(outsideA);
  const outsideB = randomPerson(rng);
  outsideB.position.set(-4.8, 0, -32.2);
  outsideB.rotation.y = -2.5;
  group.add(outsideB);

  /* ------------------------------- lights ------------------------------- */
  const groundLight = new THREE.PointLight(0xffe3bc, 26, 38, 2);
  groundLight.position.set(0, 3.8, 0);
  group.add(groundLight);
  const upperLight = new THREE.PointLight(0xffe8c8, 22, 34, 2);
  upperLight.position.set(0, 8.2, 2);
  group.add(upperLight);

  setShadows(group, true, true);
  products.castShadow = true;

  /* ================= interior upgrade: shops, kiosks, wayfinding ================= */
  // Everything below is added after setShadows() so the extra detail stays out of
  // the sun shadow pass and the draw-call budget remains flat.
  const upgradeStartIndex = group.children.length;
  const interiorSignMats = [];
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const shopBackMat = new THREE.MeshStandardMaterial({ color: 0x10171d, roughness: 0.6, metalness: 0.35 });
  const glassCaseMat = new THREE.MeshStandardMaterial({
    color: 0xcfeaff,
    transparent: true,
    opacity: 0.17,
    roughness: 0.05,
    metalness: 0.12,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const warmWoodMat = new THREE.MeshStandardMaterial({ color: 0x8a5a35, roughness: 0.72 });
  const whiteProductMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 });

  const addInstances = (geo, mat, list, colors) => {
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    const dummy = new THREE.Object3D();
    list.forEach((it, i) => {
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(
        it.sx === undefined ? 1 : it.sx,
        it.sy === undefined ? 1 : it.sy,
        it.sz === undefined ? 1 : it.sz
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      const color = it.color !== undefined ? it.color : colors ? colors[i % colors.length] : undefined;
      if (color !== undefined) mesh.setColorAt(i, new THREE.Color(color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    group.add(mesh);
    return mesh;
  };

  const addShopSign = (x, y, z, title, sub, accent, w = 3.5, h = 1.12) => {
    const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.26, h + 0.24, 0.16), shopBackMat);
    back.position.set(x, y, z + 0.1);
    group.add(back);
    const mat = new THREE.MeshBasicMaterial({
      map: signTexture(title, sub, { accent, width: 800, height: 256 }),
      toneMapped: false,
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    plane.position.set(x, y, z - 0.012);
    plane.rotation.y = Math.PI;
    group.add(plane);
    interiorSignMats.push(mat);
    return plane;
  };

  const addCounter = (x, y0, z, w, color) => {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, 1.02, 1.15),
      new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.16 })
    );
    body.position.set(x, y0 + 0.51, z);
    group.add(body);
    return y0 + 1.02;
  };

  /* ---------------- ground floor: BOOK NOOK ---------------- */
  addCounter(-14, 0.55, 9.1, 3.6, 0x6d452c);
  addShopSign(-14, 2.62, 9.9, 'BOOK NOOK', 'BOOKS · GIFTS', '#7fe7ff');
  const bookFrameMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1f, roughness: 0.55, metalness: 0.2 });
  const bookFrames = [];
  for (const ux of [-15.9, -12.1]) {
    for (let l = 0; l < 5; l++) {
      bookFrames.push({ x: ux, y: 0.95 + l * 0.52, z: 10.88, sx: 1.7, sy: 0.06, sz: 0.32 });
    }
    for (const dx of [-0.82, 0.82]) {
      bookFrames.push({ x: ux + dx, y: 1.99, z: 10.88, sx: 0.07, sy: 2.16, sz: 0.34 });
    }
  }
  addInstances(unitBox, bookFrameMat, bookFrames);
  const bookColors = [0xc4573f, 0x3d7ea6, 0xd9a441, 0x4f8f6b, 0x7a5fa8, 0xd76d8f, 0x2f6f7d, 0xe0e3e6, 0xf0c9a5];
  const bookSpots = [];
  for (const ux of [-15.9, -12.1]) {
    for (let l = 0; l < 4; l++) {
      for (let i = 0; i < 8; i++) {
        bookSpots.push({
          x: ux - 0.66 + i * 0.19,
          y: 1.26 + l * 0.52,
          z: 10.86,
          ry: rng.range(-0.1, 0.1),
          sy: 0.78 + rng.range(0, 0.5),
          color: rng.pick(bookColors),
        });
      }
    }
  }
  addInstances(new THREE.BoxGeometry(0.13, 0.4, 0.2), whiteProductMat, bookSpots);
  const readingTop = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.08, 16), warmWoodMat);
  readingTop.position.set(-14, 1.36, 7.0);
  group.add(readingTop);
  const readingLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.8, 8), darkMetal);
  readingLeg.position.set(-14, 0.95, 7.0);
  group.add(readingLeg);
  addInstances(new THREE.BoxGeometry(0.46, 0.12, 0.46), warmWoodMat, [
    { x: -15.0, y: 0.95, z: 7.0 },
    { x: -13.0, y: 0.95, z: 7.0 },
  ]);

  /* ---------------- ground floor: SWEET BAKERY ---------------- */
  const bakeryCounterTop = addCounter(-10, 0.55, 9.1, 3.6, 0x8a5f3d);
  addShopSign(-10, 2.62, 9.9, 'SWEET BAKERY', 'CAKES · PASTRY', '#ffb457');
  const caseBase = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.16, 1.05), darkMetal);
  caseBase.position.set(-10, bakeryCounterTop + 0.08, 9.1);
  group.add(caseBase);
  const pastryCase = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.84, 1.0), glassCaseMat);
  pastryCase.position.set(-10, bakeryCounterTop + 0.58, 9.1);
  group.add(pastryCase);
  const pastryColors = [0xf2c48b, 0xe8a3a0, 0xd9a441, 0xf7e0c0, 0xc97b5c, 0xfff3e0];
  const pastrySpots = [];
  for (let level = 0; level < 2; level++) {
    for (let i = 0; i < 8; i++) {
      pastrySpots.push({
        x: -11.15 + i * 0.31,
        y: bakeryCounterTop + 0.24 + level * 0.4,
        z: 8.82 + (i % 2) * 0.4,
        sx: 0.22,
        sy: 0.12,
        sz: 0.18,
        color: rng.pick(pastryColors),
      });
    }
  }
  addInstances(unitBox, whiteProductMat, pastrySpots);
  const cake = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.26, 0.36, 14),
    new THREE.MeshStandardMaterial({ color: 0xfbe9d4, roughness: 0.55 })
  );
  cake.position.set(-8.7, bakeryCounterTop + 0.28, 9.1);
  group.add(cake);

  /* ---------------- ground floor: PIXEL LAB ---------------- */
  const pixelCounterTop = addCounter(10, 0.55, 9.1, 3.6, 0x1f2b35);
  addShopSign(10, 2.62, 9.9, 'PIXEL LAB', 'TECH · MOBILE', '#7fd4ff');
  const pixelWall = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 1.7, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x0a1a24, emissive: 0x1a5a70, emissiveIntensity: 0.7, roughness: 0.4 })
  );
  pixelWall.position.set(10, 2.5, 10.9);
  group.add(pixelWall);
  const gadgetColors = [0x6fe0ff, 0xffffff, 0x8f7fe8, 0xff8f6b, 0x54a06a, 0xe3b23c];
  addInstances(new THREE.BoxGeometry(0.28, 0.4, 0.1), whiteProductMat, [
    { x: 8.7, y: 2.05, z: 10.8, color: 0x6fe0ff },
    { x: 9.2, y: 2.35, z: 10.8, color: 0xffffff },
    { x: 9.7, y: 2.0, z: 10.8, color: 0x8f7fe8 },
    { x: 10.2, y: 2.45, z: 10.8, color: 0xff8f6b },
    { x: 10.7, y: 2.1, z: 10.8, color: 0x54a06a },
    { x: 11.2, y: 2.35, z: 10.8, color: 0xe3b23c },
  ]);
  const phoneCaseSpots = [];
  for (let i = 0; i < 10; i++) {
    phoneCaseSpots.push({
      x: 8.65 + i * 0.28,
      y: pixelCounterTop + 0.06,
      z: 8.9 + (i % 2) * 0.3,
      sx: 0.2,
      sy: 0.04,
      sz: 0.42,
      ry: rng.range(-0.25, 0.25),
      color: rng.pick(gadgetColors),
    });
  }
  addInstances(unitBox, whiteProductMat, phoneCaseSpots);

  /* ---------------- ground floor: BLOOM ---------------- */
  addCounter(14, 0.55, 9.1, 3.6, 0x3f6b4a);
  addShopSign(14, 2.62, 9.9, 'BLOOM', 'FLOWERS · PLANTS', '#8be38b');
  const bucketSpots = [];
  const stemSpots = [];
  const flowerSpots = [];
  const flowerColors = [0xff7fa8, 0xffd166, 0xffffff, 0xd95c4a, 0xc06fb0, 0xff8f6b];
  [15.35, 15.95, 16.55, 17.15, 17.7].forEach((bx, bi) => {
    const bz = 8.35 + (bi % 2) * 0.55;
    bucketSpots.push({ x: bx, y: 0.9, z: bz });
    for (let i = 0; i < 5; i++) {
      const fx = bx + rng.range(-0.14, 0.14);
      const fz = bz + rng.range(-0.14, 0.14);
      const h = 0.42 + rng.range(0, 0.36);
      stemSpots.push({ x: fx, y: 1.18 + h / 2, z: fz, sy: h / 0.55 });
      flowerSpots.push({ x: fx, y: 1.18 + h, z: fz, sx: 1, sy: 1, sz: 1, color: rng.pick(flowerColors) });
    }
  });
  addInstances(new THREE.CylinderGeometry(0.16, 0.12, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.8 }), bucketSpots);
  addInstances(new THREE.CylinderGeometry(0.012, 0.012, 0.55, 5), new THREE.MeshStandardMaterial({ color: 0x3f6b34, roughness: 0.85 }), stemSpots);
  addInstances(new THREE.IcosahedronGeometry(0.13, 0), whiteProductMat, flowerSpots);
  const bloomTable = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 0.9), warmWoodMat);
  bloomTable.position.set(18.2, 1.36, 7.3);
  group.add(bloomTable);
  addInstances(new THREE.CylinderGeometry(0.08, 0.1, 0.78, 8), darkMetal, [
    { x: 17.6, y: 0.95, z: 7.3 },
    { x: 18.8, y: 0.95, z: 7.3 },
  ]);

  /* ---------------- level 2: LUMIÈRE ---------------- */
  const lumiereBase = 4.98;
  const lumiereTop = addCounter(-10, lumiereBase, 9.1, 3.6, 0x2a2333);
  addShopSign(-10, 7.6, 9.9, 'LUMIÈRE', 'JEWELLERY · GOLD', '#ffd77f');
  addInstances(unitBox, shopBackMat, [
    { x: -10.75, y: lumiereTop + 0.07, z: 9.1, sx: 1.45, sy: 0.14, sz: 0.95 },
    { x: -9.25, y: lumiereTop + 0.07, z: 9.1, sx: 1.45, sy: 0.14, sz: 0.95 },
  ]);
  addInstances(unitBox, glassCaseMat, [
    { x: -10.75, y: lumiereTop + 0.44, z: 9.1, sx: 1.4, sy: 0.62, sz: 0.9 },
    { x: -9.25, y: lumiereTop + 0.44, z: 9.1, sx: 1.4, sy: 0.62, sz: 0.9 },
  ]);
  const bustSpots = [];
  const necklaceSpots = [];
  for (let i = 0; i < 6; i++) {
    const bx = -11.2 + i * 0.48;
    bustSpots.push({ x: bx, y: lumiereTop + 0.38, z: 9.05 });
    necklaceSpots.push({ x: bx, y: lumiereTop + 0.54, z: 9.0, rx: Math.PI / 2, color: 0xffd77f });
  }
  addInstances(new THREE.ConeGeometry(0.13, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x2c2533, roughness: 0.5 }), bustSpots);
  addInstances(new THREE.TorusGeometry(0.08, 0.018, 5, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.85, roughness: 0.25 }), necklaceSpots);

  /* ---------------- atrium kiosks ---------------- */
  const kioskBodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0.2 });
  const kioskGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe6bd,
    emissive: 0xffb85c,
    emissiveIntensity: 1.2,
    roughness: 0.4,
  });
  const buildKiosk = (x, z, title, sub, accent, goodsColors) => {
    const frames = [
      { x, y: 1.02, z, sx: 2.5, sy: 0.98, sz: 1.2, color: 0xf2efe6 },
      { x, y: 3.0, z, sx: 2.9, sy: 0.12, sz: 1.75, color: 0xdfe7ea },
    ];
    for (const px of [-1.15, 1.15]) {
      for (const pz of [-0.65, 0.65]) {
        frames.push({ x: x + px, y: 2.05, z: z + pz, sx: 0.08, sy: 1.9, sz: 0.08, color: 0x9aa4ac });
      }
    }
    addInstances(unitBox, kioskBodyMat, frames);
    const signMat = new THREE.MeshBasicMaterial({
      map: signTexture(title, sub, { accent, width: 700, height: 200 }),
      toneMapped: false,
    });
    interiorSignMats.push(signMat);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 0.66), signMat);
    sign.position.set(x, 2.56, z - 0.68);
    sign.rotation.y = Math.PI;
    group.add(sign);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.05, 0.08), kioskGlowMat);
    glow.position.set(x, 2.88, z - 0.82);
    group.add(glow);
    const goods = [];
    for (let i = 0; i < 10; i++) {
      goods.push({
        x: x - 0.95 + (i % 5) * 0.48,
        y: 1.62,
        z: z - 0.3 + Math.floor(i / 5) * 0.42,
        sx: 0.22,
        sy: 0.16,
        sz: 0.18,
        ry: rng.range(-0.4, 0.4),
        color: rng.pick(goodsColors),
      });
    }
    addInstances(unitBox, kioskBodyMat, goods);
  };
  buildKiosk(-4.6, -7.4, 'SCOOP', 'ICE CREAM', '#ffd77f', [0xffd0e0, 0xf2b84b, 0x8fd8ff, 0xffffff, 0x6b4a2b]);
  buildKiosk(4.6, -7.4, 'PIXEL POP', 'PHONE CASES', '#7fd4ff', [0x2e353d, 0x4a86c9, 0xd95c4a, 0xe3b23c, 0xc06fb0]);

  /* ---------------- wayfinding ---------------- */
  const addPanel = (x, y, z, w, h, title, sub, accent, rotY, promo = false) => {
    const mat = new THREE.MeshBasicMaterial({
      map: signTexture(title, sub, { accent, width: 800, height: 250 }),
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    group.add(mesh);
    (promo ? screenMats : interiorSignMats).push(mat);
  };
  addPanel(6.2, 6.15, -6.5, 2.8, 0.8, 'DIRECTORY', 'SHOPS · LEVEL 1-2', '#7fe7ff', Math.PI);
  addPanel(8.18, 6.6, 2.2, 2.4, 0.72, 'LEVEL 2', 'FASHION · DINING', '#ff8fc7', Math.PI / 2);
  addPanel(-2.2, 8.0, 3.8, 2.5, 1.0, 'VALLEY', 'NEW SEASON', '#7fe7ff', Math.PI);
  addPanel(2.2, 8.0, -3.8, 2.5, 1.0, 'SALE', 'UP TO 50% OFF', '#ff8fc7', Math.PI, true);
  addInstances(new THREE.CylinderGeometry(0.015, 0.015, 1.2, 4), darkMetal, [
    { x: -3.1, y: 9.05, z: 3.8 },
    { x: -1.3, y: 9.05, z: 3.8 },
    { x: 1.3, y: 9.05, z: -3.8 },
    { x: 3.1, y: 9.05, z: -3.8 },
  ]);

  /* ---------------- ceiling / floor hierarchy ---------------- */
  const downSpots = [];
  for (const x of [-18.5, -15.5, -12.5, -9.5, 9.5, 12.5, 15.5, 18.5]) {
    for (const z of [-10, -5, 0, 5, 10]) {
      downSpots.push({ x, y: 4.505, z });
    }
  }
  const downlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff1d0,
    emissive: 0xffce7a,
    emissiveIntensity: 1.0,
    roughness: 0.4,
  });
  addInstances(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 8), downlightMat, downSpots);
  const stripLightMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d2,
    emissive: 0xffbf72,
    emissiveIntensity: 1.1,
    roughness: 0.4,
  });
  for (const side of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.045, 23), stripLightMat);
    strip.position.set(side * 8.35, 4.52, 0);
    group.add(strip);
  }
  const guideMat = new THREE.MeshStandardMaterial({
    color: 0xe6f7ff,
    emissive: 0x8fd0ee,
    emissiveIntensity: 0.14,
    roughness: 0.3,
    metalness: 0.05,
  });
  for (const x of [-3.4, 3.4]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.012, 23.6), guideMat);
    band.position.set(x, 0.576, 0);
    group.add(band);
  }
  const crossBand = new THREE.Mesh(new THREE.BoxGeometry(29, 0.012, 0.6), guideMat);
  crossBand.position.set(0, 0.576, -10.4);
  group.add(crossBand);

  /* ---------------- merchandising details ---------------- */
  addInstances(new THREE.BoxGeometry(0.5, 0.035, 0.035), steel, clothingSpots.map(([x, z]) => ({ x: x - 0.3, y: 6.19, z })));
  const pegBoard = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 1.7, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x22303a, roughness: 0.7 })
  );
  pegBoard.position.set(-6.7, 2.1, 10.75);
  group.add(pegBoard);
  const accessoryColors = [0xd95c4a, 0x4a86c9, 0xe3b23c, 0x54a06a, 0xc06fb0, 0xff8f6b, 0xe5e5e5];
  const accessorySpots = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 7; c++) {
      accessorySpots.push({
        x: -7.68 + c * 0.33,
        y: 1.45 + r * 0.42,
        z: 10.68,
        sy: 0.9 + rng.range(0, 0.6),
        ry: rng.range(-0.3, 0.3),
        color: rng.pick(accessoryColors),
      });
    }
  }
  addInstances(new THREE.BoxGeometry(0.14, 0.22, 0.06), whiteProductMat, accessorySpots);
  const giftMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 });
  const giftColors = [0xd94a4a, 0xe3b23c, 0x4a86c9, 0x54a06a, 0xc06fb0, 0xf2d06b];
  const giftSpots = [];
  for (let layer = 0; layer < 2; layer++) {
    for (let ix = 0; ix < 3 - layer; ix++) {
      for (let iz = 0; iz < 3 - layer; iz++) {
        giftSpots.push({
          x: -7.9 + ix * 0.6 + layer * 0.3,
          y: 0.85 + layer * 0.58,
          z: -11.1 + iz * 0.6 + layer * 0.3,
          sx: 0.55,
          sy: 0.55,
          sz: 0.55,
          color: rng.pick(giftColors),
        });
      }
    }
  }
  giftSpots.push({ x: -7.3, y: 2.0, z: -10.5, sx: 0.5, sy: 0.5, sz: 0.5, color: 0xf2d06b });
  addInstances(unitBox, giftMat, giftSpots);
  const giftSign = new THREE.Mesh(
    new THREE.PlaneGeometry(0.85, 0.5),
    new THREE.MeshBasicMaterial({
      map: signTexture('GIFT', 'SETS -30%', { accent: '#ffd77f', width: 500, height: 280 }),
      toneMapped: false,
    })
  );
  giftSign.position.set(-7.3, 2.45, -10.18);
  giftSign.rotation.y = Math.PI;
  group.add(giftSign);
  interiorSignMats.push(giftSign.material);
  const priceSign = (x, y, z, title, sub, accent) => {
    const mat = new THREE.MeshBasicMaterial({
      map: signTexture(title, sub, { accent, width: 420, height: 240 }),
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.4), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.y = Math.PI;
    group.add(mesh);
    interiorSignMats.push(mat);
  };
  priceSign(-11.0, 2.28, 3.68, '$9.90', 'TODAY', '#7fe7ff');
  priceSign(-8.55, 1.95, 9.45, 'FRESH', 'BAKED', '#ffb457');

  /* ---------------- checkout queue + belt items ---------------- */
  const beltItemMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });
  const beltItems = addInstances(new THREE.BoxGeometry(0.22, 0.18, 0.22), beltItemMat, [
    { x: -16.35, y: 1.81, z: -9.2, color: 0xd95c4a },
    { x: -15.95, y: 1.81, z: -9.2, color: 0x4a86c9 },
    { x: -15.55, y: 1.81, z: -9.2, color: 0xe3b23c },
  ]);
  const qBase = 0.56;
  const queueSpots = [
    { x: -15.1, y: qBase, z: -7.2, color: 0x3d7ea6 },
    { x: -14.35, y: qBase, z: -6.6, color: 0xc4573f },
    { x: -12.25, y: qBase, z: -7.1, color: 0x4f8f6b },
  ];
  const queueMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
  addInstances(new THREE.CapsuleGeometry(0.22, 0.5, 4, 8), queueMat, queueSpots.map((q) => ({ x: q.x, y: q.y + 1.22, z: q.z, color: q.color })));
  addInstances(new THREE.SphereGeometry(0.185, 10, 8), new THREE.MeshStandardMaterial({ color: 0xe4b58c, roughness: 0.72 }), queueSpots.map((q) => ({ x: q.x, y: q.y + 1.74, z: q.z })));
  addInstances(new THREE.SphereGeometry(0.195, 10, 8), new THREE.MeshStandardMaterial({ color: 0x3d2a1b, roughness: 0.9 }), queueSpots.map((q) => ({ x: q.x, y: q.y + 1.84, z: q.z, sx: 1.02, sy: 0.72, sz: 1.02 })));
  addInstances(new THREE.BoxGeometry(0.34, 0.85, 0.3), new THREE.MeshStandardMaterial({ color: 0x2c3444, roughness: 0.86 }), queueSpots.map((q) => ({ x: q.x, y: q.y + 0.47, z: q.z })));
  const armSpots = [];
  for (const q of queueSpots) {
    armSpots.push({ x: q.x - 0.3, y: q.y + 1.1, z: q.z, color: q.color });
    armSpots.push({ x: q.x + 0.3, y: q.y + 1.1, z: q.z, color: q.color });
  }
  addInstances(new THREE.CapsuleGeometry(0.07, 0.42, 4, 6), queueMat, armSpots);

  /* ---------------- escalator handrail sync ---------------- */
  const escRailMap = beltTexture();
  const escRailMat = new THREE.MeshStandardMaterial({ map: escRailMap, color: 0x3a4248, roughness: 0.5, metalness: 0.5 });
  for (const side of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.03, 13.6), escRailMat);
    cap.position.set(side * 1.42, 4.3, 3);
    cap.rotation.x = escAngle;
    group.add(cap);
  }

  /* ---------------- interior accent lights ---------------- */
  const wingLight = new THREE.PointLight(0xffc27a, 0, 26, 2);
  wingLight.position.set(-12, 3.6, 8);
  group.add(wingLight);
  const atriumAccent = new THREE.PointLight(0xff8fd0, 0, 22, 2);
  atriumAccent.position.set(5, 6.4, -2);
  group.add(atriumAccent);

  for (let i = upgradeStartIndex; i < group.children.length; i++) {
    group.children[i].userData.mallUpgrade = true;
  }

  /* ============ interior life: crowd, layered display, wayfinding ambience ============ */
  // Added after setShadows(), so none of this extra set dressing reaches the sun shadow
  // pass. Figures use merged geometry: a standing shopper is a single draw call.
  const detail = new THREE.Group();
  group.add(detail);

  const propMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.08 });
  const paintGeo = (geo, hex) => {
    const color = new THREE.Color(hex);
    const n = geo.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = color.r;
      arr[i * 3 + 1] = color.g;
      arr[i * 3 + 2] = color.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return geo;
  };
  const mergedMesh = (list) => new THREE.Mesh(mergeGeometries(list, false), propMat);
  const instanced = (parent, geo, mat, list) => {
    const mesh = new THREE.InstancedMesh(geo, mat, list.length);
    const dummy = new THREE.Object3D();
    list.forEach((it, i) => {
      dummy.position.set(it.x, it.y, it.z);
      dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
      dummy.scale.set(
        it.sx === undefined ? 1 : it.sx,
        it.sy === undefined ? 1 : it.sy,
        it.sz === undefined ? 1 : it.sz
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (it.color !== undefined) mesh.setColorAt(i, new THREE.Color(it.color));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    parent.add(mesh);
    return mesh;
  };

  /* ---------------- low-poly figures ---------------- */
  const gTorso = new THREE.CapsuleGeometry(0.22, 0.5, 3, 8);
  const gHead = new THREE.SphereGeometry(0.185, 10, 8);
  const gHair = new THREE.SphereGeometry(0.195, 10, 8);
  const gArm = new THREE.CapsuleGeometry(0.072, 0.44, 3, 6);
  const gLeg = new THREE.CapsuleGeometry(0.088, 0.54, 3, 6);
  const gShoe = new THREE.BoxGeometry(0.16, 0.1, 0.3);

  const figureBodyParts = (opts = {}) => {
    const shirt = opts.shirt === undefined ? rng.pick(personPalette.shirts) : opts.shirt;
    const skin = rng.pick(personPalette.skins);
    const hair = rng.pick(personPalette.hairs);
    const parts = [
      paintGeo(gTorso.clone().translate(0, 1.22, 0), shirt),
      paintGeo(gHead.clone().translate(0, 1.74, 0), skin),
      paintGeo(gHair.clone().scale(1.02, 0.72, 1.02).translate(0, 1.84, 0), hair),
      paintGeo(gArm.clone().rotateZ(0.09).translate(-0.3, 1.16, 0), shirt),
      paintGeo(gArm.clone().rotateZ(-0.09).translate(0.3, 1.16, 0), shirt),
    ];
    if (opts.bag !== undefined) {
      parts.push(paintGeo(new THREE.BoxGeometry(0.3, 0.34, 0.15).translate(0.38, 0.86, 0.02), opts.bag));
      parts.push(paintGeo(new THREE.TorusGeometry(0.07, 0.012, 3, 8).translate(0.38, 1.04, 0.02), 0x2a3038));
    }
    return parts;
  };
  const figureLegsStatic = (pants) => [
    paintGeo(gLeg.clone().translate(-0.125, 0.52, 0), pants),
    paintGeo(gLeg.clone().translate(0.125, 0.52, 0), pants),
    paintGeo(gShoe.clone().translate(-0.125, 0.1, 0.05), 0x23272e),
    paintGeo(gShoe.clone().translate(0.125, 0.1, 0.05), 0x23272e),
  ];
  const walkLegGeo = (pants) => mergeGeometries([
    paintGeo(gLeg.clone().translate(0, -0.4, 0), pants),
    paintGeo(gShoe.clone().translate(0, -0.8, 0.05), 0x23272e),
  ], false);

  const statics = [];
  const buildStanding = (opts = {}) => {
    const parts = figureBodyParts(opts).concat(figureLegsStatic(rng.pick(personPalette.pants)));
    const mesh = mergedMesh(parts);
    const holder = new THREE.Group();
    holder.add(mesh);
    holder.scale.setScalar(opts.scale === undefined ? 1 : opts.scale);
    holder.userData.phase = rng.range(0, Math.PI * 2);
    holder.userData.sway = opts.sway === undefined ? 0.018 : opts.sway;
    holder.userData.mesh = mesh;
    return holder;
  };
  const buildWalker = (opts = {}) => {
    const body = mergedMesh(figureBodyParts(opts));
    const legGeo = walkLegGeo(rng.pick(personPalette.pants));
    const legL = new THREE.Mesh(legGeo, propMat);
    legL.position.set(-0.125, 0.92, 0);
    const legR = new THREE.Mesh(legGeo, propMat);
    legR.position.set(0.125, 0.92, 0);
    const g = new THREE.Group();
    g.add(body, legL, legR);
    g.scale.setScalar(opts.scale === undefined ? 1 : opts.scale);
    g.userData.phase = rng.range(0, Math.PI * 2);
    g.userData.body = body;
    g.userData.legL = legL;
    g.userData.legR = legR;
    return g;
  };

  const walkers = [];
  const addWalker = (points, baseY, speed, opts = {}) => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], baseY, p[1])),
      true,
      'catmullrom',
      0.4
    );
    const fig = buildWalker(opts);
    fig.position.set(points[0][0], baseY, points[0][1]);
    detail.add(fig);
    walkers.push({
      fig,
      curve,
      t: opts.t === undefined ? rng.next() : opts.t,
      speed: speed / Math.max(1, curve.getLength()),
    });
    return fig;
  };

  // ground-floor promenade: window shopping in front of the four shops
  const promenade = [
    [-16.2, 6.9], [-8, 6.95], [0, 6.88], [8, 6.95], [16.2, 6.9],
    [16.2, 7.9], [8, 7.86], [0, 7.92], [-8, 7.86], [-16.2, 7.9],
  ];
  const bagColors = [0xd95c4a, 0x4a86c9, 0xe3b23c, 0x54a06a, 0xc06fb0];
  const bagShoppers = [];
  const addBagShopper = (points, baseY, speed) => {
    const curve = new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(p[0], baseY, p[1])),
      true,
      'catmullrom',
      0.4
    );
    const person = randomPerson(rng);
    const bag = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.36, 0.16),
      new THREE.MeshStandardMaterial({ color: rng.pick(bagColors), roughness: 0.82 })
    );
    bag.position.set(0.4, 0.82, 0.04);
    person.userData.parts.body.add(bag);
    detail.add(person);
    bagShoppers.push({ person, curve, t: rng.range(0.1, 0.9), speed: speed / Math.max(1, curve.getLength()) });
  };
  addBagShopper(promenade, 0.56, 0.8);
  addWalker(promenade, 0.56, 0.72, { bag: 0xc06fb0, t: 0.55 });

  // supermarket aisle U-turn between the two left shelving runs
  addWalker([
    [-13.6, 4.6], [-13.6, 0.0], [-13.6, -4.6], [-13.6, -6.6],
    [-12.2, -7.2], [-10.5, -6.5],
    [-10.5, -2.0], [-10.5, 2.0], [-10.5, 4.6], [-12.0, 5.6],
  ], 0.56, 0.78, { bag: 0xd95c4a });

  // level 2: stroll along the atrium railing on both wings
  addWalker([
    [9.05, -10.0], [9.05, -4.0], [9.05, 2.0], [9.05, 4.2],
    [10.2, 6.6], [11.4, 4.2],
    [11.4, 2.0], [11.4, -4.0], [11.4, -10.0], [10.1, -11.2],
  ], 4.98, 0.85, { bag: 0x4a86c9 });
  addWalker([
    [-8.9, 4.0], [-8.9, -2.0], [-8.9, -7.0], [-8.9, -10.0],
    [-10.2, -11.0], [-11.4, -10.0],
    [-11.4, -7.0], [-11.4, -2.0], [-11.4, 4.0], [-10.1, 5.0],
  ], 4.98, 0.78, { bag: 0xe3b23c });

  // escalator passengers ride with the steps (one lane up, one lane down)
  const riders = [];
  const addRider = (lane, dir) => {
    const fig = buildStanding({ sway: 0.02 });
    fig.rotation.y = dir > 0 ? Math.PI : 0;
    detail.add(fig);
    riders.push({ fig, lane, dir, phase: rng.next() });
  };
  addRider(-0.62, 1);
  addRider(-0.62, 1);
  addRider(0.62, -1);

  // shoppers paused in front of counters / shelves
  const browsing = [
    [-13.0, 0.55, 8.05, 0],
    [-10.1, 0.55, 8.05, 0],
    [14.0, 0.55, 7.95, 0],
    [-14.35, 0.55, 1.4, -Math.PI / 2],
    [-9.35, 4.98, 8.0, 0],
  ];
  for (const [x, y, z, ry] of browsing) {
    const fig = buildStanding({ bag: rng.chance(0.5) ? rng.pick(bagColors) : undefined });
    fig.position.set(x, y, z);
    fig.rotation.y = ry;
    statics.push(fig);
    detail.add(fig);
  }

  // two people leaning on the atrium railing, looking down at the ground floor
  for (const [x, z, ry] of [[8.42, 2.6, -Math.PI / 2], [-8.42, -3.4, Math.PI / 2]]) {
    const fig = buildStanding({ sway: 0.012 });
    fig.position.set(x, 4.98, z);
    fig.rotation.y = ry;
    statics.push(fig);
    detail.add(fig);
  }

  // kids corner tucked under the KIDS ZONE banner
  const playMatMat = new THREE.MeshStandardMaterial({ color: 0x2f6f7d, roughness: 0.92 });
  const playMat = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.04, 2.5), playMatMat);
  playMat.position.set(18.0, 0.565, -1.6);
  detail.add(playMat);
  const matTrim = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.035, 2.7), new THREE.MeshStandardMaterial({ color: 0xe3b23c, roughness: 0.9 }));
  matTrim.position.set(18.0, 0.556, -1.6);
  detail.add(matTrim);
  for (const [x, z, ry] of [[17.35, -0.9, 0.6], [18.6, -2.35, -2.1]]) {
    const kid = buildStanding({ scale: 0.62, sway: 0.03, shirt: rng.pick([0x6fe0ff, 0xff8f6b, 0xe3b23c]) });
    kid.position.set(x, 0.585, z);
    kid.rotation.y = ry;
    statics.push(kid);
    detail.add(kid);
  }
  const toySpots = [];
  for (let i = 0; i < 7; i++) {
    toySpots.push({
      x: 17.2 + (i % 3) * 0.34,
      y: 0.66 + Math.floor(i / 3) * 0.16,
      z: -2.1 + (i % 2) * 0.36,
      ry: rng.range(0, 1.2),
      sx: 0.16,
      sy: 0.16,
      sz: 0.16,
      color: rng.pick([0xd95c4a, 0x4a86c9, 0xe3b23c, 0x54a06a, 0xc06fb0]),
    });
  }
  instanced(detail, unitBox, whiteProductMat, toySpots);

  /* ---------------- entrance atrium: seasonal feature display ---------------- */
  const feature = new THREE.Group();
  feature.position.set(0, 0.55, -5.8);
  detail.add(feature);
  const podium = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 1.95, 0.3, 28), new THREE.MeshStandardMaterial({ color: 0xe4ddd1, roughness: 0.72 }));
  podium.position.y = 0.15;
  feature.add(podium);
  const podiumTop = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.68, 0.06, 28), new THREE.MeshStandardMaterial({ color: 0x3a4550, roughness: 0.45, metalness: 0.35 }));
  podiumTop.position.y = 0.32;
  feature.add(podiumTop);
  const tree = mergedMesh([
    paintGeo(new THREE.CylinderGeometry(0.12, 0.17, 0.85, 8).translate(0, 0.78, 0), 0x6b4a2c),
    paintGeo(new THREE.ConeGeometry(0.98, 1.15, 12).translate(0, 1.45, 0), 0x2c5637),
    paintGeo(new THREE.ConeGeometry(0.76, 1.0, 12).translate(0, 2.02, 0), 0x35603c),
    paintGeo(new THREE.ConeGeometry(0.52, 0.85, 12).translate(0, 2.55, 0), 0x3d6a43),
  ]);
  // Trunk already starts at y≈0.355 (podium top); a 0.35 offset made it float.
  tree.position.y = 0;
  feature.add(tree);
  const treeLightMat = new THREE.MeshStandardMaterial({
    color: 0xffe6b8,
    emissive: 0xffc160,
    emissiveIntensity: 0.8,
    roughness: 0.35,
  });
  const treeLights = [];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 * 3 + 0.4;
    const level = i % 3;
    const r = (0.9 - level * 0.24) * 0.94;
    treeLights.push({
      x: Math.cos(a) * r,
      y: 0.35 + 1.32 + level * 0.55 + rng.range(-0.1, 0.12),
      z: Math.sin(a) * r,
      sx: 0.9 + rng.range(0, 0.5),
    });
  }
  instanced(feature, new THREE.SphereGeometry(0.055, 6, 5), treeLightMat, treeLights);
  const giftSpots2 = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    const s = 0.26 + rng.range(0, 0.16);
    giftSpots2.push({
      x: Math.cos(a) * 1.15,
      y: 0.35 + s * 0.5,
      z: Math.sin(a) * 1.15,
      ry: rng.range(0, 1.6),
      sx: s,
      sy: s,
      sz: s,
      color: rng.pick(giftColors),
    });
  }
  instanced(feature, unitBox, whiteProductMat, giftSpots2);
  const featureLight = new THREE.PointLight(0xffb86b, 0, 12, 2);
  featureLight.position.set(0, 0.55 + 2.2, -5.8);
  group.add(featureLight);

  /* ---------------- floor inlay in the entrance rotunda ---------------- */
  const inlayMat = new THREE.MeshStandardMaterial({ color: 0xc9a86a, metalness: 0.55, roughness: 0.34 });
  const inlayOuter = new THREE.Mesh(new THREE.RingGeometry(2.2, 2.42, 52), inlayMat);
  inlayOuter.rotation.x = -Math.PI / 2;
  inlayOuter.position.set(0, 0.578, -9.4);
  detail.add(inlayOuter);
  const inlayInner = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.2, 40), inlayMat);
  inlayInner.rotation.x = -Math.PI / 2;
  inlayInner.position.set(0, 0.578, -9.4);
  detail.add(inlayInner);
  const inlaySpokes = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    inlaySpokes.push({
      x: Math.cos(a) * 1.7,
      y: 0.578,
      z: -9.4 + Math.sin(a) * 1.7,
      ry: -a,
      sx: 0.86,
      sy: 0.022,
      sz: 0.09,
    });
  }
  instanced(detail, unitBox, inlayMat, inlaySpokes);

  /* ---------------- hanging zone wayfinding ---------------- */
  const zoneSigns = [
    [-6.0, 7.55, -10.4, 'MARKET', 'FRESH · DAILY · LOCAL', '#7fe7ff'],
    [6.0, 7.5, -8.4, 'LEVEL 02', 'FASHION · DINING', '#ff8fc7'],
    [0, 6.75, -5.8, 'SEASONAL', 'WINTER GIFT FAIR', '#ffd77f'],
  ];
  const zoneCables = [];
  for (const [x, y, z, title, sub, accent] of zoneSigns) {
    addPanel(x, y, z, 3.0, 0.92, title, sub, accent, Math.PI);
    const holderY = y + 0.46;
    const len = 9.3 - holderY;
    for (const dx of [-0.95, 0.95]) {
      zoneCables.push({ x: x + dx, y: holderY + len / 2, z, sy: len });
    }
  }
  instanced(detail, new THREE.CylinderGeometry(0.014, 0.014, 1, 4), darkMetal, zoneCables);

  /* ---------------- shopfront lightbox strips ---------------- */
  const shopBoxMat = new THREE.MeshStandardMaterial({
    color: 0xffe6bd,
    emissive: 0xffb85c,
    emissiveIntensity: 1.0,
    roughness: 0.4,
  });
  const lightboxSpots = [];
  for (const x of [-14, -10, 10, 14]) lightboxSpots.push({ x, y: 3.45, z: 8.55, sx: 4.4, sy: 0.14, sz: 0.14 });
  for (const x of [-10, 14]) lightboxSpots.push({ x, y: 6.45, z: 8.55, sx: 4.4, sy: 0.14, sz: 0.14 });
  instanced(detail, unitBox, shopBoxMat, lightboxSpots);

  /* ---------------- level 2 railing planters ---------------- */
  const planterBoxes = [];
  const planterGreens = [];
  for (const side of [-1, 1]) {
    for (const z of [-9, -5, -1, 3, 7]) {
      planterBoxes.push({ x: side * 8.0, y: 6.28, z, sx: 0.28, sy: 0.28, sz: 1.5 });
      for (let i = 0; i < 4; i++) {
        planterGreens.push({
          x: side * 8.0 + rng.range(-0.08, 0.08),
          y: 6.52 + rng.range(0, 0.14),
          z: z - 0.55 + i * 0.37,
          sx: 0.8 + rng.range(0, 0.5),
          sy: 0.8 + rng.range(0, 0.6),
          sz: 0.8 + rng.range(0, 0.5),
          color: rng.pick([0x4f8a3a, 0x3f7331, 0xff7fa8, 0xffd166, 0xc06fb0]),
        });
      }
    }
  }
  instanced(detail, unitBox, new THREE.MeshStandardMaterial({ color: 0xcfd4d6, roughness: 0.75 }), planterBoxes);
  instanced(detail, new THREE.IcosahedronGeometry(0.15, 0), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), planterGreens);

  /* ---------------- scattered props ---------------- */
  const binGeo = mergeGeometries([
    paintGeo(new THREE.CylinderGeometry(0.29, 0.25, 0.82, 12).translate(0, 0.41, 0), 0x3f4a52),
    paintGeo(new THREE.TorusGeometry(0.28, 0.03, 4, 12).rotateX(Math.PI / 2).translate(0, 0.82, 0), 0x8d99a2),
    paintGeo(new THREE.BoxGeometry(0.2, 0.12, 0.06).translate(0, 0.9, 0), 0x262d33),
  ], false);
  instanced(detail, binGeo, propMat, [
    { x: -7.9, y: 0.55, z: -11.9 },
    { x: 7.9, y: 0.55, z: -11.9 },
    { x: -18.7, y: 0.55, z: 6.2 },
    { x: 18.9, y: 0.55, z: 5.4 },
  ]);
  const benchGeo = mergeGeometries([
    paintGeo(new THREE.BoxGeometry(1.9, 0.12, 0.5).translate(0, 0.45, 0), 0x8a5a35),
    paintGeo(new THREE.BoxGeometry(1.9, 0.44, 0.1).translate(0, 0.71, -0.22), 0x8a5a35),
    paintGeo(new THREE.BoxGeometry(0.1, 0.45, 0.5).translate(-0.8, 0.22, 0), 0x2e353d),
    paintGeo(new THREE.BoxGeometry(0.1, 0.45, 0.5).translate(0.8, 0.22, 0), 0x2e353d),
  ], false);
  instanced(detail, benchGeo, propMat, [
    { x: -6.4, y: 0.55, z: -2.2, ry: Math.PI },
    { x: 6.6, y: 0.55, z: 6.25, ry: 0 },
  ]);

  const cartGeo = mergeGeometries([
    paintGeo(new THREE.BoxGeometry(0.95, 0.42, 0.6).translate(0, 0.76, 0), 0x9aa4ac),
    paintGeo(new THREE.BoxGeometry(0.95, 0.08, 0.6).translate(0, 0.99, 0), 0x78828a),
    paintGeo(new THREE.BoxGeometry(0.05, 0.34, 0.05).translate(-0.53, 0.88, 0.24), 0x2e353d),
    paintGeo(new THREE.BoxGeometry(0.05, 0.34, 0.05).translate(0.53, 0.88, 0.24), 0x2e353d),
    paintGeo(new THREE.BoxGeometry(1.06, 0.05, 0.05).translate(0, 1.09, 0.24), 0x2e353d),
    paintGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 8).rotateX(Math.PI / 2).translate(-0.36, 0.52, -0.26), 0x1a1e23),
    paintGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 8).rotateX(Math.PI / 2).translate(0.36, 0.52, -0.26), 0x1a1e23),
    paintGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 8).rotateX(Math.PI / 2).translate(-0.36, 0.52, 0.26), 0x1a1e23),
    paintGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 8).rotateX(Math.PI / 2).translate(0.36, 0.52, 0.26), 0x1a1e23),
  ], false);
  const cartProp = new THREE.Mesh(cartGeo, propMat);
  cartProp.position.set(2.6, 0.55, -11.0);
  cartProp.rotation.y = 0.3;
  detail.add(cartProp);

  const strollerGeo = mergeGeometries([
    paintGeo(new THREE.BoxGeometry(0.42, 0.26, 0.6).translate(0, 0.54, 0), 0x4a5560),
    paintGeo(new THREE.BoxGeometry(0.42, 0.34, 0.12).translate(0, 0.72, -0.3), 0x4a5560),
    paintGeo(new THREE.BoxGeometry(0.44, 0.06, 0.42).translate(0, 0.86, -0.12), 0x3a4550),
    paintGeo(new THREE.BoxGeometry(0.04, 0.5, 0.04).translate(-0.16, 0.9, 0.3), 0x2e353d),
    paintGeo(new THREE.BoxGeometry(0.04, 0.5, 0.04).translate(0.16, 0.9, 0.3), 0x2e353d),
    paintGeo(new THREE.BoxGeometry(0.36, 0.04, 0.04).translate(0, 1.14, 0.3), 0x2e353d),
    paintGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 8).rotateX(Math.PI / 2).translate(-0.26, 0.16, -0.24), 0x1a1e23),
    paintGeo(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 8).rotateX(Math.PI / 2).translate(0.26, 0.16, -0.24), 0x1a1e23),
    paintGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 8).rotateX(Math.PI / 2).translate(-0.26, 0.14, 0.26), 0x1a1e23),
    paintGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 8).rotateX(Math.PI / 2).translate(0.26, 0.14, 0.26), 0x1a1e23),
  ], false);
  const stroller = new THREE.Mesh(strollerGeo, propMat);
  stroller.position.set(-2.5, 0.55, -11.2);
  stroller.rotation.y = -0.5;
  detail.add(stroller);

  /* ---------------- shelf price tags ---------------- */
  const tagMat = new THREE.MeshBasicMaterial({
    map: signTexture('$9.9', 'SALE', { accent: '#ffd77f', width: 256, height: 160 }),
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  interiorSignMats.push(tagMat);
  const tagSpots = [];
  for (const x of [-15.6, -11.6, 11.6, 15.6]) {
    tagSpots.push({ x, y: 1.72, z: -5.66, ry: Math.PI });
    tagSpots.push({ x, y: 2.34, z: -5.66, ry: Math.PI });
  }
  instanced(detail, new THREE.PlaneGeometry(0.62, 0.4), tagMat, tagSpots);

  /* ---------------- jewelry sparkle ---------------- */
  const gemMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffd77f,
    emissiveIntensity: 0.7,
    metalness: 0.7,
    roughness: 0.18,
  });
  const gemSpots = [];
  for (let i = 0; i < 20; i++) {
    gemSpots.push({
      x: -11.15 + (i % 10) * 0.26,
      y: 6.24 + (Math.floor(i / 10) % 2) * 0.06,
      z: 9.02 + Math.floor(i / 10) * 0.12,
      ry: rng.range(0, Math.PI),
      sx: 0.85 + rng.range(0, 0.5),
      sy: 0.85 + rng.range(0, 0.5),
      color: rng.pick([0xffd77f, 0xfff0c0, 0xa8e6ff, 0xffc2e0]),
    });
  }
  instanced(detail, new THREE.OctahedronGeometry(0.062, 0), gemMat, gemSpots);

  /* ---------------- bakery baskets ---------------- */
  const basketTable = mergedMesh([
    paintGeo(new THREE.BoxGeometry(1.55, 0.09, 0.88).translate(0, 0.44, 0), 0x8a5a35),
    paintGeo(new THREE.BoxGeometry(0.08, 0.44, 0.72).translate(-0.68, 0.22, 0), 0x2e353d),
    paintGeo(new THREE.BoxGeometry(0.08, 0.44, 0.72).translate(0.68, 0.22, 0), 0x2e353d),
  ]);
  basketTable.position.set(-11.9, 0.55, 8.0);
  detail.add(basketTable);
  const basketSpots = [];
  const breadSpots = [];
  for (let b = 0; b < 3; b++) {
    const bx = -12.45 + b * 0.55;
    const bz = 7.85 + (b % 2) * 0.28;
    basketSpots.push({ x: bx, y: 1.08, z: bz });
    for (let i = 0; i < 3; i++) {
      breadSpots.push({
        x: bx - 0.07 + (i % 2) * 0.14,
        y: 1.14 + Math.floor(i / 2) * 0.05,
        z: bz - 0.08 + (i % 3) * 0.07,
        rz: Math.PI / 2,
        ry: rng.range(0, 1.5),
        sx: 0.85 + rng.range(0, 0.3),
        color: rng.pick([0xd9a441, 0xc98a4a, 0xe8c58b]),
      });
    }
  }
  instanced(detail, new THREE.CylinderGeometry(0.19, 0.15, 0.15, 10), new THREE.MeshStandardMaterial({ color: 0xa9793f, roughness: 0.85 }), basketSpots);
  instanced(detail, new THREE.CapsuleGeometry(0.062, 0.12, 3, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }), breadSpots);

  /* ---------------- bookstore: extend the colour book wall ---------------- */
  const wallFrames = [];
  for (const ux of [-18.4, -9.6]) {
    for (let l = 0; l < 6; l++) {
      wallFrames.push({ x: ux, y: 0.92 + l * 0.46, z: 10.88, sx: 1.6, sy: 0.06, sz: 0.32 });
    }
    for (const dx of [-0.78, 0.78]) {
      wallFrames.push({ x: ux + dx, y: 2.1, z: 10.88, sx: 0.06, sy: 2.35, sz: 0.34 });
    }
  }
  instanced(detail, unitBox, bookFrameMat, wallFrames);
  const wallBooks = [];
  for (const ux of [-18.4, -9.6]) {
    for (let l = 0; l < 5; l++) {
      for (let i = 0; i < 9; i++) {
        wallBooks.push({
          x: ux - 0.62 + i * 0.155,
          y: 1.24 + l * 0.46,
          z: 10.87,
          ry: rng.range(-0.09, 0.09),
          sy: 0.72 + rng.range(0, 0.55),
          color: rng.pick(bookColors),
        });
      }
    }
  }
  instanced(detail, new THREE.BoxGeometry(0.12, 0.38, 0.19), whiteProductMat, wallBooks);

  /* ---------------- level 2: extra mannequins in fresh colours ---------------- */
  const mannequinGeo = (dress) => mergeGeometries([
    paintGeo(new THREE.CylinderGeometry(0.36, 0.4, 0.07, 12).translate(0, 0.04, 0), 0x2e353d),
    paintGeo(new THREE.ConeGeometry(0.4, 1.15, 12).translate(0, 0.66, 0), dress),
    paintGeo(new THREE.CapsuleGeometry(0.18, 0.32, 3, 8).translate(0, 1.42, 0), 0xe9dfd2),
    paintGeo(new THREE.SphereGeometry(0.16, 10, 8).translate(0, 1.82, 0), 0xe9dfd2),
  ], false);
  for (const [x, z, ry, dress] of [[12.6, 2.6, -0.5, 0x8be38b], [12.2, -3.2, 0.8, 0xefe4d2]]) {
    const m = new THREE.Mesh(mannequinGeo(dress), propMat);
    m.position.set(x, 4.98, z);
    m.rotation.y = ry;
    detail.add(m);
  }

  const animDummy = new THREE.Object3D();

  function update(time, dt, night) {
    // escalator steps + handrail belt share the same travel time
    for (let i = 0; i < steps.length; i++) {
      const t = ((i / steps.length + time * 0.055) % 1);
      steps[i].position.set(0, 0.8 + t * 4.0, 9 - t * 12.2);
    }
    escRailMap.offset.x = (escRailMap.offset.x + dt * 0.36) % 1;

    // checkout conveyor and the goods riding on it
    checkoutBeltMap.offset.x = (checkoutBeltMap.offset.x + dt * 0.13) % 1;
    for (let i = 0; i < 3; i++) {
      const t = (time * 0.065 + i / 3) % 1;
      animDummy.position.set(-16.6 + t * 1.4, 1.78, -9.2);
      animDummy.rotation.set(0, t * 3.5, 0);
      animDummy.scale.setScalar(1);
      animDummy.updateMatrix();
      beltItems.setMatrixAt(i, animDummy.matrix);
    }
    beltItems.instanceMatrix.needsUpdate = true;

    // shoppers
    for (const s of shoppers) {
      s.t = (s.t + s.speed * dt * 6) % 1;
      const p = s.curve.getPointAt(s.t, mallPoint);
      const tan = s.curve.getTangentAt(s.t, mallTangent);
      s.person.position.set(p.x, p.y, p.z);
      s.person.rotation.y = Math.atan2(tan.x, tan.z);
      animatePerson(s.person, time, 0.75);
    }

    const breathe = 0.93 + Math.sin(time * 2.1) * 0.07;
    const neonLevel = 0.55 + night * 2.9;
    neon.emissiveIntensity = neonLevel * breathe;
    neonAmber.emissiveIntensity = (0.6 + night * 2.6) * breathe;
    pendantMat.emissiveIntensity = 0.9 + night * 2.0;
    canopyLightMat.emissiveIntensity = 0.85 + night * 2.5;
    lampHeadMat.emissiveIntensity = 0.65 + night * 2.6;
    downlightMat.emissiveIntensity = 0.9 + night * 1.7 + Math.sin(time * 2.4) * 0.12;
    stripLightMat.emissiveIntensity = 1.0 + night * 1.6 + Math.sin(time * 1.8 + 1.2) * 0.1;
    kioskGlowMat.emissiveIntensity = 0.85 + night * 1.8 + Math.sin(time * 2.8 + 0.6) * 0.14;
    for (const glow of lampGlows) glow.material.opacity = night * 0.8;
    groundLight.intensity = 24 + night * 38;
    upperLight.intensity = 18 + night * 32;
    wingLight.intensity = night * 26;
    atriumAccent.intensity = night * 18;
    for (let i = 0; i < interiorSignMats.length; i++) {
      interiorSignMats[i].color.setScalar(0.9 + night * 0.14 + Math.sin(time * 1.6 + i * 0.9) * 0.06);
    }
    for (const mat of screenMats) mat.color.setHSL(0.52, 1, 0.55 + Math.sin(time * 3) * 0.04);

    /* ---- interior life: promenade walkers, aisle walkers, escalator riders ---- */
    for (const s of bagShoppers) {
      s.t = (s.t + s.speed * dt) % 1;
      const p = s.curve.getPointAt(s.t, mallPoint);
      const tan = s.curve.getTangentAt(s.t, mallTangent);
      s.person.position.set(p.x, p.y, p.z);
      s.person.rotation.y = Math.atan2(tan.x, tan.z);
      animatePerson(s.person, time, 0.85);
    }
    for (const w of walkers) {
      w.t = (w.t + w.speed * dt) % 1;
      const p = w.curve.getPointAt(w.t, mallPoint);
      const tan = w.curve.getTangentAt(w.t, mallTangent);
      w.fig.position.set(p.x, p.y, p.z);
      w.fig.rotation.y = Math.atan2(tan.x, tan.z);
      const swing = Math.sin(time * 6.2 + w.fig.userData.phase);
      w.fig.userData.legL.rotation.x = swing * 0.55;
      w.fig.userData.legR.rotation.x = -swing * 0.55;
      w.fig.userData.body.position.y = Math.abs(Math.cos(time * 6.2 + w.fig.userData.phase)) * 0.04;
    }
    for (const r of riders) {
      const t = (((r.phase + time * 0.055 * r.dir) % 1) + 1) % 1;
      r.fig.position.set(r.lane, 0.88 + t * 4.0, 9 - t * 12.2);
      r.fig.rotation.z = Math.sin(time * 1.3 + r.phase * 8) * 0.022;
      r.fig.visible = t > 0.02 && t < 0.965;
    }
    for (const s of statics) {
      s.userData.mesh.position.y = Math.sin(time * 0.9 + s.userData.phase) * 0.012;
      s.userData.mesh.rotation.z = Math.sin(time * 0.7 + s.userData.phase) * s.userData.sway;
    }

    /* ---- display + wayfinding glow follows the day/night blend ---- */
    treeLightMat.emissiveIntensity = (0.3 + night * 2.3) * (0.72 + Math.sin(time * 3.1) * 0.28);
    gemMat.emissiveIntensity = 0.45 + night * 1.8 + Math.sin(time * 2.2 + 0.7) * 0.22;
    shopBoxMat.emissiveIntensity = 0.75 + night * 2.3 + Math.sin(time * 2.6 + 1.1) * 0.1;
    featureLight.intensity = night * 9;
  }

  return { group, update, shoppers };
}
