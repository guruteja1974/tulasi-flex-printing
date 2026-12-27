import { C, E, G, GOLD, INK, L, ORANGE, P, PINK, PURPLE, R, RED, T, VIOLET, at, glow, inset, lift, outdoors, road, room, shade, times } from './draw.js';
import { design, lines } from './designs.js';
import { lotus, person, woman } from './icons.js';

// Whole scenes that many products share. (x, y) is a top left corner unless a comment says otherwise.

export const pole = (x, y, h, colour = '#8a93a3', w = 9) => R(x - w / 2, y, w, h, colour, 2) + R(x - w / 2, y, w / 3, h, '#fff', 2, 'opacity=".35"');
export const eyelet = (x, y, r = 6) => C(x, y, r, 'url(#silver)', 'stroke="#6b7280" stroke-width="1"') + C(x, y, r * 0.45, '#3a3f4a');

// A banner tied between two poles.
export function banner(art, { place = outdoors(), x = 70, y = 62, w = 340, h = 150, over = '', cloth = '' } = {}) {
  const knots = [[x, y, -1], [x + w, y, 1], [x, y + h, -1], [x + w, y + h, 1]];
  return place + pole(x - 24, y - 26, 300 - y, '#9a6a3c') + pole(x + w + 24, y - 26, 300 - y, '#9a6a3c') +
    knots.map(([a, b, side]) => L(`M${a + side * 24} ${b + (b > y ? 8 : -8)}L${a} ${b}`, '#f4f4f4', 2.5)).join('') +
    lift(design(x, y, w, h, art), cloth) + knots.map(([a, b, side]) => eyelet(a - side * 8, b + (b > y ? -8 : 8), 4)).join('') + over;
}

// A large board on steel legs beside the road.
export const hoarding = (art, { place = road(), x = 66, y = 38, w = 348, h = 156, lamps = true } = {}) =>
  place + [0.14, 0.38, 0.62, 0.86].map((f) => R(x + w * f - 5, y + h, 10, 258 - y - h, '#4a5162')).join('') +
  L(`M${x + w * 0.14} ${y + h + 6}L${x + w * 0.38} 254M${x + w * 0.62} 254L${x + w * 0.86} ${y + h + 6}`, '#4a5162', 4) +
  lift(R(x - 7, y - 7, w + 14, h + 14, '#3b4252', 3), design(x, y, w, h, art)) + R(x - 14, y + h + 7, w + 28, 7, '#6b7385') +
  (lamps ? times(4, (i) => L(`M${x + 44 + i * (w - 88) / 3} ${y - 6}v-14h8`, '#3b4252', 3) + E(x + 54 + i * (w - 88) / 3, y - 18, 9, 5, GOLD)) : '');

// A shop front. `sign` draws the board at the top.
export function shop(sign, { wall = '#e9d9c3', inside = '#fff0c9', shut = '#5b4a78', goods = true } = {}) {
  return R(0, 0, 480, 320, wall) + R(0, 292, 480, 28, '#a9a3b5') +
    R(48, 158, 246, 134, inside) + (goods ? times(2, (r) => R(58, 204 + r * 40, 226, 5, '#a8703a') + times(9, (i) => R(64 + i * 24, 204 + r * 40 - 12 - ((i * 7 + r * 5) % 4) * 4, 16, 12 + ((i * 7 + r * 5) % 4) * 4, [ORANGE, PINK, '#1f5fd0', '#1c8a43', GOLD][(i + r) % 5], 2))) : '') +
    R(48, 158, 246, 134, 'url(#glass)', 0, 'opacity=".22"') + R(48, 158, 246, 134, 'none', 0, `stroke="${shut}" stroke-width="7"`) + R(168, 158, 5, 134, shut) +
    R(318, 158, 114, 134, shut) + R(328, 168, 94, 124, '#cfe7f7') + R(336, 222, 6, 32, '#fff', 3) + sign;
}
export const signOn = (art, { x = 44, y = 34, w = 392, h = 96, edge = '#3a2a55', lit = '' } = {}) =>
  lift(R(x - 6, y - 6, w + 12, h + 12, edge, 5)) + (lit ? glow(R(x, y, w, h, lit, 2)) : '') + design(x, y, w, h, art);

// Raised letters around (x, y).
export function letters(text, x, y, size, face, { side = '#7b1450', deep = 7, room: space = 380, halo = '', serif = false } = {}) {
  const put = (dx, dy, fill, more = '') => T(text, x + dx, y + dy, size, fill, { room: space, serif, more });
  return (halo ? glow(put(0, 0, halo, `stroke="${halo}" stroke-width="7"`)) : '') + times(deep, (i) => put(deep - i, deep - i, side)) + put(0, 0, face);
}

// A sheet, card or board lying on a table or fixed on a wall, centred on (x, y).
export const sheet = (x, y, w, h, body, { turn = 0, fill = '#fff', rx = 3 } = {}) =>
  G(`translate(${x} ${y}) rotate(${turn})`, lift(R(-w / 2, -h / 2, w, h, fill, rx)), body);
export const print = (x, y, w, h, art, { turn = 0, edge = 0, rx = 3 } = {}) =>
  sheet(x, y, w + edge * 2, h + edge * 2, design(-w / 2, -h / 2, w, h, art), { turn, rx });

// Paper with a printed heading. `rows` makes a bill table.
export function paper(x, y, w, h, { title = 'TULASI STORES', icon, tone = PURPLE, label = '', rows = 0, turn = 0, fill = '#fff', body = '', number = '' } = {}) {
  const l = -w / 2;
  const t = -h / 2;
  const top = t + h * 0.24;
  return sheet(x, y, w, h, [
    R(l, t, w, h * 0.17, tone), icon ? at(l + w * 0.13, t + h * 0.085, (h * 0.13) / (icon === lotus ? 150 : 100), icon()) : '',
    T(title, icon ? w * 0.08 : 0, t + h * 0.085, h * 0.075, '#fff', { room: w * 0.66 }),
    label ? R(-w * 0.24, top - h * 0.035, w * 0.48, h * 0.075, tone, 4) + T(label, 0, top, h * 0.05, '#fff', { room: w * 0.44 }) : '',
    number ? T(number, w * 0.38, top, h * 0.045, RED) : '',
    rows
      ? R(l + w * 0.07, top + h * 0.09, w * 0.86, h * 0.07, tone, 0, 'opacity=".2"') + times(rows, (i) => R(l + w * 0.07, top + h * 0.16 + (i * h * 0.4) / rows, w * 0.86, 1, tone)) +
        R(l + w * 0.07, top + h * 0.09, w * 0.86, h * 0.47, 'none', 0, `stroke="${tone}" stroke-width="1.500"`) + [0.16, 0.6, 0.76].map((f) => R(l + w * f, top + h * 0.09, 1.2, h * 0.47, tone)).join('') +
        T('Total', w * 0.16, t + h * 0.86, h * 0.045, tone) + L(`M${w * 0.2} ${t + h * 0.94}h${w * 0.22}`, tone, 1)
      : body || lines(l + w * 0.1, top + h * 0.12, w * 0.8, Math.floor((h * 0.5) / 11), 11),
    body && rows ? body : '',
  ].join(''), { turn, fill });
}
// A pad or book: the same paper with more leaves under it.
export const pad = (x, y, w, h, options = {}) =>
  times(3, (i) => sheet(x + 9 - i * 3, y + 9 - i * 3, w, h, '', { turn: options.turn ?? 0, fill: ['#f6d4e2', '#d9ecff', '#fff6c8'][i] })) + paper(x, y, w, h, options) +
  G(`translate(${x} ${y}) rotate(${options.turn ?? 0})`, R(-w / 2, -h / 2 - 5, w, 10, options.spine ?? '#3a2a55', 2));

export const book = (x, y, w, h, art, { turn = -6, pages = '#f3ead9', thick = 14 } = {}) =>
  G(`translate(${x} ${y}) rotate(${turn})`, lift(R(-w / 2 + thick, -h / 2 + thick * 0.7, w, h, '#3a2a55', 4), R(-w / 2 + thick - 3, -h / 2 + thick * 0.55, w - 2, h - 3, pages, 2)), design(-w / 2, -h / 2, w, h, art), R(-w / 2, -h / 2, 9, h, '#000', 0, 'opacity=".22"'));
export const openBook = (x, y, w, h, left, right) =>
  lift(P(`M${x} ${y - h / 2}Q${x - w / 4} ${y - h / 2 - 16} ${x - w / 2} ${y - h / 2}V${y + h / 2}Q${x - w / 4} ${y + h / 2 - 16} ${x} ${y + h / 2}Q${x + w / 4} ${y + h / 2 - 16} ${x + w / 2} ${y + h / 2}V${y - h / 2}Q${x + w / 4} ${y - h / 2 - 16} ${x} ${y - h / 2}z`, '#fff')) +
  G(`translate(${x - w / 4} ${y})`, left) + G(`translate(${x + w / 4} ${y})`, right) + R(x - 1.5, y - h / 2, 3, h, '#000', 0, 'opacity=".18"');

// Boards with a visible edge, seen a little from the side.
export const slab = (x, y, w, h, face, { deep = 12, side = '#d8d3e0', under = '#b9b2c6' } = {}) =>
  lift(P(`M${x + w} ${y}l${deep} ${-deep * 0.6}v${h}l${-deep} ${deep * 0.6}z`, side), P(`M${x} ${y}l${deep} ${-deep * 0.6}h${w}l${-deep} ${deep * 0.6}z`, under), R(x, y, w, h, '#fff')) + face;
export const boardOf = (art, { x = 96, y = 62, w = 280, h = 190, ...edge } = {}) => slab(x, y, w, h, design(x, y, w, h, art), edge);
export const easel = (x, y, h, colour = '#a8703a') => L(`M${x} ${y}L${x - h * 0.3} ${y + h}M${x} ${y}L${x + h * 0.3} ${y + h}M${x} ${y}V${y + h * 0.9}`, colour, 8);

// Standing displays. (x) is the middle, (y) the floor.
export const rollup = (x, y, w, h, art) => shade(x, y + 4, w * 0.75) + lift(design(x - w / 2, y - h, w, h, art)) + R(x - w / 2 - 6, y - 10, w + 12, 13, 'url(#silver)', 4) + R(x - w / 2 - 2, y - h - 4, w + 4, 6, 'url(#silver)', 2) + R(x - w / 2 - 2, y + 1, 18, 5, '#555', 2) + R(x + w / 2 - 16, y + 1, 18, 5, '#555', 2);

// People and tools
export const standing = (x, y, s, shirt) => at(x, y, s, R(-27, 88, 23, 66, '#2b3a63', 4), R(4, 88, 23, 66, '#2b3a63', 4), R(-46, 46, 92, 50, shirt, 5), person(shirt), R(-60, 24, 17, 58, shirt, 8), R(43, 24, 17, 58, shirt, 8), C(-52, 86, 8, '#c58a5c'), C(52, 86, 8, '#c58a5c'));
export const standingWoman = (x, y, s, dress) => at(x, y, s, P('M-40 44H40L58 154H-58z', dress), woman(dress), P('M-34 10Q10 60 44 150L58 154L46 48L24 12z', GOLD, 'opacity=".85"'), R(-58, 24, 16, 56, dress, 8), C(-50, 84, 8, '#c58a5c'));
export const worker = (x, y, s, shirt = ORANGE, helmet = GOLD) => at(x, y, s, R(-26, 44, 22, 66, '#2b3a63', 6), R(4, 44, 22, 66, '#2b3a63', 6), person(shirt), P('M-27-26C-27-60 27-60 27-26z', helmet), R(-32, -29, 64, 7, helmet, 3), R(-20, 14, 8, 36, '#ffe14d'), R(12, 14, 8, 36, '#ffe14d'));
export const arm = (x1, y1, x2, y2, shirt = ORANGE) => L(`M${x1} ${y1}L${x2} ${y2}`, shirt, 14) + C(x2, y2, 8, '#c58a5c');
export const ladder = (x, y, h, w = 44) => L(`M${x} ${y}V${y + h}M${x + w} ${y}V${y + h}`, '#d9a441', 6) + times(Math.floor(h / 24), (i) => L(`M${x} ${y + 14 + i * 24}h${w}`, '#d9a441', 5));

// Things people hold or wear
export const mug = (x, y, s, art, { body = '#fff', inner = '#e6e0ee' } = {}) => at(x, y, s, shade(6, 86, 96, 12), `<path d="M66-40C118-46 118 48 62 44" fill="none" stroke="${body}" stroke-width="17"/><path d="M66-40C118-46 118 48 62 44" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="17"/>`, P('M-70-72V66Q-70 84 0 84T70 66V-72z', body), art, P('M-70-72V66Q-70 84 0 84T70 66V-72z', 'url(#round)', 'opacity=".55"'), E(0, -72, 70, 13, body), E(0, -72, 62, 9, inner));
export const tee = (x, y, s, colour, art = '', trim = 'rgba(0,0,0,.14)') => at(x, y, s, lift(P('M-34-90Q0-66 34-90L74-74L112-26L78-4L64-20V98H-64V-20L-78-4L-112-26L-74-74z', colour)), L('M-34-90Q0-62 34-90', trim, 7), L('M-64-20L-60-44M64-20L60-44', trim, 3), art);
export const capHat = (x, y, s, colour, art = '') => at(x, y, s, shade(20, 48, 110, 9), P('M-86 30C-92-70 66-82 74 28z', colour), P('M56 18C104 14 138 30 142 44C104 40 70 40 20 42z', colour), P('M56 18C104 14 138 30 142 44C104 40 70 40 20 42z', '#000', 'opacity=".22"'), L('M-6-46C-30-20-36 6-34 30', 'rgba(0,0,0,.18)', 3), C(-4, -47, 6, '#fff', 'opacity=".7"'), art);
export const frame = (x, y, w, h, body, { edge = 'url(#gold)', wide = 14, mat = '#fff' } = {}) => lift(R(x - w / 2 - wide, y - h / 2 - wide, w + wide * 2, h + wide * 2, edge, 3)) + R(x - w / 2, y - h / 2, w, h, mat) + G(`translate(${x} ${y})`, body);
export const bagOf = (x, y, w, h, art, { body = '#fff', handle = '#8a5a2b' } = {}) => shade(x, y + h / 2 + 3, w * 0.62) + L(`M${x - w * 0.22} ${y - h / 2}C${x - w * 0.22} ${y - h / 2 - 54} ${x + w * 0.22} ${y - h / 2 - 54} ${x + w * 0.22} ${y - h / 2}`, handle, 6) + lift(R(x - w / 2, y - h / 2, w, h, body, 2)) + P(`M${x + w / 2} ${y - h / 2}l20 12v${h - 16}l-20 4z`, body) + P(`M${x + w / 2} ${y - h / 2}l20 12v${h - 16}l-20 4z`, '#000', 'opacity=".2"') + G(`translate(${x} ${y})`, art);
export const boxOf = (x, y, w, h, art, { top = '#f6c77a', side = '#a55d16', deep = 40 } = {}) => shade(x + deep / 2, y + h + 2, w * 0.7) + P(`M${x - w / 2} ${y}l${deep} ${-deep * 0.6}h${w}l${-deep} ${deep * 0.6}z`, top) + P(`M${x + w / 2} ${y}l${deep} ${-deep * 0.6}v${h}l${-deep} ${deep * 0.6}z`, side) + design(x - w / 2, y, w, h, art);
export const hangingFlag = (x, y, w, h, art) => lift(P(`M${x} ${y}h${w}v${h}l${-w / 2} 22l${-w / 2}-22z`, art.bg ?? VIOLET)) + design(x, y, w, h, { ...art, plain: true });

export const wavy = (x, y, w, h, bands, art = '') => {
  const q = h * 0.12;
  const one = h / bands.length;
  return lift(bands.map((colour, i) => { const a = y + i * one; return P(`M${x} ${a}q${w / 4}-${q} ${w / 2} 0t${w / 2} 0v${one + 0.6}q${-w / 4} ${q} ${-w / 2} 0t${-w / 2} 0z`, colour); }).join('')) + art;
};
export const computer = (body) => room('#e6ecfa', '#c9b596') + R(205, 236, 70, 26, '#8a93a3') + R(168, 258, 144, 9, '#6b7385', 4) + lift(R(70, 22, 340, 216, '#1d1730', 10)) + inset(80, 32, 320, 196, R(0, 0, 320, 196, '#f0edf6') + R(0, 0, 320, 18, '#3a2a55') + C(11, 9, 3.5, RED) + C(22, 9, 3.5, GOLD) + C(33, 9, 3.5, '#3bbf6b') + R(0, 18, 24, 178, '#ded7ea') + times(7, (i) => R(6, 27 + i * 22, 12, 12, [PURPLE, PINK, ORANGE, '#1f5fd0', '#1c8a43', GOLD, INK][i], 3)) + R(286, 18, 34, 178, '#ded7ea') + times(6, (i) => R(292, 28 + i * 24, 22, 15, [RED, ORANGE, GOLD, '#1c8a43', '#1f5fd0', PINK][i], 2)) + body) + R(120, 280, 200, 20, '#f6f4fa', 5) + times(12, (i) => R(127 + i * 16, 285, 11, 9, '#cfc6de', 2)) + E(362, 290, 14, 18, '#f6f4fa');
// A design open on the computer, centred in the drawing area.
export const onScreen = (w, h, art) => computer(sheet(155, 107, w, h, typeof art === 'string' ? art : design(-w / 2, -h / 2, w, h, art)) + L(`M${155 - w / 2 - 5} ${107 - h / 2 - 5}h${w + 10}v${h + 10}h${-w - 10}z`, '#1f8bff', 1.2, 'stroke-dasharray="4 3"') + [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => R(152 + a * (w / 2 + 5), 104 + b * (h / 2 + 5), 6, 6, '#fff', 0, 'stroke="#1f8bff"')).join(''));
