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
  const root = document.documentElement, view = window.visualViewport;
  /* iPhoneのブラウザーは動画しか全画面にできないので、使える時だけボタンを出す */
  const canFull = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const exitFull = () => (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {});
  function open() {
    if ($('#stage')) return;
    root.classList.add('open');
    const s = document.createElement('section');
    s.id = 'stage';
    s.setAttribute('aria-label', g.name);
    s.innerHTML = `<header><button type="button" class="quit" aria-label="ゲームを閉じる" title="閉じる">${icon('x')}</button><span>${esc(g.name)}</span>${canFull ? '<button type="button" class="full"></button>' : ''}</header>` +
      `<div class="frame">${g.play ? `<iframe src="${g.play}" title="${esc(g.name)}" allow="fullscreen; autoplay"></iframe>` : '<p class="blank">ここにゲームが入ります</p>'}</div>`;
    document.body.append(s);
    $('.quit', s).onclick = close;
    if (canFull) $('.full', s).onclick = () => isFull() ? exitFull() : (s.requestFullscreen || s.webkitRequestFullscreen).call(s)?.catch?.(() => {});
    /* 読み終えたら、キーボードでそのまま遊べるように、ゲームへ焦点を移す */
    $('iframe', s)?.addEventListener('load', e => { fit(); if (document.activeElement === $('.quit', s)) e.target.focus({ preventScroll: true }); });
    listen('addEventListener');
    fit();
    $('.quit', s).focus({ preventScroll: true });
  }
  /* 遊ぶ画面を、ブラウザーのバーを除いた、いま見えている範囲にぴったり合わせる */
  function fit() {
    const s = $('#stage');
    if (!s || view?.scale > 1.01) return;
    s.style.top = (view?.offsetTop || 0) + 'px';
    s.style.height = (view?.height || innerHeight) + 'px';
    if (canFull) {
      const b = $('.full', s), n = isFull() ? '全画面をやめる' : '全画面にする';
      if (b.title !== n) { b.title = n; b.setAttribute('aria-label', n); b.innerHTML = icon(isFull() ? 'small' : 'full'); }
    }
    const f = $('iframe', s), box = $('.frame', s), w = box.clientWidth, h = box.clientHeight;
    if (!f || !w || !h) return;
    /* 画面の丸い角や下の線にかからない余白 */
    const pad = Object.fromEntries(['top', 'right', 'bottom', 'left'].map(v => [v, parseFloat(getComputedStyle(box).getPropertyValue('scroll-padding-' + v)) || 0]));
    /* ゲームに必要な広さがない時は、切らずに全体を縮める */
    const k = Math.min(1, Math.max(...(g.fit || [[1, 1]]).map(([a, b]) => Math.min((w - pad.left - pad.right) / a, (h - pad.top - pad.bottom) / b))));
    f.style.cssText = `width:${w / k}px;height:${h / k}px;transform:scale(${k})`;
    /* 余白は、ゲームの側で避けてもらう */
    try { for (const v in pad) f.contentDocument.documentElement.style.setProperty('--safe-' + v[0], pad[v] / k + 'px'); } catch {}
  }
  function listen(on) {
    for (const [t, ...e] of [[window, 'resize'], [view, 'resize', 'scroll'], [document, 'fullscreenchange', 'webkitfullscreenchange']]) e.forEach(e => t?.[on](e, fit));
  }
  function close() {
    if (isFull()) exitFull();
    listen('removeEventListener');
    $('#stage')?.remove();
    root.classList.remove('open');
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
