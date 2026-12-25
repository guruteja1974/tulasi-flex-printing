import { useRef, useState } from 'react';
import Photo from '../../components/common/Photo.jsx';

const thumbnails = ['thumb-1', 'thumb-2', 'thumb-3', 'thumb-4'];

export default function BannerGallery() {
  const [current, setCurrent] = useState(0);
  const track = useRef();

  const show = (index) => {
    const next = (index + thumbnails.length) % thumbnails.length;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCurrent(next);
    track.current.children[next].scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (event) => {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (direction) {
      event.preventDefault();
      show(current + direction);
    }
  };

  return (
    <div className="show">
      <Photo name={current ? thumbnails[current] : 'showcase'} alt="Grand Opening Sale hoarding" />
      <div className="thumbs">
        <button type="button" className="ar" aria-label="Previous" onClick={() => show(current - 1)}>←</button>
        <div className="tr" ref={track} onKeyDown={handleKeyDown}>
          {thumbnails.map((name, index) => (
            <button
              type="button"
              key={name}
              className={index === current ? 'on' : ''}
              aria-label={`Show design ${index + 1}`}
              onClick={() => show(index)}
            >
              <Photo name={name} />
            </button>
          ))}
        </div>
        <button type="button" className="ar" aria-label="Next" onClick={() => show(current + 1)}>→</button>
      </div>
    </div>
  );
}
