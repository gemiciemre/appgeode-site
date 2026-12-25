import type { App } from '../types.ts';
import inventally from './inventally.ts';
import sprig from './sprig.ts';
import wrenstitch from './wrenstitch.ts';

/** The order here is the order on the site. */
export const apps: App[] = [inventally, sprig, wrenstitch];

export const storeUrl = (app: App) => `https://apps.apple.com/app/id${app.storeId}`;

const words = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
export const countWord = words[apps.length] ?? String(apps.length);

export const joinNames = (names: string[]) =>
  names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
