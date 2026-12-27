import { useEffect, useState } from 'react';
import { images } from '../../data/images.js';
import { loadPicture } from './loadPicture.js';

// A printer's still picture. If its download fails or gets stuck, the copy that did arrive is shown.
export default function PrinterPicture({ name, alt = '' }) {
  const url = images[name];
  const [arrived, setArrived] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stopped = false;
    loadPicture(url).then((image) => {
      if (!stopped) setArrived(image.getAttribute('src'));
    });
    return () => { stopped = true; };
  }, [url]);

  // A new key makes a new <img>: one that has failed does not ask for the same address again.
  return (
    <img
      key={failed && arrived ? 'again' : 'first'}
      src={arrived ?? url}
      data-slot={`picture:${name}`}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}
