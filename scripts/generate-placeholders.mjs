/**
 * Gera placeholders SVG locais para todas as imagens do manifesto.
 *
 * Uso: node scripts/generate-placeholders.mjs
 *
 * Os SVGs são placeholders honestos (gradiente botânico + descrição).
 * Para usar fotos reais, substitua os arquivos em public/images/ mantendo
 * os mesmos nomes — ou ajuste src/data/images.json.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const images = JSON.parse(
  readFileSync(join(root, 'src/data/images.json'), 'utf8'),
);
const outDir = join(root, 'public/images');
mkdirSync(outDir, { recursive: true });

const PALETTES = [
  ['#E3EBDC', '#FAF7EF'],
  ['#E8B8D0', '#FAF7EF'],
  ['#D8DFD2', '#E3EBDC'],
];

function svg(image, i) {
  const [a, b] = PALETTES[i % PALETTES.length];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480" role="img" aria-label="${image.alt}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="1" stop-color="${b}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="480" fill="url(#bg)"/>
  <g transform="translate(320 220)">
    <path d="M0 120 C-6 60 -6 20 0 -30" stroke="#254D32" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M0 90 C-40 80 -70 95 -85 120 C-55 125 -20 118 0 100 Z" fill="#729267"/>
    <path d="M0 90 C40 80 70 95 85 120 C55 125 20 118 0 100 Z" fill="#729267"/>
    <g fill="#B54883">
      <ellipse cx="0" cy="-58" rx="22" ry="30"/>
      <ellipse cx="-34" cy="-40" rx="26" ry="20" transform="rotate(-30 -34 -40)"/>
      <ellipse cx="34" cy="-40" rx="26" ry="20" transform="rotate(30 34 -40)"/>
      <ellipse cx="-20" cy="-14" rx="20" ry="16" transform="rotate(15 -20 -14)"/>
      <ellipse cx="20" cy="-14" rx="20" ry="16" transform="rotate(-15 20 -14)"/>
    </g>
    <ellipse cx="0" cy="-30" rx="13" ry="15" fill="#E8B8D0"/>
    <circle cx="0" cy="-30" r="5" fill="#254D32"/>
    <circle cx="70" cy="-80" r="9" fill="#E8B8D0"/>
    <circle cx="92" cy="-62" r="7" fill="#E8B8D0"/>
  </g>
  <rect x="0" y="420" width="640" height="60" fill="#254D32" opacity="0.85"/>
  <text x="320" y="447" text-anchor="middle" font-family="Georgia, serif" font-size="19" fill="#FAF7EF">${image.alt}</text>
  <text x="320" y="469" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" fill="#E8B8D0">placeholder — substituir por foto real</text>
</svg>`;
}

let count = 0;
for (const [i, image] of images.entries()) {
  if (!image.file.endsWith('.svg')) continue;
  writeFileSync(join(outDir, image.file), svg(image, i));
  count += 1;
}

console.log(`Gerados ${count} placeholders em public/images/`);
