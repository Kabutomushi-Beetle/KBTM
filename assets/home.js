/* トップページ：新着1本の紹介と、探せる一覧 */
{
  const { $, esc, logo, hero, icon, facts, link, row, keep } = KBTM;
  const TOOLS_FROM = 9; /* この本数から、検索と並べ替えを出す */
  const list = $('#list'), tabs = $('#genres'), find = $('#find'), sort = $('#sort'), top = $('.hero');
  const view = { genre: '', sort: 'new', q: '' };
  $('.brand').innerHTML = logo;
  $('.search .i').outerHTML = icon('find');

  function intro() {
    const g = KBTM.games[0];
    top.className = `hero g-${g.id}`;
    top.innerHTML = `<div class="head"><p class="tag">新着</p><h2 class="title" lang="en">${esc(g.name)}</h2></div>
      <div class="body"><p class="lead-text">${esc(g.text)}</p><p class="facts">${facts(g)}</p><a class="more" href="${link(g, '')}" data-id="${g.id}">くわしく見る${icon('arrow')}</a></div>
      <div class="shape"><svg aria-hidden="true"></svg><a class="start" href="${link(g, '')}#play" data-id="${g.id}" aria-label="${esc(g.name)}を遊ぶ">${icon('play')}遊ぶ</a></div>`;
    top.style.setProperty('--n', g.name.length);
    hero(top);
  }

  const plain = s => s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/\s+/g, '');
  const ORDER = { new: () => 0, short: (a, b) => a.minutes - b.minutes, easy: (a, b) => a.hard - b.hard, hard: (a, b) => b.hard - a.hard };

  function draw() {
    const all = KBTM.games, many = all.length >= TOOLS_FROM;
    $('.tools').hidden = tabs.hidden = !many;
    if (!many) Object.assign(view, { genre: '', sort: 'new', q: '' });
    sort.value = view.sort;
    if (find.value !== view.q) find.value = view.q;
    const q = plain(view.q), hit = all.filter(g => plain(g.name + g.text + KBTM.genres[g.genre]).includes(q));
    const shown = hit.filter(g => !view.genre || g.genre === view.genre).sort(ORDER[view.sort]);
    tabs.innerHTML = [['', 'すべて'], ...Object.entries(KBTM.genres).filter(([k]) => all.some(g => g.genre === k))].map(([k, name]) =>
      `<button type="button" data-genre="${k}" aria-pressed="${k === view.genre}">${name}<span>${hit.filter(g => !k || g.genre === k).length}</span></button>`).join('');
    list.innerHTML = shown.map(g => row(g, '')).join('');
    $('#count').textContent = `${shown.length}本`;
    $('#none').hidden = !!shown.length;
    keep.set('view', JSON.stringify(view));
  }

  tabs.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    view.genre = b.dataset.genre;
    draw();
    const now = $('[aria-pressed=true]', tabs);
    now.focus({ preventScroll: true });
    now.scrollIntoView({ block: 'nearest', inline: 'center' });
    /* 一覧の途中で切り替えたら、一覧の頭から見せる */
    const y = $('.all').getBoundingClientRect().top + scrollY;
    if (scrollY > y) scrollTo(0, y);
  });
  find.addEventListener('input', () => { view.q = find.value; draw(); });
  $('.tools').addEventListener('submit', e => { e.preventDefault(); find.blur(); });
  sort.addEventListener('change', () => { view.sort = sort.value; draw(); });
  $('#reset').addEventListener('click', () => { Object.assign(view, { genre: '', q: '' }); draw(); find.focus(); });

  /* ゲームから戻ったら、選んだ条件と元の位置から見せる */
  const back = keep.get('back') === '1';
  keep.set('back', '0');
  if (back) try { Object.assign(view, JSON.parse(keep.get('view'))); } catch {}
  intro();
  draw();
  if (back) scrollTo(0, +keep.get('y') || 0);
  document.addEventListener('click', e => { if (e.target.closest('a[data-id]')) keep.set('y', scrollY); }, true);
}
