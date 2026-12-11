#!/usr/bin/env node
/**
 * Renders the sample SVG artwork in public/images to 1200×630 raster files,
 * because most social networks don't accept SVG for og:image:
 *
 *   cover-*.svg    -> cover-*.jpg   (used as post cover images)
 *   og-default.svg -> og-default.png (fallback social card)
 *
 * Only needed if you edit those SVGs. Images you upload through Outstatic are used as-is.
 *
 *   npm run images
 */
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const dir = fileURLToPath(new URL('../public/images/', import.meta.url));
const sources = readdirSync(dir).filter((file) => /^(cover-.+|og-default)\.svg$/.test(file));

for (const file of sources) {
  const input = join(dir, file);
  const asPng = file === 'og-default.svg';
  const output = input.replace(/\.svg$/, asPng ? '.png' : '.jpg');
  // Render at 2× and downscale for smoother edges.
  const image = sharp(input, { density: 144 }).resize(1200, 630);
  const { size } = await (asPng
    ? image.png({ compressionLevel: 9, adaptiveFiltering: true })
    : image.jpeg({ quality: 82, mozjpeg: true })
  ).toFile(output);
  console.log(`${file} -> ${output.slice(dir.length)} (${Math.round(size / 1024)} KB)`);
}
