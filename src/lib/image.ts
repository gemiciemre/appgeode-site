import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map<string, { width: number; height: number }>();

/** Reads the pixel size of public/img/<name>.webp, so every image reserves its space. */
export function size(name: string) {
  const hit = cache.get(name);
  if (hit) return hit;
  const b = readFileSync(join(process.cwd(), 'public/img', `${name}.webp`));
  const kind = b.toString('latin1', 12, 16);
  let width = 0;
  let height = 0;
  if (kind === 'VP8X') {
    width = b.readUIntLE(24, 3) + 1;
    height = b.readUIntLE(27, 3) + 1;
  } else if (kind === 'VP8L') {
    const bits = b.readUInt32LE(21);
    width = (bits & 0x3fff) + 1;
    height = ((bits >> 14) & 0x3fff) + 1;
  } else {
    width = b.readUInt16LE(26) & 0x3fff;
    height = b.readUInt16LE(28) & 0x3fff;
  }
  cache.set(name, { width, height });
  return { width, height };
}

const has = (file: string) => existsSync(join(process.cwd(), 'public/img', file));

/** A smaller copy for phones, when public/img holds <name>-s.webp. */
export function phoneCopy(name: string) {
  return has(`${name}-s.webp`) ? `/img/${name}-s.webp ${size(`${name}-s`).width}w, /img/${name}.webp ${size(name).width}w` : undefined;
}

/** The AVIF versions of a landscape picture, smallest first; `width` is the largest file. */
export function avifSet(name: string, width: number) {
  const middle = has(`${name}-3200.avif`) ? `/img/${name}-3200.avif 3200w, ` : '';
  return `/img/${name}-1600.avif 1600w, ${middle}/img/${name}.avif ${width}w`;
}

/** The AVIF versions of the upright crop for phones. */
export function avifPhone(name: string) {
  return has(`${name}-1700.avif`) ? `/img/${name}-900.avif 1170w, /img/${name}-1700.avif 1700w` : `/img/${name}-900.avif`;
}
