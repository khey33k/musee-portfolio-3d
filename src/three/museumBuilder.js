import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { ATRIUM_DATA, COURSE_META, ROOMS_DATA } from '../data/courseData.js';
import { createGPUParticles } from './gpuParticles.js';
import {
  createAtriumBannerTexture,
  createBarkTextures,
  createBrushedBrassTextures,
  createCarraraMarbleTexture,
  createCartelTexture,
  createContactShadowTexture,
  createDoorSignTexture,
  createEdgeAOTexture,
  createEmissiveCoveTexture,
  createExhibitTexture,
  createFramedPhotoTexture,
  createFrameDropShadowTexture,
  createLeatherBenchTextures,
  createLightWashTexture,
  createMoucharabiehAlphaMap,
  createOakWoodTextures,
  createOliveLeafTextures,
  createPlasterWallTextures,
  createTravertineFloorTextures,
  createVarnishClearcoatNormalMap,
  createWoodFloorTextures,
} from './textures.js';
import { buildVolumetricCone, createVolumetricBeamMaterial } from './volumetricLight.js';

export const MUSEUM_LAYOUT = {
  eyeHeight: 1.68,
  atrium: {
    minX: -9,
    maxX: 9,
    minZ: -7,
    maxZ: 7,
    height: 5.6,
    entryPos: new THREE.Vector3(0, 1.68, 5.0),
    entryTarget: new THREE.Vector3(0, 1.58, -2.5),
  },
  doorHeight: 3.5,
  roomHeight: 4.4,
  dividerThickness: 0.8,
  outerThickness: 0.4,
};

/**
 * 3 ambiances lumineuses calibrées photographiquement (ACES Filmic + GTAO + Bloom subtil).
 */
export const LIGHTING_MOODS = {
  day: {
    id: 'day',
    label: 'Jour',
    uiTheme: 'light',
    bg: new THREE.Color('#EAE6DF'),
    fog: new THREE.Color('#EAE6DF'),
    exposure: 1.04,
    envIntensity: 0.72,
    hemiSky: new THREE.Color('#F5F8FC'),
    hemiGround: new THREE.Color('#CEC4B5'),
    hemiIntensity: 0.88,
    sunColor: new THREE.Color('#FFF5E4'),
    sunIntensity: 1.55,
    sunPos: new THREE.Vector3(5.8, 13.8, 4.4),
    atriumFillColor: new THREE.Color('#FFF8EC'),
    atriumFillIntensity: 11.5,
    roomLightColor: new THREE.Color('#FFF7E8'),
    roomLightIntensity: 9.2,
    coveEmissive: new THREE.Color('#FFFBF2'),
    coveEmissiveInt: 1.15,
    ledEmissive: new THREE.Color('#FFEED0'),
    ledEmissiveInt: 1.25,
    washOpacity: 0.56,
    volSunColor: new THREE.Color('#FFF5DF'),
    volSunOpacity: 0.14,
    volSpotColor: new THREE.Color('#FFF2D4'),
    volSpotOpacity: 0.085,
    particleColor: new THREE.Color('#FFF4DA'),
    particleOpacity: 0.36,
    reflectorColor: new THREE.Color('#9E988E'),
    bloomStrength: 0.16,
  },
  golden: {
    id: 'golden',
    label: 'Vernissage',
    uiTheme: 'warm',
    bg: new THREE.Color('#E0D3C3'),
    fog: new THREE.Color('#E0D3C3'),
    exposure: 1.0,
    envIntensity: 0.58,
    hemiSky: new THREE.Color('#FFE0BA'),
    hemiGround: new THREE.Color('#B39A7D'),
    hemiIntensity: 0.62,
    sunColor: new THREE.Color('#FFBA70'),
    sunIntensity: 2.05,
    sunPos: new THREE.Vector3(11.8, 7.8, 6.8),
    atriumFillColor: new THREE.Color('#FFDBA8'),
    atriumFillIntensity: 13.5,
    roomLightColor: new THREE.Color('#FFE2B6'),
    roomLightIntensity: 11.0,
    coveEmissive: new THREE.Color('#FFEBCA'),
    coveEmissiveInt: 1.28,
    ledEmissive: new THREE.Color('#FFD28E'),
    ledEmissiveInt: 1.85,
    washOpacity: 0.82,
    volSunColor: new THREE.Color('#FFBE6B'),
    volSunOpacity: 0.22,
    volSpotColor: new THREE.Color('#FFD088'),
    volSpotOpacity: 0.145,
    particleColor: new THREE.Color('#FFE0A8'),
    particleOpacity: 0.48,
    reflectorColor: new THREE.Color('#968876'),
    bloomStrength: 0.22,
  },
  night: {
    id: 'night',
    label: 'Nocturne',
    uiTheme: 'dark',
    bg: new THREE.Color('#101520'),
    fog: new THREE.Color('#101520'),
    exposure: 0.98,
    envIntensity: 0.34,
    hemiSky: new THREE.Color('#3C527A'),
    hemiGround: new THREE.Color('#26211D'),
    hemiIntensity: 0.32,
    sunColor: new THREE.Color('#8BA9DF'),
    sunIntensity: 0.42,
    sunPos: new THREE.Vector3(-4.0, 12.0, -5.0),
    atriumFillColor: new THREE.Color('#FFD59E'),
    atriumFillIntensity: 10.5,
    roomLightColor: new THREE.Color('#FFD8A4'),
    roomLightIntensity: 10.2,
    coveEmissive: new THREE.Color('#F2D29B'),
    coveEmissiveInt: 1.18,
    ledEmissive: new THREE.Color('#FFC878'),
    ledEmissiveInt: 2.55,
    washOpacity: 0.96,
    volSunColor: new THREE.Color('#7EA6E6'),
    volSunOpacity: 0.095,
    volSpotColor: new THREE.Color('#FFCA78'),
    volSpotOpacity: 0.195,
    particleColor: new THREE.Color('#DCE8FF'),
    particleOpacity: 0.42,
    reflectorColor: new THREE.Color('#646E80'),
    bloomStrength: 0.24,
  },
};

const WING_SPECS = {
  'north-west': {
    minX: -8.8,
    maxX: -0.2,
    minZ: -16.6,
    maxZ: -7.8,
    doorSide: 'south',
    doorCenter: -4.5,
    doorWidth: 3.4,
    atriumApproach: new THREE.Vector3(-4.5, 1.68, -4.6),
    roomEntry: new THREE.Vector3(-4.5, 1.68, -9.2),
    roomLook: new THREE.Vector3(-4.5, 1.5, -13.5),
    center: new THREE.Vector3(-4.5, 0, -12.2),
  },
  'north-east': {
    minX: 0.2,
    maxX: 8.8,
    minZ: -16.6,
    maxZ: -7.8,
    doorSide: 'south',
    doorCenter: 4.5,
    doorWidth: 3.4,
    atriumApproach: new THREE.Vector3(4.5, 1.68, -4.6),
    roomEntry: new THREE.Vector3(4.5, 1.68, -9.2),
    roomLook: new THREE.Vector3(4.5, 1.5, -13.5),
    center: new THREE.Vector3(4.5, 0, -12.2),
  },
  east: {
    minX: 9.8,
    maxX: 19.0,
    minZ: -4.8,
    maxZ: 4.8,
    doorSide: 'west',
    doorCenter: 0,
    doorWidth: 3.6,
    atriumApproach: new THREE.Vector3(6.4, 1.68, 0),
    roomEntry: new THREE.Vector3(11.3, 1.68, 0),
    roomLook: new THREE.Vector3(15.5, 1.5, 0),
    center: new THREE.Vector3(14.4, 0, 0),
  },
  'south-east': {
    minX: 0.2,
    maxX: 8.8,
    minZ: 7.8,
    maxZ: 16.6,
    doorSide: 'north',
    doorCenter: 4.5,
    doorWidth: 3.4,
    atriumApproach: new THREE.Vector3(4.5, 1.68, 4.6),
    roomEntry: new THREE.Vector3(4.5, 1.68, 9.2),
    roomLook: new THREE.Vector3(4.5, 1.5, 13.5),
    center: new THREE.Vector3(4.5, 0, 12.2),
  },
  'south-west': {
    minX: -8.8,
    maxX: -0.2,
    minZ: 7.8,
    maxZ: 16.6,
    doorSide: 'north',
    doorCenter: -4.5,
    doorWidth: 3.4,
    atriumApproach: new THREE.Vector3(-4.5, 1.68, 4.6),
    roomEntry: new THREE.Vector3(-4.5, 1.68, 9.2),
    roomLook: new THREE.Vector3(-4.5, 1.5, 13.5),
    center: new THREE.Vector3(-4.5, 0, 12.2),
  },
  west: {
    minX: -19.0,
    maxX: -9.8,
    minZ: -4.8,
    maxZ: 4.8,
    doorSide: 'east',
    doorCenter: 0,
    doorWidth: 3.6,
    atriumApproach: new THREE.Vector3(-6.4, 1.68, 0),
    roomEntry: new THREE.Vector3(-11.3, 1.68, 0),
    roomLook: new THREE.Vector3(-15.5, 1.5, 0),
    center: new THREE.Vector3(-14.4, 0, 0),
  },
};

function computeWallExhibitCamera(pos, normal, distance = 2.65) {
  const right = new THREE.Vector3(normal.z, 0, -normal.x).normalize();
  const viewPos = pos
    .clone()
    .addScaledVector(normal, distance)
    .addScaledVector(right, 0.52);
  viewPos.y = MUSEUM_LAYOUT.eyeHeight;

  const viewTarget = pos.clone().addScaledVector(right, 0.56);
  viewTarget.y = 1.94;

  return { viewPos, viewTarget };
}

/**
 * Sculptures muséales réalisées en matériaux nobles : marbre de Carrare veiné,
 * laiton brossé, bronze patiné et céramique émaillée.
 */
function buildSculpture(type, accentColor, sharedMats) {
  const group = new THREE.Group();

  const ceramicMat = new THREE.MeshPhysicalMaterial({
    color: accentColor,
    roughness: 0.2,
    metalness: 0.06,
    clearcoat: 0.95,
    clearcoatRoughness: 0.06,
    ior: 1.54,
    reflectivity: 0.8,
  });
  sharedMats.registerVarnish?.(ceramicMat);
  const { marbleMat, brassMat, bronzeMat } = sharedMats;

  switch (type) {
    case 'atrium-orb': {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.32, 48, 48), marbleMat);
      core.castShadow = true;
      core.receiveShadow = true;
      group.add(core);

      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.022, 24, 96), brassMat);
      ring1.rotation.x = Math.PI * 0.35;
      ring1.castShadow = true;
      group.add(ring1);

      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.016, 20, 96), bronzeMat);
      ring2.rotation.y = Math.PI * 0.4;
      ring2.rotation.x = -Math.PI * 0.22;
      ring2.castShadow = true;
      group.add(ring2);

      const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.011, 16, 72), brassMat);
      ring3.rotation.y = -Math.PI * 0.3;
      group.add(ring3);

      const orbitDot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 24, 24), brassMat);
      orbitDot.position.set(0.52, 0, 0);
      ring1.add(orbitDot);

      group.userData.animate = (t) => {
        ring1.rotation.z = t * 0.26;
        ring2.rotation.z = -t * 0.18;
        ring2.rotation.x = -Math.PI * 0.22 + Math.sin(t * 0.45) * 0.1;
        ring3.rotation.x = t * 0.36;
        core.position.y = Math.sin(t * 1.0) * 0.028;
      };
      break;
    }

    case 'astrolabe': {
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.022, 22, 76), brassMat);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.022, 22, 76), ceramicMat);
      r2.rotation.y = Math.PI / 2;
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), marbleMat);
      r1.castShadow = true;
      r2.castShadow = true;
      group.add(r1, r2, core);
      group.userData.animate = (t) => {
        r1.rotation.y = t * 0.36;
        r1.rotation.x = t * 0.18;
        r2.rotation.z = -t * 0.32;
        core.rotation.y = -t * 0.5;
        group.position.y = 1.56 + Math.sin(t * 1.1) * 0.026;
      };
      break;
    }

    case 'crystal': {
      const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.29, 0), marbleMat);
      ico.castShadow = true;
      const wire = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.37, 0),
        new THREE.MeshStandardMaterial({
          color: accentColor,
          wireframe: true,
          roughness: 0.25,
          metalness: 0.6,
        })
      );
      const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.014, 16, 60), brassMat);
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = -0.32;
      group.add(ico, wire, baseRing);
      group.userData.animate = (t) => {
        ico.rotation.y = t * 0.32;
        ico.rotation.x = Math.sin(t * 0.4) * 0.18;
        wire.rotation.y = -t * 0.22;
        wire.rotation.z = t * 0.14;
      };
      break;
    }

    case 'modular': {
      const boxes = [];
      const coords = [
        [-0.13, -0.13, 0],
        [0.13, -0.13, 0.07],
        [0, 0.13, -0.05],
        [0.15, 0.15, 0.11],
        [-0.15, 0.11, -0.11],
      ];
      coords.forEach(([x, y, z], i) => {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(0.185, 0.185, 0.185),
          i % 3 === 0 ? ceramicMat : i % 3 === 1 ? marbleMat : brassMat
        );
        m.position.set(x, y, z);
        m.castShadow = true;
        m.receiveShadow = true;
        boxes.push(m);
        group.add(m);
      });
      group.userData.animate = (t) => {
        group.rotation.y = t * 0.28;
        boxes.forEach((b, i) => {
          b.rotation.x = t * 0.22 + i;
          b.position.y = coords[i][1] + Math.sin(t * 1.3 + i) * 0.022;
        });
      };
      break;
    }

    case 'torus': {
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.23, 0.068, 140, 26, 2, 3), ceramicMat);
      knot.castShadow = true;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.012, 16, 72), brassMat);
      halo.rotation.x = Math.PI / 2.4;
      group.add(knot, halo);
      group.userData.animate = (t) => {
        knot.rotation.y = t * 0.34;
        knot.rotation.x = Math.sin(t * 0.45) * 0.22;
        halo.rotation.z = -t * 0.18;
      };
      break;
    }

    case 'balance': {
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.66, 18), bronzeMat);
      rod.rotation.z = Math.PI / 2;
      const leftSphere = new THREE.Mesh(new THREE.SphereGeometry(0.13, 32, 32), ceramicMat);
      leftSphere.position.x = -0.31;
      const rightCube = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), marbleMat);
      rightCube.position.x = 0.31;
      const pivot = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 4), brassMat);
      pivot.position.y = -0.22;
      const beam = new THREE.Group();
      beam.add(rod, leftSphere, rightCube);
      group.add(beam, pivot);
      group.userData.animate = (t) => {
        beam.rotation.z = Math.sin(t * 1.0) * 0.15;
        beam.rotation.y = t * 0.26;
        rightCube.rotation.x = t * 0.4;
      };
      break;
    }

    case 'monolith':
    default: {
      const slabs = [];
      for (let i = 0; i < 4; i++) {
        const w = 0.38 - i * 0.06;
        const slab = new THREE.Mesh(
          new THREE.BoxGeometry(w, 0.085, w),
          i === 2 ? ceramicMat : i === 3 ? brassMat : marbleMat
        );
        slab.position.y = -0.2 + i * 0.14;
        slab.rotation.y = i * 0.35;
        slab.castShadow = true;
        slabs.push(slab);
        group.add(slab);
      }
      group.userData.animate = (t) => {
        slabs.forEach((s, i) => {
          s.rotation.y = i * 0.35 + t * (0.18 + i * 0.07);
          s.position.y = -0.2 + i * 0.14 + Math.sin(t * 1.2 + i * 0.7) * 0.015;
        });
      };
      break;
    }
  }

  return group;
}

/**
 * Arbre olivier botanique réaliste en bac architectural travertin :
 *  - Vase tourné profilé + galets de rivière instanciés
 *  - Tronc organique courbe + 5 branches ramifiées en TubeGeometry avec écorce texturée + normalMap
 *  - 340 feuilles d'olivier lancéolées instanciées (InstancedMesh) avec variations naturelles de teinte
 */
function buildBotanicalOliveTree(x, z, seedOffset, shared) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  let seed = 1000 + seedOffset * 137;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  // Vase architectural galbé (LatheGeometry)
  const potProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.35, 0.0),
    new THREE.Vector2(0.38, 0.08),
    new THREE.Vector2(0.47, 0.56),
    new THREE.Vector2(0.49, 0.66),
    new THREE.Vector2(0.45, 0.69),
    new THREE.Vector2(0.42, 0.66),
    new THREE.Vector2(0.41, 0.6),
  ];
  const potMesh = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 36), shared.potMat);
  potMesh.castShadow = true;
  potMesh.receiveShadow = true;
  group.add(potMesh);

  // Socle fin laiton au pied du pot
  const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.365, 0.365, 0.03, 32), shared.brassMat);
  baseRing.position.y = 0.015;
  group.add(baseRing);

  // Terreau + 42 galets de rivière clairs instanciés
  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.41, 0.04, 24),
    new THREE.MeshStandardMaterial({ color: '#4B4036', roughness: 0.96 })
  );
  soil.position.y = 0.61;
  soil.receiveShadow = true;
  group.add(soil);

  const pebbleGeo = new THREE.DodecahedronGeometry(0.036, 1);
  const pebbleMat = new THREE.MeshStandardMaterial({ color: '#CFC8BC', roughness: 0.72 });
  const pebbles = new THREE.InstancedMesh(pebbleGeo, pebbleMat, 42);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 42; i++) {
    const a = rand() * Math.PI * 2;
    const r = 0.09 + Math.sqrt(rand()) * 0.29;
    dummy.position.set(Math.cos(a) * r, 0.635 + rand() * 0.012, Math.sin(a) * r);
    dummy.rotation.set(rand() * 3, rand() * 3, rand() * 3);
    dummy.scale.set(0.8 + rand() * 0.7, 0.45 + rand() * 0.25, 0.7 + rand() * 0.6);
    dummy.updateMatrix();
    pebbles.setMatrixAt(i, dummy.matrix);
  }
  pebbles.instanceMatrix.needsUpdate = true;
  group.add(pebbles);

  // Tronc courbe organique + 5 branches principales
  const trunkCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.58, 0),
    new THREE.Vector3((rand() - 0.5) * 0.08, 1.05, (rand() - 0.5) * 0.08),
    new THREE.Vector3((rand() - 0.5) * 0.14, 1.52, (rand() - 0.5) * 0.12),
    new THREE.Vector3((rand() - 0.5) * 0.1, 1.88, (rand() - 0.5) * 0.1),
  ]);
  const trunkMesh = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 18, 0.056, 10, false), shared.barkMat);
  trunkMesh.castShadow = true;
  trunkMesh.receiveShadow = true;
  group.add(trunkMesh);

  const crownCenters = [];
  const branchCount = 6;
  for (let b = 0; b < branchCount; b++) {
    const ang = (b / branchCount) * Math.PI * 2 + rand() * 0.5;
    const startT = 0.52 + rand() * 0.42;
    const p0 = trunkCurve.getPoint(startT);
    const reach = 0.38 + rand() * 0.26;
    const p1 = new THREE.Vector3(
      p0.x + Math.cos(ang) * reach * 0.55,
      p0.y + 0.26 + rand() * 0.22,
      p0.z + Math.sin(ang) * reach * 0.55
    );
    const p2 = new THREE.Vector3(
      p0.x + Math.cos(ang) * reach,
      p0.y + 0.44 + rand() * 0.34,
      p0.z + Math.sin(ang) * reach
    );
    const bCurve = new THREE.CatmullRomCurve3([p0, p1, p2]);
    const bMesh = new THREE.Mesh(new THREE.TubeGeometry(bCurve, 12, 0.022, 7, false), shared.barkMat);
    bMesh.castShadow = true;
    group.add(bMesh);
    crownCenters.push(p1, p2);
  }
  crownCenters.push(trunkCurve.getPoint(1.0).clone().add(new THREE.Vector3(0, 0.35, 0)));

  // 340 feuilles d'olivier délicates instanciées autour des extrémités de branches
  const leafCount = 340;
  const leaves = new THREE.InstancedMesh(shared.leafGeo, shared.leafMat, leafCount);
  leaves.castShadow = true;
  const leafColor = new THREE.Color();
  const palette = ['#6E8060', '#5E7051', '#7F9170', '#8C9B7D', '#546548'];

  for (let i = 0; i < leafCount; i++) {
    const anchor = crownCenters[i % crownCenters.length];
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const rad = 0.06 + Math.pow(rand(), 0.7) * 0.34;

    dummy.position.set(
      anchor.x + Math.sin(phi) * Math.cos(theta) * rad,
      anchor.y + Math.cos(phi) * rad * 0.78,
      anchor.z + Math.sin(phi) * Math.sin(theta) * rad
    );
    dummy.rotation.set(
      (rand() - 0.5) * 1.9,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 1.4
    );
    const s = 0.75 + rand() * 0.65;
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    leaves.setMatrixAt(i, dummy.matrix);

    leafColor.set(palette[Math.floor(rand() * palette.length)]);
    leaves.setColorAt(i, leafColor);
  }
  leaves.instanceMatrix.needsUpdate = true;
  if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
  group.add(leaves);

  // Ombre de contact douce au sol
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 1.65),
    new THREE.MeshBasicMaterial({ map: shared.shadowTex, transparent: true, depthWrite: false })
  );
  shadow.userData.noAO = true;
  shadow.renderOrder = 2;
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.005;
  group.add(shadow);

  return group;
}

/**
 * Banc architectural de musée en chêne massif + coussin en cuir sellier cognac surpiqué + entretoise laiton.
 */
function buildGalleryBench(x, z, rotY, oakMat, leatherMat, brassMat, shadowTex) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = rotY;

  // Cadre chêne massif
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.075, 0.62), oakMat);
  frame.position.y = 0.39;
  frame.castShadow = true;
  frame.receiveShadow = true;
  group.add(frame);

  // Coussin en cuir sellier cognac légèrement galbé aux bords
  const cushion = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.095, 0.56), leatherMat);
  cushion.position.y = 0.475;
  cushion.castShadow = true;
  cushion.receiveShadow = true;
  group.add(cushion);

  // Passepoil laiton fin entre le bois et le cuir
  const trim = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.012, 0.58), brassMat);
  trim.position.y = 0.43;
  group.add(trim);

  // Piètement architectural chêne + patins noirs discrets
  const legGeo = new THREE.BoxGeometry(0.085, 0.35, 0.5);
  [-0.86, 0.86].forEach((lx) => {
    const leg = new THREE.Mesh(legGeo, oakMat);
    leg.position.set(lx, 0.185, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    group.add(leg);
  });

  const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 1.7, 14), brassMat);
  rail.rotation.z = Math.PI / 2;
  rail.position.y = 0.16;
  group.add(rail);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.72, 1.1),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadow.userData.noAO = true;
  shadow.renderOrder = 2;
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.004;
  group.add(shadow);

  return group;
}

/**
 * Projecteur muséal articulé réaliste (type ERCO : adaptateur rail, étrier, corps cylindrique,
 * collerette anti-éblouissement, optique LED chaude qui profite du Bloom subtil).
 */
function buildErcoSpotlight(x, y, z, darkMetalMat, lensMat) {
  const rig = new THREE.Group();
  rig.position.set(x, y, z);

  // Adaptateur de rail
  const adapter = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 0.08), darkMetalMat);
  rig.add(adapter);

  // Tige + étrier U
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.09, 10), darkMetalMat);
  stem.position.y = -0.055;
  rig.add(stem);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, -0.135, 0);
  headGroup.rotation.x = Math.PI * 0.25;
  rig.add(headGroup);

  // Corps dissipateur cylindrique + bague avant
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.165, 20), darkMetalMat);
  headGroup.add(body);

  const snoot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.049, 0.052, 0.045, 20, 1, true),
    darkMetalMat
  );
  snoot.position.y = -0.095;
  headGroup.add(snoot);

  // Optique lumineuse chaude (déclenche le micro-bloom de lentille !)
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.038, 16), lensMat);
  lens.position.y = -0.084;
  lens.rotation.x = Math.PI / 2;
  headGroup.add(lens);

  return rig;
}

export function buildMuseum(scene, renderer, { hdrEnvs = null, pixelRatio = 1 } = {}) {
  const root = new THREE.Group();
  scene.add(root);

  const colliders = [];
  const interactables = [];
  const floorMeshes = [];
  const animatedObjects = [];
  const exhibitMap = new Map();
  const roomsMeta = new Map();

  const roomLights = [];
  const lightWashMats = [];
  const coveLightMats = [];
  const ledStripMats = [];
  const varnishedMaterials = [];

  function registerVarnish(mat) {
    if (mat && typeof mat.clearcoat === 'number') {
      varnishedMaterials.push({ mat, baseClearcoat: mat.clearcoat });
    }
    return mat;
  }

  // --- Textures PBR haute définition + Normal Maps + Alpha Maps + Emissive + Clearcoat Varnish ---
  const plaster = createPlasterWallTextures();
  const travertine = createTravertineFloorTextures(6, 5);
  const woodFloor = createWoodFloorTextures(3.5, 3.5);
  const oakTex = createOakWoodTextures(1.5, 1.5);
  const leatherTex = createLeatherBenchTextures();
  const marbleTex = createCarraraMarbleTexture();
  const brushedBrassTex = createBrushedBrassTextures();
  const barkTex = createBarkTextures();
  const oliveLeaf = createOliveLeafTextures();
  const moucharabiehAlpha = createMoucharabiehAlphaMap();
  const emissiveCoveTex = createEmissiveCoveTexture();
  const varnishNormalMap = createVarnishClearcoatNormalMap();
  const shadowTex = createContactShadowTexture();
  const edgeAOTex = createEdgeAOTexture();
  const frameShadowTex = createFrameDropShadowTexture();
  const lightWashTex = createLightWashTexture();

  // --- Matériaux PBR réalistes ---
  const wallMat = new THREE.MeshStandardMaterial({
    color: '#F5F2EC',
    map: plaster.map,
    normalMap: plaster.normalMap,
    normalScale: new THREE.Vector2(0.28, 0.28),
    roughness: 0.91,
    metalness: 0.0,
    envMapIntensity: 0.45,
  });

  const pilasterMat = new THREE.MeshStandardMaterial({
    color: '#EDE9E1',
    map: plaster.map,
    normalMap: plaster.normalMap,
    normalScale: new THREE.Vector2(0.32, 0.32),
    roughness: 0.86,
    metalness: 0.0,
    envMapIntensity: 0.5,
  });

  const ceilingMat = new THREE.MeshStandardMaterial({
    color: '#F6F4EE',
    roughness: 0.95,
    metalness: 0.0,
    envMapIntensity: 0.35,
  });

  // Chêne massif verni satiné (couche Clearcoat PBR + micro-relief du fil sous le vernis)
  const oakMat = registerVarnish(
    new THREE.MeshPhysicalMaterial({
      color: '#E6D6C2',
      map: oakTex.map,
      normalMap: oakTex.normalMap,
      normalScale: new THREE.Vector2(0.4, 0.4),
      roughness: 0.42,
      metalness: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.16,
      clearcoatNormalMap: oakTex.normalMap,
      clearcoatNormalScale: new THREE.Vector2(0.22, 0.22),
      ior: 1.52,
      envMapIntensity: 0.9,
    })
  );

  const shadowGapMat = new THREE.MeshStandardMaterial({
    color: '#25221E',
    roughness: 0.92,
  });

  // Cuir sellier ciré (Clearcoat patiné)
  const leatherMat = registerVarnish(
    new THREE.MeshPhysicalMaterial({
      map: leatherTex.map,
      normalMap: leatherTex.normalMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.4,
      metalness: 0.02,
      clearcoat: 0.34,
      clearcoatRoughness: 0.26,
    })
  );

  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: '#1E1D1B',
    roughness: 0.34,
    metalness: 0.78,
  });

  const brassMat = new THREE.MeshStandardMaterial({
    color: '#CEB07A',
    roughnessMap: brushedBrassTex.roughnessMap,
    roughness: 0.26,
    metalness: 0.88,
    envMapIntensity: 1.25,
  });

  const bronzeMat = new THREE.MeshStandardMaterial({
    color: '#3A322A',
    roughnessMap: brushedBrassTex.roughnessMap,
    roughness: 0.34,
    metalness: 0.8,
  });

  // Marbre de Carrare poli verni (Clearcoat brillant haute définition)
  const marbleMat = registerVarnish(
    new THREE.MeshPhysicalMaterial({
      map: marbleTex,
      roughness: 0.16,
      metalness: 0.02,
      clearcoat: 0.88,
      clearcoatRoughness: 0.08,
      clearcoatNormalMap: varnishNormalMap,
      clearcoatNormalScale: new THREE.Vector2(0.08, 0.08),
      ior: 1.56,
      envMapIntensity: 1.25,
    })
  );

  const limestoneMat = new THREE.MeshStandardMaterial({
    color: '#ECE8E0',
    map: plaster.map,
    normalMap: plaster.normalMap,
    normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 0.72,
    metalness: 0.02,
  });

  const potMat = new THREE.MeshStandardMaterial({
    color: '#DDD5C7',
    map: plaster.map,
    normalMap: plaster.normalMap,
    normalScale: new THREE.Vector2(0.45, 0.45),
    roughness: 0.76,
    metalness: 0.02,
  });

  const barkMat = new THREE.MeshStandardMaterial({
    map: barkTex.map,
    normalMap: barkTex.normalMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    roughness: 0.92,
  });

  const leafGeo = new THREE.PlaneGeometry(0.058, 0.125, 1, 2);
  // Légère courbure botanique naturelle de la feuille
  const lPos = leafGeo.attributes.position;
  for (let i = 0; i < lPos.count; i++) {
    const py = lPos.getY(i);
    lPos.setZ(i, -Math.abs(py) * 0.18);
  }
  leafGeo.computeVertexNormals();

  // Feuillage botanique avec Alpha Map explicite en niveaux de gris (découpe alphaTest)
  const leafMat = new THREE.MeshStandardMaterial({
    map: oliveLeaf.map,
    alphaMap: oliveLeaf.alphaMap,
    alphaTest: 0.45,
    side: THREE.DoubleSide,
    roughness: 0.58,
    metalness: 0.02,
  });

  // Claustra moucharabieh en laiton brossé PBR découpé par Alpha Map (ombres ajourées)
  const moucharabiehMat = new THREE.MeshStandardMaterial({
    color: '#D2B37B',
    roughnessMap: brushedBrassTex.roughnessMap,
    roughness: 0.28,
    metalness: 0.88,
    alphaMap: moucharabiehAlpha,
    alphaTest: 0.5,
    side: THREE.DoubleSide,
    envMapIntensity: 1.35,
  });

  // Rubans LED architecturaux émissifs (emissive + emissiveMap + emissiveIntensity)
  const ledStripMat = new THREE.MeshStandardMaterial({
    color: '#FFF9ED',
    emissive: LIGHTING_MOODS.day.ledEmissive.clone(),
    emissiveMap: emissiveCoveTex,
    emissiveIntensity: LIGHTING_MOODS.day.ledEmissiveInt,
    roughness: 0.28,
    metalness: 0.04,
  });
  ledStripMats.push(ledStripMat);

  const glassCaseMat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    transparent: true,
    opacity: 0.11,
    roughness: 0.04,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.4,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const frameGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#FFFFFF',
    transparent: true,
    opacity: 0.07,
    roughness: 0.08,
    metalness: 0.02,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.15,
    depthWrite: false,
  });

  // Optique chaude des spots ERCO (matériau émissif > 1.0 pour HDR et Bloom)
  const spotLensMat = new THREE.MeshStandardMaterial({
    color: '#FFF8EA',
    emissive: new THREE.Color('#FFEDC6'),
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });

  const sharedSculptureMats = { marbleMat, brassMat, bronzeMat, registerVarnish };
  const sharedTreeAssets = { potMat, brassMat, barkMat, leafGeo, leafMat, shadowTex };

  function addSolidBox(x1, x2, y1, y2, z1, z2, mat = wallMat, collide = true, castShadow = false) {
    const w = x2 - x1;
    const h = y2 - y1;
    const d = z2 - z1;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2);
    mesh.receiveShadow = true;
    mesh.castShadow = castShadow;
    root.add(mesh);

    if (collide && y1 < 2.2) {
      colliders.push({ minX: x1, maxX: x2, minZ: z1, maxZ: z2 });
    }
    return mesh;
  }

  // ============================================================================
  // 1. ÉCLAIRAGE GLOBAL PHOTOGRAPHIQUE
  // ============================================================================
  const hemiLight = new THREE.HemisphereLight(
    LIGHTING_MOODS.day.hemiSky,
    LIGHTING_MOODS.day.hemiGround,
    LIGHTING_MOODS.day.hemiIntensity
  );
  hemiLight.position.set(0, 12, 0);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(
    LIGHTING_MOODS.day.sunColor,
    LIGHTING_MOODS.day.sunIntensity
  );
  sunLight.position.copy(LIGHTING_MOODS.day.sunPos);
  sunLight.castShadow = true;
  // Shadow mapping dynamique PCFSoft (frustum resserré sur l'Atrium pour une grande finesse à 60+ FPS)
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 34;
  sunLight.shadow.camera.left = -11.5;
  sunLight.shadow.camera.right = 11.5;
  sunLight.shadow.camera.top = 11.5;
  sunLight.shadow.camera.bottom = -11.5;
  sunLight.shadow.bias = -0.0005;
  sunLight.shadow.normalBias = 0.022;
  scene.add(sunLight);

  const atriumFill = new THREE.PointLight(
    LIGHTING_MOODS.day.atriumFillColor,
    LIGHTING_MOODS.day.atriumFillIntensity,
    25,
    1.5
  );
  atriumFill.position.set(0, 4.7, 0);
  scene.add(atriumFill);

  // ============================================================================
  // 2. HALL CENTRAL (ATRIUM)
  // ============================================================================
  const A = MUSEUM_LAYOUT.atrium;
  const DH = MUSEUM_LAYOUT.doorHeight;
  const AH = A.height;

  const aoWallMat = new THREE.MeshBasicMaterial({
    map: edgeAOTex,
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });

  /**
   * Ajoute les bandes d'occlusion ambiante précalculée dans une pièce rectangulaire :
   * jonctions sol/murs, plafond/murs et les 4 angles verticaux (rendu réaliste à 0 coût GPU !).
   */
  function addRoomBakedAO(minX, maxX, minZ, maxZ, height, floorAO = true) {
    const w = maxX - minX;
    const d = maxZ - minZ;
    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;
    const bandCeil = 0.56;
    const bandCorner = 0.52;
    const bandFloor = 0.42;

    const addStrip = (px, py, pz, sw, sh, rx, ry, rz) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), aoWallMat);
      m.position.set(px, py, pz);
      m.rotation.order = 'YXZ';
      m.rotation.set(rx, ry, rz);
      m.userData.noAO = true;
      root.add(m);
    };

    // Jonction plafond / 4 murs (ombre douce descendant du plafond)
    addStrip(cx, height - bandCeil / 2, minZ + 0.016, w, bandCeil, 0, 0, Math.PI);
    addStrip(cx, height - bandCeil / 2, maxZ - 0.016, w, bandCeil, 0, Math.PI, Math.PI);
    addStrip(minX + 0.016, height - bandCeil / 2, cz, d, bandCeil, 0, Math.PI / 2, Math.PI);
    addStrip(maxX - 0.016, height - bandCeil / 2, cz, d, bandCeil, 0, -Math.PI / 2, Math.PI);

    // 4 angles verticaux mur-à-mur (2 plans par angle)
    // Angle Nord-Ouest (minX, minZ)
    addStrip(minX + bandCorner / 2, height / 2, minZ + 0.018, height, bandCorner, 0, 0, -Math.PI / 2);
    addStrip(minX + 0.018, height / 2, minZ + bandCorner / 2, height, bandCorner, 0, Math.PI / 2, Math.PI / 2);
    // Angle Nord-Est (maxX, minZ)
    addStrip(maxX - bandCorner / 2, height / 2, minZ + 0.018, height, bandCorner, 0, 0, Math.PI / 2);
    addStrip(maxX - 0.018, height / 2, minZ + bandCorner / 2, height, bandCorner, 0, -Math.PI / 2, -Math.PI / 2);
    // Angle Sud-Ouest (minX, maxZ)
    addStrip(minX + bandCorner / 2, height / 2, maxZ - 0.018, height, bandCorner, 0, Math.PI, Math.PI / 2);
    addStrip(minX + 0.018, height / 2, maxZ - bandCorner / 2, height, bandCorner, 0, Math.PI / 2, -Math.PI / 2);
    // Angle Sud-Est (maxX, maxZ)
    addStrip(maxX - bandCorner / 2, height / 2, maxZ - 0.018, height, bandCorner, 0, Math.PI, -Math.PI / 2);
    addStrip(maxX - 0.018, height / 2, maxZ - bandCorner / 2, height, bandCorner, 0, -Math.PI / 2, Math.PI / 2);

    // Ombre douce au sol le long des murs pleins
    if (floorAO) {
      addStrip(cx, 0.005, minZ + bandFloor / 2, w, bandFloor, -Math.PI / 2, 0, Math.PI);
      addStrip(cx, 0.005, maxZ - bandFloor / 2, w, bandFloor, -Math.PI / 2, 0, 0);
      addStrip(minX + bandFloor / 2, 0.005, cz, d, bandFloor, -Math.PI / 2, 0, Math.PI / 2);
      addStrip(maxX - bandFloor / 2, 0.005, cz, d, bandFloor, -Math.PI / 2, 0, -Math.PI / 2);
    }
  }

  // Réflexion planaire temps réel (Reflector) sous les dalles de travertin adouci de l'Atrium
  const atriumReflector = new Reflector(
    new THREE.PlaneGeometry(A.maxX - A.minX, A.maxZ - A.minZ),
    {
      color: LIGHTING_MOODS.day.reflectorColor.getHex(),
      textureWidth: 512,
      textureHeight: 512,
      clipBias: 0.003,
      multisample: 2,
    }
  );
  atriumReflector.rotation.x = -Math.PI / 2;
  atriumReflector.position.y = -0.003;
  atriumReflector.userData.noAO = true;
  root.add(atriumReflector);

  // Sol travertin adouci PBR verni (Clearcoat + 72 % pierre veinée + 28 % réflexion planaire)
  const atriumFloorMat = registerVarnish(
    new THREE.MeshPhysicalMaterial({
      map: travertine.map,
      roughnessMap: travertine.roughnessMap,
      normalMap: travertine.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      roughness: 0.36,
      metalness: 0.06,
      clearcoat: 0.7,
      clearcoatRoughness: 0.14,
      clearcoatNormalMap: travertine.normalMap,
      clearcoatNormalScale: new THREE.Vector2(0.18, 0.18),
      envMapIntensity: 1.15,
      transparent: true,
      opacity: 0.72,
    })
  );
  const atriumFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(A.maxX - A.minX, A.maxZ - A.minZ),
    atriumFloorMat
  );
  atriumFloor.rotation.x = -Math.PI / 2;
  atriumFloor.position.y = 0.001;
  atriumFloor.renderOrder = 1;
  atriumFloor.receiveShadow = true;
  atriumFloor.userData = { interactType: 'floor', roomId: 'atrium' };
  root.add(atriumFloor);
  floorMeshes.push(atriumFloor);

  // Boussole architecturale incrustée en laiton brossé
  const compassGroup = new THREE.Group();
  compassGroup.position.y = 0.003;
  const outerBrassRing = new THREE.Mesh(new THREE.RingGeometry(2.38, 2.43, 96), brassMat);
  outerBrassRing.rotation.x = -Math.PI / 2;
  outerBrassRing.userData.noAO = true;
  const innerBrassRing = new THREE.Mesh(new THREE.RingGeometry(1.52, 1.55, 72), brassMat);
  innerBrassRing.rotation.x = -Math.PI / 2;
  innerBrassRing.userData.noAO = true;
  compassGroup.add(outerBrassRing, innerBrassRing);

  // 6 lignes directionnelles en laiton pointant vers les 5 salles de séances + la Salle finale
  [
    [-4.5, -7],
    [4.5, -7],
    [9, 0],
    [4.5, 7],
    [-4.5, 7],
    [-9, 0],
  ].forEach(([tx, tz]) => {
    const len = 1.75;
    const angle = Math.atan2(tx, tz);
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.026, len), brassMat);
    ray.userData.noAO = true;
    ray.rotation.x = -Math.PI / 2;
    ray.rotation.z = angle;
    const dist = 2.42 + len / 2;
    const norm = Math.hypot(tx, tz);
    ray.position.set((tx / norm) * dist, 0.0005, (tz / norm) * dist);
    compassGroup.add(ray);
  });
  root.add(compassGroup);

  // Plafond périphérique + fentes techniques architecturales (diffusers linéaires)
  const skyMinX = -6;
  const skyMaxX = 6;
  const skyMinZ = -4;
  const skyMaxZ = 4;
  addSolidBox(A.minX, A.maxX, AH, AH + 0.35, A.minZ, skyMinZ, ceilingMat, false);
  addSolidBox(A.minX, A.maxX, AH, AH + 0.35, skyMaxZ, A.maxZ, ceilingMat, false);
  addSolidBox(A.minX, skyMinX, AH, AH + 0.35, skyMinZ, skyMaxZ, ceilingMat, false);
  addSolidBox(skyMaxX, A.maxX, AH, AH + 0.35, skyMinZ, skyMaxZ, ceilingMat, false);

  // Fentes linéaires sombres de ventilation/plafond architectural (subtil détail réel)
  [-5.5, 5.5].forEach((sz) => {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.02, 0.055), shadowGapMat);
    slot.position.set(0, AH - 0.005, sz);
    root.add(slot);
  });

  // Verrière architecturale OUVERTE sur le ciel HDR 360° (scene.background + IBL PMREM)
  // Meneaux métalliques fins de la verrière vitrée
  for (let mx = -4.5; mx <= 4.5; mx += 1.5) {
    const mBar = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.06, 8.0), darkMetalMat);
    mBar.position.set(mx, AH + 0.44, 0);
    root.add(mBar);
  }
  for (let mz = -2.0; mz <= 2.0; mz += 2.0) {
    const mCross = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.05, 0.038), darkMetalMat);
    mCross.position.set(0, AH + 0.44, mz);
    root.add(mCross);
  }

  // Rebord de puits de lumière + 4 bandeaux LED émissifs périphériques (emissiveMap) + cadre laiton + poutres chêne
  addSolidBox(skyMinX - 0.15, skyMaxX + 0.15, AH - 0.05, AH + 0.58, skyMinZ - 0.12, skyMinZ, ceilingMat, false);
  addSolidBox(skyMinX - 0.15, skyMaxX + 0.15, AH - 0.05, AH + 0.58, skyMaxZ, skyMaxZ + 0.12, ceilingMat, false);
  addSolidBox(skyMinX - 0.12, skyMinX, AH - 0.05, AH + 0.58, skyMinZ, skyMaxZ, ceilingMat, false);
  addSolidBox(skyMaxX, skyMaxX + 0.12, AH - 0.05, AH + 0.58, skyMinZ, skyMaxZ, ceilingMat, false);

  // 4 corniches lumineuses LED encastrées dans le puits de verrière
  const skyLedN = new THREE.Mesh(new THREE.PlaneGeometry(11.85, 0.11), ledStripMat);
  skyLedN.position.set(0, AH + 0.09, skyMinZ + 0.008);
  const skyLedS = new THREE.Mesh(new THREE.PlaneGeometry(11.85, 0.11), ledStripMat);
  skyLedS.position.set(0, AH + 0.09, skyMaxZ - 0.008);
  skyLedS.rotation.y = Math.PI;
  const skyLedW = new THREE.Mesh(new THREE.PlaneGeometry(7.85, 0.11), ledStripMat);
  skyLedW.position.set(skyMinX + 0.008, AH + 0.09, 0);
  skyLedW.rotation.y = Math.PI / 2;
  const skyLedE = new THREE.Mesh(new THREE.PlaneGeometry(7.85, 0.11), ledStripMat);
  skyLedE.position.set(skyMaxX - 0.008, AH + 0.09, 0);
  skyLedE.rotation.y = -Math.PI / 2;
  root.add(skyLedN, skyLedS, skyLedW, skyLedE);

  const skyRimN = new THREE.Mesh(new THREE.BoxGeometry(12.04, 0.04, 0.04), brassMat);
  skyRimN.position.set(0, AH - 0.02, skyMinZ);
  const skyRimS = skyRimN.clone();
  skyRimS.position.z = skyMaxZ;
  const skyRimW = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 8.04), brassMat);
  skyRimW.position.set(skyMinX, AH - 0.02, 0);
  const skyRimE = skyRimW.clone();
  skyRimE.position.x = skyMaxX;
  root.add(skyRimN, skyRimS, skyRimW, skyRimE);

  for (let bx = -4.5; bx <= 4.5; bx += 1.5) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.28, 8.0), oakMat);
    beam.position.set(bx, AH + 0.12, 0);
    beam.castShadow = true;
    root.add(beam);
  }
  const crossBeam1 = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.16, 0.1), oakMat);
  crossBeam1.position.set(0, AH + 0.24, -1.6);
  const crossBeam2 = crossBeam1.clone();
  crossBeam2.position.z = 1.6;
  root.add(crossBeam1, crossBeam2);

  // ============================================================================
  // LUMIÈRE VOLUMÉTRIQUE 3D (Shader GLSL Tyndall / Mie : verrière + spots muséaux)
  // ============================================================================
  const volumetricGroup = new THREE.Group();
  root.add(volumetricGroup);

  const volSunMat = createVolumetricBeamMaterial({
    color: LIGHTING_MOODS.day.volSunColor,
    opacity: LIGHTING_MOODS.day.volSunOpacity,
    edgePower: 2.05,
    noiseScale: 0.48,
    rayFreq: 5.0,
    lightDir: LIGHTING_MOODS.day.sunPos.clone().negate().normalize(),
  });

  const volSpotMat = createVolumetricBeamMaterial({
    color: LIGHTING_MOODS.day.volSpotColor,
    opacity: LIGHTING_MOODS.day.volSpotOpacity,
    edgePower: 2.35,
    noiseScale: 0.75,
    rayFreq: 4.0,
    lightDir: new THREE.Vector3(0, -1, 0),
  });

  animatedObjects.push((t) => {
    volSunMat.uniforms.uTime.value = t;
    volSpotMat.uniforms.uTime.value = t;
  });

  // 3 colonnes de lumière solaire / lunaire volumétrique obliques traversant la verrière
  [
    {
      top: new THREE.Vector3(-2.4, AH + 0.25, -1.6),
      bot: new THREE.Vector3(-3.9, 0.08, -0.15),
      rTop: 0.85,
      rBot: 1.75,
    },
    {
      top: new THREE.Vector3(0.45, AH + 0.25, -0.65),
      bot: new THREE.Vector3(-0.65, 0.08, 0.65),
      rTop: 0.96,
      rBot: 2.05,
    },
    {
      top: new THREE.Vector3(3.15, AH + 0.25, -1.25),
      bot: new THREE.Vector3(1.85, 0.08, 0.25),
      rTop: 0.82,
      rBot: 1.65,
    },
  ].forEach((b) => {
    volumetricGroup.add(
      buildVolumetricCone({
        topPos: b.top,
        bottomPos: b.bot,
        topRadius: b.rTop,
        bottomRadius: b.rBot,
        radialSegments: 36,
        material: volSunMat,
      })
    );
  });

  // Projecteur zénithal volumétrique focalisé sur la sculpture centrale de l'Atrium
  volumetricGroup.add(
    buildVolumetricCone({
      topPos: new THREE.Vector3(0, AH + 0.12, 0),
      bottomPos: new THREE.Vector3(0, 0.82, 0),
      topRadius: 0.18,
      bottomRadius: 1.52,
      radialSegments: 36,
      material: volSpotMat,
    })
  );

  // 2 faisceaux volumétriques de spots d'accent sur les panneaux patrimoniaux Constantine (mur Ouest)
  [-3.72, 3.92].forEach((wz) => {
    volumetricGroup.add(
      buildVolumetricCone({
        topPos: new THREE.Vector3(-8.08, AH - 0.18, wz),
        bottomPos: new THREE.Vector3(-8.76, 0.95, wz),
        topRadius: 0.08,
        bottomRadius: 1.05,
        radialSegments: 28,
        material: volSpotMat,
      })
    );
  });

  // Murs périphériques de l'Atrium
  addSolidBox(-9.8, -6.2, 0, AH, -7.8, -7.0);
  addSolidBox(-2.8, 2.8, 0, AH, -7.8, -7.0);
  addSolidBox(6.2, 9.8, 0, AH, -7.8, -7.0);
  addSolidBox(-6.2, -2.8, DH, AH, -7.8, -7.0, wallMat, false);
  addSolidBox(2.8, 6.2, DH, AH, -7.8, -7.0, wallMat, false);

  addSolidBox(-9.8, -6.2, 0, AH, 7.0, 7.8);
  addSolidBox(-2.8, 2.8, 0, AH, 7.0, 7.8);
  addSolidBox(6.2, 9.8, 0, AH, 7.0, 7.8);
  addSolidBox(-6.2, -2.8, DH, AH, 7.0, 7.8, wallMat, false);
  addSolidBox(2.8, 6.2, DH, AH, 7.0, 7.8, wallMat, false);

  addSolidBox(9.0, 9.8, 0, AH, -7.0, -1.8);
  addSolidBox(9.0, 9.8, 0, AH, 1.8, 7.0);
  addSolidBox(9.0, 9.8, DH, AH, -1.8, 1.8, wallMat, false);

  // Mur Ouest de l'Atrium : portail vers la Salle finale (06) encadré par les deux panneaux Constantine
  addSolidBox(-9.8, -9.0, 0, AH, -7.0, -1.8);
  addSolidBox(-9.8, -9.0, 0, AH, 1.8, 7.0);
  addSolidBox(-9.8, -9.0, DH, AH, -1.8, 1.8, wallMat, false);

  // Pilastres architecturaux
  [
    [-2.58, -6.92, 0.26, 0.16],
    [2.58, -6.92, 0.26, 0.16],
    [-2.58, 6.92, 0.26, 0.16],
    [2.58, 6.92, 0.26, 0.16],
    [-8.92, -2.05, 0.16, 0.26],
    [-8.92, 2.05, 0.16, 0.26],
    [8.92, -2.05, 0.16, 0.26],
    [8.92, 2.05, 0.16, 0.26],
  ].forEach(([px, pz, pw, pd]) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(pw, AH, pd), pilasterMat);
    pil.position.set(px, AH / 2, pz);
    pil.castShadow = true;
    pil.receiveShadow = true;
    root.add(pil);
  });

  // Plinthes avec joint creux architectural
  function addAtriumBaseboard(cx, cz, len, isHorizontal) {
    const w = isHorizontal ? len : 0.032;
    const d = isHorizontal ? 0.032 : len;
    const oakBase = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, d), oakMat);
    oakBase.position.set(cx, 0.055, cz);
    const reveal = new THREE.Mesh(new THREE.BoxGeometry(w, 0.018, d), shadowGapMat);
    reveal.position.set(cx, 0.119, cz);
    root.add(oakBase, reveal);
  }
  addAtriumBaseboard(0, -6.98, 5.5, true);
  addAtriumBaseboard(-7.6, -6.98, 2.75, true);
  addAtriumBaseboard(7.6, -6.98, 2.75, true);
  addAtriumBaseboard(0, 6.98, 5.5, true);
  addAtriumBaseboard(-7.6, 6.98, 2.75, true);
  addAtriumBaseboard(7.6, 6.98, 2.75, true);
  addAtriumBaseboard(8.98, -4.4, 5.15, false);
  addAtriumBaseboard(8.98, 4.4, 5.15, false);
  addAtriumBaseboard(-8.98, -4.4, 5.15, false);
  addAtriumBaseboard(-8.98, 4.4, 5.15, false);

  // Panneaux typographiques montés en relief (1.8 cm devant le mur avec ombre portée)
  const bannerTex = createAtriumBannerTexture(COURSE_META);
  const bannerMat = new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.72 });
  function addMountedBanner(bx, by, bz, w, h, rotY) {
    const bg = new THREE.Group();
    bg.position.set(bx, by, bz);
    bg.rotation.y = rotY;
    const backing = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.022), limestoneMat);
    backing.position.z = 0.014;
    backing.castShadow = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.02, h - 0.02), bannerMat);
    face.position.z = 0.026;
    bg.add(backing, face);
    root.add(bg);
  }
  addMountedBanner(0, 2.38, 6.99, 4.1, 1.68, Math.PI);
  addMountedBanner(0, 2.4, -6.99, 3.8, 1.56, 0);

  // Stèle centrale d'orientation de l'Atrium
  buildCenterpiecePedestal({
    x: 0,
    z: 0,
    plinthSize: 1.54,
    plinthHeight: 0.96,
    withGlassVitrine: false,
    data: ATRIUM_DATA.centerpiece,
    roomId: 'atrium',
    roomNumber: ATRIUM_DATA.number,
    roomTitle: ATRIUM_DATA.title,
    accentColor: ATRIUM_DATA.accentColor,
    approachDir: new THREE.Vector3(0, 0, 1),
  });

  // 2 Bancs en chêne massif & cuir sellier cognac surpiqué
  root.add(buildGalleryBench(-3.3, 0, Math.PI / 2, oakMat, leatherMat, brassMat, shadowTex));
  colliders.push({ minX: -3.68, maxX: -2.92, minZ: -1.18, maxZ: 1.18 });

  root.add(buildGalleryBench(3.3, 0, -Math.PI / 2, oakMat, leatherMat, brassMat, shadowTex));
  colliders.push({ minX: 2.92, maxX: 3.68, minZ: -1.18, maxZ: 1.18 });

  // 4 Oliviers botaniques réalistes aux 4 angles de l'Atrium
  [
    [-7.95, -6.0],
    [7.85, -5.85],
    [-7.95, 6.0],
    [7.85, 5.85],
  ].forEach(([px, pz], idx) => {
    root.add(buildBotanicalOliveTree(px, pz, idx, sharedTreeAssets));
    colliders.push({ minX: px - 0.56, maxX: px + 0.56, minZ: pz - 0.56, maxZ: pz + 0.56 });
  });

  // 2 Claustras moucharabieh rétroéclairés en laiton brossé ajouré (Alpha Mapping + Émissif + Shadow Mapping)
  // Placés symétriquement sur les travées libres du mur Est (en écho au patrimoine de Constantine)
  [-3.85, 3.85].forEach((mz) => {
    const screenGroup = new THREE.Group();
    screenGroup.position.set(8.98, 1.74, mz);
    screenGroup.rotation.y = -Math.PI / 2;

    const sw = 1.56;
    const sh = 2.86;
    const depth = 0.13;
    const border = 0.075;

    // Cadre architectural chêne massif en saillie
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(sw, border, depth), oakMat);
    topBar.position.set(0, sh / 2 - border / 2, depth / 2);
    topBar.castShadow = true;
    const botBar = topBar.clone();
    botBar.position.y = -(sh / 2 - border / 2);
    const leftBar = new THREE.Mesh(new THREE.BoxGeometry(border, sh - border * 2, depth), oakMat);
    leftBar.position.set(-(sw / 2 - border / 2), 0, depth / 2);
    leftBar.castShadow = true;
    const rightBar = leftBar.clone();
    rightBar.position.x = sw / 2 - border / 2;
    screenGroup.add(topBar, botBar, leftBar, rightBar);

    // Niche rétroéclairée par bandeau émissif chaud (emissiveMap)
    const backGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(sw - border * 2 + 0.02, sh - border * 2 + 0.02),
      ledStripMat
    );
    backGlow.position.z = 0.014;
    screenGroup.add(backGlow);

    // Panneau filigrane en laiton brossé ajouré par Alpha Map (projette des ombres découpées)
    const lattice = new THREE.Mesh(
      new THREE.PlaneGeometry(sw - border * 2, sh - border * 2),
      moucharabiehMat
    );
    lattice.position.z = depth - 0.018;
    lattice.castShadow = true;
    lattice.receiveShadow = true;
    screenGroup.add(lattice);

    root.add(screenGroup);
  });

  // Système de particules lumineuses 100 % GPU (GLSL ShaderMaterial — zéro boucle CPU)
  const gpuParticles = createGPUParticles({
    count: 230,
    spreadX: 11.8,
    spreadZ: 7.8,
    height: 4.8,
    color: '#FFF4DA',
    opacity: LIGHTING_MOODS.day.particleOpacity,
    pixelRatio,
  });
  root.add(gpuParticles.points);
  animatedObjects.push((t) => gpuParticles.update(t));

  // Occlusion ambiante architecturale précalculée dans tout l'Atrium (angles + plafond)
  addRoomBakedAO(A.minX, A.maxX, A.minZ, A.maxZ, AH, false);

  roomsMeta.set('atrium', {
    id: 'atrium',
    number: ATRIUM_DATA.number,
    shortTitle: ATRIUM_DATA.shortTitle,
    title: ATRIUM_DATA.title,
    subtitle: ATRIUM_DATA.subtitle,
    accentColor: ATRIUM_DATA.accentColor,
    bounds: { minX: A.minX, maxX: A.maxX, minZ: A.minZ, maxZ: A.maxZ },
    entryPos: A.entryPos.clone(),
    entryLook: A.entryTarget.clone(),
    atriumApproach: A.entryPos.clone(),
    center: new THREE.Vector3(0, 0, 0),
  });

  // ============================================================================
  // PIÉDESTAL CENTRAL + VITRINE EN VERRE + SCULPTURE EN MARBRE/LAITON
  // ============================================================================
  function buildCenterpiecePedestal({
    x,
    z,
    plinthSize = 1.14,
    plinthHeight = 0.98,
    withGlassVitrine = true,
    data,
    roomId,
    roomNumber,
    roomTitle,
    accentColor,
    approachDir,
  }) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    root.add(group);

    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(plinthSize * 1.72, plinthSize * 1.72),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadow.userData.noAO = true;
    shadow.renderOrder = 2;
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.004;
    group.add(shadow);

    const toeKick = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize - 0.12, 0.075, plinthSize - 0.12),
      shadowGapMat
    );
    toeKick.position.y = 0.0375;
    group.add(toeKick);

    // Ruban LED architectural émissif encastré sous la plinthe flottante (emissiveMap)
    const ledBand = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize - 0.032, 0.026, plinthSize - 0.032),
      ledStripMat
    );
    ledBand.position.y = 0.072;
    group.add(ledBand);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize, plinthHeight - 0.075, plinthSize),
      limestoneMat
    );
    plinth.position.y = 0.075 + (plinthHeight - 0.075) / 2;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    group.add(plinth);

    // Plateau supérieur en chêne veiné
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize + 0.05, 0.044, plinthSize + 0.05),
      oakMat
    );
    cap.position.y = plinthHeight + 0.022;
    cap.castShadow = true;
    cap.receiveShadow = true;
    group.add(cap);

    const accentStrip = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize + 0.015, 0.02, plinthSize + 0.015),
      new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.42 })
    );
    accentStrip.position.y = plinthHeight - 0.024;
    group.add(accentStrip);

    if (withGlassVitrine) {
      const vitSize = plinthSize - 0.08;
      const vitH = 1.06;
      const vitY = plinthHeight + 0.044 + vitH / 2;

      const glassBox = new THREE.Mesh(new THREE.BoxGeometry(vitSize, vitH, vitSize), glassCaseMat);
      glassBox.userData.noAO = true;
      glassBox.position.y = vitY;
      group.add(glassBox);

      const half = vitSize / 2;
      const edgeGeo = new THREE.CylinderGeometry(0.006, 0.006, vitH, 10);
      [
        [-half, -half],
        [half, -half],
        [-half, half],
        [half, half],
      ].forEach(([ex, ez]) => {
        const rod = new THREE.Mesh(edgeGeo, brassMat);
        rod.position.set(ex, vitY, ez);
        group.add(rod);
      });

      const topRimY = plinthHeight + 0.044 + vitH;
      const topBarX = new THREE.BoxGeometry(vitSize + 0.01, 0.012, 0.012);
      const topBarZ = new THREE.BoxGeometry(0.012, 0.012, vitSize + 0.01);
      const r1 = new THREE.Mesh(topBarX, brassMat);
      r1.position.set(0, topRimY, -half);
      const r2 = new THREE.Mesh(topBarX, brassMat);
      r2.position.set(0, topRimY, half);
      const r3 = new THREE.Mesh(topBarZ, brassMat);
      r3.position.set(-half, topRimY, 0);
      const r4 = new THREE.Mesh(topBarZ, brassMat);
      r4.position.set(half, topRimY, 0);
      group.add(r1, r2, r3, r4);
    }

    const hoverRing = new THREE.Mesh(
      new THREE.RingGeometry(plinthSize * 0.65, plinthSize * 0.71, 56),
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    hoverRing.userData.noAO = true;
    hoverRing.rotation.x = -Math.PI / 2;
    hoverRing.position.y = 0.012;
    group.add(hoverRing);

    // Cartel frontal monté sur fine plaque en relief
    const cartelTex = createCartelTexture({
      number: data.number,
      category: data.category,
      title: data.title,
      accentColor,
    });
    const cartelHolder = new THREE.Group();
    const dir = approachDir.clone().normalize();
    cartelHolder.position.set(
      dir.x * (plinthSize / 2 + 0.008),
      plinthHeight * 0.72,
      dir.z * (plinthSize / 2 + 0.008)
    );
    cartelHolder.rotation.y = Math.atan2(dir.x, dir.z);

    const cartelPlate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.32, 0.01), limestoneMat);
    const cartelFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.57, 0.31),
      new THREE.MeshStandardMaterial({ map: cartelTex, roughness: 0.65 })
    );
    cartelFace.position.z = 0.006;
    cartelHolder.add(cartelPlate, cartelFace);
    group.add(cartelHolder);

    const sculpture = buildSculpture(data.sculptureType, accentColor, sharedSculptureMats);
    sculpture.position.y = plinthHeight + 0.58;
    group.add(sculpture);
    if (sculpture.userData.animate) {
      animatedObjects.push(sculpture.userData.animate);
    }

    const hitBox = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize + 0.26, plinthHeight + 1.18, plinthSize + 0.26),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitBox.userData.noAO = true;
    hitBox.position.y = (plinthHeight + 1.18) / 2;
    hitBox.userData = {
      ...hitBox.userData,
      interactType: 'exhibit',
      exhibitId: data.id,
      label: `${data.number} · ${data.title}`,
      sublabel: 'Cliquer pour ouvrir la fiche complète',
      accentColor,
      highlightMesh: hoverRing,
    };
    group.add(hitBox);
    interactables.push(hitBox);

    const pad = plinthSize / 2 + 0.16;
    colliders.push({ minX: x - pad, maxX: x + pad, minZ: z - pad, maxZ: z + pad });

    const right = new THREE.Vector3(dir.z, 0, -dir.x).normalize();
    const dist = roomId === 'atrium' ? 3.2 : 2.75;
    const viewPos = new THREE.Vector3(x, MUSEUM_LAYOUT.eyeHeight, z)
      .addScaledVector(dir, dist)
      .addScaledVector(right, 0.52);
    const viewTarget = new THREE.Vector3(x, plinthHeight + 0.44, z).addScaledVector(right, 0.56);

    exhibitMap.set(data.id, {
      data: { ...data, roomId, roomNumber, roomTitle, accentColor, kind: 'centerpiece' },
      roomId,
      worldPos: new THREE.Vector3(x, plinthHeight + 0.45, z),
      viewPos,
      viewTarget,
      highlightMesh: hoverRing,
    });
  }

  // ============================================================================
  // TABLEAU MURAL MOULURÉ EN CHÊNE VEINÉ + VERRE + SPOTS ERCO ARTICULÉS
  // ============================================================================
  function buildWallExhibit({
    pos,
    normal,
    width,
    height,
    ceilingHeight = MUSEUM_LAYOUT.roomHeight,
    exhibit,
    roomId,
    roomNumber,
    roomTitle,
    accentColor,
    isPhotoFrame = false,
    photoMeta = null,
    allRoomPhotos = null,
  }) {
    const group = new THREE.Group();
    group.position.copy(pos);
    group.rotation.y = Math.atan2(normal.x, normal.z);
    root.add(group);

    const washMat = new THREE.MeshBasicMaterial({
      map: lightWashTex,
      transparent: true,
      opacity: LIGHTING_MOODS.day.washOpacity,
      depthWrite: false,
    });
    lightWashMats.push(washMat);
    const wash = new THREE.Mesh(new THREE.PlaneGeometry(width + 1.35, height + 1.45), washMat);
    wash.userData.noAO = true;
    wash.position.set(0, 0.22, 0.007);
    group.add(wash);

    const dropShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(width + 0.34, height + 0.34),
      new THREE.MeshBasicMaterial({
        map: frameShadowTex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      })
    );
    dropShadow.userData.noAO = true;
    dropShadow.position.set(0.03, -0.055, 0.009);
    group.add(dropShadow);

    const railW = isPhotoFrame ? 0.052 : 0.068;
    const frameDepth = isPhotoFrame ? 0.075 : 0.095;
    const highlightBorder = new THREE.Mesh(
      new THREE.BoxGeometry(width + railW * 2 + 0.06, height + railW * 2 + 0.06, 0.018),
      new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.0,
      })
    );
    highlightBorder.userData.noAO = true;
    highlightBorder.position.z = 0.014;
    group.add(highlightBorder);

    const backBoard = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.02, height + 0.02, 0.032),
      shadowGapMat
    );
    backBoard.position.z = 0.02;
    group.add(backBoard);

    const topRail = new THREE.Mesh(
      new THREE.BoxGeometry(width + railW * 2, railW, frameDepth),
      oakMat
    );
    topRail.position.set(0, height / 2 + railW / 2, frameDepth / 2);
    topRail.castShadow = true;

    const botRail = topRail.clone();
    botRail.position.y = -(height / 2 + railW / 2);

    const leftRail = new THREE.Mesh(new THREE.BoxGeometry(railW, height, frameDepth), oakMat);
    leftRail.position.set(-(width / 2 + railW / 2), 0, frameDepth / 2);
    leftRail.castShadow = true;

    const rightRail = leftRail.clone();
    rightRail.position.x = width / 2 + railW / 2;
    group.add(topRail, botRail, leftRail, rightRail);

    const innerBrassTop = new THREE.Mesh(new THREE.BoxGeometry(width + 0.01, 0.008, 0.012), brassMat);
    innerBrassTop.position.set(0, height / 2 + 0.004, frameDepth - 0.01);
    const innerBrassBot = innerBrassTop.clone();
    innerBrassBot.position.y = -(height / 2 + 0.004);
    group.add(innerBrassTop, innerBrassBot);

    const artworkTex = isPhotoFrame
      ? createFramedPhotoTexture(photoMeta, accentColor)
      : createExhibitTexture(exhibit, accentColor);

    const itemId = isPhotoFrame ? photoMeta.id : exhibit.id;
    const itemNum = isPhotoFrame ? photoMeta.number : exhibit.number;
    const itemTitle = isPhotoFrame ? photoMeta.title : exhibit.title;
    const itemCategory = isPhotoFrame ? photoMeta.category : exhibit.category;

    // Toile / tirage d'art protégé par un vernis muséal satiné (Clearcoat + micro-normales)
    const canvasMat = registerVarnish(
      new THREE.MeshPhysicalMaterial({
        map: artworkTex,
        roughness: 0.48,
        metalness: 0.01,
        clearcoat: 0.86,
        clearcoatRoughness: 0.14,
        clearcoatNormalMap: varnishNormalMap,
        clearcoatNormalScale: new THREE.Vector2(0.14, 0.14),
        ior: 1.5,
      })
    );
    const canvasMesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), canvasMat);
    canvasMesh.position.z = frameDepth * 0.58;
    canvasMesh.userData = {
      interactType: 'exhibit',
      exhibitId: itemId,
      label: `${itemNum} · ${itemTitle}`,
      sublabel: isPhotoFrame
        ? 'Cliquer pour observer cette photographie en grand'
        : 'Cliquer pour ouvrir la fiche complète',
      accentColor,
      highlightMesh: highlightBorder,
    };
    group.add(canvasMesh);
    interactables.push(canvasMesh);

    const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), frameGlassMat);
    glassPane.userData.noAO = true;
    glassPane.position.z = frameDepth * 0.84;
    group.add(glassPane);

    // Cartel mural (à droite pour les grands panneaux, centré dessous pour les cadres photo portrait)
    const cartelTex = createCartelTexture({
      number: itemNum,
      category: itemCategory,
      title: itemTitle,
      accentColor,
    });
    const cw = isPhotoFrame ? 0.42 : 0.46;
    const ch = isPhotoFrame ? 0.22 : 0.25;
    const cxCartel = isPhotoFrame ? 0 : width / 2 + 0.39;
    const cyCartel = isPhotoFrame ? -(height / 2 + 0.22) : -height / 2 + 0.22;

    const cartelBack = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, 0.01), limestoneMat);
    cartelBack.position.set(cxCartel, cyCartel, 0.009);
    cartelBack.castShadow = true;
    group.add(cartelBack);

    const cartel = new THREE.Mesh(
      new THREE.PlaneGeometry(cw - 0.01, ch - 0.01),
      new THREE.MeshStandardMaterial({ map: cartelTex, roughness: 0.68 })
    );
    cartel.position.set(cxCartel, cyCartel, 0.016);
    cartel.userData = { ...canvasMesh.userData };
    group.add(cartel);
    interactables.push(cartel);

    // Rail + projecteurs muséaux ERCO articulés
    const trackLocalY = ceilingHeight - pos.y - 0.03;
    const spotBar = new THREE.Mesh(
      new THREE.BoxGeometry(isPhotoFrame ? width * 0.65 : width * 0.78, 0.032, 0.044),
      darkMetalMat
    );
    spotBar.position.set(0, trackLocalY, 0.9);
    group.add(spotBar);

    const spotOffsets = isPhotoFrame ? [0] : [-width * 0.25, width * 0.25];
    spotOffsets.forEach((sx) => {
      group.add(buildErcoSpotlight(sx, trackLocalY - 0.02, 0.9, darkMetalMat, spotLensMat));
    });

    const { viewPos, viewTarget } = computeWallExhibitCamera(
      pos,
      normal,
      isPhotoFrame ? 2.45 : width > 2.3 ? 2.85 : 2.55
    );

    const exhibitPayload = isPhotoFrame
      ? {
          id: photoMeta.id,
          number: photoMeta.number,
          category: photoMeta.category,
          title: photoMeta.title,
          subtitle: photoMeta.subtitle,
          imageUrl: photoMeta.url,
          summary: photoMeta.caption,
          gallery: allRoomPhotos || [],
          sections: [
            {
              heading: 'Photographie de l’exposition au Préau de l’INSPE',
              paragraphs: [
                photoMeta.caption,
                'Cette œuvre fait partie de l’exposition contemporaine visitée lors de la séance 3 (« Dans les coulisses de la galerie d’art au Préau ») et mobilisée lors de la séance 4 (« Imaginer une activité de médiation »). Cliquez sur l’image ci-dessus pour l’afficher en plein écran.',
              ],
            },
          ],
          tags: ['Le Préau', 'Exposition', 'Séance 3', 'Photographie'],
          roomId,
          roomNumber,
          roomTitle,
          accentColor,
          kind: 'photo',
        }
      : { ...exhibit, roomId, roomNumber, roomTitle, accentColor, kind: 'wall' };

    exhibitMap.set(itemId, {
      data: exhibitPayload,
      roomId,
      worldPos: pos.clone(),
      viewPos,
      viewTarget,
      highlightMesh: highlightBorder,
    });
  }

  // --- Deux grands panneaux patrimoniaux sur le mur Ouest de l'Atrium (encadrant le portail de la Salle finale) ---
  const atriumExhibitSlots = {
    'west-north': { pos: new THREE.Vector3(-8.98, 2.02, -3.72), normal: new THREE.Vector3(1, 0, 0), w: 1.92, h: 1.4 },
    'west-south': { pos: new THREE.Vector3(-8.98, 2.02, 3.92), normal: new THREE.Vector3(1, 0, 0), w: 1.92, h: 1.4 },
  };
  (ATRIUM_DATA.exhibits || []).forEach((ex) => {
    const sl = atriumExhibitSlots[ex.slot] || atriumExhibitSlots['west-north'];
    buildWallExhibit({
      pos: sl.pos,
      normal: sl.normal,
      width: sl.w,
      height: sl.h,
      ceilingHeight: AH,
      exhibit: ex,
      roomId: 'atrium',
      roomNumber: ATRIUM_DATA.number,
      roomTitle: ATRIUM_DATA.title,
      accentColor: ATRIUM_DATA.accentColor,
    });
  });

  // ============================================================================
  // 3. LES 6 SALLES THÉMATIQUES
  // ============================================================================
  const RH = MUSEUM_LAYOUT.roomHeight;
  const OT = MUSEUM_LAYOUT.outerThickness;

  addSolidBox(-0.2, 0.2, 0, RH, -16.6, -7.8);
  addSolidBox(-0.2, 0.2, 0, RH, 7.8, 16.6);

  ROOMS_DATA.forEach((room) => {
    const spec = WING_SPECS[room.wing];
    const w = spec.maxX - spec.minX;
    const d = spec.maxZ - spec.minZ;
    const cx = (spec.minX + spec.maxX) / 2;
    const cz = (spec.minZ + spec.maxZ) / 2;

    // Parquet chêne européen vitrifié verni (MeshPhysicalMaterial + Clearcoat + NormalMap)
    const roomFloorMat = registerVarnish(
      new THREE.MeshPhysicalMaterial({
        map: woodFloor.map,
        roughnessMap: woodFloor.roughnessMap,
        normalMap: woodFloor.normalMap,
        normalScale: new THREE.Vector2(0.55, 0.55),
        roughness: 0.42,
        metalness: 0.04,
        clearcoat: 0.78,
        clearcoatRoughness: 0.15,
        clearcoatNormalMap: woodFloor.normalMap,
        clearcoatNormalScale: new THREE.Vector2(0.24, 0.24),
        ior: 1.52,
        envMapIntensity: 1.0,
      })
    );
    const roomFloor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), roomFloorMat);
    roomFloor.rotation.x = -Math.PI / 2;
    roomFloor.position.set(cx, 0, cz);
    roomFloor.receiveShadow = true;
    roomFloor.userData = { interactType: 'floor', roomId: room.id };
    root.add(roomFloor);
    floorMeshes.push(roomFloor);

    // Seuil + baguette laiton brossé
    const isNS = spec.doorSide === 'south' || spec.doorSide === 'north';
    const threshW = isNS ? spec.doorWidth : MUSEUM_LAYOUT.dividerThickness;
    const threshD = isNS ? MUSEUM_LAYOUT.dividerThickness : spec.doorWidth;
    let threshX = spec.doorCenter;
    let threshZ = 0;
    if (spec.doorSide === 'south') threshZ = -7.4;
    else if (spec.doorSide === 'north') threshZ = 7.4;
    else if (spec.doorSide === 'west') {
      threshX = 9.4;
      threshZ = spec.doorCenter;
    } else if (spec.doorSide === 'east') {
      threshX = -9.4;
      threshZ = spec.doorCenter;
    }

    const threshFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(threshW + 0.04, threshD + 0.04),
      new THREE.MeshStandardMaterial({ color: '#DED5C6', roughness: 0.55 })
    );
    threshFloor.rotation.x = -Math.PI / 2;
    threshFloor.position.set(threshX, 0.002, threshZ);
    threshFloor.receiveShadow = true;
    threshFloor.userData = { interactType: 'floor', roomId: room.id };
    root.add(threshFloor);
    floorMeshes.push(threshFloor);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(isNS ? spec.doorWidth : 0.065, 0.012, isNS ? 0.065 : spec.doorWidth),
      brassMat
    );
    strip.position.set(threshX, 0.006, threshZ);
    root.add(strip);

    // Plafond + Puits lumineux à émission HDR subtile (micro-bloom doux)
    const roomCeil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), ceilingMat);
    roomCeil.rotation.x = Math.PI / 2;
    roomCeil.position.set(cx, RH, cz);
    root.add(roomCeil);

    const coveMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      emissive: LIGHTING_MOODS.day.coveEmissive.clone(),
      emissiveMap: emissiveCoveTex,
      emissiveIntensity: LIGHTING_MOODS.day.coveEmissiveInt,
      roughness: 0.9,
    });
    coveLightMats.push(coveMat);
    const coveLight = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.44, d * 0.44), coveMat);
    coveLight.rotation.x = Math.PI / 2;
    coveLight.position.set(cx, RH - 0.02, cz);
    root.add(coveLight);

    const coveRim = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.44 + 0.16, 0.055, d * 0.44 + 0.16),
      oakMat
    );
    coveRim.position.set(cx, RH + 0.005, cz);
    root.add(coveRim);

    const roomLight = new THREE.PointLight(
      LIGHTING_MOODS.day.roomLightColor,
      LIGHTING_MOODS.day.roomLightIntensity,
      16,
      1.55
    );
    roomLight.position.set(cx, RH - 0.45, cz);
    scene.add(roomLight);
    roomLights.push(roomLight);

    // Murs extérieurs
    if (room.wing === 'north-west') {
      addSolidBox(spec.minX - OT, 0.0, 0, RH, spec.minZ - OT, spec.minZ);
      addSolidBox(spec.minX - OT, spec.minX, 0, RH, spec.minZ, spec.maxZ);
    } else if (room.wing === 'north-east') {
      addSolidBox(0.0, spec.maxX + OT, 0, RH, spec.minZ - OT, spec.minZ);
      addSolidBox(spec.maxX, spec.maxX + OT, 0, RH, spec.minZ, spec.maxZ);
    } else if (room.wing === 'east') {
      addSolidBox(spec.maxX, spec.maxX + OT, 0, RH, spec.minZ - OT, spec.maxZ + OT);
      addSolidBox(spec.minX, spec.maxX, 0, RH, spec.minZ - OT, spec.minZ);
      addSolidBox(spec.minX, spec.maxX, 0, RH, spec.maxZ, spec.maxZ + OT);
    } else if (room.wing === 'south-east') {
      addSolidBox(0.0, spec.maxX + OT, 0, RH, spec.maxZ, spec.maxZ + OT);
      addSolidBox(spec.maxX, spec.maxX + OT, 0, RH, spec.minZ, spec.maxZ);
    } else if (room.wing === 'south-west') {
      addSolidBox(spec.minX - OT, 0.0, 0, RH, spec.maxZ, spec.maxZ + OT);
      addSolidBox(spec.minX - OT, spec.minX, 0, RH, spec.minZ, spec.maxZ);
    } else if (room.wing === 'west') {
      addSolidBox(spec.minX - OT, spec.minX, 0, RH, spec.minZ - OT, spec.maxZ + OT);
      addSolidBox(spec.minX, spec.maxX, 0, RH, spec.minZ - OT, spec.minZ);
      addSolidBox(spec.minX, spec.maxX, 0, RH, spec.maxZ, spec.maxZ + OT);
    }

    // Portail encadré chêne veiné + plaque signalétique montée en relief sur 4 entretoises laiton
    const doorSignTex = createDoorSignTexture({
      number: room.number,
      title: room.title,
      subtitle: room.subtitle,
      accentColor: room.accentColor,
    });
    const signHighlightMat = new THREE.MeshBasicMaterial({
      color: room.accentColor,
      transparent: true,
      opacity: 0,
    });

    const portalGroup = new THREE.Group();
    if (spec.doorSide === 'south') {
      portalGroup.position.set(spec.doorCenter, 0, -7.0);
      portalGroup.rotation.y = 0;
    } else if (spec.doorSide === 'north') {
      portalGroup.position.set(spec.doorCenter, 0, 7.0);
      portalGroup.rotation.y = Math.PI;
    } else if (spec.doorSide === 'west') {
      portalGroup.position.set(9.0, 0, spec.doorCenter);
      portalGroup.rotation.y = -Math.PI / 2;
    } else if (spec.doorSide === 'east') {
      portalGroup.position.set(-9.0, 0, spec.doorCenter);
      portalGroup.rotation.y = Math.PI / 2;
    }
    root.add(portalGroup);

    const hw = spec.doorWidth / 2;
    const jambGeo = new THREE.BoxGeometry(0.11, DH, 0.86);
    const jambL = new THREE.Mesh(jambGeo, oakMat);
    jambL.position.set(-hw + 0.055, DH / 2, -0.4);
    const jambR = new THREE.Mesh(jambGeo, oakMat);
    jambR.position.set(hw - 0.055, DH / 2, -0.4);
    const lintelTrim = new THREE.Mesh(new THREE.BoxGeometry(spec.doorWidth, 0.12, 0.86), oakMat);
    lintelTrim.position.set(0, DH - 0.06, -0.4);
    portalGroup.add(jambL, jambR, lintelTrim);

    const portalAccentBar = new THREE.Mesh(
      new THREE.BoxGeometry(spec.doorWidth, 0.025, 0.03),
      new THREE.MeshStandardMaterial({ color: room.accentColor, roughness: 0.45 })
    );
    portalAccentBar.position.set(0, DH + 0.04, 0.02);
    portalGroup.add(portalAccentBar);

    const signW = 3.1;
    const signH = 0.66;
    const signHighlight = new THREE.Mesh(
      new THREE.PlaneGeometry(signW + 0.12, signH + 0.12),
      signHighlightMat
    );
    signHighlight.userData.noAO = true;
    signHighlight.position.set(0, DH + 0.58, 0.02);
    portalGroup.add(signHighlight);

    // Support plaque épaisse + 4 cabochons laiton
    const signPlate = new THREE.Mesh(new THREE.BoxGeometry(signW, signH, 0.022), limestoneMat);
    signPlate.position.set(0, DH + 0.58, 0.03);
    signPlate.castShadow = true;
    portalGroup.add(signPlate);

    const signMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(signW - 0.01, signH - 0.01),
      new THREE.MeshStandardMaterial({ map: doorSignTex, roughness: 0.62 })
    );
    signMesh.position.set(0, DH + 0.58, 0.043);
    signMesh.userData = {
      interactType: 'portal',
      roomId: room.id,
      label: `Salle ${room.number} · ${room.title}`,
      sublabel: 'Cliquer pour entrer dans cette salle',
      accentColor: room.accentColor,
      highlightMesh: signHighlight,
    };
    portalGroup.add(signMesh);
    interactables.push(signMesh);

    // Mur d'accent teinté à la chaux minérale
    const accentWallMat = new THREE.MeshStandardMaterial({
      color: room.wallTint || '#EFECE7',
      map: plaster.map,
      normalMap: plaster.normalMap,
      normalScale: new THREE.Vector2(0.3, 0.3),
      roughness: 0.91,
      envMapIntensity: 0.45,
    });

    const slots = {};
    const frameY = 2.02;

    if (spec.doorSide === 'south') {
      const backPanel = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, RH), accentWallMat);
      backPanel.position.set(cx, RH / 2, spec.minZ + 0.012);
      backPanel.receiveShadow = true;
      root.add(backPanel);

      slots.back = { pos: new THREE.Vector3(cx, frameY, spec.minZ + 0.02), normal: new THREE.Vector3(0, 0, 1), w: 2.55, h: 1.78 };
      slots.left = { pos: new THREE.Vector3(spec.minX + 0.02, frameY, cz), normal: new THREE.Vector3(1, 0, 0), w: 2.25, h: 1.58 };
      slots.right = { pos: new THREE.Vector3(spec.maxX - 0.02, frameY, cz), normal: new THREE.Vector3(-1, 0, 0), w: 2.25, h: 1.58 };
    } else if (spec.doorSide === 'north') {
      const backPanel = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, RH), accentWallMat);
      backPanel.position.set(cx, RH / 2, spec.maxZ - 0.012);
      backPanel.rotation.y = Math.PI;
      backPanel.receiveShadow = true;
      root.add(backPanel);

      slots.back = { pos: new THREE.Vector3(cx, frameY, spec.maxZ - 0.02), normal: new THREE.Vector3(0, 0, -1), w: 2.55, h: 1.78 };
      slots.left = { pos: new THREE.Vector3(spec.maxX - 0.02, frameY, cz), normal: new THREE.Vector3(-1, 0, 0), w: 2.25, h: 1.58 };
      slots.right = { pos: new THREE.Vector3(spec.minX + 0.02, frameY, cz), normal: new THREE.Vector3(1, 0, 0), w: 2.25, h: 1.58 };
    } else if (spec.doorSide === 'west') {
      const backPanel = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.04, RH), accentWallMat);
      backPanel.position.set(spec.maxX - 0.012, RH / 2, cz);
      backPanel.rotation.y = -Math.PI / 2;
      backPanel.receiveShadow = true;
      root.add(backPanel);

      const hasPhotos = Array.isArray(room.wallPhotos) && room.wallPhotos.length > 0;
      slots.back = {
        pos: new THREE.Vector3(spec.maxX - 0.02, frameY, cz),
        normal: new THREE.Vector3(-1, 0, 0),
        w: hasPhotos ? 2.42 : 2.6,
        h: hasPhotos ? 1.7 : 1.82,
      };
      slots.left = {
        pos: new THREE.Vector3(hasPhotos ? 12.15 : cx, frameY, spec.minZ + 0.02),
        normal: new THREE.Vector3(0, 0, 1),
        w: hasPhotos ? 2.15 : 2.3,
        h: hasPhotos ? 1.52 : 1.6,
      };
      slots.right = {
        pos: new THREE.Vector3(hasPhotos ? 12.15 : cx, frameY, spec.maxZ - 0.02),
        normal: new THREE.Vector3(0, 0, -1),
        w: hasPhotos ? 2.15 : 2.3,
        h: hasPhotos ? 1.52 : 1.6,
      };
    } else if (spec.doorSide === 'east') {
      const backPanel = new THREE.Mesh(new THREE.PlaneGeometry(d - 0.04, RH), accentWallMat);
      backPanel.position.set(spec.minX + 0.012, RH / 2, cz);
      backPanel.rotation.y = Math.PI / 2;
      backPanel.receiveShadow = true;
      root.add(backPanel);

      slots.back = { pos: new THREE.Vector3(spec.minX + 0.02, frameY, cz), normal: new THREE.Vector3(1, 0, 0), w: 2.6, h: 1.82 };
      slots.left = { pos: new THREE.Vector3(cx, frameY, spec.maxZ - 0.02), normal: new THREE.Vector3(0, 0, -1), w: 2.3, h: 1.6 };
      slots.right = { pos: new THREE.Vector3(cx, frameY, spec.minZ + 0.02), normal: new THREE.Vector3(0, 0, 1), w: 2.3, h: 1.6 };
    }

    const plinthH = 0.11;
    const plinthD = 0.032;
    const addRoomBase = (bx, bz, bw, bd) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(bw, plinthH, bd), oakMat);
      b.position.set(bx, plinthH / 2, bz);
      const rev = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.018, bd), shadowGapMat);
      rev.position.set(bx, plinthH + 0.009, bz);
      root.add(b, rev);
    };

    if (spec.doorSide === 'south' || spec.doorSide === 'north') {
      const backZ = spec.doorSide === 'south' ? spec.minZ + 0.02 : spec.maxZ - 0.02;
      addRoomBase(cx, backZ, w, plinthD);
      addRoomBase(spec.minX + 0.02, cz, plinthD, d);
      addRoomBase(spec.maxX - 0.02, cz, plinthD, d);
    } else {
      const backX = spec.doorSide === 'west' ? spec.maxX - 0.02 : spec.minX + 0.02;
      addRoomBase(backX, cz, plinthD, d);
      addRoomBase(cx, spec.minZ + 0.02, w, plinthD);
      addRoomBase(cx, spec.maxZ - 0.02, w, plinthD);
    }

    room.exhibits.forEach((ex) => {
      const slot = slots[ex.slot] || slots.back;
      buildWallExhibit({
        pos: slot.pos,
        normal: slot.normal,
        width: slot.w,
        height: slot.h,
        exhibit: ex,
        roomId: room.id,
        roomNumber: room.number,
        roomTitle: room.title,
        accentColor: room.accentColor,
      });
    });

    // Accrochage physique en 3D des 5 photographies réelles du Préau sur les cimaises de la Salle 3
    const photoIds = [];
    if (Array.isArray(room.wallPhotos) && room.wallPhotos.length > 0 && room.wing === 'east') {
      const photoPlacements = [
        // Photo 1 : Cyanotypes sur mur Nord (à droite du Déroulé)
        { pos: new THREE.Vector3(16.55, 2.08, spec.minZ + 0.02), normal: new THREE.Vector3(0, 0, 1), w: 1.46, h: 1.94 },
        // Photo 2 : Céramique murale sur mur Sud (diptyque gauche)
        { pos: new THREE.Vector3(15.25, 2.06, spec.maxZ - 0.02), normal: new THREE.Vector3(0, 0, -1), w: 1.32, h: 1.76 },
        // Photo 3 : 4 silhouettes sur fil sur mur Sud (diptyque droit)
        { pos: new THREE.Vector3(17.35, 2.06, spec.maxZ - 0.02), normal: new THREE.Vector3(0, 0, -1), w: 1.32, h: 1.76 },
        // Photo 4 : Vue scénographique sur mur Est (à gauche de la Synthèse)
        { pos: new THREE.Vector3(spec.maxX - 0.02, 2.06, -3.22), normal: new THREE.Vector3(-1, 0, 0), w: 1.4, h: 1.86 },
        // Photo 5 : Dessins & frise de chevaux sur mur Est (à droite de la Synthèse)
        { pos: new THREE.Vector3(spec.maxX - 0.02, 2.06, 3.3), normal: new THREE.Vector3(-1, 0, 0), w: 1.4, h: 1.86 },
      ];
      room.wallPhotos.forEach((ph, i) => {
        const pl = photoPlacements[i];
        if (!pl) return;
        buildWallExhibit({
          pos: pl.pos,
          normal: pl.normal,
          width: pl.w,
          height: pl.h,
          roomId: room.id,
          roomNumber: room.number,
          roomTitle: room.title,
          accentColor: room.accentColor,
          isPhotoFrame: true,
          photoMeta: ph,
          allRoomPhotos: room.wallPhotos,
        });
        photoIds.push(ph.id);
      });
    }

    const approachDir = new THREE.Vector3();
    if (spec.doorSide === 'south') approachDir.set(0, 0, 1);
    else if (spec.doorSide === 'north') approachDir.set(0, 0, -1);
    else if (spec.doorSide === 'west') approachDir.set(-1, 0, 0);
    else approachDir.set(1, 0, 0);

    buildCenterpiecePedestal({
      x: cx,
      z: cz,
      plinthSize: 1.12,
      plinthHeight: 0.98,
      withGlassVitrine: true,
      data: room.centerpiece,
      roomId: room.id,
      roomNumber: room.number,
      roomTitle: room.title,
      accentColor: room.accentColor,
      approachDir,
    });

    // Faisceau volumétrique de projecteur muséal sur la vitrine centrale de la salle
    volumetricGroup.add(
      buildVolumetricCone({
        topPos: new THREE.Vector3(cx, RH - 0.04, cz),
        bottomPos: new THREE.Vector3(cx, 0.88, cz),
        topRadius: 0.12,
        bottomRadius: 1.24,
        radialSegments: 28,
        material: volSpotMat,
      })
    );

    // Occlusion ambiante architecturale précalculée dans la salle (angles + plafond)
    addRoomBakedAO(spec.minX, spec.maxX, spec.minZ, spec.maxZ, RH, false);

    roomsMeta.set(room.id, {
      id: room.id,
      wing: room.wing,
      number: room.number,
      shortTitle: room.shortTitle,
      title: room.title,
      subtitle: room.subtitle,
      accentColor: room.accentColor,
      bounds: { minX: spec.minX, maxX: spec.maxX, minZ: spec.minZ, maxZ: spec.maxZ },
      entryPos: spec.roomEntry.clone(),
      entryLook: spec.roomLook.clone(),
      atriumApproach: spec.atriumApproach.clone(),
      center: spec.center.clone(),
      exhibitIds: [room.centerpiece.id, ...room.exhibits.map((e) => e.id), ...photoIds],
    });
  });

  roomsMeta.get('atrium').exhibitIds = [
    ATRIUM_DATA.centerpiece.id,
    ...(ATRIUM_DATA.exhibits || []).map((e) => e.id),
  ];

  // ============================================================================
  // 4. INTERPOLATION FLUIDE DES 3 AMBIANCES LUMINEUSES + CIEL HDR / IBL
  //    (s'arrête automatiquement une fois convergée pour économiser le CPU/GPU)
  // ============================================================================
  let targetMood = LIGHTING_MOODS.day;
  let moodTransitionRemaining = 0;

  function setLightingMood(moodKey) {
    if (LIGHTING_MOODS[moodKey]) {
      targetMood = LIGHTING_MOODS[moodKey];
      if (hdrEnvs && hdrEnvs[moodKey]) {
        scene.background = hdrEnvs[moodKey].skyTex;
        scene.environment = hdrEnvs[moodKey].envTex;
      }
      moodTransitionRemaining = 2.2;
      if (renderer) renderer.shadowMap.needsUpdate = true;
    }
    return targetMood;
  }

  function updateLighting(dt, bloomPass = null) {
    if (moodTransitionRemaining <= 0) return;
    const safeDt = Math.min(dt, 0.05);
    moodTransitionRemaining = Math.max(0, moodTransitionRemaining - safeDt);
    const t = 1 - Math.exp(-4.5 * safeDt);
    const m = targetMood;

    if (renderer) renderer.shadowMap.needsUpdate = true;

    if (scene.background?.isColor) scene.background.lerp(m.bg, t);
    if (scene.fog) scene.fog.color.lerp(m.fog, t);
    if (renderer) {
      renderer.toneMappingExposure += (m.exposure - renderer.toneMappingExposure) * t;
    }
    if (typeof scene.environmentIntensity === 'number') {
      scene.environmentIntensity += (m.envIntensity - scene.environmentIntensity) * t;
    }

    hemiLight.color.lerp(m.hemiSky, t);
    hemiLight.groundColor.lerp(m.hemiGround, t);
    hemiLight.intensity += (m.hemiIntensity - hemiLight.intensity) * t;

    sunLight.color.lerp(m.sunColor, t);
    sunLight.intensity += (m.sunIntensity - sunLight.intensity) * t;
    sunLight.position.lerp(m.sunPos, t);

    atriumFill.color.lerp(m.atriumFillColor, t);
    atriumFill.intensity += (m.atriumFillIntensity - atriumFill.intensity) * t;

    roomLights.forEach((rl) => {
      rl.color.lerp(m.roomLightColor, t);
      rl.intensity += (m.roomLightIntensity - rl.intensity) * t;
    });

    coveLightMats.forEach((cm) => {
      cm.emissive.lerp(m.coveEmissive, t);
      cm.emissiveIntensity += (m.coveEmissiveInt - cm.emissiveIntensity) * t;
    });

    ledStripMats.forEach((lm) => {
      lm.emissive.lerp(m.ledEmissive, t);
      lm.emissiveIntensity += (m.ledEmissiveInt - lm.emissiveIntensity) * t;
    });

    if (atriumReflector.material?.uniforms?.color?.value) {
      atriumReflector.material.uniforms.color.value.lerp(m.reflectorColor, t);
    }

    lightWashMats.forEach((wm) => {
      wm.opacity += (m.washOpacity - wm.opacity) * t;
    });

    volSunMat.uniforms.uColor.value.lerp(m.volSunColor, t);
    volSunMat.uniforms.uOpacity.value += (m.volSunOpacity - volSunMat.uniforms.uOpacity.value) * t;
    volSunMat.uniforms.uLightDir.value.lerp(m.sunPos.clone().negate().normalize(), t).normalize();

    volSpotMat.uniforms.uColor.value.lerp(m.volSpotColor, t);
    volSpotMat.uniforms.uOpacity.value += (m.volSpotOpacity - volSpotMat.uniforms.uOpacity.value) * t;

    gpuParticles.material.uniforms.uColor.value.lerp(m.particleColor, t);
    gpuParticles.material.uniforms.uOpacity.value +=
      (m.particleOpacity - gpuParticles.material.uniforms.uOpacity.value) * t;

    if (bloomPass) {
      bloomPass.strength += (m.bloomStrength - bloomPass.strength) * t;
    }
  }

  function setPlanarReflection(enabled) {
    atriumReflector.visible = enabled;
    atriumFloorMat.transparent = enabled;
    atriumFloorMat.opacity = enabled ? 0.72 : 1.0;
    atriumFloorMat.needsUpdate = true;
  }

  function setGPUParticles(enabled) {
    gpuParticles.setVisible(enabled);
  }

  function setVolumetricLight(enabled) {
    volumetricGroup.visible = enabled;
  }

  function setVarnish(enabled) {
    for (let i = 0; i < varnishedMaterials.length; i++) {
      const entry = varnishedMaterials[i];
      entry.mat.clearcoat = enabled ? entry.baseClearcoat : 0.0;
    }
  }

  return {
    root,
    colliders,
    interactables,
    floorMeshes,
    animatedObjects,
    exhibitMap,
    roomsMeta,
    gpuParticles,
    setLightingMood,
    updateLighting,
    setPlanarReflection,
    setGPUParticles,
    setVolumetricLight,
    setVarnish,
  };
}
