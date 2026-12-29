import './style.css';
import * as THREE from 'three';
import { MuseumSoundscape } from './audio/soundscape.js';
import { buildHDREnvironments } from './three/hdrSky.js';
import { buildMuseum, LIGHTING_MOODS } from './three/museumBuilder.js';
import { MuseumNavigator } from './three/navigation.js';
import { MuseumUI } from './ui/interface.js';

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
  // Shadow mapping dynamique temps réel (sculptures mobiles & claustras ajourés)
  renderer.shadowMap.autoUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHTING_MOODS.day.exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // --- Éclairage par image (IBL) + Dôme de ciel HDR 360° (Jour / Vernissage / Nocturne) ---
  const hdrEnvs = buildHDREnvironments(renderer);

  const scene = new THREE.Scene();
  scene.background = hdrEnvs.day.skyTex;
  scene.fog = new THREE.Fog(LIGHTING_MOODS.day.fog.clone(), 28, 60);
  scene.environment = hdrEnvs.day.envTex;
  scene.environmentIntensity = LIGHTING_MOODS.day.envIntensity;

  const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 75);

  // --- Construction du musée (PBR, Normal/Alpha/Shadow/Emissive maps, Reflector, GPU Particles) ---
  const museum = buildMuseum(scene, renderer, { hdrEnvs, pixelRatio: getPixelRatio() });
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

  ui = new MuseumUI({
    museum,
    navigator,
    soundscape,
    onQualityChange: setQualityMode,
    onToggleReflection: (on) => museum.setPlanarReflection(on),
    onToggleParticles: (on) => museum.setGPUParticles(on),
    onToggleVolumetric: (on) => museum.setVolumetricLight(on),
    onToggleVarnish: (on) => museum.setVarnish(on),
  });
  ui.handleInitialHash();

  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pr = getPixelRatio();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h);
    museum.gpuParticles?.setPixelRatio(pr);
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
