import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const source = 'www/logo.png';
const sizes = [192, 512];
for (const size of sizes) {
  await sharp(source)
    .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toFile(`www/icon-${size}.png`);
}
const manifest = JSON.parse(await readFile('www/manifest.json', 'utf8'));
manifest.icons = sizes.map(size => ({
  src: `./icon-${size}.png`,
  sizes: `${size}x${size}`,
  type: 'image/png',
  purpose: 'any'
}));
await writeFile('www/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('Generated 192px and 512px PWA icons and updated manifest.');
