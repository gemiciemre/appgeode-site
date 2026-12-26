/* Encodes the Wrenstitch artwork from the working folder into public/img.
   node tools/wren-images.mjs <folder with the renders and the doubled photos> */
import sharp from 'sharp';
import { join } from 'node:path';

const art = process.argv[2];
const out = (n) => join('public/img', n);
const a = (n) => join(art, n);
const webp = (src, name, width, quality, more = {}) => sharp(a(src)).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6, ...more }).toFile(out(`${name}.webp`));
const avif = (src, name, width, quality) => sharp(a(src)).resize({ width, withoutEnlargement: true }).avif({ quality, effort: 6 }).toFile(out(`${name}.avif`));

await Promise.all([
  // the first picture: AVIF in three sizes, WebP for older browsers
  avif('ry/n-masa.png', 'wre-table', 4200, 46),
  avif('ry/n-masa.png', 'wre-table-3200', 3200, 50),
  avif('ry/n-masa.png', 'wre-table-1600', 1600, 56),
  webp('ry/n-masa.png', 'wre-table', 2400, 62),
  avif('ry/n-masam.png', 'wre-table-900', 1170, 42),
  avif('ry/n-masam.png', 'wre-table-1700', 1700, 40),
  webp('ry/n-masam.png', 'wre-table-900', 1080, 56),
]);
await Promise.all([
  // the app itself
  ...[1, 2, 3].map((i) => webp(`ry/e${i}.png`, `wre-p${i}`, 1200, 66)),
  webp('ry/n-kag1.png', 'wre-1', 1740, 76),
  webp('ry/n-kas4.png', 'wre-4', 1740, 58),
  webp('ry/n-kas5.png', 'wre-5', 1740, 58),
  // the stitch-along: the large one for desktop, the -900 one for phones
  ...[0, 1].flatMap((i) => [webp(`tx/d${i}.png`, `wre-d${i}`, 3840, 48), webp(`tx/d${i}.png`, `wre-d${i}-900`, 2240, 54)]),
  webp('tx/yazi.png', 'wre-first', 2400, 70, { alphaQuality: 70 }),
  webp('tx/yazim.png', 'wre-first-900', 1600, 66, { alphaQuality: 66 }),
]);
// smaller copies for phones
await Promise.all([
  webp('ry/n-kag1.png', 'wre-1-s', 1080, 74),
  webp('ry/n-kas4.png', 'wre-4-s', 1080, 56),
  webp('ry/n-kas5.png', 'wre-5-s', 1080, 56),
  webp('foto-2x/pro-hoop.png', 'wre-pro-s', 1080, 66),
  ...['blank', 'photo', 'pixel'].map((n) => webp(`foto-2x/${n}.png`, `wre-b-${n}-s`, 840, 62)),
  ...['bookmark', 'card', 'coaster', 'hoopart', 'ornament', 'sampler'].map((n) => webp(`foto-2x/${n}.png`, `wre-w-${n}-s`, 780, 58)),
]);
await Promise.all([
  ...['blank', 'photo', 'pixel'].map((n) => webp(`foto-2x/${n}.png`, `wre-b-${n}`, 1240, 64)),
  ...['bookmark', 'card', 'coaster', 'hoopart', 'ornament', 'sampler'].map((n) => webp(`foto-2x/${n}.png`, `wre-w-${n}`, 1100, 60)),
  webp('foto-2x/pro-hoop.png', 'wre-pro', 1560, 70),
]);
