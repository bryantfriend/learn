const path = (d, fill, stroke = 'none', width = 1) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const rect = (x, y, w, h, fill, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const layer = (html, animation = 'float') => `<g class="motion ${animation}">${html}</g>`;
const move = (x, y, html, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${html}</g>`;
const ink = '#16353f';
const mint = '#7ce1b8';
const water = '#47adc4';
const gold = '#ffc572';
const paper = '#edf7ec';
const coral = '#ef8e7d';

const hill = (x, y, color = mint) => move(x, y,
  path('M0 72 49 9Q55 0 62 9L91 47 109 28Q115 23 122 31L158 72Z', color)
  + path('m37 26 12-17q6-9 13 0l16 21-16-6-9 9-7-10z', paper));
const house = (x, y, scale = 1, color = gold) => move(x, y,
  rect(5, 20, 44, 34, color, 3) + path('M0 24 27 1l28 23z', ink)
  + rect(12, 30, 10, 10, paper, 2) + rect(31, 31, 11, 23, coral, 2), scale);
const tree = (x, y, scale = 1) => move(x, y, rect(16, 24, 5, 23, ink, 2)
  + circle(19, 14, 14, '#3d8a69') + circle(10, 23, 10, mint) + circle(26, 25, 10, '#60b296'), scale);
const pin = (x, y, color = coral) => move(x, y,
  path('M0 0a15 15 0 0 1 30 0c0 9-15 24-15 24S0 9 0 0Z', color) + circle(15, 0, 5, paper));
const bus = (x, y, color = gold, scale = 1) => move(x, y,
  rect(0, 0, 103, 41, color, 9) + rect(10, 7, 72, 17, paper, 4)
  + rect(84, 8, 13, 18, ink, 3) + path('M33 7v17m25-17v17', 'none', color, 3)
  + circle(21, 41, 8, ink) + circle(82, 41, 8, ink) + circle(21, 41, 3, paper) + circle(82, 41, 3, paper), scale);
const car = (x, y, color = coral) => move(x, y,
  path('M1 25V13h11L24 1h34l13 12h9v12Z', color) + path('m21 13 8-8h26l10 8Z', paper)
  + circle(18, 25, 6, ink) + circle(63, 25, 6, ink));
const person = (x, y, color = coral) => move(x, y,
  circle(13, 7, 6, color) + path('M13 16v20m-9-9 9-9 9 9m-9 9-7 15m7-15 8 15', 'none', ink, 4));
const factory = (x, y, scale = 1) => move(x, y, rect(6, 26, 72, 51, coral, 2)
  + path('M6 34V17l22 13V17l24 13V17l26 13v13Z', coral)
  + rect(57, 0, 10, 37, ink, 2) + rect(13, 49, 13, 14, paper, 2)
  + rect(36, 49, 13, 14, paper, 2) + rect(59, 49, 13, 28, gold, 2), scale);
const route = (d, color = ink) => path(d, 'none', color, 4);
const dash = (d, color = paper) => `<path class="dash" d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>`;
const packageBox = (x, y, color = gold) => move(x, y, rect(0, 10, 58, 46, color, 3)
  + rect(-3, 6, 64, 13, color, 3) + rect(24, 6, 10, 50, coral)
  + path('M29 6C3 4 10-16 29 6 48-16 55 4 29 6Z', 'none', coral, 4));
const globe = (x, y, scale = 1) => move(x, y, circle(45, 45, 43, water)
  + path('M20 18h20l9 12-15 8 6 12-10 11-8-13-11-9zm38 32 21 1-4 19-15 8-4-17z', mint)
  + path('M45 3C16 20 16 70 45 87 74 70 74 20 45 3ZM4 45h82M12 24h66m-66 43h66', 'none', paper, 1.3), scale);
const wifi = (x, y) => move(x, y, path('M0 15q30-29 60 0m-48 11q18-18 36 0m-25 11q7-8 14 0', 'none', ink, 4)
  + circle(30, 47, 4, coral));
const screen = (x, y) => move(x, y, rect(0, 0, 83, 54, ink, 6) + rect(5, 5, 73, 43, water, 3)
  + path('M0 54h83l10 9H-10Z', gold) + path('M23 32l12-10 9 5 13-13', 'none', paper, 3));
const waves = (y) => path(`M0 ${y} Q95 ${y - 22} 181 ${y}T360 ${y}V184H0Z`, water)
  + dash(`M16 ${y + 11}Q95 ${y - 4} 181 ${y + 11}T347 ${y + 10}`);
const chartText = (x, y, value, anchor = 'middle', size = 10) =>
  `<text x="${x}" y="${y}" fill="${ink}" text-anchor="${anchor}" font-size="${size}">${value}</text>`;

function graph(step, t) {
  const double = step === 2;
  const values = double ? [[8, 6], [4, 2], [6, 8], [2, 4]] : [[12], [4], [8], [6]];
  const top = double ? 10 : 12;
  const xOrigin = 51;
  const lineHeight = 95 / top;
  let drawing = chartText(xOrigin, 21, t.pupils, 'start');
  for (let value = 0; value <= top; value += 2) {
    const y = 131 - value * lineHeight;
    drawing += path(`M${xOrigin} ${y}H330`, 'none', '#a4c3bd') + chartText(42, y + 3, value, 'end');
  }
  drawing += path('M51 33v98h279', 'none', ink, 2);
  values.forEach((counts, index) => {
    const x = 87 + index * 69;
    drawing += chartText(x, 148, t.modes[index]);
    counts.forEach((count, group) => {
      const height = count * lineHeight;
      drawing += `<g class="bar" style="--baseline:131px">${rect(x - (double ? 21 : 14) + group * 22,
        131 - height, double ? 19 : 28, height, group ? '#d76048' : '#19765f', 3)}</g>`;
    });
  });
  if (double) {
    drawing += rect(116, 160, 10, 10, '#19765f', 2) + chartText(132, 169, t.group + ' A', 'start')
      + rect(201, 160, 10, 10, '#d76048', 2) + chartText(217, 169, t.group + ' B', 'start');
  }
  return drawing;
}

const scenes = {
  world: [
    () => hill(-9, 48) + hill(48, 25, '#72a9aa') + waves(136) + house(236, 78) + tree(302, 92) + layer(circle(276, 43, 21, gold)),
    () => hill(42, 54, '#6baca4') + hill(104, 31, '#78b6a3') + path('M20 121Q153 92 134 133T340 153L359 179H0Z', water)
      + dash('M28 130Q137 108 166 149T342 164') + layer(path('M165 42q-18-25 5-25t14-14l12 21-17 1 13 15Z', coral), 'rise'),
    () => path('M0 134h360v50H0Z', mint) + house(27, 76,.85) + house(272, 65,1.1)
      + route('M54 137Q128 160 188 130T298 129') + dash('M55 137Q128 159 188 130T298 129', gold)
      + layer(person(122, 100), 'travel') + path('M298 94h15m-7.5-7v14', 'none', '#962f43', 4),
  ],
  kit: [
    () => rect(27, 24, 211, 139, '#d6eee7', 12) + path('M41 121Q97 40 142 88T216 49', 'none', water, 15)
      + route('M55 39 105 142H199') + pin(148, 76) + circle(276, 91, 42, paper) + circle(276, 91, 34, '#a4cac8')
      + move(276, 91, '<g class="needle">' + path('M0-27 10 0 0 27-10 0Z', ink) + path('M0-27 10 0H-10Z', coral) + '</g>'),
    () => hill(3, 69) + house(222, 92,.85) + tree(291, 103,.75) + layer(rect(125, 37, 72, 12, ink, 6)
      + circle(135, 38, 16, '#91c4bb') + circle(188, 38, 16, '#91c4bb') + rect(151, 46, 24, 13, coral, 3))
      + path('M159 61 122 141h82l-36-80Z', '#7ce1b85c'),
    () => [0, 1, 2].map(i => move(38 + i * 40, 104 - i * 30, layer(
      path('M0 23 92 0l131 22-92 25Z', [water, gold, mint][i]) + dash('M20 24 90 9l108 15', ink), 'unstack'))).join(''),
  ],
  enquiry: [
    () => rect(44, 31, 229, 124, paper, 9) + path('M50 64 135 136l61-85 73 48', 'none', water, 12)
      + route('M72 119 147 42l73 99') + layer(pin(163, 76), 'rise') + circle(268, 111, 34, '#bdede5')
      + path('m291 136 30 30m-19-56a32 32 0 1 1-64 0 32 32 0 0 1 64 0Z', 'none', ink, 6),
    () => house(42, 56) + house(271, 68,.8) + rect(0, 113, 360, 48, ink)
      + [124, 134, 144, 154].map(y => rect(167, y, 51, 5, paper, 2)).join('')
      + layer(car(225, 121), 'travel') + layer(person(144, 84), 'float') + dash('M9 165h343', water),
    () => path('M49 37v112h259M49 121h259M49 93h259M49 65h259', 'none', '#a4c3bd', 2)
      + dash('M84 117 179 96l101-37', '#176a59')
      + [12, 19, 31].map((value, i) => move(84 + i * 98, [117,96,59][i],
        layer(circle(0, 0, 8, coral) + chartText(0, -15, value + ' mm'), 'rise'))).join(''),
  ],
  gorge: [
    () => hill(-27, 52) + hill(208, 51, '#72a9aa') + waves(135) + house(46, 80,.7) + tree(281, 92,.8)
      + layer(move(163, 139, path('M0 0h59l-12 13H13Z', ink) + rect(16,-14,26,13,gold,2)), 'travel'),
    () => waves(143) + factory(64, 61) + factory(227, 65,.8)
      + path('M61 144Q174 55 302 144M61 144h245M96 119v24m43-45v45m42-50v50m42-44v44m38-22v22', 'none', ink, 4)
      + layer(circle(124, 47, 9, '#91a9a9') + circle(138, 42, 8, '#a9bebe') + circle(145, 30, 6, '#bdceca'), 'rise'),
    () => hill(-20, 72) + hill(208, 64, '#7db7a0') + waves(149)
      + path('M34 146Q169 37 319 146M34 146h285M75 115v31m43-55v55m51-65v65m48-56v56m55-31v31', 'none', ink, 5)
      + layer(person(149, 79, gold) + person(179, 83, coral), 'travel'),
  ],
  river: [
    () => tree(25, 66) + tree(278, 65) + waves(103) + layer(move(89, 121,
      path('M0 0h28v5h9v11h-9v5H0Z', gold) + rect(3, 3, 12, 15, '#f58f79', 3)), 'travel'),
    () => waves(115) + layer(path('M105 91q27-17 48 3 14-20 36-16-14 11-23 26l14 7-23 5q-26-2-39-11l-20 1z', paper)
      + circle(166, 99, 2, ink), 'float') + move(222,128,rect(0,0,31,12,gold,4)) + move(57,145,rect(0,0,23,11,coral,4)),
    () => waves(141) + person(51, 80) + person(273, 79, gold)
      + layer(rect(94, 31, 82, 38, paper, 12) + rect(185, 51, 77, 39, mint, 12)
      + dash('M108 49h50m40 20h51', ink), 'rise'),
  ],
  travel: [
    () => hill(-22, 61) + house(257, 49, 1.3) + rect(0, 113, 360, 46, ink, 4)
      + dash('M8 138h340') + layer(bus(95, 103, gold, .9) + car(10, 121), 'travel')
      + person(226, 77, coral),
  ],
  traffic: [
    () => house(249, 41,1.45) + rect(0, 112, 360, 48, ink) + dash('M0 142h350')
      + layer(car(11, 121) + car(93, 121, gold) + car(175, 121, mint),'traffic') + person(256, 78),
    () => rect(76, 25, 209, 136, paper, 10) + rect(98, 44, 86, 12, '#578f85', 4)
      + rect(98, 73, 146, 8, '#9bbeb5', 3) + rect(98, 92, 118, 8, '#9bbeb5', 3)
      + layer(circle(223, 115, 24, gold) + path('m210 115 8 8 16-19', 'none', ink, 4),'rise'),
    () => person(52, 108) + person(266, 109, gold) + rect(89, 39, 182, 75, paper, 18)
      + path('m132 106-16 19 40-15',paper) + layer(path('M112 77h19l7-12 10 25 11-35 12 42 12-26 9 9h52','none','#1c8e75',4),'pulse'),
  ],
  shopping: [
    () => rect(35, 49, 289, 97, '#b5d7ce', 13) + path('M44 51h272l-14-22H59Z', coral)
      + [0,1,2].map(i => rect(59 + 83*i,69,64,63,paper,8)).join('')
      + layer(packageBox(103, 82) + packageBox(196, 83, mint), 'float'),
    () => [61, 179, 296].map((x,i) => circle(x, 93, 35, [mint, gold, coral][i])).join('')
      + dash('M96 93h47m71 0h48', ink) + layer(path('M44 92l12 12 23-26m83 16h34m-17-17v34m102-22 20 20 21-29', 'none', ink, 5), 'rise'),
    () => packageBox(41, 79) + packageBox(150, 73, mint) + packageBox(257, 85, '#92bfdc')
      + layer(path('M37 64h281m-141 0-10 16h22Z','none',ink,4),'pulse'),
  ],
  buses: [
    () => rect(0, 135, 360, 35, ink) + layer(bus(109, 104), 'travel') + person(54, 83) + person(288, 82, mint)
      + rect(38, 66, 32, 20, paper, 7) + rect(281, 65, 33, 20, mint, 7),
    () => hill(-30,76) + hill(217,71, '#9bbca9') + route('M37 120Q117 46 181 105T312 101')
      + dash('M42 120Q117 46 181 105T308 101', gold) + pin(53, 89) + pin(169, 82, water)
      + pin(286, 71) + layer(bus(141, 116, gold, .53), 'travel'),
    () => rect(76, 26, 208, 135, paper, 12) + rect(100, 47, 104, 11, '#518779', 4)
      + rect(100, 72, 151, 8,'#afd2c7',3) + rect(100, 89, 141, 8,'#afd2c7',3)
      + layer(bus(193, 111, gold, .53),'rise'),
  ],
  internet: [
    () => screen(50, 77) + screen(226, 77) + layer(wifi(62, 22), 'pulse') + wifi(237, 22)
      + path('m247 33 41 21','none',coral,4),
    () => person(42, 90) + house(131, 77,.85) + globe(253,55,.9)
      + dash('M71 103h54m59 0h62', ink) + layer(wifi(132, 25),'pulse'),
    () => globe(85, 36,1.25) + rect(227, 43, 66, 95, paper, 6)
      + [64, 83, 102].map(y => rect(237,y,43,7,'#639a8d',3)).join('')
      + layer(path('m254 120 5 6 13-14','none','#19765f',4),'rise'),
  ],
  air: [
    () => person(43,90) + house(142,78) + globe(248,58,.88)
      + dash('M70 103h69m54 0h48', ink) + layer(circle(86,58,5,coral)+circle(117,72,4,gold)+circle(207,52,7,water), 'float'),
    () => factory(63,75,.8) + house(169,103,.65) + car(244,133)
      + layer([0,1,2,3,4,5,6].map(i => circle(71+i*33, 59 + (i%3)*13, (i%3)+4, ['#7a9c9d', '#e9a076'][i%2])).join(''), 'rise'),
    () => globe(22,51,.85) + factory(272,76,.72) + rect(130,38,95,109,paper,8)
      + dash('M103 89h25m97 0h37',ink)
      + layer(path('M148 68h57m-57 17h46m-46 17h52m-52 17h32', 'none','#327a70',4),'rise'),
  ],
};

export function diagram(topic, step, t, label) {
  const figure = document.createElement('div');
  figure.className = 'diagram';
  const draw = topic === 'travel' && step > 0 ? graph(step, t) : scenes[topic][step]();
  // Shapes are local authored markup. The accessible name is set through the DOM.
  figure.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 184" role="img">
    <rect width="360" height="184" rx="18" fill="#d8eee7"/>
    <circle cx="316" cy="36" r="22" fill="#f8e3af" opacity=".55"/>${draw}</svg>`;
  figure.firstElementChild.setAttribute('aria-label', label);
  return figure;
}
