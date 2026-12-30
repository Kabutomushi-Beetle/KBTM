/* ゲーム本体の場所と、遊ぶ画面の枠の色。
   id     games/<id>/ のフォルダー名
   play   ゲーム本体のHTML（games/<id>/ からの相対パス）
   fit    ゲームが切れずに収まる最小の広さ [幅, 高さ]。縦長用と横長用を並べる。これより狭い画面では、全体を縮めて見せる
   hue    そのゲームの色相（0〜360）。明るさの段差は共通なので、色相だけ選べば配色がそろう
   color  色を細かく決めたいゲームだけ書く（書いた色だけが置きかわる） */
window.KBTM = {
  games: [
    { id: 'ratking', name: 'Ratking', hue: 345, play: 'play.html?v=866f320a', fit: [[320, 500], [600, 320]],
      color: { ground: '#240f1b', panel: '#311826', line: '#71445e', faint: '#3d2031', plane: '#643a53', press: '#7b4865', face: '#9b6282', rim: '#bb7b9f', sub: '#cda3ba', ink: '#fae9f2', key: '#f4b4d7' } },
    { id: 'ostraka', name: 'Ostraka', hue: 303, play: 'play.html?v=10806e58', fit: [[320, 500], [600, 320]],
      color: { ground: '#180f23', panel: '#231831', line: '#5e4b78', faint: '#382c4a', plane: '#43305a', press: '#614683', face: '#7c5ca5', rim: '#a589cb', sub: '#c2b2db', ink: '#f2edfa', key: '#dfc7ff' } },
    { id: 'master', name: 'Master', hue: 163, play: 'play.html?v=224f5c14', fit: [[320, 500], [600, 320]],
      color: { ground: '#031a10', panel: '#09281b', line: '#35604c', faint: '#163829', plane: '#1e4b38', press: '#2b614a', face: '#3e7d61', rim: '#7cbc9d', sub: '#93c2ab', ink: '#e8f8f0', key: '#a3dcbf' } },
    { id: 'tusi', name: 'Tusi', hue: 205, play: 'play.html?v=5523e270', fit: [[320, 500], [600, 320]],
      color: { ground: '#011b1e', panel: '#03272b', line: '#285f65', faint: '#163d41', plane: '#12474c', press: '#24656c', face: '#3c8890', rim: '#52a0a9', sub: '#8ebcc2', ink: '#e3f2f4', key: '#8bdae3' } },
    { id: 'biscuit', name: 'Biscuit', hue: 78, play: 'play.html?v=5e37cb72', fit: [[320, 500], [600, 320]],
      color: { ground: '#201504', panel: '#2c1f09', line: '#67512f', faint: '#43341b', plane: '#4e3b1b', press: '#6f562e', face: '#8c6f3e', rim: '#ad8c5a', sub: '#c4b08f', ink: '#f3eee3', key: '#f0cc83' } },
    { id: 'valhalla', name: 'Valhalla', hue: 45, play: 'play.html?v=4b8dfd02', fit: [[320, 500], [600, 320]],
      color: { ground: '#24120a', panel: '#311b11', line: '#714b3a', faint: '#4a2f23', plane: '#563526', press: '#7a4f3b', face: '#9a664f', rim: '#bb836a', sub: '#cfa999', ink: '#f8ebe6', key: '#efc195' } },
    { id: 'nine', name: 'Nine', hue: 260, play: 'play.html?v=9610e9f4', fit: [[320, 500], [640, 340]],
      color: { ground: '#0e1727', panel: '#172135', line: '#425578', faint: '#2a374f', plane: '#2d3e5d', press: '#455b82', face: '#5e77a3', rim: '#7793c4', sub: '#a0b2d2', ink: '#e8effb', key: '#aacdfb' } },
    { id: 'druidrogue', name: 'DruiDRogue', hue: 115, play: 'play.html?v=560c5912', fit: [[320, 500], [680, 300]],
      color: { ground: '#19200a', panel: '#232b11', line: '#56623b', faint: '#384124', plane: '#3f4a25', press: '#5a6734', face: '#758450', rim: '#94a264', sub: '#b4bd91', ink: '#eff0df', key: '#d8dd8a' } }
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
