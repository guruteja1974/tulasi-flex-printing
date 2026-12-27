// Small helpers that build SVG as text. Every sample picture is 480 × 320.
export const PURPLE = '#4b0f73';
export const VIOLET = '#6a1fa0';
export const PINK = '#d81b86';
export const ORANGE = '#ff7a00';
export const GOLD = '#ffb300';
export const TEAL = '#0f8f84';
export const BLUE = '#1f5fd0';
export const RED = '#d3202f';
export const GREEN = '#1c8a43';
export const CREAM = '#fff6e3';
export const INK = '#2a1440';

export const R = (x, y, w, h, fill, rx = 0, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
export const C = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
export const E = (x, y, rx, ry, fill, more = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
export const P = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const L = (d, colour, width = 3, more = '') =>
  `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const G = (transform, ...parts) => `<g transform="${transform}">${parts.join('')}</g>`;
export const at = (x, y, scale, ...parts) => G(`translate(${x} ${y}) scale(${scale})`, ...parts);
export const lift = (...parts) => `<g filter="url(#lift)">${parts.join('')}</g>`;
export const glow = (...parts) => `<g filter="url(#glow)">${parts.join('')}</g>`;
export const times = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');

const safe = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Words centred on (x, y). `|` starts a new line. `room` is the widest the words may be.
export function T(text, x, y, size, fill, { room = 0, serif = false, more = '', anchor = 'middle' } = {}) {
  const lines = String(text).split('|');
  const longest = Math.max(...lines.map((line) => line.length));
  const fitted = room ? Math.min(size, room / (longest * (serif ? 0.59 : 0.66))) : size;
  const face = serif ? 'font-family="Georgia,serif" font-style="italic" font-weight="700"' : 'font-weight="800"';
  return lines
    .map((line, i) => {
      const dy = y + (i - (lines.length - 1) / 2) * fitted * 1.14 + fitted * 0.35;
      return `<text x="${x}" y="${dy.toFixed(1)}" font-size="${fitted.toFixed(1)}" fill="${fill}" text-anchor="${anchor}" ${face} ${more}>${safe(line)}</text>`;
    })
    .join('');
}

// A small picture of its own size, cut at its edges, placed at (x, y).
export const inset = (x, y, w, h, body, more = '') =>
  `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${more}>${body}</svg>`;

const stops = (...list) => list.map(([offset, colour]) => `<stop offset="${offset}" stop-color="${colour}"/>`).join('');
const slope = (id, more, ...list) => `<linearGradient id="${id}" ${more}>${stops(...list)}</linearGradient>`;

const DEFS = `<defs>
<filter id="lift" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#1a0830" flood-opacity=".32"/></filter>
<filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
${slope('gold', 'x2="1" y2="1"', [0, '#a86f12'], [0.3, '#ffe9a0'], [0.5, '#d79a22'], [0.72, '#fff3c0'], [1, '#a86f12'])}
${slope('silver', 'x2="1" y2="1"', [0, '#8b94a3'], [0.3, '#ffffff'], [0.5, '#aab2bf'], [0.72, '#f6f8fb'], [1, '#838c9b'])}
${slope('bronze', 'x2="1" y2="1"', [0, '#7d4318'], [0.4, '#f0b27a'], [1, '#7d4318'])}
${slope('brand', 'x2="1" y2="1"', [0, PURPLE], [0.55, '#8e1b8e'], [1, PINK])}
${slope('sunset', 'x2="1" y2="1"', [0, '#ff4d6d'], [1, '#ffb300'])}
${slope('sky', 'x2="0" y2="1"', [0, '#4fa8ee'], [1, '#d3ecff'])}
${slope('night', 'x2="0" y2="1"', [0, '#120a2c'], [1, '#33205c'])}
${slope('wood', 'x2="1" y2="0"', [0, '#a8703a'], [0.5, '#c99255'], [1, '#9c6430'])}
${slope('holo', 'x2="1" y2="1"', [0, '#7ef0ff'], [0.2, '#c5a3ff'], [0.4, '#ff9ed8'], [0.6, '#fff29a'], [0.8, '#8dffc3'], [1, '#8fb4ff'])}
${slope('velvet', 'x2="1" y2="1"', [0, '#4a0718'], [0.45, '#9a1436'], [1, '#4a0718'])}
${slope('glass', 'x2="1" y2="1"', [0, '#ffffff'], [0.5, '#d5ecfa'], [1, '#ffffff'])}
${slope('cylinder', 'x2="1" y2="0"', [0, '#000', 0], [1, '#000'])}
<linearGradient id="round" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".28" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
<pattern id="grain" width="120" height="26" patternUnits="userSpaceOnUse"><path d="M0 5q30-5 60 0t60 0M0 14q30 6 60 0t60 0M0 22q30-4 60 0t60 0" fill="none" stroke="#6b3d14" stroke-opacity=".3" stroke-width="1.4"/></pattern>
<pattern id="holes" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.500" cy="3.500" r="1.700" fill="#0b1a2e" fill-opacity=".5"/></pattern>
<pattern id="weave" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h6M3 0v6" stroke="#5b4420" stroke-opacity=".22" stroke-width="1"/></pattern>
<pattern id="bricks" width="44" height="24" patternUnits="userSpaceOnUse"><path d="M0 0h44M0 12h44M11 0v12M33 12v12" stroke="#5a2a1c" stroke-opacity=".45" stroke-width="1.500"/></pattern>
<pattern id="jali" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 3C30 12 32 14 41 22C32 30 30 32 22 41C14 32 12 30 3 22C12 14 14 12 22 3zM0 0l7 0-7 7zM44 0v7l-7-7zM0 44v-7l7 7zM44 44h-7l7-7z" fill="#2a1440"/><circle cx="22" cy="22" r="6" fill="#c99255"/></pattern>
</defs>`;

export const picture = (body) =>
  `<svg viewBox="0 0 480 320" xmlns="http://www.w3.org/2000/svg" font-family="Poppins,system-ui,sans-serif" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${DEFS}${body}</svg>`;

// Places
export const room = (wall = '#e9def5', floor = '#d4c2e8') => R(0, 0, 480, 320, wall) + R(0, 246, 480, 74, floor);
export const table = (colour = '#ead9c4') =>
  R(0, 0, 480, 320, colour) + `<g opacity=".16" filter="url(#soft)">${E(70, 40, 120, 46, '#fff')}${E(430, 300, 150, 60, '#000', 'opacity=".45"')}</g>`;
export const cloud = (x, y, s = 1) => at(x, y, s, E(0, 0, 34, 15, '#fff'), E(-20, 5, 22, 11, '#fff'), E(22, 6, 24, 10, '#fff'));
export const outdoors = () =>
  R(0, 0, 480, 320, 'url(#sky)') + cloud(80, 52) + cloud(396, 40, 1.2) + P('M0 262Q120 236 240 258T480 250V320H0z', '#6fb34f');
export const road = () =>
  R(0, 0, 480, 320, 'url(#sky)') + cloud(90, 46) + cloud(380, 34, 1.1) + R(0, 206, 480, 34, '#7cbd5a') + R(0, 236, 480, 84, '#5d6270') +
  times(6, (i) => R(12 + i * 84, 290, 46, 6, '#f4f4f4', 2));
export const night = () => R(0, 0, 480, 320, 'url(#night)') + times(16, (i) => C((i * 97) % 480, (i * 41) % 130, 1.5, '#fff', 'opacity=".7"'));
export const wallOf = (colour = '#b5654a') => R(0, 0, 480, 320, colour) + R(0, 0, 480, 320, 'url(#bricks)');
export const shade = (x, y, rx, ry = 9) => E(x, y, rx, ry, '#1a0830', 'opacity=".2"');
