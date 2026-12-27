import { C, CREAM, E, G, GOLD, INK, L, ORANGE, P, PINK, R, RED, T, at, inset, times } from './draw.js';
import { flower, lotus } from './icons.js';

// A printed design of any size: `title`, `sub`, an `icon` and colours. `at (x, y)` is its top left corner.
export function design(x, y, w, h, { title = 'TULASI', sub = '', icon = lotus, bg = 'url(#brand)', wave = ORANGE, ink = '#fff', subInk = ink, plain = false, more = '' } = {}) {
  const wide = w > h * 1.25;
  const k = Math.min(w, h);
  const iconSize = wide ? Math.min(h * 0.62, w * 0.26) : Math.min(w * 0.5, h * 0.3);
  // The lotus is much wider than the other drawings.
  const fit = icon === lotus && wide ? 0.66 : 1;
  const middle = wide && icon ? w * 0.64 : w / 2;
  const space = wide && icon ? w * 0.62 : w * 0.86;
  const two = title.includes('|');
  const top = wide || !icon ? h * (sub ? 0.4 : 0.47) : h * (two ? 0.51 : 0.54);
  return inset(x, y, w, h, [
    R(0, 0, w, h, bg),
    plain ? '' : P(`M0 ${h * 0.84}C${w * 0.3} ${h * 0.68} ${w * 0.55} ${h * 1.02} ${w} ${h * 0.74}V${h}H0z`, wave) + P(`M0 ${h * 0.93}C${w * 0.35} ${h * 0.8} ${w * 0.6} ${h * 1.06} ${w} ${h * 0.86}V${h}H0z`, GOLD),
    icon ? at(wide ? w * 0.17 : w / 2, wide ? h * 0.45 : h * 0.22, (iconSize * fit) / 100, icon()) : '',
    T(title, middle, top, k * (wide ? (two && sub ? 0.21 : 0.3) : two && sub ? 0.2 : 0.24), ink, { room: space }),
    sub ? T(sub, middle, wide ? h * 0.68 : h * 0.74, k * 0.12, subInk, { room: space }) : '',
  ].join(''), more);
}

export const lines = (x, y, w, count, gap = 10, colour = '#b9aecb') =>
  times(count, (i) => R(x, y + i * gap, i === count - 1 ? w * 0.6 : w, 3, colour, 1.5));

const corners = (w, h, draw) =>
  [[-1, -1, 0], [1, -1, 90], [1, 1, 180], [-1, 1, 270]].map(([a, b, turn]) => G(`translate(${(a * w) / 2} ${(b * h) / 2}) rotate(${turn})`, draw())).join('');

const decorations = {
  none: () => '',
  line: (w, h, colour) => R(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 'none', 3, `stroke="${colour}" stroke-width="2"`),
  double: (w, h, colour) => decorations.line(w, h, colour) + R(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 'none', 2, `stroke="${colour}" stroke-width="1"`),
  flowers: (w, h, colour) =>
    decorations.line(w, h, colour) + [[-1, -1], [1, 1]].map(([a, b]) => at(a * (w / 2 - 20), b * (h / 2 - 22), 0.5, flower()) + at(a * (w / 2 - 52), b * (h / 2 - 14), 0.3, flower('#f4a6bd')) + at(a * (w / 2 - 12), b * (h / 2 - 58), 0.3, flower('#f7c06a'))).join(''),
  marigold: (w, h) => times(9, (i) => at(-w / 2 + 12 + (i * (w - 24)) / 8, -h / 2 + 12 + Math.sin((i / 8) * Math.PI) * 15, 0.22, flower(i % 2 ? ORANGE : '#ffc400', '#e06a00'))),
  henna: (w, h, colour) => decorations.line(w, h, colour) + inset(-w / 2, -h / 2, w, h, G(`translate(${w / 2} ${h / 2})`, corners(w, h, () => times(3, (i) => `<circle cx="10" cy="10" r="${16 + i * 11}" fill="none" stroke="${colour}" stroke-width="2" stroke-dasharray="${2 + i * 2} 4"/>`)))),
  arch: (w, h, colour) => P(`M${-w / 2 + 12} ${h / 2 - 12}V${-h / 2 + 62}C${-w / 2 + 14} ${-h / 2 + 40} -26 ${-h / 2 + 40} 0 ${-h / 2 + 12}C26 ${-h / 2 + 40} ${w / 2 - 14} ${-h / 2 + 40} ${w / 2 - 12} ${-h / 2 + 62}V${h / 2 - 12}z`, 'none', `stroke="${colour}" stroke-width="3"`),
};

// A wedding card around (0, 0).
export function card({ w = 176, h = 236, bg = CREAM, ink = '#9c1c3c', line = '#c9962f', deco = 'line', icon, iconY, names = 'Sai & Navya', head = 'Wedding Invitation', foot = '10 February', body = '', iconSize = 0.5 } = {}) {
  const wide = w > h;
  const short = icon || h < 190;
  return [
    R(-w / 2, -h / 2, w, h, bg, 4),
    decorations[deco](w, h, line),
    body,
    icon ? at(0, iconY ?? -h * 0.25, iconSize, icon()) : '',
    T(head, 0, icon ? h * (wide ? 0.02 : -0.07) : -h * (short ? 0.25 : 0.2), 13, ink, { room: w * 0.74 }),
    T(wide ? names : names.replace(' & ', short ? ' &|' : '|&|'), 0, icon ? h * 0.17 : h * 0.03, Math.min(27, h * 0.15), ink, { room: w * 0.8, serif: true }),
    foot ? T(foot, 0, h * (wide ? 0.34 : 0.39), 11, ink, { room: w * 0.6 }) : '',
  ].join('');
}

export const couplePhoto = (w, h, couple) => inset(-w / 2, -h / 2, w, h, R(0, 0, w, h, '#ffd9a8') + C(w * 0.75, h * 0.25, h * 0.13, '#fff1c9') + P(`M0 ${h}V${h * 0.7}Q${w / 2} ${h * 0.5} ${w} ${h * 0.72}V${h}z`, '#d98b4a') + at(w / 2, h * 0.58, Math.min(w, h) / 118, couple()));
// One month, centred on x = 0.
export const calendar = (w, month, tone = RED) => T(month, 0, 0, 17, tone) + times(7, (i) => T('SMTWTFS'[i], (i - 3) * (w / 7.4), 20, 10, i ? INK : RED)) + times(30, (i) => T(String(i + 1), (((i + 4) % 7) - 3) * (w / 7.4), 36 + Math.floor((i + 4) / 7) * 14, 9.5, (i + 4) % 7 ? INK : RED));
export const ribbonBow = (colour = PINK) => P('M0 0C-44-32-46 24 0 0C44-32 46 24 0 0z', colour) + L('M0 0L-15 34M0 0L15 34', colour, 7) + E(0, 0, 7, 7, colour);
export const signature = (x, y, colour = INK) => L(`M${x} ${y}q8-18 14-2t12-6q6-8 10 4t16-4`, colour, 2);
