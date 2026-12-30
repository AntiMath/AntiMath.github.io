// Splits the post list into pages: /blog/?page=2. Without JavaScript every post shows.
(() => {
  const PER_PAGE = 8;
  const posts = [...document.querySelectorAll('#posts > li')], pager = document.getElementById('pager');
  const pages = Math.ceil(posts.length / PER_PAGE);
  const asked = parseInt(new URLSearchParams(location.search).get('page'), 10) || 1;
  const page = Math.min(Math.max(asked, 1), pages);
  posts.forEach((li, i) => { li.hidden = Math.floor(i / PER_PAGE) !== page - 1; });
  if (pages < 2) return;
  const link = (n, text) => {
    const a = document.createElement('a');
    a.href = n === 1 ? './' : '?page=' + n;
    a.textContent = text;
    if (text === String(page)) a.setAttribute('aria-current', 'page');
    pager.append(a);
  };
  if (page > 1) link(page - 1, 'Newer');
  for (let n = 1; n <= pages; n++) link(n, String(n));
  if (page < pages) link(page + 1, 'Older');
  pager.hidden = false;
})();
