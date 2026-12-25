import { useRef } from 'react';
import { images } from '../../data/images.js';
import { usePrintingSheet } from './usePrintingSheet.js';

const percent = (value, total) => `${(value / total) * 100}%`;

// Animated sheet laid over a printer picture. `picture` and `empty` are image names: the still
// picture, and its sheet region without paper. The parent must be positioned and fit the picture.
export default function PrintingSheet({ sheet, picture, empty }) {
  const canvas = useRef();
  const { image, region } = sheet;
  usePrintingSheet(canvas, sheet, images[picture], images[empty]);

  return (
    <canvas
      ref={canvas}
      className="psheet"
      aria-hidden="true"
      style={{
        left: percent(region.x, image.width),
        top: percent(region.y, image.height),
        width: percent(region.width, image.width),
        height: percent(region.height, image.height),
      }}
    />
  );
}
