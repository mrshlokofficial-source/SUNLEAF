import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dirs = [
  'public/images/studio-webp',
  'public/images/transparent-cutouts',
  'public/images/thumbs',
];
for (const d of dirs) {
  fs.mkdirSync(path.join(root, d), { recursive: true });
}

const palettes = {
  spices: { primary: '#D6312B', accent: '#F6C945', dark: '#6F1410', tint: '#FFF5EB', vessel: 'pouch' },
  'spray-dried-powders': { primary: '#E87A24', accent: '#F6C945', dark: '#7C3608', tint: '#FFF8EC', vessel: 'pouch' },
  'jams-spreads': { primary: '#B83254', accent: '#F8D481', dark: '#5B1325', tint: '#FDF2F4', vessel: 'jar' },
  honey: { primary: '#C98A14', accent: '#FCE07B', dark: '#6B4405', tint: '#FFFBEB', vessel: 'jar' },
  'edible-oils': { primary: '#2F7D44', accent: '#F6C945', dark: '#0F4A2A', tint: '#F3FAF4', vessel: 'bottle' },
  'roasted-makhana': { primary: '#1F6B34', accent: '#F6C945', dark: '#0F4A2A', tint: '#F5FBF4', vessel: 'pouch' },
  'tea-coffee': { primary: '#5A3A22', accent: '#E4B14F', dark: '#301C0E', tint: '#FAF5EF', vessel: 'pouch' },
};

const items = [
  ['kashmiri-red-chilli-powder', 'Kashmiri Red Chilli', '100 g', 'spices', '#D6312B'],
  ['salem-turmeric-powder', 'Salem Turmeric', '100 g', 'spices', '#D98A00'],
  ['coriander-powder', 'Coriander Powder', '100 g', 'spices', '#2C7A42'],
  ['unjha-cumin-powder', 'Unjha Cumin', '100 g', 'spices', '#8C5B2B'],
  ['royal-garam-masala', 'Royal Garam Masala', '100 g', 'spices', '#6E3224'],
  ['spray-dried-alphonso-mango-powder', 'Alphonso Mango', '100 g', 'spray-dried-powders', '#E88B14'],
  ['spray-dried-tomato-powder', 'Spray-Dried Tomato', '100 g', 'spray-dried-powders', '#D63B2F'],
  ['spray-dried-spinach-powder', 'Spinach Powder', '100 g', 'spray-dried-powders', '#20723A'],
  ['kesar-mango-fruit-jam', 'Kesar Mango Jam', '250 g', 'jams-spreads', '#E07A12'],
  ['mixed-fruit-orchard-jam', 'Mixed Fruit Jam', '250 g', 'jams-spreads', '#B83254'],
  ['wild-forest-multiflora-honey', 'Wild Forest Honey', '250 g', 'honey', '#C98212'],
  ['kashmiri-acacia-white-honey', 'Acacia Honey', '250 g', 'honey', '#D8A228'],
  ['wood-pressed-groundnut-oil', 'Groundnut Oil', '1 L', 'edible-oils', '#C48A1E'],
  ['cold-pressed-mustard-oil', 'Mustard Oil', '1 L', 'edible-oils', '#9B6F12'],
  ['pink-salt-roasted-makhana', 'Pink Salt Makhana', '70 g', 'roasted-makhana', '#C95A6B'],
  ['peri-peri-spiced-makhana', 'Peri Peri Makhana', '70 g', 'roasted-makhana', '#D6312B'],
  ['royal-elaichi-masala-chai', 'Elaichi Masala Chai', '250 g', 'tea-coffee', '#1F6B34'],
  ['strong-assam-ctc-tea', 'Assam CTC Tea', '250 g', 'tea-coffee', '#5A3A22'],
];

function buildSvg({ title, weight, category, color, mode }) {
  const pal = palettes[category] || palettes.spices;
  const bg = mode === 'cutout' ? 'none' : '#FFFFFF';
  const showShadow = mode === 'cutout' ? 'opacity="0.22"' : 'opacity="0.10"';
  const w = mode === 'thumb' ? 240 : 480;
  const h = mode === 'thumb' ? 280 : 560;

  let shape = '';
  if (pal.vessel === 'jar') {
    shape = `
      <ellipse cx="240" cy="495" rx="115" ry="18" fill="#2B2A25" ${showShadow}/>
      <rect x="135" y="128" width="210" height="360" rx="44" fill="#FBF6E9" stroke="#E5DEC9" stroke-width="4"/>
      <rect x="148" y="140" width="184" height="335" rx="34" fill="${color}" fill-opacity="0.88"/>
      <rect x="155" y="86" width="170" height="46" rx="12" fill="#0F4A2A"/>
      <rect x="165" y="92" width="150" height="10" rx="5" fill="#F6C945" fill-opacity="0.65"/>
      <rect x="144" y="210" width="192" height="180" rx="18" fill="#FBF6E9" stroke="#F6C945" stroke-width="3"/>
    `;
  } else if (pal.vessel === 'bottle') {
    shape = `
      <ellipse cx="240" cy="500" rx="86" ry="16" fill="#2B2A25" ${showShadow}/>
      <path d="M206 78 H274 V134 L318 196 V474 C318 488 306 496 290 496 H190 C174 496 162 488 162 474 V196 L206 134 Z" fill="${color}" fill-opacity="0.82" stroke="#D9C79E" stroke-width="4"/>
      <rect x="200" y="54" width="80" height="32" rx="8" fill="#0F4A2A"/>
      <rect x="172" y="220" width="136" height="175" rx="16" fill="#FBF6E9" stroke="#F6C945" stroke-width="3"/>
    `;
  } else {
    shape = `
      <ellipse cx="240" cy="500" rx="122" ry="18" fill="#2B2A25" ${showShadow}/>
      <path d="M116 92 C116 74 130 62 148 62 H332 C350 62 364 74 364 92 L378 468 C379 484 366 496 350 496 H130 C114 496 101 484 102 468 Z" fill="url(#pouchGrad)" stroke="#E3D9BD" stroke-width="3"/>
      <line x1="126" y1="102" x2="354" y2="102" stroke="#F6C945" stroke-width="3" stroke-dasharray="6 4" opacity="0.7"/>
      <path d="M120 140 Q240 112 360 140 L368 424 Q240 452 112 424 Z" fill="#FBF6E9" fill-opacity="0.96"/>
      <circle cx="240" cy="212" r="48" fill="${color}" fill-opacity="0.14"/>
      <path d="M240 176 C252 192 260 208 240 226 C220 208 228 192 240 176 Z" fill="#1F6B34"/>
      <circle cx="240" cy="192" r="10" fill="#F6C945"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 480 560" fill="none">
  <defs>
    <linearGradient id="pouchGrad" x1="110" y1="62" x2="370" y2="496" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${color}"/>
      <stop offset="100%" stop-color="${pal.dark}"/>
    </linearGradient>
  </defs>
  ${bg !== 'none' ? `<rect width="480" height="560" rx="24" fill="${bg}"/>` : ''}
  ${shape}
  <text x="240" y="258" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" letter-spacing="2.2" fill="#0F4A2A">SUNLEAF SPICES</text>
  <text x="240" y="294" text-anchor="middle" font-family="Georgia, serif" font-size="23" font-weight="700" fill="#2B2A25">${title}</text>
  <text x="240" y="324" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="500" fill="#6E6A5E">Be Delicious Every Moment</text>
  <rect x="196" y="346" width="88" height="28" rx="14" fill="#0F4A2A"/>
  <text x="240" y="365" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="600" fill="#FBF6E9">${weight}</text>
</svg>`;
}

for (const [slug, title, weight, category, color] of items) {
  fs.writeFileSync(
    path.join(root, 'public/images/studio-webp', `${slug}.svg`),
    buildSvg({ title, weight, category, color, mode: 'studio' })
  );
  fs.writeFileSync(
    path.join(root, 'public/images/transparent-cutouts', `${slug}.svg`),
    buildSvg({ title, weight, category, color, mode: 'cutout' })
  );
  fs.writeFileSync(
    path.join(root, 'public/images/thumbs', `${slug}.svg`),
    buildSvg({ title, weight, category, color, mode: 'thumb' })
  );
}
console.log(`Generated ${items.length * 3} product SVG assets.`);
