import { useRef } from 'react';
import { images } from '../../data/images.js';
import { SHEET_TEXT } from './sheetText.js';
import { usePrintingSheet } from './usePrintingSheet.js';

const percent = (value, total) => `${(value / total) * 100}%`;

// Full-width banner whose printer feeds out its printed sheet.
// `name` selects <name>-header.jpg and <name>-printer-empty.jpg (the printer without paper).
export default function PrinterBanner({ name, sheet, title, subtitle }) {
  const canvas = useRef();
  const { image, region } = sheet;
  usePrintingSheet(canvas, sheet, images[`${name}-header`], images[`${name}-printer-empty`]);

  return (
    <section className={`pban ${name}`}>
      <div className="tx">
        <h1>{title}</h1>
        <div className="uline" />
        <p>{subtitle}</p>
      </div>
      <div className="art" style={{ aspectRatio: `${image.width}/${image.height}` }}>
        <img
          src={images[`${name}-header`]}
          alt={`Wide-format printer printing a flex that reads "${SHEET_TEXT}", with ink bottles and rolls`}
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          style={{
            left: percent(region.x, image.width),
            top: percent(region.y, image.height),
            width: percent(region.width, image.width),
            height: percent(region.height, image.height),
          }}
        />
      </div>
    </section>
  );
}
