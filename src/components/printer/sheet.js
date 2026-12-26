// Describes where the printed sheet sits in a banner picture, in picture pixels.
// Each row is [leftX, leftY, rightX, rightY], from the printer slot to the sheet's front edge.
// `text` holds the printed words: [words, font size, colour, height down the sheet].
// `region` is the part of the picture that the animation redraws.
// `scale` is how many canvas pixels the animation draws for each picture pixel.
// `feeds` is how many short steps the paper comes out in; `hold` is how long the finished print stays,
// in milliseconds.
function defineSheet({ image, region, rows, text, scale = 2, feeds = 44, hold = 4500 }) {
  // Distance along the sheet at each row, scaled to 0 (slot) .. 1 (front edge).
  const distance = [0];
  rows.forEach(([lx, ly, rx, ry], i) => {
    if (!i) return;
    const [plx, ply, prx, pry] = rows[i - 1];
    distance.push(
      distance[i - 1] + (Math.hypot(lx - plx, ly - ply) + Math.hypot(rx - prx, ry - pry)) / 2,
    );
  });
  return { image, region, rows, text, scale, feeds, hold, stops: distance.map((value) => value / distance.at(-1)) };
}

const weddingText = [
  ['Sai Kiran', 30, '#ffffff', 20],
  ['weds', 20, '#ffd84d', 42.5],
  ['Navya', 30, '#ffffff', 65],
];

export const portfolioSheet = defineSheet({
  text: weddingText,
  image: { width: 1672, height: 181 },
  region: { x: 976, y: 62, width: 340, height: 119 },
  rows: [
    [987, 68, 1204, 70.5],
    [994, 70, 1212, 73],
    [999, 77, 1216.5, 81],
    [1002.5, 91, 1220.5, 95],
    [1007, 109, 1225.5, 113],
    [1012, 127, 1231, 127],
    [1018.5, 143, 1239, 141],
    [1028, 156, 1249, 151],
    [1042, 165.5, 1261, 158.5],
    [1070, 170.5, 1281, 161.5],
    [1106, 175.5, 1304, 163.5],
  ],
});

export const flowSheet = defineSheet({
  text: weddingText,
  image: { width: 1672, height: 167 },
  region: { x: 1084, y: 58, width: 340, height: 109 },
  rows: [
    [1096, 63.5, 1307, 68],
    [1102, 66, 1315.5, 70],
    [1107.5, 74, 1320.5, 76.5],
    [1110.5, 86, 1324, 86],
    [1114.5, 104, 1328.5, 102],
    [1120, 125, 1334.5, 118],
    [1125.5, 141, 1341.5, 131],
    [1133, 153.5, 1351, 142.5],
    [1144.5, 161.5, 1361.5, 150],
    [1158, 165, 1385, 157],
    [1176, 168.5, 1409, 158.5],
  ],
});

export const homeSheet = defineSheet({
  scale: 3,
  text: [
    ['Tulasi', 34, '#ffffff', 20],
    ['Flex Printing', 21, '#ffd84d', 46],
    ['& Arts', 21, '#ffd84d', 68],
  ],
  image: { width: 865, height: 188 },
  region: { x: 230, y: 64, width: 324, height: 124 },
  rows: [
    [241, 70.5, 436, 79.5],
    [247, 74.5, 446, 82],
    [251, 83, 451.5, 88],
    [254, 94, 455, 96],
    [258, 114, 461.5, 113],
    [262, 136, 468, 128.5],
    [267.5, 155, 475.5, 143],
    [274, 169.5, 486, 156],
    [284.5, 181, 499, 165],
    [298, 188, 517, 171.5],
    [318, 191.5, 541, 173.5],
  ],
});

// The small machine on the About page, cut from the Home picture.
export const pressSheet = defineSheet({
  scale: 1,
  feeds: 20,
  hold: 2000,
  text: [],
  image: { width: 440, height: 188 },
  region: { x: 122, y: 64, width: 318, height: 124 },
  rows: [
    [133, 70.5, 328, 79.5],
    [139, 74.5, 338, 82],
    [143, 83, 343.5, 88],
    [146, 94, 347, 96],
    [150, 114, 353.5, 113],
    [154, 136, 360, 128.5],
    [159.5, 155, 367.5, 143],
    [166, 169.5, 378, 156],
    [176.5, 181, 391, 165],
    [190, 188, 409, 171.5],
    [210, 191.5, 433, 173.5],
  ],
});

// The sticker machine in Our Story, whose picture is twice this size.
export const stickerSheet = defineSheet({
  feeds: 26,
  hold: 2500,
  text: [],
  image: { width: 599.5, height: 656 },
  region: { x: 164, y: 226, width: 322, height: 418 },
  rows: [
    [169, 232.5, 399, 230.5],
    [179.5, 237, 407.5, 235],
    [187, 246, 414, 243.5],
    [192.5, 260, 419, 256.5],
    [196.5, 281, 423.5, 277],
    [199.5, 310, 426.5, 305],
    [201, 345, 429, 338],
    [202.5, 395, 431, 386],
    [203, 445, 433.5, 434],
    [204, 495, 437.5, 482],
    [206, 540, 444.5, 525],
    [209.5, 580, 455, 562],
    [215, 612, 466.5, 590],
    [222.5, 640.5, 478, 610.5],
  ],
});

// Position in the region of a point on the sheet: u runs across it, v along it.
export function sheetPoint({ region, rows, stops }, u, v) {
  let i = 1;
  while (i < stops.length - 1 && v > stops[i]) i += 1;
  const t = (v - stops[i - 1]) / (stops[i] - stops[i - 1]);
  const [lx, ly, rx, ry] = rows[i - 1].map((value, k) => value + (rows[i][k] - value) * t);
  return [lx + (rx - lx) * u - region.x, ly + (ry - ly) * u - region.y];
}

// For every pixel of the region, drawn at `scale`: the sheet coordinates (u, v) under it, or v = -1
// outside the sheet.
export function buildSheetMap(sheet, scale = 1) {
  const width = sheet.region.width * scale;
  const height = sheet.region.height * scale;
  const us = new Float32Array(width * height);
  const vs = new Float32Array(width * height).fill(-1);
  const across = 24;
  const along = 120;
  const fill = (a, b, c) => {
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);
    if (!area) return;
    const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])));
    const maxX = Math.min(width - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
    const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])));
    const maxY = Math.min(height - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        const wb = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / area;
        const wc = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / area;
        if (wb >= -0.001 && wc >= -0.001 && wb + wc <= 1.001) {
          const wa = 1 - wb - wc;
          us[y * width + x] = wa * a[2] + wb * b[2] + wc * c[2];
          vs[y * width + x] = wa * a[3] + wb * b[3] + wc * c[3];
        }
      }
    }
  };
  const vertex = (i, j) => {
    const [x, y] = sheetPoint(sheet, i / across, j / along);
    return [x * scale, y * scale, i / across, j / along];
  };
  for (let j = 0; j < along; j += 1) {
    for (let i = 0; i < across; i += 1) {
      const [a, b, c, d] = [vertex(i, j), vertex(i + 1, j), vertex(i, j + 1), vertex(i + 1, j + 1)];
      fill(a, b, c);
      fill(b, d, c);
    }
  }
  return { us, vs };
}
