'use strict';
/**
 * Generates the PWA image assets for the v2 frontend from one vector definition:
 *   public/v2/img/icon-192.png, icon-512.png, icon-maskable-512.png,
 *   apple-touch-icon.png (180), favicon-32.png
 * Uses sharp (already a project dependency). No external images or fonts.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const outDir = path.resolve(__dirname, '..', '..', 'public', 'v2', 'img');
fs.mkdirSync(outDir, { recursive: true });

function vector({ maskable = false } = {}) {
  const pad = maskable ? 0.78 : 1; // maskable safe zone
  const size = 512;
  const inner = size * pad;
  const offset = (size - inner) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#134FD2"/>
      <stop offset="0.6" stop-color="#2563EB"/>
      <stop offset="1" stop-color="#497DEE"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="${maskable ? 0 : 112}" fill="url(#bg)"/>
  <g transform="translate(${offset} ${offset}) scale(${pad})">
    <circle cx="256" cy="256" r="196" fill="#FFFFFF" fill-opacity="0.10"/>
    <path d="M128 336V176h44l84 108 84-108h44v160h-48V246l-80 102-80-102v90z" fill="#FFFFFF"/>
    <circle cx="392" cy="132" r="30" fill="#F8C86C"/>
    <rect x="140" y="372" width="232" height="14" rx="7" fill="#F8C86C"/>
  </g>
</svg>`;
}

async function render(svg, file, size) {
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(path.join(outDir, file));
  console.log('wrote', file, size);
}

(async () => {
  await render(vector(), 'icon-192.png', 192);
  await render(vector(), 'icon-512.png', 512);
  await render(vector({ maskable: true }), 'icon-maskable-512.png', 512);
  await render(vector(), 'apple-touch-icon.png', 180);
  await render(vector(), 'favicon-32.png', 32);
})().catch(error => { console.error(error); process.exit(1); });
