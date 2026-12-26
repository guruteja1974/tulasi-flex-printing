import { useEffect } from 'react';
import { buildSheetMap, sheetPoint } from './sheet.js';
import { printSheetText } from './sheetText.js';

const PRINT_MS = 7000;
const FADE_MS = 500;
const PAUSE_MS = 700;
const PATH_SAMPLES = 2048;
const FRAME_MS = 30;
const RETRY_MS = 1000;
const PREPARE_LIMIT_MS = 6000;

const smooth = (t) => t * t * (3 - 2 * t);

// The paper advances in short feeds, like a real wide-format printer.
function printedLength(time, steps) {
  const feeds = Math.min(time / PRINT_MS, 1) * steps;
  const done = Math.floor(feeds);
  return Math.min(1, (done + smooth(Math.min(1, (feeds - done) * 1.6))) / steps);
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Only waits for the picture to load. decode() is not used: on a busy phone it may never answer.
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${url}`));
    image.src = url;
  });
}

// Draws the region of a picture at `scale`. `full` is the picture's size in sheet coordinates; the
// file itself may be larger, to stay sharp.
async function regionPixels(url, { x, y, width, height }, full, scale, addPrint) {
  const image = await loadImage(url);
  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.scale(scale, scale);
  context.imageSmoothingQuality = 'high';
  context.drawImage(image, -x, -y, full.width, full.height);
  await addPrint?.(context);
  return context.getImageData(0, 0, canvas.width, canvas.height);
}

// Enough canvas pixels for the size the sheet has on this screen, up to the sheet's own scale.
function drawingScale({ region, scale }, canvas) {
  const shown = canvas.getBoundingClientRect().width * Math.min(devicePixelRatio, 2);
  return shown ? Math.min(scale, Math.max(1, Math.ceil(shown / region.width))) : scale;
}

async function prepare(sheet, scale, headerUrl, emptyUrl) {
  const { region, image } = sheet;
  const { width, height } = region;
  const [printed, empty] = await Promise.all([
    regionPixels(headerUrl, region, image, scale, (context) => printSheetText(context, sheet)),
    regionPixels(emptyUrl, { x: 0, y: 0, width, height }, region, scale),
  ]);
  const { us, vs } = buildSheetMap(sheet, scale);
  // The sheet's pixels from the slot to the front edge, so that drawing can stop at the edge.
  const covered = [];
  vs.forEach((v, index) => v >= 0 && covered.push(index));
  covered.sort((a, b) => vs[a] - vs[b]);
  const path = new Float32Array((PATH_SAMPLES + 1) * 4);
  for (let i = 0; i <= PATH_SAMPLES; i += 1) {
    const v = i / PATH_SAMPLES;
    path.set([...sheetPoint(sheet, 0, v), ...sheetPoint(sheet, 1, v)].map((n) => n * scale), i * 4);
  }
  return { printed, empty, us, vs, covered: Uint32Array.from(covered), path };
}

// Prepared once per sheet and size, and kept, so the printer starts at once when its page is shown again.
const prepared = new Map();
function preparedSheet(sheet, scale, headerUrl, emptyUrl) {
  const key = `${headerUrl} ${scale}`;
  if (!prepared.has(key)) {
    // An attempt that stalls must not be kept, or the printer would stay still until a page refresh.
    const work = Promise.race([
      prepare(sheet, scale, headerUrl, emptyUrl),
      wait(PREPARE_LIMIT_MS).then(() => { throw new Error('Preparing the sheet took too long'); }),
    ]);
    prepared.set(key, work);
    work.catch(() => prepared.delete(key));
  }
  return prepared.get(key);
}

// Feeds the printed sheet out of the slot: every sheet pixel shows the part of the print that has
// reached that point of the paper path, so the picture itself moves out of the machine.
// With reduced motion, the finished print is shown without moving.
export function usePrintingSheet(canvasRef, sheet, headerUrl, emptyUrl) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const { region, feeds, hold } = sheet;
    const scale = drawingScale(sheet, canvas);
    let frame = 0;
    let retry = 0;
    let stopped = false;

    const start = async () => {
      const { printed, empty, us, vs, covered, path } = await preparedSheet(sheet, scale, headerUrl, emptyUrl);
      if (stopped) return;

      canvas.width = region.width * scale;
      canvas.height = region.height * scale;
      const context = canvas.getContext('2d');
      const output = context.createImageData(canvas.width, canvas.height);
      const { width, height } = canvas;
      const rowBytes = width * 4;
      const source = printed.data;
      const target = output.data;

      const draw = (length, opacity) => {
        target.set(empty.data);
        if (opacity <= 0) {
          context.putImageData(output, 0, 0);
          return;
        }
        for (const index of covered) {
          const v = vs[index];
          const alpha = Math.min(1, (length - v) * 180) * opacity;
          if (alpha <= 0) break;
          const u = us[index];
          const row = Math.min(PATH_SAMPLES, Math.round((v + 1 - length) * PATH_SAMPLES)) * 4;
          const x = Math.min(width - 1.01, Math.max(0, path[row] + (path[row + 2] - path[row]) * u));
          const y = Math.min(height - 1.01, Math.max(0, path[row + 1] + (path[row + 3] - path[row + 1]) * u));
          const left = Math.floor(x);
          const top = Math.floor(y);
          const fx = x - left;
          const fy = y - top;
          const at = top * rowBytes + left * 4;
          for (let c = 0; c < 3; c += 1) {
            const upper = source[at + c] + (source[at + 4 + c] - source[at + c]) * fx;
            const below = at + rowBytes + c;
            const lower = source[below] + (source[below + 4] - source[below]) * fx;
            const colour = upper + (lower - upper) * fy;
            const to = index * 4 + c;
            target[to] = alpha === 1 ? colour : target[to] + (colour - target[to]) * alpha;
          }
        }
        context.putImageData(output, 0, 0);
      };

      let elapsed = 0;
      let previous = 0;
      let drawn = '';
      let drawnAt = 0;
      const isOnScreen = () => {
        const { top, bottom } = canvas.getBoundingClientRect();
        return bottom > 0 && top < window.innerHeight;
      };
      const tick = (now) => {
        frame = requestAnimationFrame(tick);
        // Off screen the print waits, and carries on when it is scrolled back into view.
        if (!isOnScreen()) {
          previous = 0;
          return;
        }
        elapsed += previous ? Math.min(now - previous, 100) : 0;
        previous = now;
        const time = elapsed % (PRINT_MS + hold + FADE_MS + PAUSE_MS);
        const fade = Math.min(1, Math.max(0, (time - PRINT_MS - hold) / FADE_MS));
        const length = printedLength(time, feeds);
        const state = `${length}/${fade}`;
        if (state !== drawn && now - drawnAt >= FRAME_MS) {
          draw(length, 1 - fade);
          drawn = state;
          drawnAt = now;
        }
      };

      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      draw(reduceMotion ? 1 : 0, 1);
      canvas.style.visibility = 'visible';
      if (!reduceMotion) frame = requestAnimationFrame(tick);
    };

    // The still picture stays in place until the animation can start.
    const tryStart = () => {
      start().catch(() => {
        if (!stopped) retry = setTimeout(tryStart, RETRY_MS);
      });
    };
    tryStart();

    return () => {
      stopped = true;
      clearTimeout(retry);
      cancelAnimationFrame(frame);
    };
  }, [canvasRef, sheet, headerUrl, emptyUrl]);
}
