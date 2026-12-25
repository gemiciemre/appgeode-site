// Makes the 1200 × 630 share images in public/share from the app data. Needs Google Chrome.
// Run: npm run share
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { apps } from '../src/data/apps/index.ts';

const root = resolve(import.meta.dirname, '..');
const pub = `file://${root}/public`;
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const page = (vars, css, body) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:R;font-weight:400 600;src:url(${pub}/fonts/rethink-sans-latin.woff2)}
*{box-sizing:border-box;margin:0;font-weight:500}body{width:1200px;height:630px;overflow:hidden;position:relative;font:500 30px/1.3 R;${vars}}
h1{letter-spacing:-.045em;line-height:1.02;text-wrap:balance}h1 b{font-weight:500}${css}</style>${body}`;

const studio = page('color:#12172A;background:#E3D6C1', `
.bg{position:absolute;height:760px;left:50%;top:-40px;transform:translateX(-36%)}
.t{position:absolute;left:56px;bottom:50px}h1{font-size:76px;max-width:6.2em}.l{position:absolute;left:56px;top:48px;height:46px}`,
`<img class="bg" src="${pub}/img/day-2540.webp"><img class="l" src="${pub}/img/logo-light.svg"><div class="t"><h1>A one-person app studio.</h1></div>`);

const place = {
  inventally: 'height:606px;right:14px;top:50%;transform:translateY(-50%)',
  sprig: 'width:800px;right:-110px;top:50%;transform:translateY(-50%)',
  wrenstitch: 'width:690px;right:-40px;top:50%;transform:translateY(-50%)',
};
const appPage = (a) => page(Object.entries(a.theme).map(([k, v]) => `${k}:${v}`).join(';') + ';color:var(--hf);background:var(--hs)', `
.w{position:absolute;inset:0;background:var(--hb)}.i{position:absolute;${place[a.slug] ?? 'width:680px;right:-20px;top:50%;transform:translateY(-50%)'}}
.n{position:absolute;left:56px;top:50px;display:flex;gap:18px;align-items:center;font-size:38px;letter-spacing:-.02em}.n img{width:68px;border-radius:16px}
.t{position:absolute;left:56px;bottom:52px;width:${a.slug === 'wrenstitch' ? 500 : 480}px}h1{font-size:72px}.t p{margin-top:22px;font-size:26px;color:var(--hm)}`,
`<div class="w"></div><img class="i" src="${pub}/img/${a.hero.image}.webp"><div class="n"><img src="${pub}/img/${a.icon}.webp">${a.name}</div><div class="t"><h1>${a.hero.heading}</h1><p>For ${a.devices.join(' and ')}</p></div>`);

const dir = mkdtempSync(join(tmpdir(), 'share-'));
const port = 9300 + (process.pid % 500);
const proc = spawn(chrome, ['--headless', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${dir}/chrome`, `--remote-debugging-port=${port}`, 'about:blank'], { stdio: 'ignore' });
let target;
for (let i = 0; i < 100 && !target; i++) {
  await wait(150);
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch {}
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = {};
ws.onmessage = (m) => { const d = JSON.parse(m.data); pending[d.id]?.(d.result); };
const send = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
await send('Page.enable');
for (const [name, html] of [['appgeode', studio], ...apps.map((a) => [a.slug, appPage(a)])]) {
  writeFileSync(`${dir}/${name}.html`, html);
  await send('Page.navigate', { url: `file://${dir}/${name}.html` });
  await wait(900);
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
  writeFileSync(`${root}/public/share/${name}.jpg`, Buffer.from(shot.data, 'base64'));
  console.log(`public/share/${name}.jpg`);
}
ws.close();
proc.kill();
await wait(400);
rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
