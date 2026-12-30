/* 題字をつなぐ1本の線と、その上を転がる玉。線の通り道は、ゲームごとの題字の絵の座標で書いてある */
{
  const W = {"ratking":[["R",600],["L",600]],"ostraka":[["L",612],["R",612]],"master":[["R",496.3],["L",496.3]],"tusi":[["L",445.6],[472.2,445.6],[907.8,154.4],["R",154.4]],"biscuit":[["R",30],[8,30],[8,500],["L",500]],"valhalla":[["L",394],["R",394]],"nine":[["R",368],[1140,368],[1140,568],["L",568]],"druidrogue":[["L",232],[547,232],[547,350],["R",350]]}, $ = (s, r = document) => r.querySelector(s), NS = 'http://www.w3.org/2000/svg', ball = $('.ball');
  let segs = [], total = 0, s = 0, intro = true, last = 0, rad = 20;
  /* ページの並びに合わせて、線を引き直す */
  const layout = () => {
    const w = document.documentElement.clientWidth, sy = scrollY, mark = $('header .mark').getBoundingClientRect(), mx = mark.left + mark.width / 2, xl = w <= 820 ? 20 : mx, xr = w - xl; let x = xl; segs = []; total = 0; rad = ball.offsetWidth / 2;
    for (const el of document.querySelectorAll('[data-line]')) { if (el.hidden) continue; const r = el.getBoundingClientRect(), top = r.top + sy, bot = r.bottom + sy, k = el.dataset.line; let p, c = null;
      if (k === 'start') p = [[mx, mark.top + sy + mark.height / 2], [mx, mark.bottom + sy + 12], [xl, mark.bottom + sy + 12], [xl, bot]];
      else if (k === 'down') p = [[x, top], [x, bot]];
      else if (k === 'end') { const q = $('.slot', el).getBoundingClientRect(); p = [[x, top], [x, top + 44], [xl, top + 44], [xl, q.top + sy - 14], [q.left + q.width / 2, q.top + sy - 14], [q.left + q.width / 2, q.top + sy + q.height / 2]]; }
      else { const v = $('.cov', el), q = v.getBoundingClientRect(), b = v.viewBox.baseVal, z = q.width / b.width; c = { a: z, d: z, e: q.left - b.x * z, f: q.top - b.y * z }; const m = W[k].map(([a, b]) => [a === 'L' ? xl : a === 'R' ? xr : c.a * a + c.e, c.d * b + c.f + sy]); p = [[x, top]]; if (Math.abs(x - m[0][0]) > 1) p.push([x, top + 20], [m[0][0], top + 20]); p.push(...m, [m[m.length - 1][0], bot]); x = m[m.length - 1][0]; }
      const at = [0]; for (let i = 1; i < p.length; i++) at.push(at[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      const g = { el, top, bot: k === 'end' ? p[p.length - 1][1] : bot, p, at, from: total, len: at[at.length - 1], c, sy, dir: c && W[k][0][0] === 'L' ? 1 : -1, on: [...el.querySelectorAll('[data-x]')], fo: [...el.querySelectorAll('[data-f]')].map(e => [e, ...e.dataset.f.split(',').map(Number)]) }; total += g.len; segs.push(g);
      let v = $(':scope>.ln', el); if (!v) { v = document.createElementNS(NS, 'svg'); v.setAttribute('class', 'ln'); v.setAttribute('aria-hidden', 'true'); v.append(document.createElementNS(NS, 'path')); el.prepend(v); }
      v.firstChild.setAttribute('d', 'M' + p.map(([a, b]) => `${a.toFixed(1)} ${(b - top).toFixed(1)}`).join('L')); }
  };
  /* ページを送った分だけ、玉が先へ進む。いつも画面の中ほどにいる */
  const goal = () => { const h = innerHeight, max = document.documentElement.scrollHeight - h, e = segs[segs.length - 1], end = e.p[e.p.length - 1][1]; if (max < 60) return total; let y = scrollY + h * .5; const t = max > 0 ? Math.max(0, 1 - (max - scrollY) / Math.min(h, max)) : 0; y += (end - max - h * .5) * t;
    for (const g of segs) if (y < g.bot) return g.from + Math.max(0, (y - g.top) / (g.bot - g.top)) * g.len; return total; };
  const put = () => { let g = segs.find(g => s < g.from + g.len) || segs[segs.length - 1]; const d = Math.min(g.len, s - g.from); let i = 1; while (i < g.at.length - 1 && g.at[i] < d) i++; const q = (d - g.at[i - 1]) / (g.at[i] - g.at[i - 1] || 1), X = g.p[i - 1][0] + (g.p[i][0] - g.p[i - 1][0]) * q, Y = g.p[i - 1][1] + (g.p[i][1] - g.p[i - 1][1]) * q;
    ball.style.transform = `translate(${X - rad}px,${Y - rad}px)`; ball.firstElementChild.style.transform = `rotate(${s / rad}rad)`;
    for (const h of segs) if (h.c) { const past = s >= h.from + h.len, here = h === g, bx = (X - h.c.e) / h.c.a, by = (Y - h.sy - h.c.f) / h.c.d;
      for (const e of h.on) e.classList.toggle('on', past || here && (h.dir > 0 ? bx >= +e.dataset.x : bx <= +e.dataset.x) && (!e.dataset.y || by >= +e.dataset.y));
      for (const [e, lead, a, b] of h.fo) e.setAttribute('transform', `translate(${past ? b : here ? Math.min(Math.max(a, b), Math.max(Math.min(a, b), bx + lead)).toFixed(1) : a} 0)`); } };
  /* 動いていない間は止めておき、ページが動いたら起こす */
  let run = 0;
  const step = t => { const dt = last ? Math.min(.05, (t - last) / 1000) : .016; last = t; const to = goal(); let d = (to - s) * (1 - Math.exp(-dt * 7)); if (intro) { const m = dt * Math.max(420, innerWidth * .62); d = Math.max(-m, Math.min(m, to - s)); if (Math.abs(to - s) < 2) intro = false; }
    const rest = Math.abs(to - s) < .1; s = rest ? to : s + d; put(); if (rest) run = last = 0; else run = requestAnimationFrame(step); };
  const wake = () => { if (!run) run = requestAnimationFrame(step); }, redo = () => { layout(); put(); wake(); };
  addEventListener('scroll', () => { if (scrollY > innerHeight * .3) intro = false; wake(); }, { passive: true }); addEventListener('resize', wake);
  new ResizeObserver(redo).observe(document.body); document.fonts && document.fonts.ready.then(redo); redo();

  /* 見えている間だけ動かす */
  const see = new IntersectionObserver(es => es.forEach(e => { const v = e.target; v.classList.toggle('see', e.isIntersecting); if (v.play) e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: .2 });
  document.querySelectorAll('video,.card').forEach(v => see.observe(v));

  /* 種類で絞りこむ。選んだ種類はアドレスに残るので、ゲームから戻っても同じ一覧が出る */
  const bs = [...document.querySelectorAll('.filter button')];
  const pick = b => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); document.querySelectorAll('main [data-g]').forEach(c => { c.hidden = b.dataset.g && c.dataset.g !== b.dataset.g; }); redo(); };
  bs.forEach(b => b.onclick = () => { pick(b); history.replaceState(null, '', b.dataset.g ? '#' + b.dataset.g : location.pathname + location.search); });
  const was = bs.find(b => b.dataset.g && '#' + b.dataset.g === location.hash); if (was) pick(was);
}
