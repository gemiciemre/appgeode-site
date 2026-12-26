/* Colour runs through the change as well: the leaves dry out before the pictures swap, and turn green after it. */
/* One plant that really grows: every stage is two pictures, a body (mound, leaves, stem) and a flower.
   Between two stages the bodies are bent into each other with a mesh and the flower rides on the tip of the stem.
   Points are fractions of the square picture: left, right, top, bottom of the mound, soil, four points up the stem, leaf tips. */
const plantStages = {
  seed: { m: 'seed-b' },
  bud: { m: 'bud-m', b: 'bud-b', h: 'bud-h', at: [.526, .581] },
  wilt: { b: 'wilt-b', h: 'wilt-h', at: [.54, .4] },
  bloom: { b: 'bloom-b', h: 'bloom-h', at: [.512, .44] },
};
const M = [[.23, .88], [.77, .88], [.512, .968], [.35, .945], [.67, .945]];
// [from, to]: points in the first picture, halfway, in the second picture; then the flower: turn and size at both ends
const plantMoves = [
  { p: [[[.503, .858], [.507, .848], [.512, .838]], [[.40, .858], [.36, .85], [.30, .838]], [[.60, .858], [.66, .85], [.72, .838]],
      [[.503, .86], [.505, .79], [.509, .70]], [[.503, .858], [.506, .755], [.512, .645]], [[.503, .856], [.512, .725], [.526, .583]],
      [[.499, .858], [.43, .77], [.308, .616]], [[.508, .858], [.575, .79], [.672, .674]]],
    tip: [[.503, .85], [.512, .722], [.526, .581]], turn: [0, -.35], size: [0, .05], mix: [0, .14], tint: [[1, 1, 1], [1.05, 1.1, .8]], tintH: [[1, 1, 1], [.75, 1.1, .8]], rise: [0, 0] },
  { p: [...M.map((m) => [m, m, m]), [[.512, .838], [.497, .834], [.478, .83]],
      [[.509, .70], [.485, .68], [.456, .65]], [[.512, .645], [.488, .55], [.443, .47]], [[.526, .583], [.53, .43], [.515, .381]],
      [[.308, .616], [.255, .57], [.244, .6]], [[.672, .674], [.745, .67], [.782, .741]],
      [[.25, .885], [.21, .905], [.182, .926]], [[.67, .89], [.68, .9], [.686, .912]]],
    tip: [[.526, .581], [.535, .43], [.54, .4]], turn: [1.7, -1.45], size: [1.5, .5], mix: [.44, .52], tint: [[1.14, .86, .9], [.92, 1.09, .95]], tintH: [[.94, .93, 1.25], [1.1, 1.03, .8]], rise: [0, 0] },
  { p: [...M.map((m) => [m, m, m]), [[.478, .83], [.495, .832], [.512, .835]],
      [[.456, .65], [.473, .66], [.487, .70]], [[.443, .47], [.474, .49], [.492, .60]], [[.515, .381], [.505, .35], [.507, .445]],
      [[.244, .6], [.215, .54], [.22, .533]], [[.782, .741], [.83, .67], [.849, .67]],
      [[.182, .926], [.165, .87], [.182, .835]], [[.686, .912], [.77, .89], [.827, .9]]],
    tip: [[.54, .4], [.512, .345], [.512, .44]], turn: [-2.1, .5], size: [1.0, .8], mix: [.44, .52], tint: [[.82, 1.0, 1.05], [1.18, .96, .85]], tintH: [[1.1, 1.06, .78], [.94, .93, 1.2]], rise: [.085, .075] },
];
// thin plate spline through the points; edges of the picture stay where they are
const spline = (from, move) => {
  const P = [...from, [0, 0], [1, 0], [0, 1], [1, 1], [.5, 0]], V = [...move, ...Array(5).fill([0, 0])], n = P.length, N = n + 3;
  const u = (a, b) => { const d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2; return d ? d * Math.log(d) : 0; };
  const A = Array.from({ length: N }, (_, i) => Array.from({ length: N + 2 }, (_, j) => (i < n && j < n ? u(P[i], P[j]) + (i == j ? 1e-4 : 0) : i < n && j < N ? [1, ...P[i]][j - n] : j < n ? [1, ...P[j]][i - n] : j >= N && i < n ? V[i][j - N] : 0)));
  for (let c = 0; c < N; c++) {
    let p = c; for (let r = c; r < N; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < N; r++) if (r != c) { const f = A[r][c] / A[c][c]; if (f) for (let k = c; k < N + 2; k++) A[r][k] -= f * A[c][k]; }
  }
  const W = A.map((r, i) => [r[N] / r[i], r[N + 1] / r[i]]);
  return (q) => [0, 1].map((k) => W[n][k] + W[n + 1][k] * q[0] + W[n + 2][k] * q[1] + P.reduce((s, p, i) => s + W[i][k] * u(q, p), 0));
};
const clamp = (x) => Math.max(0, Math.min(1, x)), ease = (x) => ((x = clamp(x)), x * x * (3 - 2 * x)), ramp = (x, a, b) => ease((x - a) / (b - a));

function makePlant(box, names) {
  const canvas = document.createElement('canvas'), gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  // w = how much of the halfway and of the far position; wind bends everything above the soil
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p,m,f;uniform vec2 w,wind;uniform mat3 t;varying vec2 v;void main(){v=p;vec2 q=(t*vec3(p+m*w.x+f*w.y,1.)).xy;float h=max(0.,.84-q.y);q.x+=wind.x*h*h;q.y+=wind.y*h*h;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D s;uniform float a;uniform vec3 c;void main(){vec4 q=texture2D(s,v);gl_FragColor=vec4(min(q.rgb*c,vec3(q.a)),q.a)*a;}'));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const U = (n) => gl.getUniformLocation(pr, n), uw = U('w'), ud = U('wind'), ut = U('t'), ua = U('a'), uc = U('c'), G = 44, idx = [];
  for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const i = y * (G + 1) + x; idx.push(i, i + 1, i + G + 1, i + 1, i + G + 2, i + G + 1); }
  const mesh = (fm, ff) => { const d = []; for (let y = 0; y <= G; y++) for (let x = 0; x <= G; x++) { const q = [x / G, y / G]; d.push(...q, ...(fm ? fm(q) : [0, 0]), ...(ff ? ff(q) : [0, 0])); } const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  for (const [i, n] of ['p', 'm', 'f'].entries()) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); pr[n] = [l, i * 8]; }
  const flat = mesh(), order = Object.keys(plantStages), first = order.indexOf(names[0]);
  const moves = names.slice(1).map((_, i) => { const m = plantMoves[first + i], sub = (a, b) => m.p.map((r) => [r[a][0] - r[b][0], r[a][1] - r[b][1]]), at = (k) => m.p.map((r) => r[k]); return { ...m, A: mesh(spline(at(0), sub(1, 0)), spline(at(0), sub(2, 0))), B: mesh(spline(at(2), sub(1, 2)), spline(at(2), sub(0, 2))) }; });
  const tex = {}, big = Math.min(devicePixelRatio, 3) * box.clientWidth > 900 ? '' : '-900';
  const load = (n) => new Promise((ok, no) => { const im = new Image(); im.onload = async () => { try { await im.decode(); } catch {} const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); tex[n] = t; ok(); }; im.onerror = no; im.src = `/img/spr-${n}${big}.webp`; });
  const I = [1, 0, 0, 0, 1, 0, 0, 0, 1], one = [1, 1, 1], toward = (c, k) => c.map((v) => 1 + (v - 1) * k);
  const draw = (t, b, w, a, m = I, c = one) => { if (a <= .002 || !tex[t]) return; gl.bindBuffer(gl.ARRAY_BUFFER, b); for (const n of ['p', 'm', 'f']) gl.vertexAttribPointer(pr[n][0], 2, gl.FLOAT, false, 24, pr[n][1]); gl.bindTexture(gl.TEXTURE_2D, tex[t]); gl.uniform2f(uw, ...w); gl.uniform1f(ua, a); gl.uniform3f(uc, ...c); gl.uniformMatrix3fv(ut, false, m); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0); };
  const place = (from, to, r, k) => { const c = Math.cos(r) * k, s = Math.sin(r) * k; return [c, s, 0, -s, c, 0, to[0] - c * from[0] + s * from[1], to[1] - s * from[0] - c * from[1], 1]; };
  return {
    canvas, ready: Promise.all(names.flatMap((n) => [plantStages[n].m, plantStages[n].b, plantStages[n].h].filter(Boolean)).map(load)),
    // s: 0 is the first stage, 1 the second, and so on; wind: a small lean
    show(s, wind = 0) {
      const W = Math.round(box.clientWidth * Math.min(devicePixelRatio || 1, 3)); if (!W) return; if (canvas.width != W) canvas.width = canvas.height = W;
      gl.viewport(0, 0, W, W); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(ud, wind, Math.abs(wind) * .2);
      const i = Math.max(0, Math.min(moves.length - 1, Math.floor(s))), t = Math.max(0, Math.min(1.12, s - i)), a = plantStages[names[i]], b = plantStages[names[i + 1]], m = moves[i];
      const L = [(1 - t) * (1 - 2 * t), 4 * t * (1 - t), t * (2 * t - 1)], tip = [0, 1].map((k) => m.tip.reduce((q, p, j) => q + p[k] * L[j], 0));
      const g = ramp(t, ...m.mix), out = 1 - ramp(t, m.mix[1] - .03, m.mix[1] + .02), e = ease(t), still = [0, 0];
      const old = ease(t / m.mix[1]), young = 1 - ease((t - m.mix[0]) / (1 - m.mix[0])); // how far each picture is from its own stage
      // the earth swells a little before the sprout comes through
      const swell = (k) => [1, 0, 0, 0, k, 0, 0, .968 * (1 - k), 1], up = ramp(t, 0, .4);
      if (a.m) draw(a.m, flat, still, i ? out : 1 - ramp(t, .3, .42), i ? I : swell(1 + .19 * up), toward(m.tint[0], i ? old : 0));
      if (b.m) draw(b.m, flat, still, ramp(t, .06, .3), swell(.84 + .16 * up));
      if (a.b) draw(a.b, m.A, [L[1], L[2]], out, I, toward(m.tint[0], old));
      draw(b.b, m.B, [L[1], L[0]], g, I, toward(m.tint[1], young));
      if (a.h) draw(a.h, flat, still, out, place(a.at, tip, m.turn[0] * old * .62 + m.turn[0] * .38 * e, 1 + (m.size[0] - 1) * e), toward(m.tintH[0], old));
      if (b.h) draw(b.h, flat, still, g, place([b.at[0] - m.rise[0] * young, b.at[1] + m.rise[1] * young], tip, m.turn[1] * (1 - e), m.size[1] + (1 - m.size[1]) * (t > 1 ? t : e)), toward(m.tintH[1], young));
    },
  };
}
