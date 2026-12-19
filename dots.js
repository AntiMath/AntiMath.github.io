// About 20,000 dots, one dot = one operation. 70e9 parameters x about 2 operations = 140e9 = 7 million pictures.
(() => {
  const N = 20000, OPS = 140e9, $ = id => document.getElementById(id), cv = $('dots'), g = cv.getContext('2d');
  const seed = Float32Array.from({ length: N * 1.1 }, () => Math.random()), clamp = x => Math.max(0, Math.min(1, x)), ease = x => x * x * (3 - 2 * x);
  const A = 'Each dot is one operation. To write one word, a dense model with 70 billion parameters would light this whole picture about 7 million times.';
  const B = 'Doubling 16 takes one dot. Much of math and programming is small work like this, repeated over and over.';
  let W = 0, H = 0, X = 1, Y = 1;
  const put = (id, s) => { const e = $(id); if (e.textContent !== s) e.textContent = s };
  scrub(cv.closest('.scrub'), (p, t) => {
    if (cv.clientWidth !== W || cv.clientHeight !== H) {
      W = cv.clientWidth; H = cv.clientHeight; const d = Math.min(2, devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      X = Math.round(Math.sqrt(N * W / H)); Y = Math.round(N / X);
    }
    const s = W / X, sy = H / Y, r = Math.max(.5, s * .3), cx = X >> 1, cy = Y >> 1, far = Math.hypot(cx, cy) + 5;
    const wake = 5 + far * ease(clamp(p / .3)), keep = far * (1 - ease(clamp((p - .5) / .24))), one = ease(clamp((p - .66) / .12)), edge = p < .5 ? wake : keep;
    const bins = [[], [], [], [], []];
    for (let y = 0, i = 0; y < Y; y++) for (let x = 0; x < X; x++, i++) {
      const d = Math.hypot(x - cx, y - cy);
      const b = d > edge ? 0 : d > edge - 3 && edge < far ? 4 : Math.max(1, Math.min(4, Math.round(2.4 + 1.5 * Math.sin(x * .11 + t * 2.3 + 2 * Math.sin(y * .09 - t)) * Math.cos(y * .13 - t * 1.7) + seed[i] * 1.2 - .6)));
      bins[b].push(x, y);
    }
    g.clearRect(0, 0, W, H);
    ['#2b2b2e', '#555', '#8a8a8e', '#c4c4c8', '#fff'].forEach((c, k) => { g.fillStyle = c; g.beginPath(); const q = bins[k]; for (let i = 0; i < q.length; i += 2) g.rect((q[i] + .5) * s - r, (q[i + 1] + .5) * sy - r, 2 * r, 2 * r); g.fill() });
    if (one > 0) {
      const x = (cx + .5) * s, y = (cy + .5) * sy, R = Math.min(W * .4, H * .46) * (1 + .04 * Math.sin(t * 2)), h = g.createRadialGradient(x, y, 0, x, y, R);
      h.addColorStop(0, `rgba(255,23,45,${.6 * one})`); h.addColorStop(.25, `rgba(95,5,6,${.65 * one})`); h.addColorStop(1, 'rgba(95,5,6,0)');
      g.fillStyle = h; g.fillRect(x - R, y - R, 2 * R, 2 * R); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, Math.max(3, s * .6) * one, 0, 7); g.fill();
    }
    const ops = p < .5 ? OPS * ease(clamp(p / .34)) : OPS ** (1 - ease(clamp((p - .5) / .24)));
    put('ops', Math.max(1, Math.round(ops)).toLocaleString('en-US')); put('ops-unit', ops < 1.5 ? 'operation' : 'operations');
    put('next', p < .34 ? '?' : '32'); put('dots-cap', p < .56 ? A : B);
  });
  const tools = $('tools');
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { setTimeout(() => tools.classList.add('found'), 900); o.disconnect() } }, { threshold: .6 }).observe(tools);
})();
