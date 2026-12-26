/* ゲームの一覧。新しいゲームほど上に書く。いちばん上が、トップページの「新着」になる。
   id       games/<id>/ のフォルダー名
   text     一覧に出す短い説明。40字くらいまでが読みやすい
   genre    下の genres のどれか
   hue      そのゲームの色相（0〜360）。明るさの段差は共通なので、色相だけ選べば配色がそろう
   color    色を細かく決めたいゲームだけ書く（例 { ground: '#241015', key: '#f8b9ae' }）
   hard     難しさ 1〜3。minutes は1回のおよその分
   play     ゲーム本体のHTML（games/<id>/ からの相対パス）。書かない間は仮の画面を出す */
window.KBTM = {
  genres: { puzzle: 'パズル', logic: '推理', rogue: 'ローグライク', action: 'アクション' },
  games: [
    { id: 'fold', name: 'FOLD', genre: 'puzzle', hue: 222, hard: 2, minutes: 5, text: '紙を折り、同じ色の面を重ねていくパズルです。' },
    { id: 'orbit', name: 'ORBIT', genre: 'logic', hue: 312, hard: 3, minutes: 10, text: '重なった輪を回し、離れた丸を1本の道でつなぎます。' },
    { id: 'tilt', name: 'TILT', genre: 'action', hue: 58, hard: 1, minutes: 3, text: '揺れる椀に丸を積み、落とさずに高さを競います。' }
  ]
};

{
  /* 共通デザインの明るさの段差：[明るさ, 鮮やかさ] */
  const STEP = { ground: [.205, .034], panel: [.25, .04], line: [.45, .058], faint: [.335, .044], plane: [.365, .054], press: [.47, .066], face: [.56, .076], rim: [.66, .078], sub: [.765, .05], ink: [.95, .016], key: [.84, .078] };
  KBTM.colors = g => ({ ...Object.fromEntries(Object.entries(STEP).map(([k, [l, c]]) => [k, `oklch(${l} ${c} ${g.hue})`])), ...g.color });
  KBTM.paint = games => {
    const css = document.createElement('style');
    css.textContent = games.map(g => `.g-${g.id}{${Object.entries(KBTM.colors(g)).map(([k, v]) => `--${k}:${v}`).join(';')}}`).join('\n');
    document.head.append(css);
  };
  KBTM.paint(KBTM.games);
}
