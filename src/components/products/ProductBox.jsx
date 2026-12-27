import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { images, productPhoto } from '../../data/images.js';
import { useOwner } from '../../owner/OwnerContext.jsx';
import loadSamples from './loadSamples.js';
import { picture } from './pictures/draw.js';

const OWN_ITEM = [
  'Send us your size, quantity and design on WhatsApp, and we will make it for you.',
  'సైజు, ఎన్ని కావాలో, డిజైన్ వాట్సాప్‌లో పంపండి. మేము తయారు చేసి ఇస్తాము.',
];

// The square box that shows what a product is: a sample picture and a short text.
export default function ProductBox({ service, name, onClose }) {
  const { t } = useLanguage();
  const { session, edit, isOwn, saved } = useOwner();
  const slot = `product:${service}/${name[0]}`;
  const photo = slot in saved.photos ? saved.photos[slot] : productPhoto(service, name[0]);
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
        // An item that the owner added has no sample of its own.
        if (!Object.hasOwn(samples, name[0])) return setSample({ text: OWN_ITEM });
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
        {!photo && sample && !sample.svg && <img className="pic" src={images[`srv-${service}`]} alt="" />}
        {!photo && !(sample && !sample.svg) && (sample
          ? <div className="pic" role="img" aria-label={t(name)} dangerouslySetInnerHTML={sample.svg} />
          : <div className="pic">{!failed && t('Loading…')}</div>)}
        {session && (
          <div className="edit">
            <button type="button" onClick={() => edit({ slot, src: photo ?? null })}>✎ {t(['Edit', 'మార్చండి'])}</button>
            {isOwn(slot) && <button type="button" className="del" onClick={() => edit({ slot, remove: true })}>✕ {t(['Delete', 'తొలగించండి'])}</button>}
          </div>
        )}
        <div className="txt">
          <h3 id={titleId}>{t(name)}</h3>
          {sample && <p>{t(sample.text)}</p>}
          {sample?.svg && !photo && <small>{t('Sample picture only. We make yours with your own design, words and colors.')}</small>}
          {failed && <p role="alert">{t('The details did not load. Please check your internet and refresh the page.')}</p>}
        </div>
      </div>
    </dialog>
  );
}
