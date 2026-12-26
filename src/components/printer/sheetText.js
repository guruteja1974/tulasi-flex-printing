import { sheetPoint } from './sheet.js';

const FONT_LIMIT_MS = 2000;
const FONT_FAMILY = 'Poppins, system-ui, sans-serif';

export const sheetWords = (sheet) => sheet.text.map(([words]) => words).join(' ');

// Prints the words onto the sheet picture, centred between the sheet's slanted edges.
export async function printSheetText(context, sheet) {
  // A slow font must not hold up the printer: after a while the words use the font that is there.
  await Promise.race([
    document.fonts.load('800 30px Poppins', sheetWords(sheet)).catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, FONT_LIMIT_MS)),
  ]);

  const [, slotY] = sheetPoint(sheet, 0.5, 0);
  const centreAt = (y) => {
    let v = 0;
    while (v < 1 && sheetPoint(sheet, 0.5, v)[1] < slotY + y) v += 0.002;
    return sheetPoint(sheet, 0.51, v);
  };

  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.lineJoin = 'round';
  const printLines = (print) =>
    sheet.text.forEach(([text, size, colour, down]) => {
      context.font = `800 ${size}px ${FONT_FAMILY}`;
      print(text, size, colour, centreAt(down));
    });

  // All outlines go first so that no line's outline covers its neighbour.
  context.shadowColor = 'rgba(60, 0, 70, 0.9)';
  context.shadowBlur = 14;
  context.strokeStyle = '#4b0050';
  printLines((text, size, colour, [x, y]) => {
    context.lineWidth = size * 0.24;
    context.strokeText(text, x, y);
  });
  context.shadowBlur = 0;
  printLines((text, size, colour, [x, y]) => {
    context.fillStyle = colour;
    context.fillText(text, x, y);
  });
}
