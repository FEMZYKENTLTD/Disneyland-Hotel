/**
 * Responsive image pipeline.
 *
 * Source photographs are curated into src/assets/images/_*.jpg, then cropped to
 * a deliberate aspect ratio per subject and emitted as three WebP widths plus a
 * 24px inline blur placeholder. Three tiers let the browser pick a candidate
 * that matches both the layout slot and the device pixel ratio, instead of
 * shipping one oversized file to every visitor.
 *
 *   npm run images
 */
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const SRC = 'src/assets/images';
const OUT = 'src/assets/media';
fs.mkdirSync(OUT, { recursive: true });

// [source file, key, width, height, focal point]
const jobs = [
  ['_hero-evening.jpg',    'resort-evening',    1760, 990,  'centre'],
  ['_tower-sign.jpg',      'tower-signature',   1200, 1500, 'centre'],
  ['_fantasy-tower.jpg',   'fantasy-tower',     1600, 1080, 'centre'],
  ['_pool-monorail.jpg',   'monorail-slide',    1500, 1125, 'centre'],
  ['_pool-aerial.jpg',     'pool-aerial',       1400, 1050, 'centre'],
  ['_pool-overview.jpg',   'pool-overview',     1200, 1200, 'centre'],
  ['_room-headboard.jpg',  'room-castle-wall',  1500, 1125, 'centre'],
  ['_room-desk.jpg',       'room-studio-desk',  1500, 1125, 'centre'],
  ['_goofys-room.jpg',     'goofys-room',       1200, 1200, 'centre'],
  ['_dining-buffet.jpg',   'goofys-buffet',     1500, 1125, 'centre'],
  ['_dining-tiki.jpg',     'trader-sams',       1500, 1125, 'centre'],
  ['_dining-tangaroa.webp','tangaroa-terrace',  1200, 1500, 'centre'],
  ['_lounge.jpg',          'high-key-club',     1500, 938,  'centre'],
  ['_downtown.jpg',        'downtown-disney',   1500, 938,  'centre'],
  ['_castle.jpg',          'park-castle',       1500, 1000, 'centre'],
  ['_tower-adventure.jpg', 'adventure-tower',   1100, 1100, 'centre'],
  ['_night-pool.jpg',      'night-pool',        1600, 1067, 'centre'],
  ['_entrance-sign.jpg',   'entrance-sign',     1100, 1467, 'centre'],
];

// Widths expressed as a fraction of the master so every tier keeps its aspect.
const TIERS = [
  { suffix: '',    scale: 1,    quality: 78 },
  { suffix: '-md', scale: 0.68, quality: 74 },
  { suffix: '-sm', scale: 0.4,  quality: 70 },
];

const manifest = {};

for (const [src, key, width, height, focus] of jobs) {
  const input = path.join(SRC, src);
  const meta = await sharp(input).metadata();

  for (const tier of TIERS) {
    const w = Math.round(width * tier.scale);
    const h = Math.round(height * tier.scale);
    await sharp(input)
      .rotate()
      .resize({ width: w, height: h, fit: 'cover', position: focus })
      .webp({ quality: tier.quality, effort: 6, smartSubsample: true })
      .toFile(path.join(OUT, `${key}${tier.suffix}.webp`));
  }

  // Tiny inline placeholder, averaged to a single flat colour by heavy blur.
  const blur = await sharp(input)
    .rotate()
    .resize({ width: 24, height: Math.max(1, Math.round((24 * height) / width)), fit: 'cover', position: focus })
    .webp({ quality: 40, effort: 6 })
    .toBuffer();

  manifest[key] = { width, height, blur: `data:image/webp;base64,${blur.toString('base64')}` };
  const size = fs.statSync(path.join(OUT, `${key}.webp`)).size;
  console.log(
    `${key.padEnd(18)} ${`${meta.width}x${meta.height}`.padEnd(11)} -> ${width}x${height}  master ${(size / 1024) | 0}kb`,
  );
}

fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));

const total = fs
  .readdirSync(OUT)
  .filter((f) => f.endsWith('.webp'))
  .reduce((n, f) => n + fs.statSync(path.join(OUT, f)).size, 0);
console.log(`\n${Object.keys(manifest).length} subjects · ${Object.keys(TIERS).length * 3} files · ${(total / 1024 / 1024).toFixed(2)} MB total`);
