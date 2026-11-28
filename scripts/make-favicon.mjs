import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

const svg = `
<svg width="128" height="128" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg">
  <rect width="128" height="128" rx="28" fill="#059669"/>
  <text x="64" y="86" font-family="Arial, sans-serif" font-size="68" font-weight="700" fill="#FDFBF7" text-anchor="middle">A</text>
</svg>`;

await sharp(Buffer.from(svg)).resize(64, 64).png().toFile('public/favicon.png');
console.log('favicon written to public/favicon.png');
