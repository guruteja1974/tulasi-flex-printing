import { useEffect } from 'react';
import { buildSheetMap, sheetPoint } from './sheet.js';
import { printSheetText } from './sheetText.js';

const PRINT_MS = 7000;
const HOLD_MS = 4500;
const FADE_MS = 500;
const PAUSE_MS = 700;
const FEED_STEPS = 44;
const PATH_SAMPLES = 2048;

const smooth = (t) => t * t * (3 - 2 * t);

// The paper advances in short feeds, like a real wide-format printer.
function printedLength(time) {
  const feeds = Math.min(time / PRINT_MS, 1) * FEED_STEPS;
  const done = Math.floor(feeds);
  return Math.min(1, (done + smooth(Math.min(1, (feeds - done) * 1.6))) / FEED_STEPS);
}

// Draws the region of a picture at `scale`. `full` is the picture's size in sheet coordinates; the
// file itself may be larger, to stay sharp.
async function regionPixels(url, { x, y, width, height }, full, scale, addPrint) {
  const image = new Image();
  image.src = url;
  await image.decode();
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

// Feeds the printed sheet out of the slot: every sheet pixel shows the part of the print that has
// reached that point of the paper path, so the picture itself moves out of the machine.
// With reduced motion, the finished print is shown without moving.
export function usePrintingSheet(canvasRef, sheet, headerUrl, emptyUrl) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const { region, image, scale } = sheet;
    const { width, height } = region;
    let frame = 0;
    let stopped = false;
    let observer;

    const start = async () => {
      const [printed, empty] = await Promise.all([
        regionPixels(headerUrl, region, image, scale, (context) => printSheetText(context, sheet)),
        regionPixels(emptyUrl, { x: 0, y: 0, width, height }, region, scale),
      ]);
      if (stopped) return;

      const { us, vs } = buildSheetMap(sheet, scale);
      const covered = [];
      vs.forEach((v, index) => v >= 0 && covered.push(index));
      const path = new Float32Array((PATH_SAMPLES + 1) * 4);
      for (let i = 0; i <= PATH_SAMPLES; i += 1) {
        const v = i / PATH_SAMPLES;
        path.set([...sheetPoint(sheet, 0, v), ...sheetPoint(sheet, 1, v)].map((n) => n * scale), i * 4);
      }

      canvas.width = width * scale;
      canvas.height = height * scale;
      const context = canvas.getContext('2d');
      const output = context.createImageData(canvas.width, canvas.height);
      const rowBytes = canvas.width * 4;

      const draw = (length, opacity) => {
        output.data.set(empty.data);
        for (const index of covered) {
          const v = vs[index];
          const alpha = Math.min(1, (length - v) * 180) * opacity;
          if (alpha <= 0) continue;
          const u = us[index];
          const row = Math.min(PATH_SAMPLES, Math.round((v + 1 - length) * PATH_SAMPLES)) * 4;
          const x = Math.min(canvas.width - 1.01, Math.max(0, path[row] + (path[row + 2] - path[row]) * u));
          const y = Math.min(canvas.height - 1.01, Math.max(0, path[row + 1] + (path[row + 3] - path[row + 1]) * u));
          const left = Math.floor(x);
          const top = Math.floor(y);
          const fx = x - left;
          const fy = y - top;
          const at = top * rowBytes + left * 4;
          for (let c = 0; c < 3; c += 1) {
            const upper = printed.data[at + c] * (1 - fx) + printed.data[at + 4 + c] * fx;
            const lower =
              printed.data[at + rowBytes + c] * (1 - fx) + printed.data[at + rowBytes + 4 + c] * fx;
            const colour = upper * (1 - fy) + lower * fy;
            output.data[index * 4 + c] += (colour - output.data[index * 4 + c]) * alpha;
          }
        }
        context.putImageData(output, 0, 0);
      };

      let elapsed = 0;
      let previous = 0;
      let drawn = '';
      const tick = (now) => {
        elapsed += previous ? Math.min(now - previous, 100) : 0;
        previous = now;
        const time = elapsed % (PRINT_MS + HOLD_MS + FADE_MS + PAUSE_MS);
        const fade = Math.min(1, Math.max(0, (time - PRINT_MS - HOLD_MS) / FADE_MS));
        const length = printedLength(time);
        const state = `${length}/${fade}`;
        if (state !== drawn) draw(length, 1 - fade);
        drawn = state;
        frame = requestAnimationFrame(tick);
      };

      const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      draw(reduceMotion ? 1 : 0, 1);
      canvas.style.visibility = 'visible';
      if (reduceMotion) return;

      // Only animate while the banner is on screen.
      observer = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        previous = 0;
        if (entry.isIntersecting) frame = requestAnimationFrame(tick);
      });
      observer.observe(canvas);
    };

    start().catch(() => {
      // The still picture stays in place if the animation cannot load.
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [canvasRef, sheet, headerUrl, emptyUrl]);
}
