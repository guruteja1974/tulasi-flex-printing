import { C, GOLD, L, P, R, RED, lift, road, shade, times } from './draw.js';
import { design } from './designs.js';

// Side views standing on the road. `art` is text drawn over the body, cut to the body's outline.
const wheel = (x, y, r) => C(x, y, r, '#20222b') + C(x, y, r * 0.56, '#c9ced8') + C(x, y, r * 0.2, '#6b7385');
let clips = 0;
const painted = (outline, colour, art) => {
  const id = `body${(clips += 1)}`;
  return `<clipPath id="${id}"><path d="${outline}"/></clipPath>` + lift(P(outline, colour)) + `<g clip-path="url(#${id})">${art}</g>`;
};
const windows = '#bfe3f7';

export const car = (art = '', { colour = '#fff', place = road(), glassArt = '' } = {}) =>
  place + shade(240, 276, 190, 12) +
  painted('M46 252V206Q48 186 74 182L132 172L178 122Q186 114 200 114H312Q326 114 336 122L378 170L420 178Q438 182 438 204V252z', colour, art) +
  P('M150 172L188 129H242V172z', windows) + P('M252 172V129H314L354 172z', windows) + glassArt + L('M247 122V246M140 180V246M362 180V240', 'rgba(0,0,0,.25)', 2) +
  R(204, 188, 24, 5, '#444', 2) + R(306, 188, 24, 5, '#444', 2) + R(48, 198, 18, 14, GOLD, 5) + R(424, 194, 14, 18, RED, 4) + wheel(116, 252, 30) + wheel(364, 252, 30);

export const van = (art = '', { colour = '#fff', place = road(), side = '' } = {}) =>
  place + shade(240, 278, 196, 12) + painted('M42 256V196L92 118Q100 92 124 92H428Q440 92 440 106V256z', colour, art) +
  P('M66 188L104 122H142V188z', windows) + L('M152 100V250', 'rgba(0,0,0,.2)', 2) + side + R(42, 214, 16, 16, GOLD, 4) + R(430, 206, 10, 24, RED, 2) + wheel(112, 256, 28) + wheel(372, 256, 28);

export const bus = (art = '', { colour = '#ffb300', place = road() } = {}) =>
  place + shade(240, 280, 222, 12) + painted('M22 260V92Q22 74 40 74H446Q460 74 460 92V260z', colour, art) +
  times(6, (i) => R(88 + i * 60, 94, 50, 48, windows, 5)) + R(34, 94, 42, 78, windows, 5) + R(36, 180, 38, 74, 'rgba(0,0,0,.15)', 3) + R(22, 222, 10, 18, '#fff3b0', 3) + R(450, 214, 10, 24, RED, 2) + wheel(124, 260, 27) + wheel(376, 260, 27);

export const truck = (panel, { cab = '#e0531f', place = road(), x = 150, y = 72, w = 296, h = 162 } = {}) =>
  place + shade(240, 280, 216, 12) + R(120, 232, 326, 18, '#3b4252') + lift(R(x, y, w, h, '#fff', 3)) + (typeof panel === 'string' ? panel : design(x, y, w, h, panel)) + R(x, y, w, h, 'none', 3, 'stroke="#7b8496" stroke-width="4"') +
  lift(P('M32 250V176L58 122Q62 114 74 114H140V250z', cab)) + P('M48 176L70 128H112V176z', windows) + R(32, 208, 14, 16, GOLD, 3) + L('M118 122V244', 'rgba(0,0,0,.25)', 2) + wheel(84, 256, 26) + wheel(330, 256, 26) + wheel(392, 256, 26);

export const auto = ({ hood = '#1b1b1b', hoodArt = '', colour = '#ffc400', art = '', place = road() } = {}) =>
  place + shade(240, 280, 150, 11) + painted('M116 250Q104 206 136 176L150 168H176V214H254V168H350Q366 200 360 250z', colour, art) +
  lift(P('M146 170Q152 82 196 76H330Q356 78 356 170H340V112H262V170H252V112H190L168 170z', hood)) + P('M176 168L194 114H200V168z', windows) + hoodArt + R(268, 118, 66, 50, '#4a3b2a', 4) + R(262, 168, 8, 72, 'rgba(0,0,0,.2)') + R(186, 206, 68, 9, '#4a3b2a', 3) + C(124, 208, 8, '#fff6c8', 'stroke="#555" stroke-width="2"') + wheel(150, 256, 24) + wheel(324, 256, 24);

export const autoBack = (panel, { place = road(), colour = '#ffc400', hood = '#1b1b1b' } = {}) =>
  place + shade(240, 288, 124, 12) + wheel(158, 266, 20) + wheel(322, 266, 20) + lift(P('M138 140Q142 34 200 28H280Q338 34 342 140z', hood)) + R(186, 54, 108, 56, windows, 10) + lift(R(132, 138, 216, 122, colour, 12)) + panel + R(140, 226, 18, 22, RED, 4) + R(322, 226, 18, 22, RED, 4) + R(204, 236, 72, 18, '#fff', 2);

export const carBack = (glass, { place = road(), colour = '#d5dae4', low = '' } = {}) =>
  place + shade(240, 290, 168, 12) + R(108, 250, 46, 40, '#20222b', 8) + R(326, 250, 46, 40, '#20222b', 8) + lift(P('M84 262V178Q86 160 108 154L140 74Q146 58 164 58H316Q334 58 340 74L372 154Q394 160 396 178V262Q396 270 386 270H94Q84 270 84 262z', colour)) +
  P('M122 152L152 80Q154 72 164 72H316Q326 72 328 80L358 152z', '#26324a') + glass + R(92, 178, 44, 24, RED, 6) + R(344, 178, 44, 24, RED, 6) + R(196, 218, 88, 24, '#fff', 3) + L('M88 212H392', 'rgba(0,0,0,.18)', 2) + low;

export const scooter = (art = '', colour = '#d3202f') =>
  road() + shade(240, 282, 150, 10) + wheel(140, 254, 30) + wheel(346, 254, 30) + L('M168 100L140 246', '#5b6373', 9) + L('M146 96L190 104', '#222', 8) + C(158, 118, 14, '#fff6c8', 'stroke="#555" stroke-width="3"') +
  painted('M160 124L190 132L200 222H262Q270 176 300 170H378Q396 200 372 236H330Q312 214 290 246H176Q150 240 158 200z', colour, art) + P('M268 170Q280 150 320 152L392 148Q396 168 380 172H280z', '#222') + L('M176 240H290', '#333', 6);

export const tractor = (panel) =>
  road() + shade(240, 284, 216, 10) + L('M190 250H250', '#444', 8) + lift(R(238, 132, 216, 102, '#2f6fd0', 3)) + design(248, 142, 196, 82, panel) + wheel(300, 256, 26) + wheel(398, 256, 26) +
  P('M22 176H112V232H22z', RED) + P('M104 166L118 88H190V94H176V170L190 176V236H104z', RED) + P('M122 94H170V160H112z', windows) + R(42, 128, 7, 50, '#333') + R(28, 184, 72, 9, '#fff', 2) + wheel(56, 256, 24) + wheel(158, 238, 44);

export const erick = (art) =>
  road() + shade(240, 282, 170, 10) + lift(R(92, 66, 296, 24, '#17833f', 8)) + design(150, 68, 200, 20, { title: 'JAGGAYYAPETA', icon: null, plain: true, bg: '#17833f' }) + L('M112 90L96 190M376 90V190M246 90V176', '#444', 7) + P('M120 94H148L132 168H106z', windows) + R(190, 154, 172, 30, '#7a3a1c', 5) + lift(P('M84 190Q88 176 112 176H176V214H200V182H388V250H88z', '#25a55a')) + art + C(92, 204, 9, '#fff6c8') + wheel(126, 256, 24) + wheel(340, 256, 24);
