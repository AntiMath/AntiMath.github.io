// Opens a note next to its number. Without JavaScript the number links to the list at the end.
(() => {
  let tip = null, owner = null;
  const close = () => { if (tip) { tip.remove(); owner.setAttribute('aria-expanded', 'false'); tip = owner = null; } };
  function open(a) {
    close();
    tip = document.createElement('div');
    tip.className = 'tip'; tip.setAttribute('role', 'note');
    tip.innerHTML = document.querySelector(a.getAttribute('href')).innerHTML;
    tip.querySelector('.up').remove();
    document.body.append(tip);
    owner = a; a.setAttribute('aria-expanded', 'true');
    const r = a.getBoundingClientRect(), room = document.documentElement.clientWidth - tip.offsetWidth - 16;
    tip.style.left = Math.max(16, Math.min(r.left - 24, room)) + 'px';
    tip.style.top = r.bottom + scrollY + 4 + 'px';
  }
  document.querySelectorAll('.ref > a').forEach(a => {
    a.setAttribute('aria-expanded', 'false');
    a.addEventListener('click', e => { e.preventDefault(); owner === a ? close() : open(a); });
  });
  document.addEventListener('click', e => { if (tip && !tip.contains(e.target) && !e.target.closest('.ref')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && owner) { const a = owner; close(); a.focus(); } });
  let width = innerWidth; // a phone hiding its address bar changes only the height
  addEventListener('resize', () => { if (innerWidth !== width) { width = innerWidth; close(); } });
})();

// ?reader shows the writer's hidden notes about the reader.
if (new URLSearchParams(location.search).has('reader')) document.querySelectorAll('.reader').forEach(n => { n.hidden = false; });
