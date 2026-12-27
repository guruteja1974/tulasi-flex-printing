import { useRef } from 'react';
import { images } from '../../data/images.js';
import { isReplaced } from '../../data/owner.js';
import { usePrintingSheet } from './usePrintingSheet.js';

const percent = (value, total) => `${(value / total) * 100}%`;

// Animated sheet laid over a printer picture. `picture` and `empty` are image names: the still
// picture, and its sheet region without paper. The parent must be positioned and fit the picture.
function MovingSheet({ sheet, picture, empty }) {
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

// The paper is drawn for the design's own picture, not for one that the owner put in its place.
export default function PrintingSheet(props) {
  return isReplaced(props.picture) ? null : <MovingSheet {...props} />;
}
