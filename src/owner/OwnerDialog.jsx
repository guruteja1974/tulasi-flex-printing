import { useEffect, useId, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function OwnerDialog({ title, onClose, children }) {
  const { t } = useLanguage();
  const box = useRef();
  const titleId = useId();

  useEffect(() => {
    box.current.showModal();
  }, []);

  return (
    <dialog ref={box} className="owner-dialog" aria-labelledby={titleId} onClose={onClose}>
      <button type="button" className="x" aria-label={t('Close')} onClick={() => box.current.close()}>✕</button>
      <h2 id={titleId}>{title}</h2>
      {children}
    </dialog>
  );
}
