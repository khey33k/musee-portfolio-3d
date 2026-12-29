import * as THREE from 'three';

/**
 * Bruit cohérent 2D rapide pour nuages volumétriques dans le ciel HDR équirectangulaire.
 */
function hash2(x, y, seed) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function fbmSky(x, y, seed = 42) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let o = 0; o < 4; o++) {
    const sx = x * freq;
    const sy = y * freq;
    const xi = Math.floor(sx);
    const yi = Math.floor(sy);
    const xf = sx - xi;
    const yf = sy - yi;
    const ux = xf * xf * (3 - 2 * xf);
    const uy = yf * yf * (3 - 2 * yf);
    const a = hash2(xi, yi, seed + o * 17);
    const b = hash2(xi + 1, yi, seed + o * 17);
    const c = hash2(xi, yi + 1, seed + o * 17);
    const d = hash2(xi + 1, yi + 1, seed + o * 17);
    const n = (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uy;
    val += n * amp;
    freq *= 2.05;
    amp *= 0.5;
  }
  return val;
}

/**
 * Génère une véritable texture de ciel HDR équirectangulaire en virgule flottante
 * (THREE.FloatType, valeurs radiométriques > 1.0 pour le disque solaire, le halo
 * atmosphérique et les nuages éclairés) utilisable à la fois comme :
 *   - `scene.background` (dôme de ciel 360° visible à travers la verrière ouverte)
 *   - `scene.environment` via `PMREMGenerator.fromEquirectangular(...)` (véritable IBL HDR)
 */
export function createHDRSkyEquirectTexture(mood = 'day', width = 512, height = 256) {
  // Texture HDR 16-bit flottante (IEEE-754 HalfFloat, jusqu'à 65504.0 radiométriques) :
  // filtrage linéaire garanti par la spécification WebGL2 sur tous les GPU/navigateurs.
  const data = new Uint16Array(width * height * 4);
  const toHalf = THREE.DataUtils.toHalfFloat;

  const presets = {
    day: {
      zenith: [0.26, 0.56, 1.25],
      horizon: [1.18, 1.22, 1.28],
      ground: [0.68, 0.63, 0.56],
      sunDir: new THREE.Vector3(0.24, 0.91, -0.22).normalize(),
      sunColor: [14.5, 13.0, 10.2],
      sunRadius: 0.9925,
      haloColor: [2.6, 2.35, 1.85],
      cloudColor: [1.75, 1.72, 1.66],
      cloudDensity: 0.54,
      stars: false,
    },
    golden: {
      zenith: [0.24, 0.31, 0.68],
      horizon: [2.25, 1.16, 0.58],
      ground: [0.54, 0.43, 0.33],
      sunDir: new THREE.Vector3(0.36, 0.84, -0.28).normalize(),
      sunColor: [17.5, 9.6, 4.2],
      sunRadius: 0.991,
      haloColor: [3.4, 1.75, 0.78],
      cloudColor: [2.25, 1.42, 0.88],
      cloudDensity: 0.58,
      stars: false,
    },
    night: {
      zenith: [0.02, 0.04, 0.11],
      horizon: [0.08, 0.13, 0.26],
      ground: [0.18, 0.14, 0.1],
      sunDir: new THREE.Vector3(-0.24, 0.89, -0.26).normalize(),
      sunColor: [8.5, 9.2, 11.8], // Lune HDR argentée visible par la verrière
      sunRadius: 0.9955,
      haloColor: [0.55, 0.72, 1.05],
      cloudColor: [0.1, 0.15, 0.28],
      cloudDensity: 0.2,
      stars: true,
    },
  };

  const p = presets[mood] || presets.day;
  const dir = new THREE.Vector3();

  for (let y = 0; y < height; y++) {
    // DataTexture a flipY = false par défaut : y = 0 -> v = 0 (nadir -Y), y = height-1 -> v = 1 (zénith +Y)
    const v = (y + 0.5) / height;
    const elevation = (v - 0.5) * Math.PI; // -PI/2 au nadir, +PI/2 au zénith
    const sinElev = Math.sin(elevation);
    const cosElev = Math.cos(elevation);

    for (let x = 0; x < width; x++) {
      const u = (x + 0.5) / width;
      const theta = u * Math.PI * 2;
      dir.set(cosElev * Math.cos(theta), sinElev, cosElev * Math.sin(theta));

      let r = 0;
      let g = 0;
      let b = 0;

      if (dir.y >= 0) {
        // Dégradé atmosphérique de Rayleigh entre l'horizon et le zénith
        const elev = Math.pow(dir.y, 0.52);
        r = p.horizon[0] * (1 - elev) + p.zenith[0] * elev;
        g = p.horizon[1] * (1 - elev) + p.zenith[1] * elev;
        b = p.horizon[2] * (1 - elev) + p.zenith[2] * elev;

        // Halo atmosphérique de Mie + disque solaire / lunaire HDR
        const sunDot = Math.max(0, dir.dot(p.sunDir));
        const halo = Math.pow(sunDot, 10) * 0.55 + Math.pow(sunDot, 64) * 1.1;
        r += p.haloColor[0] * halo;
        g += p.haloColor[1] * halo;
        b += p.haloColor[2] * halo;

        if (sunDot > p.sunRadius) {
          const disc = Math.min(1, (sunDot - p.sunRadius) / (1 - p.sunRadius));
          const softDisc = disc * disc * (3 - 2 * disc);
          r += p.sunColor[0] * softDisc;
          g += p.sunColor[1] * softDisc;
          b += p.sunColor[2] * softDisc;
        }

        // Nuages doux projetés sur la voûte céleste (avec éclairage solaire HDR)
        if (dir.y > 0.08) {
          const projX = (dir.x / (dir.y + 0.28)) * 1.6;
          const projZ = (dir.z / (dir.y + 0.28)) * 1.6;
          const cNoise = fbmSky(projX + 4.2, projZ + 2.7, mood === 'golden' ? 88 : 42);
          const cloudMask = Math.max(0, Math.min(1, (cNoise - (1 - p.cloudDensity)) * 2.5)) *
            Math.min(1, (dir.y - 0.08) * 3.5);
          if (cloudMask > 0.001) {
            const silver = 1 + Math.pow(sunDot, 6) * 0.55;
            r = r * (1 - cloudMask * 0.72) + p.cloudColor[0] * silver * (cloudMask * 0.72);
            g = g * (1 - cloudMask * 0.72) + p.cloudColor[1] * silver * (cloudMask * 0.72);
            b = b * (1 - cloudMask * 0.72) + p.cloudColor[2] * silver * (cloudMask * 0.72);
          }
        }

        // Étoiles HDR en mode Nocturne
        if (p.stars && dir.y > 0.12) {
          const starHash = hash2(x * 3, y * 3, 901);
          if (starHash > 0.9968) {
            const lum = (starHash - 0.9968) / 0.0032;
            const starHDR = 1.4 + lum * 3.6;
            r += starHDR * 0.88;
            g += starHDR * 0.93;
            b += starHDR * 1.05;
          }
        }
      } else {
        // Hémisphère inférieur : rebond chaud pierre/bois de la galerie pour l'IBL des métaux
        const groundT = Math.min(1, -dir.y * 2.2);
        r = p.horizon[0] * (1 - groundT) + p.ground[0] * groundT;
        g = p.horizon[1] * (1 - groundT) + p.ground[1] * groundT;
        b = p.horizon[2] * (1 - groundT) + p.ground[2] * groundT;
      }

      const idx = (y * width + x) * 4;
      data[idx] = toHalf(r);
      data[idx + 1] = toHalf(g);
      data[idx + 2] = toHalf(b);
      data[idx + 3] = toHalf(1.0);
    }
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Prépare les 3 environnements HDR (Jour, Vernissage, Nocturne) :
 * - `skyTex` : texture HDR flottante équirectangulaire (fond 360° visible par la verrière)
 * - `envTex` : cubemap PMREM pré-filtrée pour l'éclairage par image PBR (IBL)
 */
export function buildHDREnvironments(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const bundle = {};
  ['day', 'golden', 'night'].forEach((mood) => {
    const skyTex = createHDRSkyEquirectTexture(mood, 512, 256);
    const envTex = pmrem.fromEquirectangular(skyTex).texture;
    bundle[mood] = { skyTex, envTex };
  });

  pmrem.dispose();
  return bundle;
}
