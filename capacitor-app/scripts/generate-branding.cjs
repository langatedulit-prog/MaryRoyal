const sharp = require('sharp');
const path = require('node:path');
const fs = require('node:fs/promises');
const root = path.join(__dirname, '..');
const res = path.join(root, 'android/app/src/main/res');
async function main() {
  const { data, info } = await sharp(path.join(root, 'assets/mary-royal-logo.png'))
    .removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let left = info.width, top = info.height, right = 0, bottom = 0;
  const rgba = Buffer.alloc(info.width * info.height * 4);
  for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * info.channels;
    const j = (y * info.width + x) * 4;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const blue = b - Math.min(r, g);
    rgba[j] = r; rgba[j + 1] = g; rgba[j + 2] = b;
    rgba[j + 3] = blue < 12 ? 0 : 255;
    if (blue > 35) { left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y); }
  }
  if (right <= left) throw new Error('School logo could not be located.');
  const crest = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract({ left, top, width: right - left + 1, height: bottom - top + 1 }).png().toBuffer();
  async function centered(size, width, background, file) {
    const mark = await sharp(crest).resize({ width }).png().toBuffer();
    const m = await sharp(mark).metadata();
    await fs.mkdir(path.dirname(file), { recursive: true });
    await sharp({ create: { width: size, height: size, channels: 4, background } })
      .composite([{ input: mark, left: Math.floor((size - m.width) / 2), top: Math.floor((size - m.height) / 2) }])
      .png().toFile(file);
  }
  const clear = { r: 0, g: 0, b: 0, alpha: 0 };
  for (const [density, size] of [['mdpi',48],['hdpi',72],['xhdpi',96],['xxhdpi',144],['xxxhdpi',192]]) {
    const dir = path.join(res, 'mipmap-' + density);
    await centered(size, Math.round(size * .78), '#ffffff', path.join(dir, 'ic_launcher.png'));
    await centered(size, Math.round(size * .78), '#ffffff', path.join(dir, 'ic_launcher_round.png'));
    await centered(Math.round(108 * size / 48), Math.round(62 * size / 48), clear, path.join(dir, 'ic_launcher_foreground.png'));
  }
  await centered(1152, 660, clear, path.join(res, 'drawable-nodpi/mrs_splash_logo.png'));
  await centered(512, 420, clear, path.join(res, 'drawable-nodpi/mrs_crest.png'));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
