import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();

function finalizeTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, anisotropy = 12 } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Convertit un canvas de hauteur (heightmap en niveaux de gris) en véritable
 * Normal Map tangentielle (filtre Sobel) pour un relief PBR photoréaliste.
 */
function heightToNormalCanvas(heightCanvas, strength = 2.0) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d');
  const src = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;

  const sample = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);

      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((-dx * invLen * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((-dy * invLen * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((dz * invLen * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

/**
 * Bruit 2D cohérent rapide (value noise lissé) pour nuages minéraux, marbre et bois.
 */
function makeValueNoise(seedInit = 1337) {
  const hash = (x, y) => {
    let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seedInit, 1442695041);
    n = (n ^ (n >>> 13)) >>> 0;
    n = Math.imul(n, 1274126177) >>> 0;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  const noise = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = smooth(x - xi);
    const yf = smooth(y - yi);
    const v00 = hash(xi, yi);
    const v10 = hash(xi + 1, yi);
    const v01 = hash(xi, yi + 1);
    const v11 = hash(xi + 1, yi + 1);
    return lerp(lerp(v00, v10, xf), lerp(v01, v11, xf), yf);
  };

  return (x, y, octaves = 4) => {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < octaves; i++) {
      val += noise(x * freq, y * freq) * amp;
      freq *= 2;
      amp *= 0.5;
    }
    return val;
  };
}

/**
 * Parquet chêne européen huilé réaliste (albedo + roughnessMap + vraie normalMap tangentielle).
 */
export function createWoodFloorTextures(repeatX = 3.5, repeatY = 3.5) {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');

  ctx.fillStyle = '#CCB79B';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#8A8A8A';
  rctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#D8D8D8';
  hctx.fillRect(0, 0, size, size);

  const plankCols = 8;
  const plankRows = 4;
  const plankW = size / plankCols;
  const plankH = size / plankRows;

  // Nuances organiques de chêne européen naturel (chaud, nuancé, réaliste)
  const tones = [
    [214, 194, 168],
    [203, 181, 152],
    [221, 203, 179],
    [194, 171, 142],
    [209, 188, 161],
    [199, 177, 149],
  ];

  let seed = 91;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let col = 0; col < plankCols; col++) {
    const offsetY = (col % 2 === 0 ? 0 : plankH * 0.5) + (col % 3) * (plankH * 0.25);
    for (let row = -1; row <= plankRows; row++) {
      const x = col * plankW;
      const y = row * plankH + (offsetY % plankH) - plankH;
      const base = tones[Math.floor(rand() * tones.length)];
      const delta = Math.floor((rand() - 0.5) * 14);
      const r = base[0] + delta;
      const g = base[1] + delta;
      const b = base[2] + delta;

      // Léger dégradé longitudinal naturel sur chaque lame
      const pGrad = ctx.createLinearGradient(x, y, x, y + plankH);
      pGrad.addColorStop(0, `rgb(${r + 4},${g + 3},${b + 2})`);
      pGrad.addColorStop(0.5, `rgb(${r},${g},${b})`);
      pGrad.addColorStop(1, `rgb(${r - 5},${g - 5},${b - 4})`);
      ctx.fillStyle = pGrad;
      ctx.fillRect(x, y, plankW, plankH);

      const rv = Math.floor(105 + rand() * 44);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(x, y, plankW, plankH);

      const hv = Math.floor(210 + rand() * 18);
      hctx.fillStyle = `rgb(${hv},${hv},${hv})`;
      hctx.fillRect(x, y, plankW, plankH);

      // Fibres de bois organiques + veines cathédrale subtiles
      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, plankW, plankH);
      ctx.clip();

      hctx.save();
      hctx.beginPath();
      hctx.rect(x, y, plankW, plankH);
      hctx.clip();

      const knotX = x + plankW * (0.25 + rand() * 0.5);
      const knotY = y + plankH * (0.2 + rand() * 0.6);
      const hasKnot = rand() > 0.68;

      for (let i = 0; i < 36; i++) {
        const gx = x + rand() * plankW;
        const dark = rand() > 0.35;
        const alpha = dark ? 0.04 + rand() * 0.08 : 0.03 + rand() * 0.05;
        ctx.strokeStyle = dark
          ? `rgba(104, 78, 50, ${alpha})`
          : `rgba(255, 245, 228, ${alpha})`;
        ctx.lineWidth = 0.7 + rand() * 2.1;
        ctx.beginPath();
        ctx.moveTo(gx, y);
        const bend = (rand() - 0.5) * 18;
        ctx.bezierCurveTo(
          gx + bend,
          y + plankH * 0.33,
          gx - bend * 0.5,
          y + plankH * 0.66,
          gx + (rand() - 0.5) * 8,
          y + plankH
        );
        ctx.stroke();

        hctx.strokeStyle = dark ? 'rgba(130,130,130,0.22)' : 'rgba(245,245,245,0.16)';
        hctx.lineWidth = 1.2;
        hctx.beginPath();
        hctx.moveTo(gx, y);
        hctx.lineTo(gx + bend * 0.25, y + plankH);
        hctx.stroke();
      }

      if (hasKnot) {
        const kr = 4 + rand() * 5;
        const kGrad = ctx.createRadialGradient(knotX, knotY, 1, knotX, knotY, kr * 2.2);
        kGrad.addColorStop(0, 'rgba(82, 58, 34, 0.38)');
        kGrad.addColorStop(0.5, 'rgba(116, 86, 54, 0.16)');
        kGrad.addColorStop(1, 'rgba(116, 86, 54, 0)');
        ctx.fillStyle = kGrad;
        ctx.beginPath();
        ctx.ellipse(knotX, knotY, kr * 1.4, kr * 2.4, 0.05, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      hctx.restore();

      // Chanfreins en V réalistes entre lames
      ctx.strokeStyle = 'rgba(78, 58, 38, 0.48)';
      ctx.lineWidth = 2.0;
      ctx.strokeRect(x + 1, y + 1, plankW - 2, plankH - 2);

      rctx.strokeStyle = '#ECECEC';
      rctx.lineWidth = 3.5;
      rctx.strokeRect(x, y, plankW, plankH);

      hctx.strokeStyle = '#181818';
      hctx.lineWidth = 3.5;
      hctx.strokeRect(x + 0.5, y + 0.5, plankW - 1, plankH - 1);
    }
  }

  const normalSrc = document.createElement('canvas');
  normalSrc.width = 512;
  normalSrc.height = 512;
  normalSrc.getContext('2d').drawImage(heightCanvas, 0, 0, 512, 512);
  const normalCanvas = heightToNormalCanvas(normalSrc, 2.2);

  return {
    map: finalizeTexture(colorCanvas, { repeatX, repeatY, srgb: true }),
    roughnessMap: finalizeTexture(roughCanvas, { repeatX, repeatY, srgb: false }),
    normalMap: finalizeTexture(normalCanvas, { repeatX, repeatY, srgb: false }),
  };
}

/**
 * Chêne massif à fil fin (pour les cadres de tableaux, portails, poutres, plinthes et bancs).
 */
export function createOakWoodTextures(repeatX = 1, repeatY = 1) {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');

  ctx.fillStyle = '#C6AB88';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#D4D4D4';
  hctx.fillRect(0, 0, size, size);

  let seed = 313;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 240; i++) {
    const y = rand() * size;
    const dark = rand() > 0.4;
    ctx.strokeStyle = dark
      ? `rgba(98, 72, 46, ${0.06 + rand() * 0.12})`
      : `rgba(244, 228, 202, ${0.05 + rand() * 0.08})`;
    ctx.lineWidth = 0.8 + rand() * 2.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      size * 0.33,
      y + (rand() - 0.5) * 14,
      size * 0.66,
      y + (rand() - 0.5) * 14,
      size,
      y + (rand() - 0.5) * 6
    );
    ctx.stroke();

    hctx.strokeStyle = dark ? 'rgba(130,130,130,0.28)' : 'rgba(242,242,242,0.2)';
    hctx.lineWidth = 1.5;
    hctx.beginPath();
    hctx.moveTo(0, y);
    hctx.lineTo(size, y + (rand() - 0.5) * 5);
    hctx.stroke();
  }

  const normalCanvas = heightToNormalCanvas(heightCanvas, 1.5);
  return {
    map: finalizeTexture(colorCanvas, { repeatX, repeatY, srgb: true }),
    normalMap: finalizeTexture(normalCanvas, { repeatX, repeatY, srgb: false }),
  };
}

/**
 * Travertin romain adouci haute définition (strates sédimentaires, porosité fine, joints biseautés).
 */
export function createTravertineFloorTextures(repeatX = 6, repeatY = 5) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');

  ctx.fillStyle = '#E5DFD6';
  ctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#7C7C7C';
  rctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#DCDCDC';
  hctx.fillRect(0, 0, size, size);

  const tiles = 4;
  const tileSize = size / tiles;
  const fbm = makeValueNoise(505);
  let seed = 204;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const x = tx * tileSize;
      const y = ty * tileSize;
      const baseV = 224 + (rand() - 0.5) * 14;
      ctx.fillStyle = `rgb(${Math.round(baseV + 6)}, ${Math.round(baseV + 1)}, ${Math.round(baseV - 7)})`;
      ctx.fillRect(x, y, tileSize, tileSize);

      const rv = Math.floor(86 + rand() * 34);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(x, y, tileSize, tileSize);

      const hv = Math.floor(218 + rand() * 14);
      hctx.fillStyle = `rgb(${hv},${hv},${hv})`;
      hctx.fillRect(x, y, tileSize, tileSize);

      ctx.save();
      ctx.beginPath();
      ctx.rect(x, y, tileSize, tileSize);
      ctx.clip();

      // Nuages minéraux doux
      for (let i = 0; i < 18; i++) {
        const cx = x + rand() * tileSize;
        const cy = y + rand() * tileSize;
        const rad = 35 + rand() * 90;
        const nVal = fbm(cx * 0.015, cy * 0.015, 3);
        const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        g.addColorStop(
          0,
          nVal > 0.5 ? 'rgba(255, 252, 246, 0.16)' : 'rgba(166, 152, 134, 0.14)'
        );
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, tileSize, tileSize);
      }

      // Strates sédimentaires travertin + micro-cavités
      for (let i = 0; i < 24; i++) {
        const py = y + rand() * tileSize;
        const dark = rand() > 0.4;
        ctx.strokeStyle = dark
          ? `rgba(154, 140, 122, ${0.06 + rand() * 0.09})`
          : `rgba(255, 253, 248, ${0.08 + rand() * 0.09})`;
        ctx.lineWidth = 1.2 + rand() * 4.5;
        ctx.beginPath();
        ctx.moveTo(x, py);
        ctx.bezierCurveTo(
          x + tileSize * 0.35,
          py + (rand() - 0.5) * 16,
          x + tileSize * 0.7,
          py + (rand() - 0.5) * 16,
          x + tileSize,
          py + (rand() - 0.5) * 9
        );
        ctx.stroke();

        hctx.strokeStyle = dark ? 'rgba(150,150,150,0.22)' : 'rgba(240,240,240,0.16)';
        hctx.lineWidth = 2;
        hctx.beginPath();
        hctx.moveTo(x, py);
        hctx.lineTo(x + tileSize, py + (rand() - 0.5) * 6);
        hctx.stroke();
      }

      for (let i = 0; i < 110; i++) {
        const px = x + rand() * tileSize;
        const py = y + rand() * tileSize;
        const pw = 1.2 + rand() * 5.2;
        const ph = 0.7 + rand() * 1.6;
        ctx.fillStyle = rand() > 0.35 ? 'rgba(148,136,120,0.16)' : 'rgba(255,253,249,0.28)';
        ctx.fillRect(px, py, pw, ph);
        hctx.fillStyle = 'rgba(110,110,110,0.28)';
        hctx.fillRect(px, py, pw, ph);
      }

      ctx.restore();

      // Joint fin biseauté
      ctx.strokeStyle = 'rgba(128, 120, 108, 0.52)';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(x + 1, y + 1, tileSize - 2, tileSize - 2);

      rctx.strokeStyle = '#EAEAEA';
      rctx.lineWidth = 4;
      rctx.strokeRect(x, y, tileSize, tileSize);

      hctx.strokeStyle = '#181818';
      hctx.lineWidth = 3.8;
      hctx.strokeRect(x + 1, y + 1, tileSize - 2, tileSize - 2);
    }
  }

  const normalSrc = document.createElement('canvas');
  normalSrc.width = 512;
  normalSrc.height = 512;
  normalSrc.getContext('2d').drawImage(heightCanvas, 0, 0, 512, 512);
  const normalCanvas = heightToNormalCanvas(normalSrc, 2.0);
  return {
    map: finalizeTexture(canvas, { repeatX, repeatY, srgb: true }),
    roughnessMap: finalizeTexture(roughCanvas, { repeatX, repeatY, srgb: false }),
    normalMap: finalizeTexture(normalCanvas, { repeatX, repeatY, srgb: false }),
  };
}

/**
 * Enduit minéral à la chaux (nuages très subtils + micro-grain de plâtre + normalMap).
 */
export function createPlasterWallTextures() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');

  const fbm = makeValueNoise(808);
  const img = ctx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Bruit tuilable approximé par symétrie douce + micro-grain
      const nMacro = fbm(x * 0.014, y * 0.014, 3);
      const nMicro = fbm(x * 0.16, y * 0.16, 2);
      const v = 242 + (nMacro - 0.5) * 14 + (nMicro - 0.5) * 7;

      const idx = (y * size + x) * 4;
      img.data[idx] = Math.min(255, Math.max(0, Math.round(v + 2)));
      img.data[idx + 1] = Math.min(255, Math.max(0, Math.round(v)));
      img.data[idx + 2] = Math.min(255, Math.max(0, Math.round(v - 4)));
      img.data[idx + 3] = 255;

      const hv = Math.min(255, Math.max(0, Math.round(128 + (nMicro - 0.5) * 85 + (nMacro - 0.5) * 35)));
      hImg.data[idx] = hv;
      hImg.data[idx + 1] = hv;
      hImg.data[idx + 2] = hv;
      hImg.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  hctx.putImageData(hImg, 0, 0);

  const normalCanvas = heightToNormalCanvas(heightCanvas, 0.85);
  return {
    map: finalizeTexture(canvas, { repeatX: 3.5, repeatY: 2, srgb: true }),
    normalMap: finalizeTexture(normalCanvas, { repeatX: 3.5, repeatY: 2, srgb: false }),
  };
}

/**
 * Marbre de Carrare blanc veiné (pour les sculptures et éléments nobles).
 */
export function createCarraraMarbleTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const fbm = makeValueNoise(404);
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm(x * 0.015, y * 0.015, 4);
      const vein = Math.pow(Math.abs(Math.sin((x * 0.018 + y * 0.011 + n * 5.2))), 0.28);
      const subtle = 0.8 + 0.2 * vein;
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.round(247 * subtle);
      img.data[idx + 1] = Math.round(244 * subtle);
      img.data[idx + 2] = Math.round(238 * subtle);
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Laiton brossé fin (grain linéaire + roughnessMap).
 */
export function createBrushedBrassTextures() {
  const size = 256;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  rctx.fillStyle = '#484848';
  rctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y++) {
    const v = Math.floor(54 + Math.random() * 44);
    rctx.fillStyle = `rgb(${v},${v},${v})`;
    rctx.fillRect(0, y, size, 1);
  }
  return {
    roughnessMap: finalizeTexture(roughCanvas, { repeatX: 2, repeatY: 2, srgb: false }),
  };
}

/**
 * Cuir sellier cognac/camel surpiqué (pour les bancs architecturaux de galerie).
 */
export function createLeatherBenchTextures() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');

  const fbm = makeValueNoise(999);
  const img = ctx.createImageData(size, size);
  const hImg = hctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const grain = fbm(x * 0.14, y * 0.14, 3);
      const patina = fbm(x * 0.015, y * 0.015, 2);
      const idx = (y * size + x) * 4;
      img.data[idx] = Math.round(142 + (patina - 0.5) * 26 + (grain - 0.5) * 14);
      img.data[idx + 1] = Math.round(98 + (patina - 0.5) * 20 + (grain - 0.5) * 10);
      img.data[idx + 2] = Math.round(68 + (patina - 0.5) * 16 + (grain - 0.5) * 8);
      img.data[idx + 3] = 255;

      const hv = Math.round(180 + (grain - 0.5) * 65);
      hImg.data[idx] = hv;
      hImg.data[idx + 1] = hv;
      hImg.data[idx + 2] = hv;
      hImg.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  hctx.putImageData(hImg, 0, 0);

  // 4 panneaux cousus avec surpiqûres architecturales façon banquette Mies/Fondation Beyeler
  const panels = 4;
  for (let i = 1; i < panels; i++) {
    const sx = (size / panels) * i;
    ctx.strokeStyle = 'rgba(62, 38, 22, 0.62)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, size);
    ctx.stroke();

    hctx.strokeStyle = '#1C1C1C';
    hctx.lineWidth = 8;
    hctx.beginPath();
    hctx.moveTo(sx, 0);
    hctx.lineTo(sx, size);
    hctx.stroke();
  }

  const normalCanvas = heightToNormalCanvas(heightCanvas, 2.4);
  return {
    map: finalizeTexture(canvas, { srgb: true }),
    normalMap: finalizeTexture(normalCanvas, { srgb: false }),
  };
}

/**
 * Écorce d'olivier naturelle pour les troncs et branches des arbres de l'Atrium.
 */
export function createBarkTextures() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');

  ctx.fillStyle = '#6E6154';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 180; i++) {
    const x = Math.random() * size;
    const dark = Math.random() > 0.35;
    ctx.strokeStyle = dark ? 'rgba(52, 44, 36, 0.38)' : 'rgba(165, 152, 136, 0.22)';
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 18, size * 0.5, x + (Math.random() - 0.5) * 12, size);
    ctx.stroke();

    hctx.strokeStyle = dark ? '#202020' : '#E0E0E0';
    hctx.lineWidth = 2;
    hctx.beginPath();
    hctx.moveTo(x, 0);
    hctx.lineTo(x + (Math.random() - 0.5) * 12, size);
    hctx.stroke();
  }

  return {
    map: finalizeTexture(canvas, { repeatX: 2, repeatY: 3, srgb: true }),
    normalMap: finalizeTexture(heightToNormalCanvas(heightCanvas, 2.6), { repeatX: 2, repeatY: 3, srgb: false }),
  };
}

/**
 * Feuille d'olivier botanique détaillée :
 *  - `map` : couleur végétale + nervure centrale
 *  - `alphaMap` : masque en niveaux de gris explicite (blanc = opaque, noir = découpé)
 */
export function createOliveLeafTextures() {
  const w = 128;
  const h = 256;

  // 1) Albedo plein (sans canal alpha, pour démontrer l'alphaMap séparée)
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 10, w, h - 10);
  grad.addColorStop(0, '#6E8060');
  grad.addColorStop(0.5, '#596C4D');
  grad.addColorStop(1, '#7D8E6F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Nervure centrale + fines nervures secondaires
  ctx.strokeStyle = 'rgba(208, 218, 190, 0.62)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2, 16);
  ctx.lineTo(w / 2, h - 16);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(208, 218, 190, 0.28)';
  ctx.lineWidth = 1.5;
  for (let y = 52; y < h - 42; y += 28) {
    ctx.beginPath();
    ctx.moveTo(w / 2, y);
    ctx.lineTo(w * 0.2, y - 16);
    ctx.moveTo(w / 2, y);
    ctx.lineTo(w * 0.8, y - 16);
    ctx.stroke();
  }

  // 2) Alpha Map en niveaux de gris pure (blanc = matière, noir = transparent)
  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = w;
  alphaCanvas.height = h;
  const actx = alphaCanvas.getContext('2d');

  actx.fillStyle = '#000000';
  actx.fillRect(0, 0, w, h);

  actx.fillStyle = '#FFFFFF';
  actx.beginPath();
  actx.moveTo(w / 2, 10);
  actx.bezierCurveTo(w * 0.88, h * 0.28, w * 0.85, h * 0.72, w / 2, h - 14);
  actx.bezierCurveTo(w * 0.15, h * 0.72, w * 0.12, h * 0.28, w / 2, 10);
  actx.closePath();
  actx.fill();

  return {
    map: finalizeTexture(colorCanvas, { srgb: true, anisotropy: 4 }),
    alphaMap: finalizeTexture(alphaCanvas, { srgb: false, anisotropy: 4 }),
  };
}

/**
 * Alpha Map architecturale de moucharabieh géométrique (inspiré du patrimoine de Constantine) :
 * blanc = filigrane en laiton brossé, noir = découpes ajourées laissant passer la lumière
 * et projetant des ombres découpées (alphaMap + alphaTest + castShadow).
 */
export function createMoucharabiehAlphaMap() {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Fond noir = zones entièrement découpées
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#FFFFFF';
  ctx.fillStyle = '#FFFFFF';
  ctx.lineCap = 'square';
  ctx.lineJoin = 'miter';

  // Cadre périphérique continu sans couture (ratio portrait 1:2 assorti au claustra)
  ctx.lineWidth = 22;
  ctx.strokeRect(11, 11, w - 22, h - 22);
  ctx.lineWidth = 6;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  // Grille continue 3 × 6 d'étoiles octogonales et losanges entrelacés
  const cols = 3;
  const rows = 6;
  const padX = 34;
  const padY = 34;
  const cellW = (w - padX * 2) / cols;
  const cellH = (h - padY * 2) / rows;
  const r = Math.min(cellW, cellH) * 0.48;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cx = padX + (col + 0.5) * cellW;
      const cy = padY + (row + 0.5) * cellH;

      // Cadre fin de cellule
      ctx.lineWidth = 6;
      ctx.strokeRect(padX + col * cellW, padY + row * cellH, cellW, cellH);

      // Étoile octogonale (deux carrés pivotés à 45°)
      ctx.lineWidth = 7.5;
      const s = r * 0.68;
      ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-s, -s, s * 2, s * 2);
      ctx.restore();

      // Losange extérieur reliant les points cardinaux de la cellule
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r, cy);
      ctx.closePath();
      ctx.stroke();

      // Rosace centrale pleine avec cœur ajouré
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
    }
  }

  return finalizeTexture(canvas, { repeatX: 1, repeatY: 1, srgb: false, anisotropy: 8 });
}

/**
 * Texture Emissive Map pour bandeaux LED architecturaux encastrés (verrière, socles, cimaises) :
 * cœur lumineux chaud qui s'estompe doucement sur les bords du diffuseur.
 */
export function createEmissiveCoveTexture() {
  const w = 256;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Dégradé vertical doux (diffusion homogène le long du ruban)
  const vGrad = ctx.createLinearGradient(0, 0, 0, h);
  vGrad.addColorStop(0.0, '#181410');
  vGrad.addColorStop(0.22, '#C8B89E');
  vGrad.addColorStop(0.5, '#FFFFFF');
  vGrad.addColorStop(0.78, '#C8B89E');
  vGrad.addColorStop(1.0, '#181410');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, w, h);

  // Atténuation douce aux extrémités longitudinales
  const hGrad = ctx.createLinearGradient(0, 0, w, 0);
  hGrad.addColorStop(0.0, 'rgba(0,0,0,0.72)');
  hGrad.addColorStop(0.12, 'rgba(0,0,0,0)');
  hGrad.addColorStop(0.88, 'rgba(0,0,0,0)');
  hGrad.addColorStop(1.0, 'rgba(0,0,0,0.72)');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, w, h);

  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

/**
 * Carte de micro-normales pour vernis muséal satiné (clearcoatNormalMap) :
 * reproduit le léger relief de touche / trame vernie sous les projecteurs ERCO.
 */
export function createVarnishClearcoatNormalMap() {
  const size = 256;
  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = size;
  heightCanvas.height = size;
  const hctx = heightCanvas.getContext('2d');
  const fbm = makeValueNoise(1447);
  const img = hctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const brush = fbm(x * 0.045, y * 0.14, 3);
      const ripple = fbm(x * 0.018, y * 0.018, 2);
      const v = Math.min(255, Math.max(0, Math.round(128 + (brush - 0.5) * 44 + (ripple - 0.5) * 32)));
      const idx = (y * size + x) * 4;
      img.data[idx] = v;
      img.data[idx + 1] = v;
      img.data[idx + 2] = v;
      img.data[idx + 3] = 255;
    }
  }
  hctx.putImageData(img, 0, 0);

  const normalCanvas = heightToNormalCanvas(heightCanvas, 1.35);
  return finalizeTexture(normalCanvas, { repeatX: 2, repeatY: 2, srgb: false, anisotropy: 6 });
}

/**
 * Ciel réaliste visible au-dessus de la verrière de l'Atrium (nuages doux).
 */
export function createSkylightSkyTexture(variant = 'day') {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const fbm = makeValueNoise(variant === 'night' ? 71 : 29);
  const grad = ctx.createLinearGradient(0, 0, w, h);

  if (variant === 'day') {
    grad.addColorStop(0, '#DCEAF7');
    grad.addColorStop(0.5, '#EDF4FA');
    grad.addColorStop(1, '#FFF9EE');
  } else if (variant === 'golden') {
    grad.addColorStop(0, '#D9A78B');
    grad.addColorStop(0.5, '#F5CBA0');
    grad.addColorStop(1, '#FFE8C2');
  } else {
    grad.addColorStop(0, '#0D1526');
    grad.addColorStop(0.6, '#17233B');
    grad.addColorStop(1, '#233252');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  if (variant === 'night') {
    // Fines étoiles discrètes au-dessus de la verrière nocturne
    for (let i = 0; i < 95; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = 0.6 + Math.random() * 1.4;
      ctx.fillStyle = `rgba(235, 242, 255, ${0.25 + Math.random() * 0.65})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Voile de nuages cirrus doux
    for (let i = 0; i < 42; i++) {
      const cx = Math.random() * w;
      const cy = Math.random() * h;
      const rx = 60 + Math.random() * 130;
      const ry = 28 + Math.random() * 64;
      const n = fbm(cx * 0.01, cy * 0.01, 2);
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
      g.addColorStop(0, variant === 'day' ? `rgba(255,255,255,${0.22 + n * 0.32})` : `rgba(255,234,200,${0.25 + n * 0.3})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0, 'rgba(24, 20, 16, 0.44)');
  grad.addColorStop(0.5, 'rgba(24, 20, 16, 0.18)');
  grad.addColorStop(1, 'rgba(24, 20, 16, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

/**
 * Dégradé linéaire exponentiel doux pour l'occlusion ambiante architecturale précalculée
 * (angles de murs, jonctions sol/mur et plafond/mur) à coût GPU quasi nul.
 */
export function createEdgeAOTexture() {
  const w = 16;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Sombre en bas (y = h), transparent en haut (y = 0)
  const grad = ctx.createLinearGradient(0, h, 0, 0);
  grad.addColorStop(0.0, 'rgba(28, 24, 20, 0.23)');
  grad.addColorStop(0.28, 'rgba(28, 24, 20, 0.11)');
  grad.addColorStop(0.62, 'rgba(28, 24, 20, 0.035)');
  grad.addColorStop(1.0, 'rgba(28, 24, 20, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createFrameDropShadowTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(w / 2, h / 2, 42, w / 2, h / 2, 126);
  grad.addColorStop(0, 'rgba(18, 15, 12, 0.42)');
  grad.addColorStop(0.75, 'rgba(18, 15, 12, 0.16)');
  grad.addColorStop(1, 'rgba(18, 15, 12, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createLightWashTexture() {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.2, 6, w * 0.5, h * 0.48, w * 0.52);
  grad.addColorStop(0, 'rgba(255, 245, 222, 0.65)');
  grad.addColorStop(0.42, 'rgba(255, 239, 208, 0.24)');
  grad.addColorStop(1, 'rgba(255, 239, 208, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createSunbeamTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const vGrad = ctx.createLinearGradient(0, 0, 0, h);
  vGrad.addColorStop(0, 'rgba(255, 250, 236, 0.22)');
  vGrad.addColorStop(0.45, 'rgba(255, 246, 226, 0.09)');
  vGrad.addColorStop(1, 'rgba(255, 246, 226, 0)');

  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'destination-in';
  const hGrad = ctx.createLinearGradient(0, 0, w, 0);
  hGrad.addColorStop(0, 'rgba(0,0,0,0)');
  hGrad.addColorStop(0.24, 'rgba(0,0,0,1)');
  hGrad.addColorStop(0.76, 'rgba(0,0,0,1)');
  hGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, w, h);

  return finalizeTexture(canvas, { srgb: true, anisotropy: 4 });
}

export function createDoorSignTexture({ number, title, subtitle, accentColor }) {
  const w = 1024;
  const h = 224;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F7F4EE';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(35, 32, 28, 0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  ctx.fillStyle = accentColor;
  ctx.fillRect(0, 0, 22, h);

  ctx.fillStyle = accentColor;
  ctx.font = '600 74px Georgia, "Times New Roman", serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(number, 56, h * 0.52);

  ctx.strokeStyle = 'rgba(35, 32, 28, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(176, 46);
  ctx.lineTo(176, h - 46);
  ctx.stroke();

  const titleUpper = title.toUpperCase();
  const titleFontSize = titleUpper.length > 28 ? 36 : titleUpper.length > 22 ? 40 : 44;
  ctx.fillStyle = '#141311';
  ctx.font = `700 ${titleFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(titleUpper, 212, 104, w - 305);

  ctx.fillStyle = '#4F4A43';
  ctx.font = '500 25px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const truncatedSub = subtitle.length > 54 ? subtitle.slice(0, 53) + '…' : subtitle;
  ctx.fillText(truncatedSub, 212, 154, w - 305);

  ctx.fillStyle = accentColor;
  ctx.font = '400 44px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('→', w - 44, 126);

  return finalizeTexture(canvas, { srgb: true });
}

export function createAtriumBannerTexture(meta) {
  const w = 1024;
  const h = 420;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F6F3EC';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(30, 28, 25, 0.08)';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.fillStyle = '#A68862';
  ctx.fillRect(w * 0.43, 52, w * 0.14, 4);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#8C7355';
  ctx.font = '700 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(meta.courseCode.toUpperCase(), w / 2, 108);

  ctx.fillStyle = '#1D1C1A';
  ctx.font = '500 56px Georgia, "Times New Roman", serif';
  ctx.fillText(meta.title, w / 2, 184);

  ctx.fillStyle = '#4F4A43';
  ctx.font = '400 30px Georgia, "Times New Roman", serif';
  ctx.fillText(meta.subtitle, w / 2, 236);

  ctx.strokeStyle = 'rgba(35, 32, 28, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w * 0.3, 278);
  ctx.lineTo(w * 0.7, 278);
  ctx.stroke();

  ctx.fillStyle = '#2B2824';
  ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(meta.author || '', w / 2, 324);

  ctx.fillStyle = '#7E786F';
  ctx.font = '400 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(meta.institution, w / 2, 362);

  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Bandeau mural discret pour titrer une zone d'exposition (ex. "MES DÉCOUVERTES À CONSTANTINE").
 */
export function createSectionHeaderTexture(eyebrow, title, accentColor = '#9A7B56') {
  const w = 1024;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F5F2EC';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = accentColor;
  ctx.fillRect(w * 0.44, 24, w * 0.12, 4);

  ctx.textAlign = 'center';
  ctx.fillStyle = accentColor;
  ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(eyebrow.toUpperCase(), w / 2, 66);

  ctx.fillStyle = '#1D1C1A';
  ctx.font = '500 50px Georgia, "Times New Roman", serif';
  ctx.fillText(title, w / 2, 126);

  return finalizeTexture(canvas, { srgb: true });
}

/**
 * Tirage photographique encadré avec vrai passe-partout galerie (pour les 5 photos du Préau en 3D).
 */
export function createFramedPhotoTexture(photo, accentColor = '#5D7A63') {
  const w = 768;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Passe-partout papier coton chaud
  ctx.fillStyle = '#FAF7F1';
  ctx.fillRect(0, 0, w, h);

  const hasText = Boolean((photo.title && photo.title.trim()) || (photo.subtitle && photo.subtitle.trim()));
  const padX = 56;
  const padTop = 58;
  const padBottom = hasText ? 112 : 58;
  const imgW = w - padX * 2;
  const imgH = h - padTop - padBottom;

  ctx.fillStyle = '#EAE5DC';
  ctx.fillRect(padX, padTop, imgW, imgH);

  // Légende discrète typographiée uniquement si la photo possède un titre ou sous-titre
  if (hasText) {
    ctx.fillStyle = accentColor;
    ctx.font = '700 18px -apple-system, sans-serif';
    ctx.fillText(photo.number, padX, h - 62);

    ctx.fillStyle = '#24221F';
    ctx.font = '500 26px Georgia, serif';
    ctx.fillText(photo.title, padX + 74, h - 60);

    ctx.fillStyle = '#7A746B';
    ctx.font = '400 17px -apple-system, sans-serif';
    const sub = (photo.subtitle || '').slice(0, 62);
    ctx.fillText(sub, padX, h - 32);
  }

  const texture = finalizeTexture(canvas, { srgb: true });

  if (photo.url) {
    textureLoader.load(photo.url, (imgTex) => {
      const img = imgTex.image;
      if (!img) return;
      ctx.save();
      ctx.beginPath();
      ctx.rect(padX, padTop, imgW, imgH);
      ctx.clip();

      const scale = Math.max(imgW / img.width, imgH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, padX + (imgW - dw) / 2, padTop + (imgH - dh) / 2, dw, dh);
      ctx.restore();

      // Fin biseau intérieur du passe-partout
      ctx.strokeStyle = 'rgba(28, 25, 22, 0.22)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(padX, padTop, imgW, imgH);

      texture.needsUpdate = true;
    });
  }

  return texture;
}

export function createCartelTexture({ number, category, title, accentColor }) {
  const w = 512;
  const h = 280;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#FAF8F3';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(30, 28, 25, 0.15)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);

  ctx.fillStyle = accentColor;
  ctx.fillRect(28, 28, 46, 6);

  ctx.fillStyle = accentColor;
  ctx.font = '700 21px -apple-system, sans-serif';
  ctx.fillText(`${number} · ${category.toUpperCase()}`, 28, 72, w - 56);

  ctx.fillStyle = '#1D1C1A';
  ctx.font = '600 34px Georgia, serif';
  wrapCanvasText(ctx, title, 28, 128, w - 56, 42, 2);

  ctx.fillStyle = '#7D776E';
  ctx.font = '500 21px -apple-system, sans-serif';
  ctx.fillText('Cliquer pour consulter →', 28, h - 30);

  return finalizeTexture(canvas, { srgb: true });
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = text.split(' ');
  let line = '';
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const width = ctx.measureText(testLine).width;
    if (width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(line + '…', x, y);
        return y;
      }
      ctx.fillText(line, x, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, y);
  return y;
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function drawEditorialArtwork(ctx, pattern, x, y, w, h, accent) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = hexToRgba(accent, 0.085);
  ctx.fillRect(x, y, w, h);

  ctx.strokeStyle = hexToRgba(accent, 0.06);
  ctx.lineWidth = 1;
  const step = Math.max(36, Math.round(w / 14));
  for (let gx = x + step; gx < x + w; gx += step) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  for (let gy = y + step; gy < y + h; gy += step) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }

  const cx = x + w / 2;
  const cy = y + h / 2;

  switch (pattern) {
    case 'bauhaus': {
      ctx.fillStyle = hexToRgba(accent, 0.85);
      ctx.beginPath();
      ctx.arc(x + w * 0.34, y + h * 0.56, Math.min(w, h) * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#24221F';
      ctx.fillRect(x + w * 0.52, y + h * 0.2, w * 0.28, h * 0.58);
      ctx.strokeStyle = '#FAF8F4';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(x + w * 0.66, y + h * 0.49, Math.min(w, h) * 0.16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = hexToRgba(accent, 0.5);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.12, y + h * 0.24);
      ctx.lineTo(x + w * 0.88, y + h * 0.24);
      ctx.stroke();
      break;
    }
    case 'steps': {
      const steps = 4;
      for (let i = 0; i < steps; i++) {
        const bw = (w * 0.72) / steps;
        const bh = h * (0.2 + i * 0.18);
        const bx = x + w * 0.14 + i * bw;
        const by = y + h * 0.84 - bh;
        ctx.fillStyle = hexToRgba(accent, 0.25 + i * 0.21);
        ctx.fillRect(bx + 8, by, bw - 16, bh);
        ctx.fillStyle = '#23211E';
        ctx.beginPath();
        ctx.arc(bx + bw / 2, by - 16, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#23211E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.12, y + h * 0.84);
      ctx.lineTo(x + w * 0.88, y + h * 0.84);
      ctx.stroke();
      break;
    }
    case 'circles': {
      [0.36, 0.25, 0.14].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx + (idx - 1) * (w * 0.04), cy, Math.min(w, h) * r, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(accent, 0.17 + idx * 0.21);
        ctx.fill();
        ctx.strokeStyle = idx === 2 ? '#23211E' : hexToRgba(accent, 0.65);
        ctx.lineWidth = 3;
        ctx.stroke();
      });
      break;
    }
    case 'diagram': {
      const pts = [
        [x + w * 0.24, y + h * 0.36],
        [x + w * 0.76, y + h * 0.34],
        [x + w * 0.5, y + h * 0.72],
      ];
      ctx.strokeStyle = '#23211E';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.stroke();

      const nodeR = Math.min(w, h) * 0.14;
      pts.forEach(([px, py], i) => {
        ctx.beginPath();
        ctx.arc(px, py, nodeR, 0, Math.PI * 2);
        ctx.fillStyle = i === 2 ? accent : '#FAF8F4';
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4.5;
        ctx.stroke();
        ctx.fillStyle = i === 2 ? '#FAF8F4' : '#23211E';
        ctx.font = `600 ${Math.round(nodeR * 0.52)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`0${i + 1}`, px, py);
      });
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      break;
    }
    case 'constellation': {
      const nodes = [
        [0.18, 0.62, 0.04],
        [0.34, 0.3, 0.055],
        [0.52, 0.52, 0.08],
        [0.72, 0.28, 0.048],
        [0.82, 0.66, 0.052],
        [0.44, 0.78, 0.036],
      ];
      const edges = [
        [0, 1],
        [1, 2],
        [2, 3],
        [2, 4],
        [0, 5],
        [5, 2],
        [3, 4],
      ];
      ctx.strokeStyle = hexToRgba(accent, 0.55);
      ctx.lineWidth = 3;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(x + w * nodes[a][0], y + h * nodes[a][1]);
        ctx.lineTo(x + w * nodes[b][0], y + h * nodes[b][1]);
        ctx.stroke();
      });
      nodes.forEach(([nx, ny, nr], i) => {
        ctx.beginPath();
        ctx.arc(x + w * nx, y + h * ny, Math.min(w, h) * nr, 0, Math.PI * 2);
        ctx.fillStyle = i === 2 ? accent : i % 2 === 0 ? '#23211E' : '#FAF8F4';
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 3.5;
        ctx.stroke();
      });
      break;
    }
    case 'grid': {
      const cols = 6;
      const rows = 4;
      const cellW = (w * 0.76) / cols;
      const cellH = (h * 0.72) / rows;
      const ox = x + w * 0.12;
      const oy = y + h * 0.14;
      const highlighted = new Set(['1,1', '2,1', '2,2', '4,0', '4,2', '3,3', '0,2']);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isHl = highlighted.has(`${c},${r}`);
          ctx.fillStyle = isHl
            ? (c + r) % 2 === 0
              ? accent
              : '#23211E'
            : hexToRgba(accent, 0.15);
          ctx.fillRect(ox + c * cellW + 5, oy + r * cellH + 5, cellW - 10, cellH - 10);
        }
      }
      break;
    }
    case 'bars': {
      const vals = [0.42, 0.74, 0.58, 0.88, 0.66, 0.52];
      const bw = (w * 0.76) / vals.length;
      const ox = x + w * 0.12;
      vals.forEach((v, i) => {
        const bh = h * 0.68 * v;
        ctx.fillStyle = i === 3 ? accent : i % 2 === 0 ? hexToRgba(accent, 0.36) : '#262421';
        ctx.fillRect(ox + i * bw + 8, y + h * 0.84 - bh, bw - 16, bh);
      });
      ctx.strokeStyle = 'rgba(35,33,30,0.3)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.1, y + h * 0.84);
      ctx.lineTo(x + w * 0.9, y + h * 0.84);
      ctx.stroke();
      break;
    }
    case 'layers': {
      for (let i = 0; i < 4; i++) {
        const lw = w * (0.74 - i * 0.12);
        const lh = h * 0.14;
        ctx.fillStyle = i === 0 ? '#23211E' : hexToRgba(accent, 0.25 + i * 0.24);
        ctx.fillRect(cx - lw / 2, y + h * 0.16 + i * (lh + h * 0.05), lw, lh);
      }
      break;
    }
    case 'arch': {
      ctx.fillStyle = hexToRgba(accent, 0.8);
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.52, Math.min(w, h) * 0.3, Math.PI, 0);
      ctx.lineTo(cx + Math.min(w, h) * 0.3, y + h * 0.84);
      ctx.lineTo(cx - Math.min(w, h) * 0.3, y + h * 0.84);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FAF8F4';
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.56, Math.min(w, h) * 0.16, Math.PI, 0);
      ctx.lineTo(cx + Math.min(w, h) * 0.16, y + h * 0.84);
      ctx.lineTo(cx - Math.min(w, h) * 0.16, y + h * 0.84);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#23211E';
      ctx.beginPath();
      ctx.arc(cx, y + h * 0.32, Math.min(w, h) * 0.042, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'split': {
      ctx.fillStyle = '#23211E';
      ctx.fillRect(x + w * 0.12, y + h * 0.16, w * 0.35, h * 0.68);
      ctx.fillStyle = hexToRgba(accent, 0.84);
      ctx.fillRect(x + w * 0.53, y + h * 0.16, w * 0.35, h * 0.68);
      const cr = Math.min(w, h) * 0.11;
      ctx.fillStyle = '#FAF8F4';
      ctx.beginPath();
      ctx.arc(x + w * 0.295, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FAF8F4';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(x + w * 0.705, cy, cr, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }
    case 'waves': {
      for (let k = 0; k < 5; k++) {
        ctx.strokeStyle = k === 2 ? '#23211E' : hexToRgba(accent, 0.28 + k * 0.16);
        ctx.lineWidth = k === 2 ? 5.5 : 3.5;
        ctx.beginPath();
        for (let px = x + 16; px <= x + w - 16; px += 6) {
          const t = (px - x) / w;
          const py = cy + (k - 2) * (h * 0.085) + Math.sin(t * Math.PI * 2.5 + k * 0.6) * (h * 0.095);
          if (px === x + 16) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      break;
    }
    case 'editorial':
    default: {
      ctx.fillStyle = accent;
      ctx.fillRect(x + w * 0.1, y + h * 0.18, w * 0.36, h * 0.64);
      ctx.strokeStyle = '#23211E';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(x + w * 0.28, y + h * 0.26, w * 0.58, h * 0.48);
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i === 0 ? '#23211E' : 'rgba(35,33,30,0.28)';
        ctx.fillRect(x + w * 0.52, y + h * (0.36 + i * 0.1), w * (0.28 - i * 0.04), 7);
      }
      break;
    }
  }

  ctx.restore();
}

export function createExhibitPreviewDataUrl(exhibit, accentColor) {
  const w = 640;
  const h = 240;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FAF8F4';
  ctx.fillRect(0, 0, w, h);
  drawEditorialArtwork(ctx, exhibit.artworkPattern || 'editorial', 0, 0, w, h, accentColor);
  return canvas.toDataURL('image/png');
}

export function createExhibitTexture(exhibit, accentColor) {
  const w = 1024;
  const h = 720;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Passe-partout papier coton galerie avec léger grain papier
  ctx.fillStyle = '#FAF7F1';
  ctx.fillRect(0, 0, w, h);

  // Double filet + biseau intérieur du passe-partout
  ctx.strokeStyle = 'rgba(30, 28, 25, 0.09)';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  ctx.fillStyle = accentColor;
  ctx.fillRect(58, 56, 48, 6);

  ctx.fillStyle = accentColor;
  ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(`${exhibit.number}  ·  ${exhibit.category.toUpperCase()}`, 122, 67);

  const artX = 58;
  const artY = 100;
  const artW = w - 116;
  const artH = 385;

  drawEditorialArtwork(ctx, exhibit.artworkPattern || 'editorial', artX, artY, artW, artH, accentColor);

  // Subtile ombre intérieure de découpe du passe-partout autour du visuel
  ctx.strokeStyle = 'rgba(30, 26, 22, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(artX, artY, artW, artH);

  ctx.fillStyle = '#1D1C1A';
  ctx.font = '500 44px Georgia, "Times New Roman", serif';
  wrapCanvasText(ctx, exhibit.title, 58, 550, w - 116, 48, 2);

  ctx.fillStyle = '#6A645B';
  ctx.font = '400 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  wrapCanvasText(ctx, exhibit.subtitle || '', 58, 618, w - 116, 32, 2);

  ctx.fillStyle = hexToRgba(accentColor, 0.88);
  ctx.font = '600 18px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('EXAMINER LA FICHE →', w - 58, h - 44);
  ctx.textAlign = 'left';

  const texture = finalizeTexture(canvas, { srgb: true });

  if (exhibit.imageUrl) {
    textureLoader.load(
      exhibit.imageUrl,
      (imgTex) => {
        const img = imgTex.image;
        if (!img) return;
        ctx.save();
        ctx.beginPath();
        ctx.rect(artX, artY, artW, artH);
        ctx.clip();
        ctx.fillStyle = '#F2EFE9';
        ctx.fillRect(artX, artY, artW, artH);

        const scale = Math.max(artW / img.width, artH / img.height);
        const dw = img.width * scale;
        const dh = img.height * scale;
        ctx.drawImage(img, artX + (artW - dw) / 2, artY + (artH - dh) / 2, dw, dh);
        ctx.restore();
        texture.needsUpdate = true;
      },
      undefined,
      () => {}
    );
  }

  return texture;
}
