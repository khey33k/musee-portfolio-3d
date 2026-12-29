import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uBoxHeight;

  attribute float aScale;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aDrift;

  varying float vAlpha;
  varying float vTwinkle;

  void main() {
    vec3 pos = position;

    // Ascension thermique continue 100 % GPU (boucle verticale fluide sans saut)
    float localY = mod(pos.y + uTime * aSpeed, uBoxHeight);
    pos.y = 0.55 + localY;

    // Dérive sinusoïdale 3D calculée entièrement dans le vertex shader
    float t = uTime * 0.45 + aPhase;
    pos.x += sin(t * 1.1 + pos.y * 0.6) * aDrift.x;
    pos.z += cos(t * 0.9 + pos.x * 0.5) * aDrift.z;

    // Fondu doux en bas et près de la verrière
    float fadeBottom = smoothstep(0.0, 0.75, localY);
    float fadeTop = smoothstep(uBoxHeight, uBoxHeight - 0.9, localY);
    vAlpha = fadeBottom * fadeTop;

    // Scintillement lumineux subtil dans les rayons de la verrière
    vTwinkle = 0.65 + 0.35 * sin(uTime * 1.8 + aPhase * 2.3);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(1.4, -mvPosition.z);
    gl_PointSize = clamp(aScale * uPixelRatio * (115.0 / dist), 1.2, 11.5);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;
  varying float vTwinkle;

  void main() {
    // Disque bokeh lumineux délicat (poussière muséale dans la lumière zénithale)
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.06, d);
    float glow = pow(core, 2.25);
    float alpha = glow * vAlpha * vTwinkle * uOpacity;

    gl_FragColor = vec4(uColor * (1.0 + core * 0.28), alpha);
  }
`;

/**
 * Crée un système de particules poussières lumineuses 100 % calculé sur GPU (ShaderMaterial).
 * Aucune mise à jour CPU des positions par frame : seul l'uniform `uTime` est envoyé au GPU.
 */
export function createGPUParticles({
  count = 320,
  spreadX = 13.5,
  spreadZ = 10.0,
  height = 4.7,
  color = '#FFF2D6',
  opacity = 0.62,
  pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5),
} = {}) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  const drifts = new Float32Array(count * 3);

  let seed = 2026;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (rand() - 0.5) * spreadX;
    positions[i * 3 + 1] = rand() * height;
    positions[i * 3 + 2] = (rand() - 0.5) * spreadZ;

    scales[i] = 0.11 + rand() * 0.21;
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = 0.07 + rand() * 0.14;

    drifts[i * 3] = 0.14 + rand() * 0.28;
    drifts[i * 3 + 1] = 0.0;
    drifts[i * 3 + 2] = 0.14 + rand() * 0.28;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  geo.setAttribute('aDrift', new THREE.BufferAttribute(drifts, 3));

  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uBoxHeight: { value: height },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, material);
  points.frustumCulled = false;
  points.userData.noAO = true;

  return {
    points,
    material,
    update(elapsedTime) {
      material.uniforms.uTime.value = elapsedTime;
    },
    setPixelRatio(pr) {
      material.uniforms.uPixelRatio.value = pr;
    },
    setVisible(flag) {
      points.visible = flag;
    },
  };
}
