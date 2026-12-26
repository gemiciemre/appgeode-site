/* Sprig: the plant of the story follows the scroll, and the wilted plant of the question comes back. Without WebGL or with reduced motion the pictures stay as they are. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)'), story = document.querySelector('.story'), quiz = document.querySelector('.test');
  if (calm.matches) return;
  const mount = (box, names, alt) => { const p = makePlant(box, names); if (!p) return null; p.box = box; if (alt) { p.canvas.setAttribute('role', 'img'); p.canvas.setAttribute('aria-label', alt); } else p.canvas.setAttribute('aria-hidden', 'true'); return p; };
  const seen = (el, margin, on) => new IntersectionObserver((e) => on(e[e.length - 1].isIntersecting), { rootMargin: margin }).observe(el);
  const breeze = (t, k = 1) => (Math.sin(t / 1300) * .7 + Math.sin(t / 830 + 1) * .3) * .022 * k;

  // the story
  const steps = [...story.querySelectorAll('li')], N = steps.length, dots = [...story.querySelectorAll('.dots i')];
  const box = document.createElement('div'); box.className = 'grow'; story.querySelector('.in').append(box);
  const plant = mount(box, ['seed', 'bud', 'wilt', 'bloom']);
  if (plant) {
    box.append(plant.canvas); story.classList.add('growing');
    let live = 0, started = 0, ready = 0, now = -1, last = 0;
    const target = () => { const p = (scrollY - story.offsetTop) / Math.max(1, story.offsetHeight - innerHeight) * N, k = Math.max(1, Math.min(N - 1, Math.round(p))); const f = ease((p - k + .3) / .6);
      // never rest on the moment where the two pictures swap
      return k - 1 + (k > 1 && f > .42 && f < .55 ? (f < .485 ? .42 : .55) : f); };
    const parts = steps.map((s) => [s, s.querySelector('.txt'), s.querySelector('.crop')]);
    const frame = (t) => {
      if (!live) return; requestAnimationFrame(frame);
      const goal = target(), dt = Math.min(60, t - last || 16); last = t;
      now = now < 0 ? goal : now + (goal - now) * (1 - Math.exp(-dt / 95)); if (Math.abs(goal - now) < .0005) now = goal;
      if (ready) plant.show(now, breeze(t));
      // one step leaves before the next one comes in
      parts.forEach(([li, txt, crop], i) => { const d = now - i, o = clamp(1 - Math.abs(d) / .4), c = clamp(1 - Math.abs(d) / .46); li.style.visibility = o || c ? 'visible' : 'hidden'; txt.style.opacity = ease(o); txt.style.transform = `translateY(${(-d * 70).toFixed(1)}px)`; crop.style.opacity = ease(c); crop.style.transform = `translateY(${(-d * 120).toFixed(1)}px)`; });
      dots.forEach((e, i) => e.style.setProperty('--f', clamp(now - i + 1).toFixed(3)));
    };
    seen(story, '900px 0px', (on) => { if (on && !started) { started = 1; plant.ready.then(() => { ready = 1; story.classList.add('grown'); }).catch(() => story.classList.remove('growing')); } });
    seen(story, '0px', (on) => { const was = live; live = on; if (on && !was) requestAnimationFrame(frame); });
  } else box.remove();

  // the question
  const vis = quiz.querySelector('.vis'), back = mount(vis, ['wilt', 'bloom'], 'A wilted plant');
  if (!back) return;
  vis.classList.add('growing'); vis.append(back.canvas);
  let live = 0, from = 0, set = 0;
  const frame = (t) => {
    if (!live) return; requestAnimationFrame(frame); if (!set) return;
    if (quiz.classList.contains('won') && !from) { from = t; back.canvas.setAttribute('aria-label', 'The same plant in full bloom'); }
    // it straightens up with a small overshoot, like a plant that has just been watered
    const k = from ? Math.min(1, (t - from) / 1900) : 0, s = k >= 1 ? 1 : k <= 0 ? 0 : 1 - Math.exp(-5.2 * k) * Math.cos(6.2 * k) * (1 - k * k);
    back.show(s, breeze(t + 700, from ? 1 : .6));
  };
  back.ready.then(() => { vis.classList.add('grown'); set = 1; for (let i = 0; i < 3; i++) vis.insertAdjacentHTML('beforeend', `<b class="drop" style="--i:${i}"></b>`); }).catch(() => { vis.classList.remove('growing'); back.canvas.remove(); });
  seen(quiz, '0px', (on) => { const was = live; live = on; if (on && !was) requestAnimationFrame(frame); });
})();
