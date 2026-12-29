import * as THREE from 'three';

const VOLUMETRIC_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const VOLUMETRIC_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uEdgePower;
  uniform float uNoiseScale;
  uniform float uRayFreq;
  uniform vec3 uLightDir;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNormal;

  // Bruit volumétrique 3D léger pour simuler la diffusion Tyndall dans l'air
  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3D(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash3(i + vec3(0, 0, 0)), hash3(i + vec3(1, 0, 0)), f.x),
        mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x),
        mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x),
        f.y
      ),
      f.z
    );
  }

  void main() {
    vec3 viewVec = cameraPosition - vWorldPos;
    float camDist = length(viewVec);
    vec3 viewDir = viewVec / max(camDist, 0.0001);

    // Atténuation Fresnel douce sur les bords du volume (aucune arête géométrique visible)
    float ndotv = abs(dot(normalize(vWorldNormal), viewDir));
    float edgeSoft = pow(clamp(ndotv, 0.0, 1.0), uEdgePower);

    // Atténuation verticale réaliste (vUv.y = 1 en haut près de la source, 0 au sol)
    float topFade = smoothstep(1.0, 0.84, vUv.y);
    float bottomFade = pow(smoothstep(0.0, 0.72, vUv.y), 1.18);
    float longitudinal = topFade * bottomFade;

    // Effet Tyndall : fines stries de rayons + volutes de poussière lentes en 3D
    float angle = vUv.x * 6.2831853;
    float rays = 0.76 + 0.24 * sin(angle * uRayFreq + uTime * 0.28)
                      * cos(angle * (uRayFreq * 0.5) - uTime * 0.19);
    float mist = 0.74 + 0.26 * noise3D(vWorldPos * uNoiseScale + vec3(0.0, -uTime * 0.16, uTime * 0.08));

    // Phase de diffusion vers l'avant (Mie) quand le visiteur regarde vers la lumière
    float scatter = 0.82 + 0.36 * pow(max(0.0, dot(-viewDir, normalize(uLightDir))), 2.5);

    // Fondu doux lorsque la caméra traverse le faisceau
    float nearFade = smoothstep(0.55, 2.35, camDist);

    float intensity = edgeSoft * longitudinal * rays * mist * scatter * nearFade * uOpacity;
    if (intensity < 0.002) discard;

    // Cœur légèrement plus chaud/lumineux vers le haut du faisceau
    vec3 col = uColor * (0.9 + 0.32 * vUv.y);
    gl_FragColor = vec4(col, intensity);
  }
`;

/**
 * Crée un matériau GLSL de lumière volumétrique (diffusion atmosphérique de Tyndall / Mie).
 */
export function createVolumetricBeamMaterial({
  color = '#FFF4DC',
  opacity = 0.14,
  edgePower = 2.1,
  noiseScale = 0.55,
  rayFreq = 5.0,
  lightDir = new THREE.Vector3(0.3, -0.9, 0.2).normalize(),
} = {}) {
  return new THREE.ShaderMaterial({
    vertexShader: VOLUMETRIC_VERTEX,
    fragmentShader: VOLUMETRIC_FRAGMENT,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
      uEdgePower: { value: edgePower },
      uNoiseScale: { value: noiseScale },
      uRayFreq: { value: rayFreq },
      uLightDir: { value: lightDir.clone().normalize() },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.FrontSide,
  });
}

/**
 * Construit un cône/faisceau de lumière volumétrique 3D entre `topPos` (source) et `bottomPos` (cible).
 */
export function buildVolumetricCone({
  topPos,
  bottomPos,
  topRadius = 0.12,
  bottomRadius = 1.45,
  radialSegments = 36,
  material,
}) {
  const dir = new THREE.Vector3().subVectors(bottomPos, topPos);
  const len = dir.length();

  const geo = new THREE.CylinderGeometry(topRadius, bottomRadius, len, radialSegments, 1, true);
  const mesh = new THREE.Mesh(geo, material);

  const mid = new THREE.Vector3().addVectors(topPos, bottomPos).multiplyScalar(0.5);
  mesh.position.copy(mid);

  // Aligner l'axe -Y du cylindre (haut -> bas) sur le vecteur topPos -> bottomPos
  const downAxis = new THREE.Vector3(0, -1, 0);
  mesh.quaternion.setFromUnitVectors(downAxis, dir.clone().normalize());

  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  mesh.userData.noAO = true;
  return mesh;
}
