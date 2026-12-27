import { useLanguage } from '../context/LanguageContext.jsx';
import { originals } from '../data/images.js';
import OwnerDialog from './OwnerDialog.jsx';
import { useSave } from './useSave.js';

// Asks once, then removes the owner's photo, so that the original picture of the site is used again.
export default function DeletePhoto({ slot, onSaved, onClose }) {
  const { t } = useLanguage();
  const { save, busy, error } = useSave((answer) => {
    onSaved(answer);
    onClose();
  });
  const name = slot.slice(slot.indexOf(':') + 1);
  const product = slot.startsWith('product:');

  return (
    <OwnerDialog title={t(['Delete your photo?', 'మీ ఫోటో తొలగించాలా?'])} onClose={onClose}>
      {product && <p><b>{name.slice(name.indexOf('/') + 1)}</b></p>}
      {!product && (
        <figure>
          <img src={originals[name]} alt="" />
          <figcaption>{t(['This original picture will come back', 'ఈ పాత చిత్రం తిరిగి వస్తుంది'])}</figcaption>
        </figure>
      )}
      {product && <p>{t(['The original sample picture will come back.', 'పాత నమూనా చిత్రం తిరిగి వస్తుంది.'])}</p>}
      {error && <p className="bad" role="alert">{t(error)}</p>}
      <div className="do">
        <button type="button" disabled={busy} onClick={onClose}>{t(['Cancel', 'వద్దు'])}</button>
        <button type="button" className="del" disabled={busy} onClick={() => save(() => ({ slot, original: true }))}>
          {busy ? t(['Deleting…', 'తొలగిస్తోంది…']) : t(['Delete', 'తొలగించండి'])}
        </button>
      </div>
    </OwnerDialog>
  );
}
