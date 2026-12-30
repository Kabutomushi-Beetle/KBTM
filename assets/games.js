/* ゲームの一覧。新しいゲームほど上に書く。いちばん上が、トップページの「新着」になる。
   id       games/<id>/ のフォルダー名
   text     一覧に出す短い説明。40字くらいまでが読みやすい
   genre    下の genres のどれか
   hue      そのゲームの色相（0〜360）。明るさの段差は共通なので、色相だけ選べば配色がそろう
   color    色を細かく決めたいゲームだけ書く（書いた色だけが置きかわる）
   hard     難しさ 1〜3
   minutes  1回のおよその分（並べ替えに使う）。time は、画面に出す時間の書き方
   play     ゲーム本体のHTML（games/<id>/ からの相対パス）。書かない間は仮の画面を出す
   fit      ゲームが切れずに収まる最小の広さ [幅, 高さ]。縦長用と横長用を並べる。これより狭い画面では、全体を縮めて見せる */
window.KBTM = {
  genres: { puzzle: 'パズル', logic: '推理', rogue: 'ローグライク', rpg: 'RPG', action: 'アクション' },
  games: [
    { id: 'ostraka', name: 'Ostraka', genre: 'rpg', hue: 303, hard: 3, minutes: 120, time: '2時間くらい', play: 'play.html?v=10806e58', fit: [[320, 500], [600, 320]],
      color: { ground: '#180f23', panel: '#231831', line: '#5e4b78', faint: '#382c4a', plane: '#43305a', press: '#614683', face: '#7c5ca5', rim: '#a589cb', sub: '#c2b2db', ink: '#f2edfa', key: '#dfc7ff' },
      text: '体がタイルでできた世界のRPG。武器の形を敵に重ねて、タイルを割って倒します。' },
    { id: 'master', name: 'Master', genre: 'action', hue: 163, hard: 3, minutes: 3, time: '1回3分くらい', play: 'play.html?v=224f5c14', fit: [[320, 500], [600, 320]],
      color: { ground: '#031a10', panel: '#09281b', line: '#35604c', faint: '#163829', plane: '#1e4b38', press: '#2b614a', face: '#3e7d61', rim: '#7cbc9d', sub: '#93c2ab', ink: '#e8f8f0', key: '#a3dcbf' },
      text: '鍵穴に細い棒を差しこんで、鍵を開けるゲーム。ピンが白く光った一瞬で止めます。' },
    { id: 'tusi', name: 'Tusi', genre: 'action', hue: 205, hard: 3, minutes: 1, time: '1回1分くらい', play: 'play.html?v=5523e270', fit: [[320, 500], [600, 320]],
      color: { ground: '#011b1e', panel: '#03272b', line: '#285f65', faint: '#163d41', plane: '#12474c', press: '#24656c', face: '#3c8890', rim: '#52a0a9', sub: '#8ebcc2', ink: '#e3f2f4', key: '#8bdae3' },
      text: '画面を押して、ボールを1つずつ出すだけ。うまく出すと、ボールが円になって転がりはじめます。' },
    { id: 'biscuit', name: 'Biscuit', genre: 'puzzle', hue: 78, hard: 2, minutes: 3, time: '1問3分くらい', play: 'play.html?v=5e37cb72', fit: [[320, 500], [600, 320]],
      color: { ground: '#201504', panel: '#2c1f09', line: '#67512f', faint: '#43341b', plane: '#4e3b1b', press: '#6f562e', face: '#8c6f3e', rim: '#ad8c5a', sub: '#c4b08f', ink: '#f3eee3', key: '#f0cc83' },
      text: 'ビスケットに白と黒の線を引くパズル。数字は、そのまわりに引く線の数です。' },
    { id: 'valhalla', name: 'Valhalla', genre: 'puzzle', hue: 45, hard: 3, minutes: 5, time: '1問5分くらい', play: 'play.html?v=4b8dfd02', fit: [[320, 500], [600, 320]],
      color: { ground: '#24120a', panel: '#311b11', line: '#714b3a', faint: '#4a2f23', plane: '#563526', press: '#7a4f3b', face: '#9a664f', rim: '#bb836a', sub: '#cfa999', ink: '#f8ebe6', key: '#efc195' },
      text: '海に線を引いて島を作り、兵士をみんな島に乗せて、船を目的地まで進めるパズルです。' },
    { id: 'nine', name: 'Nine', genre: 'puzzle', hue: 260, hard: 3, minutes: 30, time: '30分くらい', play: 'play.html?v=9610e9f4', fit: [[320, 500], [640, 340]],
      color: { ground: '#0e1727', panel: '#172135', line: '#425578', faint: '#2a374f', plane: '#2d3e5d', press: '#455b82', face: '#5e77a3', rim: '#7793c4', sub: '#a0b2d2', ink: '#e8effb', key: '#aacdfb' },
      text: '◆をすべて通る輪を、1本の線で作るパズル。曲がれる回数は、ほんの少しです。' },
    { id: 'druidrogue', name: 'DruiDRogue', genre: 'rogue', hue: 115, hard: 3, minutes: 30, time: '30分くらい', play: 'play.html?v=560c5912', fit: [[320, 500], [680, 300]],
      color: { ground: '#19200a', panel: '#232b11', line: '#56623b', faint: '#384124', plane: '#3f4a25', press: '#5a6734', face: '#758450', rim: '#94a264', sub: '#b4bd91', ink: '#eff0df', key: '#d8dd8a' },
      text: '階段を降りても、敵がついてくるローグライク。マスを開けて進み、20階の王を倒します。' }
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
