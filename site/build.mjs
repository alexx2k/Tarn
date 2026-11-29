import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const site = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(site, '..');
const dist = path.join(site, 'dist');
const assets = path.join(dist, 'assets');

await rm(dist, { recursive: true, force: true });
await mkdir(assets, { recursive: true });

const files = [
  ['site/index.html', 'index.html'],
  ['site/styles.css', 'styles.css'],
  ['site/tokens.css', 'tokens.css'],
  ['design/tarn/symbol.svg', 'assets/tarn-mark.svg'],
  ['shared/res/drawable-nodpi/tarn_launcher_banner.png', 'assets/tarn-card.png'],
  ['site/media/living-room.webp', 'assets/living-room.webp'],
  ['site/media/home.webp', 'assets/home.webp'],
  ['site/media/title.webp', 'assets/title.webp'],
  ['docs/sources.jpg', 'assets/sources.jpg'],
  ['docs/tracks.jpg', 'assets/tracks.jpg'],
  ['docs/picker.jpg', 'assets/profiles.jpg'],
  ['shared/assets/fonts/inter.ttf', 'assets/inter.ttf'],
  ['shared/assets/fonts/instrument_serif.ttf', 'assets/instrument-serif.ttf'],
  ['shared/assets/fonts/INTER_LICENSE.txt', 'assets/INTER_LICENSE.txt'],
  ['shared/assets/fonts/INSTRUMENT_SERIF_LICENSE.txt', 'assets/INSTRUMENT_SERIF_LICENSE.txt'],
];

for (const [source, target] of files) {
  await cp(path.join(root, source), path.join(dist, target));
}

console.log(`Built ${dist}`);
