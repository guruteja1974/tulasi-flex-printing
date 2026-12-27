import { BLUE, C, E, G, GOLD, GREEN, L, ORANGE, P, PINK, PURPLE, R, RED, T, times } from './draw.js';

// Small drawings, each about 100 × 100 around (0, 0).
const petal = 'M0 42C-24 12-15-28 0-50C15-28 24 12 0 42z';
export const lotus = () =>
  [['#2f80ed', -62], ['#7b2cbf', 62], ['#19a35b', -32], ['#ff7a00', 32], ['#e0218a', 0]]
    .map(([colour, turn]) => G(`rotate(${turn} 0 42)`, P(petal, colour)))
    .join('');
export const flower = (colour = '#ec5b86', middle = GOLD) =>
  times(6, (i) => G(`rotate(${i * 60})`, E(0, -25, 17, 25, colour), E(0, -20, 7, 15, '#fff', 'opacity=".25"'))) + C(0, 0, 13, middle);
export const leaf = (colour = '#3f9d57') => P('M0 45C-40 15-28-30 0-48C28-30 40 15 0 45z', colour) + L('M0 42V-34M0 12L-15-4M0 12L15-4', '#ffffff', 2.5, 'opacity=".6"');
export const diya = () =>
  P('M-46 8C-40 44 40 44 46 8C20 20-20 20-46 8z', '#c4581c') + E(0, 9, 46, 9, '#8a3410') + P('M0 6C-20-14-4-32 0-50C8-32 20-14 0 6z', GOLD) + P('M0 4C-9-8-2-20 0-30C5-20 9-8 0 4z', '#fff3b0');
export const kalash = () =>
  times(5, (i) => G(`translate(0 -14) rotate(${-84 + i * 42})`, E(0, -20, 8, 19, '#2f9e55'))) + E(0, -31, 16, 20, '#8a5a2b') + L('M-7-44Q-10-32-7-20M6-46Q10-32 6-20', '#6b4018', 1.5) +
  P('M-15-12H15C46 0 44 44 0 48C-44 44-46 0-15-12z', 'url(#gold)') + R(-19, -16, 38, 8, '#b5791a', 3) + L('M-16 18H16M-10 26H10', RED, 4);
export const temple = () =>
  P('M-30 46V8H30V46z', '#f2b24c') + P('M-26 8L-14-34H14L26 8z', '#e0762b') + L('M-22-4H22M-18-18H18', '#8f3d10', 3) + P('M-8 46V22a8 8 0 0 1 16 0V46z', '#7a2d12') +
  L('M0-34V-54', '#8f3d10', 3) + P('M0-54L20-48L0-42z', RED) + R(-40, 44, 80, 6, '#8f3d10');
export const person = (shirt = '#ffffff', skin = '#c58a5c', hair = '#23160f') =>
  P('M-46 50C-46 12-24 6 0 6C24 6 46 12 46 50z', shirt) + P('M-9-4H9V12Q0 20-9 12z', skin) + E(0, -20, 21, 25, skin) + P('M-23-20C-28-58 28-58 23-20C16-36-14-38-23-20z', hair) +
  C(-8, -18, 2.4, '#1b1010') + C(8, -18, 2.4, '#1b1010') + L('M-8-6Q0 1 8-6', '#7a3b22', 2.4);
export const woman = (dress = PINK) => E(0, -14, 31, 36, '#23160f') + person(dress).replace(/M-23-20C-28-58 28-58 23-20C16-36-14-38-23-20z/, 'M-23-20C-26-56 26-56 23-20C12-40-6-42-23-20z') + C(0, -32, 3, RED);
export const couple = () => G('translate(-24 4) scale(.84)', person('#fff3d6')) + G('translate(26 4) scale(.84)', woman('#c81e4a'));
export const heart = (colour = RED) => P('M0 42C-66-4-40-48-14-40C-4-37 0-26 0-22C0-26 4-37 14-40C40-48 66-4 0 42z', colour);
export const rings = () => `<circle cx="-15" cy="8" r="26" fill="none" stroke="url(#gold)" stroke-width="8"/><circle cx="17" cy="8" r="26" fill="none" stroke="url(#gold)" stroke-width="8"/>` + P('M-25-22L-15-36L-5-22L-15-13z', '#aee6ff');
export const crown = (fill = 'url(#gold)') => P('M-44 30L-50-22L-24 2L0-38L24 2L50-22L44 30z', fill) + R(-44, 32, 88, 10, fill, 3) + C(0, -40, 6, RED) + C(-50, -24, 5, RED) + C(50, -24, 5, RED);
export const palm = () => L('M6 50Q-6 10 4-22', '#8a5a2b', 9) + times(6, (i) => G(`translate(4 -24) rotate(${-100 + i * 40})`, P('M0 0Q14-26 0-50Q-14-26 0 0z', '#2f9e55')));
export const house = (wall = '#fff', roof = RED) => R(-34, -6, 68, 52, wall) + P('M-46-2L0-46L46-2z', roof) + R(-9, 16, 18, 30, '#8a5a2b') + R(-28, 4, 14, 14, '#8ecbf5') + R(14, 4, 14, 14, '#8ecbf5');
export const cake = () => R(-40, 6, 80, 38, '#f48fb1', 6) + R(-28, -20, 56, 28, '#fff', 6) + L('M-40 18q10 12 20 0t20 0t20 0t20 0', '#fff', 5) + times(3, (i) => R(-18 + i * 15, -38, 5, 18, [BLUE, ORANGE, GREEN][i]) + E(-15.5 + i * 15, -43, 4, 7, GOLD));
export const balloon = (colour = PINK) => E(0, -14, 24, 30, colour) + E(-8, -24, 6, 10, '#fff', 'opacity=".45"') + P('M-5 18H5L0 12z', colour) + L('M0 18Q8 34 0 50', '#777', 1.8);
export const drop = () => P('M0-50C22-16 36 4 36 20A36 34 0 0 1-36 20C-36 4-22-16 0-50z', RED) + R(-6, 0, 12, 36, '#fff', 2) + R(-18, 12, 36, 12, '#fff', 2);
export const cap = () => P('M-52-10L0-34L52-10L0 14z', PURPLE) + P('M-28 4V26Q0 42 28 26V4L0 18z', '#6a1fa0') + L('M44-8V24', GOLD, 4) + C(44, 28, 6, GOLD);
export const cricket = () => G('rotate(35)', R(-9, -14, 18, 58, '#e5b878', 5), R(-4, -46, 8, 34, '#33405a', 3)) + C(28, -22, 14, RED) + L('M20-32Q30-22 36-12', '#fff', 2.5);
export const hand = () => P('M-22 46C-34 18-30 4-22 2C-16 0-16 12-14 14V-34C-14-46-2-46-2-34V-6V-40C-2-52 10-52 10-40V-4V-32C10-42 21-42 21-32V4C21-4 31-6 31 4C32 26 22 38 18 46z', '#e8b288') + L('M10-34V-26', '#4b0f73', 6);
export const music = () => L('M-14 28V-32L28-42V18', PURPLE, 7) + E(-24, 30, 14, 10, PURPLE) + E(18, 20, 14, 10, PURPLE);
export const food = () => P('M-46 4H46C42 40-42 40-46 4z', ORANGE) + E(0, 4, 46, 10, '#ffe2b0') + C(-14, 0, 8, RED) + C(12, 0, 9, '#3f9d57') + L('M-14-18q8-10 0-20M4-16q8-10 0-22M22-18q8-10 0-20', '#ffffff', 4, 'opacity=".85"');
export const gift = (box = RED) => R(-36, -8, 72, 52, box, 4) + R(-42, -22, 84, 18, box, 4) + R(-7, -22, 14, 66, GOLD) + L('M0-22C-34-52-30-14 0-22C34-52 30-14 0-22', GOLD, 6);
export const percent = (fill = GOLD) => P(times(16, (i) => { const r = i % 2 ? 40 : 52; const a = (i * Math.PI) / 8; return `${i ? 'L' : 'M'}${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`; }) + 'z', fill) + T('50%|OFF', 0, 0, 25, RED);
export const bottle = (body = '#e58b12', label = '#fff') => R(-9, -50, 18, 14, '#444', 3) + P('M-9-36H9V-26C24-18 24-10 24 0V46Q24 50 18 50H-18Q-24 50-24 46V0C-24-10-24-18-9-26z', body) + R(-24, 2, 48, 30, label);
export const danger = () => P('M0-44L48 40H-48z', GOLD, `stroke="${'#1b1b1b'}" stroke-width="7" stroke-linejoin="round"`) + R(-4.5, -16, 9, 30, '#1b1b1b', 3) + C(0, 25, 5.5, '#1b1b1b');
export const noParking = () => C(0, 0, 46, BLUE, `stroke="${RED}" stroke-width="10"`) + T('P', 0, 0, 56, '#fff') + L('M-32-32L32 32', RED, 10);
export const bulb = () => C(0, -10, 32, GOLD) + R(-13, 20, 26, 22, '#8a93a3', 4) + L('M-10-8L0 4L10-8M0 4V20', '#b36b00', 3.5);
export const car = (body = BLUE) => P('M-56 18V2Q-54-6-40-8L-24-26H20L38-8Q54-6 56 4V18z', body) + P('M-30-8L-18-20H-2V-8zM4-8V-20H17L28-8z', '#cfeaff') + C(-30, 20, 11, '#222') + C(30, 20, 11, '#222') + C(-30, 20, 5, '#ccc') + C(30, 20, 5, '#ccc');
export const phone = (body) => R(-26, -50, 52, 100, '#1b1430', 9) + (body ?? R(-21, -42, 42, 82, '#7cc8ff', 3));
export const star = (fill = GOLD, r = 48) => P(times(10, (i) => { const q = i % 2 ? r * 0.42 : r; const a = (i * Math.PI) / 5; return `${i ? 'L' : 'M'}${(Math.sin(a) * q).toFixed(1)} ${(-Math.cos(a) * q).toFixed(1)}`; }) + 'z', fill);
export const view = () => R(-50, -34, 100, 68, '#9bd4ff') + C(26, -14, 9, '#ffd54a') + P('M-50 34V12L-22-14L4 12L20-2L50 22V34z', '#4c9a57') + P('M-50 34V24Q0 10 50 28V34z', '#6fbf5c');
export const qr = (size = 90) => { const n = 11; const s = size / n; return R(-size / 2 - 5, -size / 2 - 5, size + 10, size + 10, '#fff', 5) + times(n * n, (i) => { const x = i % n; const y = Math.floor(i / n); const corner = (a, b) => a < 4 && b < 4; const q = corner(x, y) || corner(n - 1 - x, y) || corner(x, n - 1 - y); return !q && (i * 7 + y * 5 + x * x) % 5 < 2 ? R(-size / 2 + x * s, -size / 2 + y * s, s, s, '#17131c') : ''; }) + [[0, 0], [n - 3, 0], [0, n - 3]].map(([x, y]) => R(-size / 2 + x * s, -size / 2 + y * s, 3 * s, 3 * s, '#17131c') + R(-size / 2 + (x + 0.6) * s, -size / 2 + (y + 0.6) * s, 1.8 * s, 1.8 * s, '#fff') + R(-size / 2 + (x + 1) * s, -size / 2 + (y + 1) * s, s, s, '#17131c')).join(''); };
export const barcode = (w = 110, h = 50) => R(-w / 2 - 6, -h / 2 - 5, w + 12, h + 22, '#fff', 4) + times(26, (i) => R(-w / 2 + (i * w) / 26, -h / 2, ((i * 7) % 3) + 1, h, '#111')) + T('8 901234 567890', 0, h / 2 + 8, 10, '#111');
