import './style.css';
import * as THREE from 'three';
import { MuseumSoundscape } from './audio/soundscape.js';
import { buildMuseum, LIGHTING_MOODS } from './three/museumBuilder.js';
import { MuseumNavigator } from './three/navigation.js';
import { MuseumUI } from './ui/interface.js';

/**
 * Construit un environnement lumineux de galerie contemporaine sur mesure (PMREM) :
 * grande verrière zénithale douce + rebonds chauds pierre/bois + lèche-murs lumineux.
 */
function createGalleryEnvironmentTexture(renderer) {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#D8D2C8');

  const roomMat = new THREE.MeshBasicMaterial({ color: '#D6CFC4', side: THREE.BackSide });
  envScene.add(new THREE.Mesh(new THREE.BoxGeometry(20, 10, 20), roomMat));

  const floorBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshBasicMaterial({ color: '#BFA98E' })
  );
  floorBounce.rotation.x = -Math.PI / 2;
  floorBounce.position.y = -4.9;
  envScene.add(floorBounce);

  const skylightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.1, 3.0, 2.85) });
  const skylight1 = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.2), skylightMat);
  skylight1.rotation.x = Math.PI / 2;
  skylight1.position.set(0, 4.9, -2.4);
  const skylight2 = skylight1.clone();
  skylight2.position.z = 2.4;
  envScene.add(skylight1, skylight2);

  const sideMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.37, 1.3) });
  const side1 = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.2), sideMat);
  side1.position.set(0, 0.8, -9.8);
  const side2 = side1.clone();
  side2.position.z = 9.8;
  side2.rotation.y = Math.PI;
  const side3 = new THREE.Mesh(new THREE.PlaneGeometry(14, 3.2), sideMat);
  side3.position.set(9.8, 0.8, 0);
  side3.rotation.y = -Math.PI / 2;
  const side4 = side3.clone();
  side4.position.x = -9.8;
  side4.rotation.y = Math.PI / 2;
  envScene.add(side1, side2, side3, side4);

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

function init() {
  const canvas = document.getElementById('museum-canvas');
  const width = window.innerWidth;
  const height = window.innerHeight;

  // Plafond pixelRatio à 1.5 pour garder une netteté Retina irréprochable à 60+ FPS constants
  const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, 1.5);

  // --- Renderer WebGL2 natif MSAA direct (latence minimale, 60–120 FPS) ---
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
    stencil: false,
  });
  renderer.setPixelRatio(getPixelRatio());
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Ombres mises en cache : l'architecture est statique, on ne recalcule que lors d'un changement d'ambiance !
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHTING_MOODS.day.exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = LIGHTING_MOODS.day.bg.clone();
  scene.fog = new THREE.Fog(LIGHTING_MOODS.day.fog.clone(), 28, 60);
  scene.environment = createGalleryEnvironmentTexture(renderer);
  scene.environmentIntensity = LIGHTING_MOODS.day.envIntensity;

  const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 75);

  // --- Construction du musée avec AO architecturale précalculée ---
  const museum = buildMuseum(scene, renderer);
  const soundscape = new MuseumSoundscape();

  // --- Mode Ultra optionnel (GTAO + Bloom chargés dynamiquement uniquement sur demande) ---
  let ultraComposer = null;
  let ultraBloomPass = null;
  let ultraEnabled = false;

  async function setQualityMode(mode) {
    if (mode === 'ultra') {
      if (!ultraComposer) {
        const [
          { EffectComposer },
          { RenderPass },
          { GTAOPass },
          { UnrealBloomPass },
          { OutputPass },
        ] = await Promise.all([
          import('three/addons/postprocessing/EffectComposer.js'),
          import('three/addons/postprocessing/RenderPass.js'),
          import('three/addons/postprocessing/GTAOPass.js'),
          import('three/addons/postprocessing/UnrealBloomPass.js'),
          import('three/addons/postprocessing/OutputPass.js'),
        ]);

        const w = window.innerWidth;
        const h = window.innerHeight;
        const pr = Math.min(window.devicePixelRatio || 1, 1.25);
        const rt = new THREE.WebGLRenderTarget(Math.floor(w * pr), Math.floor(h * pr), {
          type: THREE.HalfFloatType,
          samples: 2,
        });
        ultraComposer = new EffectComposer(renderer, rt);
        ultraComposer.setPixelRatio(pr);
        ultraComposer.setSize(w, h);
        ultraComposer.addPass(new RenderPass(scene, camera));

        const gtao = new GTAOPass(scene, camera, Math.floor(w * 0.7), Math.floor(h * 0.7));
        gtao.output = GTAOPass.OUTPUT.Default;
        gtao.blendIntensity = 0.55;
        gtao.updateGtaoMaterial({ radius: 0.42, samples: 8, distanceExponent: 1.45 });
        gtao.updatePdMaterial({ radius: 5, rings: 2, samples: 8 });
        gtao.overrideVisibility = function () {
          const cache = this._visibilityCache;
          this.scene.traverse((obj) => {
            cache.set(obj, obj.visible);
            if (obj.isPoints || obj.isLine) {
              obj.visible = false;
            } else if (obj.isMesh) {
              const mat = obj.material;
              const isTrans = Array.isArray(mat)
                ? mat.some((m) => m.transparent || m.visible === false)
                : Boolean(mat && (mat.transparent || mat.visible === false));
              if (obj.userData?.noAO || isTrans) obj.visible = false;
            }
          });
        };
        ultraComposer.addPass(gtao);

        ultraBloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.14, 0.38, 0.94);
        ultraComposer.addPass(ultraBloomPass);
        ultraComposer.addPass(new OutputPass());
      }
      ultraEnabled = true;
    } else {
      ultraEnabled = false;
    }
  }

  let ui = null;

  const navigator = new MuseumNavigator({
    camera,
    domElement: canvas,
    scene,
    museum,
    onRoomChange: (roomId) => ui?.setCurrentRoom(roomId),
    onExhibitSelect: (exhibitId) => ui?.openExhibit(exhibitId),
    onHoverChange: (info) => ui?.setHoverTooltip(info),
    onPointerLockChange: (locked) => ui?.setPointerLockState(locked),
    onFloorStep: () => soundscape.playStep(),
    onManualMove: () => {
      ui?.stopGuidedTour();
      ui?.closeDrawer();
    },
  });

  ui = new MuseumUI({ museum, navigator, soundscape, onQualityChange: setQualityMode });
  ui.handleInitialHash();

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(getPixelRatio());
    renderer.setSize(w, h);
    if (ultraComposer) ultraComposer.setSize(w, h);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    const elapsed = clock.elapsedTime;

    museum.updateLighting(dt, ultraEnabled ? ultraBloomPass : null);

    for (let i = 0; i < museum.animatedObjects.length; i++) {
      museum.animatedObjects[i](elapsed);
    }

    if (!navigator.enabled) {
      camera.position.x = Math.sin(elapsed * 0.14) * 1.35;
      camera.position.z = 5.15 + Math.cos(elapsed * 0.14) * 0.35;
      camera.position.y = 1.74;
      camera.lookAt(0, 1.6, -2.5);
    } else {
      navigator.update(dt, elapsed);
      ui.updateMinimapPose(navigator.getPlayerPose());
    }

    if (ultraEnabled && ultraComposer) {
      ultraComposer.render();
    } else {
      renderer.render(scene, camera);
    }
  }

  animate();
}

init();
