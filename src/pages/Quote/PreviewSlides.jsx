import { useEffect, useState } from 'react';
import { images } from '../../data/images.js';
import { useLanguage } from '../../context/LanguageContext.jsx';

const SLIDE_TIME = 3000;
// After a tap there is no "pointer left" to start the slides again, so they wait this long.
const TAP_PAUSE = 8000;

// The pictures of the chosen service, one after another. `names` must have a new `key` when it changes.
export default function PreviewSlides({ names, labels }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(0);
  const several = names.length > 1;

  useEffect(() => {
    if (!tapped) return undefined;
    const timer = setTimeout(() => setTapped(0), TAP_PAUSE);
    return () => clearTimeout(timer);
  }, [tapped]);

  useEffect(() => {
    if (!several || hovered || tapped || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % names.length), SLIDE_TIME);
    return () => clearTimeout(timer);
  }, [active, several, hovered, tapped, names.length]);

  return (
    <div
      className="prev"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setHovered(false)}
      onPointerDown={(event) => event.pointerType !== 'mouse' && setTapped(Date.now())}
    >
      <div className="v3 slides">
        {names.map((name, index) => (
          <img key={name} src={images[name]} data-slot={index === active ? `picture:${name}` : undefined} alt={index === active ? t(labels[index]) : ''} className={index === active ? 'on' : ''} />
        ))}
      </div>
      {several && (
        <div className="thumbs">
          {names.map((name, index) => (
            <button
              type="button"
              key={name}
              className={index === active ? 'on' : ''}
              aria-label={t(labels[index])}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            >
              <img src={images[name]} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
