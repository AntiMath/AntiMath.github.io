// The Rune moment in the story: the letter draws itself, rings of old letters turn around it, embers rise.
(() => {
  const li = document.querySelector('.story .rune'), cv = li.querySelector('canvas'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ABC = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ', TAU = Math.PI * 2, ease = x => { x = Math.max(0, Math.min(1, x)); return 1 - (1 - x) ** 3 };
  let S = 0, t0 = 0, seen = false, raf = 0, fly = [];
  function draw(t) {
    const e = still ? 99 : (t - t0) / 1000, c = S / 2, k = ease(e / 2) * (.9 + .1 * Math.sin(e * 2.2));
    g.clearRect(0, 0, S, S); g.textAlign = 'center'; g.textBaseline = 'middle';
    const h = g.createRadialGradient(c, c, 0, c, c, c); h.addColorStop(0, `rgba(255,23,45,${.34 * k})`); h.addColorStop(.45, `rgba(95,5,6,${.5 * k})`); h.addColorStop(1, 'rgba(95,5,6,0)'); g.fillStyle = h; g.fillRect(0, 0, S, S);
    [[.82, 24, .13, 0], [.61, 16, -.2, 5]].forEach(([r, n, w, o], ring) => {
      const a = ease((e - .5 - ring * .4) / 1.8), R = c * r * (1.35 - .35 * a), lit = e * 5 % n;
      g.strokeStyle = '#ff5a68'; g.globalAlpha = .45 * a; g.lineWidth = 1; g.beginPath(); g.arc(c, c, R + S * .035, -TAU / 4, -TAU / 4 + TAU * a); g.stroke();
      g.font = `${S * .043}px "Noto Sans Runic","Segoe UI Historic",sans-serif`;
      for (let i = 0; i < n; i++) {
        const th = i / n * TAU + e * w + (1 - a) * 2, glow = Math.max(0, 1 - (lit - i + n) % n / 5);
        g.save(); g.translate(c + Math.cos(th) * R, c + Math.sin(th) * R); g.rotate(th + TAU / 4); g.globalAlpha = a * (.4 + .6 * glow); g.fillStyle = glow > .3 ? '#ffe3e6' : '#ff5a68'; g.fillText(ABC[(i + o) % 12], 0, 0); g.restore();
      }
    });
    if (!still && e > 1 && fly.length < 46 && Math.random() < .5) fly.push({ x: c + (Math.random() - .5) * S * .4, y: c + S * .2 * (Math.random() * 1.6 - .6), v: .25 + Math.random() * .7, s: Math.random() * 9, a: 1, r: .8 + Math.random() * 1.6 });
    fly = fly.filter(q => (q.a -= .007) > 0);
    for (const q of fly) { q.y -= q.v * S / 420; q.x += Math.sin(e * 2 + q.s) * .45; g.globalAlpha = q.a; g.fillStyle = q.a > .6 ? '#ffe3e6' : '#ff172d'; g.beginPath(); g.arc(q.x, q.y, q.r, 0, TAU); g.fill() }
    g.globalAlpha = 1; raf = seen && !still ? requestAnimationFrame(draw) : 0;
  }
  new ResizeObserver(() => { const d = Math.min(2, devicePixelRatio || 1); S = cv.clientWidth; cv.width = cv.height = S * d; g.setTransform(d, 0, 0, d, 0, 0); if (still) draw(0) }).observe(cv);
  new IntersectionObserver(e => {
    seen = e[0].isIntersecting; if (!seen) return;
    if (!li.classList.contains('drawn')) { li.classList.add('drawn'); t0 = performance.now(); document.fonts.load('16px "Noto Sans Runic"', ABC).then(() => still && draw(0)) }
    if (!raf) raf = requestAnimationFrame(draw);
  }, { threshold: .4 }).observe(cv);
})();
