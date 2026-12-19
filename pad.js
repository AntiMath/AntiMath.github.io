// Concept illustration only: what noticing a pattern would give you. The patterns are scripted, nothing is detected.
(() => {
  const $ = id => document.getElementById(id), svg = $('shape'), box = svg.closest('.scrub'), ROWS = 8;
  const RED = '#ff172d', GREY = '#77777c', el = s => svg.insertAdjacentHTML('beforeend', s);
  const odd = k => k < 5 ? Array.from({ length: k }, (_, i) => 2 * i + 1).join(' + ') : `1 + 3 + … + ${2 * k - 1}`;
  const sup = k => `3<sup>${k}</sup>`;
  const f = v => { const s = v.toFixed(7).replace(/\.?0+$/, ''); return s === '2' ? '1.9999999' : s };
  const P = [
    { name: '1 + 3 + … + 99', given: '1 + 3 + 5 + … + 99 = <i>x</i>', total: 50, x: '2500', vals: k => [odd(k), k * k],
      see: 'The Rune sees squares: 1 × 1, 2 × 2, 3 × 3, 4 × 4.', check: 'So the next line should be 5 × 5 = 25. It is.', jump: ['50 odd numbers', '50 × 50'], slow: 'Done. It took all 50 lines.',
      shape(k, hot) {                        // odd numbers stack into a square
        const n = Math.max(k, 6), s = 300 / n; let a = '', b = '';
        for (let y = 0; y < k; y++) for (let x = 0; x < k; x++) { const d = `M${10 + x * s + s * .12} ${310 - y * s - s * .12}h${s * .76}v${-s * .76}h${-s * .76}z`; Math.max(x, y) === k - 1 && !hot ? b += d : a += d }
        el(`<path d="${a}" fill="${hot ? RED : GREY}"/><path d="${b}" fill="#fff"/>`);
      } },
    { name: '<i>x</i> = 1 + <i>x</i>/2', given: '<i>x</i> = 1 + <i>x</i>/2', total: 24, x: '2', vals: k => [k === 1 ? 'guess 1' : `1 + ${f(2 - 2 ** (2 - k))}/2`, f(2 - 2 ** (1 - k))],
      see: 'The Rune sees a gap that halves: each line closes half of what is left.', check: 'So the next line should be 1.9375. It is.', jump: ['nothing left to close', '2'], slow: '24 lines, and still a little below 2.', approx: true,
      shape(k, hot, done) {                  // 1 + 1/2 + 1/4 + ... fills a box of area 2
        let x = 10, y = 85, w = 300, h = 150;
        for (let i = 0; i < (done ? 14 : Math.min(k, 14)); i++) {
          i % 2 ? h /= 2 : w /= 2;
          el(`<rect x="${x + 1.5}" y="${y + 1.5}" width="${Math.max(.5, w - 3)}" height="${Math.max(.5, h - 3)}" fill="${hot ? RED : i === k - 1 ? '#fff' : GREY}"/>`);
          i % 2 ? y += h : x += w;
        }
        el('<rect x="10" y="85" width="300" height="150" fill="none" stroke="#77777c"/>');
      } },
    { name: sup(100), given: '3<sup>100</sup> ends in <i>x</i>', total: 100, x: '1', vals: k => [k < 9 ? `${sup(k)} = ${3 ** k}` : sup(k), [1, 3, 9, 7][k % 4]],
      see: 'The Rune sees a loop: 3, 9, 7, 1.', n: 5, check: 'So the next line should end in 9. It does.', jump: ['100 is 25 full loops', 'ends in 1'], slow: 'Done. It took all 100 lines.',
      shape(k, hot) {
        const at = i => [160 + 108 * Math.sin(i * Math.PI / 2 - Math.PI * .25), 160 - 108 * Math.cos(i * Math.PI / 2 - Math.PI * .25)];
        el(`<circle cx="160" cy="160" r="108" fill="none" stroke="${hot ? RED : '#3a3a3d'}" stroke-width="${hot ? 8 : 3}"/>`);
        [3, 9, 7, 1].forEach((v, i) => { const [x, y] = at(i), on = (k - 1) % 4 === i; if (k > i) el(`<circle cx="${x}" cy="${y}" r="36" fill="${on ? '#fff' : hot ? RED : '#3a3a3d'}"/><text x="${x}" y="${y + 13}" text-anchor="middle" font-size="38" fill="${on || hot ? '#000' : '#fff'}">${v}</text>`) });
      } },
  ];
  function state(p, u) {                     // everything on the panel, for problem p at scroll position u
    const n = p.n || 4, rows = []; let says, hot = false, k, done = false, answer = false;
    if (u < .5) {
      const v = Math.min(1, u / .42); k = Math.max(1, Math.round(1 + (p.total - 1) * v ** 1.8)); answer = v === 1;
      for (let i = Math.max(1, k - ROWS + 1); i <= k; i++) rows.push([...p.vals(i), '']);
      says = answer ? p.slow : `Line ${k} of ${p.total}, one by one.`;
    } else {
      const v = (u - .5) * 2; k = v < .12 ? 0 : Math.min(n, 1 + Math.floor((v - .12) / .24 * n)); hot = v > .42;
      if (v > .58) k = n + 1;
      for (let i = 1; i <= k; i++) rows.push([...p.vals(i), hot ? 'hit' : '']);
      if (v > .7) rows.push([p.approx ? 'Skip the rest, forever' : `Skip ${p.total - n - 1} lines`, '', 'skip']);
      if (v > .78) { rows.push([...p.jump, 'last']); done = true; k = p.total }
      answer = v > .84;
      says = v < .12 ? 'Now a sequence Rune lands on the page.' : answer ? `${n + 1} lines were enough.` : v > .58 ? p.check : hot ? p.see : 'Same problem, same first lines.';
    }
    return { rows, says, hot, k, done, cast: u >= .5 && u < .56, set: u >= .56, answer: answer ? `<i>x</i> ${u < .5 && p.approx ? '≈' : '='} ${p.x}` : '' };
  }
  let cur = 0, last = '';
  const rows = Array.from({ length: ROWS }, () => { const li = document.createElement('li'); li.innerHTML = '<span></span><b></b>'; $('lines').append(li); return li });
  scrub(box, u => {
    const s = state(P[cur], u), key = cur + JSON.stringify(s); if (key === last) return; last = key;
    $('given').innerHTML = P[cur].given; $('answer').innerHTML = s.answer; $('says').textContent = s.says;
    rows.forEach((li, i) => { const r = s.rows[i] || ['', '', 'none']; li.className = r[2]; li.children[0].innerHTML = r[0]; li.children[1].innerHTML = r[1] });
    svg.replaceChildren(); if (s.k) P[cur].shape(s.k, s.hot, s.done);
    box.classList.toggle('lit', s.hot); box.classList.toggle('cast', s.cast); box.classList.toggle('set', s.set);
  });
  P.forEach((p, i) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = p.name; b.setAttribute('aria-pressed', i === 0); b.onclick = () => { cur = i; [...$('probs').children].forEach(x => x.setAttribute('aria-pressed', x === b)) }; $('probs').append(b) });
})();
