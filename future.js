// Small pictures of fields AntiMath could reach. Illustrations only, nothing here is a result.
(() => {
  const RED = '#ff172d', TAU = Math.PI * 2, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }, ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x) };
  const line = (g, a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke() }, dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill() };
  const there = (t, T) => { const u = (t % T) / T; return ease(u / .4) * (1 - ease((u - .88) / .12)) };      // 0 -> 1, hold, back
  const draw = {
    ai(g, w, h, t) {                         // a dense network thins out to the few links it needs
      const L = [6, 9, 9, 9, 4], k = there(t, 7), at = (l, i) => [w * (.12 + .19 * l), h * (.5 + (i - (L[l] - 1) / 2) * .088)], A = [2, 5, 3, 6, 1], B = [4, 5, 6, 6, 2];
      for (let l = 0; l < 4; l++) for (let i = 0; i < L[l]; i++) for (let j = 0; j < L[l + 1]; j++) {
        const keep = A[l] === i && A[l + 1] === j || B[l] === i && B[l + 1] === j;
        g.strokeStyle = keep ? RED : '#fff'; g.globalAlpha = keep ? .25 + .75 * k : .15 * (1 - k); g.lineWidth = keep ? 1 + 1.5 * k : 1; line(g, ...at(l, i), ...at(l + 1, j));
      }
      g.fillStyle = '#fff';
      for (let l = 0; l < 5; l++) for (let i = 0; i < L[l]; i++) { const on = A[l] === i || B[l] === i; g.globalAlpha = on ? 1 : .6 - .42 * k; dot(g, ...at(l, i), on ? 3 + 1.5 * k : 3) }
    },
    rendering(g, w, h, t, mem) {             // a noisy render clears up behind the sweep
      const W = 176, H = 110, c = mem.c ||= Object.assign(document.createElement('canvas'), { width: W, height: H }), q = c.getContext('2d'), im = mem.im ||= q.createImageData(W, H), sweep = W * (still ? .6 : .5 + .62 * Math.sin(t * .7));
      const lx = .65 * Math.cos(t * .5), lz = .55, ly = -.75, n0 = Math.hypot(lx, ly, lz);
      for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i += 4) {
        const u = (x - W / 2) / 38, v = (y - 50) / 38, d = u * u + v * v; let b, red = 0;
        if (d < 1) { const z = Math.sqrt(1 - d), n = (u * lx + v * ly + z * lz) / n0, s = Math.max(0, 2 * n * z - lz / n0); b = .05 + .75 * Math.max(0, n) + .9 * s ** 30; red = .75 * (1 - z) ** 2 * Math.max(0, v + .4) }
        else if (y > 74) { const f = (y - 74) / 36, sh = Math.min(1, Math.max(.12, Math.hypot((u + lx * 1.1) / 1.25, (y - 90) / 9) - .35)); b = .34 * sh * (1 - .5 * f) * Math.exp(-u * u * .12) + .03; red = .35 * Math.exp(-u * u * .8) * (1 - f) }
        else b = .03;
        if (x > sweep) { const r = Math.random(); b = r < .3 ? b * 3.1 : b * .08; red *= r < .3 ? 2.5 : .1 }
        im.data[i] = 255 * Math.min(1, b + red); im.data[i + 1] = 255 * Math.min(1, b + red * .05); im.data[i + 2] = 255 * Math.min(1, b + red * .12); im.data[i + 3] = 255;
      }
      q.putImageData(im, 0, 0); g.drawImage(c, 0, 0, w, h); g.fillStyle = '#fff'; g.globalAlpha = .8; g.fillRect(sweep / W * w, 0, 1.5, h);
    },
    physics(g, w, h, t, mem) {               // particles carried by moving vortices
      const p = mem.p ||= Array.from({ length: 420 }, (_, i) => [rnd(i) * w, rnd(i + .5) * h]), T = t * .35;
      const V = [[.32 + .06 * Math.cos(T), .5 + .12 * Math.sin(T), 1], [.68 + .06 * Math.cos(T + 2), .5 + .12 * Math.sin(T + 2), -1], [.5, .5 + .3 * Math.sin(T * .7), .6]];
      g.lineWidth = 1.3;
      p.forEach((a, i) => {
        let [x, y] = a, sp = 0; g.beginPath(); g.moveTo(x, y);
        for (let s = 0; s < 14; s++) {
          let vx = 0, vy = 0; for (const [cx, cy, k] of V) { const dx = x - cx * w, dy = y - cy * h, d = dx * dx + dy * dy + w * w * .004; vx -= k * dy / d; vy += k * dx / d }
          x += vx * w * .2; y += vy * w * .2; sp = Math.hypot(vx, vy) * w; g.lineTo(x, y); if (s === 0) { a[0] = x; a[1] = y }
        }
        g.strokeStyle = sp > 5.5 ? RED : '#fff'; g.globalAlpha = Math.min(.85, .2 + sp * .09); g.stroke();
        if (x < -20 || x > w + 20 || y < -20 || y > h + 20 || Math.random() < .004) { a[0] = Math.random() * w; a[1] = Math.random() * h }
      });
    },
    engineering(g, w, h, t) {                // a solid lattice turns into a light bridge
      const X = 9, Y = 4, k = there(t + 2, 7), at = (i, j) => [w * (.1 + .1 * i), h * (.76 - .165 * j)];
      for (let i = 0; i < X; i++) for (let j = 0; j < Y; j++) for (const [a, b] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        const I = i + a, J = j + b; if (I >= X || J < 0 || J >= Y) continue;
        const keep = !b && (j === 0 || j === 3 && i >= 2 && i < 6);
        g.strokeStyle = '#fff'; g.globalAlpha = keep ? .25 + .75 * k : .22 * (1 - k); g.lineWidth = keep ? 1 + 2.5 * k : 1; line(g, ...at(i, j), ...at(I, J));
      }
      g.globalAlpha = k; g.lineWidth = 3.5; line(g, ...at(0, 0), ...at(2, 3)); line(g, ...at(8, 0), ...at(6, 3));
      g.lineWidth = 1.8; g.strokeStyle = RED; for (const i of [2, 4]) { line(g, ...at(i, 3), ...at(i, 0)); line(g, ...at(i, 0), ...at(i + 2, 3)); line(g, ...at(i, 3), ...at(i + 2, 0)) } line(g, ...at(6, 3), ...at(6, 0));
      g.fillStyle = '#fff'; g.fillRect(w * (.1 + .75 * (t * .12 % 1)), h * .76 - 12, 20, 8);
      g.globalAlpha = .8; for (const i of [0, 8]) { const [a, b] = at(i, 0); g.beginPath(); g.moveTo(a, b + 3); g.lineTo(a - 10, b + 20); g.lineTo(a + 10, b + 20); g.fill() }
    },
    biotech(g, w, h, t) {                    // a double helix, one pair at a time singled out
      const n = 26, hit = 4 + Math.floor(t * 2) % 18, at = (i, o) => { const a = i * .42 + t * .8 + o; return [w * (.07 + .86 * i / (n - 1)), h * .5 + Math.sin(a) * h * .27, Math.cos(a)] };
      for (let i = 0; i < n; i++) {
        const [x, y, z] = at(i, 0), [, y2, z2] = at(i, Math.PI), on = i === hit; g.strokeStyle = g.fillStyle = on ? RED : '#fff'; g.lineWidth = on ? 4 : 1.2; g.globalAlpha = on ? 1 : .28; line(g, x, y, x, y2);
        for (const [a, b] of [[y, z], [y2, z2]]) { g.globalAlpha = .35 + .32 * (b + 1); dot(g, x, a, 3.6 + 1.6 * b + (on ? 1.5 : 0)) }
      }
    },
    cs(g, w, h, t) {                         // bars sorted in three passes by their digits, with no comparisons
      const n = 27, u = t % 8, v = Array.from({ length: n }, (_, i) => i).sort((a, b) => rnd(a + 3) - rnd(b + 3)), ord = [v];
      for (let d = 1; d < n; d *= 3) ord.push([0, 1, 2].flatMap(k => ord[ord.length - 1].filter(x => Math.floor(x / d) % 3 === k)));
      const s = Math.min(3, Math.floor(u / 1.7)), k = ease((u - s * 1.7) / 1.2 - .25), A = ord[s], B = ord[Math.min(3, s + 1)], bw = w * .84 / n;
      for (let x = 0; x < n; x++) { const i = A.indexOf(x), j = B.indexOf(x), far = k > 0 && k < 1 && Math.abs(i - j) > 8, H = h * (.1 + .6 * x / n); g.globalAlpha = far ? 1 : .35 + .6 * x / n; g.fillStyle = far ? RED : '#fff'; g.fillRect(w * .08 + (i + (j - i) * k) * bw, h * .85 - H, bw * .66, H) }
    },
  };
  document.querySelectorAll('[data-field]').forEach(cv => {
    const g = cv.getContext('2d'), fn = draw[cv.dataset.field], mem = {}; let seen = false, raf = 0, W = 0, H = 0;
    const paint = t => { g.globalAlpha = 1; g.clearRect(0, 0, W, H); if (W) fn(g, W, H, t, mem) };
    const loop = t => { paint(t / 1000); raf = seen ? requestAnimationFrame(loop) : 0 };
    new ResizeObserver(() => { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); mem.p = null; paint(4) }).observe(cv);
    if (!still) new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(loop) }).observe(cv);
  });
})();
