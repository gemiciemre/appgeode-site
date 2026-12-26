// The first picture goes first: the pictures below wait until it has arrived, the visitor scrolls, or 4 s pass.
{
  const first = document.querySelector('.hero picture img');
  const wait = [...document.currentScript.previousElementSibling.querySelectorAll('img')];
  if (first && !first.complete && !location.hash && scrollY < 10) {
    const keep = wait.map((i) => [i, i.getAttribute('srcset'), i.getAttribute('src')]);
    for (const [i] of keep) { i.removeAttribute('srcset'); i.removeAttribute('src'); }
    let done = 0;
    const go = () => {
      if (done++) return;
      for (const [i, set, src] of keep) { if (set) i.setAttribute('srcset', set); i.setAttribute('src', src); }
    };
    first.addEventListener('load', go); first.addEventListener('error', go);
    addEventListener('scroll', go, { once: true, passive: true });
    setTimeout(go, 4000);
  }
}
