import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { productPhoto } from '../../data/images.js';
import { useOwner } from '../../owner/OwnerContext.jsx';
import loadSamples from './loadSamples.js';
import { picture } from './pictures/draw.js';

// The square box that shows what a product is: a sample picture and a short text.
export default function ProductBox({ service, name, onClose }) {
  const { t } = useLanguage();
  const { session, edit } = useOwner();
  const photo = productPhoto(service, name[0]);
  const box = useRef();
  const titleId = useId();
  const [sample, setSample] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    box.current.showModal();
  }, []);

  useEffect(() => {
    let current = true;
    loadSamples(service).then(
      (samples) => {
        if (!current) return;
        const [draw, ...text] = samples[name[0]];
        setSample({ text, svg: { __html: picture(draw()) } });
      },
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [service, name]);

  return (
    <dialog
      ref={box}
      className="pbox"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === box.current && box.current.close()}
    >
      <div>
        <button type="button" className="x" aria-label={t('Close')} onClick={() => box.current.close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </button>
        {photo && <img className="pic" src={photo} alt={t(name)} />}
        {!photo && (sample
          ? <div className="pic" role="img" aria-label={t(name)} dangerouslySetInnerHTML={sample.svg} />
          : <div className="pic">{!failed && t('Loading…')}</div>)}
        {session && (
          <button type="button" className="edit" onClick={() => edit({ slot: `product:${service}/${name[0]}`, src: photo ?? null })}>
            ✎ {t(['Edit', 'మార్చండి'])}
          </button>
        )}
        <div className="txt">
          <h3 id={titleId}>{t(name)}</h3>
          {sample && <p>{t(sample.text)}</p>}
          {sample && !photo && <small>{t('Sample picture only. We make yours with your own design, words and colors.')}</small>}
          {failed && <p role="alert">{t('The details did not load. Please check your internet and refresh the page.')}</p>}
        </div>
      </div>
    </dialog>
  );
}
