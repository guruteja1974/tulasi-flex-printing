import { useRef } from 'react';
import { images } from '../../data/images.js';
import { IMAGE, REGION } from './sheetGeometry.js';
import { usePrintingSheet } from './usePrintingSheet.js';

const percent = (value, total) => `${(value / total) * 100}%`;
const canvasPosition = {
  left: percent(REGION.x, IMAGE.width),
  top: percent(REGION.y, IMAGE.height),
  width: percent(REGION.width, IMAGE.width),
  height: percent(REGION.height, IMAGE.height),
};

export default function PrinterBanner() {
  const canvas = useRef();
  usePrintingSheet(canvas, images['portfolio-header'], images['portfolio-printer-empty']);

  return (
    <section className="pban">
      <div className="tx">
        <h1>Our <em>Portfolio</em></h1>
        <div className="uline" />
        <p>A Showcase of Our Printing &amp; Advertising Work</p>
      </div>
      <div className="art">
        <img
          src={images['portfolio-header']}
          alt="Wide-format printer printing a landscape, with ink bottles and rolls"
        />
        <canvas ref={canvas} style={canvasPosition} aria-hidden="true" />
      </div>
    </section>
  );
}
