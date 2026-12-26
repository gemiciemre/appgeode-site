/* The stone on the About page. The scroll position drives one film of 125 frames, drawn with WebGL 2.
   Between two frames every point moves along its own path (flow.webp), so single frames never show.
   Lengths are in film units: a frame is 1280 by 720. */
(() => {
const box = document.querySelector('[data-geode]');
if (!box || matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData) return;
const canvas = box.querySelector('canvas'), say = box.querySelector('.say');
const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
if (!gl) return;

// How far the film has moved at each frame, 0 to 9999. It spreads the motion evenly over the scroll.
const PACE = [0,28,56,86,118,154,192,231,269,307,344,381,417,454,492,533,579,629,684,741,797,849,895,934,969,1001,1035,1073,1118,1170,1230,1297,1369,1445,1525,1607,1690,1775,1860,1945,2031,2118,2207,2298,2390,2485,2581,2678,2778,2880,2985,3097,3216,3280,3348,3419,3494,3571,3650,3733,3819,3908,4001,4099,4202,4309,4420,4537,4658,4783,4915,5053,5198,5350,5509,5673,5840,6009,6177,6343,6505,6661,6812,6955,7088,7213,7327,7431,7527,7617,7702,7783,7861,7937,8011,8086,8161,8238,8316,8394,8472,8549,8625,8699,8772,8844,8915,8985,9053,9118,9181,9241,9300,9358,9417,9477,9538,9600,9662,9723,9783,9840,9895,9948,9999];
const N = PACE.length, phone = Math.min(innerWidth, innerHeight) < 600, touch = matchMedia('(hover:none)').matches;
const dir = '/img/geode/', kind = phone ? 'tall' : 'wide', KEEP = phone ? 26 : 22;
const part = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const ease = (a, b, x) => { x = part(a, b, x); return x * x * (3 - 2 * x); };

const VERT = `#version 300 es
in vec2 p;out vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0,1);}`;
const FRAG = `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D A,B,T,D;uniform vec4 cam;uniform vec2 cell;uniform float f,ta,dim,alt,up;
const vec2 S=vec2(1280.,720.);const vec3 BG=vec3(239.,231.,214.)/255.;
vec3 k(sampler2D t,vec2 q,float l){if(l>0.)return textureLod(t,q,l).rgb;vec2 s=vec2(textureSize(t,0)),p=q*s,i=floor(p-.5)+.5,f=p-i,a=f*(-.5+f*(1.-.5*f)),b=1.+f*f*(-2.5+1.5*f),c=f*(.5+f*(2.-1.5*f)),d=f*f*(-.5+.5*f),e=b+c,w=(i+c/e)/s,x=(i-1.)/s,y=(i+2.)/s;
vec4 r=vec4(textureLod(t,vec2(w.x,x.y),0.).rgb,1.)*e.x*a.y+vec4(textureLod(t,vec2(x.x,w.y),0.).rgb,1.)*a.x*e.y+vec4(textureLod(t,w,0.).rgb,1.)*e.x*e.y+vec4(textureLod(t,vec2(y.x,w.y),0.).rgb,1.)*d.x*e.y+vec4(textureLod(t,vec2(w.x,y.y),0.).rgb,1.)*e.x*d.y;return r.rgb/r.a;}
float n(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 X=cam.xy+(u-.5)*cam.zw,Y=X;float l=0.;
if(X.y<0.)Y.y=70.*(1.-exp(X.y/70.));if(up>0.)l=min(6.,max(0.,120.-X.y)/22.);if(X.y>720.){float e=X.y-720.;Y.y=720.-26.*(1.-exp(-e/26.));l=min(6.5,e/4.);}
vec2 d=vec2(0.);if(f>0.){vec2 z=vec2(textureSize(D,0)),q=clamp(Y/8.,vec2(.5),vec2(159.5,89.5))+cell;d=(vec2(texture(D,q/z).r,texture(D,(q+vec2(160.,0.))/z).r)*255.-128.)/127.*18.0;}
vec3 v=k(A,(Y-f*d)/S,l);if(f>0.)v=mix(v,k(B,(Y+(1.-f)*d)/S,l),smoothstep(.3,.7,f));
vec2 q=(X-vec2(269.5,129.6))/vec2(660.,500.);vec2 e=smoothstep(vec2(0.),vec2(.09),q)*smoothstep(vec2(0.),vec2(.09),1.-q);float m=ta*e.x*e.y;vec3 tt=texture(T,q).rgb;v=mix(v,tt,m);
v=mix(v,vec3(228.,218.,200.)/255.,smoothstep(674.,738.,X.y));v=mix(v,BG,smoothstep(700.,960.,X.y));v=mix(v,BG,up*(1.-smoothstep(-300.,150.,X.y)));
v=mix(v,BG,alt*smoothstep(.74,.985,u.y));
v=mix(v,vec3(18.,20.,30.)/255.,dim);v+=(n(gl_FragCoord.xy)+n(gl_FragCoord.xy+7.3)-1.)/255.;o=vec4(v,1.);}`;
const prog = gl.createProgram();
for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
}
gl.linkProgram(prog);
if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
gl.useProgram(prog);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const at = gl.getAttribLocation(prog, 'p');
gl.enableVertexAttribArray(at);
gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
const U = {};
for (const n of ['A', 'B', 'T', 'D', 'cam', 'cell', 'f', 'ta', 'dim', 'alt', 'up']) U[n] = gl.getUniformLocation(prog, n);
['A', 'B', 'T', 'D'].forEach((n, i) => gl.uniform1i(U[n], i));

box.classList.add('live');
let lost = false;
canvas.addEventListener('webglcontextlost', () => { lost = true; say.style.opacity = ''; box.classList.remove('live'); });

let W = 0, H = 0, goal = 0, v = 0, speed = 0, running = false, last = 0, loaded = false, forward = true, close, flow, busy = 0;
const files = {}, tex = {}, ready = [];

const upload = (bitmap, mip, q = gl.createTexture()) => {
  gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, q);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
  if (mip) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  bitmap.close();
  return q;
};
const decode = (blob) => createImageBitmap(blob, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }).catch(() => createImageBitmap(blob));

// Scroll progress to a place in the film, with a fraction between two frames
const frameAt = (v) => {
  const e = part(.44, .95, v), u = (e * e * (3 - 2 * e) * .6 + e * .4) * 9999;
  if (u >= 9999) return N - 1;
  let a = 0, b = N - 1;
  while (b - a > 1) { const m = a + b >> 1; if (PACE[m] <= u) a = m; else b = m; }
  return a + (u - PACE[a]) / (PACE[b] - PACE[a]);
};

// Decode the frames that come next off the main thread, and hand at most two to the graphics card per screen frame
const feed = (x, rate) => {
  for (let i = 0; i < 2 && ready.length; i++) {
    const [k, bitmap] = ready.shift(), held = Object.keys(tex).filter((j) => tex[j].q);
    let q;
    if (held.length >= KEEP) {
      const far = held.reduce((a, b) => Math.abs(b - x) > Math.abs(a - x) ? b : a);
      q = tex[far].q; delete tex[far];
    }
    tex[k] = { q: upload(bitmap, true, q) };
  }
  const now = Math.floor(x), next = Math.floor(x + rate * .09), want = [now, now + 1];
  for (let i = 0; i < 10; i++) {
    want.push(next + (forward ? i : 1 - i));
    if (i < 4) want.push(next + (forward ? -i : 1 + i));
  }
  for (const k of want) {
    if (busy > 5) break;
    if (k < 0 || k >= N || tex[k] || !files[k]) continue;
    busy++; tex[k] = {};
    decode(files[k]).then((b) => { busy--; ready.push([k, b]); wake(); }, () => { busy--; delete tex[k]; });
  }
};

const bind = (unit, q) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, q); };
const draw = () => {
  // The camera pulls back from the crust until both halves fit
  const r = W / H, tall = r < 1.35, z0 = part(.2, tall ? .84 : .9, v), z = z0 * z0 * (3 - 2 * z0) * .8 + z0 * .2;
  const from = Math.min(372, 470 * r), to = tall ? 1130 : Math.max(1090, Math.min(1270, 714 * r));
  const w = from * Math.pow(to / from, z), h = w / r, m = ease(.2, 1, z), x0 = tall ? 600 : 592;
  let cx = x0 + ((tall || to < 1200 ? 624 : 645) - x0) * m, cy = 390 + ((tall ? 388 + .07 * h * m : 361) - 390) * m;
  cx = Math.min(1280 - w / 2, Math.max(w / 2, cx));
  if (h <= 720) cy = Math.min(720 - h / 2, Math.max(h / 2, cy));

  const x = frameAt(v);
  feed(x, speed * N * 1.6);
  let k = Math.min(N - 2, Math.floor(x)), f = x - k;
  if (f > .999) { k++; f = 0; }
  let a = tex[k]?.q, b = f > 0 && flow ? tex[k + 1]?.q : 0;
  if (!a || f > 0 && !b) { // not there yet: the nearest frame that is
    let best = 1e9;
    f = 0; a = b = 0;
    for (const j in tex) if (tex[j].q && Math.abs(j - x) < best) { best = Math.abs(j - x); a = tex[j].q; k = +j; }
  }
  if (!a || !close) return;
  bind(0, a); bind(1, b || a); bind(2, close); bind(3, flow || a);
  gl.viewport(0, 0, W, H);
  gl.uniform4f(U.cam, cx, cy, w, h);
  gl.uniform2f(U.cell, k % 10 * 320, Math.floor(k / 10) * 90);
  gl.uniform1f(U.f, f);
  gl.uniform1f(U.ta, 1 - ease(.34, .47, v));
  gl.uniform1f(U.dim, .56 * (1 - ease(.36, .62, v)));
  gl.uniform1f(U.up, tall ? 1 : 0);
  gl.uniform1f(U.alt, ease(.66, .95, v));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  say.style.opacity = 1 - ease(.36, .48, v);
};

// One critically damped spring follows the scroll closely and rounds off the clicks of a mouse wheel
const step = (now) => {
  if (lost) return;
  const dt = Math.min(.05, (now - last) / 1000 || .016), k = touch ? 26 : 10, e = Math.exp(-k * dt), d = v - goal, j = (speed + k * d) * dt;
  last = now;
  v = goal + (d + j) * e;
  speed = (speed - k * j) * e;
  if (Math.abs(v - goal) < 5e-5 && Math.abs(speed) < 5e-4) { v = goal; speed = 0; }
  draw();
  if (v !== goal || ready.length || busy) requestAnimationFrame(step); else { running = false; last = 0; }
};
const wake = () => { if (!running && !lost) { running = true; requestAnimationFrame(step); } };

// 0: the section enters from below. 1: its end reaches the bottom of the screen.
const track = () => {
  const r = box.getBoundingClientRect(), h = innerHeight, p = Math.min(1, Math.max(0, (h - r.top) / r.height));
  if (p !== goal) forward = p > goal;
  goal = p;
  if (r.top < h * 1.2 && r.bottom > -h * .2) wake(); else if (!running) { v = goal; speed = 0; }
};
const resize = () => {
  const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2.5), s = Math.min(1, 2560 / (r.width * d));
  const w = Math.round(r.width * d * s), h = Math.round(r.height * d * s);
  if (lost || !w || !h) return;
  if (w !== W || h !== H) { W = canvas.width = w; H = canvas.height = h; }
  track();
  if (loaded) draw();
};

const get = (name) => fetch(dir + name).then((r) => r.ok ? r.blob() : Promise.reject());
const load = async () => {
  loaded = true;
  get(`close-${kind}.webp`).then(decode).then((b) => { close = upload(b, true); wake(); }).catch(() => {});
  get('flow.webp').then(decode).then((b) => { flow = upload(b, false); wake(); }).catch(() => {});
  const order = []; // every 16th frame first, then the gaps, so the film works early
  for (const gap of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += gap) if (!order.includes(i)) order.push(i);
  await Promise.all([1, 2, 3, 4, 5, 6].map(async () => {
    while (order.length) {
      const i = order.shift();
      try { files[i] = await get(`${kind}/${String(i).padStart(3, '0')}.webp`); wake(); } catch {}
    }
  }));
};
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); load(); } }, { rootMargin: '200% 0px' }).observe(box);
addEventListener('scroll', track, { passive: true });
addEventListener('resize', resize);
resize();
})();
