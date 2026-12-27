import { images } from '../../data/images.js';
import { PHONE } from '../../data/siteData.js';
import { DROP, PETAL, petals } from '../common/lotus.js';

const WIDTH = 1080;
const PAD = 48;
const MAX_HEIGHT = 12000;
const FAMILY = '"Tulasi Telugu","Poppins",system-ui,sans-serif';
const PURPLE = '#4b0f73';
const GOLD = '#ffc933';
const INK = '#1d1230';
const MUTE = '#5a5168';

const font = (size, weight = 500) => `${weight} ${size}px ${FAMILY}`;

function loadPicture(url) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    // The card is still useful without the picture.
    image.onerror = () => resolve(null);
    image.src = url;
  });
}

const letters = (text) =>
  Intl.Segmenter ? [...new Intl.Segmenter().segment(text)].map(({ segment }) => segment) : [...text];

// Splits text into lines that fit; a word that is too long, like a file name, is split as well.
function wrap(context, text, width) {
  const fits = (value) => context.measureText(value).width <= width;
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (fits(line ? `${line} ${word}` : word)) line = line ? `${line} ${word}` : word;
    else {
      if (line) lines.push(line);
      line = '';
      for (const letter of letters(word)) {
        if (line && !fits(line + letter)) {
          lines.push(line);
          line = '';
        }
        line += letter;
      }
    }
  }
  return [...lines, line];
}

function panel(context, x, y, width, height, radius, fill) {
  context.fillStyle = fill;
  context.beginPath();
  // Older phones have no roundRect.
  if (context.roundRect) context.roundRect(x, y, width, height, radius);
  else context.rect(x, y, width, height);
  context.fill();
}

function drawLogo(context, x, y, scale) {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  for (const [colour, angle] of petals) {
    context.save();
    context.rotate((angle * Math.PI) / 180);
    context.fillStyle = colour;
    context.fill(new Path2D(PETAL));
    context.restore();
  }
  context.fillStyle = '#7b1fa2';
  context.fill(new Path2D(DROP));
  context.fillStyle = '#fff';
  context.beginPath();
  context.arc(0, 16, 3.5, 0, 7);
  context.fill();
  context.restore();
}

// Draws the card and returns its height.
function draw(context, parts, pictures, height) {
  const write = (text, x, y, size, { weight, colour = INK, width = WIDTH - PAD - x, gap = 1.45, align = 'left' } = {}) => {
    context.font = font(size, weight);
    context.fillStyle = colour;
    context.textAlign = align;
    context.textBaseline = 'alphabetic';
    const lines = wrap(context, text, width);
    lines.forEach((line, i) => context.fillText(line, x, y + size + i * size * gap));
    return y + lines.length * size * gap;
  };

  context.fillStyle = '#fff';
  context.fillRect(0, 0, WIDTH, height);

  drawLogo(context, 122, 122, 1.35);
  write('TULASI', 226, 32, 78, { weight: 800, colour: PURPLE });
  write('FLEX PRINTING & ARTS', 228, 122, 33, { weight: 700, colour: PURPLE });
  write(PHONE, WIDTH - PAD, 62, 27, { weight: 700, colour: PURPLE, align: 'right', width: 320 });

  let y = 196;
  const gradient = context.createLinearGradient(0, 0, WIDTH, 0);
  gradient.addColorStop(0, '#3a0a5b');
  gradient.addColorStop(1, '#8d1fb5');
  context.fillStyle = gradient;
  context.fillRect(0, y, WIDTH, 92);
  context.fillStyle = GOLD;
  context.fillRect(0, y + 92, WIDTH, 8);
  write(parts.title, WIDTH / 2, y + 17, 46, { weight: 800, colour: GOLD, align: 'center', width: WIDTH - 2 * PAD });

  y = write(parts.greeting, PAD, y + 126, 32, { weight: 700 });
  y = write(parts.intro, PAD, y, 28, { colour: MUTE }) + 20;
  y = write(parts.customerTitle, PAD, y, 36, { weight: 700, colour: PURPLE }) + 6;
  const customerTop = y;
  // Drawn twice: the first time only measures how tall the band behind the words is.
  for (const measured of [true, false]) {
    if (!measured) panel(context, PAD, customerTop, WIDTH - 2 * PAD, y - customerTop, 12, '#fff3d6');
    y = customerTop + 12;
    for (const [emoji, label, value] of parts.customer) {
      write(emoji, PAD + 16, y, 29, { width: 60 });
      write(label, PAD + 68, y, 29, { weight: 700, colour: PURPLE, width: 200 });
      y = write(value, PAD + 284, y, 31, { weight: 700, width: WIDTH - 2 * PAD - 304 }) + 4;
    }
    y += 10;
  }
  y += 22;
  y = write(parts.detailsTitle, PAD, y, 36, { weight: 700, colour: PURPLE }) + 6;

  parts.items.forEach(({ rows }, index) => {
    const title = parts.itemTitle(index);
    if (title) y = write(title, PAD, y, 29, { weight: 700, colour: '#c94f00' }) + 4;
    const top = y;
    const table = 664;
    const picture = pictures[index];
    rows.forEach(([emoji, label, value], row) => {
      // Measured first, because the band behind the words is as tall as the words.
      context.font = font(25, 700);
      const labels = wrap(context, label, 200).length;
      context.font = font(25, 600);
      const rowHeight = Math.max(labels, wrap(context, value, 356).length) * 36 + 18;
      panel(context, PAD, y, table, rowHeight, 8, row % 2 ? '#fff' : '#f5effb');
      write(emoji, PAD + 12, y + 8, 25, { width: 60 });
      write(label, PAD + 60, y + 8, 25, { weight: 700, colour: PURPLE, width: 200, gap: 1.44 });
      write(value, PAD + 284, y + 8, 25, { weight: 600, width: 356, gap: 1.44 });
      y += rowHeight;
    });
    if (picture) {
      const x = PAD + table + 24;
      const width = WIDTH - PAD - x;
      const tall = width * 0.667;
      const zoom = Math.max(width / picture.naturalWidth, tall / picture.naturalHeight);
      const [w, h] = [picture.naturalWidth * zoom, picture.naturalHeight * zoom];
      context.save();
      context.beginPath();
      if (context.roundRect) context.roundRect(x, top, width, tall, 18);
      else context.rect(x, top, width, tall);
      context.clip();
      context.imageSmoothingQuality = 'high';
      context.drawImage(picture, x + (width - w) / 2, top + (tall - h) / 2, w, h);
      context.restore();
      context.strokeStyle = GOLD;
      context.lineWidth = 5;
      context.beginPath();
      if (context.roundRect) context.roundRect(x, top, width, tall, 18);
      else context.rect(x, top, width, tall);
      context.stroke();
    }
    y += 26;
  });

  const { amount, details, extra } = parts.total;
  const barHeight = details ? 134 : 100;
  panel(context, PAD, y, WIDTH - 2 * PAD, barHeight, 20, PURPLE);
  write(parts.totalLabel, PAD + 30, y + 28, 32, { weight: 700, colour: '#fff', width: 430, gap: 1.2 });
  write(amount, WIDTH - PAD - 30, y + 14, details ? 54 : 44, { weight: 800, colour: GOLD, align: 'right', width: 520 });
  if (details) write(details, WIDTH - PAD - 30, y + 86, 25, { weight: 600, colour: '#fff', align: 'right', width: 700 });
  y += barHeight + 14;
  extra.forEach((line) => { y = write(line, PAD + 4, y, 24, { colour: MUTE }); });

  y = write(parts.notesTitle, PAD, y + 16, 32, { weight: 700, colour: PURPLE }) + 4;
  parts.notes.forEach((line) => {
    context.fillStyle = '#1a8a3e';
    context.beginPath();
    context.arc(PAD + 17, y + 20, 15, 0, 7);
    context.fill();
    context.strokeStyle = '#fff';
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(PAD + 10, y + 20);
    context.lineTo(PAD + 15, y + 26);
    context.lineTo(PAD + 25, y + 14);
    context.stroke();
    y = write(line, PAD + 48, y + 4, 26) + 6;
  });
  y += 28;
  context.fillStyle = GOLD;
  context.fillRect(0, y, WIDTH, 14);
  return Math.ceil(y + 14);
}

// The quotation as a picture: a JPEG file to share, and a PNG because browsers copy only that kind.
export async function quoteCard(parts) {
  const words = JSON.stringify(parts);
  const [pictures] = await Promise.all([
    Promise.all(parts.items.map(({ picture }) => loadPicture(images[picture]))),
    // A font that does not arrive must not stop the card.
    Promise.race([
      Promise.all([500, 600, 700, 800].map((weight) => document.fonts.load(font(30, weight), words))).catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 3000)),
    ]),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = 10;
  const context = canvas.getContext('2d');
  const height = draw(context, parts, pictures, 10);
  // Phones cannot make very tall pictures, so a long order is drawn smaller.
  const scale = Math.min(1, MAX_HEIGHT / height);
  canvas.width = Math.round(WIDTH * scale);
  canvas.height = Math.round(height * scale);
  context.scale(scale, scale);
  draw(context, parts, pictures, height);
  const [jpg, png] = await Promise.all(
    ['image/jpeg', 'image/png'].map((type) => new Promise((resolve) => canvas.toBlob(resolve, type, 0.92))),
  );
  if (!jpg || !png) throw new Error('The quotation picture could not be made');
  return { jpg: new File([jpg], 'Tulasi-Quotation.jpg', { type: 'image/jpeg' }), png };
}
