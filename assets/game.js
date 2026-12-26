/* ゲームのページ：題字と開始ボタン、説明、遊び方、ほかのゲーム */
{
  const { $, esc, logo, hero, icon, facts, row, leave, keep } = KBTM;
  const ground = '#051c14', start = $('.start'), title = $('.title');
  const g = KBTM.games.find(x => x.id === document.body.dataset.game);
  $('.brand').innerHTML = logo;
  title.style.setProperty('--n', g.name.length);
  title.closest('.hero').style.setProperty('--n', g.name.length);
  title.setAttribute('aria-label', g.name);
  title.innerHTML = [...g.name].map((c, i, a) => `<span aria-hidden="true" style="--i:${(i * 2 / (a.length - 1) - 1).toFixed(2)}">${esc(c)}</span>`).join('');
  $('.hero .facts').innerHTML = facts(g);
  start.innerHTML = icon('play') + '遊ぶ';
  start.setAttribute('aria-label', `${g.name}を遊ぶ`);
  hero($('.hero'));

  /* ほかのゲーム：同じジャンルを先に、4本 */
  const others = KBTM.games.filter(x => x !== g);
  $('#others').innerHTML = others.filter(x => x.genre === g.genre).concat(others.filter(x => x.genre !== g.genre)).slice(0, 4).map(x => row(x, '../../')).join('');
  $('#more').hidden = !others.length;

  /* 開始：面が開き、奥の遊ぶ画面が出る */
  function open() {
    if ($('#stage')) return;
    document.documentElement.classList.add('open');
    const s = document.createElement('section');
    s.id = 'stage';
    s.setAttribute('aria-label', g.name);
    s.innerHTML = `<header><button type="button" class="quit" aria-label="ゲームを閉じる" title="閉じる">${icon('x')}</button><span>${esc(g.name)}</span><button type="button" class="full" aria-label="全画面にする" title="全画面">${icon('full')}</button></header>` +
      (g.play ? `<iframe src="${g.play}" title="${esc(g.name)}" allow="fullscreen; autoplay"></iframe>` : '<p class="blank">ここにゲームが入ります</p>');
    document.body.append(s);
    $('.quit', s).onclick = close;
    $('.full', s).onclick = () => (document.fullscreenElement ? document.exitFullscreen() : s.requestFullscreen?.())?.catch(() => {});
    $('.quit', s).focus({ preventScroll: true });
  }
  function close() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    $('#stage')?.remove();
    document.documentElement.classList.remove('open');
    start.focus({ preventScroll: true });
  }
  start.onclick = $('.dock').onclick = open;
  addEventListener('keydown', e => { if (e.key === 'Escape' && $('#stage')) close(); });
  if (location.hash === '#play') open();

  /* 説明を読んでいる間も、下から開始できるようにする */
  $('.dock').innerHTML = icon('play') + '遊ぶ';
  const seen = new IntersectionObserver(([x]) => $('.dock').classList.toggle('up', !x.isIntersecting));
  seen.observe(start);

  document.querySelectorAll('.to-home').forEach(a => a.addEventListener('click', e => { keep.set('back', '1'); leave(e, a.href, ground); }));
}
