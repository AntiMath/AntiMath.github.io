// A tall .scrub section holds its .pin panel in place while the page scrolls through it. show(p, seconds) draws the panel for p = 0..1.
function scrub(box, show) {
  const panel = box.querySelector('.pin'), steps = [...box.querySelectorAll('.steps button')], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let p = -1, seen = false, raf = 0;
  const room = () => box.offsetHeight - panel.offsetHeight, top = () => parseFloat(getComputedStyle(panel).top) || 0;
  function frame(t) {
    const want = Math.max(0, Math.min(1, (top() - box.getBoundingClientRect().top) / room()));
    p = p < 0 || still || Math.abs(want - p) < .0005 ? want : p + (want - p) * .16;
    steps.forEach((b, i) => { b.style.setProperty('--fill', Math.max(0, Math.min(1, p * 2 - i))); b.setAttribute('aria-current', (p >= .5) === (i === 1)) });
    box.classList.toggle('second', p >= .5);
    show(p, t / 1000);
    raf = seen ? requestAnimationFrame(frame) : 0;
  }
  steps.forEach((b, i) => b.onclick = () => scrollTo({ top: scrollY + box.getBoundingClientRect().top - top() + room() * (i ? 1 : .44), behavior: still ? 'auto' : 'smooth' }));
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(frame) }, { rootMargin: '100px' }).observe(box);
}
