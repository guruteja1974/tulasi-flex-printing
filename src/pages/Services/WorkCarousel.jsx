import { useRef } from 'react';
import { ChevronIcon } from '../../components/common/DetailIcons.jsx';
import Photo from '../../components/common/Photo.jsx';
import { useLanguage } from '../../context/LanguageContext.jsx';

export default function WorkCarousel({ work }) {
  const { t } = useLanguage();
  const track = useRef();

  // Moves by one picture, and starts again from the other end.
  const move = (direction) => {
    const { scrollLeft, scrollWidth, clientWidth, firstElementChild } = track.current;
    const end = scrollWidth - clientWidth;
    let left = scrollLeft + direction * (firstElementChild.offsetWidth + 10);
    if (direction > 0 && scrollLeft >= end - 4) left = 0;
    if (direction < 0 && scrollLeft <= 4) left = end;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="caro">
      <button type="button" className="prev-w" aria-label={t('Previous')} onClick={() => move(-1)}><ChevronIcon /></button>
      <div className="track" ref={track} tabIndex="0" role="group" aria-label={t('Our Recent Work')}>
        {work.map(([image, caption]) => (
          <figure key={image}><Photo name={image} /><figcaption>{t(caption)}</figcaption></figure>
        ))}
      </div>
      <button type="button" aria-label={t('Next')} onClick={() => move(1)}><ChevronIcon /></button>
    </div>
  );
}
